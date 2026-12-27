// Bucățile din care se construiește lumea pe măsură ce mergi: petice de teren, iarbă, pietre. Doar numere, fără three,
// ca să meargă și în lucrător (lucrator.ts), și pe firul principal, dacă lucrătorul nu pornește.
import { seeded } from "@/three/seeded";
import { PRIMAVARA } from "./primavara";
import { CURTI, bucata, FETE, IARBA, PLANTE, reteta, SIST, TURNURI, VREME, type FelPlanta } from "./reteta";
import { albul, aproape, clamp, cota, CU_PIATRA, cuPiatra, departe, expus, langa, loc, type Loc, NEAR, padure, punct, raul, S_MAX, S_MIN, smooth, toamnaLa, VERDE, zgomot } from "./teren";
import { traseu } from "./traseu";

/** aSp = (potecă, stâncă, pământ, pietriș); aSq = (frunze moarte, albie, lespede netedă, pământ galben) */
export interface Plasa { p: Float32Array; n: Int8Array; s: Uint8Array; q: Uint8Array; i: Uint16Array | Uint32Array; umbra?: undefined }
export const BLOC = 64, BUC = 16;
const oct = (v: number) => clamp(Math.round(v * 255), 0, 255);

const abrupt = (x: number, z: number) => [2, 8, 14].some((i) => [2, 8, 14].some((j) => loc(x + i, z + j).sta > 0.3));
/** Un bloc de teren de 64 m, din petice cu fustă în jos pe margine, ca să nu se vadă crăpături între treptele de detaliu. `departat` = desenul mai rar, pentru ce e la peste 100 m. */
export function bloc(x0: number, z0: number, departat: boolean): Plasa {
  const pet: { x: number; z: number; n: number }[] = [];
  for (let z = z0; z < z0 + BLOC; z += BUC) for (let x = x0; x < x0 + BLOC; x += BUC) {
    const d = aproape(x + BUC / 2, z + BUC / 2)?.d ?? 99, r = d < 40 || !departat ? raul(x + BUC / 2, z + BUC / 2)?.d ?? 99 : 99;
    pet.push({ x, z, n: departat ? (d < 23 ? 16 : r < 14 ? 12 : 7) : d < 12 ? 48 : d < 23 ? 28 : r < 14 || abrupt(x, z) ? 24 : 9 });
  }
  const v = pet.reduce((s, q) => s + (q.n + 3) ** 2, 0), t = pet.reduce((s, q) => s + (q.n + 2) ** 2, 0), p = new Float32Array(v * 3), n = new Int8Array(v * 3), s = new Uint8Array(v * 4), q = new Uint8Array(v * 4), ix = v > 65535 ? new Uint32Array(t * 6) : new Uint16Array(t * 6);
  let o = 0, k = 0;
  for (const b of pet) {
    const r = b.n + 3, pas = BUC / b.n, l: Loc[] = Array.from({ length: r * r }, (_, k) => loc(b.x + ((k % r) - 1) * pas, b.z + (Math.floor(k / r) - 1) * pas)), fusta = departat ? 3 : 1;
    for (let j = 0; j < r; j++) for (let i = 0; i < r; i++) {
      // normala din cotele vecine, și peste margine, ca să se potrivească între bucăți
      const a = clamp(i, 1, b.n + 1), c = clamp(j, 1, b.n + 1), v = l[c * r + a]!, m = a !== i || c !== j, dx = l[c * r + a + 1]!.y - l[c * r + a - 1]!.y, dz = l[(c + 1) * r + a]!.y - l[(c - 1) * r + a]!.y, g = 127 / Math.hypot(dx, 2 * pas, dz), e = o + j * r + i;
      p.set([b.x + (a - 1) * pas, v.y - (m ? fusta : 0), b.z + (c - 1) * pas], e * 3); n.set([-dx * g, 2 * pas * g, -dz * g], e * 3); s.set([oct(v.pot), oct(v.sta), oct(v.pam), oct(v.pietris)], e * 4); q.set([oct(v.frunze), oct(v.albie), oct(v.neted), oct(v.galben)], e * 4);
    }
    for (let j = 0; j < r - 1; j++) for (let i = 0; i < r - 1; i++) { const a = o + j * r + i; ix.set([a, a + r, a + 1, a + 1, a + r, a + r + 1], k); k += 6; }
    o += r * r;
  }
  return { p, n, s, q, i: ix };
}

/** O fâșie din munții mai apropiați, la 12 m pe punct, pusă sub terenul amănunțit. */
export const FASII = 9, ZP = traseu.lung ? 24 : 12, ZX = Math.floor((NEAR.x1 - NEAR.x0) / ZP), ZZ = Math.floor((NEAR.z1 - NEAR.z0) / ZP);
export function zare(k: number): { p: Float32Array; i: Uint32Array } {
  const a = Math.floor((ZX * k) / FASII), b = Math.floor((ZX * (k + 1)) / FASII), w = b - a + 1, p = new Float32Array(w * (ZZ + 1) * 3), ix = new Uint32Array((w - 1) * ZZ * 6); let n = 0;
  for (let j = 0; j <= ZZ; j++) for (let i = 0; i < w; i++) {
    const x = NEAR.x0 + (a + i) * ZP, z = NEAR.z0 + j * ZP, m = Math.min(x - NEAR.x0, NEAR.x1 - x, z - NEAR.z0, NEAR.z1 - z), k = 1 - smooth(20, 130, m);
    p.set([x, (k >= 1 ? 0 : loc(x, z).y * (1 - k)) + (k <= 0 ? 0 : departe(x, z) * k) - 0.35, z], (j * w + i) * 3);
    if (j < ZZ && i < w - 1) { const o = j * w + i; ix.set([o, o + w, o + 1, o + 1, o + w, o + w + 1], n); n += 6; }
  }
  return { p, i: ix };
}

// ---------- iarba și pietrele, pe felii de potecă ----------
export const FELIE = 16, F0 = Math.floor((S_MIN + 14) / FELIE), F1 = Math.floor((S_MAX - 6) / FELIE);
const FELURI: FelPlanta[] = ["brusture", "stevie", "zburatoare", "feriga"];
/** aLoc = (x, y, z, înălțime), aFel = (lățime, răsucire, felul, nuanță); întâi iarba, apoi plantele cu frunza mare */
export interface Verdeata { iarba: [Float32Array, Float32Array]; plante: [Float32Array, Float32Array] }
export function verdeata(k: number): Verdeata {
  const rnd = seeded(9 + k * 131), L: number[] = [], F: number[] = [], PL: number[] = [], PF: number[] = [], de = k * FELIE;
  const pune = (x: number, z: number, d: number, sus: number, s: number) => {
    const l = loc(x, z), plin = 1 - Math.max(l.pot * 1.1, l.sta * 1.05, l.pam * 1.15, l.albie * 1.2, l.galben * 1.2, l.frunze * (d < 3.2 ? 0.72 : 0.94)); if (plin < 0.35 + 0.35 * rnd()) return;
    if (sus > 0 && d < 12 && Math.abs(loc(x + 0.4, z + 0.4).y - l.y) > 0.75) return; // pe fața pereților nu crește iarbă
    const petic = 0.5 + 0.5 * zgomot(x * 0.13, z * 0.13), margine = d < 3.2 ? 1 : 0.86, umbra = l.frunze;
    // florile din video: umbelifere albe, galbene pe lângă lespezi și în poieni, puține violete
    const f = rnd(), flori = rnd() + 0.4 * umbra * (rnd() - 0.5), aici = IARBA.filter(([a, b]) => s > a && s < b), poiana = Math.max(0, ...aici.map((q) => q[3])); let fel = f < 0.18 ? 0 : f < 0.62 ? 1 : f < 0.86 ? 2 : 3;
    if ((VREME.verde ? toamnaLa(l.y) : VREME.toamna) > 0.5) { /* s-au trecut florile */ } else if (flori < Math.max(0.02, ...aici.map((q) => q[4]))) fel = 7; else if (flori > 0.978 - poiana) fel = 5; else if (flori > 0.968 - poiana) fel = 6; else if (flori > 0.955 - poiana) fel = 4;
    const scund = sus > 0 || d > 5 ? 1 : 1 - 0.5 * expus(s); // la buza hăului iarba nu ascunde golul
    const h = (bucata(s).verde ? 1 - (SIST ? 0.6 * smooth(0.03, 0.12, l.pot) : 0.75 * smooth(0.05, 0.3, l.pot)) : 1) * scund * aici.reduce((m, q) => m * q[2], 1) * (0.24 + 0.5 * petic) * (0.7 + 0.6 * rnd()) * margine * (sus > 0 ? 1.1 : 1) * (1 - 0.35 * umbra);
    L.push(x, l.y - 0.04, z, h); F.push((fel > 3 ? 0.45 : 0.62 + 0.45 * rnd()) * (0.75 + h * 0.6), rnd() * 6.283, fel, 0.75 * petic + 0.25 * rnd());
  };
  for (let s = de; s < de + FELIE; s += 0.5) {
    const p = punct(s), rar = 1 - 0.55 * smooth(0.25, 0.6, padure(p.x, p.z).des);
    for (const [a, b, n] of [[0.35, 2.2, 5], [2.2, 6, 7], [6, 15, 8], [15, 23, 4]] as const) for (const semn of [1, -1]) for (let i = 0; i < n; i++) {
      if (rnd() > rar) continue;
      const l = (a + (b - a) * rnd()) * semn, q = langa(s + rnd() * 0.5, l), c = aproape(q.x, q.z); if (!c || Math.abs(c.s - s) > 4) continue; // la serpentină, o dată
      pune(q.x, q.z, Math.abs(l), semn, s);
    }
  }
  for (const [a, b, fel, des, l0, l1] of PLANTE) for (let s = Math.max(a, de); s < Math.min(b, de + FELIE); s += 0.5) {
    if (rnd() > des * 0.5 * (0.35 + 1.3 * Math.max(0, zgomot(s * 0.21, l0 + 5) + 0.45))) continue;
    for (let i = Math.ceil(des / 3); i > 0; i--) {
      const q = langa(s + rnd() * 1.4, l0 + (l1 - l0) * rnd()), c = aproape(q.x, q.z); if (!c || Math.abs(c.s - s) > 5 || c.d < bucata(s).lat / 2 + 0.22) continue;
      const l = loc(q.x, q.z); if (Math.max(l.pot, l.sta, l.albie * 0.9) > 0.45) continue;
      const t = FELURI.indexOf(fel), h = [0.62, 0.95, 1.15, 0.8][t]! * (0.7 + 0.6 * rnd());
      PL.push(q.x, l.y - 0.03, q.z, h); PF.push(h * [1.7, 0.75, 0.42, 1.55][t]!, rnd() * 6.283, t, rnd());
    }
  }
  return { iarba: [new Float32Array(L), new Float32Array(F)], plante: [new Float32Array(PL), new Float32Array(PF)] };
}

/** Dacă locul e pe un petic de zăpadă din rețetă și zăpada trebuie să rămână fără pietre. */
export const peZapada = (x: number, z: number) => !!reteta.zapadaCurata && !!reteta.peticeZapada?.some(([u, v, a, b, rot]) => { const c = Math.cos((rot * Math.PI) / 180), s = Math.sin((rot * Math.PI) / 180), p = x - u, q = z - v; return ((c * p + s * q) / a) ** 2 + ((c * q - s * p) / b) ** 2 < 0.95; });
/** Pietrele de pe potecă și de lângă ea: câte 11 numere (loc, răsuciri, mărimi, forma, luminozitatea). */
export function pietre(k: number): Float32Array {
  const rnd = seeded(5 + k * 97), o: number[] = [], de = k * FELIE;
  /** Cât se îngroapă o piatră mai mare pe pantă: așezată după mijlocul ei, partea dinspre vale ar rămâne în aer. */
  const ingropat = (x: number, z: number, r: number) => (r < 0.15 ? 0 : 0.5 * r * Math.min(1.1, Math.hypot(cota(x + r, z) - cota(x - r, z), cota(x, z + r) - cota(x, z - r)) / (2 * r)));
  const una = (x: number, z: number, r: number) => (r > 0.08 && peZapada(x, z)) || (TURNURI.length && Math.hypot(cota(x + 0.5, z) - cota(x - 0.5, z), cota(x, z + 0.5) - cota(x, z - 0.5)) > 1.3) || (VERDE.length > 0 && r > 0.2 && cuPiatra(x, z) < 0.5) || o.push( // pe perete nu stau pietre
    x, cota(x, z) + r * 0.12 - ingropat(x, z, r), z, rnd() * 0.6, rnd() * 6.28, rnd() * 0.6, r * (0.8 + rnd() * 0.5), r * (0.55 + rnd() * 0.35), r * (0.8 + rnd() * 0.5), Math.floor(rnd() * 3), 0.86 + rnd() * 0.42);
  for (let s = de; s < de + FELIE; s += 0.25) {
    const b = bucata(s), n = b.pietris * 10 * (0.5 + 0.8 * Math.max(0, zgomot(s * 0.3, 7) + 0.4));
    for (let i = 0; i < n; i++) { const m = (rnd() + rnd() - 1) * (b.lat * 0.75) + (rnd() < 0.35 ? -b.lat * 0.4 : 0), q = langa(s + rnd() * 0.25, m); una(q.x, q.z, 0.018 + 0.05 * rnd() ** 2); }
    if (rnd() < b.bolovani * 0.75) { const l = (rnd() < 0.7 ? (rnd() < 0.5 ? 1 : -1) * (b.lat * 0.5 + rnd() * 0.7) : (rnd() - 0.5) * b.lat), q = langa(s, l); una(q.x, q.z, 0.07 + 0.16 * rnd() ** 2.2); }
    if (rnd() < (PRIMAVARA ? 0.008 : 0.05)) { const q = langa(s, (rnd() < 0.6 ? 1 : -1) * (2 + rnd() * 9)); const l = loc(q.x, q.z); if (l.sta < 0.6 && !(CURTI.length && l.pot > 0.4)) una(q.x, q.z, 0.15 + 0.4 * rnd() ** 2); }
    // grohotișul și albia: bolovani de toate mărimile
    for (let i = 0; i < 3; i++) { const q = langa(s + rnd(), (rnd() - 0.5) * 24), l = loc(q.x, q.z); if (l.albie > 0.3 + 0.5 * rnd() && l.pot < 0.4) una(q.x, q.z, 0.09 + 0.5 * rnd() ** 3); }
    // pietrele albe risipite prin iarbă, unde satelitul vede calcar
    if (SIST) for (let i = 0; i < 22; i++) { // grohotiș de lespezi: dese, de la o palmă până la un metru
      const t = s + rnd(), lat = (rnd() - 0.5) * 46, q = langa(t, lat); if (albul(q.x, q.z) < 0.2 && !FETE.some(([a, b, l0, l1, fel]) => fel === "grohotis" && t > a && t < b && lat > l0 && lat < l1)) continue;
      const l = loc(q.x, q.z), r = (0.12 + 0.6 * rnd() ** 1.9) * (reteta.lespezi ?? 1); if (l.albie < 0.12 + 0.5 * rnd() || l.pot > 0.3 || peZapada(q.x, q.z)) continue;
      o.push(q.x, l.y + r * 0.05 - ingropat(q.x, q.z, r), q.z, (rnd() - 0.5) * 0.9, rnd() * 6.28, (rnd() - 0.5) * 0.9, r * (0.8 + rnd() * 0.5), r * (0.28 + rnd() * 0.4), r * (0.8 + rnd() * 0.5), Math.floor(rnd() * 3), 0.8 + rnd() * 0.5);
    } else if (CU_PIATRA) for (let i = 0; i < 3; i++) { const q = langa(s + rnd(), (rnd() - 0.5) * 42), v = albul(q.x, q.z); if (v > 0.04 && rnd() < v * 0.9 + 0.05 && loc(q.x, q.z).pot < 0.25) una(q.x, q.z, 0.1 + 0.55 * rnd() ** 3); }
  }
  return new Float32Array(o);
}

export const FAC = { bloc, zare, verdeata, pietre };
export type Fel = keyof typeof FAC;
