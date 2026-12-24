using System.Net;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;

namespace Rapoarte.Teste;

public class TesteLocuri : IAsyncLifetime
{
    Banc b = null!;
    public async Task InitializeAsync() => b = await Banc.Nou();
    public async Task DisposeAsync() => await b.DisposeAsync();

    const long Ora = 3_600_000;
    static readonly string Id = new('a', 32), Cod = new('S', 43);

    async Task<HttpResponseMessage> Cere(string cale, JsonObject c, string ip = "10.1.1.1") => await b.Trimite(c.ToJsonString(), ip, cale: "/api/loc/" + cale);
    static JsonObject Loc(long nr, string viu = "dml1", string? traseu = null, string? id = null, string? cod = null, int ore = 48)
    {
        var o = new JsonObject { ["id"] = id ?? Id, ["scriere"] = cod ?? Cod, ["nr"] = nr, ["ore"] = ore, ["viu"] = viu };
        if (traseu != null) o["traseu"] = traseu;
        return o;
    }
    async Task<JsonNode> Bun(string cale, JsonObject c)
    {
        using var r = await Cere(cale, c);
        Assert.Equal(HttpStatusCode.OK, r.StatusCode);
        return JsonNode.Parse(await r.Content.ReadAsStringAsync())!;
    }
    async Task<HttpStatusCode> Stare(string cale, JsonObject c, string ip = "10.1.1.1") { using var r = await Cere(cale, c, ip); return r.StatusCode; }
    static JsonObject Vezi(long dupa = 0, string? id = null) => new() { ["id"] = id ?? Id, ["dupa"] = dupa };

    [Fact]
    public async Task Cine_are_linkul_vede_ultimul_loc_si_traseul_o_singura_data()
    {
        Assert.False((bool)(await Bun("scrie", Loc(1, traseu: "dHJhc2V1")))["cere"]!);
        b.Ceas.Acum += 60_000;
        await Bun("scrie", Loc(2, "bm91"));
        var v = await Bun("vezi", Vezi());
        Assert.Equal(("bm91", "dHJhc2V1", 2L, b.Ceas.Acum), ((string?)v["viu"], (string?)v["traseu"], (long)v["nr"]!, (long)v["primit"]!));
        v = await Bun("vezi", Vezi(2));
        Assert.Null(v["viu"]);
        Assert.Null(v["traseu"]);
        v = await Bun("vezi", Vezi(1));
        Assert.Equal("bm91", (string?)v["viu"]);
        Assert.Null(v["traseu"]);
    }

    [Fact]
    public async Task Traseul_schimbat_in_timpul_turei_ajunge_si_la_cine_se_uita_deja()
    {
        await Bun("scrie", Loc(1, traseu: "dW51"));
        await Bun("scrie", Loc(2));
        Assert.Null((await Bun("vezi", Vezi(1)))["traseu"]);
        await Bun("scrie", Loc(3, traseu: "ZG9p"));
        await Bun("scrie", Loc(4));
        Assert.Equal("ZG9p", (string?)(await Bun("vezi", Vezi(2)))["traseu"]);
        Assert.Null((await Bun("vezi", Vezi(4)))["traseu"]);
    }

    [Fact]
    public async Task O_cerere_intarziata_nu_da_locul_inapoi()
    {
        await Bun("scrie", Loc(5, "bm91"));
        await Bun("scrie", Loc(4, "dmVjaGk="));
        Assert.Equal("bm91", (string?)(await Bun("vezi", Vezi()))["viu"]);
    }

    [Fact]
    public async Task Fara_traseu_il_cere()
    {
        Assert.True((bool)(await Bun("scrie", Loc(1)))["cere"]!);
        Assert.False((bool)(await Bun("scrie", Loc(2, traseu: "dA==")))["cere"]!);
        Assert.False((bool)(await Bun("scrie", Loc(3)))["cere"]!);
        Assert.Equal("dA==", (string?)(await Bun("vezi", Vezi()))["traseu"]);
    }

    [Fact]
    public async Task Doar_telefonul_poate_scrie_si_opri()
    {
        await Bun("scrie", Loc(1));
        Assert.Equal(HttpStatusCode.Forbidden, await Stare("scrie", Loc(2, cod: new('X', 43))));
        Assert.Equal(HttpStatusCode.Forbidden, await Stare("opreste", Loc(0, cod: new('X', 43))));
        Assert.Equal("dml1", (string?)(await Bun("vezi", Vezi()))["viu"]);
    }

    [Fact]
    public async Task Oprirea_sterge_pe_loc_si_nu_mai_porneste()
    {
        await Bun("scrie", Loc(1, "U0VDUkVUU0VDUkVU", "VFJBU0VVVFJBU0VV"));
        Assert.Equal(HttpStatusCode.OK, await Stare("opreste", Loc(0)));
        Assert.Equal(HttpStatusCode.OK, await Stare("opreste", Loc(0)));
        Assert.Equal(HttpStatusCode.Gone, await Stare("vezi", Vezi()));
        Assert.Equal(HttpStatusCode.Gone, await Stare("scrie", Loc(9)));
        foreach (var f in Directory.GetFiles(b.Date, "locuri.db*"))
        {
            using var s = new FileStream(f, FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
            var o = new MemoryStream();
            s.CopyTo(o);
            var t = Encoding.Latin1.GetString(o.ToArray());
            Assert.DoesNotContain("U0VDUkVU", t);
            Assert.DoesNotContain("VFJBU0VV", t);
            Assert.DoesNotContain(Cod, t);
        }
    }

    [Fact]
    public async Task Oprit_inainte_sa_ajunga_ceva_ramane_oprit()
    {
        Assert.Equal(HttpStatusCode.OK, await Stare("opreste", Loc(0)));
        Assert.Equal(HttpStatusCode.Gone, await Stare("scrie", Loc(1)));
    }

    [Fact]
    public async Task Linkul_se_stinge_la_orele_cerute_si_se_sterge()
    {
        await Bun("scrie", Loc(1, ore: 12));
        b.Ceas.Acum += 11 * Ora;
        await Bun("scrie", Loc(2, ore: 12));
        b.Ceas.Acum += 11 * Ora;
        await Bun("vezi", Vezi());
        b.Ceas.Acum += Ora;
        Assert.Equal(HttpStatusCode.NotFound, await Stare("vezi", Vezi()));
        Assert.Equal(1, b.Locuri.Curata());
    }

    [Fact]
    public async Task Tine_cel_mult_doua_saptamani()
    {
        await Bun("scrie", Loc(1));
        for (var i = 2; i < 15; i++) { b.Ceas.Treci(1); await Bun("scrie", Loc(i)); }
        b.Ceas.Treci(1);
        Assert.Equal(HttpStatusCode.NotFound, await Stare("vezi", Vezi()));
    }

    [Fact]
    public async Task Nu_intra_in_copii()
    {
        await Bun("scrie", Loc(1));
        // Serverul își face și el copia la pornire, în același fișier de lucru.
        Assert.True(SpinWait.SpinUntil(() => b.Depozit.AreCopiaDeAzi, 10_000));
        b.Depozit.Copiaza();
        var copie = Directory.GetFiles(Path.Combine(b.Date, "copii"), "rapoarte-*").Single();
        Assert.DoesNotContain("locuri", Encoding.Latin1.GetString(File.ReadAllBytes(copie)));
    }

    [Theory]
    [InlineData("id", "scurt")]
    [InlineData("id", "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA")]
    [InlineData("scriere", "scurt")]
    [InlineData("viu", "<b>")]
    [InlineData("viu", "")]
    [InlineData("traseu", "ș")]
    public async Task Greselile_primesc_400(string camp, string v)
    {
        var c = Loc(1);
        c[camp] = v;
        Assert.Equal(HttpStatusCode.BadRequest, await Stare("scrie", c));
    }

    [Fact]
    public async Task Marimi_ore_si_numar_gresite()
    {
        Assert.Equal(HttpStatusCode.BadRequest, await Stare("scrie", Loc(1, new('A', Locuri.MaxViu + 1))));
        Assert.Equal(HttpStatusCode.BadRequest, await Stare("scrie", Loc(1, ore: 49)));
        Assert.Equal(HttpStatusCode.BadRequest, await Stare("scrie", Loc(0)));
        Assert.Equal(HttpStatusCode.OK, await Stare("scrie", Loc(1, new('A', Locuri.MaxViu), new('A', Locuri.MaxTraseu))));
        Assert.Equal(HttpStatusCode.NotFound, await Stare("vezi", Vezi(id: new('b', 32))));
    }

    [Fact]
    public async Task Linkuri_noi_limitate_pe_adresa()
    {
        for (var i = 0; i < Reguli.LinkuriPeIp; i++) { if (i % 50 == 0) b.Ceas.Acum += 70_000; Assert.Equal(HttpStatusCode.OK, await Stare("scrie", Loc(1, id: $"{i:x32}"))); }
        b.Ceas.Acum += 70_000;
        Assert.Equal(HttpStatusCode.TooManyRequests, await Stare("scrie", Loc(1, id: $"{999:x32}")));
        // Cele începute merg mai departe, iar altcineva poate porni.
        Assert.Equal(HttpStatusCode.OK, await Stare("scrie", Loc(2, id: $"{1:x32}")));
        Assert.Equal(HttpStatusCode.OK, await Stare("scrie", Loc(1, id: $"{999:x32}"), "10.2.2.2"));
    }

    [Fact]
    public void Baza_de_la_v17_merge_mai_departe()
    {
        var d = Directory.CreateTempSubdirectory("locuri-").FullName;
        using (var c = new Microsoft.Data.Sqlite.SqliteConnection($"Data Source={d}/locuri.db;Pooling=False"))
        {
            c.Open();
            using var k = c.CreateCommand();
            k.CommandText = $"CREATE TABLE locuri (id TEXT PRIMARY KEY, scriere BLOB NOT NULL, creat INTEGER NOT NULL, primit INTEGER NOT NULL, pana INTEGER NOT NULL, nr INTEGER NOT NULL, viu TEXT, traseu TEXT, oprit INTEGER NOT NULL DEFAULT 0) WITHOUT ROWID; INSERT INTO locuri VALUES ('{Id}', x'00', {b.Ceas.Acum}, {b.Ceas.Acum}, {b.Ceas.Acum + Ora}, 7, 'dml1', 'dHI=', 0)";
            k.ExecuteNonQuery();
        }
        for (var i = 0; i < 2; i++)
        {
            using var l = new Locuri(d, b.Ceas);
            Assert.Equal("dHI=", l.Vezi(new() { Id = Id }).R!.Traseu);
        }
        Directory.Delete(d, true);
    }

    [Fact]
    public void Tabela_plina_refuza_doar_linkuri_noi()
    {
        var d = Directory.CreateTempSubdirectory("locuri-").FullName;
        using (var l = new Locuri(d, b.Ceas, 1))
        {
            ScrieLoc C(char id, long nr) => new() { Id = new(id, 32), Scriere = Cod, Nr = nr, Ore = 1, Viu = "AA" };
            Assert.Equal(200, l.Scrie(C('a', 1), () => true).Cod);
            Assert.Equal(429, l.Scrie(C('b', 1), () => true).Cod);
            Assert.Equal(200, l.Scrie(C('a', 2), () => true).Cod);
        }
        Directory.Delete(d, true);
    }
}
