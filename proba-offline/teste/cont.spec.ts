import { beforeEach, describe, expect, it, vi } from "vitest";

const cereri: { cale: string; corp: Record<string, unknown> }[] = [];
let raspunde: (cale: string, corp: never) => Response = () => new Response("{}");
vi.mock("../src/loc", async (vechi) => ({ ...(await vechi<object>()), cereLa: async (_: string, cale: string, corp: never) => { cereri.push({ cale, corp }); return raspunde(cale, corp); } }));
import { adresaIntrarii, contul, deIntrebat, dinIesire, dinIntoarcere, iesiDinCont, intreabaIntrarea, istoricul, noteaza, sePoateIntra, raspundeIstoricul, sincronizeazaIstoricul, terminaIntrarea, uitaContul, type Intrare } from "../src/cont";
import type { Iesire } from "../src/iesire";

const local = new Map<string, string>();
const depozitLocal = { getItem: (k: string) => local.get(k) ?? null, setItem: (k: string, v: string) => { local.set(k, v); }, removeItem: (k: string) => { local.delete(k); } };
vi.stubGlobal("localStorage", depozitLocal);
beforeEach(() => { local.clear(); cereri.length = 0; });

const T = Date.now() - 5 * 86400000, id = (i: number) => i.toString(16).padStart(32, "0");
const x = (i: number, peste: Partial<Intrare> = {}): Intrare => ({ id: id(i), nr: 10, stare: "vin", nume: `Tura ${i}`, start: T, sport: "drumetie", lungime: 9000, urcare: 700, minute: 240, organizator: false, ...peste });
const intrat = () => local.set("cont", JSON.stringify({ cheie: "k", nume: "Ana" }));
const iesire: Iesire = { v: 1, nume: "Omu", sport: "drumetie", om: "Ana", start: T, loc: { lon: 25, lat: 45 }, unde: "", aduci: "", conduce: "", inchide: "", locuri: 0, planuri: [{ nume: "A", cand: "", p: [], alt: [], lungime: 9000.4, urcare: 700.2, minute: 240.5, atentii: [] }], ales: 0, anulata: false };

describe("ce intră în istoric", () => {
  it("doar cine a răspuns, cu starea lui", () => {
    const s = (ce: "vin" | "poate" | "nu" | null, fost?: boolean, d = iesire) => dinIesire(id(1), d, { ce, nr: ce ? 5 : 0, fost }, false)?.stare;
    expect([s(null), s("vin"), s("poate"), s("nu"), s("vin", true), s("vin", false), s("vin", true, { ...iesire, anulata: true })]).toEqual([undefined, "vin", "vin", "nu", "fost", "nu", "nu"]);
    expect(dinIesire(id(1), iesire, { ce: "vin", nr: 5 }, true)).toMatchObject({ lungime: 9000, urcare: 700, minute: 241, organizator: true });
  });
  it("un răspuns mai vechi nu schimbă nimic, iar ce nu știam nu se notează ca „nu”", () => {
    noteaza([x(1, { nr: 20, stare: "fost" }), x(2, { stare: "nu" })]); noteaza([x(1, { nr: 10 })]);
    expect(istoricul().map((y) => [y.id, y.stare])).toEqual([[id(1), "fost"]]);
  });
  it("scoasă, rămâne doar semnul și nu se întoarce", () => {
    noteaza([x(1)]); raspundeIstoricul(id(1), false); noteaza([x(1)]);
    expect(istoricul()).toEqual([]); expect(local.get("istoric")).not.toContain("Tura");
  });
  it("întreabă doar după ora planului", () => { noteaza([x(1), x(2, { start: Date.now() - 3600000 }), x(3, { stare: "fost" })]); expect(deIntrebat().map((y) => y.id)).toEqual([id(1)]); });
});

describe("intrarea", () => {
  it("biletul merge doar cu starea pornită de aici", async () => {
    const u = new URL(await adresaIntrarii("app", "/x")), stare = u.searchParams.get("state")!;
    expect(u.origin + u.pathname).toBe("https://ttr.quest/connect/map"); expect(u.searchParams.get("challenge")).toMatch(/^[\w-]{43}$/);
    expect(u.href).not.toContain((JSON.parse(local.get("contInceput")!) as { dovada: string }).dovada);
    await expect(terminaIntrarea("", { bilet: "a.b", stare: "alta" })).rejects.toThrow("nu a pornit de aici"); expect(cereri.length).toBe(0);
    raspunde = () => Response.json({ cheie: "k", nume: "Ana" });
    noteaza([x(1)]);
    expect(await terminaIntrarea("", { bilet: "a.b", stare })).toEqual({ inapoi: "/x" }); expect(contul()).toEqual({ cheie: "k", nume: "Ana" });
    await expect(terminaIntrarea("", { bilet: "a.b", stare })).rejects.toThrow("nu a pornit de aici");
  });
  it("spune când serverul nu are cheia lui TTR", async () => { const stare = new URL(await adresaIntrarii("web")).searchParams.get("state")!; raspunde = () => new Response("", { status: 503 }); await expect(terminaIntrarea("", { bilet: "a.b", stare })).rejects.toThrow("nu e pornită"); expect(contul()).toBeNull(); });
  it("butonul apare doar când serverul spune da, iar fără semnal rămâne cum era", async () => {
    const zice = (f: () => Response) => { vi.stubGlobal("fetch", async () => f()); return intreabaIntrarea(""); };
    expect(sePoateIntra()).toBe(false);
    // Un server mai vechi nu știe întrebarea.
    expect(await zice(() => new Response("", { status: 404 }))).toBe(false); expect(await zice(() => new Response("nu"))).toBe(false); expect(sePoateIntra()).toBe(false);
    expect(await zice(() => new Response("da"))).toBe(true); expect(await zice(() => { throw new TypeError("rețea"); })).toBe(false); expect(sePoateIntra()).toBe(true);
    vi.unstubAllGlobals(); vi.stubGlobal("localStorage", depozitLocal);
  });
  it("citește întoarcerea din aplicație și din pagină", () => {
    expect(dinIntoarcere("ttrharta://cont/a-_1.b/s_-1")).toEqual({ bilet: "a-_1.b", stare: "s_-1" }); expect(dinIntoarcere("https://x/cont.html#bilet=a.b&stare=s")).toEqual({ bilet: "a.b", stare: "s" });
    expect(dinIntoarcere("ttrharta://iesire/a/b/c")).toBeNull(); expect(dinIntoarcere("https://x/cont.html")).toBeNull();
  });
});

describe("sincronizarea", () => {
  it("fără cont nu pleacă nimic", async () => { noteaza([x(1)]); await sincronizeazaIstoricul(""); expect(cereri).toEqual([]); });
  it("trimite tot, în bucăți, apoi doar ce e nou", async () => {
    intrat(); noteaza(Array.from({ length: 130 }, (_, i) => x(i))); raspunde = () => Response.json({ nume: "Ana", istoric: [x(999, { stare: "fost" })] });
    await sincronizeazaIstoricul(""); expect(cereri.map((c) => (c.corp.pune as unknown[]).length)).toEqual([100, 30]); expect(JSON.stringify(cereri)).not.toContain("netrimis"); expect(istoricul().length).toBe(131);
    cereri.length = 0; await sincronizeazaIstoricul(""); expect(cereri.map((c) => (c.corp.pune as unknown[]).length)).toEqual([0]);
  });
  it("ce răspunzi în timpul trimiterii nu se pierde", async () => {
    intrat(); noteaza([x(1)]); raspunde = () => { if (cereri.length === 1) noteaza([x(1, { nr: 30, stare: "fost" })]); return Response.json({ nume: "Ana", istoric: [x(1)] }); };
    await sincronizeazaIstoricul(""); expect(istoricul()[0]!.stare).toBe("fost"); await sincronizeazaIstoricul(""); expect(cereri[1]!.corp.pune).toMatchObject([{ nr: 30, stare: "fost" }]);
  });
  it("la aceeași oră, serverul are ultimul cuvânt; una mai veche de acolo nu contează", async () => {
    intrat(); raspunde = () => Response.json({ nume: "Ana", istoric: [x(1, { nr: 30, nume: "Nou" }), x(2, { nr: 5, nume: "Vechi" })] });
    local.set("istoric", JSON.stringify([x(1, { nr: 30 }), x(2, { nr: 9 })])); await sincronizeazaIstoricul(""); expect(istoricul().map((y) => y.nume).sort()).toEqual(["Nou", "Tura 2"]);
  });
  it("cheia moartă scoate din cont, istoricul rămâne", async () => { intrat(); noteaza([x(1)]); raspunde = () => new Response("", { status: 401 }); await expect(sincronizeazaIstoricul("")).rejects.toThrow("Intră din nou"); expect(contul()).toBeNull(); expect(istoricul().length).toBe(1); });
  it("fără semnal nu se poate ieși, ca să nu se piardă răspunsuri", async () => { intrat(); noteaza([x(1)]); raspunde = () => { throw new TypeError("rețea"); }; await expect(iesiDinCont("")).rejects.toThrow(); expect(contul()).not.toBeNull(); expect(istoricul().length).toBe(1); });
  it("după ștergere, ieșirile de pe telefon nu umplu contul la loc", async () => { intrat(); noteaza([x(1)]); raspunde = () => new Response("{}"); await uitaContul(""); noteaza([x(1)]); expect(contul()).toBeNull(); expect(istoricul()).toEqual([]); });
});
