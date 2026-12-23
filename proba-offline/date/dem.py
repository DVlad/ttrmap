"""Altitudinile Copernicus GLO-30, câte un fișier pe grad."""
import numpy as np
import rasterio
from rasterio.merge import merge


def lipeste(fisiere: list[str], v: float, s: float, e: float, n: float):
    """Fișierele care ating dreptunghiul, lipite: altitudinile și unde sunt."""
    ale = [d for d in map(rasterio.open, fisiere) if d.bounds.left < e and d.bounds.right > v and d.bounds.bottom < n and d.bounds.top > s]
    dem, tr = merge(ale)
    return dem[0], tr


def altitudini(fisiere: list[str], v: float, s: float, e: float, n: float):
    """Funcția care dă altitudinea în puncte, interpolată între cele patru ochiuri vecine."""
    dem, tr = lipeste(fisiere, v - .01, s - .01, e + .01, n + .01)

    def alt(lon, lat):
        c, r = (lon - tr.c) / tr.a - .5, (lat - tr.f) / tr.e - .5
        c0, r0 = np.floor(c).astype(int), np.floor(r).astype(int)
        u, v = c - c0, r - r0
        return (dem[r0, c0] * (1 - u) + dem[r0, c0 + 1] * u) * (1 - v) + (dem[r0 + 1, c0] * (1 - u) + dem[r0 + 1, c0 + 1] * u) * v
    return alt
