"""Cabanele, refugiile și izvoarele masivelor din masive.json, în harti/<id>-puncte.json.

  python date/puncte.py --overture 2026-12-16.0 dosar-dem/*.tif

Punctele vin din tile-urile de zoom 15 din date/lucru, făcute de fa.sh. Ce se știe despre izvoare (potabil, seacă vara) vine din
Overture, după id-ul OSM. Ambele sunt OpenStreetMap, sub ODbL. Cere marcajele făcute deja de marcaje.py și aceleași biblioteci.
"""
import argparse, gzip, json, math, re, unicodedata

import fsspec
import mapbox_vector_tile
import mercantile
import numpy as np
import pyarrow.parquet as pq
import requests
from concurrent.futures import ThreadPoolExecutor
from pmtiles.reader import MmapSource, Reader, all_tiles
from shapely import STRtree
from shapely.geometry import LineString, Point

from dem import altitudini
from marcaje import AICI, LUCRU, OVERTURE

CAZARE = {"guest_house", "hotel", "hostel", "chalet"}
FELURI = {"alpine_hut", "wilderness_hut", "shelter", "spring", "drinking_water"} | CAZARE
simplu = lambda s: unicodedata.normalize("NFD", s).encode("ascii", "ignore").decode().lower().strip(' "')
# Nume care nu spun decât felul, uneori în limba celui care a cartat: rămâne felul.
FARA_NUME = re.compile(r"(apa( potabila)?|izvor(ul)?( \d+)?|izvor apa (dulce|potabila)( ?/.*)?|fantana|captare apa|drinking water|(fresh water )?spring|salvamont|zrodo|zroda|strumien|refugiu(l)?|stana|cabana|adapost)")
NU_E = re.compile(r"forras|autogar|\bstatia\b|\bcfr\b|poteca|foisor|waterfall|cascad|plecare|proprietate")
NEFOLOSIT = re.compile(r"dezafect|ruin|\bfost|unusable|parasit|abandon|\bvech|cladirea veche")
# La un adăpost de sub 1000 m, numele arată dacă e de munte; altfel e stație de autobuz sau foișor, uneori cu numărul casei drept nume.
DE_MUNTE = re.compile(r"refugi|caban|canton|adapost|menedek|\bstan[ae]\b|esztena")
CHIRILIC = re.compile(r"[\u0400-\u04ff]")


# „Trei Brazi” și „Cabana Trei Brazi” sunt aceeași cabană.
miez = lambda s: re.sub(r"^(cabana|refugiul?|stana) | cazare$", "", simplu(s))


def tipul(fel: str, nume: str) -> str:
    n = simplu(nume)
    if fel in ("spring", "drinking_water"):
        return "izvor"
    if "salvamont" in n:
        return "salvamont"
    if re.search(r"\bstan[ae]\b|esztena", n) and "refugi" not in n and fel == "shelter":
        return "stana"
    if "refugi" in n or fel == "wilderness_hut" and "caban" not in n:
        return "refugiu"
    if fel == "shelter":
        return "refugiu" if n and not re.search(r"caban|canton|cas[ae]\b", n) else "adapost"
    return "adapost" if "canton" in n else "cabana"


def puncte(id: str) -> dict:
    """id OSM -> fel, etichete, loc. Același punct apare și în tile-urile vecine."""
    o = {}
    for (z, x, y), date in all_tiles(Reader(MmapSource(open(LUCRU / f"{id}.pmtiles", "rb"))).get_bytes):
        if z != 15:
            continue
        b = mercantile.xy_bounds(x, y, z)
        for f in mapbox_vector_tile.decode(gzip.decompress(date), default_options={"y_coord_down": True}).get("pois", {}).get("features", []):
            if f["properties"].get("kind") in FELURI and f["geometry"]["type"] == "Point":
                c, r = f["geometry"]["coordinates"]
                # Protomaps: 2^44 · (1 nod, 2 way, 3 relație) + id-ul OSM.
                o[f["id"]] = (f["properties"], *mercantile.lnglat(b.left + (b.right - b.left) * c / 4096, b.top - (b.top - b.bottom) * r / 4096))
    return o


def ape(versiune: str, masive: list[dict]) -> dict[str, dict]:
    """„n123” -> etichetele OSM ale izvoarelor și cișmelelor din Overture."""
    v, s, e, n = (f(m["bbox"][i] for m in masive) for i, f in enumerate((min, min, max, max)))
    fs, o = fsspec.filesystem("http"), {}

    def fisier(cheie):
        g = []
        with fs.open(OVERTURE + cheie, block_size=1 << 20) as f:
            p = pq.ParquetFile(f)
            nume = [p.metadata.schema.column(i).path for i in range(p.metadata.num_columns)]
            k = [nume.index(f"bbox.{c}") for c in ("xmin", "ymin", "xmax", "ymax")]
            for i in range(p.metadata.num_row_groups):
                a = [p.metadata.row_group(i).column(j).statistics for j in k]
                if a[0].min <= e and a[2].max >= v and a[1].min <= n and a[3].max >= s:
                    g += [r for r in p.read_row_group(i, columns=["class", "sources", "source_tags"]).to_pylist() if r["class"] in ("spring", "drinking_water")]
        return g

    chei = []
    for tip in ("infrastructure", "water"):
        r = requests.get(OVERTURE, params={"list-type": "2", "prefix": f"release/{versiune}/theme=base/type={tip}/"}, timeout=30)
        chei += re.findall(r"<Key>([^<]+\.parquet)</Key>", r.text)
    with ThreadPoolExecutor(12) as p:
        for g in p.map(fisier, chei):
            for r in g:
                for sursa in r["sources"]:
                    m = re.match(r"[nw]\d+", sursa["record_id"] or "")
                    if m:
                        o[m[0]] = dict(r["source_tags"] or [])
    return o


if __name__ == "__main__":
    a = argparse.ArgumentParser()
    a.add_argument("dem", nargs="+")
    a.add_argument("--overture", required=True)
    a = a.parse_args()
    masive = json.loads((AICI / "masive.json").read_text())
    apa = ape(a.overture, masive)
    print(len(apa), "izvoare și cișmele cu etichete", flush=True)
    for m in masive:
        v, s, e, n = m["bbox"]
        alt = altitudini(a.dem, v, s, e, n)
        kx, ky = 111320 * math.cos(math.radians((s + n) / 2)), 110574
        linii = json.loads((AICI.parent / "harti" / f"{m['id']}-marcaje.json").read_text())["linii"]
        poteci = STRtree([LineString([(x * kx, y * ky) for x, y in l["c"]]) for l in linii if len(l["c"]) > 1])
        o = []
        for id, (p, lon, lat) in sorted(puncte(m["id"]).items()):
            if not (v <= lon <= e and s <= lat <= n):
                continue
            nume, fel = re.sub(r"\s+", " ", p.get("name:ro") or p.get("name") or "").strip(), p["kind"]
            q, z = Point(lon * kx, lat * ky), float(alt(np.array([lon]), np.array([lat]))[0])
            if NU_E.search(simplu(nume)):
                continue
            # Pensiunile din vale nu ajută pe munte: rămâne doar ce se cheamă cabană și e lângă un traseu marcat.
            if fel in CAZARE and not (simplu(nume).startswith("caban") and z >= 1000 and len(poteci.query(q, "dwithin", 300))):
                continue
            # Unele pensiuni sunt cartate tot ca alpine_hut.
            if fel == "alpine_hut" and ("pensiune" in simplu(nume) or nume and z < 1000 and "caban" not in simplu(nume)):
                continue
            # De peste granița cu Ucraina și Serbia; nici numele nu s-ar putea căuta.
            if CHIRILIC.search(nume):
                continue
            if fel in ("shelter", "wilderness_hut") and z < 1000 and not (DE_MUNTE.search(simplu(nume)) or fel == "wilderness_hut" and not nume):
                continue
            ele, tip = p.get("elevation"), tipul(fel, nume)
            r = {"t": tip, "c": [round(lon, 5), round(lat, 5)], "e": round(ele if isinstance(ele, (int, float)) and abs(ele - z) < 60 else z)}
            if nume and not FARA_NUME.fullmatch(simplu(nume)):
                r["n"] = nume.title() if nume.isupper() else nume
            if NEFOLOSIT.search(simplu(nume)):
                r["x"] = 1
            if tip == "izvor":
                et = apa.get(f"{'?nwr'[id >> 44]}{id & (1 << 44) - 1}", {})
                bun = {"yes": 1, "no": 0}.get(et.get("drinking_water"), 1 if fel == "drinking_water" or re.search("potabil|drinking", simplu(nume)) else None)
                if bun is not None:
                    r["p"] = bun
                if et.get("intermittent") == "yes" or et.get("seasonal") not in (None, "no"):
                    r["s"] = 1
            # Aceeași cabană, cartată și ca punct, și ca clădire.
            if any(k["t"] == tip and miez(k.get("n", "")) == miez(r.get("n", "")) and math.hypot((k["c"][0] - lon) * kx, (k["c"][1] - lat) * ky) < (150 if "n" in r else 15) for k in o):
                continue
            o.append(r)
        o.sort(key=lambda r: (r["t"], -r["e"]))
        (AICI.parent / "harti" / f"{m['id']}-puncte.json").write_text(json.dumps(o, ensure_ascii=False, separators=(",", ":")))
        nr = {t: sum(r["t"] == t for r in o) for t in ("cabana", "refugiu", "salvamont", "adapost", "stana", "izvor")}
        print(m["id"], nr, "potabile", sum(r.get("p") == 1 for r in o), "seacă", sum("s" in r for r in o), flush=True)
