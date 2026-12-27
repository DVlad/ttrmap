"""UTMB, secțiunea 04: Saint-Gervais – Bionnay. Ce e la fel la toate e în utmb.py.
Prin Saint-Gervais linia comună o ia pe străduțele de sub bulevard (Rue de la Comtesse); în film se merge pe strada mare: Val d'Este și primăria pe dreapta, podul,
bulevardul pe lângă Le Régina și biblioteca, apoi drept în Impasse de la Cascade. Bucata aceea e trasă aici după casele de pe hartă și după film, până la metrul 549;
de acolo încolo e linia comună, cu metrii neschimbați."""
import utmb
from utmb import sectiune, KX0, KY0
# puncte în metrii hărții din osm-1.json (x spre est de la 6,6°, y spre nord de la 45,68°)
STRADA = [(8590, 23597), (8630, 23602), (8658, 23607), (8684, 23616), (8708, 23621), (8736, 23614), (8766, 23606), (8794, 23597), (8808, 23586), (8811, 23572), (8803, 23552), (8792, 23528),
          (8785, 23500), (8779, 23470), (8771, 23440), (8770, 23405), (8776, 23365), (8777, 23330), (8776, 23290), (8772, 23245), (8764, 23203)]
veche = utmb.bucata_liniei
def noua(nr, inainte=60, dupa=60):
    l = veche(nr, inainte, dupa); rest = [(p, s) for p, s in l if s > 545]; s = rest[0][1]; q = rest[0][0]; cap = []
    for x, y in reversed(STRADA):
        p = [6.6 + x / KX0, 45.68 + y / KY0]; s -= ((p[0] - q[0]) ** 2 * KX0 ** 2 + (p[1] - q[1]) ** 2 * KY0 ** 2) ** .5; q = p; cap.append((p, s))
    return [v for v in cap[::-1] if v[1] > -inainte - 40] + rest
utmb.bucata_liniei = noua
ORIGINE, SATELIT = utmb.mijlocul("04"), utmb.SATELIT
import comun as c
np = c.np
# albia lui Tarchey, pe care relieful de 5 m o umple: 4 m adâncime sub punte, cu maluri de vreo 6 m
AP = [np.array(w[4], float).reshape(-1, 2) for w in utmb.citeste("osm-1")["w"] if "Tarchey" in w[1]]
AP = [np.c_[(6.6 + a[:, 0] / KX0 - c.LON0) * c.KX, -(45.68 + a[:, 1] / KY0 - c.LAT0) * c.KY] for a in AP]
DES = np.vstack([np.c_[np.interp(np.arange(0, c.dist(a)[-1], 1.5), c.dist(a), a[:, 0]), np.interp(np.arange(0, c.dist(a)[-1], 1.5), c.dist(a), a[:, 1])] for a in AP])
arb, vechi = c.cKDTree(DES), c.H
def H(x, z, o=3):
    x, z = np.broadcast_arrays(np.asarray(x, float), np.asarray(z, float)); d = arb.query(np.c_[x.ravel(), z.ravel()], distance_upper_bound=11)[0].reshape(x.shape)
    k = np.clip((9.5 - np.minimum(d, 11)) / 6, 0, 1); return vechi(x, z, o) - 4 * k * k * (3 - 2 * k)
c.H = H
def cota(s, y):
    """pe punte cota merge drept de la un mal la celălalt; tablierele stau puțin peste maluri, ca în film"""
    i = (s > 1798) & (s < 1822); y = y.copy(); y[i] = np.interp(s[i], [1798, 1822], [np.interp(1796, s, y), np.interp(1824, s, y)]); return y + 2.1 * np.exp(-((s - 1590) / 12) ** 2) + .5 * np.exp(-((s - 1811) / 9) ** 2)
sectiune("04", rau=("Le Bon Nant", 1580), cota=cota)
