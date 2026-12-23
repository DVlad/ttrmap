"""Marcajele turistice ale masivelor din masive.json, în public/pachete/<id>-marcaje.json.

  python date/marcaje.py --planeta 261207 --overture 2026-12-16.0

Relațiile de traseu (`osmc:symbol`) stau la sfârșitul fișierului planetei OSM, deci luăm doar coada lui, circa 1 GB din 96,
din oglinda de pe AWS. Relațiile spun ce way-uri conțin, nu și pe unde trec; geometria pe zonă, cu id-ul way-ului, vine din
Overture. Ambele sunt OpenStreetMap, sub ODbL.
Cere osmium, pyarrow, fsspec, aiohttp, requests, shapely. Ce s-a descărcat rămâne în date/lucru.
"""
import argparse, collections, json, pathlib, re, struct
from concurrent.futures import ThreadPoolExecutor

import fsspec
import osmium
import pyarrow.parquet as pq
import requests
from shapely import from_wkb
from shapely.geometry import box
from shapely.ops import linemerge, substring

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
def geometrii(versiune: str, masive: list[dict]) -> dict[str, dict[int, list]]:
    """Pe masiv: id-ul way-ului -> bucățile lui de linie din dreptunghi."""
    r = requests.get(OVERTURE, params={"list-type": "2", "prefix": f"release/{versiune}/theme=transportation/type=segment/"}, timeout=30)
    chei = re.findall(r"<Key>([^<]+\.parquet)</Key>", r.text)
    fs = fsspec.filesystem("http")
    o = {m["id"]: collections.defaultdict(list) for m in masive}

    def fisier(cheie):
        g = []
        with fs.open(OVERTURE + cheie, block_size=1 << 20) as f:
            p = pq.ParquetFile(f)
            nume = [p.metadata.schema.column(i).path for i in range(p.metadata.num_columns)]
            k = {c: nume.index(f"bbox.{c}") for c in ("xmin", "ymin", "xmax", "ymax")}

            def atinge(i, b):
                s = {c: p.metadata.row_group(i).column(j).statistics for c, j in k.items()}
                return s["xmin"].min <= b[2] and s["xmax"].max >= b[0] and s["ymin"].min <= b[3] and s["ymax"].max >= b[1]

            for i in range(p.metadata.num_row_groups):
                ale = [m for m in masive if atinge(i, m["bbox"])]
                if ale:
                    g.append((ale, p.read_row_group(i, columns=["bbox", "sources", "geometry", "subtype"])))
        return g

    with ThreadPoolExecutor(6) as p:
        for ale, t in (x for g in p.map(fisier, chei) for x in g):
            bb = t["bbox"].combine_chunks()
            x0, y0, x1, y1 = (bb.field(c).to_numpy() for c in ("xmin", "ymin", "xmax", "ymax"))
            for m in ale:
                b = m["bbox"]
                for i in ((x0 <= b[2]) & (x1 >= b[0]) & (y0 <= b[3]) & (y1 >= b[1])).nonzero()[0]:
                    rand = t.slice(int(i), 1).to_pylist()[0]
                    if rand["subtype"] != "road":
                        continue
                    linie = from_wkb(rand["geometry"])
                    for s in rand["sources"]:
                        w = re.match(r"w(\d+)", s["record_id"] or "") if s["dataset"] == "OpenStreetMap" else None
                        if w and not s["property"]:
                            de = s["between"]
                            o[m["id"]][int(w[1])].append(substring(linie, *de, normalized=True) if de else linie)
    return o


def semn(osmc: str) -> dict | None:
    """„red:white:red_triangle” -> triunghi roșu. Al treilea câmp e desenul; ce nu cunoaștem rămâne fără semn."""
    c = osmc.split(":")
    m = re.fullmatch(r"([a-z]+)_([a-z]+)", c[2]) if len(c) > 2 else None
    return {"forma": FORME[m[2]], "culoare": m[1]} if m and m[1] in CULORI and m[2] in FORME else None


if __name__ == "__main__":
    a = argparse.ArgumentParser()
    a.add_argument("--planeta", required=True)
    a.add_argument("--overture", required=True)
    a = a.parse_args()
    LUCRU.mkdir(exist_ok=True)
    masive = json.loads((AICI / "masive.json").read_text())
    with ThreadPoolExecutor(2) as p:
        rel, geo = p.submit(relatii, a.planeta), p.submit(geometrii, a.overture, masive)
        rel, geo = rel.result(), geo.result()
    print(len(rel), "trasee în lume", flush=True)
    for m in masive:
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
        f = AICI.parent / "public/pachete" / f"{m['id']}-marcaje.json"
        f.write_text(json.dumps({"trasee": trasee, "linii": linii}, ensure_ascii=False, separators=(",", ":")))
        print(m["nume"], len(trasee), "trasee,", len(linii), "linii,", f.stat().st_size // 1000, "KB;", collections.Counter(f"{t['forma']} {t['culoare']}" for t in trasee).most_common(8), "fără semn:", necunoscute.most_common(6), flush=True)
