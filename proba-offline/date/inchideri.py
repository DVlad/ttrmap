"""Poteci închise iarna, temporar sau definitiv, în public/inchideri.json.

  python date/inchideri.py

Lista de mai jos e scrisă de mână, după anunțurile oficiale. Fiecare rând spune traseul marcat (relația OSM) și între ce puncte e închis;
linia se taie din harti/<masiv>-trasee.json. La o schimbare: modifici rândul, pui data la VERSIUNE, rulezi și urci fișierul pe site.
Telefoanele îl iau singure când au semnal.
"""
import json, pathlib

from shapely.geometry import LineString, Point
from shapely.ops import linemerge, substring

AICI = pathlib.Path(__file__).parent
VERSIUNE = "2026-12-24b"
IARNA = [11, 12, 1, 2, 3, 4, 5, 6]  # Salvamont Prahova: închise la 1 noiembrie 2026; după iarna trecută s-au redeschis pe 25 iunie 2026.
PRAHOVA = dict(sursa="Salvamont Prahova", adresa="https://salvamontprahova.ro/atentionari/", verificat="2026-12-24", luni=IARNA)
CEAHLAU = dict(sursa="Salvamont Neamț", adresa="https://www.ziarpiatraneamt.ro/doua-trasee-inchise-masivul-ceahlau-avertisment-salvamont", verificat="2026-12-24", de="2026-12-16")

BABELE, SAUA_CALUGARULUI = (25.4749, 45.4050), (25.49214, 45.36899)
OMU, POIANA_COSTILEI, PICHET, MALAIESTI = (25.45616, 45.4454), (25.5022, 45.4411), (25.48886, 45.46113), (25.45331, 45.46565)
PIATRA_ARSA, CARAIMAN, CRUCEA, VF_CARAIMAN = (25.48771, 45.38389), (25.48648, 45.40853), (25.49752, 45.41603), (25.49215, 45.41573)
CHIRUSCA, POIANA_STANEI, DURUITOAREA, HOTEL_PESTERA = (25.96445, 45.50994), (26.0175, 45.4689), (25.93534, 46.97257), (25.44128, 45.39383)

# Creasta Pietrei Craiului: tot ce urcă la ea, peste 1.700 m, în afară de punctul albastru spre Piatra Mică. `deobicei`: iarna trecută a fost
# închisă, dar pentru iarna asta nu am găsit un anunț (căutat pe 24 decembrie 2026).
CREASTA = dict(sursa="Salvamont Zărnești, ianuarie 2026", adresa="https://transilvania365.ro/traseele-spre-creasta-pietrei-craiului-inchise-din-cauza-riscului-de-avalansa/", verificat="2026-12-24", luni=[12, 1, 2, 3, 4], deobicei=True)
SUS = 1700
INCHISE_SUS = [("craiului", id, "Creasta Pietrei Craiului", "Iarna trecută, potecile spre creastă au fost închise din cauza avalanșelor. Pentru iarna asta nu am găsit încă un anunț.", CREASTA)
               for id in (1630237, 1668042, 1668043, 1668044, 1708829, 1709472, 1709555, 1709809, 5561367, 9617857)]

# Bucățile comune cu un traseu care rămâne deschis nu se închid: relațiile acelea, pe fiecare traseu închis.
DESCHISE = {1154490: [1154489, 9611154], 1154491: [1154489], 1777511: [9611154], 2315606: [3872973, 9611154, 1757316], 1420939: [1757316], 1421322: [1757316], 1259696: [2569926, 1259694, 2569925],
            1982132: [1982137], 2060510: [2569926], 1475245: [1777442]}

# masiv, relația, de unde, până unde (None = capătul liniei), numele, ce scrie, sursa
INCHISE = [
    ("bucegi", 1421322, POIANA_COSTILEI, OMU, "Valea Cerbului", "Închis iarna între Poiana Coștilei și Vârful Omu.", PRAHOVA),
    ("bucegi", 1154490, None, None, "Jepii Mari", "Închis iarna între Bușteni și Cabana Piatra Arsă. Are porțiuni cu lanțuri.", PRAHOVA),
    ("bucegi", 1154491, None, CARAIMAN, "Jepii Mici", "Închis iarna între Bușteni și Cabana Caraiman. Are porțiuni cu lanțuri.", PRAHOVA),
    ("bucegi", 1426710, PICHET, MALAIESTI, "La Prepeleac", "Închis iarna între Pichetul Roșu și Cabana Mălăiești.", PRAHOVA),
    ("bucegi", 1420939, PICHET, OMU, "Creasta Bucșoiului", "Închis iarna între Pichetul Roșu și Vârful Omu.", PRAHOVA),
    ("bucegi", 1591279, VF_CARAIMAN, CRUCEA, "Vârful Caraiman – Crucea Eroilor", "Închis iarna.", PRAHOVA),
    ("bucegi", 1154497, None, None, "Cabana Caraiman – Crucea Eroilor", "Închis iarna.", PRAHOVA),
    ("bucegi", 1777511, OMU, None, "Omu – Șaua Strunga", "Închis iarna între Vârful Omu și Cabana Padina.", {**PRAHOVA, "adresa": "https://salvamontprahova.ro/trasee-bucegi/"}),
    ("bucegi", 2315606, (25.52357, 45.36804), PIATRA_ARSA, "Piciorul Pietrei Arse", "Închis iarna între Poiana Stânii și Cabana Piatra Arsă.", PRAHOVA),
    ("bucegi", 2315606, HOTEL_PESTERA, OMU, "Valea Ialomiței", "Închis iarna între Hotelul Peștera și Vârful Omu.", {**PRAHOVA, "adresa": "https://salvamontprahova.ro/trasee-bucegi/"}),
    ("bucegi", 6047262, None, None, "Șaua Vârfului cu Dor – Lacurile Vânturiș", "Închis iarna.", PRAHOVA),
    ("bucegi", 3872974, None, None, "Drumul de Vară – Valea Soarelui", "Închis iarna.", PRAHOVA),
    ("baiului", 3401472, None, None, "Bușteni – Orjogoaia – Trăisteni", "Închis iarna.", PRAHOVA),
    ("baiului", 9663374, None, None, "Posada – Culmea Zamora", "Închis iarna.", PRAHOVA),
    ("ciucas", 1259696, None, CHIRUSCA, "Gropșoarele – Zăganu", "Închis iarna între Cheia și Șaua Chirușca.", PRAHOVA),
    ("ciucas", 1982132, None, (25.94777, 45.50941), "Culmea Bratocea – Vârful Ciucaș", "Închis iarna între Pasul Bratocea și Cabana Ciucaș.", PRAHOVA),
    ("ciucas", 2569926, POIANA_STANEI, CHIRUSCA, "Cheile Văii Stânei", "Închis iarna între Poiana Valea Stânei și Șaua Chirușca.", PRAHOVA),
    ("ciucas", 9635215, None, None, "Valea Pârâului Alb", "Închis iarna între Poiana Valea Stânei și La Răscruce.", PRAHOVA),
    ("ciucas", 2060510, None, None, "Valea Pârâului Sterp – Zăganu", "Închis iarna între Poiana Valea Stânei și Vârful Zăganu.", PRAHOVA),
    ("ceahlau", 1475245, DURUITOAREA, None, "Cascada Duruitoarea – Cabana Dochia", "Închis din 16 decembrie 2026, din cauza gheții. Poteca nu poate fi curățată înainte de aprilie 2027.", CEAHLAU),
    ("ceahlau", 1777443, None, None, "Izvorul Muntelui – Ocolașul Mic – Cabana Dochia", "Închis din 16 decembrie 2026, din cauza gheții. Poteca nu poate fi curățată înainte de aprilie 2027.", CEAHLAU),
]

# Se spun pe traseu, dar nu se desenează ca închise și nu se ocolesc. Dacă Babele – Omu ar fi ocolită, drumul de 6 km ar deveni unul de 20.
# Stau separat de `linii`, ca versiunile mai vechi ale aplicației să nu le ia drept închideri.
ATENTII = [
    ("bucegi", 9611154, BABELE, OMU, "Babele – Omu poate fi închisă iarna", "Salvamont Prahova o trece printre traseele închise iarna, dar în tabelul lor de trasee scrie doar „dificil”. Întreabă-i înainte să pleci.", PRAHOVA),
    ("bucegi", 9611154, None, SAUA_CALUGARULUI, "Nu urma banda roșie spre Șaua Călugărului", "Poteca aceea e închisă iarna. Drumul tău merge pe banda galbenă.", PRAHOVA),
]


def sus(masiv: str, id: int) -> list[LineString]:
    """Bucățile de peste SUS metri."""
    q, z, bucati, c = puncte(masiv, id), 0, [], []
    for p, dz in zip(linia(masiv, id).coords, q[2::3]):
        z += dz
        if z / 10 > SUS: c.append(p)
        else: bucati.append(c); c = []
    return [LineString(c) for c in [*bucati, c] if len(c) > 3]


def puncte(masiv: str, id: int) -> list[int]:
    return next(t["q"] for t in json.loads((AICI.parent / "harti" / f"{masiv}-trasee.json").read_text()) if t["id"] == id)


def linia(masiv: str, id: int) -> LineString:
    q = puncte(masiv, id)
    x = y = 0
    c = []
    for i in range(0, len(q), 3):
        x += q[i]; y += q[i + 1]; c.append((x / 1e5, y / 1e5))
    return LineString(c)


def impacheteaza(l: LineString) -> list[int]:
    o, px, py = [], 0, 0
    for x, y in l.simplify(0.00002).coords:
        x, y = round(x * 1e5), round(y * 1e5); o += [x - px, y - py]; px, py = x, y
    return o


if __name__ == "__main__":
    linii, atentii = [], []
    for masiv, id, de, pana, nume, text, sursa in [*INCHISE, *ATENTII]:
        l = linia(masiv, id)
        capete = []
        for p, implicit in ((de, 0.0), (pana, l.length)):
            if p and l.distance(Point(p)) > 0.004:
                raise SystemExit(f"{nume}: {p} e la {l.distance(Point(p)) * 95:.1f} km de traseu")
            capete.append(l.project(Point(p)) if p else implicit)
        b = substring(l, *sorted(capete))
        for alt in DESCHISE.get(id, []):
            b = b.difference(linia(masiv, alt).buffer(0.00012))
        b = linemerge(b) if b.geom_type == "MultiLineString" else b
        bucati = [g for g in getattr(b, "geoms", [b]) if g.length > 0.001]
        print(f"{masiv:9} {sum(g.length for g in bucati) * 95:5.1f} km din {l.length * 95:5.1f}  {nume}")
        # O bucată pe rând; aplicația le adună după nume.
        (atentii if (masiv, id, de, pana, nume, text, sursa) in ATENTII else linii).extend({"nume": nume, "text": text, **sursa, "q": impacheteaza(g)} for g in bucati)
    for masiv, id, nume, text, sursa in INCHISE_SUS:
        b = sus(masiv, id)
        print(f"{masiv:9} {sum(g.length for g in b) * 95:5.1f} km sus  {nume} {id}")
        linii += [{"nume": nume, "text": text, **sursa, "q": impacheteaza(g)} for g in b if g.length > 0.001]
    (AICI.parent / "public" / "inchideri.json").write_text(json.dumps({"v": VERSIUNE, "linii": linii, "atentii": atentii}, ensure_ascii=False, separators=(",", ":")))
