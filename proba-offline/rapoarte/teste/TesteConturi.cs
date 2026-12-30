using System.Buffers.Text;
using System.Net;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json.Nodes;

namespace Rapoarte.Teste;

public class TesteConturi : IAsyncLifetime
{
    readonly ECDsa _ttr = ECDsa.Create(ECCurve.NamedCurves.nistP256);
    Banc b = null!;
    public async Task InitializeAsync() { b = new Banc { CheieTtr = Convert.ToBase64String(_ttr.ExportSubjectPublicKeyInfo()) }; await b.Porneste(); }
    public async Task DisposeAsync() { await b.DisposeAsync(); _ttr.Dispose(); }

    static readonly string Dovada = new('d', 43), Ana = new('a', 32), Dan = new('b', 32), I1 = new('1', 32), I2 = new('2', 32);

    async Task<(HttpStatusCode Cod, JsonNode? R)> Cere(string cale, JsonObject c, string ip = "10.1.1.1")
    {
        using var r = await b.Trimite(c.ToJsonString(), ip, cale: "/api/cont/" + cale);
        var t = await r.Content.ReadAsStringAsync();
        return (r.StatusCode, t.Length > 0 ? JsonNode.Parse(t) : null);
    }

    string Semneaza(JsonObject o, ECDsa? cu = null)
    {
        var corp = Base64Url.EncodeToString(Encoding.UTF8.GetBytes(o.ToJsonString()));
        return corp + "." + Base64Url.EncodeToString((cu ?? _ttr).SignData(Encoding.ASCII.GetBytes(corp), HashAlgorithmName.SHA256));
    }
    JsonObject Bilet(string cont, string nume = "Ana", long secunde = 120) => new()
    {
        ["scop"] = "intra", ["cont"] = cont, ["pana"] = b.Ceas.Acum + secunde * 1000, ["nume"] = nume,
        ["provocare"] = Base64Url.EncodeToString(SHA256.HashData(Encoding.ASCII.GetBytes(Dovada))), ["id"] = Guid.NewGuid().ToString("N"),
    };
    Task<(HttpStatusCode Cod, JsonNode? R)> Intra(string bilet, string? dovada = null) => Cere("intra", new() { ["bilet"] = bilet, ["dovada"] = dovada ?? Dovada });
    async Task<string> Cheie(string cont, string nume = "Ana") { var (cod, r) = await Intra(Semneaza(Bilet(cont, nume))); Assert.Equal(HttpStatusCode.OK, cod); return (string)r!["cheie"]!; }

    static JsonObject Intrare(string id, long nr, string stare = "vin", string nume = "Omu", long start = 1_798_000_000_000) =>
        new() { ["id"] = id, ["nr"] = nr, ["stare"] = stare, ["nume"] = nume, ["start"] = start, ["sport"] = "drumetie", ["lungime"] = 12000, ["urcare"] = 1500, ["minute"] = 400, ["organizator"] = false };
    Task<(HttpStatusCode Cod, JsonNode? R)> Istoric(string cheie, params JsonNode?[] pune) => Cere("istoric", new() { ["cheie"] = cheie, ["pune"] = new JsonArray(pune) });
    static string Scurt(JsonNode? r) => string.Join(' ', r!["istoric"]!.AsArray().Select(x => $"{((string)x!["id"]!)[0]}:{x["stare"]}:{x["nume"]}:{x["nr"]}"));

    [Fact]
    public async Task Istoricul_urmeaza_contul_pe_alt_telefon_si_nu_se_vede_din_alt_cont()
    {
        var telefon = await Cheie(Ana);
        Assert.Equal(HttpStatusCode.OK, (await Istoric(telefon, Intrare(I1, 5, start: 1_798_000_000_000), Intrare(I2, 5, "fost", "Vânătoarea lui Buteanu", 1_798_100_000_000))).Cod);
        var altul = await Cheie(Ana, "Ana Maria");
        var (_, r) = await Istoric(altul);
        Assert.Equal("2:fost:Vânătoarea lui Buteanu:5 1:vin:Omu:5", Scurt(r));
        Assert.Equal("Ana Maria", (string?)r!["nume"]);
        var x = r["istoric"]![1]!;
        Assert.Equal((12000, 1500, 400, "drumetie", 1_798_000_000_000), ((int)x["lungime"]!, (int)x["urcare"]!, (int)x["minute"]!, (string?)x["sport"], (long)x["start"]!));
        Assert.Equal("", Scurt((await Istoric(await Cheie(Dan, "Dan"))).R));
    }

    [Fact]
    public async Task Ultimul_raspuns_castiga_iar_ce_s_a_scos_nu_revine()
    {
        var c = await Cheie(Ana);
        await Istoric(c, Intrare(I1, 5));
        await Istoric(c, Intrare(I1, 9, "fost"));
        Assert.Equal("1:fost:Omu:9", Scurt((await Istoric(c, Intrare(I1, 7, "vin"))).R));
        // Din ce s-a scos rămâne doar semnul.
        var (_, r) = await Istoric(c, Intrare(I1, 12, "nu"));
        Assert.Equal("1:nu::12", Scurt(r));
        Assert.Equal((0L, "", 0), ((long)r!["istoric"]![0]!["start"]!, (string?)r["istoric"]![0]!["sport"], (int)r["istoric"]![0]!["lungime"]!));
        Assert.Equal("1:nu::12", Scurt((await Istoric(c, Intrare(I1, 9, "fost"))).R));
    }

    [Fact]
    public async Task Biletul_merge_o_data_cu_dovada_lui_si_doar_semnat_de_ttr()
    {
        using var alta = ECDsa.Create(ECCurve.NamedCurves.nistP256);
        var bun = Semneaza(Bilet(Ana));
        Assert.Equal(HttpStatusCode.Unauthorized, (await Intra(bun, new('x', 43))).Cod);
        Assert.Equal(HttpStatusCode.OK, (await Intra(bun)).Cod);
        Assert.Equal(HttpStatusCode.Unauthorized, (await Intra(bun)).Cod);
        Assert.Equal(HttpStatusCode.Unauthorized, (await Intra(Semneaza(Bilet(Ana), alta))).Cod);
        Assert.Equal(HttpStatusCode.Unauthorized, (await Intra(Semneaza(Bilet(Ana, secunde: 0)))).Cod);
        var alt = Semneaza(Bilet(Dan)).Split('.');
        Assert.Equal(HttpStatusCode.Unauthorized, (await Intra(alt[0] + "." + Semneaza(Bilet(Ana)).Split('.')[1])).Cod);
        var sterge = new JsonObject { ["scop"] = "sterge", ["cont"] = Ana, ["pana"] = b.Ceas.Acum + 60000 };
        Assert.Equal(HttpStatusCode.Unauthorized, (await Intra(Semneaza(sterge))).Cod);
        foreach (var rau in new[] { "", ".", "a.b", "a.b.c", "###.###", new string('a', 3000) + ".b" }) Assert.Equal(HttpStatusCode.Unauthorized, (await Intra(rau)).Cod);
        Assert.Equal(HttpStatusCode.BadRequest, (await Intra(bun, "scurt")).Cod);
        // Un bilet de intrare nu poate șterge contul.
        Assert.Equal(HttpStatusCode.Unauthorized, (await Cere("sterge", new() { ["bilet"] = Semneaza(Bilet(Ana)) })).Cod);
    }

    [Fact]
    public async Task Iesirea_opreste_un_telefon_iar_uitarea_sterge_tot()
    {
        string unu = await Cheie(Ana), doi = await Cheie(Ana);
        await Istoric(unu, Intrare(I1, 5));
        Assert.Equal(HttpStatusCode.OK, (await Cere("iesi", new() { ["cheie"] = unu })).Cod);
        Assert.Equal(HttpStatusCode.Unauthorized, (await Istoric(unu)).Cod);
        Assert.Equal("1:vin:Omu:5", Scurt((await Istoric(doi)).R));
        Assert.Equal(HttpStatusCode.OK, (await Cere("uita", new() { ["cheie"] = doi })).Cod);
        Assert.Equal(HttpStatusCode.Unauthorized, (await Istoric(doi)).Cod);
        // Omul se poate răzgândi, dar o ia de la zero.
        Assert.Equal("", Scurt((await Istoric(await Cheie(Ana))).R));
    }

    [Fact]
    public async Task Contul_ttr_sters_dispare_si_nu_mai_intra_nici_cu_un_bilet_ramas()
    {
        var c = await Cheie(Ana);
        await Istoric(c, Intrare(I1, 5));
        var ramas = Semneaza(Bilet(Ana));
        var sterge = new JsonObject { ["bilet"] = Semneaza(new() { ["scop"] = "sterge", ["cont"] = Ana, ["pana"] = b.Ceas.Acum + 60000 }) };
        Assert.Equal(HttpStatusCode.OK, (await Cere("sterge", (JsonObject)sterge.DeepClone())).Cod);
        Assert.Equal(HttpStatusCode.OK, (await Cere("sterge", sterge)).Cod);
        Assert.Equal(HttpStatusCode.Unauthorized, (await Istoric(c)).Cod);
        Assert.Equal(HttpStatusCode.Gone, (await Intra(ramas)).Cod);
    }

    [Fact]
    public async Task Intrarile_gresite_si_istoricul_plin_se_refuza_cu_totul()
    {
        var c = await Cheie(Ana);
        JsonObject Cu(string camp, JsonNode? v) { var x = Intrare(I1, 5); x[camp] = v; return x; }
        foreach (var x in new[] { Cu("id", "scurt"), Cu("nr", 0), Cu("stare", "altfel"), Cu("sport", "<b>"), Cu("start", -1), Cu("lungime", -5), null })
            Assert.Equal(HttpStatusCode.BadRequest, (await Istoric(c, Intrare(I2, 1), x)).Cod);
        Assert.Equal(HttpStatusCode.BadRequest, (await Istoric(c, [.. Enumerable.Range(0, 101).Select(i => Intrare(i.ToString("x32"), 1))])).Cod);
        Assert.Equal("", Scurt((await Istoric(c)).R));

        var dosar = Path.Combine(b.Date, "mic");
        using var mic = new Conturi(dosar, b.Ceas, b.CheieTtr, 1);
        var (_, eu) = mic.Intra(new() { Bilet = Semneaza(Bilet(Ana)), Dovada = Dovada }, () => true);
        Rapoarte.Intrare I(string id) => new() { Id = id, Nr = 1, Stare = "vin", Nume = "x", Start = 1, Sport = "schi" };
        Assert.Equal(200, mic.Sincronizeaza(new() { Cheie = eu!.Cheie, Pune = [I(I1)] }).Cod);
        Assert.Equal(429, mic.Sincronizeaza(new() { Cheie = eu.Cheie, Pune = [I(I2)] }).Cod);
        Assert.Single(mic.Sincronizeaza(new() { Cheie = eu.Cheie }).R!.Istoric);
        Assert.Equal(429, mic.Intra(new() { Bilet = Semneaza(Bilet(Dan)), Dovada = Dovada }, () => false).Cod);
    }

    [Fact]
    public async Task Filmul_il_vede_doar_cine_e_administrator_in_ttr()
    {
        async Task<(HttpStatusCode Cod, string? Video)> Film(string cheie, string traseu = "jepii-mici") { var (cod, r) = await Cere("film", new() { ["cheie"] = cheie, ["traseu"] = traseu }); return (cod, (string?)r?["video"]); }
        async Task<string> CheieDe(bool admin) { var o = Bilet(Ana); if (admin) o["admin"] = true; return (string)(await Intra(Semneaza(o))).R!["cheie"]!; }
        var om = await Cheie(Dan, "Dan");
        var sef = await CheieDe(true);
        Assert.Equal((HttpStatusCode.NotFound, null), await Film(sef));
        // Lista pusă după pornire se vede fără repornire.
        await File.WriteAllTextAsync(Path.Combine(b.Date, "filme.json"), """{"jepii-mici":"https://youtu.be/x"}""");
        Assert.Equal((HttpStatusCode.OK, "https://youtu.be/x"), await Film(sef));
        Assert.Equal((HttpStatusCode.NotFound, null), await Film(sef, "altul"));
        Assert.Equal((HttpStatusCode.Forbidden, null), await Film(om));
        Assert.Equal((HttpStatusCode.Unauthorized, null), await Film(new('x', 43)));
        // Cine nu mai e administrator pierde filmul la următoarea intrare, și pe telefoanele dinainte.
        await CheieDe(false);
        Assert.Equal((HttpStatusCode.Forbidden, null), await Film(sef));
    }

    [Fact]
    public void Baza_dinainte_de_administratori_merge_mai_departe()
    {
        var dosar = Directory.CreateDirectory(Path.Combine(b.Date, "veche")).FullName;
        using (var c = new Microsoft.Data.Sqlite.SqliteConnection($"Data Source={dosar}/conturi.db;Pooling=False"))
        {
            c.Open();
            using var k = c.CreateCommand();
            k.CommandText = $"CREATE TABLE conturi (id INTEGER PRIMARY KEY, subiect TEXT NOT NULL UNIQUE, nume TEXT NOT NULL, creat INTEGER NOT NULL); INSERT INTO conturi (subiect, nume, creat) VALUES ('{Ana}', 'Ana', 1)";
            k.ExecuteNonQuery();
        }
        using var d = new Conturi(dosar, b.Ceas, b.CheieTtr);
        var (cod, eu) = d.Intra(new() { Bilet = Semneaza(Bilet(Ana)), Dovada = Dovada }, () => false);
        Assert.Equal(200, cod);
        Assert.Equal(403, d.Filmul(new() { Cheie = eu!.Cheie, Traseu = "jepii-mici" }).Cod);
    }

    [Fact]
    public async Task Cheia_nefolosita_moare_iar_cele_vechi_fac_loc()
    {
        var c = await Cheie(Ana);
        b.Ceas.Treci(170);
        Assert.Equal(HttpStatusCode.OK, (await Istoric(c)).Cod);
        b.Ceas.Treci(170);
        Assert.Equal(HttpStatusCode.OK, (await Istoric(c)).Cod);
        for (var i = 0; i < Conturi.MaxChei; i++) { b.Ceas.Acum += 1000; await Cheie(Ana); }
        Assert.Equal(HttpStatusCode.Unauthorized, (await Istoric(c)).Cod);
        c = await Cheie(Ana);
        b.Ceas.Treci(181);
        Assert.Equal(HttpStatusCode.Unauthorized, (await Istoric(c)).Cod);
        Assert.True(b.Conturi.Curata() > 0);
    }

    [Fact]
    public async Task Copia_zilnica_se_poate_folosi_si_ramane_sapte_zile()
    {
        var c = await Cheie(Ana);
        await Istoric(c, Intrare(I1, 5));
        for (var i = 0; i < 9; i++) { b.Ceas.Treci(1); b.Intretinere.Ruleaza(); }
        var l = Directory.GetFiles(Path.Combine(b.Date, "copii"), "conturi-*.db").Order().ToList();
        Assert.Equal(7, l.Count);
        var alt = Directory.CreateDirectory(Path.Combine(b.Date, "restaurat")).FullName;
        File.Copy(l[^1], Path.Combine(alt, "conturi.db"));
        using var d = new Conturi(alt, b.Ceas, null);
        Assert.Equal(I1, Assert.Single(d.Sincronizeaza(new() { Cheie = c }).R!.Istoric).Id);
    }

    [Theory]
    [InlineData(null)]
    [InlineData("")]
    [InlineData("nu e o cheie")]
    public async Task Fara_cheia_ttr_restul_serverului_merge(string? cheie)
    {
        await using var fara = new Banc { CheieTtr = cheie };
        await fara.Porneste();
        using var r = await fara.Trimite(new JsonObject { ["bilet"] = Semneaza(Bilet(Ana)), ["dovada"] = Dovada }.ToJsonString(), cale: "/api/cont/intra");
        Assert.Equal(HttpStatusCode.ServiceUnavailable, r.StatusCode);
        Assert.Equal("nu", await fara.Http.GetStringAsync(fara.Adresa + "/api/cont"));
        Assert.Equal("da", await b.Http.GetStringAsync(b.Adresa + "/api/cont"));
        Assert.Empty((await fara.Telefon().Sinc()).Rapoarte);
    }
}
