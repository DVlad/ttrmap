import { beforeEach, describe, expect, it, vi } from "vitest";
import { LIBER } from "../src/graf";
import { raport } from "../src/raport";
import { adresa, avertizari, cer, citeste, ia, laOra, locuriVreme, pastrata, type LocVreme } from "../src/vreme";

const urcus = Array.from({ length: 101 }, (_, i) => ({ lon: 25.5 - i * 0.0005, lat: 45.41 + i * 0.0003, ele: 900 + i * 16 }));
const facRaport = (p: typeof urcus) => raport({ puncte: p, fel: p.slice(1).map(() => LIBER) }, 1);
const ZERO = Date.UTC(2026, 6, 10, 0) / 1000;
const raspuns = (schimba: Record<string, (i: number) => number | null> = {}, ore = 72) => {
  const c = (n: string, v: number) => Array.from({ length: ore }, (_, i) => (schimba[n] ? schimba[n]!(i) : v));
  return { hourly: { time: Array.from({ length: ore }, (_, i) => ZERO + i * 3600), temperature_2m: c("temperature_2m", 10), apparent_temperature: c("apparent_temperature", 8), precipitation: c("precipitation", 0), precipitation_probability: c("precipitation_probability", 5), snowfall: c("snowfall", 0), weather_code: c("weather_code", 0), wind_speed_10m: c("wind_speed_10m", 10), wind_gusts_10m: c("wind_gusts_10m", 20), visibility: c("visibility", 20000), is_day: c("is_day", 1) } };
};
const L: LocVreme[] = [{ nume: "Pornire", lon: 25.5, lat: 45.41, alt: 900, dupa: 0 }, { nume: "Cel mai sus", lon: 25.45, lat: 45.44, alt: 2505, dupa: 14400 }, { nume: "Capăt", lon: 25.4, lat: 45.46, alt: 1700, dupa: 21600 }];
const la8 = ZERO * 1000 + 8 * 3600000;

describe("locurile de pe traseu", () => {
  it("la o urcare, vârful e capătul", () => { const l = locuriVreme(facRaport(urcus)); expect(l.map((x) => x.nume)).toEqual(["Pornire", "Capăt"]); expect(l[1]!.alt).toBeGreaterThan(2400); expect(l[1]!.dupa).toBeGreaterThan(3 * 3600); });
  it("la un dus-întors, pornirea apare și la întoarcere", () => { const l = locuriVreme(facRaport([...urcus, ...[...urcus].reverse().slice(1)])); expect(l.map((x) => x.nume)).toEqual(["Pornire", "Cel mai sus", "Înapoi la pornire"]); expect(l[2]!.dupa).toBeGreaterThan(l[1]!.dupa); });
});
describe("cererea și răspunsul", () => {
  it("nu trimite locul exact", () => { const u = new URL(adresa(L)); expect(u.searchParams.get("latitude")).toBe("45.410,45.440,45.460"); expect(u.searchParams.get("elevation")).toBe("900,2505,1700"); });
  it("citește un loc sau mai multe și sare orele goale", () => {
    expect(citeste(raspuns(), 1)[0]).toHaveLength(72);
    expect(citeste([raspuns(), raspuns({ temperature_2m: (i) => (i > 60 ? null : 3) })], 2)[1]).toHaveLength(61);
    expect(() => citeste([raspuns()], 2)).toThrow(/incompletă/); expect(() => citeste({}, 1)).toThrow(/goală/);
  });
});
describe("păstrarea pentru munte", () => {
  const cutie = new Map<string, string>();
  beforeEach(() => { cutie.clear(); vi.stubGlobal("localStorage", { getItem: (k: string) => cutie.get(k) ?? null, setItem: (k: string, v: string) => void cutie.set(k, v) }); });
  it("fără semnal rămâne ultima, cât mai are ore de arătat", async () => {
    vi.stubGlobal("fetch", async () => new Response(JSON.stringify(L.map(() => raspuns()))));
    await ia(L);
    vi.stubGlobal("fetch", async () => { throw new TypeError("Failed to fetch"); });
    await expect(ia(L)).rejects.toThrow();
    expect(pastrata(L, la8)?.ore).toHaveLength(3);
    expect(pastrata(L, la8 + 5 * 86400000)).toBeNull();
    expect(pastrata([L[0]!], la8)).toBeNull();
  });
  it("ține cel mult douăsprezece trasee", async () => { vi.stubGlobal("fetch", async () => new Response(JSON.stringify(raspuns()))); for (let i = 0; i < 15; i++) await ia([{ ...L[0]!, alt: i }]); expect(Object.keys(JSON.parse(cutie.get("vreme")!) as object)).toHaveLength(12); });
});
describe("avertizările", () => {
  const cu = (i: number, s: Parameters<typeof raspuns>[0]) => ({ luata: 0, ore: citeste(L.map((_, k) => raspuns(k === i ? s : {})), 3) });
  it("pe vreme bună nu spune nimic", () => expect(avertizari(L, cu(0, {}), la8)).toEqual([]));
  it("furtuna de pe drum e prima, cea de a doua zi nu contează", () => {
    const a = avertizari(L, cu(1, { weather_code: (i) => (i === 13 ? 95 : 0), wind_gusts_10m: (i) => (i === 12 ? 85 : 20) }), la8);
    expect(a[0]).toMatch(/^Furtună/); expect(a[1]).toMatch(/Rafale de 85 km\/h, sus, pe la/);
    expect(avertizari(L, cu(1, { weather_code: (i) => (i === 40 ? 95 : 0) }), la8)).toEqual([]);
  });
  it("vântul contează doar când ești acolo", () => expect(avertizari(L, cu(1, { wind_gusts_10m: (i) => (i === 8 ? 90 : 20) }), la8)).toEqual([]));
  it("frig, ceață și întuneric la capăt", () => {
    const a = avertizari(L, cu(2, { apparent_temperature: () => -18, visibility: () => 200, is_day: () => 0 }), la8).join(" ");
    expect(a).toMatch(/Se simt -18°, la capăt/); expect(a).toMatch(/Ceață/); expect(a).toMatch(/pe întuneric/);
  });
});
it("ora potrivită și cerul", () => {
  const o = citeste(raspuns(), 1)[0]!;
  expect(laOra(o, la8 + 1200000)!.t).toBe(la8); expect(laOra(o, la8 + 9 * 86400000)).toBeNull();
  expect(cer({ cod: 0, zi: false }).semn).toBe("noapte"); expect(cer({ cod: 73, zi: true }).text).toBe("Ninsoare"); expect(cer({ cod: 99, zi: true }).text).toMatch(/grindină/);
  for (const cod of [0, 1, 2, 3, 45, 48, 51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 71, 73, 75, 77, 80, 81, 82, 85, 86, 95, 96, 97, 99]) expect(cer({ cod, zi: true }).text).toBeTruthy();
});
