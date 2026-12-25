"""Zăpada văzută din satelit, pentru zonele din masive.json, în fișiere PMTiles.

  python date/zapada.py date/masive.json harti/zapada [--zile 40]

Imaginile sunt Sentinel-2 L2A, gratuite și fără cont, din arhiva publică de pe AWS:
https://registry.opendata.aws/sentinel-2-l2a-cogs/ (licența cere mențiunea „conține date Copernicus Sentinel modificate”).

Pentru fiecare pixel rămâne ultima zi în care cerul a fost senin acolo. Valoarea lui:
  0            în afara zonelor
  255          în zonă, dar niciodată senin în perioada căutată, sau nesigur
  1 + 2k       fără zăpadă la vedere, în ziua k din `zile` (0 = cea mai nouă)
  2 + 2k       zăpadă, în ziua k
Sub copaci satelitul nu vede: „fără zăpadă la vedere” nu înseamnă că nu e zăpadă în pădure. Nici grosimea nu se știe.
"""
import argparse, datetime as dt, io, json, math, pathlib, re, sys, urllib.request, warnings
from concurrent.futures import ThreadPoolExecutor

import mgrs, numpy as np, rasterio
from PIL import Image
from pmtiles.tile import Compression, TileType, zxy_to_tileid
from pmtiles.writer import Writer
from rasterio.enums import Resampling
from rasterio.transform import from_origin
from rasterio.vrt import WarpedVRT
from scipy import ndimage

ARHIVA = "https://sentinel-cogs.s3.us-west-2.amazonaws.com"
Z, Z_TARA, Z_MIN, LAT = 11, 8, 6, 512   # la 45° un pixel are 27 m, cât dau benzile de 20 m
LUME = 2 * math.pi * 6378137
PAS = LUME / 2**Z / LAT
NORI = (3, 8, 9, 10)                # umbră de nor, nor probabil, nor sigur, cirus: și cirusul pare zăpadă în infraroșu


def cere(url):
    for i in range(4):
        try:
            with urllib.request.urlopen(url, timeout=60) as r:
                return r.read()
        except Exception:
            if i == 3:
                raise


def px(lon, lat):
    n = LAT * 2**Z
    s = math.sin(math.radians(lat))
    return (lon + 180) / 360 * n, (0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * n


def scene(careu, de_la):
    """Imaginile unui careu Sentinel, de la cea mai nouă."""
    o, luna = [], dt.date.today().replace(day=1)
    while luna >= de_la.replace(day=1):
        p = f"sentinel-s2-l2a-cogs/{int(careu[:-3])}/{careu[-3]}/{careu[-2:]}/{luna.year}/{luna.month}/"
        x = cere(f"{ARHIVA}/?list-type=2&prefix={p}&delimiter=/").decode()
        o += re.findall(r"<Prefix>([^<]*_L2A)/</Prefix>", x)
        luna = (luna - dt.timedelta(days=1)).replace(day=1)
    zi = lambda s: dt.datetime.strptime(s.split("_")[-3], "%Y%m%d").date()
    return sorted(((zi(s), s) for s in o if zi(s) >= de_la), reverse=True)


def citeste(s, banda, cutie, mod):
    x0, y0, x1, y1 = cutie
    t = from_origin(x0 * PAS - LUME / 2, LUME / 2 - y0 * PAS, PAS, PAS)
    with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN="EMPTY_DIR", GDAL_HTTP_MAX_RETRY=4, GDAL_HTTP_RETRY_DELAY=1, VSI_CACHE=True):
        with rasterio.open(f"/vsicurl/{ARHIVA}/{s}/{banda}.tif") as d, WarpedVRT(d, crs="EPSG:3857", transform=t, width=x1 - x0, height=y1 - y0, resampling=mod, nodata=0) as v:
            return v.read(1)


def careul(careu, zone, de_la):
    """Ultima vedere senină a fiecărui pixel din careu: (cutie, zi ca număr, zăpadă, ce e în zone)."""
    m = mgrs.MGRS()
    with warnings.catch_warnings():
        warnings.simplefilter("ignore")
        col = [m.toLatLon(f"{careu}{e}{n}") for e in ("00000", "99999") for n in ("00000", "99999")]
    p = [px(lon, lat) for lat, lon in col]
    cutie = (int(min(a for a, _ in p)), int(min(b for _, b in p)), int(max(a for a, _ in p)) + 1, int(max(b for _, b in p)) + 1)
    x0, y0, x1, y1 = cutie
    cerut = np.zeros((y1 - y0, x1 - x0), bool)
    for v, s, e, n in zone:
        a, b = px(v, n); c, d = px(e, s)
        cerut[max(0, int(b) - y0):max(0, int(d) + 1 - y0), max(0, int(a) - x0):max(0, int(c) + 1 - x0)] = True
    zi, alb, total, folosite = np.zeros(cerut.shape, np.int32), np.zeros(cerut.shape, bool), int(cerut.sum()), 0
    # Un careu tăiat de paralela 48 are la MGRS două nume, iar Sentinel îl ține doar pe unul.
    for data, s in scene(careu, de_la) or scene(careu[:-3] + {"T": "U", "U": "T"}.get(careu[-3], careu[-3]) + careu[-2:], de_la):
        lipsa = cerut & (zi == 0)
        if lipsa.sum() < 0.01 * total:
            break
        try:
            scl = citeste(s, "SCL", cutie, Resampling.nearest)
            senin = lipsa & ~np.isin(scl, (0, *NORI))
            # O imagine aproape toată cu nori nu merită cele două benzi mari.
            if senin.sum() < 0.01 * total:
                continue
            j = json.loads(cere(f"{ARHIVA}/{s}/{s.split('/')[-1]}.json"))["properties"]
            verde, ir = (citeste(s, b, cutie, Resampling.average).astype(np.float32) for b in ("B03", "B11"))
        except Exception as x:
            print(f"  {s.split('/')[-1]}: sărită, {x}", file=sys.stderr)
            continue
        if j.get("s2:processing_baseline", "05") >= "04" and not j.get("earthsearch:boa_offset_applied", True):
            verde, ir = verde - 1000, ir - 1000
        ok = senin & ~ndimage.binary_dilation(np.isin(scl, NORI), iterations=2) & (verde > 0) & (ir > 0)
        ndsi = (verde - ir) / np.maximum(verde + ir, 1)
        zap = ok & (ndsi > 0.4) & (verde > 1000) & (scl != 6)
        # În umbră adâncă lumina albastră imită zăpada: acolo nu ne pronunțăm și rămâne o zi mai veche.
        nesigur = ok & ~zap & (ndsi > 0.4) & (scl != 6)
        # Petice de câțiva pixeli: acoperișuri, stânci ude.
        et, _ = ndimage.label(zap)
        mici = np.bincount(et.ravel()) < 4; mici[0] = False
        zap &= ~mici[et]
        bun = ok & ~nesigur
        zi[bun], alb[bun] = data.toordinal(), zap[bun]
        folosite += 1
    print(f"{careu}: {folosite} imagini, văzut {100 * (zi > 0).sum() / max(1, total):.0f}%", flush=True)
    return cutie, zi, alb, cerut


def neted(h):
    """Scoate pixelii răzleți: altfel fișierele ar fi de câteva ori mai mari, iar potecile ar trece prin puncte de zăpadă care nu spun nimic."""
    o = h.copy()
    # Pe fâșii, cu puțin din vecine: toată țara deodată nu încape în memorie.
    for y in range(0, h.shape[0], LAT):
        de = max(0, y - 8); p = h[de:y + LAT + 8]
        vazut = (p > 0) & (p < 255)
        if not vazut.any():
            continue
        alb = ndimage.uniform_filter((vazut & (p % 2 == 0)).astype(np.float32), 3) > 0.5 * ndimage.uniform_filter(vazut.astype(np.float32), 3)
        # Un petic mic mai nou decât ce e în jur ia ziua mai veche, nu invers: data de pe hartă nu are voie să pară mai proaspătă.
        zi = ndimage.grey_closing(np.where(vazut, (p.astype(np.int16) - 1) >> 1, 0), size=(5, 5))
        o[y:y + LAT] = np.where(vazut, 1 + 2 * zi + alb, p)[y - de:y - de + LAT].astype(np.uint8)
    return o


def scrie(h, X0, Y0, zile, masive, dosar):
    """`tara.pmtiles` cu tot, la zoom mic, și câte un fișier pentru fiecare masiv: telefonul ia doar ce îi trebuie."""
    dosar.mkdir(parents=True, exist_ok=True)
    facut, tile = dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"), {}
    for z in range(Z, Z_MIN - 1, -1):
        for y in range(h.shape[0] // LAT):
            for x in range(h.shape[1] // LAT):
                b = h[y * LAT:(y + 1) * LAT, x * LAT:(x + 1) * LAT]
                if b.any():
                    i = io.BytesIO(); Image.fromarray(b).convert("RGB").save(i, "WEBP", lossless=True, quality=60, method=4)
                    tile[z, (X0 >> (Z - z)) + x, (Y0 >> (Z - z)) + y] = i.getvalue()
        h = h[::2, ::2]

    def fisier(nume, chei, z0, z1, cutie):
        v, s, e, n = cutie
        with open(dosar / f"{nume}.pmtiles", "wb") as fis:
            w = Writer(fis)
            for i, k in sorted((zxy_to_tileid(*k), k) for k in chei):
                w.write_tile(i, tile[k])
            w.finalize({"tile_type": TileType.WEBP, "tile_compression": Compression.NONE, "min_zoom": z0, "max_zoom": z1, "center_zoom": z0,
                        "min_lon_e7": int(v * 1e7), "min_lat_e7": int(s * 1e7), "max_lon_e7": int(e * 1e7), "max_lat_e7": int(n * 1e7),
                        "center_lon_e7": int((v + e) * 5e6), "center_lat_e7": int((s + n) * 5e6)},
                       {"zile": zile, "facut": facut, "attribution": "Conține date Copernicus Sentinel modificate"})
        return (dosar / f"{nume}.pmtiles").stat().st_size

    zone = [m["bbox"] for m in masive]
    marimi = {"tara": fisier("tara", [k for k in tile if k[0] <= Z_TARA], Z_MIN, Z_TARA, [g(k[i] for k in zone) for i, g in ((0, min), (1, min), (2, max), (3, max))])}
    for m in masive:
        (a, b), (c, d) = px(m["bbox"][0], m["bbox"][3]), px(m["bbox"][2], m["bbox"][1])
        atinge = lambda z, x, y: a < (x + 1) * LAT * 2 ** (Z - z) and c > x * LAT * 2 ** (Z - z) and b < (y + 1) * LAT * 2 ** (Z - z) and d > y * LAT * 2 ** (Z - z)
        marimi[m["id"]] = fisier(m["id"], [k for k in tile if k[0] > Z_TARA and atinge(*k)], Z_TARA + 1, Z, m["bbox"])
    # Ultimul scris: un telefon care vede lista nouă găsește și fișierele ei.
    (dosar / "lista.json").write_text(json.dumps({"facut": facut, "zile": zile, "fisiere": marimi}))
    print(f"{len(marimi)} fișiere, {sum(marimi.values()) / 1e6:.1f} MB, {len(zile)} zile, cea mai nouă {zile[0]}")


def main():
    a = argparse.ArgumentParser(); a.add_argument("zone"); a.add_argument("iesire"); a.add_argument("--zile", type=int, default=40); a.add_argument("--fire", type=int, default=4)
    o = a.parse_args()
    zone = [m["bbox"] for m in json.load(open(o.zone))]
    m, careuri = mgrs.MGRS(), set()
    for v, s, e, n in zone:
        for lat in np.linspace(s, n, 12):
            for lon in np.linspace(v, e, 12):
                careuri.add(m.toMGRS(lat, lon, MGRSPrecision=0))
    de_la = dt.date.today() - dt.timedelta(days=o.zile)
    with ThreadPoolExecutor(o.fire) as f:
        r = list(f.map(lambda c: careul(c, zone, de_la), sorted(careuri)))
    zile = sorted({int(x) for _, zi, _, _ in r for x in np.unique(zi) if x}, reverse=True)
    if not zile:
        sys.exit("Nicio imagine senină: nu scriu nimic.")
    cod = np.zeros(max(zile) + 1, np.uint8)
    for k, d in enumerate(zile):
        cod[d] = 1 + 2 * k
    X0, Y0 = min(c[0] for c, *_ in r) // LAT, min(c[1] for c, *_ in r) // LAT
    X1, Y1 = max(c[2] for c, *_ in r) // LAT + 1, max(c[3] for c, *_ in r) // LAT + 1
    # Marginea se rotunjește ca bucățile din fiecare zoom mai mic să înceapă tot la o margine de tile.
    f = 2 ** (Z - Z_MIN); X0, Y0, X1, Y1 = X0 // f * f, Y0 // f * f, -(-X1 // f) * f, -(-Y1 // f) * f
    h = np.zeros(((Y1 - Y0) * LAT, (X1 - X0) * LAT), np.uint8)
    for (x0, y0, x1, y1), zi, alb, cerut in r:
        t = h[y0 - Y0 * LAT:y1 - Y0 * LAT, x0 - X0 * LAT:x1 - X0 * LAT]
        n = np.where(zi > 0, cod[zi] + alb, np.where(cerut, 255, 0)).astype(np.uint8)
        # Careurile se suprapun puțin: câștigă ziua mai nouă, adică valoarea mai mică.
        t[:] = np.where((t == 0) | ((n > 0) & (n < t)), n, t)
    scrie(neted(h), X0, Y0, [dt.date.fromordinal(d).isoformat() for d in zile], json.load(open(o.zone)), pathlib.Path(o.iesire))


if __name__ == "__main__":
    main()
