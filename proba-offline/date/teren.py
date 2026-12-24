"""Relieful unui masiv: tile-uri terrarium WebP de 512 px, pas de 1 m, z8-11, din Copernicus GLO-30.

python teren.py --bbox 24.2,45.3,25.0,45.75 --out fagaras-relief.pmtiles E024.tif E025.tif
"""
import argparse, io
import mercantile, numpy as np
from PIL import Image
from pmtiles.tile import Compression, TileType, zxy_to_tileid
from pmtiles.writer import Writer
from rasterio.crs import CRS
from rasterio.transform import from_bounds
from rasterio.warp import Resampling, reproject

from dem import lipeste

p = argparse.ArgumentParser()
p.add_argument("dem", nargs="+")
p.add_argument("--bbox", required=True)
p.add_argument("--out", required=True)
a = p.parse_args()
w, s, e, n = map(float, a.bbox.split(","))
ZMIN, ZMAX, N = 8, 11, 512

tiles = sorted(mercantile.tiles(w, s, e, n, range(ZMIN, ZMAX + 1)), key=lambda t: zxy_to_tileid(t.z, t.x, t.y))
colturi = [mercantile.bounds(t) for t in tiles]
dem, tr = lipeste(a.dem, min(b.west for b in colturi), min(b.south for b in colturi), max(b.east for b in colturi), max(b.north for b in colturi))
dem = dem.astype("f4")


def tile(t):
    out = np.zeros((N, N), "f4")
    reproject(dem, out, src_transform=tr, src_crs=CRS.from_epsg(4326), dst_transform=from_bounds(*mercantile.xy_bounds(t), N, N),
              dst_crs=CRS.from_epsg(3857), resampling=Resampling.bilinear if t.z >= 11 else Resampling.average)
    v = ((np.round(out) + 32768) * 256).astype("i8")
    b = io.BytesIO()
    Image.fromarray(np.dstack([v >> 16, (v >> 8) & 255, v & 255]).astype("u1")).save(b, "WEBP", lossless=True, quality=80, method=4, exact=True)
    return b.getvalue()


with open(a.out, "wb") as f:
    wr = Writer(f)
    for t in tiles:
        wr.write_tile(zxy_to_tileid(t.z, t.x, t.y), tile(t))
    E7 = lambda v: int(round(v * 1e7))
    wr.finalize({"tile_type": TileType.WEBP, "tile_compression": Compression.NONE, "min_zoom": ZMIN, "max_zoom": ZMAX,
                 "min_lon_e7": E7(w), "min_lat_e7": E7(s), "max_lon_e7": E7(e), "max_lat_e7": E7(n),
                 "center_zoom": 11, "center_lon_e7": E7((w + e) / 2), "center_lat_e7": E7((s + n) / 2)},
                {"attribution": "Copernicus GLO-30"})
print(len(tiles), "tile-uri")
