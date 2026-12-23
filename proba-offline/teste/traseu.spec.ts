import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { cumulat, metri, type Punct } from "../src/geo";
import { Graf, type Preferinte } from "../src/graf";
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

const fisier = "public/pachete/fagaras-graf.bin";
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
