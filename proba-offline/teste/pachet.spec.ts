import { beforeEach, describe, expect, it, vi } from "vitest";

// Un telefon simulat: discul, memoria paginii și descărcarea nativă, cu aceleași reguli ca pluginurile de pe Android.
const disc = new Map<string, Uint8Array>();
const memorie = new Map<string, string>();
const pereche = (p: string) => { const b = disc.get(p); if (!b) throw new Error(`'${p}' does not exist.`); return b; };
const dinB64 = (s: string) => new Uint8Array(Buffer.from(s, "base64"));
let descarcari: string[] = [];

vi.mock("@capacitor/core", () => ({
  Capacitor: { isNativePlatform: () => true },
  registerPlugin: () => ({
    text: async () => ({ text: JSON.stringify(manifest) }),
    fisier: async ({ nume, octeti }: { nume: string; octeti: number }) => { descarcari.push(nume); disc.set(`pachete/${nume}`, new Uint8Array(octeti)); },
    opreste: async () => {},
    addListener: async () => ({ remove: async () => {} }),
  }),
}));
vi.mock("@capacitor/filesystem", () => ({
  Directory: { Data: "DATA" },
  Filesystem: {
    stat: async ({ path }: { path: string }) => ({ size: pereche(path).length }),
    writeFile: async ({ path, data }: { path: string; data: string }) => { disc.set(path, dinB64(data)); },
    appendFile: async ({ path, data }: { path: string; data: string }) => { disc.set(path, Buffer.concat([pereche(path), dinB64(data)])); },
    deleteFile: async ({ path }: { path: string }) => { pereche(path); disc.delete(path); },
    rename: async ({ from, to }: { from: string; to: string }) => { const b = pereche(from); if (disc.has(to)) throw new Error(`'${to}' exists.`); disc.set(to, b); disc.delete(from); },
    rmdir: async ({ path }: { path: string }) => { for (const k of [...disc.keys()]) if (k.startsWith(`${path}/`)) disc.delete(k); },
  },
}));

const fisier = (nume: string, octeti: number, cifra: string) => ({ nume, octeti, sha256: cifra.repeat(64) });
const baza = new Uint8Array(2_000_000).map((_, i) => (i * 7) % 251);
const manifest = {
  baza: fisier("romania.pmtiles", baza.length, "a"),
  masive: [{ id: "bucegi", nume: "Bucegi", bbox: [25, 45, 26, 46], fisiere: [fisier("bucegi-harta.pmtiles", 100, "b"), fisier("bucegi-graf.bin", 50, "c")] }],
};
/** Fiecare apel e o pornire nouă a aplicației, cu discul și memoria rămase de dinainte. */
const porneste = async () => { vi.resetModules(); const p = await import("../src/pachet"); return { p, mutat: await p.pregateste() }; };

beforeEach(() => {
  disc.clear(); memorie.clear(); descarcari = [];
  vi.stubGlobal("localStorage", { getItem: (k: string) => memorie.get(k) ?? null, setItem: (k: string, v: string) => memorie.set(k, v), removeItem: (k: string) => memorie.delete(k) });
  vi.stubGlobal("fetch", async (u: string) => (u.endsWith("manifest.json") ? Response.json(manifest) : new Response(baza)));
  vi.stubGlobal("FileReader", class {
    result = ""; onload = () => {};
    readAsDataURL(b: Blob) { void b.arrayBuffer().then((x) => { this.result = `data:;base64,${Buffer.from(x).toString("base64")}`; this.onload(); }); }
  });
});

describe("hărțile pe telefon", () => {
  it("instalare nouă: harta țării ajunge întreagă pe disc, iar a doua pornire nu o mai mută", async () => {
    expect((await porneste()).mutat).toBeGreaterThan(0);
    expect([...disc.keys()]).toEqual(["pachete/romania.pmtiles"]);
    expect(Buffer.compare(disc.get("pachete/romania.pmtiles")!, baza)).toBe(0);
    expect((await porneste()).mutat).toBe(0);
  });

  it("actualizare: înlocuiește harta veche a țării și păstrează masivele întregi", async () => {
    disc.set("pachete/romania.pmtiles", new Uint8Array(10)); disc.set("pachete/bucegi-harta.pmtiles", new Uint8Array(100)); disc.set("pachete/bucegi-graf.bin", new Uint8Array(50));
    memorie.set("scrise", JSON.stringify({ "romania.pmtiles": "0", "bucegi-harta.pmtiles": "b".repeat(64), "bucegi-graf.bin": "c".repeat(64) }));
    const { p } = await porneste();
    expect(disc.get("pachete/romania.pmtiles")!.length).toBe(baza.length);
    expect(p.peTelefon("bucegi")).toBe(true);
  });

  it("își revine după pornirea eșuată din versiunile 7 și 8", async () => {
    memorie.set("scrise", "{}");
    disc.set("pachete/romania.pmtiles.part", new Uint8Array(123));
    await porneste();
    expect([...disc.keys()]).toEqual(["pachete/romania.pmtiles"]);
  });

  it("descarcă un masiv, îl păstrează după repornire și îl șterge la cerere", async () => {
    await (await porneste()).p.descarcaMasiv("bucegi", () => {});
    expect(descarcari).toEqual(["bucegi-harta.pmtiles", "bucegi-graf.bin"]);
    const { p } = await porneste();
    expect(p.instalate().map((m) => m.id)).toEqual(["bucegi"]);
    await p.scoateMasiv(p.instalate()[0]!);
    expect([...disc.keys()]).toEqual(["pachete/romania.pmtiles"]);
  });

  it("APK-ul de probă: un traseu 3D din aplicație ajunge întreg pe disc, o singură dată", async () => {
    const f = fisier("3d-proba.bin", baza.length, "d"), { p } = await porneste();
    await p.aduceDinAplicatie("./trasee3d", f);
    expect(Buffer.compare(disc.get("pachete/3d-proba.bin")!, baza)).toBe(0);
    expect(descarcari).toEqual([]);
    vi.stubGlobal("fetch", async () => new Response(null, { status: 404 }));
    await p.aduceDinAplicatie("./trasee3d", f);
    expect(await p.exista(f)).toBe(true);
    await expect(p.aduceDinAplicatie("./trasee3d", fisier("3d-alta.bin", 5, "e"))).rejects.toThrow("Lipsește din aplicație");
  });

  it("după „Șterge toate hărțile” pornește curat", async () => {
    const { p } = await porneste();
    await p.descarcaMasiv("bucegi", () => {}); await p.stergeTot();
    expect(disc.size).toBe(0);
    expect((await porneste()).p.instalate()).toEqual([]);
    expect(disc.has("pachete/romania.pmtiles")).toBe(true);
  });

  it("sub un traseu alege cele mai puține hărți, iar la egalitate pe cea mai apropiată", async () => {
    const { p } = await porneste(), harta = (id: string, v: number, e: number) => ({ id, nume: id, bbox: [v, 45, e, 46] as [number, number, number, number], fisiere: [] });
    const vest = harta("vest", 24, 25), est = harta("est", 25, 26), tot = harta("tot", 20, 26), alege = (...lon: number[]) => p.acopera(lon.map((x) => [x, 45.5] as const), [tot, vest, est]).map((m) => m.id);
    expect(alege(25.4, 25.5, 25.6)).toEqual(["est"]);
    expect(alege(24.9, 25.1)).toEqual(["tot"]);
    expect(p.acopera([[24.5, 45.5], [25.5, 45.5], [30, 45.5]], [vest, est]).map((m) => m.id).sort()).toEqual(["est", "vest"]);
    expect(alege(30)).toEqual([]);
  });
});
