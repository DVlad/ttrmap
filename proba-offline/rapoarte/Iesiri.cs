using System.Security.Cryptography;
using System.Text;
using Microsoft.Data.Sqlite;

namespace Rapoarte;

// Ieșirile de grup (IESIRI.md). `date` e sigilat pe telefon: serverul nu știe unde, când sau cine merge.
sealed class ScrieIesire
{
    public string? Id { get; set; }
    public string? Scriere { get; set; }
    public long Nr { get; set; }
    public long Pana { get; set; }
    public string? Date { get; set; }
}

sealed class VeziIesire
{
    public string? Id { get; set; }
    public long Dupa { get; set; }
}

sealed class RaspundeIesire
{
    public string? Id { get; set; }
    public string? Om { get; set; }
    public string? Scriere { get; set; }
    public long Nr { get; set; }
    public string? Date { get; set; }
}

sealed record OraIesire(long Ora);
sealed record RaspunsIesire(string Om, long Nr, string Date);
sealed record VazutIesire(long Ora, long Nr, string? Date, IReadOnlyList<RaspunsIesire> Raspunsuri);

/// Bază separată de rapoarte, ca `locuri.db`: copiile zilnice nu trebuie să țină minte cine cu cine a ieșit.
sealed class Iesiri : IDisposable
{
    public const int MaxDate = 48 * 1024, MaxRaspuns = 1024, MaxOameni = 60, MaxZile = 180, MaxIesiri = 1000;

    readonly SqliteConnection _c;
    readonly TimeProvider _timp;
    readonly Lock _lacat = new();
    readonly int _maxIesiri;

    public Iesiri(string dosar, TimeProvider timp, int maxIesiri = MaxIesiri)
    {
        (_timp, _maxIesiri) = (timp, maxIesiri);
        Directory.CreateDirectory(dosar);
        _c = new(new SqliteConnectionStringBuilder { DataSource = Path.Combine(dosar, "iesiri.db"), Pooling = false, DefaultTimeout = 5 }.ToString());
        _c.Open();
        Fa("PRAGMA journal_mode = WAL; PRAGMA synchronous = FULL; PRAGMA secure_delete = ON; PRAGMA foreign_keys = ON");
        Fa("CREATE TABLE IF NOT EXISTS iesiri (id TEXT PRIMARY KEY, scriere BLOB NOT NULL, creat INTEGER NOT NULL, pana INTEGER NOT NULL, nr INTEGER NOT NULL, date TEXT NOT NULL) WITHOUT ROWID");
        Fa("CREATE TABLE IF NOT EXISTS raspunsuri (iesire TEXT NOT NULL REFERENCES iesiri (id) ON DELETE CASCADE, om TEXT NOT NULL, scriere BLOB NOT NULL, creat INTEGER NOT NULL, nr INTEGER NOT NULL, date TEXT NOT NULL, PRIMARY KEY (iesire, om)) WITHOUT ROWID");
    }

    long Acum => _timp.GetUtcNow().ToUnixTimeMilliseconds();
    public void Dispose() => _c.Dispose();

    static byte[] Amprenta(string s) => SHA256.HashData(Encoding.ASCII.GetBytes(s));
    static bool Aceeasi(byte[] a, string b) => CryptographicOperations.FixedTimeEquals(a, Amprenta(b));

    /// Codul HTTP și, la 200, ora serverului. `iesireNoua` ia un loc din limita adresei IP.
    public (int Cod, OraIesire? R) Scrie(ScrieIesire c, Func<bool> iesireNoua)
    {
        if (!Locuri.Id(c.Id) || !Locuri.Cheie(c.Scriere) || c.Nr <= 0 || c.Pana <= 0 || !Locuri.Sigilat(c.Date, MaxDate)) return (400, null);
        lock (_lacat)
        {
            var acum = Acum;
            // Trecut de termen, n-ar mai fi nimic de păstrat.
            if (c.Pana <= acum) return (400, null);
            var r = Rand(c.Id!, acum);
            if (r == null)
            {
                if (Numar("SELECT count(*) FROM iesiri") >= _maxIesiri || !iesireNoua()) return (429, null);
                // Poate a rămas una expirată, cu tot cu răspunsuri: curățenia trece abia din oră în oră.
                Fa("DELETE FROM iesiri WHERE id = $id", ("$id", c.Id));
                Fa("INSERT INTO iesiri (id, scriere, creat, pana, nr, date) VALUES ($id, $s, $a, min($p, $a + $max), $nr, $d)",
                    ("$id", c.Id), ("$s", Amprenta(c.Scriere!)), ("$a", acum), ("$p", c.Pana), ("$max", MaxZile * Reguli.Zi), ("$nr", c.Nr), ("$d", c.Date));
                return (200, new(acum));
            }
            if (!Aceeasi(r.Scriere, c.Scriere!)) return (403, null);
            // O cerere întârziată nu are voie să pună planul vechi peste cel nou.
            if (c.Nr > r.Nr)
                Fa("UPDATE iesiri SET pana = min($p, creat + $max), nr = $nr, date = $d WHERE id = $id", ("$id", c.Id), ("$p", c.Pana), ("$max", MaxZile * Reguli.Zi), ("$nr", c.Nr), ("$d", c.Date));
            return (200, new(acum));
        }
    }

    public (int Cod, VazutIesire? R) Vezi(VeziIesire c)
    {
        if (!Locuri.Id(c.Id) || c.Dupa < 0) return (400, null);
        lock (_lacat)
        {
            var acum = Acum;
            var r = Rand(c.Id!, acum);
            if (r == null) return (404, null);
            var l = new List<RaspunsIesire>();
            using var k = Comanda("SELECT om, nr, date FROM raspunsuri WHERE iesire = $id ORDER BY creat, om", ("$id", c.Id));
            using var x = k.ExecuteReader();
            while (x.Read()) l.Add(new(x.GetString(0), x.GetInt64(1), x.GetString(2)));
            return (200, new(acum, r.Nr, r.Nr == c.Dupa ? null : r.Date, l));
        }
    }

    /// Fiecare om își schimbă doar răspunsul lui. 409: lista e plină.
    public int Raspunde(RaspundeIesire c, Func<bool> omNou)
    {
        if (!Locuri.Id(c.Id) || !Locuri.Id(c.Om) || !Locuri.Cheie(c.Scriere) || c.Nr <= 0 || !Locuri.Sigilat(c.Date, MaxRaspuns)) return 400;
        lock (_lacat)
        {
            var acum = Acum;
            if (Rand(c.Id!, acum) == null) return 404;
            using (var k = Comanda("SELECT scriere FROM raspunsuri WHERE iesire = $id AND om = $om", ("$id", c.Id), ("$om", c.Om)))
                if (k.ExecuteScalar() is byte[] s)
                {
                    if (!Aceeasi(s, c.Scriere!)) return 403;
                    Fa("UPDATE raspunsuri SET nr = $nr, date = $d WHERE iesire = $id AND om = $om AND nr < $nr", ("$id", c.Id), ("$om", c.Om), ("$nr", c.Nr), ("$d", c.Date));
                    return 200;
                }
            if (Numar("SELECT count(*) FROM raspunsuri WHERE iesire = $id", ("$id", c.Id)) >= MaxOameni) return 409;
            if (!omNou()) return 429;
            Fa("INSERT INTO raspunsuri (iesire, om, scriere, creat, nr, date) VALUES ($id, $om, $s, $a, $nr, $d)", ("$id", c.Id), ("$om", c.Om), ("$s", Amprenta(c.Scriere!)), ("$a", acum), ("$nr", c.Nr), ("$d", c.Date));
            return 200;
        }
    }

    /// Organizatorul scoate un răspuns pus în glumă sau de două ori.
    public int Scoate(RaspundeIesire c)
    {
        if (!Locuri.Id(c.Id) || !Locuri.Id(c.Om) || !Locuri.Cheie(c.Scriere)) return 400;
        lock (_lacat)
        {
            var r = Rand(c.Id!, Acum);
            if (r == null) return 404;
            if (!Aceeasi(r.Scriere, c.Scriere!)) return 403;
            Fa("DELETE FROM raspunsuri WHERE iesire = $id AND om = $om", ("$id", c.Id), ("$om", c.Om));
            return 200;
        }
    }

    public int Curata()
    {
        lock (_lacat)
        {
            var n = Fa("DELETE FROM iesiri WHERE pana <= $a", ("$a", Acum));
            if (n > 0) Fa("PRAGMA wal_checkpoint(TRUNCATE)");
            return n;
        }
    }

    sealed record Linie(byte[] Scriere, long Nr, string Date);

    /// Null și când a expirat: curățenia trece abia din oră în oră.
    Linie? Rand(string id, long acum)
    {
        using var k = Comanda("SELECT scriere, nr, date FROM iesiri WHERE id = $id AND pana > $a", ("$id", id), ("$a", acum));
        using var r = k.ExecuteReader();
        return r.Read() ? new((byte[])r.GetValue(0), r.GetInt64(1), r.GetString(2)) : null;
    }

    SqliteCommand Comanda(string sql, params (string, object?)[] p)
    {
        var k = _c.CreateCommand();
        k.CommandText = sql;
        foreach (var (nume, v) in p) k.Parameters.AddWithValue(nume, v ?? DBNull.Value);
        return k;
    }

    int Fa(string sql, params (string, object?)[] p) { using var k = Comanda(sql, p); return k.ExecuteNonQuery(); }
    long Numar(string sql, params (string, object?)[] p) { using var k = Comanda(sql, p); return (long)k.ExecuteScalar()!; }
}
