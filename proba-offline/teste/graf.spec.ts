import { describe, expect, it } from "vitest";
import { Graf } from "../src/graf";

/** O rețea ca din date/graf.py: o singură potecă, prin punctele date, sau nimic. */
function fisier(p: { lon: number; lat: number; ele: number }[], pas?: number): ArrayBuffer {
  const m = p.length ? 1 : 0, n = p.length, b = new ArrayBuffer(128 + m * 8 + (m + 1) * 4 + n * 10 + m);
  new Uint8Array(b, 0, 128).fill(32).set(new TextEncoder().encode("TTRG" + JSON.stringify({ noduri: m * 2, muchii: m, puncte: n, ...(pas ? { pas } : {}) })));
  let o = 128;
  if (m) { new Uint32Array(b, o, 1)[0] = 0; new Uint32Array(b, o + 4, 1)[0] = 1; o += 8; }
  new Uint32Array(b, o, m + 1).set(m ? [0, n] : [0]); o += (m + 1) * 4;
  new Int32Array(b, o, n).set(p.map((q) => Math.round(q.lon * 1e6))); o += n * 4;
  new Int32Array(b, o, n).set(p.map((q) => Math.round(q.lat * 1e6))); o += n * 4;
  new Int16Array(b, o, n).set(p.map((q) => Math.round((q.ele * 10) / (pas ?? 1))));
  return b;
}
const sus = [{ lon: 7.65, lat: 45.97, ele: 4400 }, { lon: 7.6502, lat: 45.97, ele: 4410 }], jos = [{ lon: 24.6, lat: 45.6, ele: 2500 }, { lon: 24.6002, lat: 45.6, ele: 2510 }];

describe("fișierele rețelei", () => {
  it("altitudinea de peste 3.276 m rămâne întreagă, și lângă o rețea fără pas", () => {
    for (const g of [new Graf(fisier(sus, 3)), new Graf(fisier(jos), fisier(sus, 3)), new Graf(fisier(sus, 3), fisier(jos))])
      expect(g.prinde(7.65, 45.97)!.punct.ele).toBeCloseTo(4400, 0);
    expect(new Graf(fisier(sus, 3), fisier(jos)).prinde(24.6, 45.6)!.punct.ele).toBeCloseTo(2500, 0);
  });
  it("o hartă fără niciun drum nu strică nimic", () => {
    expect(new Graf(fisier([])).prinde(24.6, 45.6)).toBeNull();
    expect(new Graf(fisier([]), fisier(jos)).prinde(24.6, 45.6)!.punct.ele).toBeCloseTo(2500, 0);
  });
});
