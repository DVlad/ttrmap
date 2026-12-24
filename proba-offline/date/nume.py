"""Numele după care se caută pe hartă (vârfuri, șei, lacuri, peșteri, localități), în public/nume.json, pentru toată țara deodată.

  python date/nume.py

Se iau din tile-urile de zoom 15 din date/lucru, făcute de fa.sh. Fișierul vine cu aplicația, deci căutarea merge și înainte de a
descărca vreo hartă. Cabanele, refugiile și izvoarele nu sunt aici: ele vin cu harta fiecărui masiv, din puncte.py.
"""
import gzip, json, re

import mapbox_vector_tile
import mercantile
from concurrent.futures import ProcessPoolExecutor
from pmtiles.reader import MmapSource, Reader, all_tiles
from shapely.geometry import shape

from marcaje import AICI, LUCRU
from puncte import CHIRILIC, simplu

POI = {"peak": "varf", "volcano": "varf", "saddle": "sa", "cave_entrance": "pestera", "waterfall": "cascada", "water": "lac", "camp_site": "camping", "station": "gara", "halt": "gara", "attraction": "obiectiv", "viewpoint": "belvedere"}
LOC = {"city": "oras", "town": "oras", "village": "sat", "hamlet": "sat", "isolated_dwelling": "sat", "locality": "loc"}
# În engleză sau fără nume propriu: nu ajută la căutare.
NU_E = re.compile(r"(view|viewpoint|belvedere|punct de belvedere|priveliste|pestera|cave|lac|lacul|cascada|waterfall|camping|panorama|\d+)( \d+)?")


def zona(m: dict) -> dict:
    v, s, e, n = m["bbox"]
    o = {}
    for (z, x, y), date in all_tiles(Reader(MmapSource(open(LUCRU / f"{m['id']}.pmtiles", "rb"))).get_bytes):
        if z != 15:
            continue
        b, t = mercantile.xy_bounds(x, y, z), mapbox_vector_tile.decode(gzip.decompress(date), default_options={"y_coord_down": True})
        for strat in ("pois", "places"):
            for f in t.get(strat, {}).get("features", []):
                p = f["properties"]
                fel = POI.get(p.get("kind")) if strat == "pois" else LOC.get(p.get("kind_detail")) if p.get("kind") == "locality" else None
                nume = re.sub(r"\s+", " ", p.get("name:ro") or p.get("name") or "").strip()
                if not fel or len(nume) < 2 or CHIRILIC.search(nume) or NU_E.fullmatch(simplu(nume)):
                    continue
                q = shape(f["geometry"]).centroid
                lon, lat = mercantile.lnglat(b.left + (b.right - b.left) * q.x / 4096, b.top - (b.top - b.bottom) * q.y / 4096)
                if v <= lon <= e and s <= lat <= n:
                    o[f["id"]] = (fel, nume, round(lon * 1e5), round(lat * 1e5), round(p.get("elevation") or 0))
    return o


if __name__ == "__main__":
    tot = {}
    with ProcessPoolExecutor(3) as p:
        for o in p.map(zona, json.loads((AICI / "masive.json").read_text())):
            tot.update(o)
    # Același loc cartat de două ori (nod și contur, sau gară și haltă): rămâne unul la vreo 500 m.
    ies, vazute = {}, set()
    for fel, nume, x, y, alt in sorted(tot.values(), key=lambda r: (r[0], r[1], -r[4], r[2], r[3])):
        c = (fel, simplu(nume), round(x / 600), round(y / 500))
        if any((c[0], c[1], c[2] + i, c[3] + j) in vazute for i in (-1, 0, 1) for j in (-1, 0, 1)):
            continue
        vazute.add(c)
        ies.setdefault(fel, []).append([nume, x, y, alt] if alt else [nume, x, y])
    f = AICI.parent / "public" / "nume.json"
    f.write_text(json.dumps(ies, ensure_ascii=False, separators=(",", ":")) + "\n")
    print({k: len(v) for k, v in ies.items()}, f.stat().st_size, "octeți")
