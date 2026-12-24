"""Rețeaua de poteci și drumuri a unui masiv, pentru calculul traseelor pe telefon.

python graf.py --tiles fagaras-z15.pmtiles --out fagaras-graf.bin E024.tif E025.tif

Pornește din liniile hărții de bază (Protomaps, zoom 15), le leagă la loc peste marginile tile-urilor, le taie în
intersecții și pune altitudinea Copernicus pe fiecare punct. Formatul e citit de src/graf.ts.
"""
import argparse, collections, gzip, json, math
import mapbox_vector_tile, mercantile, numpy as np, shapely
from pmtiles.reader import MmapSource, Reader, all_tiles
from shapely import STRtree
from shapely.geometry import LineString, Point, box
from shapely.ops import linemerge

from dem import altitudini

p = argparse.ArgumentParser()
p.add_argument("dem", nargs="+")
p.add_argument("--tiles", required=True)
p.add_argument("--out", required=True)
p.add_argument("--marcate", help="fișierul -marcaje.json al masivului: o potecă marcată rămâne și dacă are access=no, fiindcă în OSM asta oprește adesea doar mașinile")
a = p.parse_args()

POTECA, FORESTIER, DRUM, SOSEA = range(4)
CLASA = {**dict.fromkeys(["path", "footway", "steps", "pedestrian", "bridleway"], POTECA), "track": FORESTIER,
         **dict.fromkeys(["unclassified", "residential", "service", "living_street", "cycleway"], DRUM),
         **dict.fromkeys(["tertiary", "secondary", "primary", "trunk", "tertiary_link", "secondary_link", "primary_link", "trunk_link"], SOSEA)}
LIPIRE = 4.0  # metri: capete care aproape ating altă linie sunt aceeași intersecție

f = open(a.tiles, "rb")
antet = Reader(MmapSource(f)).header()
lat0 = (antet["min_lat_e7"] + antet["max_lat_e7"]) / 2e7
K = math.cos(math.radians(lat0))  # metri adevărați din metri Mercator

marcate = shapely.union_all([LineString([(math.radians(x) * 6378137 * K, math.log(math.tan(math.pi / 4 + math.radians(y) / 2)) * 6378137 * K) for x, y in l["c"]]) for l in json.load(open(a.marcate))["linii"]]).buffer(8) if a.marcate else box(0, 0, 0, 0)
shapely.prepare(marcate)
linii, salvate = collections.defaultdict(list), 0.0
for (z, x, y), d in all_tiles(MmapSource(f)):
    if z != 15:
        continue
    strat = mapbox_vector_tile.decode(gzip.decompress(d), default_options={"y_coord_down": True}).get("roads")
    if not strat:
        continue
    b, e = mercantile.xy_bounds(x, y, z), strat["extent"]
    sx, sy = (b.right - b.left) / e, (b.top - b.bottom) / e
    # Tile-urile se suprapun puțin; fără tăiere, aceeași potecă ar apărea de două ori la margine.
    margine = box(b.left * K, b.bottom * K, b.right * K, b.top * K)
    for o in strat["features"]:
        c = CLASA.get(o["properties"].get("kind_detail"))
        if c is None:
            continue
        interzis = o["properties"].get("access") in ("private", "no")
        if interzis and (c == SOSEA or o["properties"].get("access") == "private"):
            continue
        g = o["geometry"]
        for l in g["coordinates"] if g["type"] == "MultiLineString" else [g["coordinates"]]:
            if len(l) < 2:
                continue
            t = LineString([((b.left + u * sx) * K, (b.top - v * sy) * K) for u, v in l]).intersection(margine)
            if interzis:
                if t.is_empty or t.intersection(marcate).length < 0.9 * t.length:
                    continue
                salvate += t.length
            linii[c] += [q for q in getattr(t, "geoms", [t]) if q.geom_type == "LineString" and q.length > 0.05]

print(f"poteci marcate cu access=no, păstrate: {salvate / 1000:.1f} km")
toate, clase = [], []
for c, l in linii.items():
    u = shapely.set_precision(shapely.unary_union(l), 0.25)
    m = linemerge(u) if u.geom_type != "LineString" else u
    for q in getattr(m, "geoms", [m]):
        toate.append(q); clase.append(c)
print(len(toate), "linii după lipire")

# 1. Capetele foarte apropiate (margini de tile, rotunjiri) devin același punct.
RAZA = 1.5
capete = list({pt for l in toate for pt in (l.coords[0], l.coords[-1])})
puncte = [Point(q) for q in capete]
sef = list(range(len(capete)))
def grup(i):
    while sef[i] != i: sef[i] = sef[sef[i]]; i = sef[i]
    return i
for i, j in zip(*STRtree(puncte).query(puncte, predicate="dwithin", distance=RAZA)):
    if i < j: sef[grup(i)] = grup(j)
muta = {q: capete[grup(i)] for i, q in enumerate(capete)}
coord = []
for l in toate:
    co = list(l.coords); co[0], co[-1] = muta[co[0]], muta[co[-1]]
    coord.append(co)

# 2. Un capăt liber aflat lângă altă linie se leagă de ea: linia primește un punct exact acolo.
tine = [(co, c) for co, c in zip(coord, clase) if len(set(co)) > 1]
clase = [c for _, c in tine]; coord = [co for co, _ in tine]
forme = [LineString(co) for co in coord]
arbore = STRtree(forme)
grad = collections.Counter(q for co in coord for q in (co[0], co[-1]))
plus = collections.defaultdict(list)
for i, co in enumerate(coord):
    for k in (0, -1):
        pt = Point(co[k])
        if grad[co[k]] > 1:
            continue
        ale = [(forme[j].distance(pt), j) for j in arbore.query(pt, predicate="dwithin", distance=LIPIRE) if j != i]
        if ale:
            _, j = min(ale); plus[j].append((forme[j].project(pt), co[k]))
for j, l in plus.items():
    co = coord[j]; la = [0.0]
    for u, v in zip(co, co[1:]): la.append(la[-1] + math.dist(u, v))
    coord[j] = [q for _, _, q in sorted([(d, 0, q) for d, q in zip(la, co)] + [(d, 1, q) for d, q in l], key=lambda t: t[:2])]
noi = [LineString(co) for co in coord]

# 3. Toate liniile se taie acolo unde se ating.
taiate = shapely.unary_union(noi)
arbore = STRtree(noi)
muchii = []
for s in taiate.geoms:
    m = s.interpolate(0.5, normalized=True)
    muchii.append((s, clase[arbore.nearest(m)]))
grad = collections.Counter(pt for s, _ in muchii for pt in (s.coords[0], s.coords[-1]))
muchii = [(s, c) for s, c in muchii if s.length > 3 or min(grad[s.coords[0]], grad[s.coords[-1]]) > 1]


nod, ca, cb, cl, start, X, Y = {}, [], [], [], [0], [], []
for s, c in muchii:
    s = shapely.segmentize(s.simplify(0.8), 30)
    co = list(s.coords)
    ca.append(nod.setdefault(co[0], len(nod))); cb.append(nod.setdefault(co[-1], len(nod))); cl.append(c)
    X += [q[0] for q in co]; Y += [q[1] for q in co]; start.append(len(X))
R = 6378137.0
lon = np.degrees(np.array(X) / K / R); lat = np.degrees(2 * np.arctan(np.exp(np.array(Y) / K / R)) - np.pi / 2)
ele = altitudini(a.dem, lon.min(), lat.min(), lon.max(), lat.max())(lon, lat)

# Componente legate, ca să știm cât din rețea e într-o singură bucată.
par = list(range(len(nod)))
def rad(i):
    while par[i] != i: par[i] = par[par[i]]; i = par[i]
    return i
for i, j in zip(ca, cb): par[rad(i)] = rad(j)
lung = collections.Counter()
for (s, _), i in zip(muchii, ca): lung[rad(i)] += s.length
tot = sum(lung.values())
print(f"{len(nod)} noduri, {len(ca)} muchii, {len(X)} puncte, {tot/1000:.0f} km; legat: {lung.most_common(1)[0][1]/tot:.0%}, bucăți: {len(lung)}")
for c, n in enumerate(["potecă", "forestier", "drum", "șosea"]): print(n, round(sum(s.length for s, k in muchii if k == c) / 1000), "km")

cap = json.dumps({"v": 1, "noduri": len(nod), "muchii": len(ca), "puncte": len(X)}).encode().ljust(124)
with open(a.out, "wb") as o:
    o.write(b"TTRG" + cap)
    for v, t in ((ca, "<u4"), (cb, "<u4"), (start, "<u4"), (np.round(lon * 1e6), "<i4"), (np.round(lat * 1e6), "<i4"), (np.round(ele * 10), "<i2"), (cl, "u1")):
        o.write(np.asarray(v).astype(t).tobytes())
