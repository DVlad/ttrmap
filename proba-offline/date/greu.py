"""Potecile grele din masive, în public/dificil.json: gradul SAC, lanțuri, scări, via ferrata.

  python date/greu.py --planeta 261207 --overture 2026-12-16.0

Etichetele vin din dificil.py, geometria din Overture, după id-ul way-ului. Ambele sunt OpenStreetMap, sub ODbL.
"""
import argparse, collections, json

from shapely.geometry import box

from inchideri import AICI, impacheteaza
from marcaje import LUCRU, drumuri, geometrii

GRAD = {"hiking": 1, "mountain_hiking": 2, "demanding_mountain_hiking": 3, "alpine_hiking": 4, "demanding_alpine_hiking": 5, "difficult_alpine_hiking": 6}
LANT, SCARA, FERATA = 1, 2, 4
DA = {"yes", "partial", "partially", "chain", "chains", "rope", "cable", "steel_cable"}


def citeste(t: dict) -> dict:
    """Etichetele unui way, pe scurt. {} dacă nu spun nimic despre cât e de greu."""
    o, a = {}, 0
    g = max((GRAD.get(x.strip(), 0) for x in t.get("sac_scale", "").split(";")), default=0)
    ferata = t.get("via_ferrata_scale", "")
    if t["highway"] == "via_ferrata" or ferata not in ("", "0", "no"):
        a |= FERATA
        if ferata:
            o["f"] = ferata[:6]
    if t.get("safety_rope", "no") in DA or t.get("assisted_trail", "no") in DA:
        a |= LANT
    if t.get("ladder", "no") in DA or t.get("rungs", "no") in DA:
        a |= SCARA
    if g: o["g"] = g
    if a: o["a"] = a
    return o


if __name__ == "__main__":
    p = argparse.ArgumentParser(); p.add_argument("--planeta", required=True); p.add_argument("--overture", required=True); a = p.parse_args()
    masive = json.loads((AICI / "masive.json").read_text())
    ale = {int(w): t for w, t in json.loads((LUCRU / f"dificil-{a.planeta}.json").read_text()).items()}
    way, linii = drumuri(a.overture, masive, set(ale), "grele")
    vazute, o, nr, chei = set(), [], collections.Counter(), collections.Counter()
    for m in masive:
        for w, l in geometrii(way, linii, [m])[m["id"]].items():
            if w in vazute or w not in ale:
                continue
            vazute.add(w)
            chei.update({k: 1 for k in ale[w]})
            d = citeste(ale[w])
            if not d:
                continue
            for g in l:
                km = g.length * 95
                nr[f"grad {d.get('g', 0)}"] += km; nr["lanț"] += km * bool(d.get("a", 0) & LANT); nr["scară"] += km * bool(d.get("a", 0) & SCARA); nr["ferrata"] += km * bool(d.get("a", 0) & FERATA)
                o.append({**d, "q": impacheteaza(g)})
    f = AICI.parent / "public" / "dificil.json"
    f.write_text(json.dumps({"v": a.planeta, "linii": o}, ensure_ascii=False, separators=(",", ":")))
    print(len(o), "linii,", f.stat().st_size // 1000, "KB; km:", {k: round(v) for k, v in nr.most_common()}); print(chei.most_common())
