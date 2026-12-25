using System.Diagnostics.CodeAnalysis;
using System.Security.Cryptography;
using System.Text;

namespace Rapoarte;

static class Reguli
{
    public const long Minut = 60_000, Zi = 86_400_000;
    public const int MaxElemente = 50, MaxOcteti = 64 * 1024, MaxNota = 160, Pagina = 500;
    public const int RapoartePeTelefon = 30, VoturiPeTelefon = 200, RapoartePeIp = 300, VoturiPeIp = 1000, CereriPeIp = 60, LinkuriPeIp = 100, MesajePeIp = 2000;
    /// Separat de restul: la cabană, un grup întreg stă cu chatul deschis pe același Wi-Fi.
    public const int CereriChatPeIp = 300;
    public const int ZileTrecut = 30, ZilePastrate = 90, Copii = 7;
    /// Discul e comun cu alte site-uri, iar copiile înseamnă încă de șapte ori atât.
    public const long MaxBaza = 100 * 1024 * 1024;

    /// Zile până expiră; 0 = nu expiră. Aceleași ca TIPURI din src/evenimente.ts.
    public static readonly Dictionary<string, int> Zile = new()
    {
        ["urs"] = 2, ["caini"] = 2, ["zapada"] = 7, ["rupta"] = 60, ["copac"] = 60, ["inchis"] = 0, ["marcaj"] = 0, ["apa"] = 30, ["altceva"] = 14,
    };

    public static long? Expira(string tip, long confirmat) => Zile[tip] == 0 ? null : confirmat + Zile[tip] * Zi;

    public static bool Uuid(string? s, [NotNullWhen(true)] out string? curat)
    {
        curat = Guid.TryParseExact(s, "D", out var g) ? g.ToString("D") : null;
        return curat != null;
    }

    public static bool Timp([NotNullWhen(true)] double? t, out long ms)
    {
        var bun = t is >= 0 and < 1e15;
        ms = bun ? (long)Math.Round(t!.Value) : 0;
        return bun;
    }

    public static bool PePamant(double? lon, double? lat) => lon is >= -180 and <= 180 && lat is >= -85 and <= 85;

    public static byte[] Amprenta(string telefon) => SHA256.HashData(Encoding.ASCII.GetBytes(telefon));

    /// Controalele devin spații, ca rândurile lipite să nu unească două cuvinte.
    public static string Nota(string? s)
    {
        if (string.IsNullOrEmpty(s)) return "";
        var b = new StringBuilder(Math.Min(s.Length, MaxNota));
        foreach (var c in s)
        {
            if (b.Length == MaxNota) break;
            // Semnele de direcție (bidi) pot întoarce pe dos textul din jur.
            var spatiu = char.IsControl(c) || char.IsWhiteSpace(c) || c is (>= '\u202a' and <= '\u202e') or (>= '\u2066' and <= '\u2069');
            if (!spatiu) b.Append(c);
            else if (b.Length > 0 && b[^1] != ' ') b.Append(' ');
        }
        // Un emoji tăiat la jumătate nu mai e text valid.
        if (b.Length > 0 && char.IsHighSurrogate(b[^1])) b.Length--;
        return b.ToString().Trim();
    }
}
