import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { metri } from "../src/geo";
import { LIBER } from "../src/graf";
import { deTrimis, desface, desfaLinia, eSecret, idLoc, secretNou, sigileaza, strange, UrmaScurta, type Viu } from "../src/loc";
import { raport } from "../src/raport";

const areJava = !spawnSync("javac", ["-version"]).error;

describe("sigilarea", () => {
  it("doar cine are secretul citește, și doar la locul potrivit", async () => {
    const s = secretNou(), x = await sigileaza(s, "viu", { a: "Moșu’ 🏔" });
    expect(eSecret(s)).toBe(true); expect(eSecret(`${s}.`)).toBe(false);
    expect(await desface(s, "viu", x)).toEqual({ a: "Moșu’ 🏔" });
    await expect(desface(secretNou(), "viu", x)).rejects.toThrow(); await expect(desface(s, "traseu", x)).rejects.toThrow();
    expect(await idLoc(s)).toMatch(/^[0-9a-f]{32}$/); expect(await sigileaza(s, "viu", { a: 1 })).not.toBe(await sigileaza(s, "viu", { a: 1 }));
  });
  it.skipIf(!areJava)("codul Android sigilează la fel și ține aceeași urmă", async () => {
    const dosar = mkdtempSync(join(tmpdir(), "distribuie-")), s = secretNou();
    execFileSync("javac", ["-d", dosar, "native/Distribuire.java", "teste/java/ProbaDistribuire.java"]);
    const r = spawnSync("java", ["-cp", dosar, "com.ttr.map.proba.ProbaDistribuire", s], { encoding: "utf8" });
    expect(r.stdout).not.toContain("GRESIT"); expect(r.status).toBe(0);
    const c = JSON.parse(r.stdout) as { id: string; scriere: string; nr: number; ore: number; viu: string; traseu: string };
    expect(c).toMatchObject({ id: await idLoc(s), scriere: "SCRIERE", nr: 77, ore: 48, traseu: "VFJBU0VV" });
    const v = await desface<Viu>(s, "viu", c.viu), u = new UrmaScurta();
    for (let i = 0; i < 3000; i++) u.adauga(25.45 + i * 0.00013 + (i % 7) * 0.00001, 45.4 + Math.sin(i / 40) * 0.01, i % 50 === 3 ? 90 : 8);
    expect(v).toMatchObject({ t: 3999, p: 8, b: 64, gata: false }); expect(v.u).toEqual(strange(u.puncte));
    expect(c.viu.length).toBeLessThan(16384);
  }, 60000);
});
describe("liniile", () => {
  it("se strâng și se desfac la un metru", () => { const p = [{ lon: 25.44321, lat: 45.40001 }, { lon: 25.44222, lat: 45.40999 }]; expect(desfaLinia(strange(p)).map(({ lon, lat }) => ({ lon, lat }))).toEqual(p); });
  it("un traseu lung încape și își păstrează forma, altitudinea și timpul", () => {
    const p = Array.from({ length: 6000 }, (_, i) => ({ lon: 25 + i * 0.0001, lat: 45.4 + Math.sin(i / 60) * 0.01 + Math.sin(i / 7) * 0.0003, ele: 1000 + i / 5 }));
    const r = raport({ puncte: p, fel: p.slice(1).map(() => LIBER) }, 1), t = deTrimis("Ana", "Creastă", 1, r), l = desfaLinia(t.p);
    expect(l.length).toBeLessThanOrEqual(400); expect(t.alt).toHaveLength(l.length); expect(t.timp.at(-1)).toBe(Math.round(r.minute * 60));
    for (let i = 0; i < p.length; i += 137) expect(Math.min(...l.map((q, k) => { const n = l[k + 1] ?? q; return Math.min(...[0, 0.25, 0.5, 0.75].map((f) => metri(p[i]!.lon, p[i]!.lat, q.lon + (n.lon - q.lon) * f, q.lat + (n.lat - q.lat) * f))); }))).toBeLessThan(150);
  });
  it("fără traseu rămâne doar tura", () => expect(deTrimis("", "", 5, null)).toEqual({ om: "", nume: "", inceput: 5, p: [], alt: [], timp: [] }));
});
