import { cereIesire, omNou } from "./iesire";
import { desface, sigileaza } from "./loc";

// Chatul unei ieșiri: ce e ținut pe telefon și schimbul cu serverul, pentru aplicație și pentru pagina din link. Ecranul e în src/convorbire.ts.
// Ce scrii intră întâi aici și pleacă la server când e semnal.

export interface Mesaj { id: string; nr: number; ora: number; om: string; nume: string; text: string }
/** `oprit`: serverul nu l-a primit și nu are rost să mai încercăm singuri. */
export interface DeTrimis { id: string; ora: number; nume: string; text: string; oprit?: boolean }
export interface Chat {
  /** Până unde am luat și până unde a citit omul. */
  nr: number; citit: number;
  mesaje: Mesaj[]; deTrimis: DeTrimis[]; deSters: string[];
  /** Cum s-a semnat ultima dată. */
  nume?: string;
}
/** Cine sunt eu în ieșire. `sef`: codul ieșirii, doar la organizator. */
export interface EuChat { om: string; scriere: string; sef?: string }
export const MAX_TEXT = 1000;
/** Câte rămân pe telefon. */
const TINUTE = 300;

const cheie = (id: string) => `chat-${id}`;
/** Într-o fereastră privată sau cu memoria plină, chatul merge cât e pagina deschisă. */
const nescrise = new Map<string, Chat>();
export function chatul(id: string): Chat {
  const gol: Chat = { nr: 0, citit: 0, mesaje: [], deTrimis: [], deSters: [] };
  try { return nescrise.get(id) ?? { ...gol, ...(JSON.parse(localStorage.getItem(cheie(id)) ?? "{}") as Partial<Chat>) }; } catch { return gol; }
}
/** Citește și scrie dintr-o mișcare: aceeași ieșire poate fi deschisă în două taburi. */
function schimba(id: string, f: (c: Chat) => Partial<Chat>) {
  const c = chatul(id), n = { ...c, ...f(c) };
  try { localStorage.setItem(cheie(id), JSON.stringify(n)); nescrise.delete(id); } catch { nescrise.set(id, n); }
}
export function uitaChatul(id: string) { nescrise.delete(id); try { localStorage.removeItem(cheie(id)); } catch { /* fereastră privată */ } }

/** Fără caractere de control, care ar umfla mesajul peste cât primește serverul. */
export const curat = (s: string) => s.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ").trim().slice(0, MAX_TEXT);
export function scrieMesaj(id: string, nume: string, text: string) {
  schimba(id, (c) => ({ nume, deTrimis: [...c.deTrimis, { id: omNou(), ora: Date.now(), nume, text }] }));
}
export const reincearca = (id: string, mesaj: string) => schimba(id, (c) => ({ deTrimis: c.deTrimis.map((x) => (x.id === mesaj ? { id: x.id, ora: x.ora, nume: x.nume, text: x.text } : x)) }));
/** Și unul care pare netrimis poate fi deja la server, dacă s-a pierdut răspunsul. */
export const stergeMesaj = (id: string, mesaj: string) =>
  schimba(id, (c) => ({ mesaje: c.mesaje.filter((x) => x.id !== mesaj), deTrimis: c.deTrimis.filter((x) => x.id !== mesaj), deSters: [...c.deSters.filter((x) => x !== mesaj), mesaj] }));
export const amCitit = (id: string) => { const c = chatul(id); if (c.nr > c.citit) schimba(id, () => ({ citit: c.nr })); };
export const necitite = (c: Chat, om: string) => c.mesaje.filter((x) => x.nr > c.citit && x.om !== om).length;
export const areDeTrimis = (c: Chat) => c.deSters.length > 0 || c.deTrimis.some((x) => !x.oprit);

const bun = (x: unknown): x is { nume: string; text: string } => { const m = x as Mesaj; return !!m && typeof m.nume === "string" && m.nume.length <= 40 && typeof m.text === "string" && !!m.text.trim() && m.text.length <= MAX_TEXT; };
const inMers = new Map<string, Promise<boolean>>();
/** Trimite ce e la rând și ia ce e nou. `false`: ieșirea nu e (încă) pe server sau a expirat. */
export function schimbaMesaje(radacina: string, secret: string, id: string, eu: EuChat): Promise<boolean> {
  const p = inMers.get(id) ?? tura(radacina, secret, id, eu).finally(() => inMers.delete(id));
  inMers.set(id, p);
  return p;
}
async function tura(radacina: string, secret: string, id: string, eu: EuChat): Promise<boolean> {
  for (let mai = true; mai || areDeTrimis(chatul(id)); ) {
    const c = chatul(id), trimit = c.deTrimis.filter((x) => !x.oprit).slice(0, 10), sterge = c.deSters.slice(0, 10), plecate = new Set(trimit.map((x) => x.id));
    const pune = await Promise.all(trimit.map(async (x) => ({ id: x.id, date: await sigileaza(secret, `mesaj:${eu.om}:${x.id}`, { nume: x.nume, text: x.text }) })));
    const r = await cereIesire(radacina, "chat", { id, dupa: c.nr, ...(pune.length || sterge.length ? { om: eu.om, scriere: eu.scriere, sef: eu.sef, pune, sterge } : {}) });
    if (r.status === 404) return false;
    if ([400, 403, 409].includes(r.status) && (pune.length || sterge.length)) {
      // Ce nu primește serverul nu are voie să oprească și cititul.
      schimba(id, (x) => ({ deTrimis: x.deTrimis.map((y) => (plecate.has(y.id) ? { ...y, oprit: true } : y)), deSters: x.deSters.filter((y) => !sterge.includes(y)) }));
      continue;
    }
    if (!r.ok) throw new Error(r.status === 429 ? "Sunt prea multe mesaje deodată. Încerc din nou singur." : `Chatul nu răspunde (${r.status}). Încerc din nou singur.`);
    const j = (await r.json()) as { mai: boolean; mesaje: { id: string; nr: number; ora: number; om: string; date: string | null }[] };
    // Un mesaj stricat nu trebuie să le ascundă pe celelalte.
    const noi = await Promise.all(j.mesaje.map(async ({ id: m, nr, ora, om, date }): Promise<Mesaj | null> => {
      try { const x = date ? await desface<unknown>(secret, `mesaj:${om}:${m}`, date) : null; return bun(x) ? { id: m, nr, ora, om, nume: x.nume, text: x.text } : null; } catch { return null; }
    }));
    schimba(id, (x) => {
      const schimbate = new Set(j.mesaje.map((y) => y.id)), sterse = new Set([...x.deSters, ...sterge]);
      return {
        nr: Math.max(x.nr, ...j.mesaje.map((y) => y.nr)),
        mesaje: [...x.mesaje.filter((y) => !schimbate.has(y.id)), ...noi.filter((y) => !!y && !sterse.has(y.id)) as Mesaj[]].sort((a, b) => a.nr - b.nr).slice(-TINUTE),
        deTrimis: x.deTrimis.filter((y) => !plecate.has(y.id)), deSters: x.deSters.filter((y) => !sterge.includes(y)),
      };
    });
    mai = j.mai;
  }
  return true;
}
