import { describe, expect, it, vi } from "vitest";
import { citesteRaspuns } from "../src/evenimente";
import { eIarna } from "../src/greu";
import { cheia, NESTIUT, numeSemn, semnSvg } from "../src/marcaje";
import { simplu } from "../src/marcate";

vi.stubGlobal("document", { baseURI: "http://x/" });
vi.stubGlobal("localStorage", { getItem: () => null, setItem: () => {} });
const { lumeBuna } = await import("../src/pachet");

const lume = { baza: { nume: "lume-baza.pmtiles", octeti: 5, sha256: "a".repeat(64) }, tari: [{ id: "sk", nume: "Slovacia", bbox: [19, 48, 20, 49], bucati: 2, octeti: 9 }] };

describe("hărți din afara României", () => {
  it("lista țărilor trece doar întreagă", () => {
    expect(lumeBuna(JSON.stringify(lume))?.tari).toHaveLength(1);
    expect(lumeBuna("<html>")).toBeNull();
    expect(lumeBuna(JSON.stringify({ ...lume, tari: [{ ...lume.tari[0], id: "../x" }] }))).toBeNull();
    expect(lumeBuna(JSON.stringify({ ...lume, baza: { ...lume.baza, nume: "bucegi-harta.pmtiles" } }))).toBeNull();
  });
  it("un semn neștiut nu trece drept marcaj", () => {
    const s = { forma: "banda", culoare: "rosu" } as const;
    expect(cheia({ ...s, aprox: 1 })).toBe(NESTIUT);
    expect(cheia(s)).not.toBe(NESTIUT);
    expect(numeSemn(NESTIUT)).toBe("Traseu marcat");
    expect(semnSvg(NESTIUT)).toContain("<svg");
  });
  it("caută și fără literele altor limbi", () => {
    expect(["Łomnica", "Đurđevica", "Ærø", "Gerlachovský štít", "Großglockner"].map(simplu)).toEqual(["lomnica", "durdevica", "aero", "gerlachovsky stit", "grossglockner"]);
  });
  it("iarna e pe dos în sud", () => {
    const ianuarie = new Date(2027, 0, 10), iulie = new Date(2027, 6, 10);
    expect([eIarna(ianuarie), eIarna(iulie), eIarna(ianuarie, -40), eIarna(iulie, -40)]).toEqual([true, false, false, true]);
  });
  it("rapoartele din Alpi se văd", () => {
    const r = { id: "11111111-1111-4111-8111-111111111111", tip: "urs", lon: 13.7, lat: 46.8, nota: "", creat: 1, confirmat: 1, da: 0, nu: 0 };
    expect(citesteRaspuns({ ora: 5, baza: "b", seq: 1, refuzate: [], rapoarte: [r, { ...r, lat: 95 }] })?.rapoarte).toHaveLength(1);
  });
});
