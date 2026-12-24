import { describe, expect, it } from "vitest";
import { cumulat, type Punct } from "../src/geo";
import { dinLink, eIesire, facePlan, intoarcere, numarati, plina, puncteDin, schimbarea, suprapus, type Iesire, type RaspunsVenit } from "../src/iesire";
import { desface, sigileaza } from "../src/loc";
import { raport } from "../src/raport";

const drum = (n: number, f = (i: number): [number, number] => [25.5 + i * 0.0003, 45.4 + Math.sin(i / 7) * 0.002]): Punct[] => Array.from({ length: n }, (_, i) => { const [lon, lat] = f(i); return { lon, lat, ele: 900 + i }; });
const segment = (p: Punct[]) => ({ puncte: p, fel: p.slice(1).map(() => 0) });
const plan = (nume = "Omu", n = 200) => facePlan(nume, raport(segment(drum(n)), 1), []);
const iesire = (peste: Partial<Iesire> = {}): Iesire => ({ v: 1, nume: "Tura", sport: "drumetie", om: "Ana", start: 1.8e12, loc: { lon: 25.5, lat: 45.4 }, unde: "", aduci: "", conduce: "", inchide: "", locuri: 0, planuri: [plan(), plan("Rezerva")], ales: 0, anulata: false, ...peste });

describe("planurile", () => {
  it("țin forma, altitudinea și lungimea drumului", () => {
    const p = drum(2500, (i) => [25 + i * 0.0002, 45 + Math.sin(i / 40) * 0.004]), r = raport(segment(p), 1), x = facePlan("Lung", r, []), l = puncteDin(x);
    expect(l.length).toBeLessThanOrEqual(600);
    expect(suprapus(p, l)).toBeGreaterThan(0.99);
    expect(Math.abs(cumulat(l).at(-1)! / r.lungime - 1)).toBeLessThan(0.02);
    expect(l.at(-1)!.ele).toBe(Math.round(r.alt.at(-1)!));
  });
  it("trei planuri lungi, sigilate, încap în ce primește serverul", async () => {
    const p = () => facePlan("ă".repeat(80), raport(segment(drum(2000, (i) => [25 + i * 0.0012, 45 + Math.sin(i) * 0.0003 + Math.sin(i / 9) * 0.01])), 1), Array(4).fill("ș".repeat(120)) as string[], "ț".repeat(200));
    const d = iesire({ planuri: [p(), p(), p()], unde: "ă".repeat(200), aduci: "ă".repeat(500) });
    expect((await sigileaza("a".repeat(22), "iesire", d)).length).toBeLessThan(48 * 1024);
  });
  it("întoarcerea din drum se termină de unde a pornit", () => {
    const p = drum(100), d = cumulat(p), s = intoarcere(segment(p), d, 0.5);
    expect(s.puncte.at(-1)).toEqual(p[0]);
    expect(s.fel.length).toBe(s.puncte.length - 1);
    expect(cumulat(s.puncte).at(-1)! / d.at(-1)!).toBeCloseTo(1, 1);
  });
  it("două drumuri pe aceleași poteci se recunosc și cu alte puncte", () => {
    const p = drum(300);
    expect(suprapus(p, p.filter((_, i) => i % 3 === 0 || i === 299))).toBeGreaterThan(0.95);
    expect(suprapus(p, p.map((q) => ({ ...q, lat: q.lat + 0.01 })))).toBeLessThan(0.1);
  });
});

describe("ce vine din link", () => {
  it("se verifică înainte de a fi arătat", () => {
    expect(eIesire(iesire())).toBe(true);
    for (const rau of [{ v: 2 }, { sport: "toString" }, { ales: 2 }, { ales: 0.5 }, { planuri: [] }, { start: "azi" }, { nume: 7 }, { loc: null }, { planuri: [{ ...plan(), p: [1, 2, 3] }] }, { planuri: [{ ...plan(), alt: [] }] }]) expect(eIesire({ ...iesire(), ...rau })).toBe(false);
    expect(eIesire(null)).toBe(false);
  });
  it("răspunsul unuia nu poate trece drept al altuia", async () => {
    const s = await sigileaza("b".repeat(22), "raspuns:1", { nume: "Ana", ce: "vin" });
    await expect(desface("b".repeat(22), "raspuns:2", s)).rejects.toThrow();
  });
  it("linkul se citește din mesaj, din pagină și din aplicație", () => {
    const s = "Ab_-".repeat(5) + "xy", om = "0123456789abcdef".repeat(2), cod = "Z".repeat(44);
    expect(dinLink(`Tura\nVino: https://harta.ttr.quest/iesire.html#${s} `)).toEqual({ secret: s });
    expect(dinLink(`ttrharta://iesire/${s}/${om}/${cod}`)).toEqual({ secret: s, om, scriere: cod });
    expect(dinLink(`#iesire/${s}`)).toEqual({ secret: s });
    for (const x of ["", `https://harta.ttr.quest/iesire.html#${s.slice(1)}`, `https://harta.ttr.quest/iesire.html#${s}z`, `https://harta.ttr.quest/loc.html#${s}`]) expect(dinLink(x)).toBeNull();
  });
});

it("numără răspunsurile și locurile", () => {
  const l = [["a", "vin"], ["b", "vin"], ["c", "poate"], ["d", "nu"]].map(([om, ce]) => ({ om, ce, nume: om, nr: 1 }) as RaspunsVenit);
  expect(numarati(l)).toBe("2 vin, 1 poate, 1 nu vine");
  expect(numarati([])).toBe("0 vin");
  expect([plina(iesire({ locuri: 2 }), l, "x"), plina(iesire({ locuri: 2 }), l, "a"), plina(iesire({ locuri: 3 }), l, "x"), plina(iesire(), l, "x")]).toEqual([true, false, false, false]);
});
it("spune ce s-a schimbat, întâi ce contează", () => {
  const a = iesire();
  expect(schimbarea(a, { ...a, ales: 1, start: a.start + 1 })).toBe("„Tura”: trecem pe planul B, Rezerva.");
  expect(schimbarea(a, { ...a, anulata: true, ales: 1 })).toContain("s-a anulat");
  expect(schimbarea(a, { ...a, start: a.start + 3600000 })).toContain("s-a mutat");
});
