// Terenul: relieful Copernicus (30 m) netezit, adus la cota potecii și tăiat după ea, plus denivelările mici inventate.
import { bucata, HAURI, PERETI as ZIDURI } from "./reteta";
import { traseu as date } from "./traseu";

const oct = (b: string) => { const s = atob(b), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new Int16Array(u.buffer); };
export const E0 = date.e0;
/** Din metrii scenei în [lon, lat]. */
export const inLume = (x: number, z: number): [number, number] => [date.origine[0] + x / (111320 * Math.cos((date.origine[1] * Math.PI) / 180)), date.origine[1] - z / 111320];
export const SAT = { departe: `data:image/jpeg;base64,${date.satF}`, aproape: `data:image/jpeg;base64,${date.satN}` };
export const FAR = { half: date.far.half, n: date.far.n, cx: date.far.cx, h: Float32Array.from(oct(date.far.d), (v) => v / 4) };
const near = { half: date.near.half, n: date.near.n, h: Float32Array.from(oct(date.near.d), (v) => v / 10) };
export const COPACI = (() => { const a = oct(date.copaci); return Array.from({ length: a.length / 3 }, (_, i) => ({ x: a[i * 3]! / 10, z: a[i * 3 + 1]! / 10, h: a[i * 3 + 2]! / 10 })); })();

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const smooth = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
const hash = (x: number, y: number) => { let h = (x * 374761393 + y * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export function zgomot(x: number, y: number) {
  const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f *= f * (3 - 2 * f); g *= g * (3 - 2 * g);
  return lerp(lerp(hash(i, j), hash(i + 1, j), f), lerp(hash(i, j + 1), hash(i + 1, j + 1), f), g) * 2 - 1;
}
export const fbm = (x: number, y: number, n = 4) => { let s = 0, a = 0.5, k = 1; for (let i = 0; i < n; i++) { s += a * zgomot(x * k + i * 17.3, y * k - i * 9.1); a *= 0.5; k *= 2.03; } return s; };

function retea(g: { half: number; n: number; h: Float32Array }, x: number, z: number, cx = 0) {
  const p = ((x - cx + g.half) / (2 * g.half)) * (g.n - 1), q = ((z + g.half) / (2 * g.half)) * (g.n - 1);
  const i = clamp(Math.floor(p), 1, g.n - 3), j = clamp(Math.floor(q), 1, g.n - 3), f = clamp(p - i, 0, 1), k = clamp(q - j, 0, 1);
  const c = (a: number, b: number, d: number, e: number, t: number) => b + 0.5 * t * (d - a + t * (2 * a - 5 * b + 4 * d - e + t * (3 * (b - d) + e - a)));
  const r = (m: number) => { const o = (j + m) * g.n + i; return c(g.h[o - 1]!, g.h[o]!, g.h[o + 1]!, g.h[o + 2]!, f); };
  return c(r(-1), r(0), r(1), r(2), k);
}
export const departe = (x: number, z: number) => retea(FAR, x, z, FAR.cx);

// ---------- poteca ----------
export interface Punct { x: number; y: number; z: number; tx: number; tz: number; /** +1 dacă muntele e pe stânga mersului */ sus: number }
const PAS = 0.5;
export const S_MIN = -date.s0;
const PUNCTE: Punct[] = [];
{
  const a = oct(date.poteca), n = a.length / 3, P = (i: number, k: number) => a[clamp(i, 0, n - 1) * 3 + k]! / 10;
  for (let s = 0; s <= (n - 1) * 2; s += PAS) {
    const i = Math.floor(s / 2), t = s / 2 - i;
    const v = [0, 1, 2].map((k) => { const [p, q, r, w] = [P(i - 1, k), P(i, k), P(i + 1, k), P(i + 2, k)]; return q + 0.5 * t * (r - p + t * (2 * p - 5 * q + 4 * r - w + t * (3 * (q - r) + w - p))); });
    PUNCTE.push({ x: v[0]!, z: v[1]!, y: v[2]!, tx: 0, tz: 0, sus: 1 });
  }
  PUNCTE.forEach((p, i) => { const a = PUNCTE[Math.max(0, i - 3)]!, b = PUNCTE[Math.min(PUNCTE.length - 1, i + 3)]!, l = Math.hypot(b.x - a.x, b.z - a.z) || 1; p.tx = (b.x - a.x) / l; p.tz = (b.z - a.z) / l; });
  // muntele e la stânga (nord) la dus, la dreapta pe bucata care se întoarce
  const st = PUNCTE.map((p) => { const d = 14; return retea(near, p.x + p.tz * d, p.z - p.tx * d) - retea(near, p.x - p.tz * d, p.z + p.tx * d); });
  PUNCTE.forEach((p, i) => { let m = 0; for (let k = Math.max(0, i - 16); k <= Math.min(st.length - 1, i + 16); k++) m += st[k]!; p.sus = m >= 0 ? 1 : -1; });
}
export const S_MAX = S_MIN + (PUNCTE.length - 1) * PAS;
export function punct(s: number): Punct {
  const v = clamp((s - S_MIN) / PAS, 0, PUNCTE.length - 1.001), i = Math.floor(v), k = v - i, a = PUNCTE[i]!, b = PUNCTE[i + 1]!;
  return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), z: lerp(a.z, b.z, k), tx: lerp(a.tx, b.tx, k), tz: lerp(a.tz, b.tz, k), sus: k < 0.5 ? a.sus : b.sus };
}
/** Un loc lângă potecă: `lat` metri spre munte (+) sau spre vale (−). */
export function langa(s: number, lat: number) { const p = punct(s), k = lat * p.sus; return { x: p.x + p.tz * k, z: p.z - p.tx * k, p }; }

const CEL = 8, grila = new Map<number, number[]>(), cheie = (i: number, j: number) => i * 4096 + j;
PUNCTE.forEach((p, i) => { const k = cheie(Math.floor(p.x / CEL), Math.floor(p.z / CEL)); grila.get(k)?.push(i) ?? grila.set(k, [i]); });
/** Cel mai apropiat punct al potecii, până la 24 m; `lat` cu semn, ca la `langa`. */
export function aproape(x: number, z: number): { d: number; s: number; lat: number; y: number } | null {
  const ci = Math.floor(x / CEL), cj = Math.floor(z / CEL); let bun = -1, d2 = 24 * 24;
  for (let i = ci - 3; i <= ci + 3; i++) for (let j = cj - 3; j <= cj + 3; j++) for (const q of grila.get(cheie(i, j)) ?? []) { const p = PUNCTE[q]!, e = (p.x - x) ** 2 + (p.z - z) ** 2; if (e < d2) { d2 = e; bun = q; } }
  if (bun < 0) return null;
  const p = PUNCTE[bun]!, along = (x - p.x) * p.tx + (z - p.z) * p.tz, d = Math.sqrt(d2), lat = ((x - p.x) * p.tz - (z - p.z) * p.tx) * p.sus;
  return { d, s: S_MIN + bun * PAS + clamp(along, -PAS / 2, PAS / 2), lat, y: p.y };
}

/** Ca `aproape`, dar oricât de departe și mai din topor (din 4 în 4 m). */
const RARE = PUNCTE.map((p, i) => ({ p, s: S_MIN + i * PAS })).filter((_, i) => i % 8 === 0);
function depanat(x: number, z: number) { let bun = RARE[0]!, d2 = 1e12; for (const q of RARE) { const e = (q.p.x - x) ** 2 + (q.p.z - z) ** 2; if (e < d2) { d2 = e; bun = q; } } const { p } = bun; return { d: Math.sqrt(d2), s: bun.s, lat: ((x - p.x) * p.tz - (z - p.z) * p.tx) * p.sus }; }
/** Pereții văzuți în video, pe care relieful de 30 m îi netezește: [s de la, până la, laterala piciorului, cât de înalt]. */
interface Perete { p: { x: number; z: number; nx: number; nz: number; t: number }[]; h: number }
const PERETI: Perete[] = ZIDURI.map(([a, b, lat, h]) => {
  const n = Math.round((b - a) / 3), brut = Array.from({ length: n + 1 }, (_, i) => langa(a + ((b - a) * i) / n, lat)), sus = punct((a + b) / 2).sus;
  const m = brut.map((_, i) => { let x = 0, z = 0, w = 0; for (let k = -6; k <= 6; k++) { const q = brut[clamp(i + k, 0, n)]!; x += q.x; z += q.z; w++; } return { x: x / w, z: z / w }; });
  return { h, p: m.map((q, i) => { const u = m[Math.max(0, i - 1)]!, v = m[Math.min(n, i + 1)]!, l = Math.hypot(v.x - u.x, v.z - u.z) || 1; return { ...q, nx: ((v.z - u.z) / l) * sus, nz: (-(v.x - u.x) / l) * sus, t: i / n }; }) };
});
/** Cât de adânc în munte e locul față de piciorul peretelui (m) și cât de înalt e peretele acolo. */
function peretele({ p, h }: Perete, x: number, z: number) {
  let d2 = 3600, t = 0, lat = -99;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i]!, b = p[i + 1]!, ux = b.x - a.x, uz = b.z - a.z, k = clamp(((x - a.x) * ux + (z - a.z) * uz) / (ux * ux + uz * uz), 0, 1), dx = x - a.x - ux * k, dz = z - a.z - uz * k, e = dx * dx + dz * dz;
    if (e < d2) { d2 = e; t = lerp(a.t, b.t, k); const sn = dx * lerp(a.nx, b.nx, k) + dz * lerp(a.nz, b.nz, k); lat = Math.sign(sn) * Math.sqrt(e); }
  }
  if (lat < -20) return null;
  return { d: lat - 4 * zgomot(x * 0.09, z * 0.09) - 1.8 * zgomot(x * 0.3, z * 0.3), cat: h * smooth(0, 0.28, t) * (1 - smooth(0.72, 1, t)) * (0.85 + 0.35 * zgomot(x * 0.06, z * 0.06)) };
}

// ---------- hăurile de sub zonele cu lanț ----------
const hauri = HAURI.map(([de, la, buza, h, panta, stanca, ravena]) => ({ de, la, buza, h, panta, stanca, ravena,
  linie: PUNCTE.map((p, i) => ({ p, s: S_MIN + i * PAS })).filter((q, i) => i % 3 === 0 && q.s >= de && q.s <= la),
  // celelalte bucăți de potecă, pe care hăul nu are voie să le îngroape sau să le lase în aer
  restul: RARE.filter((q) => q.s > la + (ravena ? 0 : 14)).map((q) => q.p) }));
/** Cât de expus e locul din potecă, 0–1. */
export const expus = (s: number) => hauri.reduce((m, h) => Math.max(m, smooth(h.de, h.de + 9, s) * (1 - smooth(h.la - 9, h.la, s))), 0);
/** Cota tăiată a hăului într-un loc dinspre vale, dacă e mai jos decât relieful. */
function haul(x: number, z: number, y: number, langa: { s: number; stanga: boolean }): { y: number; k: number; sta: number } | null {
  for (const h of hauri) {
    // râpa e doar în stânga mersului, între lanț și poteca de dincolo de ea
    if (h.ravena && (!langa.stanga || langa.s < h.de - 20)) continue;
    let d2 = 58 * 58, s = 0, lat = 0, yp = 0;
    for (let i = 0; i < h.linie.length - 1; i++) {
      const a = h.linie[i]!, b = h.linie[i + 1]!, ux = b.p.x - a.p.x, uz = b.p.z - a.p.z, k = clamp(((x - a.p.x) * ux + (z - a.p.z) * uz) / (ux * ux + uz * uz), 0, 1), dx = x - a.p.x - ux * k, dz = z - a.p.z - uz * k, e = dx * dx + dz * dz;
      if (e < d2) { d2 = e; s = lerp(a.s, b.s, k); yp = lerp(a.p.y, b.p.y, k); lat = (dx * uz - dz * ux) * a.p.sus; }
    }
    const k = smooth(h.de, h.de + 9, s) * (h.ravena ? 1 - smooth(34, 56, Math.sqrt(d2)) : 1 - smooth(h.la - 9, h.la, s)); if (d2 >= 58 * 58 || lat >= 0 || k <= 0) continue;
    // marginea nu e trasă cu rigla: intră și iese, cu văiugi care coboară
    const d = Math.sqrt(d2), u = d - bucata(s).lat / 2 - h.buza - 0.45 * zgomot(s * 0.33, 3) - smooth(3, 14, d) * 2.2 * zgomot(x * 0.13, z * 0.13); if (u <= 0) continue;
    const coaste = smooth(1.2, 6, u) * (1.9 * Math.abs(zgomot(s * 0.33, 11)) + 1.1 * Math.abs(zgomot(s * 0.9, u * 0.12)) + 0.5 * Math.abs(zgomot(s * 2.1, u * 0.3))); // muchii și jgheaburi care coboară
    let jos = yp - h.h * (1 - Math.exp((-(u - coaste) * h.panta) / h.h)); let prag = -1e9;
    for (const p of h.restul) { const e = Math.hypot(p.x - x, p.z - z); if (e < 70) prag = Math.max(prag, h.ravena ? p.y - 0.95 * (e - 3) : p.y + 0.4 + 0.06 * e); }
    jos = Math.max(jos, prag); if (jos >= y) continue;
    return { y: lerp(y, jos, k), k, sta: k * smooth(-0.35, 0.15, zgomot(x * 0.19, z * 0.19) * 0.7 + zgomot(x * 0.6, z * 0.6) * 0.35 + h.stanca * 1.2 - 0.75) * smooth(0.1, 0.8, u) * (1 - smooth(22, 40, d)) };
  }
  return null;
}

// ---------- cota ----------
// diferența dintre potecă și relieful de 30 m, întinsă lin în jurul ei
const CP = 4, CN = 121, CH = (CP * (CN - 1)) / 2, abatere = new Float32Array(CN * CN);
{
  const rar = PUNCTE.filter((_, i) => i % 8 === 0).map((p) => ({ x: p.x, z: p.z, v: p.y - retea(near, p.x, p.z) }));
  for (let j = 0; j < CN; j++) for (let i = 0; i < CN; i++) {
    const x = i * CP - CH, z = j * CP - CH; let w = 0, v = 0, m = 1e9;
    for (const p of rar) { const d2 = (p.x - x) ** 2 + (p.z - z) ** 2; if (d2 > 4900) continue; m = Math.min(m, d2); const k = 1 / (d2 + 6) ** 2; w += k; v += k * p.v; }
    abatere[j * CN + i] = w ? (v / w) * (1 - smooth(14, 62, Math.sqrt(m))) : 0;
  }
}
const corectat = (x: number, z: number) => {
  const p = clamp((x + CH) / CP, 0, CN - 1.001), q = clamp((z + CH) / CP, 0, CN - 1.001), i = p | 0, j = q | 0, o = j * CN + i;
  return retea(near, x, z) + lerp(lerp(abatere[o]!, abatere[o + 1]!, p - i), lerp(abatere[o + CN]!, abatere[o + CN + 1]!, p - i), q - j);
};
const marunt = (x: number, z: number) => fbm(x * 0.09, z * 0.09, 4) * 1.5 + fbm(x * 0.7, z * 0.7, 2) * 0.16;

export interface Loc { y: number; /** cât e potecă, stâncă, pământ gol */ pot: number; sta: number; pam: number; pietris: number }
export function loc(x: number, z: number): Loc {
  const n = aproape(x, z), baza = corectat(x, z), d = n?.d ?? 24;
  let y = baza + marunt(x, z) * smooth(1.5, 16, d), pot = 0, pam = 0, sta = 0, pietris = 0;
  const l = n ?? depanat(x, z);
  for (const q of PERETI) {
    const c = peretele(q, x, z); if (!c || c.cat < 0.3) continue;
    const k = smooth(0, 4, c.d) * (1 - smooth(7, 42, c.d)); y += c.cat * k * smooth(5, 11, d);
    sta = Math.max(sta, smooth(-0.6, 0.6, c.d) * (1 - smooth(4.2, 7, c.d)) * smooth(1.5, 5, c.cat));
  }
  // panta reliefului, pe 6 m: ce e abrupt e stâncă
  const px = corectat(x + 3, z) - corectat(x - 3, z), pz = corectat(x, z + 3) - corectat(x, z - 3), panta = Math.hypot(px, pz) / 6;
  sta = Math.max(sta, smooth(0.95, 1.35, panta + fbm(x * 0.13, z * 0.13, 3) * 0.8));
  // coastele abrupte de departe: muchii și văiugi
  const dd = l.d, ab = smooth(0.75, 1.3, panta) * smooth(24, 80, dd); if (ab > 0) y += ab * ((1 - Math.abs(fbm(x * 0.022, z * 0.022, 3)) * 3.2) * 9 + (1 - Math.abs(zgomot(x * 0.07, z * 0.07)) * 2) * 3);
  y += fbm(x * 0.035 + 7, z * 0.035, 2) * 3 * smooth(10, 40, dd);
  const lp = punct(l.s), h = l.d < 58 ? haul(x, z, y, { s: l.s, stanga: (x - lp.x) * lp.tz - (z - lp.z) * lp.tx > 0 }) : null; if (h) { // stâncă ruptă, colțuroasă, nu polițe
    y = h.y + h.k * smooth(1.5, 6, d) * (0.9 * (1 - 2.6 * Math.abs(zgomot(x * 0.42, z * 0.42))) + 0.45 * (1 - 2.6 * Math.abs(zgomot(x * 1.05 + 5, z * 1.05)))) * (0.35 + 0.65 * h.sta); sta = Math.max(sta * 0.6, h.sta);
  }
  { // pereții: polițe și muchii, nu o pantă netedă
    const q = sta * smooth(3, 9, d) * (h ? 1 - 0.8 * h.k : 1), v = zgomot(x * 0.16, z * 0.16) * 0.9 + zgomot(x * 0.37 + 9, z * 0.37) * 0.7, t = y / 3.1 + v, e = t - Math.floor(t);
    y += q * ((smooth(0.25, 0.75, e) - e) * 2.6 + (1 - Math.abs(zgomot(x * 0.3, z * 0.3)) * 2) * 0.7);
  }
  if (n) {
    const b = bucata(n.s), ex = expus(n.s), marg = fbm(n.s * 0.55, n.lat > 0 ? 3 : 40, 2) * 0.35, w = b.lat / 2 + marg, sus = n.lat > 0;
    const dincolo = d - w, mal = sus ? lerp(1.5, 0.55, b.mal) : lerp(1.7, 0.75, ex);
    const k = smooth(0, mal, dincolo);
    // drumul: ușor albiat, cu trepte și pietre acolo unde iese stânca
    const treapta = b.stanca * (0.17 * zgomot(n.s * 0.8, n.lat * 0.9) + 0.09 * zgomot(x * 2.1, z * 2.1)) + 0.05 * zgomot(x * 1.7, z * 1.7);
    const talpa = n.y + treapta * smooth(0, 0.5, d + 0.2) * 0.9 - 0.07 * (1 - smooth(0, w, d)) + clamp(n.lat, -w, w) * 0.2 * ex; // la lanțuri lespedea e înclinată spre vale
    // marginea dinspre vale: o buză de iarbă, ca în video
    const buza = !sus ? (0.24 - 0.2 * ex) * b.mal * smooth(0, 0.5, dincolo) * (1 - smooth(0.6, 2.4, dincolo)) : 0.32 * b.mal * smooth(0.1, 0.5, dincolo) * (1 - smooth(0.8, 3, dincolo));
    y = lerp(talpa, y, k) + buza;
    pot = 1 - smooth(-0.12, 0.28, dincolo);
    pam = b.mal * smooth(-0.1, 0.1, dincolo) * (1 - smooth(mal * 0.7, mal * 1.1, dincolo)) * (sus ? 1 : 0.5);
    sta = Math.max(sta * smooth(0.6, 4, dincolo), b.stanca * (1 - smooth(0.4, 2.6, dincolo)) * smooth(-0.25, 0.25, zgomot(x * 0.55, z * 0.55) + b.stanca - 0.55));
    pietris = b.pietris;
  }
  return { y, pot, sta, pam, pietris };
}
export const cota = (x: number, z: number) => (Math.max(Math.abs(x), Math.abs(z)) > 870 ? departe(x, z) - 3 : loc(x, z).y);
