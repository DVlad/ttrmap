// Aflorimentele de șist: stâncă la zi, în straturi crăpate, cu fața ruptă spre vale și spinarea pierdută în pantă, și blocuri mari, desprinse din ea. Doar la traseele care le cer în rețetă (`aflorimente`).
import * as THREE from "three";
import { seeded } from "@/three/seeded";
import { ConvexGeometry } from "three/addons/geometries/ConvexGeometry.js";
import { apropiate } from "./decor";
import { materialStanca } from "./pamant";
import { reteta } from "./reteta";
import { clamp, cota, langa, lerp, smooth, zgomot } from "./teren";

/** Triunghiuri cu fețe drepte: locul, normala feței și cât de luminoasă e piatra. */
class Fete {
  p: number[] = []; n: number[] = []; c: number[] = [];
  pune(a: THREE.Vector3, b: THREE.Vector3, d: THREE.Vector3, l: [number, number, number], ton: number) {
    const ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z, vx = d.x - a.x, vy = d.y - a.y, vz = d.z - a.z, x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, m = Math.hypot(x, y, z); if (m < 1e-6) return;
    [a, b, d].forEach((q, i) => { this.p.push(q.x, q.y, q.z); this.n.push((x / m) * 127, (y / m) * 127, (z / m) * 127); this.c.push(clamp(l[i]! * 200, 0, 255), clamp(l[i]! * (200 - 2 * ton), 0, 255), clamp(l[i]! * (200 - 14 * ton), 0, 255)); });
  }
  gata() {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new THREE.BufferAttribute(new Int8Array(this.n), 3, true)); g.setAttribute("color", new THREE.BufferAttribute(new Uint8Array(this.c), 3, true)); g.computeBoundingSphere(); return g;
  }
}

const amestec = (i: number, j: number, k: number) => { let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 1440662683)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/** Blocurile dintre rosturi, ca niște celule: cât de aproape e rostul (0 = pe el) și sorții blocului în care ești. */
function rosturi(x: number, z: number, k: number): { rost: number; a: number; b: number; c: number } {
  const i = Math.floor(x), j = Math.floor(z); let d1 = 9, d2 = 9, u = 0, w = 0;
  for (let p = i - 1; p <= i + 1; p++) for (let q = j - 1; q <= j + 1; q++) { const X = p + 0.12 + 0.76 * amestec(p, q, k) - x, Z = q + 0.12 + 0.76 * amestec(p, q, k + 1) - z, d = Math.max(Math.abs(X) + 0.3 * Math.abs(Z), Math.abs(Z) + 0.3 * Math.abs(X)); if (d < d1) { d2 = d1; d1 = d; u = p; w = q; } else if (d < d2) d2 = d; }
  return { rost: d2 - d1, a: amestec(u, w, k + 2), b: amestec(u, w, k + 3) - 0.5, c: amestec(u, w, k + 4) - 0.5 };
}
/** Stâncă la zi: o spinare ruptă în blocuri de rosturi și în trepte de planurile de șistuozitate, aceleași în toată stânca; spre pantă se pierde în iarbă, spre vale cade drept. */
function strate(f: Fete, q: { x: number; z: number }, y0: number, o: { lung: number; lat: number; h: number; unghi: number; fata: number; cade: [number, number]; k: number }, rnd: () => number) {
  const cu = Math.cos(o.unghi), su = Math.sin(o.unghi), pas = clamp(Math.sqrt(o.lung * (o.lat + o.h)) * 0.03, 0.15, 0.75), nu = Math.ceil(o.lung / pas), sp = Math.ceil((o.lat * 0.72) / pas), nv = sp + Math.ceil((o.h * 1.15) / (pas * 0.8)) + 2, m = clamp(o.h * 0.62, 0.5, 3.4), th = clamp(o.h * 0.16, 0.13, 0.95), k = o.k * 11, s0 = rnd() * 50, ton0 = rnd();
  const V: { p: THREE.Vector3; l: number; t: number; h: number }[] = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    // de-a curmezișul: spinarea urcă din iarbă până la muchie, apoi fața ruptă coboară până la poale
    const X = ((i + (i % nu ? 0.7 * (rnd() - 0.5) : 0)) / nu - 0.5) * o.lung, w = j + (j % nv ? 0.6 * (rnd() - 0.5) : 0), t = clamp((w - sp) / (nv - sp), 0, 1), u = X / o.lung + 0.5, muchia = 0.2 + 0.1 * zgomot(X * (0.9 / m) + s0, 3.5) + 0.05 * zgomot(X * (2.6 / m) + s0, 8.5);
    let Z = (w < sp ? lerp(-0.5, muchia, w / sp) : lerp(muchia, muchia + 0.17, t)) * o.lat; const r = rosturi(X / (m * 1.7) + 0.3 * zgomot(X * 0.8 + s0, Z * 0.8), (w < sp ? Z : muchia * o.lat + t * o.h * 1.1) / m + 0.3 * zgomot(X * 0.8, w * 0.2 + s0), k);
    const lungul = clamp(0.66 + 0.75 * zgomot((X / o.lung) * 2.6 + s0, 1.5) + 0.35 * zgomot((X / o.lung) * 7 + s0, 4.5), 0.05, 1.15) * smooth(0, 0.2, Math.min(u, 1 - u)), inalt = o.h * lungul * (w < sp ? smooth(0.02, 0.8, w / sp) * (0.62 + 0.62 * r.a) : (0.7 + 0.46 * r.a) * (1 - t) - 0.25 * t);
    const loc = (Z: number) => [X * cu + Z * o.fata * su, -X * su + Z * o.fata * cu] as const, [x0, z0] = loc(Z), g0 = cota(q.x + x0, q.z + z0) - y0; let h = inalt + (r.b * X + r.c * Z) * 0.02 * (1 - t);
    // planurile de șistuozitate, aplecate după `cade`: pe spinare fac trepte, pe fața ruptă ies și intră ca foile unei cărți vechi
    const plan = g0 + h - o.cade[0] * x0 - o.cade[1] * z0, e = plan / th + 0.8 * zgomot(plan * (0.45 / th) + s0, 7.5) + 0.35 * r.c, foaie = Math.floor(e), fr = e - foaie, tare = smooth(0.12, 0.4, inalt), crapa = smooth(0.13, 0.02, r.rost) * smooth(0.2, 0.5, inalt), rand = amestec(foaie + 40, Math.floor(X / (m * 2.2) + s0), k + 7);
    if (w < sp) { h += (smooth(0.62, 0.95, fr) - fr) * th * 0.92 * tare - crapa * Math.min(0.5 * h, 0.3 * m * (0.4 + r.a)); } else Z += tare * (th * (1.1 * (rand - 0.5) - 0.7 * smooth(0.22, 0.02, Math.min(fr, 1 - fr))) + 0.34 * m * r.b - 0.22 * m * crapa);
    h += 0.05 * m * zgomot(X * 2.6 + s0, Z * 2.6) - (w < sp ? 0.16 * (1 - smooth(0.05, 0.3, w / sp)) : 0); // din pantă iese pe nesimțite, nu ca o placă pusă pe iarbă
    const [x, z] = loc(Z), g = cota(q.x + x, q.z + z) - y0, y = w < sp ? g + h : Math.max(g0 + h, g - 0.45), afara = i === 0 || i === nu || j === 0 || j === nv || y - g < 0.05;
    V.push({ p: new THREE.Vector3(x, afara ? g - (w < sp ? 0.1 : 0.45) : y, z), l: (0.9 + 0.3 * r.a + 0.16 * (rand - 0.5)) * (1 - 0.5 * crapa) * (0.93 + 0.14 * rnd()) * lerp(0.7, 1, smooth(0, 0.5, y - g)) * (w < sp ? 1 : 1 - 0.4 * smooth(0.2, 0.02, Math.min(fr, 1 - fr))), t: clamp(ton0 + 1.5 * r.b, 0, 1.4), h: afara ? 0 : 1 });
  }
  const w = nu + 1, tri = (a: (typeof V)[number], b: (typeof V)[number], c: (typeof V)[number]) => { if (a.h + b.h + c.h > 0) f.pune(a.p, b.p, c.p, [a.l, b.l, c.l], (a.t + b.t + c.t) / 3); };
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = V[j * w + i]!, b = V[j * w + i + 1]!, c = V[(j + 1) * w + i + 1]!, d = V[(j + 1) * w + i]!; // diagonala merge pe unde e muchia
    const l = Math.abs(a.p.y - c.p.y) < Math.abs(b.p.y - d.p.y) ? [[a, d, c], [a, c, b]] : [[a, d, b], [d, c, b]]; for (const [p, q, r] of l) o.fata > 0 ? tri(p!, q!, r!) : tri(p!, r!, q!); }
}

/** Un bloc desprins: șase fețe mari, cu muchiile și colțurile rupte. */
function bloc(f: Fete, o: { a: number; b: number; h: number; jos: number; unghi: number }, rnd: () => number) {
  const l: THREE.Vector3[] = [], cu = Math.cos(o.unghi), su = Math.sin(o.unghi), H = o.h + o.jos, ax = 0.42 * (rnd() - 0.5), az = 0.42 * (rnd() - 0.5), px = 0.28 * (rnd() - 0.5), pz = 0.28 * (rnd() - 0.5), ton = rnd();
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
    const ing = sy > 0 ? 0.64 + 0.3 * rnd() : 1.04, X = sx * o.a * ing * (0.84 + 0.26 * rnd()), Z = sz * o.b * ing * (0.84 + 0.26 * rnd()), Y = sy > 0 ? o.h * (0.78 + 0.24 * rnd() + px * sx + pz * sz) : -o.jos, r = 0.14 + 0.34 * rnd() ** 2; // vârful e tăiat pieziș, iar colțul rupt: trei puncte, câte unul pe fiecare muchie
    for (const [u, v, w] of [[r, 0, 0], [0, r * (0.5 + rnd()), 0], [0, 0, r]] as const) { const x = X * (1 - u) + ax * Y, z = Z * (1 - w) + az * Y; l.push(new THREE.Vector3(x * cu + z * su, Y - sy * v * H * 0.6, -x * su + z * cu)); }
  }
  const g = new ConvexGeometry(l), p = g.getAttribute("position"), A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), lum = (q: THREE.Vector3) => 0.72 + 0.4 * smooth(-0.2, 0.7, q.y / o.h);
  // fețele mari sunt aspre: straturi subțiri, sparte pe alocuri
  const k0 = rnd() * 50, aspru = 0.085 * Math.min(1.6, Math.max(o.a, o.b)), rupt = (q: THREE.Vector3) => q.clone().multiplyScalar(1 + (aspru / Math.max(0.4, q.length())) * (1.3 * zgomot((q.x + q.z) * 0.9 + k0, (q.y + 0.2 * q.x) * 5) + zgomot(q.x * 2.3 + q.y * 1.7, q.z * 2.3 + k0))), taie = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, n: number) => {
    if (n) { const x = a.clone().lerp(b, 0.5), y = b.clone().lerp(c, 0.5), z = c.clone().lerp(a, 0.5); taie(a, x, z, n - 1); taie(x, b, y, n - 1); taie(z, y, c, n - 1); taie(x, y, z, n - 1); return; }
    const l = 0.92 + 0.16 * rnd(), [u, v, w] = [rupt(a), rupt(b), rupt(c)]; f.pune(u, v, w, [lum(u) * l, lum(v) * l, lum(w) * l], ton); };
  // toate fețele se taie la fel de mărunt: altfel, pe muchia dintre una mare și una mică rămâneau crăpături prin care se vedea
  const fata = (i: number) => { A.fromBufferAttribute(p, i); B.fromBufferAttribute(p, i + 1); C.fromBufferAttribute(p, i + 2); return Math.max(A.distanceTo(B), B.distanceTo(C), C.distanceTo(A)); };
  let d = 0; for (let i = 0; i < p.count; i += 3) d = Math.max(d, fata(i)); for (let i = 0; i < p.count; i += 3) { fata(i); taie(A, B, C, d > 1.6 ? 3 : d > 0.7 ? 2 : 1); }
  g.dispose();
}

/** O față de stâncă plecată pe spate, de-a lungul potecii: un plan spart în lespezi lungi de rosturi, cu piciorul la `lateral`, adâncă de `lat` și înaltă de `h`; sus se pierde în pantă. Se scrie față de (q.x, y0, q.z). */
function plan(f: Fete, s: number, lateral: number, q: { x: number; z: number }, y0: number, o: { lung: number; lat: number; h: number; lum: number; k: number }, rnd: () => number) {
  const L = Math.hypot(o.lat, o.h), pas = clamp(Math.sqrt(o.lung * L) * 0.024, 0.22, 0.5), nu = Math.ceil(o.lung / pas), nv = Math.ceil(L / pas), sp = Math.ceil((0.3 * o.lat + 1.2) / pas), parte = Math.sign(lateral), cu = o.lat / L, su = o.h / L, k = o.k * 13, s0 = rnd() * 60, ax = langa(s, lateral), V: { p: THREE.Vector3; l: number; t: number; h: number }[] = [];
  // fețele lungi se îndoaie după potecă; cele scurte stau drepte, ca să nu se încrețească la coturi
  const la = (X: number, Z: number) => { if (o.lung > 16) return langa(s + X, lateral + parte * Z); const b = langa(s, lateral + parte); return { x: ax.x + ax.p.tx * X + (b.x - ax.x) * Z, z: ax.z + ax.p.tz * X + (b.z - ax.z) * Z }; };
  for (let i = 0; i <= nu; i++) {
    const X = ((i + (i % nu ? 0.55 * (rnd() - 0.5) : 0)) / nu - 0.5) * o.lung, u = X / o.lung + 0.5, p0 = la(X, 0), g0 = cota(p0.x, p0.z);
    // cât de sus ajunge fața: creasta e ruptă, iar la capete coboară în trepte
    const cat = clamp(smooth(0, 0.24, Math.min(u, 1 - u)) * (0.92 + 0.5 * zgomot(X * 0.16 + s0, 2.5) + 0.3 * zgomot(X * 0.6 + s0, 5.5)), 0, 1.15);
    for (let j = 0; j <= nv + sp; j++) {
      const v = Math.min(1, (j + (j && j < nv ? 0.5 * (rnd() - 0.5) : 0)) / nv), sus = Math.max(0, j - nv) / sp, D = v * L * cat, r = rosturi((X + 0.28 * D) / 1.25 + 0.35 * zgomot(X * 0.5 + s0, D * 0.3), D / 3.1 + 0.4 * zgomot(X * 0.7, D * 0.2 + s0), k), m = rosturi((X - 0.2 * D) / 0.5 + s0, D / 0.85 + 0.3 * zgomot(X, D), k + 5), mare = rosturi((X + 0.3 * D) / 4.6 + s0, D / 7, k + 9);
      const crapa = smooth(0.13, 0.02, r.rost), fir = smooth(0.1, 0.02, m.rost), iese = (0.75 * (mare.a - 0.5) + 0.5 * (r.a - 0.5) + 0.13 * (m.a - 0.5) + 0.3 * r.b * ((X / 1.25) % 1) - 0.32 * crapa - 0.06 * fir + 0.05 * (rnd() - 0.5)) * Math.min(1, L * cat * 0.3) * (1 - sus);
      const Z = D * cu + sus * sp * pas - iese * su, y = g0 + D * su + iese * cu, a = la(X, Z), g = cota(a.x, a.z), marg = i === 0 || i === nu || (j === nv + sp), Y = marg ? g - 0.4 : j === 0 ? Math.min(g, g0) - 0.4 : Math.max(lerp(y, g - 0.35, smooth(0, 1, sus)), g - 0.35);
      V.push({ p: new THREE.Vector3(a.x - q.x, Y - y0, a.z - q.z), l: o.lum * (1.02 + 0.2 * (r.a - 0.5) + 0.16 * (m.a - 0.5) + 0.1 * (rnd() - 0.5)) * (1 - 0.5 * crapa) * (1 - 0.22 * fir) * lerp(0.75, 1, smooth(0, 0.12, v)), t: clamp(0.4 + 1.2 * mare.b, 0, 1.2), h: Y > g - 0.02 ? 1 : 0 });
    }
  }
  const c0 = langa(s, lateral), c1 = langa(s, lateral + parte), afara = new THREE.Vector3((c0.x - c1.x) * su, 1.2 * cu + 0.15, (c0.z - c1.z) * su), w = nv + sp + 1, A = new THREE.Vector3(), B = new THREE.Vector3(), tri = (a: (typeof V)[number], b: (typeof V)[number], c: (typeof V)[number]) => { if (a.h + b.h + c.h < 1) return; const sus = A.subVectors(b.p, a.p).cross(B.subVectors(c.p, a.p)).dot(afara) >= 0; if (sus) f.pune(a.p, b.p, c.p, [a.l, b.l, c.l], (a.t + b.t + c.t) / 3); else f.pune(a.p, c.p, b.p, [a.l, c.l, b.l], (a.t + b.t + c.t) / 3); };
  for (let i = 0; i < nu; i++) for (let j = 0; j < w - 1; j++) { const a = V[i * w + j]!, b = V[i * w + j + 1]!, c = V[(i + 1) * w + j + 1]!, d = V[(i + 1) * w + j]!; if ((i + j) & 1) { tri(a, b, c); tri(a, c, d); } else { tri(a, b, d); tri(b, c, d); } }
}

export function aflorimente(g: THREE.Group) {
  const { aflorimente: l = [] } = reteta; if (!l.length) return;
  const mat = materialStanca(0.4); mat.vertexColors = true;
  // Straturile și fețele plecate sunt coji: unde panta din spate cade, li se vede dosul. Cu o singură față desenată, stânca ieșea găurită, cu cerul prin ea.
  const coaja = materialStanca(0.4); coaja.vertexColors = true; coaja.side = THREE.DoubleSide; coaja.shadowSide = THREE.BackSide;
  l.forEach(([s, lateral, lung, lat, h, fel, cade = 0], k) => {
    const rnd = seeded(1300 + k * 37), q = langa(s, lateral), y0 = cota(q.x, q.z), f = new Fete();
    // fața ruptă e spre vale; lângă potecă stânca merge pe lângă ea, mai departe stă de-a curmezișul pantei
    const e = Math.max(1.5, lat * 0.6), gx = cota(q.x + e, q.z) - cota(q.x - e, q.z), gz = cota(q.x, q.z + e) - cota(q.x, q.z - e), panta = Math.hypot(gx, gz) / (2 * e), spre = panta > 0.12 ? Math.atan2(-gx, -gz) : Math.atan2(q.p.x - q.x, q.p.z - q.z);
    const unghi = (Math.abs(lateral) > 14 && panta > 0.12 ? spre : Math.atan2(-q.p.tz, q.p.tx)) + 0.5 * (rnd() - 0.5), cu = Math.cos(unghi), su = Math.sin(unghi), sub = (x: number, z: number, r: number) => { let m = 0; for (let i = 0; i < 8; i++) { const t = (i / 8) * Math.PI * 2; m = Math.max(m, y0 - cota(q.x + x + Math.cos(t) * r, q.z + z + Math.sin(t) * r)); } return m; };
    if (fel === "bloc") bloc(f, { a: lung / 2, b: lat / 2, h, jos: clamp(sub(0, 0, Math.max(lung, lat) * 0.5) + 0.3, 0.3, 6), unghi }, rnd);
    else if (fel === "plan") plan(f, s, lateral, q, y0, { lung, lat, h, lum: cade || 1, k }, rnd);
    else { // fața ruptă e pe partea dinspre vale a stâncii
      const fata = Math.sin(spre) * su + Math.cos(spre) * cu > 0 ? 1 : -1; strate(f, q, y0, { lung, lat, h, unghi, fata, cade: [0.15 + 0.06 * (rnd() - 0.5) + cade, -0.09 + 0.06 * (rnd() - 0.5)], k }, rnd);
    }
    const m = new THREE.Mesh(f.gata(), fel === "bloc" ? mat : coaja); m.position.set(q.x, y0, q.z); m.castShadow = m.receiveShadow = true; m.userData.stanca = true; g.add(m); apropiate(g).push([m, h >= 2.4 ? 1100 : 260]);
  });
}
