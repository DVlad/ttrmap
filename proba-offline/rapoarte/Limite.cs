using System.Buffers.Binary;
using System.Net;
using System.Net.Sockets;

namespace Rapoarte;

/// Limitele pe adresă IP. Stau doar în memorie și au un număr maxim de adrese.
sealed class Limite(TimeProvider timp, int maxAdrese = 20_000)
{
    /// Numără pe găleți de timp. Găleata începută se numără întreagă, deci limita poate ține puțin mai mult, dar nu e depășită.
    sealed class Fereastra(int galeti, long latime)
    {
        readonly ushort[] _n = new ushort[galeti + 1];
        long _ultima;

        public bool Ia(long acum, int max)
        {
            var g = acum / latime;
            for (var i = Math.Max(_ultima + 1, g - galeti); i <= g; i++) _n[i % _n.Length] = 0;
            _ultima = Math.Max(_ultima, g);
            var total = 0;
            foreach (var x in _n) total += x;
            if (total >= max) return false;
            _n[_ultima % _n.Length]++;
            return true;
        }
    }

    sealed class Adresa
    {
        public readonly Fereastra Cereri = new(12, 5_000);
        public Fereastra? Rapoarte, Voturi, Linkuri, Mesaje, Chat;
        public long Ultima, UltimaScriere = long.MinValue / 2;
    }

    readonly Dictionary<ulong, Adresa> _adrese = [];
    readonly Lock _lacat = new();

    public int Adrese { get { lock (_lacat) return _adrese.Count; } }

    public bool Cerere(ulong ip)
    {
        lock (_lacat)
        {
            var acum = Acum;
            var a = Gaseste(ip, acum);
            a.Ultima = acum;
            return a.Cereri.Ia(acum, Reguli.CereriPeIp);
        }
    }

    public bool CerereChat(ulong ip)
    {
        lock (_lacat)
        {
            var acum = Acum;
            var a = Gaseste(ip, acum);
            a.Ultima = acum;
            return (a.Chat ??= new(12, 5_000)).Ia(acum, Reguli.CereriChatPeIp);
        }
    }

    public bool Raport(ulong ip)
    {
        lock (_lacat)
        {
            var acum = Acum;
            var a = Gaseste(ip, acum);
            a.UltimaScriere = acum;
            return (a.Rapoarte ??= new(24, 3_600_000)).Ia(acum, Reguli.RapoartePeIp);
        }
    }

    public bool Vot(ulong ip)
    {
        lock (_lacat)
        {
            var acum = Acum;
            var a = Gaseste(ip, acum);
            a.UltimaScriere = acum;
            return (a.Voturi ??= new(24, 3_600_000)).Ia(acum, Reguli.VoturiPeIp);
        }
    }

    public bool Link(ulong ip)
    {
        lock (_lacat)
        {
            var acum = Acum;
            var a = Gaseste(ip, acum);
            a.UltimaScriere = acum;
            return (a.Linkuri ??= new(24, 3_600_000)).Ia(acum, Reguli.LinkuriPeIp);
        }
    }

    public bool Mesaj(ulong ip)
    {
        lock (_lacat)
        {
            var acum = Acum;
            var a = Gaseste(ip, acum);
            a.UltimaScriere = acum;
            return (a.Mesaje ??= new(24, 3_600_000)).Ia(acum, Reguli.MesajePeIp);
        }
    }

    long Acum => timp.GetUtcNow().ToUnixTimeMilliseconds();

    Adresa Gaseste(ulong ip, long acum)
    {
        if (_adrese.TryGetValue(ip, out var a)) return a;
        if (_adrese.Count >= maxAdrese) Elibereaza(acum);
        return _adrese[ip] = new() { Ultima = acum };
    }

    void Elibereaza(long acum)
    {
        foreach (var (ip, a) in _adrese) if (acum - a.Ultima > 65_000 && acum - a.UltimaScriere > 25 * 3_600_000L) _adrese.Remove(ip);
        // Tot plin: pleacă cele mai vechi. Le uităm limita, dar nu refuzăm oameni noi. O zecime odată, ca să nu sortăm la fiecare cerere.
        var prea = _adrese.Count - maxAdrese * 9 / 10;
        if (prea > 0) foreach (var (ip, _) in _adrese.OrderBy(x => x.Value.Ultima).Take(prea).ToList()) _adrese.Remove(ip);
    }

    /// IPv4 întreg; IPv6 după /64, fiindcă un singur abonat are tot blocul.
    public static ulong Cheie(IPAddress? ip)
    {
        if (ip == null) return 0;
        if (ip.IsIPv4MappedToIPv6) ip = ip.MapToIPv4();
        Span<byte> b = stackalloc byte[16];
        ip.TryWriteBytes(b, out _);
        return ip.AddressFamily == AddressFamily.InterNetwork ? BinaryPrimitives.ReadUInt32BigEndian(b) : BinaryPrimitives.ReadUInt64BigEndian(b);
    }

    /// Fiecare proxy adaugă la coadă adresa celui care l-a sunat. Cu N proxiuri ale noastre, a N-a de la coadă e scrisă
    /// de primul dintre ele; tot ce e mai la stânga vine de la client și poate fi inventat.
    /// Null = antetul lipsește ori e mai scurt decât ar trebui.
    public static IPAddress? DinAntet(string? antet, int proxiuri)
    {
        var l = (antet ?? "").Split(',', StringSplitOptions.TrimEntries | StringSplitOptions.RemoveEmptyEntries);
        return l.Length >= proxiuri && IPEndPoint.TryParse(l[^proxiuri], out var e) ? e.Address : null;
    }
}
