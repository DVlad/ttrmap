using System.Globalization;
using Microsoft.Data.Sqlite;

namespace Rapoarte;

sealed record RandLista(string Id, string Tip, string Stare, long Creat, long Confirmat, double Lon, double Lat, int Da, int Nu, string Autor, bool Blocat, string Nota);

/// Tot ce ține de SQLite e aici. Nimic din bază nu se ține minte între cereri: subcomenzile o schimbă din alt proces.
sealed class Depozit : IDisposable
{
    const string Schema = """
        CREATE TABLE IF NOT EXISTS stare (unic INTEGER PRIMARY KEY CHECK (unic = 1), baza TEXT NOT NULL, seq INTEGER NOT NULL, sters_pana INTEGER NOT NULL);
        CREATE TABLE IF NOT EXISTS rapoarte (
          id TEXT PRIMARY KEY, autor BLOB NOT NULL, tip TEXT NOT NULL, lon REAL NOT NULL, lat REAL NOT NULL, nota TEXT NOT NULL,
          creat INTEGER NOT NULL, creat_brut INTEGER NOT NULL, primit INTEGER NOT NULL,
          confirmat INTEGER NOT NULL, da INTEGER NOT NULL DEFAULT 0, nu INTEGER NOT NULL DEFAULT 0,
          expira INTEGER, gata INTEGER NOT NULL DEFAULT 0, terminat INTEGER, sters INTEGER NOT NULL DEFAULT 0, seq INTEGER NOT NULL) WITHOUT ROWID;
        CREATE UNIQUE INDEX IF NOT EXISTS rapoarte_seq ON rapoarte (seq);
        CREATE INDEX IF NOT EXISTS rapoarte_autor ON rapoarte (autor, primit);
        CREATE TABLE IF NOT EXISTS voturi (raport TEXT NOT NULL, telefon BLOB NOT NULL, mai_e INTEGER NOT NULL, la INTEGER NOT NULL, brut INTEGER NOT NULL, PRIMARY KEY (raport, telefon)) WITHOUT ROWID;
        CREATE TABLE IF NOT EXISTS voturi_azi (telefon BLOB NOT NULL, primit INTEGER NOT NULL);
        CREATE INDEX IF NOT EXISTS voturi_azi_telefon ON voturi_azi (telefon, primit);
        CREATE TABLE IF NOT EXISTS blocati (telefon BLOB PRIMARY KEY) WITHOUT ROWID;
        """;

    readonly SqliteConnection _c;
    readonly TimeProvider _timp;
    readonly Lock _lacat = new();
    readonly string _dosar;
    readonly long _maxOcteti;
    SqliteTransaction? _t;

    /// `creeaza: false` pentru subcomenzi: un DATE greșit trebuie să dea eroare, nu o bază goală.
    public Depozit(string dosar, TimeProvider timp, bool creeaza = true, long maxOcteti = Reguli.MaxBaza)
    {
        _maxOcteti = maxOcteti;
        _dosar = dosar;
        _timp = timp;
        if (creeaza) Directory.CreateDirectory(dosar);
        _c = Deschide(creeaza ? SqliteOpenMode.ReadWriteCreate : SqliteOpenMode.ReadWrite);
        if (!creeaza) return;
        Fa("PRAGMA journal_mode = WAL");
        using var t = Incepe();
        Fa(Schema);
        Fa("INSERT INTO stare VALUES (1, $baza, 0, 0) ON CONFLICT DO NOTHING", ("$baza", Guid.NewGuid().ToString()));
        t.Commit();
    }

    string Fisier => Path.Combine(_dosar, "rapoarte.db");
    string DosarCopii => Path.Combine(_dosar, "copii");
    long Acum => _timp.GetUtcNow().ToUnixTimeMilliseconds();

    public void Dispose() => _c.Dispose();

    public bool Merge()
    {
        lock (_lacat) return Unul("SELECT seq FROM stare") is long;
    }

    /// `raportDeLaIp` și `votDeLaIp` iau un loc din limita adresei IP; întorc fals când nu mai e loc.
    public Raspuns Sincronizeaza(byte[] telefon, long ceas, string baza, long dupa, List<RaportNou> rapoarte, List<Vot> voturi, List<string> sterse, Func<bool> raportDeLaIp, Func<bool> votDeLaIp)
    {
        lock (_lacat)
        {
            var refuzate = new List<Refuz>();
            var scrie = rapoarte.Count + voturi.Count + sterse.Count > 0;
            // Cine doar citește nu așteaptă după cine scrie din alt proces.
            using var t = Incepe(doarCiteste: !scrie);
            if (scrie) Primeste(telefon, ceas, rapoarte, voturi, sterse, raportDeLaIp, votDeLaIp, refuzate);
            var r = Schimbari(telefon, baza, dupa, refuzate);
            t.Commit();
            return r;
        }
    }

    void Primeste(byte[] telefon, long ceas, List<RaportNou> rapoarte, List<Vot> voturi, List<string> sterse, Func<bool> raportDeLaIp, Func<bool> votDeLaIp, List<Refuz> refuzate)
    {
        long acum = Acum;
        long Corect(long t) => Math.Clamp(t + acum - ceas, acum - Reguli.ZileTrecut * Reguli.Zi, acum);
        void Refuza(string? id, string motiv)
        {
            var r = new Refuz(id ?? "", motiv);
            if (!refuzate.Contains(r)) refuzate.Add(r);
        }

        if (Unul("SELECT 1 FROM blocati WHERE telefon = $t", ("$t", telefon)) != null)
        {
            foreach (var id in rapoarte.Select(r => r.Id).Concat(voturi.Select(v => v.Id)).Concat(sterse)) Refuza(id, "blocat");
            return;
        }

        // Baza plină: citirea și ștergerile merg mai departe, restul așteaptă pe telefon.
        if (Numar("SELECT (SELECT page_count FROM pragma_page_count) * (SELECT page_size FROM pragma_page_size)") >= _maxOcteti) raportDeLaIp = votDeLaIp = () => false;

        // Rapoartele amânate de limită: și votul sau ștergerea lor trebuie retrimise, altfel s-ar pierde.
        var amanate = new HashSet<string>();
        foreach (var r in rapoarte)
        {
            if (!Reguli.Uuid(r.Id, out var id) || r.Tip == null || !Reguli.Zile.ContainsKey(r.Tip) || !Reguli.InRomania(r.Lon, r.Lat) || !Reguli.Timp(r.Creat, out var brut)) { Refuza(r.Id, "gresit"); continue; }
            var autor = Unul("SELECT autor FROM rapoarte WHERE id = $id", ("$id", id)) as byte[];
            if (autor != null)
            {
                if (!autor.AsSpan().SequenceEqual(telefon)) Refuza(r.Id, "gresit");
                continue;
            }
            var azi = Numar("SELECT count(*) FROM rapoarte WHERE autor = $t AND primit > $de", ("$t", telefon), ("$de", acum - Reguli.Zi));
            if (azi >= Reguli.RapoartePeTelefon || !raportDeLaIp()) { Refuza(r.Id, "limita"); amanate.Add(id); continue; }
            var creat = Corect(brut);
            Fa("""
                INSERT INTO rapoarte (id, autor, tip, lon, lat, nota, creat, creat_brut, primit, confirmat, expira, seq)
                VALUES ($id, $t, $tip, $lon, $lat, $nota, $creat, $brut, $acum, $creat, $expira, $seq)
                """, ("$id", id), ("$t", telefon), ("$tip", r.Tip), ("$lon", r.Lon!.Value), ("$lat", r.Lat!.Value), ("$nota", Reguli.Nota(r.Nota)),
                ("$creat", creat), ("$brut", brut), ("$acum", acum), ("$expira", Reguli.Expira(r.Tip, creat)), ("$seq", SeqNou()));
        }

        foreach (var v in voturi.OrderBy(v => v.La))
        {
            if (!Reguli.Uuid(v.Id, out var id) || v.MaiE == null || !Reguli.Timp(v.La, out var brut)) Refuza(v.Id, "gresit");
            else if (amanate.Contains(id) || !Voteaza(telefon, id, v.MaiE.Value, Corect(brut), brut, acum, votDeLaIp)) Refuza(v.Id, "limita");
        }

        foreach (var s in sterse)
        {
            if (!Reguli.Uuid(s, out var id)) { Refuza(s, "gresit"); continue; }
            if (amanate.Contains(id)) { Refuza(s, "limita"); continue; }
            var autor = Unul("SELECT autor FROM rapoarte WHERE id = $id", ("$id", id)) as byte[];
            if (autor == null) continue;
            if (autor.AsSpan().SequenceEqual(telefon)) Termina(id, acum); else Refuza(s, "gresit");
        }
    }

    /// Fals doar la limită. Un vot fără efect (necunoscut, repetat, mai vechi) e primit și nu se numără.
    bool Voteaza(byte[] telefon, string id, bool maiE, long la, long brut, long acum, Func<bool> votDeLaIp)
    {
        bool alAutorului;
        using (var r = Citeste("SELECT autor, creat, creat_brut FROM rapoarte WHERE id = $id AND sters = 0", ("$id", id)))
        {
            if (!r.Read()) return true;
            alAutorului = r.GetFieldValue<byte[]>(0).AsSpan().SequenceEqual(telefon);
            // Ora corectată include și durata cererii, deci poate încurca două fapte apropiate de pe același telefon. Ora brută știe ordinea.
            if (alAutorului && brut > r.GetInt64(2)) la = Math.Max(la, r.GetInt64(1) + 1);
        }
        using (var r = Citeste("SELECT mai_e, la, brut FROM voturi WHERE raport = $id AND telefon = $t", ("$id", id), ("$t", telefon)))
        {
            if (r.Read())
            {
                long laVechi = r.GetInt64(1), brutVechi = r.GetInt64(2);
                if (brut == brutVechi && maiE == r.GetBoolean(0)) return true;
                var acelasiCeas = Math.Abs(la - brut - (laVechi - brutVechi)) < Reguli.Minut;
                if (acelasiCeas || la == laVechi ? brut <= brutVechi : la < laVechi) return true;
            }
        }
        if (Numar("SELECT count(*) FROM voturi_azi WHERE telefon = $t AND primit > $de", ("$t", telefon), ("$de", acum - Reguli.Zi)) >= Reguli.VoturiPeTelefon || !votDeLaIp()) return false;
        Fa("INSERT INTO voturi_azi VALUES ($t, $acum)", ("$t", telefon), ("$acum", acum));
        Fa("INSERT OR REPLACE INTO voturi VALUES ($id, $t, $maiE, $la, $brut)", ("$id", id), ("$t", telefon), ("$maiE", maiE), ("$la", la), ("$brut", brut));
        Recalculeaza(id, acum);
        return true;
    }

    void Recalculeaza(string id, long acum)
    {
        string tip;
        long confirmat;
        int da, nu;
        bool gata;
        using (var r = Citeste("""
            WITH c AS (SELECT r.id, r.tip, r.autor, max(r.creat, coalesce((SELECT max(la) FROM voturi WHERE raport = r.id AND mai_e = 1), 0)) AS confirmat FROM rapoarte r WHERE r.id = $id)
            SELECT c.tip, c.confirmat,
              (SELECT count(*) FROM voturi WHERE raport = c.id AND mai_e = 1),
              (SELECT count(*) FROM voturi WHERE raport = c.id AND mai_e = 0 AND la > c.confirmat),
              EXISTS (SELECT 1 FROM voturi WHERE raport = c.id AND mai_e = 0 AND la > c.confirmat AND telefon = c.autor)
            FROM c
            """, ("$id", id)))
        {
            r.Read();
            (tip, confirmat, da, nu) = (r.GetString(0), r.GetInt64(1), r.GetInt32(2), r.GetInt32(3));
            gata = nu >= 2 || r.GetBoolean(4);
        }
        // Fără schimbare vizibilă nu crește seq: ceilalți n-au ce descărca.
        if (Numar("SELECT count(*) FROM rapoarte WHERE id = $id AND confirmat = $c AND da = $da AND nu = $nu AND gata = $gata", ("$id", id), ("$c", confirmat), ("$da", da), ("$nu", nu), ("$gata", gata)) == 1) return;
        Fa("""
            UPDATE rapoarte SET confirmat = $c, da = $da, nu = $nu, gata = $gata, expira = $expira, seq = $seq,
              terminat = CASE WHEN $gata THEN coalesce(terminat, $acum) END WHERE id = $id
            """, ("$id", id), ("$c", confirmat), ("$da", da), ("$nu", nu), ("$gata", gata), ("$expira", Reguli.Expira(tip, confirmat)), ("$seq", SeqNou()), ("$acum", acum));
    }

    /// Definitiv: `sters` nu se mai întoarce, oricâte voturi vin.
    void Termina(string id, long acum)
    {
        if (Numar("SELECT count(*) FROM rapoarte WHERE id = $id AND sters = 0", ("$id", id)) == 0) return;
        Fa("UPDATE rapoarte SET sters = 1, gata = 1, terminat = coalesce(terminat, $acum), seq = $seq WHERE id = $id", ("$id", id), ("$acum", acum), ("$seq", SeqNou()));
    }

    Raspuns Schimbari(byte[] telefon, string bazaLui, long dupa, List<Refuz> refuzate)
    {
        string baza;
        long seq, stersPana;
        using (var r = Citeste("SELECT baza, seq, sters_pana FROM stare"))
        {
            r.Read();
            (baza, seq, stersPana) = (r.GetString(0), r.GetInt64(1), r.GetInt64(2));
        }

        // O listă completă pe mai multe pagini trece prin seq-uri mai vechi decât ultimul șters. Fără semn, a doua pagină
        // ar părea un telefon rămas în urmă și ar lua-o mereu de la capăt. Semnul stă în `baza`, pe care telefonul doar o trimite înapoi.
        var semn = bazaLui.IndexOf('~');
        var completPana = semn >= 0 && long.TryParse(bazaLui.AsSpan(semn + 1), NumberStyles.None, CultureInfo.InvariantCulture, out var p) ? p : 0;
        if (semn >= 0) bazaLui = bazaLui[..semn];
        var capat = bazaLui != baza || dupa > seq || Math.Max(dupa, completPana) < stersPana;

        var lista = new List<Raport>();
        long ultimul = 0;
        var mai = false;
        var conditie = capat ? "gata = 0 AND (expira IS NULL OR expira > $acum)" : "seq > $dupa";
        using (var r = Citeste($"SELECT id, tip, lon, lat, nota, creat, confirmat, da, nu, gata, autor = $t, seq FROM rapoarte WHERE {conditie} ORDER BY seq LIMIT $n",
            ("$t", telefon), ("$n", Reguli.Pagina + 1), capat ? ("$acum", Acum) : ("$dupa", dupa)))
        {
            while (r.Read())
            {
                if (lista.Count == Reguli.Pagina) { mai = true; break; }
                lista.Add(new(r.GetString(0), r.GetString(1), r.GetDouble(2), r.GetDouble(3), r.GetString(4), r.GetInt64(5), r.GetInt64(6), r.GetInt32(7), r.GetInt32(8), r.GetBoolean(9), r.GetBoolean(10)));
                ultimul = r.GetInt64(11);
            }
        }
        if (mai) seq = ultimul;
        if (seq < stersPana) baza += "~" + stersPana.ToString(CultureInfo.InvariantCulture);
        return new(Acum, baza, seq, capat, mai, refuzate, lista);
    }

    // ---- Întreținere ----

    string CopiaDeAzi => Path.Combine(DosarCopii, $"rapoarte-{_timp.GetUtcNow():yyyy-MM-dd}.db");
    public bool AreCopiaDeAzi => File.Exists(CopiaDeAzi);

    /// Pe altă conexiune, ca cererile să nu aștepte după copie.
    public void Copiaza()
    {
        Directory.CreateDirectory(DosarCopii);
        string gata = CopiaDeAzi, lucru = Path.Combine(DosarCopii, "in-lucru.tmp");
        File.Delete(lucru);
        using (var c = Deschide(SqliteOpenMode.ReadWrite))
        using (var k = c.CreateCommand())
        {
            k.CommandText = "VACUUM INTO $f";
            k.Parameters.AddWithValue("$f", lucru);
            k.ExecuteNonQuery();
        }
        // VACUUM INTO nu așteaptă discul; fără asta, o pană de curent poate lăsa o copie goală cu nume bun.
        using (var f = new FileStream(lucru, FileMode.Open, FileAccess.ReadWrite)) f.Flush(flushToDisk: true);
        File.Move(lucru, gata, overwrite: true);
        foreach (var f in Directory.GetFiles(DosarCopii, "rapoarte-????-??-??.db").OrderDescending(StringComparer.Ordinal).Skip(Reguli.Copii)) File.Delete(f);
    }

    public int Curata()
    {
        lock (_lacat)
        {
            using var t = Incepe();
            var acum = Acum;
            var inainte = ("$i", (object?)(acum - Reguli.ZilePastrate * Reguli.Zi));
            const string Vechi = "FROM rapoarte WHERE (gata = 1 AND terminat <= $i) OR expira <= $i";
            Fa($"UPDATE stare SET sters_pana = max(sters_pana, coalesce((SELECT max(seq) {Vechi}), 0))", inainte);
            Fa($"DELETE FROM voturi WHERE raport IN (SELECT id {Vechi})", inainte);
            var n = Fa($"DELETE {Vechi}", inainte);
            Fa("DELETE FROM voturi_azi WHERE primit <= $de", ("$de", acum - Reguli.Zi));
            t.Commit();
            return n;
        }
    }

    // ---- Subcomenzi ----

    public List<RandLista> Lista(int n)
    {
        lock (_lacat)
        {
            var l = new List<RandLista>();
            using var r = Citeste("""
                SELECT id, tip, CASE WHEN sters THEN 'sters' WHEN gata THEN 'gata' WHEN expira <= $acum THEN 'expirat' ELSE 'activ' END,
                  creat, confirmat, lon, lat, da, nu, lower(substr(hex(autor), 1, 8)), EXISTS (SELECT 1 FROM blocati WHERE telefon = autor), nota
                FROM rapoarte ORDER BY primit DESC, seq DESC LIMIT $n
                """, ("$acum", Acum), ("$n", n));
            while (r.Read()) l.Add(new(r.GetString(0), r.GetString(1), r.GetString(2), r.GetInt64(3), r.GetInt64(4), r.GetDouble(5), r.GetDouble(6), r.GetInt32(7), r.GetInt32(8), r.GetString(9), r.GetBoolean(10), r.GetString(11)));
            return l;
        }
    }

    public bool Sterge(string id)
    {
        lock (_lacat)
        {
            using var t = Incepe();
            if (Numar("SELECT count(*) FROM rapoarte WHERE id = $id", ("$id", id)) == 0) return false;
            Termina(id, Acum);
            t.Commit();
            return true;
        }
    }

    /// Câte rapoarte s-au terminat; null dacă raportul nu există.
    public int? Blocheaza(string id)
    {
        lock (_lacat)
        {
            using var t = Incepe();
            if (Unul("SELECT autor FROM rapoarte WHERE id = $id", ("$id", id)) is not byte[] autor) return null;
            Fa("INSERT INTO blocati VALUES ($t) ON CONFLICT DO NOTHING", ("$t", autor));
            var ale = new List<string>();
            using (var r = Citeste("SELECT id FROM rapoarte WHERE autor = $t AND sters = 0", ("$t", autor))) while (r.Read()) ale.Add(r.GetString(0));
            foreach (var a in ale) Termina(a, Acum);
            t.Commit();
            return ale.Count;
        }
    }

    public string BazaNoua()
    {
        lock (_lacat)
        {
            var baza = Guid.NewGuid().ToString();
            Fa("UPDATE stare SET baza = $b", ("$b", baza));
            return baza;
        }
    }

    // ---- SQLite ----

    SqliteConnection Deschide(SqliteOpenMode mod)
    {
        var c = new SqliteConnection(new SqliteConnectionStringBuilder { DataSource = Fisier, Mode = mod, Pooling = false, DefaultTimeout = 5 }.ToString());
        try
        {
            c.Open();
            using var k = c.CreateCommand();
            // FULL: ce am spus că e primit rămâne primit și după o pană de curent, iar seq nu dă înapoi.
            k.CommandText = "PRAGMA busy_timeout = 5000; PRAGMA synchronous = FULL";
            k.ExecuteNonQuery();
            return c;
        }
        catch { c.Dispose(); throw; }
    }

    Tranzactie Incepe(bool doarCiteste = false)
    {
        _t = _c.BeginTransaction(deferred: doarCiteste);
        return new(this);
    }

    sealed class Tranzactie(Depozit d) : IDisposable
    {
        public void Commit() => d._t!.Commit();
        public void Dispose() { d._t?.Dispose(); d._t = null; }
    }

    long SeqNou() => Numar("UPDATE stare SET seq = seq + 1 RETURNING seq");

    SqliteCommand Comanda(string sql, (string, object?)[] p)
    {
        var k = _c.CreateCommand();
        k.CommandText = sql;
        k.Transaction = _t;
        foreach (var (nume, v) in p) k.Parameters.AddWithValue(nume, v ?? DBNull.Value);
        return k;
    }

    int Fa(string sql, params (string, object?)[] p) { using var k = Comanda(sql, p); return k.ExecuteNonQuery(); }
    object? Unul(string sql, params (string, object?)[] p) { using var k = Comanda(sql, p); return k.ExecuteScalar(); }
    long Numar(string sql, params (string, object?)[] p) => (long)Unul(sql, p)!;
    Cititor Citeste(string sql, params (string, object?)[] p) => new(Comanda(sql, p));

    /// Închide și comanda odată cu cititorul.
    sealed class Cititor(SqliteCommand k) : IDisposable
    {
        readonly SqliteDataReader _r = k.ExecuteReader();
        public bool Read() => _r.Read();
        public string GetString(int i) => _r.GetString(i);
        public long GetInt64(int i) => _r.GetInt64(i);
        public int GetInt32(int i) => _r.GetInt32(i);
        public double GetDouble(int i) => _r.GetDouble(i);
        public bool GetBoolean(int i) => _r.GetBoolean(i);
        public T GetFieldValue<T>(int i) => _r.GetFieldValue<T>(i);
        public void Dispose() { _r.Dispose(); k.Dispose(); }
    }
}
