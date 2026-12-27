// Ce au construit oamenii pe Jepii Mari: cantonul părăsit de piatră, coliba cu acoperiș verde, stâlpul liniei electrice și canalul acoperit cu dale.
import * as THREE from "three";
import { seeded } from "@/three/seeded";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { apropiate } from "./decor";
import { scoarta } from "./elemente";
import { reteta } from "./reteta";
import { cota, langa, lerp, punct } from "./teren";

type Panza = CanvasRenderingContext2D;
export const mat = (k: number, r = 0.9) => new THREE.MeshStandardMaterial({ color: k, roughness: r });
export const desen = (w: number, h: number, f: (x: Panza) => void) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; };
/** O cutie cu textura așezată la scară: `rep` metri pe o repetare. */
export const cutie = (c: THREE.Group, m: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, rep = 0) => {
  const b = new THREE.BoxGeometry(w, h, d); if (rep) { const u = b.getAttribute("uv"), n = b.getAttribute("normal"); for (let i = 0; i < u.count; i++) u.setXY(i, (u.getX(i) * (Math.abs(n.getX(i)) > 0.5 ? d : w)) / rep, (u.getY(i) * (Math.abs(n.getY(i)) > 0.5 ? d : h)) / rep); }
  const o = new THREE.Mesh(b, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; c.add(o); return o;
};
export const bara = (l: THREE.BufferGeometry[], a: THREE.Vector3, b: THREE.Vector3, w: number) => { const d = b.clone().sub(a), q = new THREE.BoxGeometry(w, d.length(), w); q.applyMatrix4(new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1))); l.push(q); };
export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** Acoperiș în patru ape peste un dreptunghi de w (pe x) pe d (pe z): coama merge pe direcția lungă. */
function patruApe(c: THREE.Group, m: THREE.Material, w: number, d: number, h: number, x: number, y: number, z: number) {
  const a = w / 2, b = d / 2, k = Math.max(0, b - a), P = [V(-a, 0, -b), V(a, 0, -b), V(a, 0, b), V(-a, 0, b), V(0, h, -k), V(0, h, k)], poz: number[] = [], uv: number[] = [];
  for (const [i, j, l] of [[1, 0, 4], [3, 2, 5], [2, 1, 4], [2, 4, 5], [0, 3, 5], [0, 5, 4]] as const) for (const q of [P[i]!, P[j]!, P[l]!]) { poz.push(q.x, q.y, q.z); const lat = i + j + l === 5 || i + j + l === 10; uv.push((lat ? q.x : q.z) / 3, ((lat ? b - Math.abs(q.z) : a - Math.abs(q.x))) / 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(poz, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
  const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; c.add(o);
}

/** Cantonul: fața lungă spre +x, anexa joasă spre +z, balconul de scânduri rupte în spate (−x), deasupra văii. */
export function canton(c: THREE.Group) {
  const rnd = seeded(19), L = 12.6, W = 7.6, SOCLU = 1.45, SUS = 4.55, X0 = 0; // lungimea (z), lățimea (x), soclul de piatră, streașina
  const piatra = new THREE.MeshStandardMaterial({ roughness: 0.95, map: desen(512, 512, (x) => { x.fillStyle = "#8d8778"; x.fillRect(0, 0, 512, 512); for (let j = 0; j < 11; j++) { let i = -rnd() * 50; while (i < 512) { const w = 34 + rnd() * 60, v = 92 + rnd() * 62; x.fillStyle = `rgb(${v + 8 * rnd()},${v - 2},${v - 14})`; x.beginPath(); x.roundRect(i, j * 46.5 + 3 * rnd(), w - 5, 41 - 6 * rnd(), 9); x.fill(); if (rnd() < 0.22) { x.fillStyle = "rgba(190,104,42,.55)"; x.beginPath(); x.arc(i + rnd() * w, j * 46.5 + rnd() * 40, 3 + 9 * rnd(), 0, 7); x.fill(); } i += w; } } }) });
  // tencuiala căzută pe alocuri, de se vede cărămida
  const caramizi = (x: Panza, a: number, b: number, r: number, turtit = 0.7) => { x.save(); x.beginPath(); for (let i = 0; i <= 14; i++) { const u = (i / 14) * 6.283, k = r * (0.75 + 0.45 * rnd()); x.lineTo(a + Math.cos(u) * k, b + Math.sin(u) * k * turtit); } x.closePath(); x.fillStyle = "#6d4a3b"; x.fill(); x.clip(); for (let j = -12; j < 12; j++) for (let i = -10; i < 10; i++) { const v = 0.75 + 0.45 * rnd(); x.fillStyle = `rgb(${138 * v},${86 * v},${66 * v})`; x.fillRect(a + i * 22 + (j & 1) * 11, b + j * 9, 20, 7.4); } x.restore(); };
  const tencuiala = (w: number, f: (x: Panza, W: number) => void) => new THREE.MeshStandardMaterial({ roughness: 0.95, map: desen(Math.round(w * 80), 248, (x) => { const m = Math.round(w * 80); x.fillStyle = "#a59c8c"; x.fillRect(0, 0, m, 248); for (let i = 0; i < 420; i++) { const v = 120 + rnd() * 70; x.fillStyle = `rgba(${v},${v - 6},${v - 18},.16)`; x.fillRect(rnd() * m, rnd() * 248, 6 + rnd() * 60, 4 + rnd() * 34); } x.strokeStyle = "rgba(70,62,52,.4)"; for (let i = 0; i < 7; i++) { x.beginPath(); let a = rnd() * m, b = rnd() * 90; x.moveTo(a, b); for (let k = 0; k < 7; k++) x.lineTo((a += 22 * (rnd() - 0.5)), (b += 24 * rnd())); x.stroke(); } f(x, m); }) });
  // fața: semnul cu munte și cruce din dreapta ușii, zidul rupt sub el și la colț; privit din față, dreapta e spre −z
  const fata = tencuiala(L, (x, m) => { x.save(); x.translate(m * 0.815, 92); x.fillStyle = "#dcd8cc"; x.beginPath(); x.moveTo(0, -56); x.lineTo(76, 52); x.lineTo(-76, 52); x.fill(); x.fillStyle = "#5f7d6b"; x.beginPath(); x.moveTo(0, -36); x.lineTo(46, 34); x.lineTo(-46, 34); x.fill(); x.restore(); caramizi(x, m * 0.83, 206, 48, 0.62); caramizi(x, m * 0.985, 70, 42, 1.7); caramizi(x, m * 0.4, 40, 12); x.fillStyle = "rgba(150,58,44,.45)"; for (const [a, b] of [[0.3, 190], [0.34, 196], [0.56, 208], [0.585, 214], [0.7, 176]] as const) x.fillRect(m * a, b, 26, 3); });
  const capat = tencuiala(W, (x, m) => { caramizi(x, m * 0.72, 60, 76, 1.1); caramizi(x, m * 0.3, 190, 34); }), spate = tencuiala(L, (x, m) => { caramizi(x, m * 0.12, 70, 90, 1); caramizi(x, m * 0.55, 190, 44); caramizi(x, m * 0.8, 40, 28); });
  const rugina = new THREE.MeshStandardMaterial({ roughness: 0.75, map: desen(256, 256, (x) => { x.fillStyle = "#6f4234"; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 260; i++) { const v = rnd(); x.fillStyle = v < 0.72 ? `rgba(${92 + 48 * rnd()},${54 + 24 * rnd()},${40 + 18 * rnd()},.5)` : "rgba(170,160,150,.35)"; x.fillRect(rnd() * 256, rnd() * 256, 6 + rnd() * 26, 20 + rnd() * 90); } x.fillStyle = "rgba(50,24,16,.55)"; for (let i = 0; i < 5; i++) x.fillRect(i * 51.2, 0, 2.5, 256); }) });
  const tabla = new THREE.MeshStandardMaterial({ roughness: 0.6, metalness: 0.2, map: desen(256, 256, (x) => { x.fillStyle = "#8b8f92"; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 90; i++) { x.fillStyle = rnd() < 0.2 ? "rgba(140,80,56,.35)" : "rgba(196,200,202,.25)"; x.fillRect(rnd() * 256, rnd() * 256, 10 + rnd() * 30, 20 + rnd() * 80); } x.fillStyle = "rgba(40,42,44,.5)"; for (let i = 0; i < 5; i++) x.fillRect(i * 51.2, 0, 2.5, 256); }) });
  const oblon = new THREE.MeshStandardMaterial({ roughness: 0.85, map: desen(128, 160, (x) => { for (let i = 0; i < 5; i++) { const v = 0.85 + 0.25 * rnd(); x.fillStyle = `rgb(${164 * v},${84 * v},${44 * v})`; x.fillRect(i * 25.6, 0, 24.4, 160); } x.fillStyle = "rgba(60,26,14,.5)"; for (let i = 0; i < 40; i++) x.fillRect(rnd() * 128, rnd() * 160, 2, 6 + rnd() * 30); }) });
  const usa = new THREE.MeshStandardMaterial({ roughness: 0.6, metalness: 0.25, map: desen(128, 256, (x) => { x.fillStyle = "#66788c"; x.fillRect(0, 0, 128, 256); for (let i = 0; i < 90; i++) { x.fillStyle = rnd() < 0.35 ? "rgba(122,66,44,.45)" : "rgba(150,168,186,.3)"; x.fillRect(rnd() * 128, rnd() * 256, 3 + rnd() * 18, 3 + rnd() * 26); } x.fillStyle = "rgba(30,36,44,.6)"; x.fillRect(0, 126, 128, 4); x.fillRect(62, 0, 3, 256); }) }), beton = mat(0x8b857a), lemn = mat(0x8a8378), fier = mat(0x7d4632, 0.8), albastru = mat(0x2d6cb0, 0.6), intuneric = mat(0x191714);
  const x0 = X0 - W / 2, zid = SUS - SOCLU, f = x0 + W / 2; // f = planul feței
  cutie(c, piatra, W + 0.14, SOCLU + 3.4, L + 0.14, x0, (SOCLU - 3.4) / 2, 0, 3); cutie(c, beton, W + 0.24, 0.1, L + 0.24, x0, SOCLU, 0);
  // corpul: fiecare față cu tencuiala ei
  { const b = new THREE.BoxGeometry(W, zid, L), o = new THREE.Mesh(b, [fata, spate, beton, beton, capat, capat]); o.position.set(x0, SOCLU + zid / 2, 0); o.castShadow = o.receiveShadow = true; c.add(o); }
  patruApe(c, rugina, W + 1, L + 1, 1.95, x0, SUS - 0.02, 0); cutie(c, mat(0x5b3a2d), W + 0.96, 0.12, L + 0.96, x0, SUS - 0.06, 0);
  const cos = new THREE.MeshStandardMaterial({ roughness: 0.95, map: desen(64, 96, (x) => { x.fillStyle = "#7a5140"; x.fillRect(0, 0, 64, 96); for (let j = 0; j < 12; j++) for (let i = 0; i < 4; i++) { const v = 0.8 + 0.4 * rnd(); x.fillStyle = `rgb(${128 * v},${84 * v},${66 * v})`; x.fillRect(i * 17 - (j & 1) * 8, j * 8, 15.5, 6.6); } }) });
  for (const z of [1.7, -1.5]) { cutie(c, cos, 0.62, 1.5, 0.62, x0 - 0.2, SUS + 2.1, z); cutie(c, beton, 0.76, 0.12, 0.76, x0 - 0.2, SUS + 2.88, z); }
  // fața: două obloane portocalii, ușa de tablă cu trepte, tăblița albastră și semnul de pe colț
  for (const z of [3.5, -1.35]) { cutie(c, oblon, 0.1, 1.6, 1.12, f + 0.03, SOCLU + 1.42, z); cutie(c, beton, 0.16, 0.1, 1.3, f + 0.04, SOCLU + 0.58, z); }
  cutie(c, usa, 0.1, 2.05, 1.08, f + 0.02, SOCLU + 1.02, 0.95); for (let i = 0; i < 6; i++) cutie(c, beton, 0.36, 0.24 + (5 - i) * 0.24, 1.7, f + 0.28 + i * 0.32, ((5 - i) * 0.24) / 2, 0.95);
  cutie(c, albastru, 0.04, 0.62, 0.95, f + 0.03, SOCLU + 1.75, -5.15);
  const semn = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshStandardMaterial({ roughness: 0.8, map: desen(128, 128, (x) => { x.fillStyle = "#eeeee8"; x.fillRect(0, 0, 128, 128); x.fillStyle = reteta.semn.culoare; x.beginPath(); x.moveTo(64, 18); x.lineTo(114, 108); x.lineTo(14, 108); x.fill(); }) })); semn.position.set(f + 0.012, SOCLU + 0.75, -5.75); semn.rotation.y = Math.PI / 2; c.add(semn);
  // capătul dinspre potecă (−z): fereastră cu oblon sus, ușa de fier dată de perete jos
  cutie(c, oblon, 1.05, 1.5, 0.1, x0 + 1.2, SOCLU + 1.45, -L / 2 - 0.03); cutie(c, intuneric, 0.95, 1.95, 0.1, x0 - W / 2 + 0.85, SOCLU - 0.55, -L / 2 - 0.05); { const o = cutie(c, usa, 0.06, 1.95, 0.95, x0 - W / 2 + 0.36, SOCLU - 0.55, -L / 2 - 0.5); o.rotation.y = 0.25; }
  // spatele: ferestre bătute în scânduri și balconul de lemn rupt, cu balustradă ruginită, peste vale
  for (const z of [-3.6, 0.4, 4]) cutie(c, z ? oblon : intuneric, 0.1, 1.45, 1.1, x0 - W / 2 - 0.03, SOCLU + 1.4, z);
  const BL = 2, by = 0.35, bx = x0 - W / 2; for (let z = -L / 2 + 0.2; z < L / 2; z += 0.17) if (z < -L / 2 + 5 ? rnd() > 0.12 : rnd() > 0.72) cutie(c, lemn, z < -L / 2 + 5 ? BL - 0.75 * Math.floor(rnd() * 1.6) : BL, 0.05, 0.155, bx - (z < -L / 2 + 5 ? BL / 2 - 0.1 : BL / 2), by, z).rotation.x = 0.03 * (rnd() - 0.5);
  for (const u of [0.12, 1, BL]) cutie(c, fier, 0.08, 0.12, L, bx - u, by - 0.09, 0); for (let z = -L / 2 + 0.1; z <= L / 2; z += 2.07) { cutie(c, fier, 0.05, 1.05, 0.05, bx - BL, by + 0.5, z); cutie(c, fier, BL, 0.08, 0.07, bx - BL / 2, by - 0.1, z); cutie(c, fier, 0.09, 4, 0.09, bx - BL + 0.1, by - 2.1, z); }
  for (const y of [0.55, 1.03]) cutie(c, fier, 0.045, 0.045, L, bx - BL, by + y, 0);
  // anexa: mai joasă și mai îngustă, de piatră, cu acoperiș de tablă cenușie
  const AL = 5, AW = 5.4, az = L / 2 + AL / 2, ax = f - 0.9 - AW / 2; cutie(c, piatra, AW, 5.6, AL, ax, -0.1, az, 3); cutie(c, mat(0xb0a898), 0.04, 1.2, AL - 0.3, f - 0.9 + 0.01, 1.7, az + 0.1); patruApe(c, tabla, AW + 0.7, AL + 0.9, 1.15, ax, 2.68, az + 0.1); cutie(c, usa, 0.1, 1.95, 0.95, f - 0.87, 1, az + 1.3); cutie(c, mat(0x9fb0bd), 0.1, 0.95, 0.9, f - 0.87, 1.45, az - 1);
  // scânduri și moloz lângă perete
  for (let i = 0; i < 9; i++) { const o = cutie(c, i % 3 ? lemn : beton, 0.3 + rnd() * 0.5, 0.08 + 0.14 * rnd(), 0.18 + rnd() * 0.4, f + 0.7 + rnd() * 2.4, 0.08, -L / 2 + 0.4 + rnd() * 4); o.rotation.y = rnd() * 3; }
}

/** Coliba de lângă drumul spre cascadă: bârne închise, acoperiș de tablă verde-albăstruie, gard cu vârful roșu. */
export function coliba(c: THREE.Group) {
  const lemn = mat(0x33261d), rosu = mat(0xa8382a, 0.7), tabla = new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.25, map: desen(128, 128, (x) => { x.fillStyle = "#184a50"; x.fillRect(0, 0, 128, 128); x.fillStyle = "rgba(8,30,34,.7)"; for (let i = 0; i < 8; i++) x.fillRect(i * 16, 0, 2.5, 128); x.fillStyle = "rgba(120,190,190,.35)"; for (let i = 0; i < 8; i++) x.fillRect(i * 16 + 5, 0, 2, 128); x.fillStyle = "rgba(8,30,34,.45)"; for (let j = 0; j < 4; j++) x.fillRect(0, j * 32, 128, 2); }) });
  const L = 5.6, W = 4.4, H = 2.3; cutie(c, lemn, L, H + 1.4, W, -L / 2, H / 2 - 0.7, 0);
  const fr = new THREE.ExtrudeGeometry(new THREE.Shape([[-W / 2, 0], [W / 2, 0], [0, 2]].map(([a, b]) => new THREE.Vector2(a, b))), { depth: L, bevelEnabled: false }); fr.rotateY(Math.PI / 2); const m = new THREE.Mesh(fr, lemn); m.position.set(-L, H, 0); m.castShadow = true; c.add(m);
  const a = Math.atan2(2, W / 2), lung = Math.hypot(2, W / 2) + 0.7; for (const s of [1, -1]) { const p = cutie(c, tabla, L + 1.2, 0.07, lung, -L / 2, H + 0.86, s * (W / 4 + 0.2), 2); p.rotation.x = s * a; }
  cutie(c, mat(0x1c1511), 0.08, 1.9, 0.9, 0.02, 0.95, -0.9); cutie(c, mat(0x1a2024, 0.3), 0.08, 0.8, 1, 0.02, 1.4, 1);
  for (const y of [0.45, 0.8]) cutie(c, lemn, 0.05, 0.1, 5, 1.3, y, W / 2 + 2.2); cutie(c, rosu, 0.07, 0.09, 5, 1.3, 1.1, W / 2 + 2.2); for (let z = 0; z <= 5; z += 1.25) cutie(c, lemn, 0.1, 1.5, 0.1, 1.3, 0.4, W / 2 - 0.3 + z);
}

/** Stâlpul liniei electrice: patru picioare care se strâng, zăbrele în X, două console sus și firele care pleacă peste vale. */
export function piloni(g: THREE.Group) {
  const legati = new Set((reteta.firePiloni ?? []).flat()), capete: THREE.Vector3[][] = [], linie = (poz: number[]) => { const lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.Float32BufferAttribute(poz, 3)); return new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x3b3f46, transparent: true, opacity: 0.7 })); };
  for (const [nr, [s, l, h, fire]] of (reteta.piloni ?? []).entries()) {
    const q = langa(s, l), c = new THREE.Group(), y0 = cota(q.x, q.z), bare: THREE.BufferGeometry[] = [], R = h * 0.1, dir = Math.atan2(q.p.tx, q.p.tz) - (fire * Math.PI) / 180; c.position.set(q.x, y0, q.z); c.rotation.y = dir; // +z = încotro merg firele
    const raza = (t: number) => (t < 0.78 ? lerp(R, R * 0.3, t / 0.78) : R * 0.3), colt = (t: number, k: number) => { const r = raza(t), [i, j] = [[1, 1], [1, -1], [-1, -1], [-1, 1]][k % 4]!; return V(i! * r, t * h, j! * r); };
    const T = [0, 0.13, 0.25, 0.36, 0.46, 0.55, 0.63, 0.71, 0.78, 0.86, 0.93, 1];
    for (let k = 0; k < 4; k++) for (let i = 0; i < T.length - 1; i++) { const a = T[i]!, b = T[i + 1]!; bara(bare, colt(a, k), colt(b, k), 0.13); bara(bare, colt(b, k), colt(b, k + 1), 0.07); bara(bare, colt(a, k), colt(b, k + 1), 0.055); bara(bare, colt(a, k + 1), colt(b, k), 0.055); }
    const prinderi: THREE.Vector3[] = []; for (const [t, lat] of [[0.8, 1.7], [0.98, 1.35]] as const) for (const e of [1, -1]) { const v = V(e * lat, t * h, 0); for (const j of [1, -1]) { bara(bare, V(e * R * 0.3, t * h, j * R * 0.3), v, 0.07); bara(bare, V(e * R * 0.3, (t - 0.055) * h, j * R * 0.3), v, 0.06); } prinderi.push(v.clone().setY(t * h - 0.35)); bara(bare, v, v.clone().setY(t * h - 0.4), 0.09); }
    const m = new THREE.Mesh(mergeGeometries(bare), mat(0x6a3d30, 0.8)); m.castShadow = true; c.add(m);
    // tălpile de beton merg până în pământ, oricât de înclinat ar fi
    c.updateMatrixWorld(); for (let k = 0; k < 4; k++) { const v = colt(0, k), w = v.clone().applyMatrix4(c.matrixWorld), jos = cota(w.x, w.z) - y0, b = new THREE.Mesh(new THREE.BoxGeometry(0.62, Math.abs(jos) + 0.7, 0.62), mat(0x8f8a80)); b.position.set(v.x, jos / 2 - 0.15, v.z); b.castShadow = b.receiveShadow = true; c.add(b); }
    capete[nr] = prinderi.map((p) => p.clone().applyMatrix4(c.matrixWorld)); if (legati.has(nr)) { g.add(c); continue; }
    const poz: number[] = []; for (const p of prinderi) for (const [e, cade] of [[1, 95], [-1, -70]] as const) for (let i = 0; i < 24; i++) for (const t of [i / 24, (i + 1) / 24]) poz.push(p.x, p.y - cade * t - 26 * 4 * t * (1 - t) * 0.5, e * 260 * t);
    c.add(linie(poz)); g.add(c);
  }
  // firele dintre stâlpii legați: fiecare de cel mai apropiat capăt de pe aceeași treaptă, cu săgeată după cât de lung e golul
  for (const [a, b] of reteta.firePiloni ?? []) {
    const poz: number[] = [], A = capete[a]!, B = capete[b]!, drept = A[0]!.distanceTo(B[0]!) + A[1]!.distanceTo(B[1]!) <= A[0]!.distanceTo(B[1]!) + A[1]!.distanceTo(B[0]!);
    A.forEach((u, i) => { const v = B[drept ? i : i ^ 1]!, sag = Math.min(u.distanceTo(v) * 0.03, 9); for (let k = 0; k < 32; k++) for (const t of [k / 32, (k + 1) / 32]) poz.push(lerp(u.x, v.x, t), lerp(u.y, v.y, t) - sag * 4 * t * (1 - t), lerp(u.z, v.z, t)); });
    g.add(linie(poz));
  }
}

/** Canalul de lângă potecă, acoperit cu dale de beton puse una lângă alta. */
export function dale(g: THREE.Group) {
  const rnd = seeded(47), beton = mat(0x938d80);
  for (const [de, la, l] of reteta.dale ?? []) for (let s0 = de; s0 < la; s0 += 16) {
    const lista: THREE.BufferGeometry[] = [];
    for (let s = s0; s < Math.min(la, s0 + 16); s += 0.62) { const p = punct(s), q = langa(s, l), a = langa(s + 1, l), b = new THREE.BoxGeometry(1.0, 0.3, 0.585); b.applyMatrix4(new THREE.Matrix4().compose(V(q.x, Math.min(Math.max(cota(q.x, q.z) - 0.05, p.y - 0.05), p.y + 0.22) + 0.015 * rnd(), q.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.atan2(p.y - punct(s + 1).y, 1), Math.atan2(a.x - q.x, a.z - q.z) + 0.02 * (rnd() - 0.5), 0.02 * (rnd() - 0.5), "YXZ")), V(1, 1, 1))); lista.push(b); }
    const m = new THREE.Mesh(mergeGeometries(lista), beton); m.castShadow = m.receiveShadow = true; m.geometry.computeBoundingSphere(); g.add(m); apropiate(g).push([m, 120]);
  }
}

/** Tăblițele albastre de avertizare, întoarse spre cel care urcă. */
export function avize(g: THREE.Group) {
  for (const [s, l, h, randuri] of reteta.avize ?? []) {
    const q = langa(s, l), o = langa(s + 7, 0), y = cota(q.x, q.z), c = new THREE.Group(); c.position.set(q.x, y, q.z); c.rotation.y = Math.atan2(o.x - q.x, o.z - q.z);
    const fata = new THREE.MeshStandardMaterial({ roughness: 0.6, map: desen(768, 480, (x) => { x.fillStyle = "#1f5fa8"; x.fillRect(0, 0, 768, 480); x.strokeStyle = "#f2f2ee"; x.lineWidth = 8; x.strokeRect(14, 14, 740, 452); x.fillStyle = "#f2f2ee"; x.textAlign = "center"; randuri.forEach((r, i) => { const ultim = i === randuri.length - 1; x.font = `${ultim ? 800 : 700} ${ultim ? 66 : 48}px Manrope, sans-serif`; x.fillText(r, 384, 104 + i * ((480 - 150) / (randuri.length - 1)), 700); }); }) }), spate = mat(0x7c7f82, 0.6);
    const p = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.69, 0.025), [spate, spate, spate, spate, fata, spate]); p.position.set(0, h, 0.06); p.castShadow = true; c.add(p); cutie(c, mat(0x5e4a38), 0.09, h + 0.7, 0.09, 0, (h + 0.1) / 2, 0); g.add(c);
  }
}

/** Bușteanul căzut și țeava care trec pe deasupra potecii. */
export function peste(g: THREE.Group) {
  for (const [s, unghi, h, lung, raza, ridicat, fel] of reteta.peste ?? []) {
    const p = punct(s), a = Math.atan2(p.tx, p.tz) + (unghi * Math.PI) / 180, d = V(Math.sin(a), 0, Math.cos(a)), munte = Math.sign(d.x * p.tz * p.sus - d.z * p.tx * p.sus) || 1; d.y = (munte * ridicat) / lung;
    const o = new THREE.Mesh(new THREE.CylinderGeometry(raza * (fel === "teava" ? 1 : 0.8), raza, lung, 16), fel === "teava" ? mat(0x17181a, 0.45) : new THREE.MeshStandardMaterial({ map: scoarta(), roughness: 1, color: 0xb9c79a }));
    o.position.set(p.x, p.y + h, p.z); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); o.castShadow = o.receiveShadow = true; o.geometry.computeBoundingSphere(); g.add(o); apropiate(g).push([o, 140]);
  }
}
