import { describe, expect, it } from "vitest";
import { aduna, citesteGrosime, citestePixel, intreZile, paleta, scrieGrosime, varsta } from "../src/zapada";

const ZILE = ["2026-12-23", "2026-12-17", "2026-12-03"], ACUM = Date.parse("2026-12-25T10:00:00Z");
describe("zăpada din satelit", () => {
  it("valoarea unui pixel e ziua și dacă se vede zăpadă", () => {
    expect(citestePixel(0, ZILE)).toBeNull();
    expect(citestePixel(255, ZILE)).toBeNull();
    expect(citestePixel(1, ZILE)).toEqual({ zi: "2026-12-23", zapada: false });
    expect(citestePixel(2, ZILE)).toEqual({ zi: "2026-12-23", zapada: true });
    expect(citestePixel(6, ZILE)).toEqual({ zi: "2026-12-03", zapada: true });
    // O zi pe care fișierul nu o are nu se inventează.
    expect(citestePixel(7, ZILE)).toBeNull();
  });
  it("se colorează doar zăpada, iar cea veche mai slab", () => {
    const p = paleta(ZILE, ACUM), alfa = (v: number) => p[v * 4 + 3];
    expect([0, 1, 3, 5, 8, 255].map(alfa)).toEqual([0, 0, 0, 0, 0, 0]);
    expect(alfa(2)).toBe(alfa(4));
    expect(alfa(6)!).toBeLessThan(alfa(2)!);
    expect(varsta("2026-12-23", ACUM)).toBe(2);
  });
  it("adună pe traseu metrii cu zăpadă, fără și neștiuți", () => {
    const v = [2, 2, 4, 1, 0].map((x) => citestePixel(x, ZILE));
    expect(aduna([0, 100, 250, 300, 400], v)).toEqual({ zapada: 250, fara: 50, nestiut: 100, zile: ["2026-12-17", "2026-12-23"], zileZapada: ["2026-12-17", "2026-12-23"] });
    // Ziua unui loc fără zăpadă nu e ziua zăpezii.
    expect(aduna([0, 100, 200], [2, 2, 5].map((x) => citestePixel(x, ZILE))).zileZapada).toEqual(["2026-12-23"]);
  });
  it("scrie zilele pe scurt", () => {
    expect(intreZile([])).toBe("");
    expect(intreZile(["2026-12-23"])).toBe("23 dec.");
    expect(intreZile(["2026-12-03", "2026-12-23"])).toBe("3-23 dec.");
    expect(intreZile(["2026-11-28", "2026-12-03"])).toBe("28\u00a0nov.-3\u00a0dec.");
  });
});
describe("grosimea estimată", () => {
  const loc = (a: (number | null)[], b: (number | null)[], c: (number | null)[]) => ({ hourly: { time: [ACUM / 1000 - 3600, ACUM / 1000], snow_depth_icon_seamless: a, snow_depth_ecmwf_ifs025: b, snow_depth_gfs_seamless: c } });
  it("ia ora de acum și spune între cât și cât, după modele", () => {
    expect(citesteGrosime([loc([9, 0.27], [9, 0.09], [9, 0.14]), loc([0, 0.04], [0, null], [0, 0.04])], 2, ACUM)).toEqual([{ min: 9, max: 27 }, { min: 4, max: 4 }]);
    // Un singur loc vine ca obiect.
    expect(citesteGrosime(loc([0, null], [0, null], [0, null]), 1, ACUM)).toEqual([null]);
    expect(() => citesteGrosime([loc([], [], [])], 2, ACUM)).toThrow();
  });
  it("scrie", () => { expect([{ min: 9, max: 27 }, { min: 4, max: 4 }, { min: 0, max: 0 }, null].map(scrieGrosime)).toEqual(["9-27 cm", "cam 4 cm", "sub 1 cm", "nu se știe"]); });
});
