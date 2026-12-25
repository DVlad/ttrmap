import { describe, expect, it } from "vitest";
import { cadru3d, type Loc3d } from "../src/cadru";

const loc: Loc3d = { latime: 390, inaltime: 844, sus: 110, jos: 320, stanga: 40, dreapta: 84 };
const o = { rotire: 0, inclinare: 60, inaltare: 1.3, sol: 1000 };
/** 10 km spre nord, cu urcare de la 800 la 2.500 m. */
const urcare = Array.from({ length: 200 }, (_, i) => ({ lon: 25.45 + Math.sin(i / 20) * 0.01, lat: 45.35 + (i / 200) * 0.09, ele: 800 + i * 8.5 }));

describe("cadrul 3D", () => {
  it("un traseu mai lung se vede de mai departe", () => {
    const lung = urcare.map((p) => ({ ...p, lat: 45.35 + (p.lat - 45.35) * 3 }));
    expect(cadru3d(lung, loc, o).zoom).toBeLessThan(cadru3d(urcare, loc, o).zoom - 0.5);
  });
  it("înclinarea zero și relieful plat dau același zoom ca o încadrare plată", () => {
    const plat = [{ lon: 25, lat: 45, ele: 1000 }, { lon: 25, lat: 45.1, ele: 1000 }], c = cadru3d(plat, loc, { ...o, inclinare: 0 });
    const pixeli = (0.1 * 111320 * 512 * 2 ** c.zoom) / (40075016 * Math.cos((45.05 * Math.PI) / 180));
    expect(pixeli).toBeCloseTo(844 - 110 - 320, 0);
  });
  it("un traseu foarte scurt nu trece de zoomul maxim, iar altitudinile lipsă nu strică nimic", () => {
    const c = cadru3d([{ lon: 25, lat: 45, ele: NaN }, { lon: 25.0001, lat: 45, ele: NaN }], loc, o);
    expect(c.zoom).toBe(14.5); expect(Number.isFinite(c.lon) && Number.isFinite(c.lat)).toBe(true);
  });
});
