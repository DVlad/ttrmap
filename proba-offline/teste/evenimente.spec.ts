import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Eveniment } from "../src/evenimente";

// Un telefon cu discul și memoria lui și un server de hârtie: fiecare test hotărăște ce răspunde.
const disc = new Map<string, string>(), memorie = new Map<string, string>();
let scrieri = 0;
vi.mock("@capacitor/core", () => ({ Capacitor: { isNativePlatform: () => nativ } }));
vi.mock("@capacitor/filesystem", () => ({
  Directory: { Data: "DATA" }, Encoding: { UTF8: "utf8" },
  Filesystem: {
    readFile: async ({ path }: { path: string }) => { const d = disc.get(path); if (d === undefined) throw new Error("does not exist"); return { data: d }; },
    writeFile: async ({ path, data }: { path: string; data: string }) => { if (!path.endsWith(".nou")) scrieri++; disc.set(path, data); },
    rename: async ({ from, to }: { from: string; to: string }) => { disc.set(to, disc.get(from)!); disc.delete(from); },
  },
}));
interface Cerere { telefon: string; baza: string; dupa: number; rapoarte: Eveniment[]; voturi: { id: string; maiE: boolean; la: number }[]; sterse: string[] }
let nativ = true, cereri: Cerere[] = [], adrese: string[] = [];
let server: (c: Cerere, n: number) => object | Promise<object>;
const gol = { baza: "b", seq: 1, capat: false, mai: false, refuzate: [], rapoarte: [] };
const strain = (id: string, d = {}) => ({ id, tip: "copac", lon: 25.4, lat: 45.4, nota: "", creat: Date.now() - 1000, confirmat: Date.now() - 1000, da: 0, nu: 0, gata: false, meu: false, ...d });
const vechi = (d = {}) => ({ id: "vechi", tip: "copac", lon: 25.4, lat: 45.4, nota: "", creat: 1000, confirmat: Date.now(), da: 0, nu: 0, gata: false, trimis: false, ...d });
const deschide = async () => { vi.resetModules(); return { ...(await import("../src/evenimente")), ...(await import("../src/sincronizare")) }; };
const nou = { tip: "urs", lon: 25.4, lat: 45.4, nota: "" } as const;
const peDisc = () => JSON.parse(disc.get("evenimente.json") ?? "[]") as Eveniment[];

beforeEach(() => {
  disc.clear(); memorie.clear(); cereri = []; adrese = []; scrieri = 0; nativ = true; server = () => gol;
  vi.stubGlobal("localStorage", { getItem: (k: string) => memorie.get(k) ?? null, setItem: (k: string, v: string) => memorie.set(k, v), removeItem: (k: string) => memorie.delete(k) });
  vi.stubGlobal("document", { baseURI: "https://exemplu.ro/harta/" });
  vi.stubGlobal("fetch", async (u: string, i: RequestInit) => { adrese.push(u); const c = JSON.parse(i.body as string) as Cerere; cereri.push(c); return Response.json(await server(c, cereri.length)); });
});

describe("coada de pe telefon", () => {
  it("adresa: serverul nostru în aplicație, vecinul paginii în browser", async () => {
    server = (_, n) => ({ ...gol, capat: n === 1 });
    await (await deschide()).sincronizeaza(); nativ = false; await (await deschide()).sincronizeaza();
    expect(adrese).toEqual(["https://harta.ttr.quest/api/sincronizeaza", "https://exemplu.ro/harta/api/sincronizeaza"]);
    expect(cereri[1]).toMatchObject({ telefon: cereri[0]!.telefon, baza: "b", dupa: 1 });
  });

  it("fișierul din v3–v9 rămâne neatins și nu pleacă nimic din el", async () => {
    const text = JSON.stringify([vechi()]); disc.set("evenimente.json", text);
    const a = await deschide(); await a.sincronizeaza();
    expect(cereri[0]!.rapoarte).toEqual([]); expect(disc.get("evenimente.json")).toBe(text); expect(await a.active()).toEqual(JSON.parse(text));
  });

  it("„Trimite la toți” duce și confirmarea, după ce raportul a ajuns", async () => {
    disc.set("evenimente.json", JSON.stringify([vechi()]));
    const a = await deschide(); await a.trimiteLaToti("vechi"); expect(await a.sincronizeaza()).toMatchObject({ eroare: null });
    expect(cereri.map((c) => [c.rapoarte.length, c.voturi.length])).toEqual([[1, 0], [0, 1]]);
    expect((await a.active())[0]).toMatchObject({ trimis: true }); expect(peDisc()[0]).not.toHaveProperty("vot");
  });

  it("raport făcut cât altul e pe drum: pleacă în aceeași rundă", async () => {
    const a = await deschide(); let doi: Promise<unknown> | null = null;
    server = async (_, n) => { if (n === 1) { await a.raporteaza(nou); doi = a.sincronizeaza(); } return gol; };
    await a.raporteaza(nou); await a.sincronizeaza(); await doi;
    expect(cereri.map((c) => c.rapoarte.length)).toEqual([1, 1]); expect((await a.active()).every((e) => e.trimis)).toBe(true);
  });

  it("șters după un răspuns pierdut: ștergerea pleacă și după repornire", async () => {
    let a = await deschide(); server = () => { throw new TypeError("Failed to fetch"); };
    const e = await a.raporteaza(nou); expect((await a.sincronizeaza()).eroare).toBeTruthy(); await a.sterge(e.id); expect(await a.active()).toEqual([]);
    a = await deschide(); server = () => gol; await a.sincronizeaza();
    expect(cereri.at(-1)).toMatchObject({ rapoarte: [], sterse: [e.id] }); expect(peDisc()).toEqual([]);
  });

  it("șters înainte să plece: serverul nu află de el", async () => {
    const a = await deschide(), e = await a.raporteaza(nou); await a.sterge(e.id); await a.sincronizeaza();
    expect(JSON.stringify(cereri)).not.toContain(e.id);
  });

  it("limita: o singură încercare pe sincronizare, apoi iar data viitoare", async () => {
    const a = await deschide(), e = await a.raporteaza(nou); server = (c) => ({ ...gol, refuzate: c.rapoarte.map((x) => ({ id: x.id, motiv: "limita" })) });
    await a.sincronizeaza(); expect(cereri).toHaveLength(1); expect((await a.active())[0]).toMatchObject({ id: e.id, coada: true, refuz: "limita" });
    server = () => gol; await a.sincronizeaza(); expect(cereri[1]!.rapoarte).toHaveLength(1); expect((await a.active())[0]).not.toHaveProperty("refuz");
  });

  it("120 la rând: trei cereri, câte o scriere înainte și una după fiecare", async () => {
    const a = await deschide(); for (let i = 0; i < 120; i++) await a.raporteaza(nou);
    scrieri = 0; await a.sincronizeaza(); expect(cereri.map((c) => c.rapoarte.length)).toEqual([50, 50, 20]); expect(scrieri).toBe(6);
  });
});

describe("lista de la server", () => {
  it("de la capăt, pe două pagini: uită abia la sfârșit și ține minte ce ai ascuns", async () => {
    const a = await deschide(); server = () => ({ ...gol, capat: true, rapoarte: [strain("x"), strain("y"), strain("z")] });
    expect(await a.sincronizeaza()).toEqual({ schimbat: true, eroare: null });
    server = () => ({ ...gol, rapoarte: [strain("y", { nu: 1 })] }); await a.voteaza((await a.active()).find((e) => e.id === "y")!, false); await a.sincronizeaza();
    server = (_, n) => { if (n === 4) throw new Error("fără semnal"); return { ...gol, baza: "c", seq: 5, capat: true, mai: true, rapoarte: [strain("y", { nu: 1 })] }; };
    expect((await a.sincronizeaza()).eroare).toBe("fără semnal"); expect((await a.active()).map((e) => e.id).sort()).toEqual(["x", "z"]);
    server = () => ({ ...gol, baza: "c", seq: 6, rapoarte: [strain("z")] }); await a.sincronizeaza();
    expect(cereri.at(-1)).toMatchObject({ baza: "c", dupa: 5 }); expect((await a.active()).map((e) => e.id)).toEqual(["z"]);
  });

  it("„mai e” la un raport terminat între timp pleacă, dar pe hartă revine doar de la server", async () => {
    const a = await deschide(); server = () => ({ ...gol, rapoarte: [strain("x")] }); await a.sincronizeaza();
    const e = (await a.active())[0]!; server = () => ({ ...gol, seq: 2, rapoarte: [strain("x", { gata: true })] }); await a.sincronizeaza();
    server = () => gol; await a.voteaza(e, true); await a.sincronizeaza();
    expect(cereri.at(-1)!.voturi).toMatchObject([{ id: "x", maiE: true }]); expect(peDisc()).toEqual([]);
  });

  it("fișier stricat: lista comună se cere de la capăt", async () => {
    memorie.set("rapoarte", JSON.stringify({ baza: "b", seq: 9 })); disc.set("evenimente.json", "[{");
    await (await deschide()).sincronizeaza(); expect(cereri[0]).toMatchObject({ baza: "", dupa: 0 });
  });
});
