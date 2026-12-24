import { describe, expect, it } from "vitest";
import { randuri } from "../src/afis";
import { amprenta, creasta, mostre, toateIesirile } from "../src/an";
import type { Intrare } from "../src/cont";
import type { Traseu } from "../src/trasee";
import { colectia, masivulLui, varfuriPe, type Varf } from "../src/varfuri";

/** Drum drept spre est, cu altitudinile date, câte 1 km între ele. */
const drum = (...ele: number[]) => ele.map((e, i) => ({ lon: 25 + i * 0.0128, lat: 45.4, ele: e }));
const varf = (nume: string, lon: number, lat = 45.4, alt = 2000): Varf => ({ nume, lon, lat, alt });
const tura = (x: Partial<Traseu>) => ({ id: "t", nume: "Tură", fel: "tura", creat: 5, lungime: 9000, urcare: 700, ...x }) as Traseu;
const fost = (x: Partial<Intrare>) => ({ id: "i", nume: "Omu", start: 3, sport: "drumetie", lungime: 12000, urcare: 1000, organizator: false, stare: "fost", ...x }) as Intrare;

describe("vârfurile", () => {
  it("intră doar cele pe care treci", () => expect(varfuriPe(drum(1000, 1500, 2000), [varf("Pe drum", 25.0128), varf("La 60 m", 25.0128, 45.40054), varf("La 110 m", 25.0128, 45.401), varf("Departe", 26)]).map((v) => v.nume)).toEqual(["Pe drum", "La 60 m"]));
  it("un drum dintr-un singur punct nu atinge nimic", () => expect(varfuriPe(drum(1000), [varf("Aici", 25)])).toEqual([]));
  const mare = { nume: "Mare", bbox: [24, 45, 26, 46] as const }, mic = { nume: "Mic", bbox: [24.9, 45.3, 25.1, 45.5] as const };
  it("ține de masivul cel mai mic în care intră", () => { expect(masivulLui(varf("x", 25), [mare, mic])?.nume).toBe("Mic"); expect(masivulLui(varf("x", 24.1), [mare, mic])?.nume).toBe("Mare"); expect(masivulLui(varf("x", 30), [mare, mic])).toBeNull(); });
  it("același vârf se numără o dată, cu prima zi", () => {
    const a = varf("A", 25), b = varf("B", 25.01, 45.4, 2500), g = colectia([{ ...a, cand: 9 }, { ...a, cand: 2 }, { ...b, cand: 5 }], [a, b, varf("C", 25.02), varf("D", 24.1)], [mare, mic]);
    expect(g).toEqual([{ nume: "Mic", din: 3, varfuri: [{ ...b, cand: 5 }, { ...a, cand: 2 }] }]);
  });
});
describe("anul pe munte", () => {
  it("altitudinile se iau la distanțe egale, cu ambele capete", () => expect(mostre(drum(1000, 1200, 1400), 5)).toEqual([1000, 1100, 1200, 1300, 1400]));
  it("tura făcută într-o ieșire de grup nu se numără de două ori", () => {
    const l = toateIesirile([fost({}), fost({ id: "n", stare: "nu" as Intrare["stare"] })], [tura({ iesire: "i" }), tura({ id: "u", creat: 8 })], [amprenta("t", drum(1000, 1500), [])]);
    expect(l.map((x) => [x.id, x.lungime, x.traseu])).toEqual([["u", 9000, "u"], ["i", 9000, undefined]]);
    expect(l[1]!.p[0]).toBe(1000);
  });
  it("simulările și traseele desenate nu sunt ture", () => expect(toateIesirile([], [tura({ proba: true }), tura({ nume: "Simulare 3 mai" }), tura({ fel: "propriu" as Traseu["fel"] })], [])).toEqual([]));
  it("creasta rămâne în cadru și e plată fără ieșiri", () => {
    expect(creasta([], 390, 110).d).toBe("M0.0 110.0L390.0 110.0");
    const c = creasta(toateIesirile([fost({})], [tura({})], [amprenta("t", drum(900, 2400, 900), [])]), 390, 110), y = c.d.slice(1).split("L").map((x) => Number(x.split(" ")[1]));
    expect(Math.min(...y)).toBeGreaterThanOrEqual(0); expect(Math.max(...y)).toBe(110); expect(c.mijloc.map((x) => x.start)).toEqual([3, 5]);
  });
});
describe("titlul de pe afiș", () => {
  const lat = (t: string) => t.length;
  it("se rupe la spații și se taie la ultimul rând", () => { expect(randuri("Bușteni Cabana Omu", 14, 3, lat)).toEqual(["Bușteni Cabana", "Omu"]); expect(randuri("unu doi trei patru cinci", 8, 2, lat)).toEqual(["unu doi", "trei pa…"]); expect(randuri("Supercalifragilistic", 8, 3, lat)).toEqual(["Superca…"]); });
});
