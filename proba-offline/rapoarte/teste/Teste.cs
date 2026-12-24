using System.Diagnostics;
using System.Net;
using System.Text;
using System.Text.Json.Nodes;

namespace Rapoarte.Teste;

public class Teste : IAsyncLifetime
{
    Banc b = null!;
    public async Task InitializeAsync() => b = await Banc.Nou();
    public async Task DisposeAsync() => await b.DisposeAsync();

    const long Ora = 3_600_000;

    /// Cum vede raportul un telefon care abia vine; null dacă nu e în lista activă.
    async Task<Raport?> Vede(string id) => (await b.Telefon().Sinc()).Rapoarte.SingleOrDefault(r => r.Id == id);
    static void Refuzat(Raspuns r, string id, string motiv) => Assert.Equal(new Refuz(id, motiv), Assert.Single(r.Refuzate));

    // ---- Trimis și primit ----

    [Fact]
    public async Task Raportul_ajunge_la_ceilalti_fara_codul_telefonului()
    {
        Telefon a = b.Telefon(), c = b.Telefon();
        var id = Telefon.Id();
        var r = await a.Sinc([a.Raport(id, "urs", nota: "ursoaică cu pui")]);
        Assert.Equal(new Raport(id, "urs", 25.44, 45.41, "ursoaică cu pui", b.Ceas.Acum, b.Ceas.Acum, 0, 0, false, true), Assert.Single(r.Rapoarte));
        var text = await (await b.Trimite(c.Cerere().ToJsonString())).Content.ReadAsStringAsync();
        Assert.Contains("\"meu\":false", text);
        Assert.Contains("ursoaică", text);
        Assert.DoesNotContain(a.Cod, text);
        foreach (var f in Directory.GetFiles(b.Date)) Assert.DoesNotContain(a.Cod, Encoding.Latin1.GetString(Citeste(f)));
    }

    static byte[] Citeste(string f)
    {
        using var s = new FileStream(f, FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
        var o = new MemoryStream();
        s.CopyTo(o);
        return o.ToArray();
    }

    [Fact]
    public async Task Cererea_repetata_nu_schimba_nimic()
    {
        Telefon a = b.Telefon(), c = b.Telefon();
        var id = await c.Pune();
        b.Ceas.Acum += Ora;
        var cerere = a.Cerere([a.Raport()], [a.Vot(id, true)], [Telefon.Id()]);
        var r1 = await a.Trimite((JsonObject)cerere.DeepClone());
        // Repetată mai târziu, cu `acum` nou: ora corectată iese puțin alta.
        b.Ceas.Acum += 7000;
        cerere["acum"] = b.Ceas.Acum - 20;
        var r2 = await a.Trimite(cerere);
        Assert.Empty(r2.Refuzate);
        Assert.Equal(r1.Seq, r2.Seq);
        Assert.Equal(r1.Rapoarte, r2.Rapoarte);
    }

    [Fact]
    public async Task Acelasi_id_de_la_alt_telefon_e_gresit()
    {
        Telefon a = b.Telefon(), c = b.Telefon();
        var id = await a.Pune();
        Refuzat(await c.Sinc([c.Raport(id, "urs")]), id, "gresit");
        Assert.Equal("copac", (await Vede(id))!.Tip);
    }

    [Fact]
    public async Task Listele_pot_lipsi()
    {
        var h = await b.Trimite($$"""{"telefon":"{{Telefon.Id()}}","acum":{{b.Ceas.Acum}},"altceva":[1]}""");
        Assert.Equal(HttpStatusCode.OK, h.StatusCode);
        Assert.Equal("""
            ,"seq":0,"capat":true,"mai":false,"refuzate":[],"rapoarte":[]}
            """, (await h.Content.ReadAsStringAsync())[$"{{\"ora\":{b.Ceas.Acum},\"baza\":\"{Telefon.Id()}\"".Length..]);
    }

    // ---- Validare ----

    [Theory]
    [InlineData("tip", "\"balaur\"")]
    [InlineData("tip", "null")]
    [InlineData("lon", "-180.01")]
    [InlineData("lon", "180.01")]
    [InlineData("lat", "-85.01")]
    [InlineData("lat", "85.01")]
    [InlineData("lat", "null")]
    [InlineData("lon", "1e999")]
    [InlineData("creat", "null")]
    [InlineData("creat", "1e300")]
    [InlineData("creat", "-5")]
    [InlineData("id", "\"nu-e-uuid\"")]
    public async Task Elementul_gresit_nu_le_strica_pe_celelalte(string camp, string valoare)
    {
        var a = b.Telefon();
        var rau = a.Raport();
        rau[camp] = "AICI";
        var bun = Telefon.Id();
        var corp = a.Cerere([rau, a.Raport(bun)]).ToJsonString().Replace("\"AICI\"", valoare);
        var h = await b.Trimite(corp);
        Assert.Equal(HttpStatusCode.OK, h.StatusCode);
        var r = JsonNode.Parse(await h.Content.ReadAsStringAsync())!;
        Assert.Equal("gresit", (string?)r["refuzate"]!.AsArray().Single()!["motiv"]);
        Assert.Equal(camp == "id" ? "nu-e-uuid" : (string?)rau["id"], (string?)r["refuzate"]![0]!["id"]);
        Assert.Equal(bun, (string?)r["rapoarte"]!.AsArray().Single()!["id"]);
    }

    [Fact]
    public async Task Marginile_sunt_bune_si_timpul_poate_avea_zecimale()
    {
        var a = b.Telefon();
        JsonObject x = a.Raport(), y = a.Raport();
        (x["lon"], x["lat"], y["lon"], y["lat"]) = (-180, -85, 180, 85);
        x["creat"] = b.Ceas.Acum - 10.4;
        Assert.Equal(2, (await a.Sinc([x, y])).Rapoarte.Count);
    }

    [Fact]
    public async Task Votul_si_stergerea_gresite()
    {
        var a = b.Telefon();
        var v = a.Vot(Telefon.Id(), true);
        v["maiE"] = null;
        var r = await a.Sinc(voturi: [v], sterse: ["x"]);
        Assert.Equal(["gresit", "gresit"], r.Refuzate.Select(x => x.Motiv));
    }

    [Fact]
    public async Task Nota_se_taie_si_se_curata()
    {
        var a = b.Telefon();
        async Task<string> Nota(string n) { var id = Telefon.Id(); return (await a.Sinc([a.Raport(id, nota: n)])).Rapoarte.Single(r => r.Id == id).Nota; }
        Assert.Equal(160, (await Nota(new string('ă', 500))).Length);
        Assert.Equal(new string('a', 159), await Nota(new string('a', 159) + "🐻"));
        Assert.Equal("un doi trei", await Nota(" un\r\n\tdoi\0\u202etrei\u007f "));
        Assert.Equal("'; DROP TABLE rapoarte; --", await Nota("'; DROP TABLE rapoarte; --"));
    }

    [Theory]
    [InlineData("")]
    [InlineData("null")]
    [InlineData("[]")]
    [InlineData("{")]
    [InlineData("{}")]
    [InlineData("""{"telefon":"T","acum":NaN}""")]
    [InlineData("""{"telefon":"T","acum":null}""")]
    [InlineData("""{"telefon":null,"acum":1}""")]
    [InlineData("""{"telefon":"abc","acum":1}""")]
    [InlineData("""{"telefon":"T","acum":1e999}""")]
    [InlineData("""{"telefon":"T","acum":1,"dupa":-1}""")]
    [InlineData("""{"telefon":"T","acum":1,"dupa":99999999999999999999}""")]
    [InlineData("""{"telefon":"T","acum":1,"rapoarte":null}""")]
    [InlineData("""{"telefon":"T","acum":1,"rapoarte":[null]}""")]
    [InlineData("""{"telefon":"T","acum":1,"rapoarte":[{}]}""")]
    [InlineData("""{"telefon":"T","acum":1,"rapoarte":{}}""")]
    [InlineData("""{"telefon":"T","acum":1,"voturi":[{"id":"T","maiE":"da","la":1}]}""")]
    [InlineData("""{"telefon":"T","acum":1,"sterse":[null]}""")]
    [InlineData("""{"telefon":"T","acum":1,"sterse":["\ud800"]}""")]
    public async Task Cererea_gresita_da_400(string corp) =>
        Assert.Equal(HttpStatusCode.BadRequest, (await b.Trimite(corp.Replace("\"T\"", $"\"{Telefon.Id()}\""))).StatusCode);

    [Fact]
    public async Task Marimea_cererii()
    {
        var a = b.Telefon();
        Assert.Empty((await a.Sinc(sterse: Enumerable.Range(0, 50).Select(_ => Telefon.Id()))).Refuzate);
        Assert.Equal(HttpStatusCode.BadRequest, (await b.Trimite(a.Cerere(sterse: Enumerable.Range(0, 51).Select(_ => Telefon.Id())).ToJsonString())).StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, (await b.Trimite("{\"sterse\":" + new string('[', 60_000))).StatusCode);

        var corp = a.Cerere().ToJsonString();
        Assert.Equal(HttpStatusCode.OK, (await b.Trimite(corp.PadRight(65536))).StatusCode);
        Assert.Equal(HttpStatusCode.RequestEntityTooLarge, (await b.Trimite(corp.PadRight(65537), origine: "https://localhost")).StatusCode);
        // Și fără Content-Length.
        var c = new HttpRequestMessage(HttpMethod.Post, b.Adresa + "/api/sincronizeaza") { Content = new StringContent(corp.PadRight(200_000), System.Text.Encoding.UTF8, "application/json") };
        c.Headers.TransferEncodingChunked = true;
        Assert.Equal(HttpStatusCode.RequestEntityTooLarge, (await b.Http.SendAsync(c)).StatusCode);
    }

    // ---- Ceasul telefonului ----

    [Theory]
    [InlineData(5 * Ora)]
    [InlineData(-400 * 24 * Ora)]
    public async Task Ceasul_gresit_al_telefonului_se_corecteaza(long decalaj)
    {
        var a = b.Telefon();
        a.Decalaj = decalaj;
        var id = await a.Pune(creat: a.Ora - Ora);
        Assert.Equal(b.Ceas.Acum - Ora, (await Vede(id))!.Creat);
        await a.Voteaza(id, true, a.Ora - 1000);
        Assert.Equal(b.Ceas.Acum - 1000, (await Vede(id))!.Confirmat);
    }

    [Fact]
    public async Task Timpii_raman_intre_acum_30_de_zile_si_acum()
    {
        var a = b.Telefon();
        Assert.Equal(b.Ceas.Acum, (await Vede(await a.Pune(creat: a.Ora + 9 * Ora)))!.Creat);
        Assert.Equal(b.Ceas.Acum - 30 * Reguli.Zi, (await Vede(await a.Pune(creat: 5)))!.Creat);
    }

    // ---- Voturi ----

    [Fact]
    public async Task Doua_voturi_nu_mai_e_il_termina_si_unul_nou_il_readuce()
    {
        Telefon a = b.Telefon(), c = b.Telefon(), d = b.Telefon(), e = b.Telefon();
        var id = await a.Pune();
        b.Ceas.Acum += Ora;
        await c.Voteaza(id, false);
        await c.Voteaza(id, false, c.Ora + 5);
        Assert.Equal((0, 1, false), await Stare(id));
        await d.Voteaza(id, false);
        Assert.Null(await Vede(id));
        var g = (await a.Sinc()).Rapoarte.Single();
        Assert.True(g.Gata);
        Assert.Equal(2, g.Nu);
        b.Ceas.Acum += Ora;
        await e.Voteaza(id, true);
        Assert.Equal((1, 0, false), await Stare(id));
        Assert.Equal(b.Ceas.Acum, (await Vede(id))!.Confirmat);
        Assert.False((await a.Sinc()).Rapoarte.Single().Gata);
    }

    async Task<(int, int, bool)> Stare(string id) { var r = (await Vede(id))!; return (r.Da, r.Nu, r.Gata); }

    [Fact]
    public async Task Autorul_singur_il_termina_cu_nu_mai_e()
    {
        Telefon a = b.Telefon(), c = b.Telefon();
        var id = await a.Pune();
        b.Ceas.Acum += Ora;
        await c.Voteaza(id, true);
        await a.Voteaza(id, false, a.Ora - 1000);
        Assert.Equal((1, 0, false), await Stare(id));
        await a.Voteaza(id, false, a.Ora + 1000 - 1000);
        // La aceeași clipă cu confirmarea nu e „după”.
        Assert.NotNull(await Vede(id));
        b.Ceas.Acum += 1000;
        await a.Voteaza(id, false);
        Assert.Null(await Vede(id));
        b.Ceas.Acum += 1000;
        await a.Voteaza(id, true);
        Assert.Equal((2, 0, false), await Stare(id));
    }

    [Fact]
    public async Task Autorul_se_razgandeste_imediat_dupa_o_cerere_lenta()
    {
        var a = b.Telefon();
        var id = Telefon.Id();
        var cerere = a.Cerere([a.Raport(id)]);
        long creat = a.Ora;
        b.Ceas.Acum += 8000;
        await a.Trimite(cerere);
        await a.Voteaza(id, false, creat + 3000);
        Assert.Null(await Vede(id));
    }

    [Fact]
    public async Task Conteaza_votul_cel_mai_nou_oricum_ar_ajunge()
    {
        Telefon a = b.Telefon(), c = b.Telefon();
        var id = await a.Pune();
        var t = b.Ceas.Acum;
        b.Ceas.Acum += 5 * Ora;
        await c.Voteaza(id, true, t + 3 * Ora);
        await c.Voteaza(id, false, t + 2 * Ora);
        Assert.Equal((1, 0, false), await Stare(id));
        await c.Sinc(voturi: [c.Vot(id, false, t + 4 * Ora), c.Vot(id, true, t + Ora)]);
        Assert.Equal((0, 1, false), await Stare(id));
        // Vechi pe drum: cererea a stat 6 s, dar votul e tot cel dinainte.
        var vechi = c.Cerere(voturi: [c.Vot(id, true, t + 4 * Ora - 1000)]);
        b.Ceas.Acum += 6000;
        await c.Trimite(vechi);
        Assert.Equal((0, 1, false), await Stare(id));
    }

    [Fact]
    public async Task Nu_mai_e_dinainte_de_confirmare_nu_se_numara()
    {
        Telefon a = b.Telefon(), c = b.Telefon(), d = b.Telefon(), e = b.Telefon();
        var id = await a.Pune();
        var t = b.Ceas.Acum;
        b.Ceas.Acum += 5 * Ora;
        await e.Voteaza(id, true, t + 3 * Ora);
        await c.Voteaza(id, false, t + Ora);
        await d.Voteaza(id, false, t + 2 * Ora);
        Assert.Equal((1, 0, false), await Stare(id));
        Assert.Equal(t + 3 * Ora, (await Vede(id))!.Confirmat);
    }

    [Fact]
    public async Task Votul_pentru_un_raport_necunoscut_e_primit_si_ignorat()
    {
        var a = b.Telefon();
        var id = Telefon.Id();
        var r = await a.Sinc(voturi: [a.Vot(id, false)], sterse: [Telefon.Id()]);
        Assert.Empty(r.Refuzate);
        Assert.Equal(0, r.Seq);
        await a.Pune();
        Assert.Equal(0, (await b.Telefon().Sinc()).Rapoarte.Single().Nu);
    }

    // ---- Ștergere ----

    [Fact]
    public async Task Doar_autorul_sterge_si_ramane_sters()
    {
        Telefon a = b.Telefon(), c = b.Telefon();
        var id = await a.Pune();
        Refuzat(await c.Sinc(sterse: [id]), id, "gresit");
        Assert.NotNull(await Vede(id));
        Assert.Empty((await a.Sinc(sterse: [id])).Refuzate);
        var g = (await c.Sinc()).Rapoarte.Single();
        Assert.True(g.Gata);
        b.Ceas.Acum += Ora;
        await c.Voteaza(id, true);
        var seq = a.Seq;
        await a.Sinc([a.Raport(id)], [a.Vot(id, true)], [id]);
        Assert.Null(await Vede(id));
        Assert.Equal(seq, a.Seq);
    }

    [Fact]
    public async Task Sters_dupa_ce_se_terminase_din_voturi_nu_mai_revine()
    {
        Telefon a = b.Telefon(), c = b.Telefon();
        var id = await a.Pune();
        b.Ceas.Acum += Ora;
        await a.Voteaza(id, false);
        await a.Sinc(sterse: [id]);
        b.Ceas.Acum += Ora;
        await c.Voteaza(id, true);
        Assert.Null(await Vede(id));
    }

    // ---- Expirare și curățenie ----

    [Theory]
    [InlineData("urs", 2)]
    [InlineData("caini", 2)]
    [InlineData("zapada", 7)]
    [InlineData("rupta", 60)]
    [InlineData("copac", 60)]
    [InlineData("apa", 30)]
    [InlineData("altceva", 14)]
    [InlineData("inchis", 0)]
    [InlineData("marcaj", 0)]
    public async Task Expira_si_se_curata(string tip, int zile)
    {
        Telefon a = b.Telefon(), vechi = b.Telefon();
        var id = await a.Pune(tip);
        await vechi.Sinc();
        if (zile == 0)
        {
            b.Ceas.Treci(1000);
            b.Depozit.Curata();
            Assert.NotNull(await Vede(id));
            return;
        }
        b.Ceas.Acum += zile * Reguli.Zi - 1;
        Assert.NotNull(await Vede(id));
        b.Ceas.Acum++;
        Assert.Null(await Vede(id));
        b.Ceas.Acum += 90 * Reguli.Zi - 1;
        Assert.Equal(0, b.Depozit.Curata());
        b.Ceas.Acum++;
        Assert.Equal(1, b.Depozit.Curata());
    }

    [Fact]
    public async Task Un_expirat_reconfirmat_revine()
    {
        Telefon a = b.Telefon(), c = b.Telefon();
        var id = await a.Pune("urs");
        b.Ceas.Treci(3);
        Assert.Null(await Vede(id));
        await c.Voteaza(id, true);
        Assert.NotNull(await Vede(id));
    }

    [Fact]
    public async Task Dupa_curatenie_cine_a_ramas_in_urma_ia_lista_de_la_zero()
    {
        Telefon a = b.Telefon(), urma = b.Telefon(), laZi = b.Telefon();
        var id = await a.Pune("inchis");
        await urma.Sinc();
        await a.Sinc(sterse: [id]);
        await laZi.Sinc();
        b.Ceas.Treci(89);
        Assert.Equal(0, b.Depozit.Curata());
        b.Ceas.Treci(1);
        Assert.Equal(1, b.Depozit.Curata());
        var ramas = await a.Pune("inchis");
        var r = await urma.Sinc();
        Assert.True(r.Capat);
        Assert.Equal(ramas, Assert.Single(r.Rapoarte).Id);
        Assert.False((await laZi.Sinc()).Capat);
    }

    // ---- Pagini și listă completă ----

    /// Rapoarte puse direct în bază, ca să nu dureze limitele.
    void Umple(int n, string tip = "inchis") => b.Sql($"""
        WITH RECURSIVE x(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM x WHERE i < {n})
        INSERT INTO rapoarte (id, autor, tip, lon, lat, nota, creat, creat_brut, primit, confirmat, seq)
        SELECT printf('00000000-0000-4000-8000-%012d', i + (SELECT seq FROM stare)), x'00', '{tip}', 25, 45, '', {b.Ceas.Acum}, 0, 0, {b.Ceas.Acum}, i + (SELECT seq FROM stare) FROM x;
        UPDATE stare SET seq = seq + {n};
        """);

    [Fact]
    public async Task Paginile_vin_in_ordine_si_doar_prima_e_capat()
    {
        Umple(1001);
        var a = b.Telefon();
        Raspuns r1 = await a.Sinc(), r2 = await a.Sinc(), r3 = await a.Sinc(), r4 = await a.Sinc();
        Assert.Equal([(500, true, true, 500L), (500, false, true, 1000L), (1, false, false, 1001L), (0, false, false, 1001L)],
            new[] { r1, r2, r3, r4 }.Select(r => (r.Rapoarte.Count, r.Capat, r.Mai, r.Seq)));
        Assert.Equal(1001, r1.Rapoarte.Concat(r2.Rapoarte).Concat(r3.Rapoarte).Select(r => r.Id).Order().Distinct().Count());
        Umple(500);
        Assert.False((await a.Sinc()).Mai);
    }

    [Fact]
    public async Task Lista_completa_pe_pagini_se_termina_si_dupa_o_curatenie_mai_noua()
    {
        Umple(1200);
        var autor = b.Telefon();
        var id = await autor.Pune();
        await autor.Sinc(sterse: [id]);
        b.Ceas.Treci(91);
        Assert.Equal(1, b.Depozit.Curata());

        var a = b.Telefon();
        var pagini = new List<Raspuns>();
        do pagini.Add(await a.Sinc()); while (pagini[^1].Mai && pagini.Count < 10);
        Assert.Equal([true, false, false], pagini.Select(p => p.Capat));
        Assert.Equal(1200, pagini.Sum(p => p.Rapoarte.Count));
        Assert.DoesNotContain('~', a.Baza);
        Assert.False((await a.Sinc()).Capat);
    }

    [Fact]
    public async Task Cand_ia_lista_de_la_zero()
    {
        var a = b.Telefon();
        Assert.True((await a.Sinc()).Capat);
        Assert.False((await a.Sinc()).Capat);
        a.Seq = 5;
        var r = await a.Sinc();
        Assert.True(r.Capat);
        Assert.Equal(0, r.Seq);
        a.Baza = Telefon.Id();
        Assert.True((await a.Sinc()).Capat);
        var veche = a.Baza;
        Assert.NotEqual(veche, b.Depozit.BazaNoua());
        Assert.True((await a.Sinc()).Capat);
        Assert.NotEqual(veche, a.Baza);
    }

    [Fact]
    public async Task Repornirea_pastreaza_tot()
    {
        var a = b.Telefon();
        var id = await a.Pune();
        await b.Opreste();
        await b.Porneste();
        var r = await a.Sinc();
        Assert.False(r.Capat);
        Assert.NotNull(await Vede(id));
    }

    // ---- Limite ----

    [Fact]
    public async Task Limita_de_rapoarte_pe_telefon()
    {
        var a = b.Telefon();
        var l = Enumerable.Range(0, 32).Select(_ => a.Raport()).ToList();
        string x = (string)l[30]!["id"]!, y = (string)l[31]!["id"]!;
        // Votul și ștergerea celor amânate se amână și ele, altfel s-ar pierde.
        var r = await a.Sinc(l, [a.Vot(x, true)], [y]);
        Assert.Equal([new(x, "limita"), new(y, "limita")], r.Refuzate);
        Assert.Equal(30, r.Rapoarte.Count);
        Assert.Empty((await a.Sinc([(JsonObject)l[0].DeepClone()])).Refuzate);
        b.Ceas.Treci(1);
        Assert.Empty((await a.Sinc([a.Raport(x)])).Refuzate);
    }

    [Fact]
    public async Task Limita_de_voturi_pe_telefon()
    {
        Telefon a = b.Telefon(), c = b.Telefon();
        var id = await a.Pune();
        b.Ceas.Acum += Ora;
        for (var i = 0; i < 4; i++)
        {
            var i1 = i;
            Assert.Empty((await c.Sinc(voturi: Enumerable.Range(0, 50).Select(j => c.Vot(id, j % 2 == 0, c.Ora - 1000 + i1 * 50 + j)))).Refuzate);
        }
        Refuzat(await c.Sinc(voturi: [c.Vot(id, true)]), id, "limita");
        // Cel repetat e tot primit.
        await c.Voteaza(id, false, c.Ora - 1000 + 199);
        await a.Voteaza(id, true);
        b.Ceas.Treci(1);
        await c.Voteaza(id, true);
    }

    [Fact]
    public async Task Limita_de_rapoarte_pe_ip()
    {
        for (var i = 0; i < 10; i++)
        {
            var a = b.Telefon();
            a.Ip = "10.1.1.1";
            Assert.Empty((await a.Sinc(Enumerable.Range(0, 30).Select(_ => a.Raport()))).Refuzate);
        }
        var c = b.Telefon();
        c.Ip = "10.1.1.1";
        var id = Telefon.Id();
        Refuzat(await c.Sinc([c.Raport(id)]), id, "limita");
        await b.Telefon().Pune();
        b.Ceas.Treci(25 / 24.0);
        await c.Pune();
    }

    [Fact]
    public async Task Limita_de_voturi_pe_ip()
    {
        var id = await b.Telefon().Pune("inchis");
        b.Ceas.Acum += Ora;
        for (var i = 0; i < 20; i++)
        {
            var a = b.Telefon();
            a.Ip = "10.1.1.2";
            Assert.Empty((await a.Sinc(voturi: Enumerable.Range(0, 50).Select(j => a.Vot(id, true, a.Ora - 1000 + j)))).Refuzate);
        }
        var c = b.Telefon();
        c.Ip = "10.1.1.2";
        Refuzat(await c.Sinc(voturi: [c.Vot(id, true)]), id, "limita");
        await b.Telefon().Voteaza(id, true);
        b.Ceas.Treci(25 / 24.0);
        await c.Voteaza(id, true);
    }

    [Fact]
    public void Baza_plina_amana_scrierile_dar_se_citeste()
    {
        using var d = new Depozit(b.Date, b.Ceas, maxOcteti: 1);
        var id = Telefon.Id();
        var r = d.Sincronizeaza(new byte[32], b.Ceas.Acum, "", 0, [new() { Id = id, Tip = "copac", Lon = 25, Lat = 45, Creat = b.Ceas.Acum }], [], [], () => true, () => true);
        Refuzat(r, id, "limita");
        Assert.True(r.Capat);
    }

    [Theory]
    [InlineData("text/plain")]
    [InlineData("application/x-www-form-urlencoded")]
    public async Task Doar_json(string tip)
    {
        var a = b.Telefon();
        using var http = new HttpClient();
        using var h = await http.PostAsync(b.Adresa + "/api/sincronizeaza", new StringContent(a.Cerere([a.Raport()]).ToJsonString(), System.Text.Encoding.UTF8, tip));
        Assert.Equal(HttpStatusCode.UnsupportedMediaType, h.StatusCode);
    }

    [Fact]
    public async Task Limita_de_cereri_pe_minut()
    {
        var a = b.Telefon();
        for (var i = 0; i < 60; i++) await a.Sinc();
        using var h = await b.Trimite(a.Cerere().ToJsonString(), a.Ip, "https://localhost");
        Assert.Equal(HttpStatusCode.TooManyRequests, h.StatusCode);
        Assert.Equal("https://localhost", h.Headers.GetValues("Access-Control-Allow-Origin").Single());
        await b.Telefon().Sinc();
        b.Ceas.Acum += 65_000;
        await a.Sinc();
    }

    [Fact]
    public void Memoria_limitelor_e_marginita()
    {
        var l = new Limite(b.Ceas, 1000);
        for (ulong i = 0; i < 50_000; i++) { l.Cerere(i); l.Raport(i); if (i % 10 == 0) b.Ceas.Acum++; }
        Assert.InRange(l.Adrese, 900, 1000);
    }

    [Theory]
    [InlineData("6.6.6.6, 1.2.3.4, 172.18.0.2", 2, "1.2.3.4")]
    [InlineData("1.2.3.4", 1, "1.2.3.4")]
    [InlineData("6.6.6.6,[2001:db8::1]:443", 1, "2001:db8::1")]
    [InlineData("1.2.3.4", 2, null)]
    [InlineData("1.2.3.4, vai", 1, null)]
    [InlineData(null, 1, null)]
    public void Adresa_din_antet(string? antet, int proxiuri, string? asteptat) => Assert.Equal(asteptat, Limite.DinAntet(antet, proxiuri)?.ToString());

    [Fact]
    public void Ipv6_se_grupeaza_pe_64()
    {
        static ulong K(string s) => Limite.Cheie(IPAddress.Parse(s));
        Assert.Equal(K("2001:db8:1:2::1"), K("2001:db8:1:2:ffff::9"));
        Assert.NotEqual(K("2001:db8:1:2::1"), K("2001:db8:1:3::1"));
        Assert.Equal(K("1.2.3.4"), K("::ffff:1.2.3.4"));
        Assert.NotEqual(K("1.2.3.4"), K("1.2.3.5"));
    }

    // ---- CORS ----

    [Fact]
    public async Task Cors_doar_pentru_aplicatie()
    {
        async Task<HttpResponseMessage> Intreaba(string origine)
        {
            var c = new HttpRequestMessage(HttpMethod.Options, b.Adresa + "/api/sincronizeaza");
            c.Headers.Add("Origin", origine);
            c.Headers.Add("Access-Control-Request-Method", "POST");
            return await b.Http.SendAsync(c);
        }
        var bun = await Intreaba("https://localhost");
        Assert.Equal(HttpStatusCode.NoContent, bun.StatusCode);
        Assert.Equal("https://localhost", bun.Headers.GetValues("Access-Control-Allow-Origin").Single());
        Assert.Contains("POST", bun.Headers.GetValues("Access-Control-Allow-Methods").Single());
        Assert.False((await Intreaba("https://rau.example")).Headers.Contains("Access-Control-Allow-Origin"));
        Assert.False((await b.Trimite("{}", origine: "https://rau.example")).Headers.Contains("Access-Control-Allow-Origin"));
        Assert.True((await b.Trimite("{}", origine: "https://localhost")).Headers.Contains("Access-Control-Allow-Origin"));
    }

    // ---- Blocare și subcomenzi ----

    [Fact]
    public async Task Blocatul_nu_mai_trimite_nimic_dar_citeste()
    {
        Telefon a = b.Telefon(), c = b.Telefon();
        string unu = await a.Pune(), doi = await a.Pune(), alt = await c.Pune();
        Assert.Equal(2, b.Depozit.Blocheaza(unu));
        Assert.Null(await Vede(unu));
        Assert.Null(await Vede(doi));
        var nou = Telefon.Id();
        var r = await a.Sinc([a.Raport(nou)], [a.Vot(alt, false)], [doi]);
        Assert.Equal([new(nou, "blocat"), new(alt, "blocat"), new(doi, "blocat")], r.Refuzate);
        Assert.Equal(3, r.Rapoarte.Count);
        Assert.Equal(0, (await Vede(alt))!.Nu);
    }

    static async Task<(int, string)> Comanda(string date, string adresa, params string[] args)
    {
        var i = new ProcessStartInfo("dotnet", [typeof(Program).Assembly.Location, .. args]) { RedirectStandardOutput = true, RedirectStandardError = true };
        i.Environment["DATE"] = date;
        i.Environment["ASPNETCORE_URLS"] = adresa;
        using var p = Process.Start(i)!;
        var text = await p.StandardOutput.ReadToEndAsync() + await p.StandardError.ReadToEndAsync();
        await p.WaitForExitAsync();
        return (p.ExitCode, text);
    }

    [Fact]
    public async Task Subcomenzile_merg_cu_serverul_pornit()
    {
        Telefon a = b.Telefon(), c = b.Telefon();
        string unu = await a.Pune(), doi = await c.Pune();
        await a.Sinc();
        var (cod, text) = await Comanda(b.Date, b.Adresa, "lista", "1");
        Assert.Equal(0, cod);
        Assert.Contains(doi, text);
        Assert.DoesNotContain(unu, text);
        Assert.DoesNotContain(c.Cod, text);
        Assert.Equal(0, (await Comanda(b.Date, b.Adresa, "sterge", doi)).Item1);
        Assert.True((await a.Sinc()).Rapoarte.Single().Gata);
        Assert.Equal(1, (await Comanda(b.Date, b.Adresa, "sterge", Telefon.Id())).Item1);
        Assert.Equal(0, (await Comanda(b.Date, b.Adresa, "blocheaza", unu)).Item1);
        Assert.Equal("blocat", (await a.Sinc([a.Raport()])).Refuzate.Single().Motiv);
        Assert.Equal(0, (await Comanda(b.Date, b.Adresa, "baza-noua")).Item1);
        Assert.True((await a.Sinc()).Capat);
        Assert.Equal(0, (await Comanda(b.Date, b.Adresa, "sanatate")).Item1);
        Assert.Equal(1, (await Comanda(b.Date, "http://127.0.0.1:1", "sanatate")).Item1);
        Assert.Equal(2, (await Comanda(b.Date, b.Adresa, "sterge")).Item1);
        var gol = Path.Combine(b.Date, "gol");
        Assert.Equal(1, (await Comanda(gol, b.Adresa, "lista")).Item1);
        Assert.False(Directory.Exists(gol));
    }

    // ---- Copii ----

    [Fact]
    public async Task Copia_zilnica_pastreaza_sapte_si_curata()
    {
        var dosar = Path.Combine(b.Date, "copii");
        string Azi() => $"rapoarte-{b.Ceas.GetUtcNow():yyyy-MM-dd}.db";
        for (var i = 0; i < 100 && !File.Exists(Path.Combine(dosar, Azi())); i++) await Task.Delay(50);
        Assert.Equal(Azi(), Path.GetFileName(Assert.Single(Directory.GetFiles(dosar, "rapoarte-*"))));

        var a = b.Telefon();
        var id = await a.Pune("urs");
        b.Intretinere.Ruleaza();
        for (var i = 0; i < 9; i++) { b.Ceas.Treci(1); b.Intretinere.Ruleaza(); }
        var l = Directory.GetFiles(dosar, "rapoarte-*").Select(Path.GetFileName).Order().ToList();
        Assert.Equal(7, l.Count);
        Assert.Equal(Azi(), l[^1]);

        // Copia e o bază întreagă, pe care serverul o poate folosi.
        var alt = Directory.CreateDirectory(Path.Combine(b.Date, "restaurat")).FullName;
        File.Copy(Path.Combine(dosar, Azi()), Path.Combine(alt, "rapoarte.db"));
        using (var d = new Depozit(alt, b.Ceas)) Assert.Equal(id, Assert.Single(d.Lista(10)).Id);

        b.Ceas.Treci(92);
        b.Intretinere.Ruleaza();
        Assert.Empty(b.Depozit.Lista(10));
    }

    [Fact]
    public async Task Sanatate()
    {
        var h = await b.Http.GetAsync(b.Adresa + "/api/sanatate");
        Assert.Equal((HttpStatusCode.OK, "ok"), (h.StatusCode, await h.Content.ReadAsStringAsync()));
        Assert.Equal(HttpStatusCode.MethodNotAllowed, (await b.Http.GetAsync(b.Adresa + "/api/sincronizeaza")).StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await b.Http.GetAsync(b.Adresa + "/")).StatusCode);
    }

    [Fact]
    public async Task Cereri_deodata()
    {
        var l = await Task.WhenAll(Enumerable.Range(0, 100).Select(async _ => { var t = b.Telefon(); return await t.Sinc([t.Raport(), t.Raport()]); }));
        Assert.All(l, r => Assert.Empty(r.Refuzate));
        var r = await b.Telefon().Sinc();
        Assert.Equal((200, 200L), (r.Rapoarte.Count, r.Seq));
    }
}
