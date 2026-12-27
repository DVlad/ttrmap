// Terenul: relieful Copernicus (30 m) netezit, adus la cota potecii și tăiat după ea, plus denivelările mici inventate.
import { BALTI, bucata, CURTI, COASTA, CODRU, TURNURI, MOLIDIS, SIST, JNEPENI, PUNTI, reteta, FALEZA, FETE, HAURI, PERETI as ZIDURI, SUS, VREME } from "./reteta";
import { traseu as date } from "./traseu";
import { taiat } from "./hornuri";

const octeti = (b: string) => { const s = atob(b), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }, oct = (b: string) => new Int16Array(octeti(b).buffer);
/** Locuri din scenă: pe 32 de biți la traseele lungi. */
const locuri = (b: string) => (date.lung ? new Int32Array(octeti(b).buffer) : oct(b));
/** O grilă de cote, cu `nx` puncte pe rând: la fișierele strânse, diferențele se adună la loc. */
function cote(b: string, nx: number): Int16Array {
  if (!date.strans) return oct(b);
  const u = octeti(b), n = u.length / 2, a = new Int16Array(n);
  for (let o = 0; o < n; o++) { const v = u[o]! | (u[n + o]! << 8), i = o % nx; a[o] = v + (i ? a[o - 1]! : 0) + (o >= nx ? a[o - nx]! : 0) - (i && o >= nx ? a[o - nx - 1]! : 0); }
  return a;
}
export const E0 = date.e0;
/** Din metrii scenei în [lon, lat]. */
export const inLume = (x: number, z: number): [number, number] => [date.origine[0] + x / (111320 * Math.cos((date.origine[1] * Math.PI) / 180)), date.origine[1] - z / 111320];
export const SAT = { departe: `data:image/jpeg;base64,${date.satF}`, aproape: `data:image/jpeg;base64,${date.satN}` };
export const FAR = { half: date.far.half, n: date.far.n, cx: date.far.cx, h: Float32Array.from(cote(date.far.d, date.far.n), (v) => v / 4) };
/** Dreptunghiul cu relief mai fin și cu detalii; în afara lui rămân doar munții de departe. */
export const NEAR = { ...date.near, x1: date.near.x0 + (date.near.nx - 1) * date.near.pas, z1: date.near.z0 + (date.near.nz - 1) * date.near.pas, h: Float32Array.from(cote(date.near.d, date.near.nx), (v) => v / 10) };
export const COPACI = (() => { const a = locuri(date.copaci); return Array.from({ length: a.length / 3 }, (_, i) => ({ x: a[i * 3]! / 10, z: a[i * 3 + 1]! / 10, h: a[i * 3 + 2]! / 10 })); })();

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const smooth = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
const hash = (x: number, y: number) => { let h = (x * 374761393 + y * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export function zgomot(x: number, y: number) {
  const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f *= f * (3 - 2 * f); g *= g * (3 - 2 * g);
  return lerp(lerp(hash(i, j), hash(i + 1, j), f), lerp(hash(i, j + 1), hash(i + 1, j + 1), f), g) * 2 - 1;
}
export const fbm = (x: number, y: number, n = 4) => { let s = 0, a = 0.5, k = 1; for (let i = 0; i < n; i++) { s += a * zgomot(x * k + i * 17.3, y * k - i * 9.1); a *= 0.5; k *= 2.03; } return s; };

/** Grilă cu treceri rotunde; `p`, `q` = locul în celule. */
function retea(h: Float32Array, nx: number, nz: number, p: number, q: number) {
  const i = clamp(Math.floor(p), 1, nx - 3), j = clamp(Math.floor(q), 1, nz - 3), f = clamp(p - i, 0, 1), k = clamp(q - j, 0, 1);
  const c = (a: number, b: number, d: number, e: number, t: number) => b + 0.5 * t * (d - a + t * (2 * a - 5 * b + 4 * d - e + t * (3 * (b - d) + e - a)));
  const r = (m: number) => { const o = (j + m) * nx + i; return c(h[o - 1]!, h[o]!, h[o + 1]!, h[o + 2]!, f); };
  return c(r(-1), r(0), r(1), r(2), k);
}
/** Relieful adevărat de lângă potecă (5 m pe punct), peste cel rar. Unde îl avem, nu mai inventăm văiugi și muchii. */
const FIN = date.fin && (() => {
  const f = date.fin, B = f.bloc, harta = octeti(f.harta), v = cote(f.d, B), h = new Float32Array(f.nx * f.nz), w = f.nx / B; let k = 0;
  for (let b = 0; b < harta.length; b++) if (harta[b]) { for (let j = 0; j < B; j++) for (let i = 0; i < B; i++) h[(((b / w) | 0) * B + j) * f.nx + (b % w) * B + i] = v[k * B * B + j * B + i]! / 10; k++; }
  return { ...f, h };
})();
const FP = (2 * FAR.half) / (FAR.n - 1), relief = (x: number, z: number) => retea(NEAR.h, NEAR.nx, NEAR.nz, (x - NEAR.x0) / NEAR.pas, (z - NEAR.z0) / NEAR.pas) + (FIN ? retea(FIN.h, FIN.nx, FIN.nz, (x - FIN.x0) / FIN.pas, (z - FIN.z0) / FIN.pas) : 0);
/** Cât rămâne din denivelările inventate, când relieful e cel adevărat. */
const NASCOCIT = FIN ? 0.3 : 1, RAZA = FIN ? 30 : 66;
export const departe = (x: number, z: number) => retea(FAR.h, FAR.n, FAR.n, (x - FAR.cx + FAR.half) / FP, (z + FAR.half) / FP);

/** Cât e iarba de toamnă la o cotă (0–1). */
export const toamnaLa = (y: number) => VREME.toamna * (VREME.verde ? smooth(VREME.verde[1], VREME.verde[0], y) : 1);

/** Iarba uscată, stinsă spre cafeniu-cenușiu: o bucată de shader pentru culoarea `c`; `cat` = unde e de toamnă. */
export const stinge = (c: string, cat: string) => (VREME.stins ? ` ${c} = mix(${c}, dot(${c}, vec3(0.3, 0.6, 0.1)) * vec3(1.245, 0.956, 0.534), ${VREME.stins.toFixed(2)}${cat});` : "");

/** Cât de deasă (0–1) și cât de înaltă (m) e pădurea într-un loc, din harta coroanelor. */
const COR = { ...date.coroane, a: octeti(date.coroane.d) };
export function padure(x: number, z: number): { des: number; h: number } {
  const p = clamp((x - COR.x0) / COR.pas - 0.5, 0, COR.nx - 1.001), q = clamp((z - COR.z0) / COR.pas - 0.5, 0, COR.nz - 1.001), i = p | 0, j = q | 0, f = p - i, g = q - j; let des = 0, h = 0;
  for (const [a, b, w] of [[0, 0, (1 - f) * (1 - g)], [1, 0, f * (1 - g)], [0, 1, (1 - f) * g], [1, 1, f * g]] as const) { const v = COR.a[(j + b) * COR.nx + i + a]!, d = ((v & 15) / 15) * w; des += d; h += (v >> 4) * 2 * d; }
  return { des, h: des ? h / des : 0 };
}
/** Câtă stâncă albă e la zi într-un loc (0–1), din satelit; la traseele fără hartă a stâncilor, 0. */
const ALB = date.piatra ? octeti(date.piatra) : null;
export const CU_PIATRA = !!ALB;
export const VERDE = reteta.iarbaNuPiatra ?? [],
  /** 0 în locurile din `iarbaNuPiatra`, 1 în rest */
  cuPiatra = (x: number, z: number) => VERDE.reduce((k, [a, b, r]) => k * smooth(r * 0.7, r, Math.hypot(x - a, z - b)), 1);
export const albul = (x: number, z: number) => (VERDE.length ? albulDinPoza(x, z) * cuPiatra(x, z) : albulDinPoza(x, z));
export function albulDinPoza(x: number, z: number): number {
  if (!ALB) return 0; const p = (x - COR.x0) / COR.pas - 0.5, q = (z - COR.z0) / COR.pas - 0.5; if (p < 0 || q < 0 || p >= COR.nx - 1 || q >= COR.nz - 1) return 0;
  const i = p | 0, j = q | 0, o = j * COR.nx + i; return lerp(lerp(ALB[o]!, ALB[o + 1]!, p - i), lerp(ALB[o + COR.nx]!, ALB[o + COR.nx + 1]!, p - i), q - j) / 255;
}
/** Cât fag e în pădure la altitudinea `y`: sus larițe și molizi, la mijloc făget, jos iar amestecat. */
export const fag = (y: number) => smooth(-425, -500, y - (reteta.foioase ?? 0)) * (1 - 0.55 * smooth(-745, -830, y));

// ---------- poteca ----------
export interface Punct { x: number; y: number; z: number; tx: number; tz: number; /** +1 dacă muntele e pe stânga mersului */ sus: number }
const PAS = 0.5;
export const S_MIN = -date.s0;
const PUNCTE: Punct[] = [];
{
  const a = locuri(date.poteca), n = a.length / 3, P = (i: number, k: number) => a[clamp(i, 0, n - 1) * 3 + k]! / 10;
  for (let s = 0; s <= (n - 1) * 2; s += PAS) {
    const i = Math.floor(s / 2), t = s / 2 - i;
    const v = [0, 1, 2].map((k) => { const [p, q, r, w] = [P(i - 1, k), P(i, k), P(i + 1, k), P(i + 2, k)]; return q + 0.5 * t * (r - p + t * (2 * p - 5 * q + 4 * r - w + t * (3 * (q - r) + w - p))); });
    PUNCTE.push({ x: v[0]!, z: v[1]!, y: v[2]!, tx: 0, tz: 0, sus: 1 });
  }
  PUNCTE.forEach((p, i) => { const a = PUNCTE[Math.max(0, i - 3)]!, b = PUNCTE[Math.min(PUNCTE.length - 1, i + 3)]!, l = Math.hypot(b.x - a.x, b.z - a.z) || 1; p.tx = (b.x - a.x) / l; p.tz = (b.z - a.z) / l; });
  // muntele e la stânga (nord) la dus, la dreapta pe bucata care se întoarce
  const st = PUNCTE.map((p) => { const d = 14; return relief(p.x + p.tz * d, p.z - p.tx * d) - relief(p.x - p.tz * d, p.z + p.tx * d); });
  PUNCTE.forEach((p, i) => { let m = 0; for (let k = Math.max(0, i - 16); k <= Math.min(st.length - 1, i + 16); k++) m += st[k]!; const s = S_MIN + i * PAS; p.sus = SUS.find(([a, b]) => s >= a && s <= b)?.[2] ?? (m >= 0 ? 1 : -1); });
}
export const S_MAX = S_MIN + (PUNCTE.length - 1) * PAS;
export function punct(s: number): Punct {
  const v = clamp((s - S_MIN) / PAS, 0, PUNCTE.length - 1.001), i = Math.floor(v), k = v - i, a = PUNCTE[i]!, b = PUNCTE[i + 1]!;
  return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), z: lerp(a.z, b.z, k), tx: lerp(a.tx, b.tx, k), tz: lerp(a.tz, b.tz, k), sus: k < 0.5 ? a.sus : b.sus };
}
/** Un loc lângă potecă: `lat` metri spre munte (+) sau spre vale (−). */
export function langa(s: number, lat: number) { const p = punct(s); return stanga(s, lat * p.sus, p); }
/** Un loc lângă potecă: `lat` metri la stânga mersului (+) sau la dreapta (−). */
export function stanga(s: number, lat: number, p = punct(s)) { return { x: p.x + p.tz * lat, z: p.z - p.tx * lat, p }; }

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

/** Puntea pe care e metrul `s`. Pe ea nu se tălpuiește poteca în pământ: dedesubt e albia. */
export const punte = (s: number) => PUNTI.find(([a, b]) => s > a && s < b);
/** Cota scândurilor punții la metrul `s`: între capete, lăsată la mijloc. */
export const cotaPuntii = ([a, b, , sag]: (typeof PUNTI)[number], s: number) => { const t = clamp((s - a) / (b - a), 0, 1); return lerp(punct(a).y, punct(b).y, t) + 0.12 - sag * 4 * t * (1 - t); };

/** Ca `aproape`, dar mai din topor (din 4 în 4 m) și până la 96 m; mai departe, null. */
const RARE = PUNCTE.map((p, i) => ({ p, s: S_MIN + i * PAS })).filter((_, i) => i % 8 === 0), CR = 48, grilaR = new Map<number, typeof RARE>();
for (const q of RARE) { const k = cheie(Math.floor(q.p.x / CR), Math.floor(q.p.z / CR)); grilaR.get(k)?.push(q) ?? grilaR.set(k, [q]); }
function depanat(x: number, z: number) {
  let bun: (typeof RARE)[number] | null = null, d2 = 96 * 96; const ci = Math.floor(x / CR), cj = Math.floor(z / CR);
  for (let i = ci - 2; i <= ci + 2; i++) for (let j = cj - 2; j <= cj + 2; j++) for (const q of grilaR.get(cheie(i, j)) ?? []) { const e = (q.p.x - x) ** 2 + (q.p.z - z) ** 2; if (e < d2) { d2 = e; bun = q; } }
  return bun && { d: Math.sqrt(d2), s: bun.s };
}

// ---------- râul ----------
export const RAU = (() => { const a = locuri(date.rau); return Array.from({ length: a.length / 3 }, (_, i) => ({ x: a[i * 3]! / 10, z: a[i * 3 + 1]! / 10, y: a[i * 3 + 2]! / 10 })).map((p, i) => ({ ...p, x: p.x + 1.1 * zgomot(i * 0.43, 2.5), z: p.z + 1.1 * zgomot(i * 0.43, 6.5) })); })();
/** Unde se termină o apă și începe alta (`rauRupt`): a câta apă e fiecare punct, iar segmentul dintre ele nu există. */
const FIR = reteta.rauRupt ? RAU.reduce<number[]>((v, p, i) => { const q = RAU[i - 1]; v.push(!q ? 0 : v[i - 1]! + (Math.hypot(p.x - q.x, p.z - q.z) > 30 ? 1 : 0)); return v; }, []) : null;
export const firul = (i: number) => FIR?.[i] ?? 0;
/** jumătate din lățimea albiei: crește spre vale */
export const latRau = (i: number) => { if (reteta.rauRupt) return (reteta.rauRupt[firul(Math.floor(i))] ?? 1.5) * (1 + 0.3 * zgomot(i * 0.31, 8.5)); const a = RAU[Math.floor(i)]!, b = RAU[Math.floor(i) + 1] ?? a, cade = smooth(1.6, 3.2, a.y - b.y); return (reteta.rauLat ?? 1) * (1.1 + (1.9 * i) / RAU.length) * (1 + 0.35 * zgomot(i * 0.31, 8.5)) * (1 - 0.55 * cade); }; // unde cade pe perete, firul se strânge
const CA = 40, grilaA = new Map<number, number[]>();
RAU.slice(0, -1).forEach((p, i) => { if (firul(i) !== firul(i + 1)) return; const k = cheie(Math.floor(p.x / CA), Math.floor(p.z / CA)); grilaA.get(k)?.push(i) ?? grilaA.set(k, [i]); });
/** Râul de lângă un loc, până la 40 m: cât de departe, cota apei, segmentul și pe care mal e locul. */
export function raul(x: number, z: number): { d: number; y: number; i: number; mal: number } | null {
  let d2 = 1600, r: { d: number; y: number; i: number; mal: number } | null = null; const ci = Math.floor(x / CA), cj = Math.floor(z / CA);
  for (let a = ci - 1; a <= ci + 1; a++) for (let b = cj - 1; b <= cj + 1; b++) for (const i of grilaA.get(cheie(a, b)) ?? []) {
    const p = RAU[i]!, q = RAU[i + 1]!, ux = q.x - p.x, uz = q.z - p.z, k = clamp(((x - p.x) * ux + (z - p.z) * uz) / (ux * ux + uz * uz), 0, 1), dx = x - p.x - ux * k, dz = z - p.z - uz * k, e = dx * dx + dz * dz;
    if (e < d2) { d2 = e; r = { d: 0, y: lerp(p.y, q.y, k), i: i + k, mal: dx * uz - dz * ux > 0 ? 1 : -1 }; }
  }
  if (r) r.d = Math.sqrt(d2);
  return r;
}
interface Cutie { x0: number; x1: number; z0: number; z1: number }
const cutie = (l: { x: number; z: number }[], m: number): Cutie => ({ x0: Math.min(...l.map((p) => p.x)) - m, x1: Math.max(...l.map((p) => p.x)) + m, z0: Math.min(...l.map((p) => p.z)) - m, z1: Math.max(...l.map((p) => p.z)) + m });
const inCutie = (c: Cutie, x: number, z: number) => x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1;

/** Pereții văzuți în video, pe care relieful de 30 m îi netezește: [s de la, până la, laterala piciorului, cât de înalt]. */
interface Perete { c: Cutie; aproape: number; capat: number; p: { x: number; z: number; nx: number; nz: number; t: number }[]; h: number }
const PERETI: Perete[] = ZIDURI.map(([a, b, lat, h]) => {
  const n = Math.round((b - a) / 3), brut = Array.from({ length: n + 1 }, (_, i) => langa(a + ((b - a) * i) / n, lat)), sus = punct((a + b) / 2).sus;
  const m = brut.map((_, i) => { let x = 0, z = 0, w = 0; for (let k = -6; k <= 6; k++) { const q = brut[clamp(i + k, 0, n)]!; x += q.x; z += q.z; w++; } return { x: x / w, z: z / w }; });
  return { h, c: cutie(m, 46), aproape: clamp(lat / 13, 0.12, 1), capat: lat >= 13 ? 0.28 : Math.min(0.28, 9 / (b - a)), p: m.map((q, i) => { const u = m[Math.max(0, i - 1)]!, v = m[Math.min(n, i + 1)]!, l = Math.hypot(v.x - u.x, v.z - u.z) || 1; return { ...q, nx: ((v.z - u.z) / l) * sus, nz: (-(v.x - u.x) / l) * sus, t: i / n }; }) };
});
/** Cât de adânc în munte e locul față de piciorul peretelui (m) și cât de înalt e peretele acolo. */
function peretele({ p, h, aproape: ap, capat }: Perete, x: number, z: number) {
  let d2 = 3600, t = 0, lat = -99;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i]!, b = p[i + 1]!, ux = b.x - a.x, uz = b.z - a.z, k = clamp(((x - a.x) * ux + (z - a.z) * uz) / (ux * ux + uz * uz), 0, 1), dx = x - a.x - ux * k, dz = z - a.z - uz * k, e = dx * dx + dz * dz;
    if (e < d2) { d2 = e; t = lerp(a.t, b.t, k); const sn = dx * lerp(a.nx, b.nx, k) + dz * lerp(a.nz, b.nz, k); lat = Math.sign(sn) * Math.sqrt(e); }
  }
  if (lat < -20) return null;
  return { d: lat - ap * (4 * zgomot(x * 0.09, z * 0.09) + 1.8 * zgomot(x * 0.3, z * 0.3)), cat: h * smooth(0, capat, t) * (1 - smooth(1 - capat, 1, t)) * (0.85 + 0.35 * zgomot(x * 0.06, z * 0.06)) };
}

/** Faleza: un perete lung, cu laterala și înălțimea schimbate din mers și cu platou deasupra. */
const LUNG = (() => {
  if (FALEZA.length < 2) return null;
  const s0 = FALEZA[0]![0], n = Math.round((FALEZA.at(-1)![0] - s0) / 3), la = (s: number, k: 1 | 2) => { const i = clamp(FALEZA.findIndex((q) => q[0] > s), 1, FALEZA.length - 1), [a, b] = [FALEZA[i - 1]!, FALEZA[i]!]; return s >= FALEZA.at(-1)![0] ? FALEZA.at(-1)![k] : lerp(a[k], b[k], smooth(a[0], b[0], s)); };
  const brut = Array.from({ length: n + 1 }, (_, i) => ({ ...langa(s0 + i * 3, la(s0 + i * 3, 1)), h: la(s0 + i * 3, 2), a: clamp(la(s0 + i * 3, 1) / 13, 0.12, 1) }));
  const m = brut.map((q, i) => { const r = q.a > 0.6 ? 6 : 2; let x = 0, z = 0; for (let k = -r; k <= r; k++) { const o = brut[clamp(i + k, 0, n)]!; x += o.x; z += o.z; } return { ...q, x: x / (2 * r + 1), z: z / (2 * r + 1) }; });
  const p = m.map((q, i) => { const u = m[Math.max(0, i - 1)]!, v = m[Math.min(n, i + 1)]!, l = Math.hypot(v.x - u.x, v.z - u.z) || 1, sus = q.p.sus; return { x: q.x, z: q.z, h: q.h, a: q.a, nx: ((v.z - u.z) / l) * sus, nz: (-(v.x - u.x) / l) * sus }; });
  return { p, c: cutie(p, 126) };
})();
/** Cât de adânc în munte e locul (m), cât se ridică acolo faleza și cât de departe de potecă îi e piciorul (0–1). */
function faleza(x: number, z: number) {
  if (!LUNG || !inCutie(LUNG.c, x, z)) return null;
  const { p } = LUNG; let d2 = 125 * 125, a = 0, semn = 0, sh = 0, sw = 0;
  for (let i = 0; i < p.length - 1; i++) {
    const q = p[i]!, r = p[i + 1]!, ux = r.x - q.x, uz = r.z - q.z, k = clamp(((x - q.x) * ux + (z - q.z) * uz) / (ux * ux + uz * uz), 0, 1), dx = x - q.x - ux * k, dz = z - q.z - uz * k, e = dx * dx + dz * dz, w = 1 / (e + 4) ** 2;
    sh += w * lerp(q.h, r.h, k); sw += w; // înălțimea e o medie a bucăților din jur, ca platoul să nu se rupă între ele; dincolo de capete se stinge pieziș
    if (e < d2) { d2 = e; a = lerp(q.a, r.a, k); semn = dx * lerp(q.nx, r.nx, k) + dz * lerp(q.nz, r.nz, k); }
  }
  const lat = Math.sign(semn) * Math.sqrt(d2); if (!semn || lat < -8) return null;
  return { d: lat - a * (4 * zgomot(x * 0.09, z * 0.09) + 1.8 * zgomot(x * 0.3, z * 0.3)), h: (sh / sw) * (lat > 0 ? smooth(0, 0.7, semn / lat) : 1) * (0.85 + 0.35 * zgomot(x * 0.06, z * 0.06)), a };
}

/** Versantul de deasupra potecii: urcă drept până la creastă, apoi coboară pe partea cealaltă. */
const VERSANTE = COASTA.map((_, i) => i).filter((i) => COASTA[i]![4] === 0 && COASTA[i + 1]?.[4]).map((i) => { // de la un zero la următorul
  const COASTE = COASTA.slice(i, COASTA.findIndex((q, j) => j > i && q[4] === 0) + 1), s0 = COASTE[0]![0], s1 = COASTE.at(-1)![0], n = Math.round((s1 - s0) / 2);
  const p = Array.from({ length: n + 1 }, (_, i) => { const s = s0 + ((s1 - s0) * i) / n, j = clamp(COASTE.findIndex((q) => q[0] >= s), 1, COASTE.length - 1), a = COASTE[j - 1]!, b = COASTE[j]!, k = smooth(a[0], b[0], s), q = punct(s); return { x: q.x, z: q.z, y: q.y, v: [1, 2, 3, 4].map((e) => lerp(a[e]!, b[e]!, k)), nx: q.tz * q.sus, nz: -q.tx * q.sus }; });
  return { p, c: cutie(p, 90) };
});
/** Cota versantului într-un loc și cât se simte; null dincolo de el. */
function versant(VERSANT: (typeof VERSANTE)[number], x: number, z: number): { y: number; tare: number } | null {
  if (!inCutie(VERSANT.c, x, z)) return null;
  const { p } = VERSANT, v = [0, 0, 0, 0]; let d2 = 90 * 90, semn = 0, y = 0, w = 0;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i]!, b = p[i + 1]!, ux = b.x - a.x, uz = b.z - a.z, k = clamp(((x - a.x) * ux + (z - a.z) * uz) / (ux * ux + uz * uz), 0, 1), dx = x - a.x - ux * k, dz = z - a.z - uz * k, e = dx * dx + dz * dz, g = 1 / (e + 2) ** 2;
    w += g; y += g * lerp(a.y, b.y, k); for (let j = 0; j < 4; j++) v[j]! += g * lerp(a.v[j]!, b.v[j]!, k); if (e < d2) { d2 = e; semn = dx * lerp(a.nx, b.nx, k) + dz * lerp(a.nz, b.nz, k); }
  }
  const d = Math.sqrt(d2), [picior, panta, creasta, tare] = v.map((q) => q / w) as [number, number, number, number], u = d - picior - smooth(3, 14, d) * 1.6 * zgomot(x * 0.11, z * 0.11); if (semn <= 0.6 * d || u <= 0) return null;
  const sus = creasta * (1 + 0.22 * zgomot(x * 0.045, z * 0.045)), urca = panta * (u < sus ? u - (u * u) / (sus * 6) : (sus * 5) / 6 - 0.8 * (u - sus) - (0.02 * (u - sus) ** 2)); // se domolește puțin spre creastă
  return { y: y / w + urca * (0.92 + 0.16 * zgomot(x * 0.07 + 5, z * 0.07)) + smooth(2, 9, u) * (0.7 * zgomot(x * 0.21, z * 0.21) + 0.3 * zgomot(x * 0.6, z * 0.6)), tare: tare * smooth(0.6, 0.85, semn / (d || 1)) };
}

// ---------- hăurile de sub zonele cu lanț ----------
const hauri = HAURI.map(([de, la, buza, h, panta, stanca, ravena]) => ({ de, la, buza, h, panta, stanca, ravena,
  linie: PUNCTE.map((p, i) => ({ p, s: S_MIN + i * PAS })).filter((q, i) => i % 3 === 0 && q.s >= de && q.s <= la),
  // celelalte bucăți de potecă, pe care hăul nu are voie să le îngroape sau să le lase în aer
  restul: RARE.filter((q) => (q.s > la + (ravena ? 0 : 14) && q.s < la + 320) || (ravena === "brau" && q.s < de && q.s > de - 320)).map((q) => q.p) })).map((h) => ({ ...h, c: cutie(h.linie.map((q) => q.p), 60) }));
const EXPUSE = [...hauri, ...(reteta.hornuri ?? []).map(({ expus: [de, la] }) => ({ de, la }))], CU_ZIDURI = !!(reteta.hornuri || reteta.ziduri);
/** Cât de expus e locul din potecă, 0–1. */
export const expus = (s: number) => EXPUSE.reduce((m, h) => Math.max(m, smooth(h.de, h.de + 9, s) * (1 - smooth(h.la - 9, h.la, s))), 0);
/** Cota tăiată a hăului într-un loc dinspre vale, dacă e mai jos decât relieful. */
function haulBrut(h: (typeof hauri)[number], x: number, z: number, y: number, langa: { s: number; stanga: boolean }, r: ReturnType<typeof raul>): { y: number; k: number; sta: number } | null {
  // râpa e doar în stânga mersului, între lanț și poteca de dincolo de ea
  if (langa.s < h.de - 20 || (h.ravena === true && !langa.stanga)) return null;
  let d2 = 58 * 58, s = 0, lat = 0, yp = 0, lin = 0;
  for (let i = 0; i < h.linie.length - 1; i++) {
    const a = h.linie[i]!, b = h.linie[i + 1]!, ux = b.p.x - a.p.x, uz = b.p.z - a.p.z, k = clamp(((x - a.p.x) * ux + (z - a.p.z) * uz) / (ux * ux + uz * uz), 0, 1), dx = x - a.p.x - ux * k, dz = z - a.p.z - uz * k, e = dx * dx + dz * dz;
    if (e < d2) { d2 = e; lin = i; s = lerp(a.s, b.s, k); yp = lerp(a.p.y, b.p.y, k); lat = (dx * uz - dz * ux) * a.p.sus; }
  }
  const k = smooth(h.de, h.de + 9, s) * (h.ravena ? 1 - smooth(34, 56, Math.sqrt(d2)) : 1) * (h.ravena === true ? 1 : 1 - smooth(h.la - 9, h.la, s)); if (d2 >= 58 * 58 || lat >= 0 || k <= 0) return null;
  if (r) { // dincolo de râu e malul celălalt, nu hăul
    const a = RAU[Math.floor(r.i)]!, b = RAU[Math.floor(r.i) + 1]!, p = h.linie[lin]!.p; if (((p.x - a.x) * (b.z - a.z) - (p.z - a.z) * (b.x - a.x) > 0 ? 1 : -1) !== r.mal) return null;
  }
  // marginea nu e trasă cu rigla: intră și iese, cu văiugi care coboară
  const d = Math.sqrt(d2), u = d - bucata(s).lat / 2 - h.buza - 0.45 * zgomot(s * 0.33, 3) - smooth(3, 14, d) * 2.2 * zgomot(x * 0.13, z * 0.13); if (u <= 0) return null;
  const coaste = smooth(1.2, 6, u) * (1.9 * Math.abs(zgomot(s * 0.33, 11)) + 1.1 * Math.abs(zgomot(s * 0.9, u * 0.12)) + 0.5 * Math.abs(zgomot(s * 2.1, u * 0.3))); // muchii și jgheaburi care coboară
  let jos = yp - h.h * (1 - Math.exp((-(u - coaste) * h.panta) / h.h)); let prag = -1e9;
  for (const p of h.restul) { const e = Math.hypot(p.x - x, p.z - z); if (e < 70) prag = Math.max(prag, h.ravena ? p.y - (h.ravena === true ? 0.95 : 1.7) * (e - 3) : p.y + 0.4 + 0.06 * e); }
  if (r) prag = Math.max(prag, r.y + 0.3 + 0.1 * r.d);
  jos = Math.max(jos, prag); if (jos >= y) return null;
  return { y: lerp(y, jos, k), k, sta: k * smooth(-0.35, 0.15, zgomot(x * 0.19, z * 0.19) * 0.7 + zgomot(x * 0.6, z * 0.6) * 0.35 + h.stanca * 1.2 - 0.75) * smooth(0.1, 0.8, u) * (1 - smooth(22, 40, d)) };
}
/**
 * Tăietura e trasă pe potecă, iar la cotituri și la capete se rupe în muchii drepte. De aceea fiecare hău se calculează o dată pe o grilă
 * de 1,5 m și se netezește; lângă potecă rămâne tăietura exactă.
 */
const PG = 1.5, GRILE = new Map<(typeof hauri)[number], { nx: number; d: Float32Array; s: Float32Array }>();
function grilaHau(h: (typeof hauri)[number]) {
  const gata = GRILE.get(h); if (gata) return gata;
  const nx = Math.ceil((h.c.x1 - h.c.x0) / PG) + 1, nz = Math.ceil((h.c.z1 - h.c.z0) / PG) + 1; let d = new Float32Array(nx * nz), s = new Float32Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = h.c.x0 + i * PG, z = h.c.z0 + j * PG, l = depanat(x, z); if (!l || l.d > 60) continue;
    const p = punct(l.s), y = corectat(x, z), v = haulBrut(h, x, z, y, { s: l.s, stanga: (x - p.x) * p.tz - (z - p.z) * p.tx > 0 }, raul(x, z)); if (v) { d[j * nx + i] = v.y - y; s[j * nx + i] = v.sta; }
  }
  const neted = (a: Float32Array) => { const o = new Float32Array(a.length); for (let j = 2; j < nz - 2; j++) for (let i = 2; i < nx - 2; i++) { let m = 0; for (let q = -2; q <= 2; q++) for (let p = -2; p <= 2; p++) m += a[(j + q) * nx + i + p]! * (3 - Math.abs(p)) * (3 - Math.abs(q)); o[j * nx + i] = m / 81; } return o; };
  d = neted(d); s = neted(s); const g = { nx, d, s }; GRILE.set(h, g); return g;
}
function haul(x: number, z: number, y: number, langa: { s: number; d: number; stanga: boolean }, r: ReturnType<typeof raul>): { y: number; k: number; sta: number } | null {
  let bun: { y: number; k: number; sta: number } | null = null;
  for (const h of hauri) {
    if (!inCutie(h.c, x, z)) continue;
    const g = grilaHau(h), p = (x - h.c.x0) / PG, q = (z - h.c.z0) / PG, i = p | 0, j = q | 0, o = j * g.nx + i, u = (a: Float32Array) => lerp(lerp(a[o]!, a[o + 1]!, p - i), lerp(a[o + g.nx]!, a[o + g.nx + 1]!, p - i), q - j) || 0;
    const t = smooth(2.2, 6.5, langa.d), v = t < 1 ? haulBrut(h, x, z, y, langa, r) : null, dy = lerp(v ? v.y - y : 0, u(g.d), t); if (dy > -0.05) continue;
    if (!bun || y + dy < bun.y) bun = { y: y + dy, k: Math.min(1, -dy / 2), sta: lerp(v?.sta ?? 0, u(g.s), t) };
  }
  return bun;
}

// ---------- cota ----------
// diferența dintre potecă (și râu) și relieful de 30 m, întinsă lin în jurul lor
const CP = 6, CX = Math.ceil((NEAR.x1 - NEAR.x0) / CP) + 1, CZ = Math.ceil((NEAR.z1 - NEAR.z0) / CP) + 1, abatere = new Float32Array(CX * CZ);
{
  const w = new Float32Array(CX * CZ), m = new Float32Array(CX * CZ).fill(1e9);
  const pune = (x: number, z: number, y: number, R: number, g: number) => {
    const v = y - relief(x, z), a = Math.round((x - NEAR.x0) / CP), b = Math.round((z - NEAR.z0) / CP), r = Math.ceil(R / CP);
    for (let j = Math.max(0, b - r); j <= Math.min(CZ - 1, b + r); j++) for (let i = Math.max(0, a - r); i <= Math.min(CX - 1, a + r); i++) {
      const d2 = (NEAR.x0 + i * CP - x) ** 2 + (NEAR.z0 + j * CP - z) ** 2; if (d2 > R * R) continue; const o = j * CX + i, k = g / (d2 + 6) ** 2; w[o]! += k; abatere[o]! += k * v; m[o] = Math.min(m[o]!, d2 * (62 / R) ** 2);
    }
  };
  for (const { p, s } of RARE) if (!punte(s)) pune(p.x, p.z, p.y, RAZA, 1);
  for (const p of RAU) if (p.x > NEAR.x0 && p.x < NEAR.x1) pune(p.x, p.z, p.y + 0.6, 34, 0.7);
  for (let o = 0; o < w.length; o++) abatere[o] = w[o] ? (abatere[o]! / w[o]!) * (1 - (FIN ? smooth(10, 62, Math.sqrt(m[o]!)) : smooth(14, 62, Math.sqrt(m[o]!)))) : 0;
}
const corectat = (x: number, z: number) => {
  const p = clamp((x - NEAR.x0) / CP, 0, CX - 1.001), q = clamp((z - NEAR.z0) / CP, 0, CZ - 1.001), i = p | 0, j = q | 0, o = j * CX + i;
  return relief(x, z) + lerp(lerp(abatere[o]!, abatere[o + 1]!, p - i), lerp(abatere[o + CX]!, abatere[o + CX + 1]!, p - i), q - j);
};
const marunt = (x: number, z: number) => fbm(x * 0.09, z * 0.09, 4) * 1.5 * NASCOCIT + fbm(x * 0.7, z * 0.7, 2) * 0.16;

/** Refugiile stau pe loc drept, nu pe pantă. */
const DREPT: Partial<Record<NonNullable<typeof reteta.refugii>[number][0], [r: number, R: number]>> = { canton: [7, 12], omu: [12.5, 36], alba: [6, 11], schelet: [13, 20], telecabina: [13, 18], baraca: [1.6, 4] };
const LOCURI_DREPTE = (reteta.refugii ?? []).map(([fel, x, z]) => ({ x, z, y: corectat(x, z) - (fel === "omu" ? 1.3 : 0), r: DREPT[fel]?.[0] ?? 4.5, R: DREPT[fel]?.[1] ?? 14 }));
/** Bălțile: mijlocul, direcția, jumătățile și cota apei. */
export const APE = BALTI.map(([s, l, lung, lat]) => { const q = langa(s, l); return { x: q.x, z: q.z, tx: q.p.tx, tz: q.p.tz, a: lung / 2, b: lat / 2, y: Math.min(corectat(q.x, q.z), q.p.y + 0.2) - 0.35 }; });
export interface Loc { y: number; /** cât e potecă, stâncă, pământ gol */ pot: number; sta: number; pam: number; pietris: number; /** frunze și ace moarte */ frunze: number; /** albia, cu pietre albicioase */ albie: number; /** lespezi netede, cenușii */ neted: number; /** pământ galben, spălat de ape */ galben: number }
export function loc(x: number, z: number): Loc {
  const n0 = aproape(x, z), n = n0 && PUNTI.length && punte(n0.s) ? null : n0, baza = corectat(x, z), d = n?.d ?? 24, r = raul(x, z), p = padure(x, z);
  let y = baza + marunt(x, z) * smooth(1.5, 16, d), pot = 0, pam = 0, sta = 0, pietris = 0, albie = 0, neted = 0, galben = 0;
  if (n) for (const [de, la, c] of CODRU) if (n.s > de - 8 && n.s < la + 8) p.des = Math.max(p.des, Math.min(0.75, c * 0.14) * smooth(de - 8, de + 8, n.s) * (1 - smooth(la - 8, la + 8, n.s)));
  const l = n ?? depanat(x, z);
  for (const q of PERETI) {
    if (!inCutie(q.c, x, z)) continue;
    const c = peretele(q, x, z); if (!c || c.cat < 0.3) continue;
    const a = q.aproape, g = 1.6 + 2.4 * a, k = smooth(0, g, c.d) * (1 - smooth(g + 3, 42, c.d)); y += c.cat * k * smooth(0.6 + 4.4 * a, 1.8 + 9.2 * a, d);
    sta = Math.max(sta, smooth(-0.6, 0.6, c.d) * (1 - smooth(g + 0.2, g + 3, c.d)) * smooth(1.5, 5, c.cat));
  }
  for (const v of VERSANTE) { const q = versant(v, x, z); if (q && q.y > y) y = lerp(y, q.y, q.tare); }
  const fz = faleza(x, z); let coloane = 0; // faleza e în coloane, nu în polițe
  if (fz) { coloane = 0.8 * smooth(-2, 1, fz.d) * (1 - smooth(8, 16, fz.d)); const g = 1.6 + 2.4 * fz.a; y += fz.h * smooth(0, g, fz.d) * (1 - smooth(30, 125, fz.d)) * smooth(0.6 + 4.4 * fz.a, 1.8 + 9.2 * fz.a, d); sta = Math.max(sta, smooth(-0.6, 0.6, fz.d) * (1 - smooth(g + 0.2, g + 3, fz.d)) * smooth(1.5, 5, fz.h)); }
  // panta reliefului, pe 6 m: ce e abrupt e stâncă; în pădure pământul se ține și pe pante mai mari
  const px = corectat(x + 3, z) - corectat(x - 3, z), pz = corectat(x, z + 3) - corectat(x, z - 3), panta = Math.hypot(px, pz) / 6 - 0.35 * p.des - (reteta.inierbat ?? 0);
  sta = Math.max(sta, smooth(0.95, 1.35, panta + fbm(x * 0.13, z * 0.13, 3) * 0.8));
  // calcarul la zi: colți și lespezi ieșite din iarbă, unde poza din satelit e albă
  const al = albul(x, z), prund = reteta.prundis !== undefined && baza < reteta.prundis ? smooth(0.25, 0.55, al + 0.22 * zgomot(x * 0.13, z * 0.13)) : 0, colt = al > 0.03 && !(reteta.prundis !== undefined && baza < reteta.prundis) ? smooth(0.32, 0.62, al * 0.9 + 0.3 * zgomot(x * 0.17, z * 0.17) + 0.22 * zgomot(x * 0.55, z * 0.55) + (SIST ? 0.3 * zgomot(x * 0.06, z * 0.06) : 0)) : 0;
  if (colt > 0 && SIST) { albie = colt; y += colt * smooth(0.8, 3, d) * (0.1 + 0.42 * Math.abs(zgomot(x * 0.6 + 4, z * 0.6)) + 0.2 * Math.abs(zgomot(x * 1.7, z * 1.7))); } // grohotiș: lespezi unele peste altele
  else if (colt > 0) { sta = Math.max(sta, colt); y += colt * smooth(1.5, 6, d) * (0.35 + 1.1 * Math.abs(zgomot(x * 0.33 + 4, z * 0.33))); }
  // coastele abrupte de departe: muchii și văiugi
  const dd = l?.d ?? 99, ab = smooth(0.75, 1.3, panta) * smooth(24, 80, dd); if (ab > 0) y += NASCOCIT * ab * ((1 - Math.abs(fbm(x * 0.022, z * 0.022, 3)) * 3.2) * 9 + (1 - Math.abs(zgomot(x * 0.07, z * 0.07)) * 2) * 3);
  y += fbm(x * 0.035 + 7, z * 0.035, 2) * 3 * NASCOCIT * smooth(10, 40, dd);
  let h: ReturnType<typeof haul> = null; if (l && dd < 58) { const lp = punct(l.s); h = haul(x, z, y, { s: l.s, d, stanga: (x - lp.x) * lp.tz - (z - lp.z) * lp.tx > 0 }, r); }
  if (h) { // stâncă ruptă, colțuroasă, nu polițe
    y = h.y + h.k * smooth(1.5, 6, d) * (0.9 * (1 - 2.6 * Math.abs(zgomot(x * 0.42, z * 0.42))) + 0.45 * (1 - 2.6 * Math.abs(zgomot(x * 1.05 + 5, z * 1.05)))) * (0.35 + 0.65 * h.sta); sta = Math.max(sta * 0.6, h.sta);
  }
  { // pereții: polițe și muchii, nu o pantă netedă
    const q = sta * smooth(3, 9, d) * (h ? 1 - 0.8 * h.k : 1) * (1 - coloane), v = zgomot(x * 0.16, z * 0.16) * 0.9 + zgomot(x * 0.37 + 9, z * 0.37) * 0.7, t = y / 3.1 + v, e = t - Math.floor(t);
    y += q * ((smooth(0.25, 0.75, e) - e) * 2.6 + (1 - Math.abs(zgomot(x * 0.3, z * 0.3)) * 2) * 0.7);
  }
  if (CU_ZIDURI) { const q = taiat(x, z, y, d, n?.y ?? y); if (q) { y = q.y; sta = lerp(sta, 0, q.k); albie = Math.max(albie, q.albie); sta = Math.max(sta, q.sta); galben = Math.max(galben, q.zapada); neted = Math.max(neted, q.zapada); if (q.k > 0) p.des *= 1 - q.k; } }
  let vad = 0; // pe unde poteca trece prin apă
  if (r) {
    const w = latRau(r.i), m = zgomot(x * 0.4, z * 0.4), fund = r.y - 0.32 * clamp(1 - (r.d / w) ** 2, 0, 1) + 0.1 * smooth(w, w + 1.6, r.d) + 0.22 * Math.abs(zgomot(x * 0.8, z * 0.8)) * smooth(0.4, 1, r.d / w), mal = clamp(Math.abs(y - fund) * 0.75, 1.6, 13);
    const k = smooth(w * 0.9, w + mal, r.d + m * 0.8); y = lerp(fund, y, k); albie = 1 - smooth(w + 0.3, w + 1.5 + mal * 0.12, r.d + m); sta *= 1 - albie; vad = 1 - smooth(w * 0.9, w + 1.4, r.d);
  }
  let frunze = smooth(0.18, 0.55, p.des + 0.12 * zgomot(x * 0.21, z * 0.21)) * (MOLIDIS ? 1 : y > JNEPENI ? (reteta.jnepenis ? 0.3 : 1) : 0.45 + 0.55 * fag(y)) * (1 - albie); // jnepenișul e des: pe jos e umbră
  if (n) {
    const b = bucata(n.s), ex = expus(n.s), marg = fbm(n.s * 0.55, n.lat > 0 ? 3 : 40, 2) * 0.35, w = b.lat / 2 + marg, sus = n.lat > 0;
    const dincolo = d - w, mal = sus ? lerp(1.5, 0.55, b.mal) : lerp(1.7, 0.75, ex);
    const k = smooth(0, mal, dincolo);
    // drumul: ușor albiat, cu trepte și pietre acolo unde iese stânca
    const treapta = b.stanca * (0.17 * zgomot(n.s * 0.8, n.lat * 0.9) + 0.09 * zgomot(x * 2.1, z * 2.1)) + 0.05 * zgomot(x * 1.7, z * 1.7);
    // coborârea pe stâncă: praguri de o palmă-două, sparte, nu un plan înclinat
    const pr = 0.42, u = n.y / pr + 0.9 * zgomot(x * 0.55, z * 0.55) + 0.35 * zgomot(x * 1.7, z * 1.7), fr = u - Math.floor(u), prag = smooth(0.45, 0.95, b.stanca) * pr * 0.85 * (smooth(0.62, 0.94, fr) - fr);
    const talpa = n.y + prag + treapta * smooth(0, 0.5, d + 0.2) * 0.9 - 0.07 * (1 - smooth(0, w, d)) + clamp(n.lat, -w, w) * 0.2 * ex; // la lanțuri lespedea e înclinată spre vale
    // marginea dinspre vale: o buză de iarbă, ca în video
    const buza = !sus ? (0.24 - 0.2 * ex) * b.mal * smooth(0, 0.5, dincolo) * (1 - smooth(0.6, 2.4, dincolo)) : 0.32 * b.mal * smooth(0.1, 0.5, dincolo) * (1 - smooth(0.8, 3, dincolo));
    y = lerp(lerp(talpa, y, k) + buza, y, vad);
    pot = (1 - smooth(-0.12, 0.28, dincolo)) * (1 - vad);
    if (b.verde) { // iarbă călcată; pământul se vede doar în făgașe sau pe firul din mijloc, pe bucăți
      const r = Math.abs(n.lat) / w, urma = b.lat > 1.6 ? smooth(0.3, 0.48, r) * (1 - smooth(0.72, 0.92, r)) : 1 - smooth(0.25, 0.75, r);
      pot *= lerp(1, (SIST ? 0.14 : 0.3) + 0.7 * urma * smooth(-0.3, 0.3, zgomot(n.s * 0.13, n.lat > 0 ? 2 : 7) + 0.8 - 1.25 * b.verde), smooth(0, 0.35, b.verde));
    }
    pam = b.mal * smooth(-0.1, 0.1, dincolo) * (1 - smooth(mal * 0.7, mal * 1.1, dincolo)) * (sus ? 1 : 0.5) * (1 - vad);
    sta = Math.max(sta * smooth(0.6, 4, dincolo), b.stanca * (1 - smooth(0.4, 2.6, dincolo)) * smooth(-0.25, 0.25, zgomot(x * 0.55, z * 0.55) + b.stanca - 0.55) * (1 - vad));
    pietris = b.pietris; frunze *= 1 - 0.55 * pot; if (SIST) { pietris = Math.max(pietris, 0.9 * albie); albie *= 1 - 0.8 * pot; }
    for (const [de, la, l0, lat, adanc] of reteta.santuri ?? []) { // șanț spălat de ape de-a lungul drumului: șerpuiește și se adâncește pe alocuri
      if (n.s < de || n.s > la) continue; const u = Math.abs(n.lat * punct(n.s).sus - l0 - 0.35 * zgomot(n.s * 0.13, l0) - 0.12 * zgomot(n.s * 0.7, l0 + 3)) / (lat / 2), t = (1 - smooth(0.55, 1.15, u)) * smooth(de, de + 5, n.s) * (1 - smooth(la - 5, la, n.s)) * (0.65 + 0.5 * zgomot(n.s * 0.09, l0 + 7)); if (t <= 0) continue;
      y -= adanc * t; pot *= 1 - 0.8 * t; pam = Math.max(pam, Math.min(1, t * 1.6));
    }
    for (const [de, la, l0, l1, fel] of CURTI) { // pavajul de lângă drum: neted și fără iarbă
      if (n.s < de || n.s > la || n.lat < l0 || n.lat > l1) continue; const k2 = smooth(0, 0.5, n.lat - l0) * smooth(0, 0.5, l1 - n.lat);
      y = lerp(y, lerp(n.y, baza, smooth(3, 14, d)), k2); pot = Math.max(pot, k2); sta *= 1 - k2; pam *= 1 - k2; albie *= 1 - k2; if (fel === "pietris") pietris = Math.max(pietris, 0.8 * k2);
    }
    for (const [de, la, l0, l1, fel, tare] of FETE) {
      if (n.s < de - 4 || n.s > la + 4 || n.lat < l0 - 2 || n.lat > l1 + 2) continue;
      const m = 0.9 * zgomot(x * 0.5, z * 0.5), k2 = tare * smooth(de - 4, de + 3, n.s + m * 2) * (1 - smooth(la - 3, la + 4, n.s + m * 2)) * smooth(l0 - 1, l0 + 0.6, n.lat + m) * (1 - smooth(l1 - 0.6, l1 + 1.4, n.lat + m));
      if (fel === "neted") { neted = Math.max(neted, k2); sta = Math.max(sta, k2 * (1 - 0.35 * pot)); } else if (fel === "galben") { galben = Math.max(galben, k2); pam = Math.max(pam, k2 * (1 - pot)); }
      else if (fel === "grohotis") { albie = Math.max(albie, k2 * 0.8 * (1 - pot * (TURNURI.length ? 0.35 : 1))); y += k2 * (1 - pot) * 0.2 * Math.abs(zgomot(x * 1.3, z * 1.3)); } else if (fel === "pamant") pam = Math.max(pam, k2 * (1 - pot)); else if (fel === "iarba") frunze *= 1 - k2;
      else { // zăpada stă în petice, mai puțină pe unde s-a călcat
        const petic = smooth(-0.16, 0.16, 0.75 * zgomot(x * 0.17 + 3, z * 0.17) + 0.4 * zgomot(x * 0.6, z * 0.6 + 8) + 1.5 * tare - 0.75) * (k2 / tare) * (1 - pot * (0.45 + 0.4 * zgomot(x * 1.9, z * 1.9))); galben = Math.max(galben, petic); y += 0.1 * petic * (1 - 0.6 * pot); pam *= 1 - petic; }
    }
  }
  if (prund > 0) { albie = Math.max(albie, prund * (1 - 0.8 * pot)); sta *= 1 - prund; pam *= 1 - prund; } // albia largă de pietriș a unui râu
  for (const c of APE) { // balta: apă puțină într-o covată, cu mal de noroi
    const u = x - c.x, v = z - c.z, e = Math.hypot((u * c.tx + v * c.tz) / c.a, (u * c.tz - v * c.tx) / c.b) * (1 + 0.16 * zgomot(x * 0.23 + 3, z * 0.23) + 0.06 * zgomot(x * 0.7, z * 0.7)); if (e > 2.1) continue;
    y = lerp(c.y + (e < 1 ? -0.4 * (1 - e * e) : 0.22 * (e - 1)), y, smooth(1.1, 2.1, e)); pam = Math.max(pam, 1 - smooth(1.25, 1.7, e + 0.3 * zgomot(x * 0.5, z * 0.5))); sta *= smooth(1.4, 2, e); albie *= smooth(1.4, 2, e);
  }
  for (const c of LOCURI_DREPTE) { const e = Math.hypot(c.x - x, c.z - z); if (e < c.R) { const k = smooth(c.r, c.R, e); y = lerp(c.y, y, k); sta *= k; } }
  return { y, pot, sta, pam, pietris, frunze: frunze * (1 - 0.8 * sta), albie, neted, galben };
}
export const cota = (x: number, z: number) => (x < NEAR.x0 + 20 || x > NEAR.x1 - 20 || z < NEAR.z0 + 20 || z > NEAR.z1 - 20 ? departe(x, z) - 3 : loc(x, z).y);
/** Pe unde calcă omul: peste apă trece din piatră în piatră. */
export const calca = (x: number, z: number) => { if (PUNTI.length) { const n = aproape(x, z), p = n && punte(n.s); if (p) return cotaPuntii(p, n!.s); } const r = raul(x, z); return Math.max(cota(x, z), r && r.d < 4 ? r.y + 0.22 : -1e9); };
