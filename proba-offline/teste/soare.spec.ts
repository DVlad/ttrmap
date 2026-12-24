import { describe, expect, it } from "vitest";
import { fataDeApus, panaLaApus, pornestePana, soare } from "../src/soare";

process.env.TZ = "Europe/Bucharest";
const la = { lon: 25.4567, lat: 45.4458 }, t = (s: string) => Date.parse(s), min = (a: number, b: string) => Math.abs(a - t(b)) / 60000;
const text = (x: { text: string } | null) => x?.text.replace(/\u00a0/g, " ");

describe("soarele", () => {
  it("e la minut, iarna și vara", () => {
    const i = soare(t("2026-12-26T10:00:00+02:00"), la.lon, la.lat)!, v = soare(t("2026-06-21T10:00:00+03:00"), la.lon, la.lat)!;
    // Orele date de calculatorul NOAA pentru Vârful Omu.
    expect(min(i.apus, "2026-12-26T16:40:30+02:00")).toBeLessThan(2);
    expect(min(i.rasarit, "2026-12-26T07:57:00+02:00")).toBeLessThan(2);
    expect(min(v.apus, "2026-06-21T21:10:24+03:00")).toBeLessThan(2);
    expect(min(v.rasarit, "2026-06-21T05:29:36+03:00")).toBeLessThan(2);
  });
  it("lipsește în noaptea polară", () => expect(soare(t("2026-12-21T12:00:00Z"), 20, 75)).toBeNull());
});
describe("cursa cu apusul", () => {
  const acum = t("2026-12-24T09:10:00+02:00"), apus = soare(acum, la.lon, la.lat)!.apus;
  it("spune cu cât ajungi înainte, în jos din cinci în cinci", () => {
    expect(text(fataDeApus(apus - 63 * 60000, acum, la))).toMatch(/cu 1 h 00 înainte de apus\.$/);
    expect(fataDeApus(apus - 40 * 60000, acum, la)).toMatchObject({ rau: true });
    expect(text(fataDeApus(apus - 40 * 60000, acum, la))).toMatch(/cu 40 min înainte de apus\. Fără pauze lungi\.$/);
  });
  it("după apus cere frontală", () => expect(text(fataDeApus(apus + 90 * 60000, acum, la))).toMatch(/la 1 h 30 după apus.*frontală/));
  it("spune până când pornești, azi sau mâine", () => {
    expect(text(pornestePana(180, la, acum))).toMatch(/^Azi apune la 16:\d\d\. Pornește până la 13:\d[05] /);
    expect(text(pornestePana(180, la, t("2026-12-24T15:00:00+02:00")))).toMatch(/^Mâine /);
    expect(pornestePana(11 * 60, la, acum)).toMatchObject({ rau: true });
  });
  it("la înregistrare numără până la apus", () => {
    expect(text(panaLaApus(la, apus - 120 * 60000))).toMatch(/peste 2 h 00\.$/);
    expect(panaLaApus(la, apus + 1000)?.text).toMatch(/a apus/);
    expect(panaLaApus(la, t("2026-12-24T03:00:00+02:00"))).toBeNull();
  });
});
