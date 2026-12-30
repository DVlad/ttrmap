using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace Rapoarte;

// Forma mesajelor din CONTRACT.md. Câmpurile pot lipsi: un element greșit primește `gresit`, nu strică toată cererea.
// Timpii vin ca double, fiindcă în JavaScript pot avea zecimale.
sealed class Cerere
{
    public string? Telefon { get; set; }
    public double? Acum { get; set; }
    public string? Baza { get; set; }
    public long Dupa { get; set; }
    public List<RaportNou?>? Rapoarte { get; set; } = [];
    public List<Vot?>? Voturi { get; set; } = [];
    public List<string?>? Sterse { get; set; } = [];
}

sealed class RaportNou
{
    public string? Id { get; set; }
    public string? Tip { get; set; }
    public double? Lon { get; set; }
    public double? Lat { get; set; }
    public string? Nota { get; set; }
    public double? Creat { get; set; }
}

sealed class Vot
{
    public string? Id { get; set; }
    public bool? MaiE { get; set; }
    public double? La { get; set; }
}

sealed record Refuz(string Id, string Motiv);
sealed record Raport(string Id, string Tip, double Lon, double Lat, string Nota, long Creat, long Confirmat, int Da, int Nu, bool Gata, bool Meu);
sealed record Raspuns(long Ora, string Baza, long Seq, bool Capat, bool Mai, IReadOnlyList<Refuz> Refuzate, IReadOnlyList<Raport> Rapoarte);

[JsonSourceGenerationOptions(PropertyNamingPolicy = JsonKnownNamingPolicy.CamelCase)]
[JsonSerializable(typeof(Cerere))]
[JsonSerializable(typeof(Raspuns))]
[JsonSerializable(typeof(ScrieLoc))]
[JsonSerializable(typeof(VeziLoc))]
[JsonSerializable(typeof(Scris))]
[JsonSerializable(typeof(Vazut))]
[JsonSerializable(typeof(ScrieIesire))]
[JsonSerializable(typeof(VeziIesire))]
[JsonSerializable(typeof(RaspundeIesire))]
[JsonSerializable(typeof(OraIesire))]
[JsonSerializable(typeof(VazutIesire))]
[JsonSerializable(typeof(CereChat))]
[JsonSerializable(typeof(VazutChat))]
[JsonSerializable(typeof(IntraCont))]
[JsonSerializable(typeof(CereCont))]
[JsonSerializable(typeof(CereFilm))]
[JsonSerializable(typeof(Film))]
[JsonSerializable(typeof(Dictionary<string, string>))]
[JsonSerializable(typeof(Bilet))]
[JsonSerializable(typeof(Intrat))]
[JsonSerializable(typeof(IstoricCont))]
sealed partial class Json : JsonSerializerContext
{
    /// Diacriticele merg ca UTF-8, nu ca \u0103: răspunsul e mai mic.
    public static readonly Json Scurt = new(new JsonSerializerOptions { PropertyNamingPolicy = JsonNamingPolicy.CamelCase, Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping });
}
