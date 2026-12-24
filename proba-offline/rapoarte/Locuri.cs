using System.Diagnostics.CodeAnalysis;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using Microsoft.Data.Sqlite;

namespace Rapoarte;

// Locul văzut de cei de acasă (LOCURI.md). `viu` și `traseu` sunt sigilate pe telefon: serverul nu are cheia și nu le poate citi.
sealed class ScrieLoc
{
    public string? Id { get; set; }
    public string? Scriere { get; set; }
    public long Nr { get; set; }
    public int Ore { get; set; }
    public string? Viu { get; set; }
    public string? Traseu { get; set; }
}

sealed class VeziLoc
{
    public string? Id { get; set; }
    public long Dupa { get; set; }
}

sealed record Scris(long Ora, bool Cere);
sealed record Vazut(long Ora, long Primit, long Nr, string? Viu, string? Traseu);

/// Bază separată de rapoarte: copiile zilnice nu trebuie să țină minte pe unde a umblat cineva.
sealed class Locuri : IDisposable
{
    public const int MaxViu = 16 * 1024, MaxTraseu = 32 * 1024, MaxOre = 48, MaxZile = 14, MaxLinkuri = 5000;

    readonly SqliteConnection _c;
    readonly TimeProvider _timp;
    readonly Lock _lacat = new();
    readonly int _maxLinkuri;

    public Locuri(string dosar, TimeProvider timp, int maxLinkuri = MaxLinkuri)
    {
        (_timp, _maxLinkuri) = (timp, maxLinkuri);
        Directory.CreateDirectory(dosar);
        _c = new(new SqliteConnectionStringBuilder { DataSource = Path.Combine(dosar, "locuri.db"), Pooling = false, DefaultTimeout = 5 }.ToString());
        _c.Open();
        // NORMAL ajunge: dacă pică curentul, telefonul trimite din nou peste un minut.
        Fa("PRAGMA journal_mode = WAL; PRAGMA synchronous = NORMAL; PRAGMA secure_delete = ON");
        Fa("CREATE TABLE IF NOT EXISTS locuri (id TEXT PRIMARY KEY, scriere BLOB NOT NULL, creat INTEGER NOT NULL, primit INTEGER NOT NULL, pana INTEGER NOT NULL, nr INTEGER NOT NULL, viu TEXT, traseu TEXT, oprit INTEGER NOT NULL DEFAULT 0) WITHOUT ROWID");
        // A venit cu v18; linkurile pornite înainte rămân bune.
        if (Numar("SELECT count(*) FROM pragma_table_info('locuri') WHERE name = 'traseu_nr'") == 0) Fa("ALTER TABLE locuri ADD COLUMN traseu_nr INTEGER NOT NULL DEFAULT 0");
    }

    long Acum => _timp.GetUtcNow().ToUnixTimeMilliseconds();
    public void Dispose() => _c.Dispose();

    public static bool Id([NotNullWhen(true)] string? s) => s is { Length: 32 } && s.All(char.IsAsciiHexDigitLower);
    public static bool Cheie([NotNullWhen(true)] string? s) => s is { Length: >= 22 and <= 64 } && s.All(c => char.IsAsciiLetterOrDigit(c) || c is '-' or '_');
    public static bool Sigilat([NotNullWhen(true)] string? s, int max) => s is { Length: > 0 } && s.Length <= max && s.All(c => char.IsAsciiLetterOrDigit(c) || c is '+' or '/' or '=');
    static byte[] Amprenta(string s) => SHA256.HashData(Encoding.ASCII.GetBytes(s));

    /// Codul HTTP și, la 200, răspunsul. `linkNou` ia un loc din limita adresei IP.
    public (int Cod, Scris? R) Scrie(ScrieLoc c, Func<bool> linkNou)
    {
        if (!Id(c.Id) || !Cheie(c.Scriere) || c.Nr <= 0 || c.Ore is < 1 or > MaxOre || !Sigilat(c.Viu, MaxViu) || (c.Traseu != null && !Sigilat(c.Traseu, MaxTraseu))) return (400, null);
        lock (_lacat)
        {
            var acum = Acum;
            var r = Rand(c.Id, acum);
            if (r == null)
            {
                if (Numar("SELECT count(*) FROM locuri") >= _maxLinkuri || !linkNou()) return (429, null);
                Fa("INSERT OR REPLACE INTO locuri (id, scriere, creat, primit, pana, nr, viu, traseu, traseu_nr, oprit) VALUES ($id, $s, $a, $a, $p, $nr, $v, $t, $nr, 0)", ("$id", c.Id), ("$s", Amprenta(c.Scriere)), ("$a", acum), ("$p", acum + c.Ore * 3_600_000L), ("$nr", c.Nr), ("$v", c.Viu), ("$t", c.Traseu));
                return (200, new(acum, c.Traseu == null));
            }
            if (!CryptographicOperations.FixedTimeEquals(r.Scriere, Amprenta(c.Scriere))) return (403, null);
            if (r.Oprit) return (410, null);
            // O cerere întârziată nu are voie să pună un loc vechi peste unul nou.
            if (c.Nr > r.Nr)
                Fa("UPDATE locuri SET primit = $a, pana = min($p, creat + $max), nr = $nr, viu = $v, traseu = coalesce($t, traseu), traseu_nr = iif($t IS NULL, traseu_nr, $nr) WHERE id = $id",
                    ("$id", c.Id), ("$a", acum), ("$p", acum + c.Ore * 3_600_000L), ("$max", MaxZile * Reguli.Zi), ("$nr", c.Nr), ("$v", c.Viu), ("$t", c.Traseu));
            return (200, new(acum, c.Traseu == null && r.Traseu == null));
        }
    }

    public (int Cod, Vazut? R) Vezi(VeziLoc c)
    {
        if (!Id(c.Id) || c.Dupa < 0) return (400, null);
        lock (_lacat)
        {
            var acum = Acum;
            var r = Rand(c.Id, acum);
            if (r == null) return (404, null);
            if (r.Oprit) return (410, null);
            return (200, new(acum, r.Primit, r.Nr, r.Nr == c.Dupa ? null : r.Viu, c.Dupa == 0 || c.Dupa < r.TraseuNr ? r.Traseu : null));
        }
    }

    /// Șterge pe loc ce se vedea. Rămâne doar semnul că s-a oprit, ca o cerere întârziată să nu îl pornească la loc.
    public int Opreste(ScrieLoc c, Func<bool> linkNou)
    {
        if (!Id(c.Id) || !Cheie(c.Scriere)) return 400;
        lock (_lacat)
        {
            var acum = Acum;
            var r = Rand(c.Id, acum);
            if (r != null && !CryptographicOperations.FixedTimeEquals(r.Scriere, Amprenta(c.Scriere))) return 403;
            if (r == null && (Numar("SELECT count(*) FROM locuri") >= _maxLinkuri || !linkNou())) return 429;
            Fa("INSERT INTO locuri (id, scriere, creat, primit, pana, nr, viu, traseu, traseu_nr, oprit) VALUES ($id, $s, $a, $a, $p, 0, NULL, NULL, 0, 1) ON CONFLICT (id) DO UPDATE SET viu = NULL, traseu = NULL, oprit = 1, pana = $p",
                ("$id", c.Id), ("$s", Amprenta(c.Scriere)), ("$a", acum), ("$p", acum + MaxOre * 3_600_000L));
            Fa("PRAGMA wal_checkpoint(TRUNCATE)");
            return 200;
        }
    }

    public int Curata()
    {
        lock (_lacat)
        {
            var n = Fa("DELETE FROM locuri WHERE pana <= $a", ("$a", Acum));
            if (n > 0) Fa("PRAGMA wal_checkpoint(TRUNCATE)");
            return n;
        }
    }

    sealed record Linie(byte[] Scriere, long Primit, long Nr, string? Viu, string? Traseu, bool Oprit, long TraseuNr);

    /// Null și când a expirat: curățenia trece abia din oră în oră.
    Linie? Rand(string id, long acum)
    {
        using var k = Comanda("SELECT scriere, primit, nr, viu, traseu, oprit, traseu_nr FROM locuri WHERE id = $id AND pana > $a", ("$id", id), ("$a", acum));
        using var r = k.ExecuteReader();
        return r.Read() ? new((byte[])r.GetValue(0), r.GetInt64(1), r.GetInt64(2), r.IsDBNull(3) ? null : r.GetString(3), r.IsDBNull(4) ? null : r.GetString(4), r.GetBoolean(5), r.GetInt64(6)) : null;
    }

    SqliteCommand Comanda(string sql, params (string, object?)[] p)
    {
        var k = _c.CreateCommand();
        k.CommandText = sql;
        foreach (var (nume, v) in p) k.Parameters.AddWithValue(nume, v ?? DBNull.Value);
        return k;
    }

    int Fa(string sql, params (string, object?)[] p) { using var k = Comanda(sql, p); return k.ExecuteNonQuery(); }
    long Numar(string sql) { using var k = Comanda(sql); return (long)k.ExecuteScalar()!; }
}
