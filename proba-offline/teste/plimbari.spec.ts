import { gzipSync } from "node:zlib";
import { beforeEach, describe, expect, it, vi } from "vitest";
// @ts-expect-error: unealtă de construit, fără tipuri
import { strange } from "../../proba-3d/urma.mjs";

// Un telefon simulat: discul, memoria paginii și serverul de hărți.
const disc = new Map<string, Uint8Array>(), memorie = new Map<string, string>();
let peServer: { trasee: unknown[] } | null = null, internet = true;
const lumea = { reteta: { id: "brana" }, poteca: "ăâî" }, fisierul = gzipSync(JSON.stringify(lumea));
vi.mock("@capacitor/core", () => ({
  Capacitor: { isNativePlatform: () => true },
  registerPlugin: () => ({
    text: async () => { if (!internet) throw new Error("Nu ajung la serverul de hărți. Ai internet?"); if (!peServer) throw new Error("Serverul de hărți a răspuns cu 404."); return { text: JSON.stringify(peServer) }; },
    fisier: async ({ nume }: { nume: string }) => { disc.set(`pachete/${nume}`, fisierul); },
    addListener: async () => ({ remove: async () => {} }),
  }),
}));
vi.mock("@capacitor/filesystem", () => ({
  Directory: { Data: "DATA" },
  Filesystem: {
    stat: async ({ path }: { path: string }) => { const b = disc.get(path); if (!b) throw new Error("nu există"); return { size: b.length }; },
    readFile: async ({ path }: { path: string }) => ({ data: Buffer.from(disc.get(path)!).toString("base64") }),
    deleteFile: async ({ path }: { path: string }) => { disc.delete(path); },
  },
}));
/** O potecă de 100 m, cu un punct la 4 m, care cotește de câteva ori. */
const poteca = Array.from({ length: 26 }, (_, i): [number, number] => [25.4 + i * 4e-5, 45.4 + Math.sin(i / 4) * 2e-4]);
const traseu = (id: string, peste: object = {}) => ({ id, motor: 1, nume: id, descriere: "Tot brâul", lungime: 100, pas: 4, sensuri: ["Dus", "Întors"], periculoase: [[10, 20]], locuri: [{ s: 0, nume: "Cruce" }], urma: strange(poteca) as string, fisier: { nume: `3d-${id}.bin`, octeti: fisierul.length, sha256: "a".repeat(64) }, ...peste });
/** Fiecare apel e o pornire nouă a aplicației, cu discul și memoria rămase de dinainte. */
const porneste = async () => { vi.resetModules(); const p = await import("../src/plimbari"); await p.pregatestePlimbarile(); return p; };
const iduri = (p: Awaited<ReturnType<typeof porneste>>) => p.plimbari().map((x) => x.id);

beforeEach(() => {
  disc.clear(); memorie.clear(); internet = true; peServer = { trasee: [traseu("brana"), traseu("jepii")] };
  vi.stubGlobal("localStorage", { getItem: (k: string) => memorie.get(k) ?? null, setItem: (k: string, v: string) => memorie.set(k, v), removeItem: (k: string) => memorie.delete(k) });
  vi.stubGlobal("document", { baseURI: "http://x/" });
});

describe("plimbările 3D de descărcat", () => {
  it("la instalare nu e nimic pe telefon, iar lista vine de pe server", async () => {
    const p = await porneste(); expect(iduri(p)).toEqual([]);
    await p.iaPlimbarile(); expect(iduri(p)).toEqual(["brana", "jepii"]); expect(p.plimbari().some(p.laIndemana3d)).toBe(false); expect(disc.size).toBe(0);
  });
  it("una descărcată rămâne și se deschide fără internet, după repornire", async () => {
    let p = await porneste(); await p.descarcaPlimbarea("brana", () => {}); expect([...disc.keys()]).toEqual(["pachete/3d-brana.bin"]);
    internet = false; p = await porneste(); await expect(p.iaPlimbarile()).rejects.toThrow("internet");
    expect(p.peTelefon3d("brana")).toBe(true); expect(p.peTelefon3d("jepii")).toBe(false); expect(await p.traseul(p.plimbari()[0]!)).toEqual(lumea);
  });
  it("ștearsă, pleacă fișierul și rămâne de descărcat", async () => {
    let p = await porneste(); await p.descarcaPlimbarea("brana", () => {}); await p.scoatePlimbarea("brana"); expect(disc.size).toBe(0);
    p = await porneste(); expect(p.peTelefon3d("brana")).toBe(false); expect(iduri(p)).toEqual(["brana", "jepii"]);
  });
  it("un fișier șters de sistem se poate lua iar", async () => { let p = await porneste(); await p.descarcaPlimbarea("brana", () => {}); disc.clear(); p = await porneste(); expect(p.peTelefon3d("brana")).toBe(false); });
  it("scoasă de pe server, cea de pe telefon rămâne; una schimbată se poate actualiza", async () => {
    const p = await porneste(); await p.descarcaPlimbarea("brana", () => {}); peServer = { trasee: [] }; await p.iaPlimbarile(); expect(iduri(p)).toEqual(["brana"]);
    peServer = { trasee: [traseu("brana", { fisier: { nume: "3d-brana.bin", octeti: fisierul.length, sha256: "b".repeat(64) } })] }; await p.iaPlimbarile(); expect(p.areVersiuneNoua3d(p.plimbari()[0]!)).toBe(true);
    await p.descarcaPlimbarea("brana", () => {}); expect(p.areVersiuneNoua3d(p.plimbari()[0]!)).toBe(false);
  });
  it("un traseu care cere alt motor nu se arată, iar o listă stricată nu o strică pe cea știută", async () => {
    const p = await porneste(); peServer = { trasee: [traseu("brana"), traseu("nou", { motor: 99 })] }; await p.iaPlimbarile(); expect(iduri(p)).toEqual(["brana"]);
    for (const rau of [{ id: "../x" }, { urma: "A!" }, { urma: strange(poteca.slice(0, 20)) as string }, { urma: strange([...poteca, [25.5, 45.5]]) as string }, { fisier: { nume: "alt.bin", octeti: 5, sha256: "a".repeat(64) } }]) { peServer = { trasee: [traseu("brana", rau)] }; await expect(p.iaPlimbarile()).rejects.toThrow(); }
    peServer = null; await expect(p.iaPlimbarile()).rejects.toThrow("404"); expect(iduri(p)).toEqual(["brana"]);
  });
  it("linia vine scurtă și se reface punct cu punct, la mai puțin de un metru; pe telefon se ține tot scurtă", async () => {
    let p = await porneste(); await p.iaPlimbarile(); p = await porneste(); const l = p.plimbari()[0]!.linie, scris = strange(poteca) as string;
    expect(l).toHaveLength(poteca.length); expect(scris.length).toBeLessThan(poteca.length * 5);
    l.forEach(([x, y], i) => expect(Math.hypot((x - poteca[i]![0]) * 78200, (y - poteca[i]![1]) * 111320)).toBeLessThan(0.7));
    expect(memorie.get("lista3d")).toContain(scris); expect(memorie.get("lista3d")).not.toContain('"linie"');
  });
});
