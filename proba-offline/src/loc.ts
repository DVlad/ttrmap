import { metri, type Punct } from "./geo";
import type { Raport } from "./raport";

// Locul văzut de cei de acasă: ce au în comun aplicația și pagina lor. Înțelegerea e în rapoarte/LOCURI.md,
// iar partea care rulează cu ecranul stins, cu aceleași reguli, în native/Distribuire.java.

/** „iesire”, `raspuns:` și `mesaj:` sunt ale ieșirilor de grup (src/iesire.ts, src/chat.ts), sigilate la fel. */
export type Fel = "viu" | "traseu" | "iesire" | `raspuns:${string}` | `mesaj:${string}`;
export interface Viu { t: number; lon: number; lat: number; p: number; b: number; gata: boolean; u: number[] }
export interface TraseuTrimis { om: string; nume: string; inceput: number; p: number[]; alt: number[]; timp: number[] }

/** Un secret e bun doar în forma în care l-am făcut: altfel linkul e tăiat sau lipit greșit. */
export const eSecret = (s: string) => /^[A-Za-z0-9_-]{22}$/.test(s);
const cod = new TextEncoder(), decod = new TextDecoder();
function base64(o: Uint8Array): string { let s = ""; for (const x of o) s += String.fromCharCode(x); return btoa(s); }
const dinBase64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
/** 128 de biți la întâmplare: nu se ghicește. */
export const secretNou = () => base64(crypto.getRandomValues(new Uint8Array(16))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const amprenta = async (t: string) => new Uint8Array(await crypto.subtle.digest("SHA-256", cod.encode(t)));
export const idLoc = async (secret: string) => [...await amprenta(`ttr-loc-id:${secret}`)].slice(0, 16).map((x) => x.toString(16).padStart(2, "0")).join("");
const cheie = async (secret: string) => crypto.subtle.importKey("raw", await amprenta(`ttr-loc-cheie:${secret}`), "AES-GCM", false, ["encrypt", "decrypt"]);

export async function sigileaza(secret: string, fel: Fel, v: object): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const c = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: cod.encode(fel) }, await cheie(secret), cod.encode(JSON.stringify(v))));
  const o = new Uint8Array(12 + c.length); o.set(iv); o.set(c, 12);
  return base64(o);
}
export async function desface<T>(secret: string, fel: Fel, s: string): Promise<T> {
  const o = dinBase64(s);
  return JSON.parse(decod.decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: o.slice(0, 12), additionalData: cod.encode(fel) }, await cheie(secret), o.slice(12)))) as T;
}

const E5 = 1e5;
export function strange(p: readonly { lon: number; lat: number }[]): number[] {
  const o: number[] = [];
  let x = 0, y = 0;
  for (const q of p) { const a = Math.round(q.lon * E5), b = Math.round(q.lat * E5); o.push(a - x, b - y); x = a; y = b; }
  return o;
}
export function desfaLinia(l: readonly number[]): Punct[] {
  const o: Punct[] = [];
  let x = 0, y = 0;
  for (let i = 0; i + 1 < l.length; i += 2) { x += l[i]!; y += l[i + 1]!; o.push({ lon: x / E5, lat: y / E5, ele: 0 }); }
  return o;
}

/** Urma, mereu destul de scurtă ca să treacă și pe semnal slab: când se umple, păstrează un punct din două și le rărește. */
export class UrmaScurta {
  static readonly MAX = 400;
  puncte: { lon: number; lat: number }[] = [];
  private pas = 15;
  adauga(lon: number, lat: number, precizie: number) {
    const u = this.puncte[this.puncte.length - 1];
    if (precizie > 50 || (u && metri(u.lon, u.lat, lon, lat) < this.pas)) return;
    this.puncte.push({ lon, lat });
    if (this.puncte.length > UrmaScurta.MAX) { this.puncte = this.puncte.filter((_, i) => i % 2 === 0); this.pas *= 2; }
  }
}

/** Traseul ales, cu cel mult `max` puncte. Altitudinea și timpul rămân, ca pagina să poată spune cât mai ai. */
export function deTrimis(om: string, nume: string, inceput: number, r: Raport | null, max = 400): TraseuTrimis {
  if (!r) return { om, nume, inceput, p: [], alt: [], timp: [] };
  let ales = r.puncte.map((_, i) => i);
  for (let prag = 5; ales.length > max; prag *= 1.6) ales = subtiaza(r.puncte, prag);
  return { om, nume, inceput, p: strange(ales.map((i) => r.puncte[i]!)), alt: ales.map((i) => Math.round(r.alt[i]!)), timp: ales.map((i) => Math.round(r.timp[i]!)) };
}
/** Douglas-Peucker, fără recursie: indicii punctelor care țin forma la cel mult `prag` metri. */
function subtiaza(p: readonly Punct[], prag: number): number[] {
  const tine = new Set([0, p.length - 1]), rest: [number, number][] = [[0, p.length - 1]];
  for (let b; (b = rest.pop()); ) {
    const [i, j] = b;
    let max = prag, la = -1;
    for (let k = i + 1; k < j; k++) { const d = departe(p[k]!, p[i]!, p[j]!); if (d > max) { max = d; la = k; } }
    if (la >= 0) { tine.add(la); rest.push([i, la], [la, j]); }
  }
  return [...tine].sort((a, b) => a - b);
}
function departe(q: Punct, a: Punct, b: Punct): number {
  const bx = metri(a.lon, q.lat, b.lon, q.lat) * Math.sign(b.lon - a.lon), by = metri(q.lon, a.lat, q.lon, b.lat) * Math.sign(b.lat - a.lat);
  const px = metri(a.lon, q.lat, q.lon, q.lat) * Math.sign(q.lon - a.lon), py = metri(q.lon, a.lat, q.lon, q.lat) * Math.sign(q.lat - a.lat);
  const l2 = bx * bx + by * by, t = l2 ? Math.max(0, Math.min(1, (px * bx + py * by) / l2)) : 0;
  return Math.hypot(px - bx * t, py - by * t);
}

/** Cu termen: pe munte o cerere poate rămâne agățată minute în șir. */
export const cereLoc = (radacina: string, cale: "scrie" | "vezi" | "opreste", corp: object) => cereLa(radacina, `loc/${cale}`, corp);
export async function cereLa(radacina: string, cale: string, corp: object): Promise<Response> {
  return fetch(`${radacina}/api/${cale}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corp), cache: "no-store", credentials: "omit", signal: AbortSignal.timeout(20000) });
}
