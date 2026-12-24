import { cumulat, trecePe, type Punct } from "./geo";
import type { NumeBrute } from "./nume";

/** Un vârf din public/nume.json. Lista are doar vârfurile din România. */
export interface Varf { nume: string; lon: number; lat: number; alt: number }
export const varfurileDin = (b: NumeBrute): Varf[] => (b.varf ?? []).map(([nume, x, y, alt]) => ({ nume, lon: x / 1e5, lat: y / 1e5, alt: alt ?? 0 }));

/** GPS-ul și locul din OpenStreetMap greșesc fiecare cu câțiva metri, iar crucea nu e mereu chiar pe vârf. */
const RAZA = 75;
/** Vârfurile pe care trece un drum. */
export function varfuriPe(p: readonly Punct[], l: readonly Varf[]): Varf[] {
  if (p.length < 2) return [];
  let v = Infinity, s = Infinity, e = -Infinity, n = -Infinity;
  for (const q of p) { v = Math.min(v, q.lon); e = Math.max(e, q.lon); s = Math.min(s, q.lat); n = Math.max(n, q.lat); }
  const M = 0.002, dist = cumulat(p);
  return l.filter((x) => x.lon > v - M && x.lon < e + M && x.lat > s - M && x.lat < n + M && trecePe(p, dist, x.lon, x.lat, RAZA).length > 0);
}

type Bbox = readonly [number, number, number, number];
/** Dreptunghiurile masivelor se suprapun: un vârf ține de cel mai mic în care intră, ca să fie numărat o singură dată. */
export function masivulLui<T extends { bbox: Bbox }>(v: { lon: number; lat: number }, l: readonly T[]): T | null {
  let bun: T | null = null, mic = Infinity;
  for (const m of l) { const [a, b, c, d] = m.bbox, s = (c - a) * (d - b); if (s < mic && v.lon > a && v.lon < c && v.lat > b && v.lat < d) { bun = m; mic = s; } }
  return bun;
}
export interface Atins extends Varf { cand: number }
/** Masivele în care ai măcar un vârf, cele mai pline întâi; vârfurile, de la cel mai înalt. */
export function colectia(atinse: readonly Atins[], toate: readonly Varf[], masive: readonly { nume: string; bbox: Bbox }[]): { nume: string; din: number; varfuri: Atins[] }[] {
  const cheie = (v: Varf) => `${v.nume}|${v.lon}|${v.lat}`, ale = new Map<string, Atins>();
  // Prima dată când ai ajuns.
  for (const v of atinse) { const k = cheie(v), x = ale.get(k); if (!x || v.cand < x.cand) ale.set(k, v); }
  const o = new Map<string, { nume: string; din: number; varfuri: Atins[] }>();
  for (const v of ale.values()) { const nume = masivulLui(v, masive)?.nume ?? "Alte locuri", g = o.get(nume) ?? { nume, din: 0, varfuri: [] }; g.varfuri.push(v); o.set(nume, g); }
  for (const v of toate) { const g = o.get(masivulLui(v, masive)?.nume ?? "Alte locuri"); if (g) g.din++; }
  return [...o.values()].map((g) => ({ ...g, varfuri: g.varfuri.sort((a, b) => b.alt - a.alt) })).sort((a, b) => b.varfuri.length - a.varfuri.length);
}
