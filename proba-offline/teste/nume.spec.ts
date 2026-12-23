import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { cautaLocuri, coordonate, locuriDin, type Loc, type NumeBrute } from "../src/nume";

const l = locuriDin(JSON.parse(readFileSync("public/nume.json", "utf8")) as NumeBrute);
const fagaras = { lon: 24.6, lat: 45.6 }, maramures = { lon: 24.6, lat: 47.6 };
const nume = (t: string, aici = fagaras) => cautaLocuri(l, t, aici, 12).map((x) => x.nume);

describe("căutarea după nume", () => {
  it("găsește vârfurile mari din toată țara, fără diacritice", () => {
    expect(nume("moldoveanu")[0]).toBe("Moldoveanu");
    expect(nume("varful omu")[0]).toBe("Vârful Omu");
    expect(nume("omu", maramures)[0]).toBe("Vârful Omu");
    expect(nume("pietrosu", maramures).some((x) => /Pietrosu/.test(x))).toBe(true);
  });
  it("găsește localități și lacuri", () => { expect(nume("busteni")[0]).toBe("Bușteni"); expect(nume("balea").some((x) => /Bâlea/.test(x))).toBe(true); });
  it("la nume egale, cel mai aproape e primul", () => {
    const a = cautaLocuri(l, "magura", fagaras, 1)[0]!, b = cautaLocuri(l, "magura", maramures, 1)[0]!;
    expect(a.lat).toBeLessThan(b.lat);
  });
  it("felul cere tot ce e de felul ăsta, de aproape", () => {
    const g = cautaLocuri(l, "pestera", fagaras, 12);
    expect(g.every((x) => x.fel === "pestera")).toBe(true);
  });
  it("cabanele din hărți stau lângă nume", () => {
    const c: Loc = { nume: "Cabana Podragu", fel: null, id: 3, lon: 24.69, lat: 45.61, alt: 2136, cheie: "cabana podragu", felText: "cabana cabane", greu: 0 };
    expect(cautaLocuri([...l, c], "podragu", fagaras, 12).slice(0, 3)).toContain(c);
    expect(cautaLocuri([...l, c], "caban podr", fagaras, 1)[0]).toBe(c);
  });
  it("o literă sau nimic nu întoarce toată țara", () => { expect(nume("o")).toEqual([]); expect(nume("  ")).toEqual([]); expect(nume("xqzw")).toEqual([]); });
  it("e destul de rapidă cât să caute la fiecare literă", () => { const t = performance.now(); for (let i = 0; i < 10; i++) nume("var"); expect((performance.now() - t) / 10).toBeLessThan(60); });
});
it("coordonatele lipite din alte hărți", () => {
  expect(coordonate("45.5996, 24.7362")).toEqual({ lat: 45.5996, lon: 24.7362 });
  expect(coordonate(" 45.5996 24.7362 ")).toEqual({ lat: 45.5996, lon: 24.7362 });
  expect(coordonate("45.5996° N, 24.7362° E")).toEqual({ lat: 45.5996, lon: 24.7362 });
  expect(coordonate("24.7362, 45.5996")).toBeNull();
  expect(coordonate("omu 2505")).toBeNull();
});
