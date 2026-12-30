using System.Net.Sockets;
using System.Text;
using System.Text.Json;
using Microsoft.AspNetCore.Server.Kestrel.Core;
using Microsoft.Data.Sqlite;

namespace Rapoarte;

sealed record Setari(string Date, string Origine, int Proxiuri, string? CheieTtr = null, string? Filme = null);

static class Program
{
    const string AdresaImplicita = "http://127.0.0.1:5190";

    static async Task<int> Main(string[] args)
    {
        static string Mediu(string nume, string implicit_) => Environment.GetEnvironmentVariable(nume) is { Length: > 0 } v ? v : implicit_;
        var date = Mediu("DATE", "./date-locale");
        var adrese = Mediu("ASPNETCORE_URLS", AdresaImplicita);
        if (args.Length > 0) return await Subcomanda(args, date, adrese);

        if (!int.TryParse(Mediu("PROXIURI", "0"), out var proxiuri) || proxiuri is < 0 or > 10)
        {
            Console.Error.WriteLine("PROXIURI trebuie să fie un număr între 0 și 10.");
            return 2;
        }
        await using var app = Construieste(new(date, Mediu("ORIGINE", "https://localhost"), proxiuri, Mediu("TTR_CHEIE", ""), Mediu("FILME", Path.Combine(AppContext.BaseDirectory, "filme.json"))), TimeProvider.System, adrese);
        await app.RunAsync();
        return 0;
    }

    public static WebApplication Construieste(Setari s, TimeProvider timp, string adrese)
    {
        var b = WebApplication.CreateSlimBuilder();
        b.WebHost.UseUrls(adrese);
        b.WebHost.ConfigureKestrel(k =>
        {
            k.AddServerHeader = false;
            k.Limits.MaxRequestBodySize = Reguli.MaxOcteti;
            // Cu liste pline, 256 de răspunsuri deodată încap în plafonul de memorie din Rapoarte.csproj.
            k.Limits.MaxConcurrentConnections = 256;
            // Pe munte semnalul se oprește des câteva secunde; valorile implicite ar tăia cererea.
            k.Limits.MinRequestBodyDataRate = new MinDataRate(20, TimeSpan.FromSeconds(30));
        });
        b.Logging.SetMinimumLevel(LogLevel.Warning);
        b.Services.Configure<HostOptions>(o => o.ShutdownTimeout = TimeSpan.FromSeconds(8));
        b.Services.AddSingleton(timp);
        b.Services.AddSingleton(new Limite(timp));
        b.Services.AddSingleton(_ => new Depozit(s.Date, timp));
        b.Services.AddSingleton(_ => new Locuri(s.Date, timp));
        b.Services.AddSingleton(_ => new Iesiri(s.Date, timp));
        b.Services.AddSingleton(_ => new Conturi(s.Date, timp, s.CheieTtr, filme: s.Filme));
        b.Services.AddHostedService<Intretinere>();
        var app = b.Build();
        var depozit = app.Services.GetRequiredService<Depozit>();
        var locuri = app.Services.GetRequiredService<Locuri>();
        var iesiri = app.Services.GetRequiredService<Iesiri>();
        var conturi = app.Services.GetRequiredService<Conturi>();
        var limite = app.Services.GetRequiredService<Limite>();
        var jurnal = app.Services.GetRequiredService<ILoggerFactory>().CreateLogger("Rapoarte");
        var avertizat = 0;
        // O cheie greșită oprește doar intrarea cu TTR, nu și rapoartele de pe trasee.
        if (!conturi.Pornite && !string.IsNullOrWhiteSpace(s.CheieTtr)) jurnal.LogError("TTR_CHEIE nu e o cheie publică P-256 în base64; nimeni nu poate intra cu TTR.");

        ulong Ip(HttpContext h)
        {
            if (s.Proxiuri == 0) return Limite.Cheie(h.Connection.RemoteIpAddress);
            var ip = Limite.DinAntet(h.Request.Headers["X-Forwarded-For"].ToString(), s.Proxiuri);
            // Atunci toți ar împărți aceeași limită, a proxy-ului: trebuie să se vadă în jurnal.
            if (ip == null && Interlocked.Exchange(ref avertizat, 1) == 0) jurnal.LogWarning("X-Forwarded-For are mai puține adrese decât PROXIURI={N}; limitele se pun pe adresa proxy-ului.", s.Proxiuri);
            return Limite.Cheie(ip ?? h.Connection.RemoteIpAddress);
        }

        app.Use((h, mai) =>
        {
            var a = h.Response.Headers;
            a.CacheControl = "no-store";
            a.Vary = "Origin";
            if (h.Request.Headers.Origin == s.Origine) a.AccessControlAllowOrigin = s.Origine;
            if (!HttpMethods.IsOptions(h.Request.Method)) return mai(h);
            if (a.AccessControlAllowOrigin.Count > 0)
            {
                a.AccessControlAllowMethods = "GET, POST";
                a.AccessControlAllowHeaders = "Content-Type";
                a.AccessControlMaxAge = "86400";
            }
            h.Response.StatusCode = 204;
            return Task.CompletedTask;
        });

        app.MapGet("/api/sanatate", (RequestDelegate)(h =>
        {
            var merge = false;
            try { merge = depozit.Merge(); } catch (SqliteException e) { jurnal.LogError("Baza nu răspunde: SQLite {Cod}", e.SqliteExtendedErrorCode); }
            h.Response.StatusCode = merge ? 200 : 503;
            h.Response.ContentType = "text/plain";
            return h.Response.WriteAsync(merge ? "ok" : "baza nu răspunde");
        }));

        RequestDelegate Cerere(Func<HttpContext, ulong, Task> fa, Func<ulong, bool>? limita = null) => async h =>
        {
            var ip = Ip(h);
            if (!(limita ?? limite.Cerere)(ip))
            {
                h.Response.Headers.RetryAfter = "60";
                h.Response.StatusCode = 429;
                return;
            }
            // Fără asta, orice pagină deschisă de cineva ar putea trimite rapoarte în locul lui: `text/plain` nu cere voie prin CORS.
            if (!h.Request.HasJsonContentType()) { h.Response.StatusCode = 415; return; }
            try
            {
                await fa(h, ip);
            }
            catch (JsonException) { h.Response.StatusCode = 400; }
            catch (Microsoft.AspNetCore.Http.BadHttpRequestException e) { h.Response.StatusCode = e.StatusCode; }
            catch (Exception) when (h.RequestAborted.IsCancellationRequested) { }
            catch (Exception e)
            {
                // Doar felul erorii: mesajul ar putea conține bucăți din cerere.
                jurnal.LogError("Cerere eșuată: {Cale} {Fel} {Cod}", h.Request.Path.Value, e.GetType().Name, (e as SqliteException)?.SqliteExtendedErrorCode);
                if (!h.Response.HasStarted) h.Response.StatusCode = e is SqliteException ? 503 : 500;
            }
        };

        app.MapPost("/api/sincronizeaza", Cerere(async (h, ip) =>
        {
            var c = await JsonSerializer.DeserializeAsync(h.Request.Body, Json.Scurt.Cerere, h.RequestAborted);
            if (c == null || c.Dupa < 0 || !Reguli.Uuid(c.Telefon, out var telefon) || !Reguli.Timp(c.Acum, out var ceas)
                || !Buna(c.Rapoarte, x => x.Id) || !Buna(c.Voturi, x => x.Id) || !Buna(c.Sterse, x => x)) { h.Response.StatusCode = 400; return; }
            var r = depozit.Sincronizeaza(Reguli.Amprenta(telefon), ceas, c.Baza ?? "", c.Dupa, c.Rapoarte!, c.Voturi!, c.Sterse!, () => limite.Raport(ip), () => limite.Vot(ip));
            h.Response.ContentType = "application/json; charset=utf-8";
            await JsonSerializer.SerializeAsync(h.Response.Body, r, Json.Scurt.Raspuns, h.RequestAborted);
        }));

        app.MapPost("/api/loc/scrie", Cerere(async (h, ip) =>
        {
            var c = await JsonSerializer.DeserializeAsync(h.Request.Body, Json.Scurt.ScrieLoc, h.RequestAborted);
            var (cod, r) = c == null ? (400, null) : locuri.Scrie(c, () => limite.Link(ip));
            await Raspunde(h, cod, r, Json.Scurt.Scris);
        }));
        app.MapPost("/api/loc/vezi", Cerere(async (h, _) =>
        {
            var c = await JsonSerializer.DeserializeAsync(h.Request.Body, Json.Scurt.VeziLoc, h.RequestAborted);
            var (cod, r) = c == null ? (400, null) : locuri.Vezi(c);
            await Raspunde(h, cod, r, Json.Scurt.Vazut);
        }));
        app.MapPost("/api/loc/opreste", Cerere(async (h, ip) =>
        {
            var c = await JsonSerializer.DeserializeAsync(h.Request.Body, Json.Scurt.ScrieLoc, h.RequestAborted);
            h.Response.StatusCode = c == null ? 400 : locuri.Opreste(c, () => limite.Link(ip));
        }));

        app.MapPost("/api/iesire/scrie", Cerere(async (h, ip) =>
        {
            var c = await JsonSerializer.DeserializeAsync(h.Request.Body, Json.Scurt.ScrieIesire, h.RequestAborted);
            var (cod, r) = c == null ? (400, null) : iesiri.Scrie(c, () => limite.Link(ip));
            await Raspunde(h, cod, r, Json.Scurt.OraIesire);
        }));
        app.MapPost("/api/iesire/vezi", Cerere(async (h, _) =>
        {
            var c = await JsonSerializer.DeserializeAsync(h.Request.Body, Json.Scurt.VeziIesire, h.RequestAborted);
            var (cod, r) = c == null ? (400, null) : iesiri.Vezi(c);
            await Raspunde(h, cod, r, Json.Scurt.VazutIesire);
        }));
        app.MapPost("/api/iesire/raspunde", Cerere(async (h, ip) =>
        {
            var c = await JsonSerializer.DeserializeAsync(h.Request.Body, Json.Scurt.RaspundeIesire, h.RequestAborted);
            h.Response.StatusCode = c == null ? 400 : iesiri.Raspunde(c, () => limite.Vot(ip));
        }));
        app.MapPost("/api/iesire/scoate", Cerere(async (h, _) =>
        {
            var c = await JsonSerializer.DeserializeAsync(h.Request.Body, Json.Scurt.RaspundeIesire, h.RequestAborted);
            h.Response.StatusCode = c == null ? 400 : iesiri.Scoate(c);
        }));

        app.MapPost("/api/iesire/chat", Cerere(async (h, ip) =>
        {
            var c = await JsonSerializer.DeserializeAsync(h.Request.Body, Json.Scurt.CereChat, h.RequestAborted);
            var (cod, r) = c == null ? (400, null) : iesiri.Chat(c, () => limite.Vot(ip), () => limite.Mesaj(ip));
            await Raspunde(h, cod, r, Json.Scurt.VazutChat);
        }, limite.CerereChat));

        // Butonul „Intră cu TTR” apare abia când răspunsul e „da”.
        app.MapGet("/api/cont", (RequestDelegate)(h =>
        {
            h.Response.ContentType = "text/plain";
            return h.Response.WriteAsync(conturi.Pornite ? "da" : "nu");
        }));
        app.MapPost("/api/cont/intra", Cerere(async (h, ip) =>
        {
            var c = await JsonSerializer.DeserializeAsync(h.Request.Body, Json.Scurt.IntraCont, h.RequestAborted);
            var (cod, r) = c == null ? (400, null) : conturi.Intra(c, () => limite.Link(ip));
            await Raspunde(h, cod, r, Json.Scurt.Intrat);
        }));
        app.MapPost("/api/cont/istoric", Cerere(async (h, _) =>
        {
            var c = await JsonSerializer.DeserializeAsync(h.Request.Body, Json.Scurt.CereCont, h.RequestAborted);
            var (cod, r) = c == null ? (400, null) : conturi.Sincronizeaza(c);
            await Raspunde(h, cod, r, Json.Scurt.IstoricCont);
        }));
        app.MapPost("/api/cont/film", Cerere(async (h, _) =>
        {
            var c = await JsonSerializer.DeserializeAsync(h.Request.Body, Json.Scurt.CereFilm, h.RequestAborted);
            var (cod, r) = c == null ? (400, null) : conturi.Filmul(c);
            await Raspunde(h, cod, r, Json.Scurt.Film);
        }));
        app.MapPost("/api/cont/iesi", Cerere(async (h, _) =>
        {
            var c = await JsonSerializer.DeserializeAsync(h.Request.Body, Json.Scurt.CereCont, h.RequestAborted);
            h.Response.StatusCode = c == null ? 400 : conturi.Iesi(c);
        }));
        app.MapPost("/api/cont/uita", Cerere(async (h, _) =>
        {
            var c = await JsonSerializer.DeserializeAsync(h.Request.Body, Json.Scurt.CereCont, h.RequestAborted);
            h.Response.StatusCode = c == null ? 400 : conturi.Uita(c);
        }));
        app.MapPost("/api/cont/sterge", Cerere(async (h, _) =>
        {
            var c = await JsonSerializer.DeserializeAsync(h.Request.Body, Json.Scurt.IntraCont, h.RequestAborted);
            h.Response.StatusCode = c == null ? 400 : conturi.Sterge(c);
        }));
        return app;
    }

    static async Task Raspunde<T>(HttpContext h, int cod, T? r, System.Text.Json.Serialization.Metadata.JsonTypeInfo<T> tip) where T : class
    {
        h.Response.StatusCode = cod;
        if (r == null) return;
        h.Response.ContentType = "application/json; charset=utf-8";
        await JsonSerializer.SerializeAsync(h.Response.Body, r, tip, h.RequestAborted);
    }

    /// Un element fără id nu poate fi numit în `refuzate`, deci e greșită toată cererea.
    static bool Buna<T>(List<T?>? l, Func<T, string?> id) where T : class => l is { Count: <= Reguli.MaxElemente } && l.TrueForAll(x => x != null && id(x) != null);

    static async Task<int> Subcomanda(string[] args, string date, string adrese)
    {
        if (args is ["sanatate"]) return await Sanatate(adrese) ? 0 : 1;
        string? id = null;
        var n = 20;
        var bun = args switch
        {
            ["lista"] or ["baza-noua"] => true,
            ["lista", var x] => int.TryParse(x, out n) && n > 0,
            ["sterge" or "blocheaza", var x] => Reguli.Uuid(x, out id),
            _ => false,
        };
        if (!bun)
        {
            Console.Error.WriteLine("Folosire: Rapoarte [lista [n] | sterge <id> | blocheaza <id> | baza-noua | sanatate]");
            return 2;
        }
        try
        {
            using var d = new Depozit(date, TimeProvider.System, creeaza: false);
            switch (args[0])
            {
                case "lista":
                    foreach (var r in d.Lista(n)) Console.WriteLine(FormattableString.Invariant($"{r.Id}  {r.Tip,-8} {r.Stare,-7} creat {Ora(r.Creat)}  confirmat {Ora(r.Confirmat)}  {r.Lat:F5},{r.Lon:F5}  da {r.Da} nu {r.Nu}  autor {r.Autor}{(r.Blocat ? " (blocat)" : "")}  {r.Nota}"));
                    return 0;
                case "sterge":
                    var sters = d.Sterge(id!);
                    Console.WriteLine(sters ? "Raport terminat pentru toți." : "Nu există raportul acesta.");
                    return sters ? 0 : 1;
                case "blocheaza":
                    var cate = d.Blocheaza(id!);
                    Console.WriteLine(cate == null ? "Nu există raportul acesta." : $"Autor blocat; rapoarte terminate acum: {cate}.");
                    return cate == null ? 1 : 0;
                default:
                    Console.WriteLine($"Baza nouă: {d.BazaNoua()}. Telefoanele iau lista de la zero.");
                    return 0;
            }
        }
        catch (SqliteException e)
        {
            Console.Error.WriteLine($"Nu pot folosi {Path.Combine(date, "rapoarte.db")}: {e.Message}");
            return 1;
        }
    }

    static string Ora(long ms) => DateTimeOffset.FromUnixTimeMilliseconds(ms).ToString("yyyy-MM-dd HH:mm'Z'");

    /// Pe soclu direct: HttpClient ar adăuga câțiva MB la program pentru o singură linie.
    static async Task<bool> Sanatate(string adrese)
    {
        try
        {
            var u = new Uri(adrese.Split(';')[0].Replace("//+", "//127.0.0.1").Replace("//*", "//127.0.0.1").Replace("//0.0.0.0", "//127.0.0.1").Replace("//[::]", "//127.0.0.1"));
            using var gata = new CancellationTokenSource(TimeSpan.FromSeconds(3));
            using var c = new TcpClient();
            await c.ConnectAsync(u.Host, u.Port, gata.Token);
            await using var f = c.GetStream();
            await f.WriteAsync(Encoding.ASCII.GetBytes($"GET /api/sanatate HTTP/1.1\r\nHost: {u.Authority}\r\nConnection: close\r\n\r\n"), gata.Token);
            using var r = new StreamReader(f);
            return (await r.ReadLineAsync(gata.Token))?.StartsWith("HTTP/1.1 200", StringComparison.Ordinal) == true;
        }
        catch (Exception e) when (e is SocketException or IOException or OperationCanceledException or UriFormatException) { return false; }
    }
}

/// Copia zilei și curățenia. Se uită din oră în oră, deci o copie nereușită se încearcă iar.
sealed class Intretinere(Depozit depozit, Locuri locuri, Iesiri iesiri, Conturi conturi, ILogger<Intretinere> jurnal) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stop)
    {
        while (!stop.IsCancellationRequested)
        {
            Ruleaza();
            try { await Task.Delay(TimeSpan.FromHours(1), stop); } catch (OperationCanceledException) { }
        }
    }

    public void Ruleaza()
    {
        Incearca("Curățenia linkurilor", () => locuri.Curata());
        Incearca("Curățenia ieșirilor", () => iesiri.Curata());
        Incearca("Curățenia conturilor", () => conturi.Curata());
        if (!conturi.AreCopiaDeAzi) Incearca("Copia conturilor", conturi.Copiaza);
        if (depozit.AreCopiaDeAzi) return;
        Incearca("Curățenia", () => depozit.Curata());
        Incearca("Copia zilnică", depozit.Copiaza);
    }

    void Incearca(string ce, Action fa)
    {
        try { fa(); }
        catch (Exception e) when (e is SqliteException or IOException or UnauthorizedAccessException) { jurnal.LogError("{Ce} a eșuat: {Fel} {Cod}", ce, e.GetType().Name, (e as SqliteException)?.SqliteExtendedErrorCode); }
    }
}
