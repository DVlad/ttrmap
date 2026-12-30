using System.Net;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting.Server;
using Microsoft.AspNetCore.Hosting.Server.Features;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;

namespace Rapoarte.Teste;

sealed class Ceas : TimeProvider
{
    public long Acum = 1_798_041_000_000;
    public override DateTimeOffset GetUtcNow() => DateTimeOffset.FromUnixTimeMilliseconds(Acum);
    public void Treci(double zile) => Acum += (long)(zile * Reguli.Zi);
}

/// Serverul adevărat, prin HTTP, cu ceasul în mâna testului. Fiecare telefon are altă adresă IP, dacă testul nu cere altfel.
sealed class Banc : IAsyncDisposable
{
    public readonly Ceas Ceas = new();
    public readonly string Date = Directory.CreateTempSubdirectory("rapoarte-").FullName;
    public readonly HttpClient Http = new();
    public string? CheieTtr;
    WebApplication _app = null!;
    int _ip;

    public static async Task<Banc> Nou()
    {
        var b = new Banc();
        await b.Porneste();
        return b;
    }

    public async Task Porneste()
    {
        _app = Program.Construieste(new(Date, "https://localhost", 1, CheieTtr, Path.Combine(Date, "filme.json")), Ceas, "http://127.0.0.1:0");
        await _app.StartAsync();
        var adresa = _app.Services.GetRequiredService<IServer>().Features.Get<IServerAddressesFeature>()!.Addresses.First();
        Adresa = adresa;
    }

    public string Adresa = "";
    public Depozit Depozit => _app.Services.GetRequiredService<Depozit>();
    public Locuri Locuri => _app.Services.GetRequiredService<Locuri>();
    public Iesiri Iesiri => _app.Services.GetRequiredService<Iesiri>();
    public Conturi Conturi => _app.Services.GetRequiredService<Conturi>();
    public Intretinere Intretinere => _app.Services.GetServices<IHostedService>().OfType<Intretinere>().Single();
    public Telefon Telefon() => new(this, $"10.0.0.{++_ip}");
    public async Task Opreste() { await _app.StopAsync(); await _app.DisposeAsync(); }

    public async Task<HttpResponseMessage> Trimite(string corp, string ip = "10.9.9.9", string? origine = null, string cale = "/api/sincronizeaza")
    {
        var c = new HttpRequestMessage(HttpMethod.Post, Adresa + cale) { Content = new StringContent(corp, Encoding.UTF8, "application/json") };
        c.Headers.Add("X-Forwarded-For", ip);
        if (origine != null) c.Headers.Add("Origin", origine);
        return await Http.SendAsync(c);
    }

    public void Sql(string sql)
    {
        using var c = new SqliteConnection($"Data Source={Date}/rapoarte.db;Pooling=False");
        c.Open();
        using var k = c.CreateCommand();
        k.CommandText = sql;
        k.ExecuteNonQuery();
    }

    public async ValueTask DisposeAsync()
    {
        await Opreste();
        Http.Dispose();
        Directory.Delete(Date, true);
    }
}

sealed class Telefon(Banc b, string ip)
{
    public readonly string Cod = Guid.NewGuid().ToString();
    public string Ip = ip, Baza = "";
    public long Seq, Decalaj;
    public long Ora => b.Ceas.Acum + Decalaj;

    public static string Id() => Guid.NewGuid().ToString();
    public JsonObject Raport(string? id = null, string tip = "copac", long? creat = null, string nota = "") =>
        new() { ["id"] = id ?? Id(), ["tip"] = tip, ["lon"] = 25.44, ["lat"] = 45.41, ["nota"] = nota, ["creat"] = creat ?? Ora };
    public JsonObject Vot(string id, bool maiE, long? la = null) => new() { ["id"] = id, ["maiE"] = maiE, ["la"] = la ?? Ora };

    public JsonObject Cerere(IEnumerable<JsonObject>? rapoarte = null, IEnumerable<JsonObject>? voturi = null, IEnumerable<string>? sterse = null) => new()
    {
        ["telefon"] = Cod, ["acum"] = Ora, ["baza"] = Baza, ["dupa"] = Seq,
        ["rapoarte"] = new JsonArray([.. rapoarte ?? []]), ["voturi"] = new JsonArray([.. voturi ?? []]), ["sterse"] = new JsonArray([.. (sterse ?? []).Select(s => (JsonNode)s)]),
    };

    public async Task<Raspuns> Sinc(IEnumerable<JsonObject>? rapoarte = null, IEnumerable<JsonObject>? voturi = null, IEnumerable<string>? sterse = null) => await Trimite(Cerere(rapoarte, voturi, sterse));

    public async Task<Raspuns> Trimite(JsonObject cerere)
    {
        using var h = await b.Trimite(cerere.ToJsonString(), Ip);
        Assert.Equal(HttpStatusCode.OK, h.StatusCode);
        var r = JsonSerializer.Deserialize(await h.Content.ReadAsStringAsync(), Json.Scurt.Raspuns)!;
        (Baza, Seq) = (r.Baza, r.Seq);
        return r;
    }

    public async Task<string> Pune(string tip = "copac", long? creat = null)
    {
        var id = Id();
        Assert.Empty((await Sinc([Raport(id, tip, creat)])).Refuzate);
        return id;
    }

    public async Task Voteaza(string id, bool maiE, long? la = null) => Assert.Empty((await Sinc(voturi: [Vot(id, maiE, la)])).Refuzate);
}
