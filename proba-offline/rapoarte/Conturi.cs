using System.Buffers.Text;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using Microsoft.Data.Sqlite;

namespace Rapoarte;

// Contul TTR și istoricul ieșirilor (CONTURI.md). Singurul loc unde serverul știe cine a fost unde, și doar pentru cine a ales asta.
sealed class IntraCont
{
    public string? Bilet { get; set; }
    public string? Dovada { get; set; }
}

sealed class CereCont
{
    public string? Cheie { get; set; }
    public List<Intrare?>? Pune { get; set; } = [];
}

sealed class CereFilm
{
    public string? Cheie { get; set; }
    public string? Traseu { get; set; }
}

sealed class Intrare
{
    public string? Id { get; set; }
    public long Nr { get; set; }
    public string? Stare { get; set; }
    public string? Nume { get; set; }
    public long Start { get; set; }
    public string? Sport { get; set; }
    public int Lungime { get; set; }
    public int Urcare { get; set; }
    public int Minute { get; set; }
    public bool Organizator { get; set; }
}

/// Ce scrie TTR în bilet.
sealed class Bilet
{
    public string? Scop { get; set; }
    public string? Cont { get; set; }
    public long Pana { get; set; }
    public string? Nume { get; set; }
    public string? Provocare { get; set; }
    public string? Id { get; set; }
    /// Administrator în TTR. Lipsește la ceilalți.
    public bool Admin { get; set; }
}

sealed record Film(string Video);
sealed record Intrat(string Cheie, string Nume);
sealed record IstoricCont(string Nume, IReadOnlyList<Intrare> Istoric);

sealed class Conturi : IDisposable
{
    public const int MaxPune = 100, MaxIstoric = 2000, MaxChei = 10, ZileCheie = 180, MaxNume = 80;

    readonly SqliteConnection _c;
    readonly TimeProvider _timp;
    readonly Lock _lacat = new();
    readonly ECDsa? _ttr;
    readonly string _copii;
    readonly string? _filme;
    readonly int _maxIstoric;

    /// `cheieTtr`: cheia publică a lui TTR, SubjectPublicKeyInfo în base64. Null = nimeni nu poate intra; cine e intrat rămâne.
    public Conturi(string dosar, TimeProvider timp, string? cheieTtr, int maxIstoric = MaxIstoric, string? filme = null)
    {
        (_timp, _maxIstoric, _copii, _filme) = (timp, maxIstoric, Path.Combine(dosar, "copii"), filme);
        _ttr = Deschide(cheieTtr);
        Directory.CreateDirectory(dosar);
        _c = new(new SqliteConnectionStringBuilder { DataSource = Path.Combine(dosar, "conturi.db"), Pooling = false, DefaultTimeout = 5 }.ToString());
        _c.Open();
        Fa("PRAGMA journal_mode = WAL; PRAGMA synchronous = FULL; PRAGMA secure_delete = ON; PRAGMA foreign_keys = ON");
        Fa("CREATE TABLE IF NOT EXISTS conturi (id INTEGER PRIMARY KEY, subiect TEXT NOT NULL UNIQUE, nume TEXT NOT NULL, creat INTEGER NOT NULL)");
        // Baza făcută înainte de coloana asta: până la următoarea intrare, nimeni nu e administrator.
        if (Numar("SELECT count(*) FROM pragma_table_info('conturi') WHERE name = 'admin'") == 0) Fa("ALTER TABLE conturi ADD COLUMN admin INTEGER NOT NULL DEFAULT 0");
        Fa("CREATE TABLE IF NOT EXISTS chei (amprenta BLOB PRIMARY KEY, cont INTEGER NOT NULL REFERENCES conturi (id) ON DELETE CASCADE, vazut INTEGER NOT NULL) WITHOUT ROWID");
        Fa("CREATE INDEX IF NOT EXISTS chei_cont ON chei (cont)");
        Fa("CREATE TABLE IF NOT EXISTS istoric (cont INTEGER NOT NULL REFERENCES conturi (id) ON DELETE CASCADE, iesire TEXT NOT NULL, nr INTEGER NOT NULL, stare TEXT NOT NULL, nume TEXT NOT NULL, start INTEGER NOT NULL, sport TEXT NOT NULL, lungime INTEGER NOT NULL, urcare INTEGER NOT NULL, minute INTEGER NOT NULL, organizator INTEGER NOT NULL, PRIMARY KEY (cont, iesire)) WITHOUT ROWID");
        Fa("CREATE TABLE IF NOT EXISTS bilete (id TEXT PRIMARY KEY, pana INTEGER NOT NULL) WITHOUT ROWID");
        // Un bilet făcut chiar înainte de ștergerea contului TTR nu are voie să îl aducă înapoi.
        Fa("CREATE TABLE IF NOT EXISTS sterse (subiect TEXT PRIMARY KEY) WITHOUT ROWID");
    }

    public bool Pornite => _ttr != null;
    long Acum => _timp.GetUtcNow().ToUnixTimeMilliseconds();
    public void Dispose() { _c.Dispose(); _ttr?.Dispose(); }

    static ECDsa? Deschide(string? cheie)
    {
        if (string.IsNullOrWhiteSpace(cheie)) return null;
        var k = ECDsa.Create();
        try
        {
            k.ImportSubjectPublicKeyInfo(Convert.FromBase64String(cheie.Trim()), out _);
            if (k.KeySize == 256) return k;
        }
        catch (Exception e) when (e is FormatException or CryptographicException) { }
        k.Dispose();
        return null;
    }

    static byte[] Amprenta(string s) => SHA256.HashData(Encoding.ASCII.GetBytes(s));
    static bool Cod43(string? s) => s?.Length == 43 && Locuri.Cheie(s);

    /// Null dacă nu e semnat de TTR, a expirat sau e făcut pentru altceva.
    Bilet? Citeste(string? s, string scop)
    {
        if (s is not { Length: > 0 and <= 2048 } || s.Split('.') is not [var corp, var semn]) return null;
        try
        {
            if (!_ttr!.VerifyData(Encoding.ASCII.GetBytes(corp), Base64Url.DecodeFromChars(semn), HashAlgorithmName.SHA256)) return null;
            var b = JsonSerializer.Deserialize(Base64Url.DecodeFromChars(corp), Json.Scurt.Bilet);
            return b != null && b.Scop == scop && b.Pana > Acum && Locuri.Id(b.Cont) ? b : null;
        }
        catch (Exception e) when (e is FormatException or JsonException or CryptographicException) { return null; }
    }

    /// `contNou` ia un loc din limita adresei IP.
    public (int Cod, Intrat? R) Intra(IntraCont c, Func<bool> contNou)
    {
        if (_ttr == null) return (503, null);
        if (!Cod43(c.Dovada)) return (400, null);
        lock (_lacat)
        {
            var b = Citeste(c.Bilet, "intra");
            if (b == null || !Locuri.Id(b.Id) || b.Provocare != Base64Url.EncodeToString(Amprenta(c.Dovada!))) return (401, null);
            if (Numar("SELECT count(*) FROM sterse WHERE subiect = $s", ("$s", b.Cont)) > 0) return (410, null);
            var acum = Acum;
            using var t = _c.BeginTransaction();
            if (Fa("INSERT INTO bilete (id, pana) VALUES ($id, $p) ON CONFLICT DO NOTHING", ("$id", b.Id), ("$p", b.Pana)) == 0) return (401, null);
            var nume = Curat(b.Nume, 40);
            if (Fa("UPDATE conturi SET nume = $n, admin = $ad WHERE subiect = $s", ("$n", nume), ("$ad", b.Admin), ("$s", b.Cont)) == 0)
            {
                if (!contNou()) return (429, null);
                Fa("INSERT INTO conturi (subiect, nume, admin, creat) VALUES ($s, $n, $ad, $a)", ("$s", b.Cont), ("$n", nume), ("$ad", b.Admin), ("$a", acum));
            }
            var cont = Numar("SELECT id FROM conturi WHERE subiect = $s", ("$s", b.Cont));
            var cheie = Base64Url.EncodeToString(RandomNumberGenerator.GetBytes(32));
            Fa("INSERT INTO chei (amprenta, cont, vazut) VALUES ($k, $c, $a)", ("$k", Amprenta(cheie)), ("$c", cont), ("$a", acum));
            // Telefoanele pierdute sau reinstalate nu se adună la nesfârșit.
            Fa("DELETE FROM chei WHERE cont = $c AND amprenta NOT IN (SELECT amprenta FROM chei WHERE cont = $c ORDER BY vazut DESC, amprenta = $k DESC LIMIT $m)", ("$c", cont), ("$k", Amprenta(cheie)), ("$m", MaxChei));
            t.Commit();
            return (200, new(cheie, nume));
        }
    }

    public (int Cod, IstoricCont? R) Sincronizeaza(CereCont c)
    {
        if (c.Pune is not { Count: <= MaxPune } || !c.Pune.TrueForAll(Buna)) return (400, null);
        lock (_lacat)
        {
            if (Contul(c.Cheie) is not { } cont) return (401, null);
            using (var t = _c.BeginTransaction())
            {
                foreach (var x in c.Pune) Pune(cont, x!);
                if (Numar("SELECT count(*) FROM istoric WHERE cont = $c", ("$c", cont)) > _maxIstoric) return (429, null);
                Fa("UPDATE chei SET vazut = $a WHERE amprenta = $k", ("$a", Acum), ("$k", Amprenta(c.Cheie!)));
                t.Commit();
            }
            var l = new List<Intrare>();
            using var k = Comanda("SELECT iesire, nr, stare, nume, start, sport, lungime, urcare, minute, organizator FROM istoric WHERE cont = $c ORDER BY start DESC, iesire", ("$c", cont));
            using var r = k.ExecuteReader();
            while (r.Read())
                l.Add(new() { Id = r.GetString(0), Nr = r.GetInt64(1), Stare = r.GetString(2), Nume = r.GetString(3), Start = r.GetInt64(4), Sport = r.GetString(5), Lungime = r.GetInt32(6), Urcare = r.GetInt32(7), Minute = r.GetInt32(8), Organizator = r.GetBoolean(9) });
            return (200, new(Text("SELECT nume FROM conturi WHERE id = $c", ("$c", cont))!, l));
        }
    }

    void Pune(long cont, Intrare x)
    {
        // De la o ieșire la care nu a fost nu rămâne decât semnul că a scos-o.
        var nu = x.Stare == "nu";
        Fa("INSERT INTO istoric (cont, iesire, nr, stare, nume, start, sport, lungime, urcare, minute, organizator) VALUES ($c, $i, $nr, $st, $n, $s, $sp, $l, $u, $m, $o) "
            + "ON CONFLICT (cont, iesire) DO UPDATE SET nr = excluded.nr, stare = excluded.stare, nume = excluded.nume, start = excluded.start, sport = excluded.sport, lungime = excluded.lungime, urcare = excluded.urcare, minute = excluded.minute, organizator = excluded.organizator WHERE excluded.nr >= istoric.nr",
            ("$c", cont), ("$i", x.Id), ("$nr", x.Nr), ("$st", x.Stare), ("$n", nu ? "" : Curat(x.Nume, MaxNume)), ("$s", nu ? 0 : x.Start), ("$sp", nu ? "" : x.Sport), ("$l", nu ? 0 : x.Lungime), ("$u", nu ? 0 : x.Urcare), ("$m", nu ? 0 : x.Minute), ("$o", !nu && x.Organizator));
    }

    static bool Buna(Intrare? x) => x != null && Locuri.Id(x.Id) && x.Nr is > 0 and < (long)1e15 && x.Stare is "vin" or "fost" or "nu"
        && (x.Stare == "nu" || (x.Start is > 0 and < (long)1e15 && x.Sport is { Length: > 0 and <= 20 } && x.Sport.All(char.IsAsciiLetterLower) && x.Lungime is >= 0 and <= 10_000_000 && x.Urcare is >= 0 and <= 100_000 && x.Minute is >= 0 and <= 100_000));

    /// Filmul după care e făcut un traseu 3D, doar pentru administratori. Lista se citește la fiecare cerere, deci una nouă nu cere repornire.
    public (int Cod, Film? R) Filmul(CereFilm c)
    {
        lock (_lacat)
        {
            if (Contul(c.Cheie) is not { } cont) return (401, null);
            if (Numar("SELECT admin FROM conturi WHERE id = $c", ("$c", cont)) == 0) return (403, null);
        }
        if (_filme == null || c.Traseu == null || !File.Exists(_filme)) return (404, null);
        var l = JsonSerializer.Deserialize(File.ReadAllBytes(_filme), Json.Scurt.DictionaryStringString)!;
        return l.TryGetValue(c.Traseu, out var video) ? (200, new(video)) : (404, null);
    }

    /// Doar telefonul ăsta uită contul.
    public int Iesi(CereCont c)
    {
        if (!Cod43(c.Cheie)) return 400;
        lock (_lacat) Fa("DELETE FROM chei WHERE amprenta = $k", ("$k", Amprenta(c.Cheie!)));
        return 200;
    }

    public int Uita(CereCont c)
    {
        lock (_lacat)
        {
            if (Contul(c.Cheie) is not { } cont) return 401;
            Fa("DELETE FROM conturi WHERE id = $c", ("$c", cont));
            Fa("PRAGMA wal_checkpoint(TRUNCATE)");
            return 200;
        }
    }

    /// Contul TTR nu mai există. A doua oară răspunde la fel: TTR întreabă până aude 200.
    public int Sterge(IntraCont c)
    {
        if (_ttr == null) return 503;
        lock (_lacat)
        {
            var b = Citeste(c.Bilet, "sterge");
            if (b == null) return 401;
            using (var t = _c.BeginTransaction())
            {
                Fa("INSERT INTO sterse (subiect) VALUES ($s) ON CONFLICT DO NOTHING", ("$s", b.Cont));
                Fa("DELETE FROM conturi WHERE subiect = $s", ("$s", b.Cont));
                t.Commit();
            }
            Fa("PRAGMA wal_checkpoint(TRUNCATE)");
            return 200;
        }
    }

    // ---- Întreținere ----

    string CopiaDeAzi => Path.Combine(_copii, $"conturi-{_timp.GetUtcNow():yyyy-MM-dd}.db");
    public bool AreCopiaDeAzi => File.Exists(CopiaDeAzi);

    public void Copiaza()
    {
        Directory.CreateDirectory(_copii);
        var lucru = Path.Combine(_copii, "conturi-in-lucru.tmp");
        File.Delete(lucru);
        lock (_lacat) Fa("VACUUM INTO $f", ("$f", lucru));
        using (var f = new FileStream(lucru, FileMode.Open, FileAccess.ReadWrite)) f.Flush(flushToDisk: true);
        File.Move(lucru, CopiaDeAzi, overwrite: true);
        foreach (var f in Directory.GetFiles(_copii, "conturi-????-??-??.db").OrderDescending(StringComparer.Ordinal).Skip(Reguli.Copii)) File.Delete(f);
    }

    public int Curata()
    {
        lock (_lacat)
        {
            var acum = Acum;
            return Fa("DELETE FROM bilete WHERE pana <= $a", ("$a", acum)) + Fa("DELETE FROM chei WHERE vazut <= $v", ("$v", acum - ZileCheie * Reguli.Zi));
        }
    }

    long? Contul(string? cheie)
    {
        if (!Cod43(cheie)) return null;
        using var k = Comanda("SELECT cont FROM chei WHERE amprenta = $k AND vazut > $v", ("$k", Amprenta(cheie!)), ("$v", Acum - ZileCheie * Reguli.Zi));
        return k.ExecuteScalar() as long?;
    }

    static string Curat(string? s, int max)
    {
        var t = Reguli.Nota(s);
        if (t.Length <= max) return t;
        return t[..(char.IsHighSurrogate(t[max - 1]) ? max - 1 : max)].TrimEnd();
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
    string? Text(string sql, params (string, object?)[] p) { using var k = Comanda(sql, p); return k.ExecuteScalar() as string; }
}
