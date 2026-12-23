"""Leagă bucățile unui traseu marcat într-o singură linie, de la un capăt la altul, în sensul relației OSM."""
import heapq, math

from shapely.geometry import LineString
from shapely.ops import linemerge, unary_union

LIPIRE = 8.0   # metri: capete atât de apropiate sunt același loc
PUNTE = 60.0   # metri: un gol mai mic se trece drept; peste atât, traseul e rupt


def _drum(vecini, de):
    dist, venit, coada = {de: 0.0}, {de: None}, [(0.0, de)]
    while coada:
        d, n = heapq.heappop(coada)
        if d > dist[n]:
            continue
        for v, l, k in vecini[n]:
            if d + l < dist.get(v, math.inf):
                dist[v] = d + l; venit[v] = (n, k); heapq.heappush(coada, (d + l, v))
    return dist, venit


def leaga(bucati: list[LineString]) -> tuple[LineString, float] | None:
    """Linia cea mai lungă dintre două capete și ce parte din traseu acoperă. Bucățile sunt în metri, în ordinea relației."""
    bucati = [b for b in bucati if b.length > 0.5]
    if not bucati:
        return None
    prima = bucati[0]
    u = unary_union(bucati)
    m = linemerge(u) if u.geom_type != "LineString" else u
    linii = list(getattr(m, "geoms", [m]))
    total = sum(l.length for l in linii)

    noduri: list[tuple[float, float]] = []
    def nod(p):
        for i, q in enumerate(noduri):
            if math.dist(p, q) <= LIPIRE:
                return i
        noduri.append(p[:2]); return len(noduri) - 1
    muchii = [(nod(l.coords[0]), nod(l.coords[-1]), l) for l in linii]
    vecini = [[] for _ in noduri]
    for k, (a, b, l) in enumerate(muchii):
        vecini[a].append((b, l.length, (k, False))); vecini[b].append((a, l.length, (k, True)))

    # Punți peste goluri mici, doar între bucăți care nu sunt deja legate.
    grup = list(range(len(noduri)))
    def rad(i):
        while grup[i] != i:
            i = grup[i]
        return i
    for a, b, _ in muchii:
        grup[rad(a)] = rad(b)
    goluri = sorted((math.dist(noduri[i], noduri[j]), i, j) for i in range(len(noduri)) for j in range(i) if math.dist(noduri[i], noduri[j]) <= PUNTE)
    for d, i, j in goluri:
        if rad(i) != rad(j):
            grup[rad(i)] = rad(j)
            vecini[i].append((j, d, None)); vecini[j].append((i, d, None))

    lung = {}
    for a, _, l in muchii:
        lung[rad(a)] = lung.get(rad(a), 0) + l.length
    mare = max(lung, key=lung.get)
    ale = [i for i in range(len(noduri)) if rad(i) == mare]
    capete = [i for i in ale if len(vecini[i]) == 1]
    if not capete:
        # Circuit: fără capete, deci dăm ocolul, dacă e unul singur.
        inele = [l for a, b, l in muchii if a == b and rad(a) == mare]
        if inele:
            l = max(inele, key=lambda x: x.length)
            return _orienteaza(l, prima), l.length / total
    bun = (-1.0, None, None, None)
    for a in (capete if len(capete) > 1 else ale):
        dist, venit = _drum(vecini, a)
        b = max((i for i in (capete if len(capete) > 1 else ale)), key=lambda i: dist.get(i, -1))
        if dist[b] > bun[0]:
            bun = (dist[b], a, b, venit)
    _, a, b, venit = bun
    puncte = []
    while venit[b] is not None:
        n, k = venit[b]
        if k is None:
            c = [noduri[b], noduri[n]]
        else:
            c = list(muchii[k[0]][2].coords)
            if not k[1]:
                c.reverse()
        puncte += c; b = n
    puncte = [p for i, p in enumerate(puncte) if not i or p != puncte[i - 1]]
    if len(puncte) < 2:
        return None
    l = LineString(puncte)
    return _orienteaza(l, prima), min(1.0, l.length / total)


def _orienteaza(l: LineString, prima: LineString) -> LineString:
    from shapely.geometry import Point
    if l.is_ring:
        return l
    return l.reverse() if prima.distance(Point(l.coords[-1])) < prima.distance(Point(l.coords[0])) else l


if __name__ == "__main__":
    L = LineString
    r, c = leaga([L([(0, 0), (100, 0)]), L([(200, 5), (103, 0)]), L([(230, 5), (400, 5)])])
    assert c > .98 and r.coords[0] == (0, 0) and r.coords[-1] == (400, 5) and 398 < r.length < 402, (r, c)
    r, c = leaga([L([(400, 0), (300, 0)]), L([(0, 0), (300, 0)])])
    assert r.coords[0] == (400, 0) and r.coords[-1] == (0, 0), r            # sensul relației, nu al way-urilor
    r, c = leaga([L([(0, 0), (500, 0)]), L([(200, 0), (200, 100)]), L([(900, 0), (1000, 0)])])
    assert r.length == 500 and .7 < c < .72, (r, c)                          # ramura și bucata ruptă nu intră
    r, c = leaga([L([(0, 0), (100, 0), (100, 100)]), L([(100, 100), (0, 100), (0, 0)])])
    assert r.is_ring and c == 1, (r, c)
    print("linie.py: ok")
