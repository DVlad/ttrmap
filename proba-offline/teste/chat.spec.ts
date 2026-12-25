import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { amCitit, chatul, curat, necitite, reincearca, schimbaMesaje, scrieMesaj, stergeMesaj, uitaChatul } from "../src/chat";
import { cuLinkuri } from "../src/convorbire";
import { secretNou } from "../src/loc";

// Un server cât trebuie: ține mesajele sigilate și dă ce e după `dupa`.
type Rand = { id: string; nr: number; ora: number; om: string; date: string | null };
const ID = "a".repeat(32), secret = secretNou(), ana = { om: "1".repeat(32), scriere: "A".repeat(44) }, dan = { om: "2".repeat(32), scriere: "D".repeat(44) };
let randuri: Rand[] = [], cereri: Record<string, unknown>[] = [], cod = 0, pagina = 200, pica = false;
/** Fiecare telefon are memoria lui. */
const memorii = new Map<string, Map<string, string>>();
let acum = "";
const pe = (cine: string) => { acum = cine; if (!memorii.has(cine)) memorii.set(cine, new Map()); };
const tura = (eu: typeof ana & { sef?: string }) => schimbaMesaje("http://x", secret, ID, eu);
const texte = () => chatul(ID).mesaje.map((x) => `${x.nume}: ${x.text}`);

beforeEach(() => {
  randuri = []; cereri = []; cod = 0; pagina = 200; pica = false; memorii.clear(); pe("ana");
  vi.stubGlobal("localStorage", { getItem: (k: string) => memorii.get(acum)!.get(k) ?? null, setItem: (k: string, v: string) => { memorii.get(acum)!.set(k, v); }, removeItem: (k: string) => { memorii.get(acum)!.delete(k); } });
  vi.stubGlobal("fetch", async (_: string, o: { body: string }) => {
    const c = JSON.parse(o.body) as { dupa: number; om?: string; sef?: string; pune?: { id: string; date: string }[]; sterge?: string[] };
    cereri.push(c as Record<string, unknown>);
    if (cod === 404 || (cod && c.pune)) return new Response(null, { status: cod });
    const nr = () => (randuri.length ? Math.max(...randuri.map((x) => x.nr)) : 100) + 1;
    for (const x of c.pune ?? []) if (!randuri.some((y) => y.id === x.id)) randuri.push({ id: x.id, nr: nr(), ora: Date.now(), om: c.om!, date: x.date });
    for (const m of c.sterge ?? []) { const x = randuri.find((y) => y.id === m && y.date); if (x && (c.sef || x.om === c.om)) Object.assign(x, { nr: nr(), date: null }); }
    // Serverul a scris, dar răspunsul nu a mai ajuns.
    if (pica) { pica = false; throw new TypeError("Failed to fetch"); }
    const l = randuri.filter((x) => x.nr > c.dupa).sort((a, b) => a.nr - b.nr).slice(0, pagina);
    return new Response(JSON.stringify({ ora: Date.now(), mai: l.length === pagina, mesaje: l }));
  });
});
afterEach(() => { vi.unstubAllGlobals(); });

describe("chatul ieșirii", () => {
  it("ce scrie unul citește celălalt, iar serverul vede doar mesaje sigilate", async () => {
    scrieMesaj(ID, "Ana", "Ne vedem la gară"); expect(chatul(ID).deTrimis).toHaveLength(1);
    expect(await tura(ana)).toBe(true);
    expect([chatul(ID).deTrimis, texte(), necitite(chatul(ID), ana.om)]).toEqual([[], ["Ana: Ne vedem la gară"], 0]);
    pe("dan"); await tura(dan);
    expect([texte(), necitite(chatul(ID), dan.om)]).toEqual([["Ana: Ne vedem la gară"], 1]);
    amCitit(ID); expect(necitite(chatul(ID), dan.om)).toBe(0);
    expect(JSON.stringify(cereri)).not.toMatch(/Ana|gară/);
    // Cine doar citește nu își spune nici codul.
    expect(Object.keys(cereri.at(-1)!).sort()).toEqual(["dupa", "id"]);
  });
  it("mesajul al cărui răspuns s-a pierdut nu apare de două ori", async () => {
    scrieMesaj(ID, "Ana", "Unu"); pica = true;
    await expect(tura(ana)).rejects.toThrow(); expect(chatul(ID).deTrimis).toHaveLength(1);
    await tura(ana); expect([texte(), chatul(ID).deTrimis, randuri.length]).toEqual([["Ana: Unu"], [], 1]);
  });
  it("ce se scrie cât e o cerere pe drum pleacă și el, în ordine", async () => {
    scrieMesaj(ID, "Ana", "Unu"); const p = tura(ana); scrieMesaj(ID, "Ana", "Doi"); await Promise.all([p, tura(ana)]);
    expect([texte(), chatul(ID).deTrimis]).toEqual([["Ana: Unu", "Ana: Doi"], []]);
  });
  it("șters la toți, și când pleacă abia mai târziu", async () => {
    scrieMesaj(ID, "Ana", "Greșit"); await tura(ana); pe("dan"); await tura(dan); expect(texte()).toHaveLength(1);
    pe("ana"); stergeMesaj(ID, randuri[0]!.id); expect(texte()).toEqual([]); await tura(ana); expect(chatul(ID).deSters).toEqual([]);
    pe("dan"); await tura(dan); expect(texte()).toEqual([]);
  });
  it("șters cât era pe drum, nu se întoarce", async () => {
    scrieMesaj(ID, "Ana", "Unu"); const m = chatul(ID).deTrimis[0]!.id, p = tura(ana); stergeMesaj(ID, m); await p;
    expect([texte(), chatul(ID).deTrimis, chatul(ID).deSters, randuri[0]!.date]).toEqual([[], [], [], null]);
  });
  it("ce nu primește serverul se oprește, iar cititul merge mai departe", async () => {
    pe("dan"); scrieMesaj(ID, "Dan", "Salut"); await tura(dan);
    pe("ana"); scrieMesaj(ID, "Ana", "Unu"); cod = 409; await tura(ana);
    expect([texte(), chatul(ID).deTrimis.map((x) => x.oprit)]).toEqual([["Dan: Salut"], [true]]);
    cod = 0; await tura(ana); expect(randuri).toHaveLength(1);
    reincearca(ID, chatul(ID).deTrimis[0]!.id); await tura(ana); expect(texte()).toEqual(["Dan: Salut", "Ana: Unu"]);
  });
  it("la 404 și la prea multe cereri mesajele rămân la rând", async () => {
    scrieMesaj(ID, "Ana", "Unu"); cod = 404; expect(await tura(ana)).toBe(false);
    cod = 429; await expect(tura(ana)).rejects.toThrow("prea multe"); expect(chatul(ID).deTrimis[0]!.oprit).toBeUndefined();
  });
  it("mesajele multe vin pe pagini, iar pe telefon rămân ultimele 300", async () => {
    pagina = 50; for (let i = 0; i < 320; i++) scrieMesaj(ID, "Ana", `m${i}`); await tura(ana);
    const t = texte(); expect([t.length, t[0], t.at(-1)]).toEqual([300, "Ana: m20", "Ana: m319"]);
  });
  it("un mesaj mutat la alt om sau stricat nu se vede", async () => {
    scrieMesaj(ID, "Ana", "Unu"); scrieMesaj(ID, "Ana", "Doi"); await tura(ana); randuri[0]!.om = dan.om;
    pe("dan"); await tura(dan); expect(texte()).toEqual(["Ana: Doi"]);
  });
  it("scoasă ieșirea, dispare și chatul", () => { scrieMesaj(ID, "Ana", "Unu"); uitaChatul(ID); expect(chatul(ID).deTrimis).toEqual([]); });
  it("curăță textul și face linkuri fără să lase HTML", () => {
    expect(curat("  a\u0000b\r\nc\u0007 ")).toBe("a b\nc"); expect(curat("x".repeat(2000))).toHaveLength(1000);
    expect(cuLinkuri(`vezi https://ttr.quest/a?b=1&c="x". <img src=x>`)).toBe(`vezi <a href="https://ttr.quest/a?b=1&#38;c=" target="_blank" rel="noopener noreferrer">https://ttr.quest/a?b=1&#38;c=</a>&#34;x&#34;. &#60;img src=x&#62;`);
    expect(cuLinkuri("javascript:alert(1)")).toBe("javascript:alert(1)");
  });
});
