import { metri, type Punct } from "./geo";
import type { Graf, Loc, Preferinte, Segment } from "./graf";
import { raport, type Raport } from "./raport";

/** Un capăt al drumului. `aici`: locul tău, care se caută din nou la fiecare calcul. */
export interface Capat { nume: string; lon: number; lat: number; aici?: boolean }
export type Mod = Preferinte["mod"];
export interface Varianta { mod: Mod; segment: Segment; r: Raport }
/** `de`, `la`: nicio potecă aproape de capătul acela. `rupt`: rețeaua de pe telefon nu le leagă. */
export type Lipsa = "de" | "la" | "rupt" | "aproape";

/** Cât poate fi poteca de departe de locul cerut. Restul se arată ca linie dreaptă. */
export const MAXIM = 1000;
export const NUME_MOD: Record<Mod, string> = { poteci: "Pe poteci", usor: "Mai ușor", scurt: "Cel mai scurt" };

/** Cele două capete pe aceeași rețea. Poteca cea mai apropiată poate fi o bucată ruptă de rest, de pe care nu ajungi nicăieri. */
export function capete(g: Graf, a: Capat, b: Capat): { de: Loc; la: Loc } | Lipsa {
  if (metri(a.lon, a.lat, b.lon, b.lat) < 30) return "aproape";
  const de = g.prindeToate(a.lon, a.lat, MAXIM), la = g.prindeToate(b.lon, b.lat, MAXIM);
  if (!de.size) return "de";
  if (!la.size) return "la";
  let bun: { de: Loc; la: Loc } | null = null;
  for (const [insula, x] of de) {
    const y = la.get(insula);
    if (y && (!bun || x.distanta + y.distanta < bun.de.distanta + bun.la.distanta)) bun = { de: x, la: y };
  }
  return bun ?? "rupt";
}

/** Cât din `a` trece și pe unde merge `b`, între 0 și 1. */
export function comun(a: Segment, b: Segment): number {
  const cheie = (p: Punct, q: Punct) => { const x = `${p.lon.toFixed(5)},${p.lat.toFixed(5)}`, y = `${q.lon.toFixed(5)},${q.lat.toFixed(5)}`; return x < y ? `${x};${y}` : `${y};${x}`; };
  const ale = new Set(b.puncte.slice(1).map((q, i) => cheie(b.puncte[i]!, q)));
  let tot = 0, la = 0;
  for (let i = 1; i < a.puncte.length; i++) { const p = a.puncte[i - 1]!, q = a.puncte[i]!, d = metri(p.lon, p.lat, q.lon, q.lat); tot += d; if (ale.has(cheie(p, q))) la += d; }
  return tot ? la / tot : 1;
}

export function leaga(...s: (Segment | null)[]): Segment {
  const r: Segment = { puncte: [], fel: [] };
  for (const x of s) {
    if (!x || x.puncte.length < 2) continue;
    // Capătul comun apare o singură dată.
    r.puncte.push(...(r.puncte.length ? x.puncte.slice(1) : x.puncte)); r.fel.push(...x.fel);
  }
  return r;
}

/**
 * Drumurile dintre două locuri, întâi cel după preferința omului. Unul care seamănă în proporție de 90% cu altul nu se mai arată.
 * `dreapta` face bucata de la locul cerut până la potecă și înapoi.
 */
export async function gaseste(g: Graf, a: Capat, b: Capat, pref: Preferinte, ritm: number, dreapta: (a: Punct, b: Punct) => Promise<Segment>): Promise<Varianta[] | Lipsa> {
  const c = capete(g, a, b);
  if (typeof c === "string") return c;
  const pana = async (x: Capat, l: Loc) => (l.distanta > 10 ? dreapta({ lon: x.lon, lat: x.lat, ele: 0 }, l.punct) : null);
  const inceput = await pana(a, c.de), i = await pana(b, c.la), sfarsit = i && { puncte: [...i.puncte].reverse(), fel: [...i.fel].reverse() };
  const o: Varianta[] = [];
  for (const mod of [pref.mod, ...(["poteci", "usor", "scurt"] as const).filter((x) => x !== pref.mod)]) {
    const s = g.ruta(c.de, c.la, { ...pref, mod });
    if (!s) return "rupt";
    if (o.some((v) => comun(s, v.segment) > 0.9)) continue;
    const segment = leaga(inceput, s, sfarsit);
    if (segment.puncte.length < 2) return "aproape";
    o.push({ mod, segment, r: raport(segment, ritm) });
  }
  return o;
}
