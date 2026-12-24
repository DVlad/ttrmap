"""Etichetele OSM despre cât de greu e un way: lanțuri, scări, gradul potecii, închideri. În date/lucru/dificil-<zi>.json.

  python date/dificil.py --planeta 261207

Protomaps și Overture nu le duc mai departe, deci se citește toată partea cu way-uri a planetei OSM (circa 60 GB), din mers,
fără să rămână pe disc. Un bloc se desface întreg doar dacă tabela lui de cuvinte are vreuna din cheile căutate.
"""
import argparse, json, multiprocessing, time, zlib

import osmium
import requests

from marcaje import LUCRU, PLANETA, antet

CHEI = ("sac_scale", "via_ferrata_scale", "assisted_trail", "safety_rope", "ladder", "rungs", "trail_visibility", "hazard", "seasonal", "winter_service",
        "access:conditional", "foot:conditional", "opening_hours")
FEL = {"path", "footway", "steps", "track", "via_ferrata", "pedestrian", "bridleway", "service", "unclassified", "cycleway"}
SEMNE = [c.encode() for c in CHEI if c not in ("opening_hours", "ladder", "hazard", "seasonal")] + [b"via_ferrata"]
PAS = 32 << 20
CAT = 8 << 20  # mai mult decât cel mai mare bloc
sesiune = None


def ia(url, de, pana):
    global sesiune
    sesiune = sesiune or requests.Session()
    for incercare in range(6):
        try:
            r = sesiune.get(url, headers={"Range": f"bytes={de}-{pana - 1}"}, timeout=60)
            r.raise_for_status()
            if len(r.content) == pana - de:
                return r.content
        except requests.RequestException:
            pass
        time.sleep(1 + incercare)
    raise RuntimeError(f"nu vine bucata {de}")


def date_zlib(b):
    """Conținutul comprimat dintr-un Blob: raw_size = 2, zlib_data = 3."""
    k = 0
    while k < len(b):
        camp = b[k]; k += 1; v = s = 0
        while True:
            c = b[k]; k += 1; v |= (c & 127) << s; s += 7
            if c < 128:
                break
        if camp & 7 == 2:
            if camp >> 3 == 3:
                return b[k:k + v]
            k += v
    raise ValueError("bloc fără zlib")


def felia(x):
    url, cap, de, marime = x
    b = ia(url, de, min(de + PAS + CAT, marime))
    k, o, fel = b.find(b"\x0a\x07OSMData\x18") - 4, {}, None
    while 0 <= k < min(PAS, len(b) - 4):
        i, d = antet(b, k)
        assert i + d <= len(b)
        inceput = zlib.decompressobj().decompress(date_zlib(b[i:i + d]), 400_000)
        if fel != "w":
            fel = next(iter(osmium.FileProcessor(osmium.io.FileBuffer(cap + b[k:i + d], "pbf")))).type_str()
        if fel == "r":
            break
        if fel == "w" and any(s in inceput for s in SEMNE):
            for w in osmium.FileProcessor(osmium.io.FileBuffer(cap + b[k:i + d], "pbf"), osmium.osm.WAY).with_filter(osmium.filter.KeyFilter(*CHEI)):
                if w.tags.get("highway") in FEL:
                    o[w.id] = {t.k: t.v for t in w.tags if t.k in CHEI or t.k in ("highway", "name", "description", "access", "foot")}
        k = i + d
    return o


if __name__ == "__main__":
    p = argparse.ArgumentParser(); p.add_argument("--planeta", required=True); p.add_argument("--proba", type=int); a = p.parse_args()
    url = PLANETA.format(a.planeta[:2], a.planeta)
    marime = int(requests.head(url, timeout=30).headers["content-length"])
    cap = ia(url, 0, 65536); i, d = antet(cap, 0); cap = cap[:i + d]

    def primul(de):
        b = ia(url, de, min(de + 2 * CAT, marime)); k = b.find(b"\x0a\x07OSMData\x18") - 4; i, d = antet(b, k); assert i + d <= len(b), d
        return next(iter(osmium.FileProcessor(osmium.io.FileBuffer(cap + b[k:i + d], "pbf")))).type_str()
    jos, sus = 0, marime - 1
    while sus - jos > PAS:
        m = (jos + sus) // 2; jos, sus = (jos, m) if primul(m) != "n" else (m, sus)
    prima, jos, sus = jos, jos, marime - 1
    while sus - jos > PAS:
        m = (jos + sus) // 2; jos, sus = (jos, m) if primul(m) == "r" else (m, sus)
    felii = list(range(prima, sus, PAS)); print(f"way-uri: {(sus - prima) / 1e9:.1f} GB, {len(felii)} felii", flush=True)
    if a.proba:
        felii = felii[len(felii) // 2:][:a.proba]
    t, o = time.time(), {}
    with multiprocessing.Pool(16) as pool:
        for n, r in enumerate(pool.imap_unordered(felia, [(url, cap, f, marime) for f in felii]), 1):
            o.update(r)
            if n % 50 == 0 or n == len(felii):
                print(n, len(o), f"{n * PAS / 1e6 / (time.time() - t):.0f} MB/s", flush=True)
    if not a.proba:
        (LUCRU / f"dificil-{a.planeta}.json").write_text(json.dumps(o, ensure_ascii=False))
