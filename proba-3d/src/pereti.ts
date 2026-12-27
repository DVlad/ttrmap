// Pereții hornurilor și zidurile de lângă potecă: stâncă desenată din aproape, în blocuri cu muchii, crăpături, polițe și buză ieșită peste gol.
// Relieful de sub ei e tăiat în hornuri.ts; aici sunt doar fața lor, pietrele de pe fund și jnepenii de pe polițe.
import * as THREE from "three";
import { rockGeometry } from "@/ttr/rockLook";
import { seeded } from "@/three/seeded";
import { apropiate } from "./decor";
import { hornurile, type Zid } from "./hornuri";
import { materialStanca } from "./pamant";
import { cota, lerp, loc, smooth, zgomot } from "./teren";

const sorti = (i: number, j: number, k: number) => { let h = (i * 374761393 + j * 668265263 + k * 1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/** Piatra cea mai apropiată de locul (u, v): cât de departe îi e mijlocul și numărul ei, 0–1. */
function bucatica(u: number, v: number, k: number): { miez: number; id: number } {
  const i = Math.floor(u), j = Math.floor(v); let a = 9, id = 0;
  for (let m = -1; m < 2; m++) for (let n = -1; n < 2; n++) { const cx = i + n + 0.1 + 0.8 * sorti(i + n, j + m, k), cy = j + m + 0.1 + 0.8 * sorti(i + n, j + m, k + 7), e = Math.hypot(cx - u, cy - v); if (e < a) { a = e; id = sorti(i + n, j + m, k + 13); } }
  return { miez: a, id };
}

/** Fețe drepte, ca cioplite: înălțimi trase la sorți în nodurile unei rețele, cu triunghiuri plane între ele. */
function fateta(u: number, v: number, k: number): number {
  const i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, h = (m: number, n: number) => sorti(i + m, j + n, k) * 2 - 1, a = h(0, 0), b = h(1, 0), c = h(0, 1), d = h(1, 1);
  return sorti(i, j, k + 5) > 0.5 ? (f > g ? a + (b - a) * f + (d - b) * g : a + (d - c) * f + (c - a) * g) : f + g < 1 ? a + (b - a) * f + (c - a) * g : d + (c - d) * (1 - f) + (b - d) * (1 - g);
}
/** Cât iese stânca din peretele neted, în metri, și cât de luminată e (crăpăturile și golurile țin umbră). `v` = 0 jos, 1 la buză. */
function calcar(u: number, y: number, v: number, buza: number, k: number): [number, number] {
  const o = u + 0.9 * zgomot(y * 0.13, k + u * 0.07) + 0.35 * zgomot(y * 0.45, u * 0.4), z = y + 0.8 * zgomot(u * 0.21, k + 3), stalp = 1 - Math.abs(2 * (o / 5.2 - Math.floor(o / 5.2)) - 1); // stâlpi de vreo cinci metri, cu hornuri înguste între ei
  const crapa = (f: number, lat: number, k2: number) => 1 - smooth(0, lat, Math.abs(zgomot(o * f + k2, y * 0.05 + k))), cr = crapa(0.31, 0.12, 3) * smooth(-0.2, 0.3, zgomot(u * 0.09, y * 0.08 + k)), cr2 = crapa(0.8, 0.13, 11);
  const st = z * 0.36 + 0.5 * zgomot(o * 0.3, k), fr = st - Math.floor(st), prag = smooth(0.86, 1, fr), strat = sorti(Math.floor(st), Math.floor(o / 3.1), k + 9); // straturi culcate: rând pe rând ieșite sau trase înapoi
  const p4 = y / 3.9 + 0.7 * zgomot(u * 0.11, k + 5) + 0.2 * zgomot(u * 0.6, k + 2), rand = Math.floor(p4), polita = 0.95 * smooth(-0.05, 0.35, zgomot(u * 0.17, rand * 3.1 + k)) * (1 - buza * 0.35) * (smooth(0, 0.9, p4 - rand) - smooth(0.9, 1, p4 - rand)); // polițele cu iarbă: stratul iese încet, apoi se rupe drept
  const sub = smooth(0.2, 0.52, v) * (1 - smooth(0.53, 0.59, v)), sus = smooth(0.53, 0.6, v) * (1 - 0.35 * smooth(0.86, 1, v)); // scobitura de sub buză și buza
  const d = (0.55 * smooth(0, 0.55, stalp) - 0.3) * smooth(-0.35, 0.3, zgomot(u * 0.08, y * 0.07 + k)) + polita + 0.75 * fateta(o / 3.4, z / 5.5, k) + 0.42 * fateta(o / 1.45 + 9.3, z / 2.3 + 0.4 * (o / 1.45), k + 31) + 0.17 * fateta(o / 0.62, z / 0.9 + 0.3 * o, k + 57) + 0.3 * (strat - 0.5) - 0.22 * prag - 0.8 * cr - 0.34 * cr2 + buza * (sus - 0.55 * sub);
  return [d, (0.86 + 0.22 * fateta(o / 2.2, z / 3, k + 71)) * (1 - 0.62 * cr) * (1 - 0.45 * cr2) * (1 - 0.3 * prag) * (0.8 + 0.2 * smooth(0, 0.35, stalp)) * (1 - 0.5 * Math.min(1, buza) * sub) * lerp(0.7, 1, smooth(0, 0.18, v))];
}
/** Conglomerat: o față ondulată, cu pietre rotunde prinse în ea; unele au căzut și au lăsat scobituri. Pietrele mici sunt în material. */
function conglomerat(u: number, y: number, v: number, buza: number, k: number): [number, number] {
  let d = 0.6 * zgomot(u * 0.33, y * 0.4 + k) + 0.28 * zgomot(u * 0.9, y * 0.9 + k) + 0.16 * fateta(u / 0.8, y / 0.7, k) + buza * smooth(0.45, 0.7, v) - 0.3 * smooth(0.55, 1, v), l = 0.86 + 0.2 * zgomot(u * 0.4, y * 0.6 + 3);
  for (const [m, tare, k2] of [[1.15, 0.2, 3], [0.6, 0.1, 11]] as const) {
    const q = bucatica(u / m, y / (m * 0.8), k + k2); if (q.id < 0.45) continue; const r = 0.22 + 0.2 * q.id, bulb = Math.sqrt(Math.max(0, 1 - (q.miez / r) ** 2)), gol = q.id > 0.93;
    d += (gol ? -0.8 : 1) * tare * bulb; if (bulb > 0.15) l = gol ? 0.5 : 0.95 + 0.3 * ((q.id * 23.7) % 1); else if (q.miez < r * 1.3) l *= 0.75; // în jurul pietrei e umbră
  }
  return [d, l];
}

/** Fața unui perete: din grohotișul de la picior până peste buză, de unde se așază pe pământul umărului și intră în el. */
function fata(q: Zid): THREE.BufferGeometry {
  const n = q.p.length, cong = q.fel === "conglomerat", lean = q.b * (cong ? 0.45 : 0.5), des = cong ? 0.09 : 0.36, R = Math.round(1.2 / q.pas), CAP = [0.3, 0.8, 1.5, 2.3, 3.2, 4], K = CAP.length;
  // piciorul, buza și umărul se iau de pe relieful tăiat, din jumătate în jumătate de metru, netezite de-a lungul peretelui
  const rar = Math.max(1, Math.round(0.6 / q.pas)), pe = (f: (c: Zid["p"][number]) => number) => { const v = q.p.map((c, i) => (i % rar === 0 || i === n - 1 ? f(c) : NaN)); return v.map((x, i) => { if (!Number.isNaN(x)) return x; const a = i - (i % rar), b = Math.min(n - 1, a + rar); return lerp(v[a]!, v[b]!, (i - a) / (b - a)); }); };
  const lin = (a: number[], r: number, f: (l: number[]) => number) => a.map((_, i) => f(a.slice(Math.max(0, i - r), i + r + 1))), media = (l: number[]) => l.reduce((s, x) => s + x, 0) / l.length, la = (e: number) => pe((c) => cota(c.x + c.nx * e, c.z + c.nz * e));
  const j1 = la(0.1), j2 = la(-1.1), Y0 = lin(lin(j1.map((y, i) => Math.min(y, j2[i]!)), R, (l) => Math.min(...l)), R, media).map((y) => y - (cong ? 0.5 : 1.3)), umar = CAP.map((e) => la(lean + e)), Y1 = lin(la(q.b + 0.5), R, media);
  const H = Y1.map((y, i) => Math.max(0.05, y - Y0[i]!)), J = Math.ceil(Math.max(...H) / des), w = J + 1 + K, poz: number[] = [], cul: number[] = [], fa: number[] = [], ix: number[] = [];
  for (let i = 0; i < n; i++) {
    const c = q.p[i]!, u = i * q.pas + q.k * 53, h = H[i]!, capat = smooth(0, 2.5, i * q.pas) * smooth(0, 2.5, (n - 1 - i) * q.pas), tare = smooth(cong ? 0.5 : 1.4, cong ? 1.6 : 5, h) * lerp(0.25, 1, capat), rupt = tare * (cong ? 0.25 : 0.7) * (0.8 * fateta(u / 2.6, 0, q.k + 4) + 0.35 * fateta(u / 0.9, 0, q.k + 8)), sters = 1 - smooth(cong ? 0.5 : 1.5, cong ? 1.2 : 2.7, h); // unde peretele abia începe, se pierde în pământ
    for (let j = 0; j < w; j++) {
      const m = Math.max(0, j - J), v = Math.min(1, j / J), a = m / K, k = m ? CAP[m - 1]! : 0, sus = Math.max(Y1[i]! + rupt, m ? umar[m - 1]![i]! + 0.1 : -1e9);
      const y = m ? lerp(sus + (cong ? 0 : 0.4 * tare * fateta(u / 1.3, k * 0.8, q.k + 21)), umar[m - 1]![i]! - 0.7, a * a) - 1.2 * sters : Y0[i]! + h * v + rupt * smooth(0.7, 1, v) - 1.2 * sters * v;
      const [d, l] = (cong ? conglomerat : calcar)(u, y + 0.4 * k, v, c.buza, q.k), e = lean * v ** 1.1 + k - d * tare * (1 - a) - 0.15;
      poz.push(c.x + c.nx * e, y, c.z + c.nz * e); fa.push(u, y + 1.2 * k);
      // pete ruginii sub buză, ca în film; pereții întorși de la soare sunt mai luminoși decât i-ar face umbra noastră: în film lumina e difuză
      const rosu = cong ? 0 : 0.7 * smooth(0.1, 0.5, zgomot(u * 0.14 + 7, y * 0.12)) * (1 - smooth(0.6, 0.75, v)), umbra = cong ? 0 : smooth(0.1, 0.8, c.nz), L = l * (cong ? 1 : 0.86 + 0.5 * umbra), pam = cong ? 0 : 0.85 * smooth(0, 0.5, a); // pe umăr, unde nu e iarbă, se vede pământul
      cul.push(L * (1 + 0.16 * rosu + 0.09 * umbra) * (1 - 0.45 * pam), L * (1 - 0.02 * rosu) * (1 - 0.6 * pam), L * (1.02 - 0.2 * rosu - 0.09 * umbra) * (1 - 0.76 * pam));
      if (i < n - 1 && j < w - 1) { const o = i * w + j; ix.push(o, o + 1, o + w, o + 1, o + w + 1, o + w); }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(poz, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cul, 3)); g.setAttribute("aFa", new THREE.Float32BufferAttribute(fa, 2)); g.setIndex(ix); g.computeVertexNormals();
  // fața e spre gol, oricum e trasă linia
  const nor = g.getAttribute("normal"); let spre = 0; q.p.forEach((c, i) => { for (let j = 0; j < J; j += 3) spre += nor.getX(i * w + j) * c.nx + nor.getZ(i * w + j) * c.nz; });
  if (spre > 0) { for (let i = 0; i < ix.length; i += 3) { const t = ix[i]!; ix[i] = ix[i + 1]!; ix[i + 1] = t; } g.setIndex(ix); g.computeVertexNormals(); }
  return g;
}

export function pereti(g: THREE.Group) {
  const { hornuri, ziduri } = hornurile(); if (!hornuri.length && !ziduri.length) return;
  const piatra = materialStanca(0.9, "perete"), galeti = materialStanca(0.6, "galeti"), pune = (m: THREE.Mesh, raza: number) => { m.castShadow = m.receiveShadow = true; m.userData.stanca = true; if (m instanceof THREE.InstancedMesh) m.computeBoundingSphere(); else m.geometry.computeBoundingSphere(); g.add(m); apropiate(g).push([m, raza]); };
  piatra.vertexColors = galeti.vertexColors = true;
  for (const q of [...hornuri.flatMap((h) => h.ziduri), ...ziduri]) pune(new THREE.Mesh(fata(q), q.fel === "conglomerat" ? galeti : piatra), 480);
  // pietrele căzute: pe fundul hornului și la piciorul pereților
  const forme = [4, 11, 23].map((k) => rockGeometry(k, 3)), mb = materialStanca(0.1), P = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3(), C = new THREE.Color();
  for (const h of hornuri) {
    const rnd = seeded(300 + h.k), pus: [THREE.Matrix4, number][][] = [[], [], []];
    for (let i = 0; i < 700; i++) {
      const t = 3 + 32 * rnd(), w = (rnd() + rnd() - 1) * 9, x = h.x + h.ax * t - h.az * w, z = h.z + h.az * t + h.ax * w, l = loc(x, z), r = 0.07 + 0.6 * rnd() ** 3.6; if (l.sta > 0.75 || l.galben > 0.3 || l.pot > 0.1 || rnd() > 0.15 + 1.1 * l.albie) continue;
      pus[i % 3]!.push([new THREE.Matrix4().compose(P.set(x, l.y + r * 0.12, z), Q.setFromEuler(E.set(rnd() * 0.8, rnd() * 6.28, rnd() * 0.8)), S.set(r * (0.8 + 0.6 * rnd()), r * (0.35 + 0.35 * rnd()), r * (0.8 + 0.6 * rnd()))), 0.46 + 0.36 * rnd()]);
    }
    pus.forEach((l, k) => { if (!l.length) return; const im = new THREE.InstancedMesh(forme[k]!, mb, l.length); l.forEach(([m, v], i) => { im.setMatrixAt(i, m); im.setColorAt(i, C.setRGB(v, v * 0.99, v * 0.95)); }); pune(im, 140); });
  }
}
