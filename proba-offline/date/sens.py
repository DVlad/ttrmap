"""Sensul unui traseu, după numele lui: „Bran - Cabana Omu” pornește din Bran. Ordinea din relația OSM nu e de încredere."""
import collections, gzip, math, re, unicodedata

import mapbox_vector_tile
import mercantile
from pmtiles.reader import MmapSource, all_tiles

GENERICE = {"cabana", "cab", "fosta", "refugiul", "refugiu", "ref", "vf", "varf", "varful", "lacul", "lac", "l", "saua", "sa", "muntele", "m",
            "sat", "satul", "gara", "halta", "valea", "v", "statiunea", "complexul", "complex", "turistic", "curmatura", "poiana", "sub"}


SCURTE = {"cab": "cabana", "vf": "varful", "varf": "varful", "l": "lacul", "lac": "lacul", "ref": "refugiul", "refugiu": "refugiul", "v": "valea", "m": "muntele"}


def cuvinte(s: str, intreg: bool = False) -> tuple[str, ...]:
    """Fără diacritice și fără felul locului; cu `intreg`, felul rămâne: „Cabana Pietrele” nu e „Vârful Pietrele”."""
    s = unicodedata.normalize("NFD", s.lower())
    c = re.findall(r"[a-z0-9]+", "".join(x for x in s if not unicodedata.combining(x)))
    return tuple(SCURTE.get(x, x) for x in c if x != "fosta") if intreg else tuple(x for x in c if x not in GENERICE)


def locuri(pmtiles: str) -> dict[tuple[str, ...], list[tuple[float, float]]]:
    """Localitățile, vârfurile, cabanele și celelalte puncte cu nume de pe harta masivului."""
    o = collections.defaultdict(list)
    with open(pmtiles, "rb") as f:
        for (z, x, y), d in all_tiles(MmapSource(f)):
            if z != 14:
                continue
            b = mercantile.bounds(x, y, z)
            for nume, strat in mapbox_vector_tile.decode(gzip.decompress(d), default_options={"y_coord_down": True}).items():
                if nume not in ("places", "pois"):
                    continue
                for e in strat["features"]:
                    n = e["properties"].get("name", "")
                    if e["geometry"]["type"] == "Point":
                        u, v = e["geometry"]["coordinates"]
                        loc = (b.west + (b.east - b.west) * u / strat["extent"], b.north + (b.south - b.north) * v / strat["extent"])
                        c = cuvinte(n, True)
                        # Vârfurile sunt pe hartă și fără „Vf.”: felul lor se scrie, ca „Cabana Urlea” să nu ajungă la Vârful Urlea.
                        if e["properties"].get("kind") == "peak" and c[:1] != ("varful",):
                            c = ("varful", *c)
                        elif nume == "pois" and c == cuvinte(n):
                            c = ("?", *c)  # un loc fără fel, de exemplu o vale: nu e cabana cu același nume
                        if c:
                            o[c].append(loc)
    return o


def intors(nume: str, puncte: list[tuple[float, float, float]], unde: dict) -> tuple[bool, str]:
    """Dacă linia trebuie întoarsă și de ce. `puncte`: (lon, lat, altitudine)."""
    a, b = puncte[0], puncte[-1]
    k = math.cos(math.radians(a[1]))
    dist = lambda p, q: math.hypot((p[0] - q[0]) * 111320 * k, (p[1] - q[1]) * 110574)
    nume = re.sub(r"^[^:]*:\s*", "", nume)  # „Traseul de creastă: Valea Oltului - …”
    parti = [p for p in re.split(r"\s*[-–—]\s*", nume) if cuvinte(p)]
    if len(parti) > 1:
        scor = 0.0
        for parte, semn in ((parti[0], 1), (parti[-1], -1)):
            intreg, scurt = cuvinte(parte, True), cuvinte(parte)
            for q in unde.get(intreg) or (intreg == scurt and (unde.get(("varful", *scurt)) or unde.get(("?", *scurt)))) or unde.get(scurt, []):
                da, db = dist(a, q), dist(b, q)
                if min(da, db) < 2500:
                    scor = max(scor, semn * (db - da), key=abs)
        if abs(scor) > 300:
            return scor < 0, "nume"
    if abs(a[2] - b[2]) > 100:
        return a[2] > b[2], "altitudine"  # numele încep aproape mereu din vale
    return False, "osm"


if __name__ == "__main__":
    L = {("bran",): [(25.36, 45.51)], ("varful", "omu"): [(25.456, 45.446)]}
    vale, sus = (25.361, 45.511, 760.0), (25.456, 45.446, 2500.0)
    assert intors("Bran - Cabana Omu", [sus, vale], L) == (True, "nume")
    assert intors("Cabana Omu - Bran", [sus, vale], L) == (False, "nume")
    assert intors("Necunoscut - Altul", [sus, vale], L) == (True, "altitudine")
    L |= {("cabana", "pietrele"): [vale[:2]], ("varful", "pietrele"): [sus[:2]]}
    assert intors("Cab. Pietrele-Șaua X", [sus, vale], L) == (True, "nume")
    print("sens.py: ok")
