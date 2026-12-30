import type { Ce, Iesire, Sport } from "./iesire";
import { cereLa, secretNou } from "./loc";

// Istoricul ieșirilor și contul TTR, pentru aplicație și pentru paginile din browser. Înțelegerea cu serverul și cu TTR e în rapoarte/CONTURI.md.
// Istoricul se scrie mereu întâi aici; cu cont, pleacă și la server.

export const TTR = "https://ttr.quest";
/** `vin`: a spus că vine și nu știm încă dacă a fost. `nu`: scoasă din istoric; rămâne doar semnul, ca alt telefon să nu o pună la loc. */
export type Stare = "vin" | "fost" | "nu";
export interface Intrare { id: string; nr: number; stare: Stare; nume: string; start: number; sport: Sport | ""; lungime: number; urcare: number; minute: number; organizator: boolean }
type Tinuta = Intrare & { netrimis?: boolean };
export interface Cont { cheie: string; nume: string }

function citeste<T>(k: string): T | null { try { return JSON.parse(localStorage.getItem(k) ?? "null") as T | null; } catch { return null; } }
const scrie = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* fereastră privată */ } };
const toate = () => citeste<Tinuta[]>("istoric") ?? [];
export const contul = () => citeste<Cont>("cont");
export const istoricul = (): Intrare[] => toate().filter((x) => x.stare !== "nu").sort((a, b) => b.start - a.start);
export const intrarea = (id: string): Intrare | null => toate().find((x) => x.id === id) ?? null;
export const areNetrimise = () => toate().some((x) => x.netrimis);
/** După ora planului; la plecare nu are rost să întrebăm. */
export const sAIncheiat = (x: { start: number; minute: number }, acum = Date.now()) => acum > x.start + Math.max(60, x.minute) * 60000;
export const deIntrebat = (acum = Date.now()) => istoricul().filter((x) => x.stare === "vin" && sAIncheiat(x, acum));

export function dinIesire(id: string, d: Iesire, eu: { ce: Ce | null; nr: number; fost?: boolean }, organizator: boolean): Intrare | null {
  if (!eu.ce || eu.nr <= 0) return null;
  const p = d.planuri[d.ales]!, stare: Stare = d.anulata || eu.ce === "nu" || eu.fost === false ? "nu" : eu.fost ? "fost" : "vin";
  return { id, nr: eu.nr, stare, nume: d.nume, start: d.start, sport: d.sport, lungime: Math.round(p.lungime), urcare: Math.max(0, Math.round(p.urcare)), minute: Math.max(0, Math.round(p.minute)), organizator };
}
const CAMPURI = ["nr", "stare", "nume", "start", "sport", "lungime", "urcare", "minute", "organizator"] as const;
const goala = (x: Intrare): Intrare => (x.stare === "nu" ? { ...x, nume: "", start: 0, sport: "", lungime: 0, urcare: 0, minute: 0, organizator: false } : x);
/** Un răspuns mai vechi decât cel știut, poate de pe alt telefon, nu schimbă nimic. */
export function noteaza(l: readonly (Intrare | null)[]) {
  const t = toate();
  let schimbat = false;
  for (const y of l) {
    if (!y) continue;
    const x = goala(y), i = t.findIndex((z) => z.id === x.id), v = t[i];
    if (v ? x.nr < v.nr || CAMPURI.every((c) => v[c] === x[c]) : x.stare === "nu") continue;
    if (v) t[i] = { ...x, netrimis: true }; else t.push({ ...x, netrimis: true });
    schimbat = true;
  }
  if (schimbat) scrie("istoric", t);
}
export function raspundeIstoricul(id: string, fost: boolean) {
  const x = intrarea(id);
  if (x) noteaza([{ ...x, stare: fost ? "fost" : "nu", nr: Math.max(Date.now(), x.nr + 1) }]);
}

// ---------- contul ----------
interface Inceputa { dovada: string; stare: string; inapoi: string }
const b64url = (o: Uint8Array) => btoa(String.fromCharCode(...o)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
/** Dacă serverul are cheia lui TTR. Până atunci butonul nu apare, fiindcă ar duce la o pagină care nu există. */
export const sePoateIntra = () => citeste<boolean>("contPornit") === true;
/** `true` dacă s-a schimbat ceva față de ultima dată. Fără semnal rămâne ce știam. */
export async function intreabaIntrarea(radacina: string): Promise<boolean> {
  if (contul()) return false;
  const inainte = sePoateIntra();
  try {
    const r = await fetch(`${radacina}/api/cont`, { cache: "no-store", credentials: "omit", signal: AbortSignal.timeout(20000) });
    if (r.ok) scrie("contPornit", (await r.text()) === "da");
  } catch { /* data viitoare */ }
  return inainte !== sePoateIntra();
}
/** Adresa din TTR unde omul spune da. `inapoi`: pagina în care se întoarce, doar în browser. */
export async function adresaIntrarii(spre: "app" | "web", inapoi = ""): Promise<string> {
  const dovada = b64url(crypto.getRandomValues(new Uint8Array(32))), stare = secretNou();
  const provocare = b64url(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(dovada))));
  localStorage.setItem("contInceput", JSON.stringify({ dovada, stare, inapoi } satisfies Inceputa));
  return `${TTR}/connect/map?challenge=${provocare}&state=${stare}&target=${spre}`;
}
/** `ttrharta://cont/BILET/STARE` din aplicație sau `cont.html#bilet=…&stare=…` din browser. */
export function dinIntoarcere(s: string): { bilet: string; stare: string } | null {
  const m = /^ttrharta:\/\/cont\/([\w.-]+)\/([\w-]+)$/.exec(s) ?? /#bilet=([\w.-]+)&stare=([\w-]+)$/.exec(s);
  return m ? { bilet: m[1]!, stare: m[2]! } : null;
}
export async function terminaIntrarea(radacina: string, { bilet, stare }: { bilet: string; stare: string }): Promise<{ inapoi: string }> {
  const i = citeste<Inceputa>("contInceput");
  // Altfel cineva te-ar putea băga, printr-un link, în contul lui.
  if (!i || i.stare !== stare) throw new Error("Intrarea nu a pornit de aici. Apasă din nou „Intră cu TTR”.");
  const r = await cereLa(radacina, "cont/intra", { bilet, dovada: i.dovada });
  if (!r.ok) throw new Error(r.status === 410 ? "Contul TTR a fost șters." : r.status === 503 ? "Intrarea cu TTR nu e pornită încă." : r.status === 401 ? "A trecut prea mult timp. Apasă din nou „Intră cu TTR”." : `Nu am putut intra (${r.status}). Încearcă din nou.`);
  const { cheie, nume } = (await r.json()) as Cont;
  localStorage.removeItem("contInceput");
  scrie("cont", { cheie, nume });
  // Ce era doar pe telefon intră în cont.
  scrie("istoric", toate().map((x) => ({ ...x, netrimis: true })));
  return { inapoi: i.inapoi };
}

let merge: Promise<void> | null = null;
/** Trimite ce e la rând și ia ce s-a schimbat pe alte telefoane. Fără cont nu face nimic. */
export const sincronizeazaIstoricul = (radacina: string) => (merge ??= (async () => {
  for (let mai = true; mai; ) {
    const c = contul();
    if (!c) return;
    const pune = toate().filter((x) => x.netrimis).slice(0, 100);
    const r = await cereLa(radacina, "cont/istoric", { cheie: c.cheie, pune: pune.map(({ netrimis: _, ...x }) => x) });
    // Între timp omul putea ieși din cont.
    if (contul()?.cheie !== c.cheie) return;
    if (r.status === 401) { localStorage.removeItem("cont"); throw new Error("Ai ieșit din contul TTR. Intră din nou ca să îți ții istoricul."); }
    if (!r.ok) throw new Error(r.status === 429 ? "Istoricul din cont e plin sau ai încercat prea des." : `Istoricul nu a ajuns la server (${r.status}).`);
    const j = (await r.json()) as { nume: string; istoric: Intrare[] };
    const trimise = new Map(pune.map((x) => [x.id, x.nr])), t = new Map(toate().map((x) => [x.id, x.netrimis && trimise.get(x.id) === x.nr ? { ...x, netrimis: false } : x]));
    for (const x of j.istoric) { const v = t.get(x.id); if (!v || (!v.netrimis && x.nr >= v.nr) || x.nr > v.nr) t.set(x.id, x); }
    scrie("istoric", [...t.values()]); scrie("cont", { ...c, nume: j.nume });
    mai = pune.length === 100;
  }
})().finally(() => { merge = null; }));

/** Filmul după care e făcut un traseu 3D. Serverul îl dă doar administratorilor; la ceilalți, ca și fără semnal, e null. */
export async function filmul(radacina: string, traseu: string): Promise<string | null> {
  const c = contul();
  if (!c) return null;
  try {
    const r = await cereLa(radacina, "cont/film", { cheie: c.cheie, traseu });
    return r.ok ? ((await r.json()) as { video: string }).video : null;
  } catch { return null; }
}

export async function iesiDinCont(radacina: string) {
  const c = contul();
  if (!c) return;
  // Ce nu a ajuns încă la server s-ar pierde.
  await sincronizeazaIstoricul(radacina);
  await cereLa(radacina, "cont/iesi", { cheie: c.cheie }).catch(() => {});
  localStorage.removeItem("cont"); localStorage.removeItem("istoric");
}
/** Șterge contul din hartă, cu istoricul de peste tot. Contul TTR rămâne. */
export async function uitaContul(radacina: string) {
  const c = contul();
  if (!c) return;
  const r = await cereLa(radacina, "cont/uita", { cheie: c.cheie });
  if (!r.ok && r.status !== 401) throw new Error(`Nu am putut șterge (${r.status}). Încearcă din nou.`);
  localStorage.removeItem("cont");
  // Ieșirile de pe telefon nu au voie să umple istoricul la loc.
  const acum = Date.now();
  scrie("istoric", toate().map((x) => goala({ ...x, stare: "nu", nr: Math.max(acum, x.nr + 1) })));
}

/** Cine sunt eu într-o ieșire deschisă din browser. Rămâne acolo, ca să mă pot răzgândi. */
export interface Eu { om: string; scriere: string; nr: number; nume: string; ce: Ce | null; fost?: boolean; secret?: string }
export const euIn = (id: string) => citeste<Eu>(`iesire-${id}`);
export const tineMinteEu = (id: string, eu: Eu) => scrie(`iesire-${id}`, eu);
