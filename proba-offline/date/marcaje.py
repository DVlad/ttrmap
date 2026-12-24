"""Marcajele turistice și traseele marcate ale masivelor din masive.json, în harti/<id>-marcaje.json și <id>-trasee.json.

  python date/marcaje.py --planeta 261207 --overture 2026-12-16.0 dosar-dem/*.tif

Relațiile de traseu (`osmc:symbol`) stau la sfârșitul fișierului planetei OSM, deci luăm doar coada lui, circa 1 GB din 96,
din oglinda de pe AWS. Relațiile spun ce way-uri conțin, nu și pe unde trec; geometria pe zonă, cu id-ul way-ului, vine din
Overture. Ambele sunt OpenStreetMap, sub ODbL.
Altitudinile sunt din Copernicus, ca în graf.py. Cere hărțile făcute deja de fa.sh și rasterio, mapbox-vector-tile, mercantile, pmtiles, osmium, pyarrow, fsspec, aiohttp, requests, shapely. Ce s-a descărcat rămâne în date/lucru.
"""
import argparse, collections, json, math, pathlib, re, struct
from concurrent.futures import ThreadPoolExecutor

import fsspec
import numpy as np
import osmium
import pyarrow as pa
import pyarrow.compute as pc
import pyarrow.parquet as pq
import requests
from shapely import STRtree, from_wkb, segmentize, transform
from shapely.geometry import box
from shapely.ops import linemerge, substring

from dem import altitudini
from linie import leaga
from sens import intors, locuri

AICI = pathlib.Path(__file__).parent
LUCRU = AICI / "lucru"
PLANETA = "https://osm-planet-eu-central-1.s3.eu-central-1.amazonaws.com/planet/pbf/20{0}/planet-{1}.osm.pbf"
OVERTURE = "https://overturemaps-us-west-2.s3.us-west-2.amazonaws.com/"
CULORI = {"red", "blue", "yellow", "green", "white", "black", "orange", "purple", "brown"}
FORME = {"stripe": "banda", "bar": "banda", "triangle": "triunghi", "cross": "cruce", "dot": "punct", "circle": "cerc"}


# ---------- relațiile ----------
def antet(b: bytes, i: int) -> tuple[int, int]:
    """Unde începe conținutul blocului PBF de la i și cât are."""
    n = struct.unpack(">I", b[i:i + 4])[0]
    h = b[i + 4:i + 4 + n]
    k, r, s = h.index(b"\x18") + 1, 0, 0
    while True:
        c = h[k]; k += 1; r |= (c & 127) << s; s += 7
        if c < 128:
            return i + 4 + n, r


def coada(url: str, unde: pathlib.Path):
    """Descarcă antetul și blocurile de la primul care are relații. Fișierul e sortat: noduri, way-uri, relații."""
    marime = int(requests.head(url, timeout=30).headers["content-length"])

    def ia(de, pana):
        for incercare in range(4):
            try:
                r = requests.get(url, headers={"Range": f"bytes={de}-{min(pana, marime) - 1}"}, timeout=120)
                r.raise_for_status()
                return r.content
            except requests.RequestException:
                if incercare == 3:
                    raise

    cap = ia(0, 65536)
    i, d = antet(cap, 0)
    cap = cap[:i + d]

    def bloc(de):
        b = ia(de, de + (1 << 20))
        while True:
            k = b.find(b"\x0a\x07OSMData\x18")
            if k >= 4:
                i, d = antet(b, k - 4)
                if i + d <= len(b):
                    return de + k - 4, b[k - 4:i + d]
            b += ia(de + len(b), de + len(b) + (2 << 20))

    jos, sus = 0, marime - 1
    while sus - jos > 4 << 20:
        m = (jos + sus) // 2
        fel = next(iter(osmium.FileProcessor(osmium.io.FileBuffer(cap + bloc(m)[1], "pbf")))).type_str()
        jos, sus = (jos, m) if fel == "r" else (m, sus)
    start = bloc(jos)[0]
    print(f"relații: {(marime - start) / 1e6:.0f} MB din {marime / 1e9:.0f} GB", flush=True)
    pas = 16 << 20
    part = unde.with_suffix(".part")
    with part.open("wb") as f, ThreadPoolExecutor(8) as p:
        f.write(cap)
        for b in p.map(lambda o: ia(o, o + pas), range(start, marime, pas)):
            f.write(b)
    part.rename(unde)


def relatii(zi: str) -> list[dict]:
    gata = LUCRU / f"relatii-{zi}.json"
    if not gata.exists():
        pbf = LUCRU / f"relatii-{zi}.osm.pbf"
        if not pbf.exists():
            coada(PLANETA.format(zi[:2], zi), pbf)
        o = []
        for r in osmium.FileProcessor(str(pbf), osmium.osm.RELATION).with_filter(osmium.filter.TagFilter(("route", "hiking"), ("route", "foot"))):
            o.append({"id": r.id, "tag": {k: r.tags[k] for k in ("name", "ref", "osmc:symbol") if k in r.tags}, "way": [m.ref for m in r.members if m.type == "w"]})
        gata.write_text(json.dumps(o))
    return json.loads(gata.read_text())


# ---------- geometria ----------
def drumuri(versiune: str, masive: list[dict], vrute: set[int], nume: str = "drumuri") -> tuple[np.ndarray, np.ndarray]:
    """Way-urile din relații care ating masivele: id-ul și bucățile lor de linie. Citirea durează zece minute pentru toată țara, deci rămâne în date/lucru."""
    cadru = [f(m["bbox"][i] for m in masive) for i, f in enumerate((min, min, max, max))]
    gata = LUCRU / f"{nume}-{versiune}.parquet"
    if gata.exists():
        t = pq.read_table(gata)
        vechi = json.loads(t.schema.metadata[b"cadru"])
        if vechi[0] <= cadru[0] and vechi[1] <= cadru[1] and vechi[2] >= cadru[2] and vechi[3] >= cadru[3]:
            return t["way"].to_numpy(), from_wkb(t["linie"].to_numpy(zero_copy_only=False))
    r = requests.get(OVERTURE, params={"list-type": "2", "prefix": f"release/{versiune}/theme=transportation/type=segment/"}, timeout=30)
    chei = re.findall(r"<Key>([^<]+\.parquet)</Key>", r.text)
    fs, ids = fsspec.filesystem("http"), np.array(sorted(vrute))

    def fisier(cheie):
        g = []
        with fs.open(OVERTURE + cheie, block_size=1 << 20) as f:
            p = pq.ParquetFile(f)
            nume = [p.metadata.schema.column(i).path for i in range(p.metadata.num_columns)]
            k = [nume.index(f"bbox.{c}") for c in ("xmin", "ymin", "xmax", "ymax")]
            for i in range(p.metadata.num_row_groups):
                a = [p.metadata.row_group(i).column(j).statistics for j in k]
                if a[0].min > cadru[2] or a[2].max < cadru[0] or a[1].min > cadru[3] or a[3].max < cadru[1]:
                    continue
                t = p.read_row_group(i, columns=["sources", "geometry", "subtype"])
                # Întâi rândurile cu un way căutat, fără să trecem tot tabelul în obiecte Python.
                sursa = t["sources"].combine_chunks()
                w = pc.struct_field(pc.extract_regex(pc.struct_field(pc.list_flatten(sursa), "record_id"), r"^w(?P<w>\d+)"), "w")
                w = pc.fill_null(w.cast("int64"), 0).to_numpy(zero_copy_only=False)
                g += t.take(np.unique(pc.list_parent_indices(sursa).to_numpy()[np.isin(w, ids)])).to_pylist()
        return g

    with ThreadPoolExecutor(8) as p:
        randuri = [r for g in p.map(fisier, chei) for r in g if r["subtype"] == "road"]
    way, linii = [], []
    for r in randuri:
        linie = from_wkb(r["geometry"])
        for s in r["sources"]:
            w = re.match(r"w(\d+)", s["record_id"] or "") if s["dataset"] == "OpenStreetMap" else None
            if w and not s["property"]:
                way.append(int(w[1])); linii.append(substring(linie, *s["between"], normalized=True) if s["between"] else linie)
    pq.write_table(pa.table({"way": way, "linie": [l.wkb for l in linii]}, metadata={"cadru": json.dumps(cadru)}), gata)
    return np.array(way), np.array(linii)


def geometrii(way: np.ndarray, linii: np.ndarray, masive: list[dict]) -> dict[str, dict[int, list]]:
    """Pe masiv: id-ul way-ului -> bucățile lui de linie care ating dreptunghiul."""
    arbore, o = STRtree(linii), {}
    for m in masive:
        o[m["id"]] = collections.defaultdict(list)
        for i in sorted(arbore.query(box(*m["bbox"]), predicate="intersects")):
            o[m["id"]][int(way[i])].append(linii[i])
    return o


# ---------- traseele întregi ----------
def traseu(nume: str, bucati: list, alt, unde: dict) -> tuple[list[int], float, str] | None:
    """Linia traseului ca diferențe între puncte (1e-5 grade, 1e-5 grade, decimetri), ce parte din traseu acoperă și după ce i-am ales sensul."""
    lat0 = bucati[0].centroid.y
    kx, ky = 111320 * math.cos(math.radians(lat0)), 110574
    r = leaga([transform(b, lambda c: c * (kx, ky)) for b in bucati])
    if not r or r[0].length < 300:
        return None
    x, y = np.array(segmentize(r[0].simplify(1), 30).coords).T
    lon, lat = x / kx, y / ky
    ele = alt(lon, lat)
    invers, motiv = intors(nume, list(zip(lon, lat, ele)), unde)
    v = np.stack([np.round(lon * 1e5), np.round(lat * 1e5), np.round(ele * 10)], 1).astype(int)[::-1 if invers else 1]
    return np.diff(v, axis=0, prepend=np.zeros((1, 3), int)).ravel().tolist(), r[1], motiv


def semn(osmc: str) -> dict | None:
    """„red:white:red_triangle” -> triunghi roșu. Al treilea câmp e desenul; ce nu cunoaștem rămâne fără semn."""
    c = osmc.split(":")
    m = re.fullmatch(r"([a-z]+)_([a-z]+)", c[2]) if len(c) > 2 else None
    return {"forma": FORME[m[2]], "culoare": m[1]} if m and m[1] in CULORI and m[2] in FORME else None


if __name__ == "__main__":
    a = argparse.ArgumentParser()
    a.add_argument("dem", nargs="+")
    a.add_argument("--planeta", required=True)
    a.add_argument("--overture", required=True)
    a = a.parse_args()
    LUCRU.mkdir(exist_ok=True)
    masive = json.loads((AICI / "masive.json").read_text())
    rel = relatii(a.planeta)
    geo = geometrii(*drumuri(a.overture, masive, {w for r in rel for w in r["way"]}), masive)
    print(len(rel), "trasee în lume", flush=True)
    for m in masive:
        alt = altitudini(a.dem, *m["bbox"])
        cadru, intregi, sensuri = box(*m["bbox"]), [], collections.Counter()
        unde = locuri(str(AICI.parent / "harti" / f"{m['id']}-harta.pmtiles"))
        trasee, pe, necunoscute = [], collections.defaultdict(list), collections.Counter()
        for r in rel:
            ale = [w for w in r["way"] if w in geo[m["id"]]]
            if not ale:
                continue
            s = semn(r["tag"].get("osmc:symbol", ""))
            if not s:
                necunoscute[r["tag"].get("osmc:symbol", "fără")] += 1
                continue
            for w in set(ale):
                pe[w].append(len(trasee))
            trasee.append({"id": r["id"], "nume": r["tag"].get("name", ""), **s})
            taiate = [q for w in ale for g in geo[m["id"]][w] for t in [g.intersection(cadru)] for q in getattr(t, "geoms", [t]) if q.geom_type == "LineString" and q.length]
            l = traseu(r["tag"].get("name", ""), taiate, alt, unde) if taiate else None
            if l:
                # Întreg: toate way-urile sunt pe hartă, neatinse de margine, iar linia le acoperă aproape pe toate.
                intreg = len(ale) == len(r["way"]) and all(cadru.contains(g) for w in ale for g in geo[m["id"]][w]) and l[1] > 0.9
                sensuri[l[2]] += 1
                intregi.append({"id": r["id"], "intreg": intreg, "q": l[0]})
        # Bucățile cu aceleași trasee se lipesc: semnele se pun pe hartă doar pe linii destul de lungi.
        lipite = collections.defaultdict(list)
        for w, t in pe.items():
            lipite[tuple(sorted(t))] += geo[m["id"]][w]
        linii = []
        for t, l in lipite.items():
            g = linemerge(l) if len(l) > 1 else l[0]
            g = g.intersection(box(*m["bbox"])).simplify(0.00002)
            for q in getattr(g, "geoms", [g]):
                if q.geom_type == "LineString" and q.length:
                    linii.append({"t": t, "c": [[round(x, 5), round(y, 5)] for x, y in q.coords]})
        f = AICI.parent / "harti" / f"{m['id']}-marcaje.json"
        f.write_text(json.dumps({"trasee": trasee, "linii": linii}, ensure_ascii=False, separators=(",", ":")))
        f2 = f.with_name(f"{m['id']}-trasee.json")
        f2.write_text(json.dumps(intregi, separators=(",", ":")))
        print(len(intregi), "linii de traseu,", sum(t["intreg"] for t in intregi), "întregi,", f2.stat().st_size // 1000, "KB; sens după", dict(sensuri))
        print(m["nume"], len(trasee), "trasee,", len(linii), "linii,", f.stat().st_size // 1000, "KB;", collections.Counter(f"{t['forma']} {t['culoare']}" for t in trasee).most_common(8), "fără semn:", necunoscute.most_common(6), flush=True)
