import { readFileSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { cumulat, type Punct } from "../src/geo";
import { cautaPuncte, FELURI, peDrum, puncte, type PunctBrut } from "../src/puncte";

const bucegi: PunctBrut[] = [
  { t: "cabana", c: [25.45, 45.44], e: 2500, n: "Cabana Omu" },
  { t: "refugiu", c: [25.46, 45.45], e: 2183, n: "Refugiul Țigănești" },
  { t: "izvor", c: [25.451, 45.4405], e: 2400, p: 1, s: 1 },
  { t: "izvor", c: [25.5, 45.5], e: 1000 },
];
const l = puncte([{ id: "bucegi", nume: "Bucegi", l: bucegi }, { id: "craiului", nume: "Piatra Craiului", l: [bucegi[0]!, { t: "cabana", c: [25.2, 45.5], e: 1470, n: "Cabana Curmătura" }, { t: "telecabina" as "cabana", c: [25, 45], e: 1 }] }]);
const aici = { lon: 25.45, lat: 45.44 }, nume = (x: { nume: string }[]) => x.map((p) => p.nume);

describe("cabane, refugii, izvoare", () => {
  it("un punct din două masive apare o dată, iar un fel necunoscut se sare", () => {
    expect(nume(l)).toEqual(["Cabana Omu", "Refugiul Țigănești", "Izvor", "Izvor", "Cabana Curmătura"]);
    expect(l.map((p) => p.id)).toEqual([0, 1, 2, 3, 4]);
    expect([l[2]!.potabil, l[2]!.seaca, l[3]!.potabil]).toEqual([true, true, null]);
  });

  it("caută după nume sau fel, fără diacritice, cele apropiate întâi", () => {
    expect(nume(cautaPuncte(l, "tiganesti", "", aici))).toEqual(["Refugiul Țigănești"]);
    expect(nume(cautaPuncte(l, "cabane", "", aici))).toEqual(["Cabana Omu", "Cabana Curmătura"]);
    expect(cautaPuncte(l, "izvoare", "", aici).map((p) => p.alt)).toEqual([2400, 1000]);
    expect(nume(cautaPuncte(l, "cabana", "craiului", aici))).toEqual(["Cabana Curmătura"]);
  });

  it("numele masivului nu aduce singur toate punctele, dar le poate alege", () => {
    expect(cautaPuncte(l, "bucegi", "", aici)).toEqual([]);
    expect(cautaPuncte(l, "", "", aici)).toEqual([]);
    expect(nume(cautaPuncte(l, "cabana bucegi", "", aici))).toEqual(["Cabana Omu"]);
  });

  it("pe dus-întors, o cabană e un singur rând cu doi kilometri", () => {
    const dus: Punct[] = Array.from({ length: 41 }, (_, i) => ({ lon: 25.43 + i * 0.001, lat: 45.441, ele: 0 })), t = [...dus, ...[...dus].reverse().slice(1)];
    const r = peDrum(t, cumulat(t), l);
    expect(nume(r.map((x) => x.p))).toEqual(["Cabana Omu", "Izvor"]);
    expect(r[0]!.la).toHaveLength(2);
    expect(r[0]!.la[0]! / 1000).toBeCloseTo(1.56, 1);
    expect(r[0]!.d).toBeCloseTo(111, 0);
  });
});

// Hărțile nu sunt în git: se verifică doar unde au fost făcute.
describe.skipIf(!existsSync("harti/bucegi-puncte.json"))("fișierele din harti/", () => {
  it.each(["fagaras", "bucegi", "craiului", "retezat", "parang"])("%s", (id) => {
    const p = JSON.parse(readFileSync(`harti/${id}-puncte.json`, "utf8")) as PunctBrut[], m = (JSON.parse(readFileSync("date/masive.json", "utf8")) as { id: string; bbox: number[] }[]).find((x) => x.id === id)!;
    expect(p.length).toBeGreaterThan(40);
    for (const x of p) {
      expect(Object.keys(FELURI)).toContain(x.t);
      expect(x.c[0] >= m.bbox[0]! && x.c[0] <= m.bbox[2]! && x.c[1] >= m.bbox[1]! && x.c[1] <= m.bbox[3]!).toBe(true);
      expect(x.e > 200 && x.e < 2550).toBe(true);
    }
  });
});
