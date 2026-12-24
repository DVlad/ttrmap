import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { cumulat, type Punct } from "../src/geo";
import { Graf, type Rascruce, type Segment } from "../src/graf";
import { indicatii, langa, textul, urmatoarea } from "../src/indicatii";
import { cheia, Marcaje, numeSemn } from "../src/marcaje";

const M = 1 / 111195, K = 1 / Math.cos((45 * Math.PI) / 180);
/** Metri spre est și spre nord față de (25, 45). */
const la = (x: number, y: number): Punct => ({ lon: 25 + x * M * K, lat: 45 + y * M, ele: 0 });
const nod = (x: number, y: number, ...grade: [grade: number, fel?: number][]): Rascruce => ({ punct: la(x, y), ramuri: grade.map(([g, fel = 0]) => ({ din: la(x, y), punct: la(x + 25 * Math.sin((g * Math.PI) / 180), y + 25 * Math.cos((g * Math.PI) / 180)), fel })) });
/** Linie prin colțurile date, cu puncte la 10 m. */
const drum = (c: [number, number][], fel: (y: number) => number = () => 0): Segment => {
  const p: Punct[] = [la(...c[0]!)], f: number[] = [];
  for (let i = 1; i < c.length; i++) { const [a, b] = c[i - 1]!, [x, y] = c[i]!, n = Math.round(Math.hypot(x - a, y - b) / 10); for (let k = 1; k <= n; k++) { p.push(la(a + ((x - a) * k) / n, b + ((y - b) * k) / n)); f.push(fel(b + ((y - b) * (k - 0.5)) / n)); } }
  return { puncte: p, fel: f };
};
const spune = (s: Segment, r: Rascruce[], semne: (lon: number, lat: number) => string[] = () => []) => indicatii(s, r, semne, numeSemn).map(textul);

describe("ce spune la intersecție", () => {
  const stanga = drum([[0, 0], [0, 200], [-200, 200]]), drept = drum([[0, 0], [0, 400]]);
  it("stânga și dreapta, cu locul lor", () => {
    const l = indicatii(stanga, [nod(0, 200, [180], [270], [0])], () => [], numeSemn);
    expect(l.map(textul)).toEqual(["La stânga, pe potecă"]); expect(l[0]!.parte).toBe(-1); expect(l[0]!.la).toBeCloseTo(200, 0);
    expect(spune(drum([[0, 0], [0, 200], [200, 200]]), [nod(0, 200, [180], [90], [270])])).toEqual(["La dreapta, pe potecă"]);
  });
  it("tace când poteca merge drept și cealaltă pleacă în lateral", () => expect(spune(drept, [nod(0, 200, [180], [0], [90])])).toEqual([]));
  it("tace la o curbă unde cealaltă potecă vine din spate", () => expect(spune(stanga, [nod(0, 200, [180], [270], [160])])).toEqual([]));
  it("la bifurcație spune de care parte să ții", () => {
    expect(spune(drept, [nod(0, 200, [180], [0], [30])])).toEqual(["Ține stânga, pe potecă"]);
    expect(spune(drept, [nod(0, 200, [180], [0], [330])])).toEqual(["Ține dreapta, pe potecă"]);
    expect(spune(drept, [nod(0, 200, [180], [0], [330], [30])])).toEqual(["Înainte, pe potecă"]);
  });
  it("curbe ușoare și strânse", () => {
    expect(spune(drum([[0, 0], [0, 200], [140, 340]]), [nod(0, 200, [180], [45], [0])])).toEqual(["Ușor la dreapta, pe potecă"]);
    expect(spune(drum([[0, 0], [0, 200], [100, 60]]), [nod(0, 200, [180], [145], [0])])).toEqual(["Strâns la dreapta, pe potecă"]);
  });
  it("drept înainte, dar părăsești drumul pe care veneai", () => expect(spune(drum([[0, 0], [0, 400]], (y) => (y < 200 ? 1 : 0)), [nod(0, 200, [180, 1], [0], [80, 1])])).toEqual(["Înainte, pe potecă"]));
  it("spune marcajul de după colț și observă când îl pierzi", () => {
    const y = (lat: number) => (lat - 45) / M;
    expect(spune(stanga, [nod(0, 200, [180], [270], [0])], (lon) => (lon < 24.9999 ? ["triunghi-red"] : ["banda-blue"]))).toEqual(["La stânga, pe triunghi roșu"]);
    expect(spune(drept, [nod(0, 200, [180], [0], [90])], (_, lat) => (y(lat) < 201 ? ["cruce-blue"] : []))).toEqual(["Înainte, pe potecă fără marcaj"]);
    expect(spune(drept, [nod(0, 200, [180], [0], [90])], () => ["cruce-blue"])).toEqual([]);
  });
  it("o răscruce din două noduri se spune o dată, două apropiate se leagă", () => {
    expect(spune(drum([[0, 0], [0, 200], [-200, 200]]), [nod(0, 192, [180], [0], [90]), nod(0, 200, [180], [270], [0])])).toEqual(["La stânga, pe potecă"]);
    expect(spune(drum([[0, 0], [0, 200], [-30, 200], [-30, 400]]), [nod(0, 200, [180], [270], [0]), nod(-30, 200, [90], [0], [270])])).toEqual(["La stânga, pe potecă, apoi la dreapta", "La dreapta, pe potecă"]);
  });
  it("dus-întors, la întoarcere e în partea cealaltă", () => {
    const s = drum([[0, 0], [0, 200], [-200, 200], [0, 200], [0, 0]]);
    expect(spune(s, [nod(0, 200, [180], [270], [0])])).toEqual(["La stânga, pe potecă", "La dreapta, pe potecă"]);
  });
  it("pe o linie dreaptă trasă de om nu inventează nimic", () => expect(spune(drum([[0, 0], [0, 200], [-200, 200]], () => 4), [nod(0, 200, [180], [270], [0])])).toEqual([]));
  it("un traseu înregistrat trece pe lângă nod și tot o găsește", () => expect(spune(drum([[6, 0], [6, 195], [-200, 195]]), [nod(0, 200, [180], [270], [0]), nod(-100, 200, [90], [270], [0])])).toEqual(["La stânga, pe potecă"]));
  it("pe ecran apare de la 300 m și pleacă după colț", () => {
    const l = indicatii(stanga, [nod(0, 200, [180], [270], [0])], () => [], numeSemn).map((x) => ({ ...x, la: 1000 }));
    expect(urmatoarea(l, 600)).toBeNull(); expect(urmatoarea(l, 750)!.d).toBe(250); expect(urmatoarea(l, 1005)!.d).toBe(0); expect(urmatoarea(l, 1011)).toBeNull();
  });
});

describe.runIf(existsSync("harti/bucegi-graf.bin"))("pe harta adevărată", () => {
  const b = readFileSync("harti/bucegi-graf.bin"), g = new Graf(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)), semne = new Marcaje([JSON.parse(readFileSync("harti/bucegi-marcaje.json", "utf8"))]);
  const cu = (s: Segment) => indicatii(s, g.rascruci(langa(s.puncte)), (x, y) => [...new Set(semne.la(x, y).map(cheia))], numeSemn);
  const s = g.ruta(g.prinde(25.5375, 45.4115, 300)!, g.prinde(25.4563, 45.4458)!, { mod: "poteci", faraSosele: false })!;
  it("de la Bușteni la Omu", () => {
    const t = performance.now(), l = cu(s), km = cumulat(s.puncte).at(-1)! / 1000;
    console.log(`${Math.round(performance.now() - t)} ms, ${km.toFixed(1)} km\n${l.map((x) => `${Math.round(x.la)} ${textul(x)}  ${x.lat.toFixed(5)},${x.lon.toFixed(5)}`).join("\n")}`);
    expect(l.length).toBeGreaterThan(3); expect(l.length / km).toBeLessThan(5);
  });
  it("un traseu înregistrat cu GPS dă cam aceleași indicații", () => {
    const r = { fel: s.fel, puncte: s.puncte.map((q, i) => ({ ...q, lon: q.lon + 4 * M * Math.sin(i / 9), lat: q.lat + 4 * M * Math.cos(i / 7) })) }, a = cu(s), c = cu(r);
    const comune = a.filter((x) => c.some((y) => Math.abs(x.la - y.la) < 150 && x.parte === y.parte)).length; console.log(`${comune} din ${a.length}, înregistrat: ${c.length}`);
    expect(comune / a.length).toBeGreaterThan(0.6);
  });
});

const areJava = !spawnSync("javac", ["-version"]).error;
it.skipIf(!areJava)("când o spune telefonul", () => {
  const dosar = mkdtempSync(join(tmpdir(), "indicatii-"));
  execFileSync("javac", ["-d", dosar, "native/Indicatii.java", "native/Urmarire.java", "teste/java/ProbaIndicatii.java"]);
  const r = spawnSync("java", ["-cp", dosar, "com.ttr.map.proba.ProbaIndicatii"], { encoding: "utf8" });
  expect(r.stdout).not.toContain("GRESIT"); expect(r.status).toBe(0);
}, 60000);
