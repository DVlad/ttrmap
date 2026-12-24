import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { metri, type Punct } from "../src/geo";
import { Graf, LIBER, type Preferinte, type Segment } from "../src/graf";
import { capete, comun, gaseste, leaga, MAXIM } from "../src/ruta";

const pref: Preferinte = { mod: "poteci", faraSosele: false };
const dreapta = async (a: Punct, b: Punct): Promise<Segment> => ({ puncte: [a, b], fel: [LIBER] });
const loc = (lon: number, lat: number) => ({ nume: "", lon, lat });
const fisier = "harti/bucegi-graf.bin";
describe.runIf(existsSync(fisier))("de aici până acolo, în Bucegi", () => {
  const b = readFileSync(fisier), g = new Graf(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
  const busteni = loc(25.5375, 45.4115), omu = loc(25.4563, 45.4458);
  it("dă variante diferite, întâi cea preferată, legate de locurile cerute", async () => {
    const v = await gaseste(g, busteni, omu, { ...pref, mod: "usor" }, 1, dreapta);
    if (typeof v === "string") throw new Error(v);
    expect(v[0]!.mod).toBe("usor"); expect(v.length).toBeGreaterThan(1);
    for (const x of v) {
      const p = x.segment.puncte, a = p[0]!, z = p[p.length - 1]!;
      expect(metri(a.lon, a.lat, busteni.lon, busteni.lat)).toBeLessThan(11); expect(metri(z.lon, z.lat, omu.lon, omu.lat)).toBeLessThan(11);
      expect(x.segment.fel).toHaveLength(p.length - 1); expect(x.r.lungime).toBeGreaterThan(7000); expect(x.r.lungime).toBeLessThan(30000);
      for (const y of v) if (x !== y) expect(comun(x.segment, y.segment)).toBeLessThanOrEqual(0.95);
    }
  });
  it("spune ce lipsește", () => { expect(capete(g, loc(20, 40), omu)).toBe("de"); expect(capete(g, omu, loc(20, 40))).toBe("la"); expect(capete(g, omu, omu)).toBe("aproape"); });
  it("nu se prinde de o bucată ruptă de rest", () => {
    // Din orice loc de lângă o potecă din masiv trebuie să se ajungă la Omu, chiar dacă alături e o alee izolată.
    let rupte = 0;
    for (let i = 0; i < 200; i++) { const a = loc(25.4 + (i % 20) * 0.007, 45.36 + Math.floor(i / 20) * 0.012), c = capete(g, a, omu); if (typeof c === "string") continue; if (!g.ruta(c.de, c.la, pref)) rupte++; expect(c.de.distanta).toBeLessThanOrEqual(MAXIM); }
    expect(rupte).toBe(0);
  });
});
it("bucățile se leagă fără puncte duble", () => {
  const p = (n: number): Punct => ({ lon: n, lat: 0, ele: 0 }), s = leaga({ puncte: [p(0), p(1)], fel: [4] }, null, { puncte: [p(1), p(2), p(3)], fel: [0, 1] }, { puncte: [p(3)], fel: [] });
  expect(s.puncte.map((x) => x.lon)).toEqual([0, 1, 2, 3]); expect(s.fel).toEqual([4, 0, 1]);
  expect(comun(s, s)).toBe(1); expect(comun(s, { puncte: [p(8), p(9)], fel: [0] })).toBe(0);
});
