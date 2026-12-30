import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { cumulat, type Punct } from "../src/geo";
import { Marcaje } from "../src/marcaje";
import { Graf, type Segment } from "../src/graf";
import { desfa, Greu, inchisAcum, type Inchidere, type Inchideri } from "../src/greu";

const inchidere = (x: Partial<Inchidere>): Inchidere => ({ nume: "N", text: "", sursa: "", adresa: "https://x", verificat: "2026-12-24", q: [], ...x });
const linie = (c: [number, number][]) => { let x = 0, y = 0; return c.flatMap(([lon, lat]) => { const u = Math.round(lon * 1e5), v = Math.round(lat * 1e5), r = [u - x, v - y]; x = u; y = v; return r; }); };
const p = (lon: number, lat: number): Punct => ({ lon, lat, ele: 0 });

describe("ce e închis azi", () => {
  it("iarna ține în lunile ei, în orice an", () => {
    const i = inchidere({ luni: [11, 12, 1, 2, 3, 4, 5, 6] });
    expect(inchisAcum(i, new Date(2026, 11, 24))).toBe(true); expect(inchisAcum(i, new Date(2028, 0, 3))).toBe(true); expect(inchisAcum(i, new Date(2027, 7, 1))).toBe(false);
  });
  it("o închidere cu dată începe atunci", () => { const i = inchidere({ de: "2026-12-16" }); expect(inchisAcum(i, new Date(2026, 11, 10))).toBe(false); expect(inchisAcum(i, new Date(2027, 1, 1))).toBe(true); });
});
describe("pericolele de pe traseu", () => {
  const traseu = Array.from({ length: 41 }, (_, i) => p(25 + i * 0.0003, 45));
  const g = new Greu({ v: "", linii: [{ g: 5, a: 1, q: linie([[25.003, 45], [25.006, 45]]) }, { g: 6, a: 2, q: linie([[25.009, 44.995], [25.009, 45.005]]) }] },
    { v: "1", linii: [inchidere({ luni: [12], q: linie([[25.006, 45.00005], [25.02, 45.00005]]) }), inchidere({ nume: "P", q: linie([[25.001, 44.99], [25.001, 45.01]]) })] }, () => new Date(2026, 11, 24));
  const r = g.peTraseu(traseu, cumulat(traseu));
  it("le găsește pe cele care merg pe traseu, nu și pe cele care îl taie", () => {
    expect(r.lanturi).toHaveLength(1); expect(r.lanturi[0]!.pana - r.lanturi[0]!.de).toBeGreaterThan(200); expect(r.scari).toHaveLength(0);
    expect(r.celMaiGreu!.grad).toBe(5); expect(r.inchise.map((x) => [x.ce.nume, x.acum])).toEqual([["N", true]]);
    expect(r.peGrad.reduce((a, b) => a + b)).toBeCloseTo(cumulat(traseu).at(-1)!, 3);
  });
});
const ale = JSON.parse(readFileSync("public/inchideri.json", "utf8")) as Inchideri;
it("lista de închideri e întreagă", () => {
  expect(ale.linii.length).toBeGreaterThan(18);
  for (const l of ale.linii) { expect(l.adresa).toMatch(/^https:\/\//); expect(l.luni || l.de).toBeTruthy(); expect(cumulat(desfa(l.q)).at(-1)!).toBeGreaterThan(80); }
});
it("o atenție se spune iarna, dar nu e o închidere", () => {
  const t = Array.from({ length: 41 }, (_, i) => p(25 + i * 0.0003, 45)), a = [inchidere({ nume: "A", luni: [12], q: linie([[25.003, 45], [25.009, 45]]) })];
  const cu = (luna: number) => new Greu({ v: "", linii: [] }, { v: "1", linii: [], atentii: a }, () => new Date(2026, luna - 1, 24)), r = cu(12).peTraseu(t, cumulat(t));
  expect(r.atentii.map((x) => x.ce.nume)).toEqual(["A"]); expect(r.inchise).toEqual([]); expect(cu(12).deOcolit().inchise).toEqual([]); expect(cu(12).inchise()).toEqual([]);
  expect(cu(8).peTraseu(t, cumulat(t)).atentii).toEqual([]);
  expect(ale.atentii!.length).toBeGreaterThan(1);
});
describe.runIf(existsSync("harti/bucegi-graf.bin"))("drumul ocolește ce e închis", () => {
  const b = readFileSync("harti/bucegi-graf.bin"), g = new Graf(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)), greu = (luna: number) => new Greu({ v: "", linii: [] }, ale, () => new Date(2026, luna - 1, 24));
  const busteni = g.prinde(25.5375, 45.4115, 300)!, omu = g.prinde(25.4563, 45.4458)!, caraiman = g.prinde(25.4865, 45.4086)!;
  const inchis = (s: Segment, l: number) => greu(l).peTraseu(s.puncte, cumulat(s.puncte)).inchise.map((x) => x.ce.nume);
  const semne = new Marcaje([JSON.parse(readFileSync("harti/bucegi-marcaje.json", "utf8"))]);
  const marcata = (lon: number, lat: number) => semne.la(lon, lat).length > 0, fara = (s: Segment) => Math.round(semne.peTraseu(s.puncte).fara);
  it("iarna urcă la Omu pe unde e deschis, vara pe unde e mai bine", () => {
    g.noteaza({ ...greu(8).deOcolit(), marcata }); const vara = g.ruta(busteni, omu, { mod: "poteci", faraSosele: false })!;
    const t = performance.now(); g.noteaza({ ...greu(12).deOcolit(), marcata, iarna: true }); console.log(`notarea: ${Math.round(performance.now() - t)} ms`);
    const iarna = g.ruta(busteni, omu, { mod: "poteci", faraSosele: false })!;
    console.log("vara", inchis(vara, 12), Math.round(cumulat(vara.puncte).at(-1)!), "iarna", inchis(iarna, 12), Math.round(cumulat(iarna.puncte).at(-1)!), "fără marcaj", fara(vara), fara(iarna), semne.peTraseu(iarna.puncte).semne.map((x) => `${x.semn} ${Math.round(x.lungime)} ${x.nume[0]}`));
    expect(inchis(vara, 12).length).toBeGreaterThan(0); expect(inchis(iarna, 12)).toEqual([]);
  });
  it("cu închiderile ignorate, iarna iese drumul de vară", () => {
    const pe = (luna: number, siInchise: boolean) => { g.noteaza({ ...greu(luna).deOcolit(), marcata, iarna: luna === 12 }); return g.ruta(busteni, omu, { mod: "poteci", faraSosele: false, siInchise })!; };
    const vara = pe(8, false), informativ = pe(12, true);
    expect(informativ.puncte).toEqual(vara.puncte); expect(inchis(informativ, 12).length).toBeGreaterThan(0);
    // Bifa scoasă ocolește din nou, pe aceeași rețea.
    expect(inchis(g.ruta(busteni, omu, { mod: "poteci", faraSosele: false })!, 12)).toEqual([]);
  });
  it("de la Babele la Omu merge pe creastă și spune că sursele diferă", () => {
    g.noteaza({ ...greu(12).deOcolit(), marcata, iarna: true });
    const s = g.ruta(g.prinde(25.4749, 45.405, 300)!, omu, { mod: "poteci", faraSosele: false })!, d = cumulat(s.puncte);
    expect(d.at(-1)!).toBeLessThan(6500); expect(greu(12).peTraseu(s.puncte, d).atentii.map((x) => x.ce.nume)).toEqual(["Babele – Omu poate fi închisă iarna"]);
  });
  it("nu ocolește o potecă închisă pe una extremă", () => {
    const cu = new Greu(JSON.parse(readFileSync("public/dificil.json", "utf8")), ale, () => new Date(2026, 11, 24));
    g.noteaza({ ...cu.deOcolit(), marcata, iarna: true });
    for (const mod of ["poteci", "usor", "scurt"] as const) {
      const s = g.ruta(g.prinde(25.496, 45.4075, 300)!, busteni, { mod, faraSosele: false })!, r = cu.peTraseu(s.puncte, cumulat(s.puncte));
      expect(r.peGrad[6]!).toBeLessThan(50); expect(r.inchise.map((x) => x.ce.nume)).toContain("Jepii Mici");
    }
  });
  it("de la Bușteni la Cabana Caraiman spune ce e închis, dacă nu e altă cale", () => { const s = g.ruta(busteni, caraiman, { mod: "scurt", faraSosele: false })!; console.log(inchis(s, 12), Math.round(cumulat(s.puncte).at(-1)!), "fără marcaj", fara(s)); });
});
