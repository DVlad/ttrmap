using System.Net;
using System.Text;
using System.Text.Json.Nodes;

namespace Rapoarte.Teste;

public class TesteIesiri : IAsyncLifetime
{
    Banc b = null!;
    public async Task InitializeAsync() => b = await Banc.Nou();
    public async Task DisposeAsync() => await b.DisposeAsync();

    static readonly string Id = new('a', 32), Cod = new('S', 44), Ana = new('1', 32), Dan = new('2', 32), CodAna = new('A', 44), CodDan = new('D', 44);

    async Task<HttpStatusCode> Stare(string cale, JsonObject c, string ip = "10.1.1.1") { using var r = await b.Trimite(c.ToJsonString(), ip, cale: "/api/iesire/" + cale); return r.StatusCode; }
    JsonObject Iesire(long nr, string date = "cGxhbg==", string? id = null, string? cod = null, double zile = 40) =>
        new() { ["id"] = id ?? Id, ["scriere"] = cod ?? Cod, ["nr"] = nr, ["pana"] = b.Ceas.Acum + (long)(zile * Reguli.Zi), ["date"] = date };
    static JsonObject Raspuns(string om, string cod, long nr, string date = "dmlu", string? id = null) => new() { ["id"] = id ?? Id, ["om"] = om, ["scriere"] = cod, ["nr"] = nr, ["date"] = date };
    async Task<JsonNode> Vezi(long dupa = 0)
    {
        using var r = await b.Trimite(new JsonObject { ["id"] = Id, ["dupa"] = dupa }.ToJsonString(), "10.1.1.1", cale: "/api/iesire/vezi");
        Assert.Equal(HttpStatusCode.OK, r.StatusCode);
        return JsonNode.Parse(await r.Content.ReadAsStringAsync())!;
    }
    static string Toti(JsonNode v) => string.Join(' ', v["raspunsuri"]!.AsArray().Select(x => $"{((string)x!["om"]!)[0]}:{x["date"]}"));

    [Fact]
    public async Task Cine_are_linkul_vede_iesirea_si_raspunsurile_in_ordinea_venirii()
    {
        Assert.Equal(HttpStatusCode.OK, await Stare("scrie", Iesire(1)));
        Assert.Equal(HttpStatusCode.OK, await Stare("raspunde", Raspuns(Dan, CodDan, 1, "ZGFu")));
        b.Ceas.Acum += 1000;
        Assert.Equal(HttpStatusCode.OK, await Stare("raspunde", Raspuns(Ana, CodAna, 1, "YW5h")));
        var v = await Vezi();
        Assert.Equal(("cGxhbg==", 1L, "2:ZGFu 1:YW5h"), ((string?)v["date"], (long)v["nr"]!, Toti(v)));
        v = await Vezi(1);
        Assert.Null(v["date"]);
        Assert.Equal("2:ZGFu 1:YW5h", Toti(v));
    }

    [Fact]
    public async Task Planul_schimbat_ajunge_iar_cel_intarziat_nu_se_intoarce()
    {
        await Stare("scrie", Iesire(5));
        Assert.Equal(HttpStatusCode.OK, await Stare("scrie", Iesire(7, "Yg==")));
        Assert.Equal(HttpStatusCode.OK, await Stare("scrie", Iesire(6, "YQ==")));
        var v = await Vezi(5);
        Assert.Equal(("Yg==", 7L), ((string?)v["date"], (long)v["nr"]!));
    }

    [Fact]
    public async Task Doar_organizatorul_schimba_iesirea_si_fiecare_doar_raspunsul_lui()
    {
        await Stare("scrie", Iesire(1));
        await Stare("raspunde", Raspuns(Ana, CodAna, 5, "YW5h"));
        Assert.Equal(HttpStatusCode.Forbidden, await Stare("scrie", Iesire(2, cod: CodAna)));
        Assert.Equal(HttpStatusCode.Forbidden, await Stare("raspunde", Raspuns(Ana, CodDan, 9)));
        Assert.Equal(HttpStatusCode.OK, await Stare("raspunde", Raspuns(Ana, CodAna, 4, "dmVjaGk=")));
        Assert.Equal("1:YW5h", Toti(await Vezi()));
        Assert.Equal(HttpStatusCode.OK, await Stare("raspunde", Raspuns(Ana, CodAna, 6, "bnU=")));
        Assert.Equal("1:bnU=", Toti(await Vezi()));
        Assert.Equal(HttpStatusCode.Forbidden, await Stare("scoate", Raspuns(Ana, CodAna, 0)));
        Assert.Equal(HttpStatusCode.OK, await Stare("scoate", Raspuns(Ana, Cod, 0)));
        Assert.Equal("", Toti(await Vezi()));
    }

    [Fact]
    public async Task Expira_si_se_sterge_cu_tot_cu_raspunsuri()
    {
        await Stare("scrie", Iesire(1, "U0VDUkVUU0VDUkVU", zile: 2));
        await Stare("raspunde", Raspuns(Ana, CodAna, 1, "UkFTUFVOU1JBU1BVTlM="));
        b.Ceas.Treci(2);
        Assert.Equal(HttpStatusCode.NotFound, await Stare("vezi", new() { ["id"] = Id, ["dupa"] = 0 }));
        Assert.Equal(HttpStatusCode.NotFound, await Stare("raspunde", Raspuns(Dan, CodDan, 1)));
        Assert.Equal(1, b.Iesiri.Curata());
        foreach (var f in Directory.GetFiles(b.Date, "iesiri.db*"))
        {
            using var s = new FileStream(f, FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
            var o = new MemoryStream();
            s.CopyTo(o);
            var t = Encoding.Latin1.GetString(o.ToArray());
            Assert.DoesNotContain("U0VDUkVU", t);
            Assert.DoesNotContain("UkFTUFVO", t);
            Assert.DoesNotContain(CodAna, t);
        }
    }

    [Fact]
    public async Task Refacuta_dupa_termen_nu_mosteneste_raspunsuri()
    {
        await Stare("scrie", Iesire(1, zile: 1));
        await Stare("raspunde", Raspuns(Ana, CodAna, 1));
        b.Ceas.Treci(1);
        Assert.Equal(HttpStatusCode.OK, await Stare("scrie", Iesire(2)));
        Assert.Equal("", Toti(await Vezi()));
    }

    [Fact]
    public async Task Tine_cel_mult_180_de_zile_de_la_creare()
    {
        await Stare("scrie", Iesire(1, zile: 900));
        b.Ceas.Treci(100);
        await Stare("scrie", Iesire(2, zile: 900));
        b.Ceas.Treci(79);
        await Vezi();
        b.Ceas.Treci(1);
        Assert.Equal(HttpStatusCode.NotFound, await Stare("vezi", new() { ["id"] = Id, ["dupa"] = 0 }));
    }

    [Fact]
    public async Task Lista_plina_ii_lasa_pe_cei_din_ea_sa_se_razgandeasca()
    {
        await Stare("scrie", Iesire(1));
        for (var i = 0; i < Iesiri.MaxOameni; i++) { if (i % 40 == 0) b.Ceas.Acum += 70_000; Assert.Equal(HttpStatusCode.OK, await Stare("raspunde", Raspuns($"{i:x32}", CodAna, 1))); }
        b.Ceas.Acum += 70_000;
        Assert.Equal(HttpStatusCode.Conflict, await Stare("raspunde", Raspuns(Ana, CodAna, 1)));
        Assert.Equal(HttpStatusCode.OK, await Stare("raspunde", Raspuns($"{3:x32}", CodAna, 2)));
    }

    [Theory]
    [InlineData("id", "scurt")]
    [InlineData("scriere", "scurt")]
    [InlineData("date", "<b>")]
    [InlineData("date", "")]
    public async Task Greselile_primesc_400(string camp, string v)
    {
        await Stare("scrie", Iesire(1));
        var (i, r) = (Iesire(2), Raspuns(Ana, CodAna, 1));
        (i[camp], r[camp]) = (v, v);
        Assert.Equal(HttpStatusCode.BadRequest, await Stare("scrie", i));
        Assert.Equal(HttpStatusCode.BadRequest, await Stare("raspunde", r));
    }

    [Fact]
    public async Task Marimi_si_termene()
    {
        Assert.Equal(HttpStatusCode.BadRequest, await Stare("scrie", Iesire(1, zile: 0)));
        Assert.Equal(HttpStatusCode.BadRequest, await Stare("scrie", Iesire(1, new('A', Iesiri.MaxDate + 1))));
        Assert.Equal(HttpStatusCode.OK, await Stare("scrie", Iesire(1, new('A', Iesiri.MaxDate))));
        Assert.Equal(HttpStatusCode.BadRequest, await Stare("raspunde", Raspuns(Ana, CodAna, 1, new('A', Iesiri.MaxRaspuns + 1))));
        Assert.Equal(HttpStatusCode.NotFound, await Stare("raspunde", Raspuns(Ana, CodAna, 1, id: new('b', 32))));
    }

    [Fact]
    public async Task Nu_intra_in_copii()
    {
        await Stare("scrie", Iesire(1));
        // Serverul își face și el copia la pornire, în același fișier de lucru.
        Assert.True(SpinWait.SpinUntil(() => b.Depozit.AreCopiaDeAzi, 10_000));
        b.Depozit.Copiaza();
        Assert.DoesNotContain("raspunsuri", Encoding.Latin1.GetString(File.ReadAllBytes(Directory.GetFiles(Path.Combine(b.Date, "copii"), "rapoarte-*").Single())));
    }

    [Fact]
    public void Tabela_plina_refuza_doar_iesiri_noi()
    {
        var d = Directory.CreateTempSubdirectory("iesiri-").FullName;
        using (var l = new Iesiri(d, b.Ceas, 1))
        {
            ScrieIesire C(char id, long nr) => new() { Id = new(id, 32), Scriere = Cod, Nr = nr, Pana = b.Ceas.Acum + Reguli.Zi, Date = "AA" };
            Assert.Equal(200, l.Scrie(C('a', 1), () => true).Cod);
            Assert.Equal(429, l.Scrie(C('b', 1), () => true).Cod);
            Assert.Equal(200, l.Scrie(C('a', 2), () => true).Cod);
        }
        Directory.Delete(d, true);
    }
}
