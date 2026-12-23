import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { cumulat, metri, type Punct, umpleAltitudini } from "../src/geo";
import { Graf, Retea, type Preferinte } from "../src/graf";
import { eActiv, treceri, type Eveniment } from "../src/evenimente";
import { Marcaje, numeSemn } from "../src/marcaje";
import { cauta, marcate } from "../src/marcate";
import { raport } from "../src/raport";
import { Urmarire } from "../src/urmarire";

const linie = (n: number, alt: (i: number) => number): Punct[] => Array.from({ length: n }, (_, i) => ({ lon: 24.6 + i * 0.00025, lat: 45.6, ele: alt(i) }));
const seg = (puncte: Punct[]) => ({ puncte, fel: puncte.slice(1).map(() => 0) });

describe("raport", () => {
  it("numără urcarea și coborârea, nu zgomotul", () => {
    const r = raport(seg(linie(201, (i) => 1000 + (i <= 100 ? i * 3 : 600 - i * 3) + (i % 2))), 1);
    expect(r.urcare).toBeGreaterThan(285); expect(r.urcare).toBeLessThan(305);
    expect(r.coborare).toBeGreaterThan(285); expect(r.coborare).toBeLessThan(305);
    expect(raport(seg(linie(200, (i) => 1000 + (i % 2) * 2)), 1).urcare).toBeLessThan(5);
  });
  it("bucățile pe pante și pe feluri dau lungimea întreagă, iar timpul crește mereu", () => {
    const r = raport(seg(linie(150, (i) => 900 + i * 5)), 1), suma = (v: number[]) => v.reduce((a, b) => a + b, 0);
    expect(suma(r.pePanta)).toBeCloseTo(r.lungime, 3); expect(suma(r.peFel)).toBeCloseTo(r.lungime, 3);
    expect(r.timp).toHaveLength(150); expect(r.timp.every((t, i) => !i || t > r.timp[i - 1]!)).toBe(true);
  });
});

describe("urmărire", () => {
  const dus = linie(100, () => 1000), r = raport(seg([...dus, ...dus.slice(0, -1).reverse()]), 1);
  it("pe dus-întors rămâne pe sensul în care mergi", () => {
    const u = new Urmarire(r, 50); let s = u.pozitie(dus[0]!.lon, 45.6, 5);
    for (let i = 1; i < 100; i++) s = u.pozitie(dus[i]!.lon, 45.6, 5);
    expect(s.parcurs).toBeCloseTo(r.lungime / 2, -2);
    for (let i = 98; i >= 50; i--) s = u.pozitie(dus[i]!.lon, 45.6, 5);
    expect(s.parcurs).toBeGreaterThan(r.lungime * 0.7);
  });
  it("cere două poziții în afară și revine după două pe traseu", () => {
    const u = new Urmarire(r, 50); u.pozitie(dus[20]!.lon, 45.6, 5);
    expect(u.pozitie(dus[21]!.lon, 45.602, 5).afara).toBe(false);
    expect(u.pozitie(dus[21]!.lon, 45.602, 5).afara).toBe(true);
    u.pozitie(dus[22]!.lon, 45.6, 5); expect(u.pozitie(dus[22]!.lon, 45.6, 5).afara).toBe(false);
  });
  it("nu alarmează la o poziție foarte imprecisă", () => {
    const u = new Urmarire(r, 50); u.pozitie(dus[20]!.lon, 45.6, 5);
    for (let i = 0; i < 5; i++) expect(u.pozitie(dus[21]!.lon, 45.602, 200).afara).toBe(false);
  });
});

const fisier = "harti/fagaras-graf.bin";
describe.runIf(existsSync(fisier))("rețeaua reală din Făgăraș", () => {
  const b = readFileSync(fisier), g = new Graf(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
  const pref: Preferinte = { mod: "poteci", faraSosele: false };
  const balea = g.prinde(24.6168, 45.604)!, negoiu = g.prinde(24.55857, 45.58505)!;
  it("leagă Bâlea Lac de Negoiu, continuu și în ambele sensuri", () => {
    const t = performance.now(), s = g.ruta(balea, negoiu, pref)!, i = g.ruta(negoiu, balea, pref)!;
    const r = raport(s, 1);
    console.log(`${Math.round((performance.now() - t) / 2)} ms, ${(r.lungime / 1000).toFixed(1)} km, +${Math.round(r.urcare)} −${Math.round(r.coborare)}, ${Math.round(r.minute)} min, max ${Math.round(r.maxim)} m, pe fel ${r.peFel.map(Math.round)}`);
    expect(r.lungime).toBeGreaterThan(5000); expect(r.lungime).toBeLessThan(16000); expect(r.maxim).toBeGreaterThan(2450);
    expect(s.fel).toHaveLength(s.puncte.length - 1);
    for (let k = 1; k < s.puncte.length; k++) expect(metri(s.puncte[k - 1]!.lon, s.puncte[k - 1]!.lat, s.puncte[k]!.lon, s.puncte[k]!.lat)).toBeLessThan(35);
    expect(i.puncte.length).toBeGreaterThan(50);
  });
  it("„cel mai scurt” nu e mai lung decât celelalte", () => {
    const l = (["scurt", "usor", "poteci"] as const).map((mod) => cumulat(g.ruta(balea, negoiu, { mod, faraSosele: false })!.puncte).at(-1)!);
    expect(l[0]!).toBeLessThanOrEqual(l[1]! + 1); expect(l[0]!).toBeLessThanOrEqual(l[2]! + 1);
  });
  it("merge și între două locuri de pe aceeași bucată", () => {
    const s = g.ruta(balea, balea, pref)!; expect(s.puncte.length).toBeGreaterThanOrEqual(1);
  });
  it("departe de orice potecă nu prinde nimic", () => expect(g.prinde(20, 40)).toBeNull());
});

const masive = JSON.parse(readFileSync("date/masive.json", "utf8")) as { id: string; bbox: [number, number, number, number] }[];
const vecine = masive.filter((m) => ["craiului", "bucegi", "leaota"].includes(m.id));
describe.runIf(vecine.every((m) => existsSync(`harti/${m.id}-graf.bin`)))("mai multe masive deodată", () => {
  let citite: string[] = [];
  const retea = (l = vecine) => { citite = []; return new Retea(l.map((m) => ({ bbox: m.bbox, ia: async () => { citite.push(m.id); const b = readFileSync(`harti/${m.id}-graf.bin`); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length) as ArrayBuffer; } }))); };
  const pref: Preferinte = { mod: "poteci", faraSosele: false };
  const babele = { lon: 25.4728, lat: 45.4061 }, omu = { lon: 25.4567, lat: 45.4458 }, curmatura = { lon: 25.2262, lat: 45.5445 }, lung = (s: { puncte: Punct[] }) => cumulat(s.puncte).at(-1)!;
  it("citește doar masivul care are ambele puncte, și o singură dată", async () => {
    const r = retea(), s = (await r.pentru([babele, omu], true)).drum(babele, omu, 150, pref)!;
    expect(lung(s)).toBeGreaterThan(4000); expect(lung(s)).toBeLessThan(12000);
    await r.pentru([omu]);
    expect(new Set(citite).size).toBe(citite.length); expect(citite).toContain("bucegi"); expect(citite).not.toContain("craiului");
  });
  it("leagă două masive vecine, fără salturi", async () => {
    const t = performance.now(), g = await retea().pentru([curmatura, omu], true), t2 = performance.now(), s = g.drum(curmatura, omu, 300, pref)!;
    console.log(`Curmătura-Omu ${(lung(s) / 1000).toFixed(1)} km; rețeaua ${Math.round(t2 - t)} ms, drumul ${Math.round(performance.now() - t2)} ms`);
    expect(lung(s)).toBeGreaterThan(22000); expect(lung(s)).toBeLessThan(50000);
    for (let k = 1; k < s.puncte.length; k++) expect(metri(s.puncte[k - 1]!.lon, s.puncte[k - 1]!.lat, s.puncte[k]!.lon, s.puncte[k]!.lat)).toBeLessThan(35);
    // Prin rețeaua lipită, un drum din interiorul unui masiv rămâne cel dinainte.
    const singur = (await retea(vecine.filter((m) => m.id === "bucegi")).pentru([babele])).drum(babele, omu, 150, pref)!;
    expect(Math.abs(lung(g.drum(babele, omu, 150, pref)!) - lung(singur))).toBeLessThan(100);
  });
  it("un fișier care nu se poate citi se încearcă iar data viitoare", async () => {
    let bun = false;
    const b = readFileSync("harti/bucegi-graf.bin"), r = new Retea([{ bbox: [25.35, 45.3, 25.65, 45.56], ia: async () => { if (!bun) throw new Error("citire"); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length) as ArrayBuffer; } }]);
    await expect(r.pentru([omu])).rejects.toThrow("citire");
    bun = true; expect((await r.pentru([omu])).prinde(omu.lon, omu.lat, 300)).not.toBeNull();
  });
});

describe("altitudini lipsă", () => {
  const p = (...e: number[]) => umpleAltitudini(e.map((ele) => ({ lon: 0, lat: 0, ele }))).map((q) => q.ele);
  it("umple golurile dintre vecini și capetele", () => {
    expect(p(NaN, 100, NaN, NaN, 400, NaN)).toEqual([100, 100, 200, 300, 400, 400]);
    expect(p(NaN, NaN)).toEqual([0, 0]);
  });
});

describe("marcaje", () => {
  const p = linie(100, () => 1000), c = (de: number, pana: number, dLat = 0) => p.slice(de, pana).map((q): [number, number] => [q.lon, q.lat + dLat]);
  const m = new Marcaje([{ trasee: [{ id: 1, nume: "Lung", forma: "banda", culoare: "red" }, { id: 2, nume: "Scurt", forma: "triunghi", culoare: "blue" }, { id: 3, nume: "Traversat", forma: "punct", culoare: "yellow" }],
    linii: [{ t: [0], c: c(0, 60) }, { t: [1], c: c(40, 80, 0.00005) }, { t: [2], c: [[24.605, 45.59], [24.605, 45.61]] }] }]);
  it("spune ce marcaje urmează traseul, fără cele doar traversate", () => {
    const { semne, fara } = m.peTraseu(p);
    expect(semne.map((s) => [s.semn, s.nume])).toEqual([["banda-red", ["Lung"]], ["triunghi-blue", ["Scurt"]]]);
    expect(semne[0]!.lungime / cumulat(p).at(-1)!).toBeCloseTo(60 / 100, 1); expect(fara / cumulat(p).at(-1)!).toBeCloseTo(0.2, 1);
  });
  it("numește semnele în română", () => expect(["banda-red", "triunghi-red", "cruce-blue"].map(numeSemn)).toEqual(["Bandă roșie", "Triunghi roșu", "Cruce albastră"]));
});

describe("trasee marcate", () => {
  const semne = { trasee: [{ id: 1, nume: "Lacul Bâlea - Șaua Capra", forma: "triunghi" as const, culoare: "blue" }, { id: 2, nume: "Bran - Cabana Omu", forma: "banda" as const, culoare: "red" }], linii: [] };
  const q = (n: number) => [2460000, 4560000, 20000, ...Array.from({ length: n }, () => [30, 0, 50]).flat()];
  const l = marcate([{ id: "a", nume: "Făgăraș", semne, linii: [{ id: 1, intreg: true, q: q(50) }, { id: 2, intreg: true, q: q(20) }] }, { id: "b", nume: "Bucegi", semne, linii: [{ id: 2, intreg: false, q: q(90) }] }], 1);
  const g = (t: string, masiv = "", o: "aproape" | "scurte" | "lungi" = "scurte") => cauta(l, t, masiv, o, { lon: 24.6, lat: 45.6 }).map((t) => t.id);
  it("desface liniile și ține o singură dată traseul din două masive", () => {
    expect(l).toHaveLength(2); expect(l.find((t) => t.id === 2)!.masiv).toBe("Bucegi");
    expect(l[0]!.puncte.at(-1)).toEqual({ lon: 24.615, lat: 45.6, ele: 2250 });
  });
  it("caută fără diacritice, în orice ordine, și după marcaj", () => {
    expect(g("capra balea")).toEqual([1]); expect(g("banda rosie")).toEqual([2]); expect(g("BRAN omu")).toEqual([2]);
    expect(g("nimic")).toEqual([]); expect(g("", "a")).toEqual([1]); expect(g("", "", "lungi")).toEqual([2, 1]);
  });
});

describe("evenimente", () => {
  const ev = (o: Partial<Eveniment>): Eveniment => ({ id: "e", tip: "urs", lon: 24.61, lat: 45.6002, nota: "", creat: 0, confirmat: Date.now(), da: 0, nu: 0, gata: false, trimis: false, ...o });
  it("apare de două ori pe dus-întors și deloc dacă e departe", () => {
    const dus = linie(100, () => 1000), p = [...dus, ...dus.slice(0, -1).reverse()], d = cumulat(p);
    const t = treceri(p, d, [ev({}), ev({ id: "x", lat: 45.61 })]);
    expect(t.map((x) => x.cheie)).toEqual(["e#0", "e#1"]);
    expect(t[0]!.la + t[1]!.la).toBeCloseTo(d.at(-1)!, 0);
  });
  it("expiră după tip, iar „nu mai e” îl scoate imediat", () => {
    const zi = 86400000, t = Date.now();
    expect(eActiv(ev({ confirmat: t - zi }))).toBe(true); expect(eActiv(ev({ confirmat: t - 3 * zi }))).toBe(false);
    expect(eActiv(ev({ tip: "inchis", confirmat: t - 900 * zi }))).toBe(true); expect(eActiv(ev({ gata: true }))).toBe(false);
  });
});
