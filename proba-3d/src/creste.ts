// Creste și vârfuri de calcar: fețe abrupte, colțuroase, tăiate în praguri aplecate, cu jnepeni pe polițe. Relieful de 30 m le face dealuri rotunde.
// Fiecare e o plasă deasă pusă peste teren: o creastă dată prin puncte, din care cad fețe drepte, apoi văiugi, praguri și muchii.
import * as THREE from "three";
import { ConvexGeometry } from "three/addons/geometries/ConvexGeometry.js";
import type { TallTree } from "@/three/tallWoods";
import { seeded } from "@/three/seeded";
import { materialStanca } from "./pamant";
import { bucata, type Reteta, reteta } from "./reteta";
import { aproape, clamp, cota, lerp, smooth, zgomot } from "./teren";

type Creasta = NonNullable<Reteta["creste"]>[number];
interface Roca { x0: number; z0: number; nx: number; nz: number; pas: number; y: Float32Array; sol: Float32Array; prag: Float32Array; raza: number }
const muchie = (x: number, y: number) => 1 - 2.4 * Math.abs(zgomot(x, y)), sorti = (a: number, b: number) => { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/** Blocuri colțuroase: fiecare celulă e o față dreaptă, aplecată și ridicată altfel decât vecinele; între ele, o crăpătură. */
function blocuri(x: number, z: number, k: number): number {
  const i = Math.floor(x), j = Math.floor(z); let a = 9, b = 9, p = 0, q = 0, dx = 0, dz = 0;
  for (let n = j - 1; n <= j + 1; n++) for (let m = i - 1; m <= i + 1; m++) { const u = m + 0.1 + 0.8 * sorti(m + k * 57, n), v = n + 0.1 + 0.8 * sorti(m, n + k * 91 + 7), e = Math.hypot(u - x, v - z); if (e < a) { b = a; a = e; p = m; q = n; dx = x - u; dz = z - v; } else if (e < b) b = e; }
  return sorti(p + 13, q + k * 31) - 0.5 + 1.2 * (sorti(p + k * 17, q + 5) - 0.5) * dx + 1.2 * (sorti(p + 29, q + k * 43) - 0.5) * dz - 0.35 * (1 - smooth(0, 0.16, b - a));
}

function roca(c: Creasta, k: number): Roca {
  const { pas, colti } = c, P = c.praguri, inalt = c.inaltPrag ?? 6, S = c.scara ?? 1;
  // creasta, din jumătate în jumătate de metru
  const m: [number, number, number, number][] = []; c.linie.forEach((a, i) => { const b = c.linie[i + 1]; if (!b) { m.push([...a]); return; } const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / Math.max(0.5, pas * (c.lespezi ? 0.6 : 1.5)))); for (let j = 0; j < n; j++) m.push([0, 1, 2, 3].map((q) => lerp(a[q]!, b[q]!, j / n)) as [number, number, number, number]); });
  const f = c.fete.map(([spre, panta]) => ({ x: Math.sin((spre * Math.PI) / 180), z: -Math.cos((spre * Math.PI) / 180), panta }));
  const cap = c.linie[c.linie.length - 1]!, dl = Math.hypot(cap[0] - c.linie[0]![0], cap[1] - c.linie[0]![1]) || 1, dir = { x: (cap[0] - c.linie[0]![0]) / dl, z: (cap[1] - c.linie[0]![1]) / dl };
  const M = c.margine, x0 = Math.min(...m.map((q) => q[0])) - M, x1 = Math.max(...m.map((q) => q[0])) + M, z0 = Math.min(...m.map((q) => q[1])) - M, z1 = Math.max(...m.map((q) => q[1])) + M;
  const nx = Math.ceil((x1 - x0) / pas) + 1, nz = Math.ceil((z1 - z0) / pas) + 1, y = new Float32Array(nx * nz), sol = new Float32Array(nx * nz), prag = new Float32Array(nx * nz);
  // cota terenului, mai rar: e scumpă
  const R = Math.max(1, Math.round((pas > 1 ? 3.4 : 0.9) / pas)), rx = Math.ceil((nx - 1) / R) + 1, rz = Math.ceil((nz - 1) / R) + 1, rar = new Float32Array(rx * rz); for (let j = 0; j < rz; j++) for (let i = 0; i < rx; i++) rar[j * rx + i] = cota(x0 + i * R * pas, z0 + j * R * pas);
  // sub lespezi, forma mare a terenului, fără asperitățile lui
  const lin = c.lespezi ? rar.map((_, o) => { const i = o % rx, j = (o / rx) | 0; let a = 0, n = 0; for (let v = -2; v <= 2; v++) for (let u = -2; u <= 2; u++) if (i + u >= 0 && j + v >= 0 && i + u < rx && j + v < rz) { const w = 9 - u * u - v * v; a += w * rar[(j + v) * rx + i + u]!; n += w; } return a / n; }) : rar;
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = x0 + i * pas, z = z0 + j * pas, o = j * nx + i; let h = -1e9, fi = 0, al2 = 0;
    { const p = Math.min(i / R, rx - 1.001), q = Math.min(j / R, rz - 1.001), a = p | 0, b = q | 0, e = b * rx + a; sol[o] = lerp(lerp(rar[e]!, rar[e + 1]!, p - a), lerp(rar[e + rx]!, rar[e + rx + 1]!, p - a), q - b); }
    for (const q of m) { if (q[2] <= h) continue; let g = 0, g2 = 0, e = 0; for (let t = 0; t < f.length; t++) { const v = ((x - q[0]) * f[t]!.x + (z - q[1]) * f[t]!.z) * f[t]!.panta; if (v > g) { g2 = g; g = v; e = t; } else if (v > g2) g2 = v; } g = Math.max(0, g - q[3] * f[e]!.panta); if (q[2] - g > h) { h = q[2] - g; fi = e; al2 = g - g2; } }
    let acopera = c.fete[fi]![2] ?? 0;
    if (c.lespezi && acopera) { const p = clamp(Math.round(i / R), 1, rx - 2), e = clamp(Math.round(j / R), 1, rz - 2) * rx + p; acopera = lerp(-4, acopera, smooth(0.8, 1.15, Math.hypot(rar[e + 1]! - rar[e - 1]!, rar[e + rx]! - rar[e - rx]!) / (2 * R * pas))); } // conurile de grohotiș rămân descoperite
    if (c.lespezi ? acopera > -1 : acopera) { const e = Math.min(i, j, nx - 1 - i, nz - 1 - j) * pas; let b0 = sol[o]!; if (c.lespezi) { const p = Math.min(i / R, rx - 1.001), q = Math.min(j / R, rz - 1.001), a = p | 0, b = q | 0, e = b * rx + a; b0 = lerp(lerp(lin[e]!, lin[e + 1]!, p - a), lerp(lin[e + rx]!, lin[e + rx + 1]!, p - a), q - b); } h = Math.max(h, b0 + acopera * smooth(0, 14, e + 9 * zgomot(x * 0.05, z * 0.05) - 9) * 1.6 - 0.6 * acopera); }
    const l = aproape(x, z), langaPoteca = l ? l.d - bucata(l.s).lat / 2 - (c.liber ?? 0.4) : 99; if (langaPoteca < 0.05) { y[o] = sol[o]! - 0.8; continue; } // poteca rămâne liberă
    if (langaPoteca < 9) h = Math.min(h, Math.max(sol[o]!, l!.y - 0.35) - 0.4 + 0.3 * langaPoteca + 1.1 * Math.max(0, langaPoteca - 1.8));
    if (h < sol[o]! - 6) { y[o] = h; continue; }
    const F = f[fi]!, u = x * -F.z + z * F.x, jos = (x * F.x + z * F.z) * 0.22, fw = smooth(0, 3, al2); // de-a lungul feței; văiugile coboară drept pe ea
    if (c.lespezi) { // lespezi în picioare: fâșii lungi pe linia de cădere a feței, fiecare plană și ieșită altfel decât vecina
      const w = c.lespezi, inLung = Math.abs(F.x * dir.x + F.z * dir.z) < 0.75, A = inLung ? x * dir.x + z * dir.z : x * -dir.z + z * dir.x, a = A / w + 0.9 * zgomot(x * 0.3 / w + k, z * 0.3 / w) + 0.25 * zgomot(x / w, z / w + k), b = h / (w * 3.4) + 0.5 * zgomot(a * 0.7, k + 0.5);
      y[o] = h + w * colti * (0.42 * blocuri(a, b, k + 1) + 0.24 * blocuri(a * 2.3 + 5, b * 1.9, k + 2)) * smooth(0, 1.8, langaPoteca); continue;
    }
    const h0 = h;
    // contraforturi și văiugi mari, apoi praguri aplecate, cu polițe
    const X = x / S, Z = z / S, U = u / S, J = jos / S;
    h += colti * (1.2 * lerp(0.2, Math.min(0.25, muchie(U * 0.105 + k * 3.1, J * 0.5 + 7)), fw) + 1.1 * zgomot(X * 0.13 + k, Z * 0.13));
    const tare = P * smooth(-0.45, 0.35, zgomot(X * 0.055 + 9, Z * 0.055 + k) + 0.5 * zgomot(X * 0.16, Z * 0.16 + 3)), t = (h - c.aplecat * (x - x0) + 1.5 * S * zgomot(X * 0.11 + 4, Z * 0.11)) / inalt, fr = t - Math.floor(t); h += inalt * 0.8 * tare * (smooth(0, 0.34, fr) - fr);
    const t2 = (h - c.aplecat * 1.3 * (x - x0)) / (1.5 * S) + 0.6 * zgomot(X * 0.4, Z * 0.4 + k), f2 = t2 - Math.floor(t2); h += 0.75 * S * P * (0.5 + zgomot(X * 0.21 + 2, Z * 0.21)) * (smooth(0, 0.4, f2) - f2);
    // blocuri și crăpături, de la câțiva metri la câteva palme; pe fețele drepte sunt mai înalte decât late
    const bu = lerp(X, U, fw), bj = lerp(Z, J * 2.9, fw); h += colti * ((pas < 0.5 ? 0.8 : 1.4) * blocuri(bu * 0.17 + 0.3 * zgomot(X * 0.2, Z * 0.2), bj * 0.17, k + 1) + 0.8 * blocuri(bu * 0.46, bj * 0.46, k + 2) + (pas < 0.75 * S ? 0.5 * blocuri(X * 1.1, Z * 1.1, k + 3) : 0) + (pas < 0.3 ? 0.24 * blocuri(x * 2.4, z * 2.4, k + 4) : 0));
    prag[o] = tare * smooth(0.3, 0.42, fr) * (1 - smooth(0.86, 1, fr));
    const iese = h - h0, tavan = 1.1 * colti * S; y[o] = h0 + (iese > 0 ? tavan * Math.tanh(iese / tavan) : iese) * smooth(0, 1.8, langaPoteca); // vârfurile subțiri se tocesc
  }
  return { x0, z0, nx, nz, pas, y, sol, prag, raza: c.raza ?? 1400 };
}
let gata: Roca[] | null = null;
const roci = () => (gata ??= (reteta.creste ?? []).map(roca));
/** Cota stâncii într-un loc și cât e de poliță; null unde nu e. */
function pe(r: Roca, x: number, z: number): { y: number; prag: number; panta: number } | null {
  const i = Math.round((x - r.x0) / r.pas), j = Math.round((z - r.z0) / r.pas); if (i < 1 || j < 1 || i > r.nx - 2 || j > r.nz - 2) return null;
  const o = j * r.nx + i; if (r.y[o]! < r.sol[o]! + 0.1) return null; return { y: r.y[o]!, prag: r.prag[o]!, panta: Math.hypot(r.y[o + 1]! - r.y[o - 1]!, r.y[o + r.nx]! - r.y[o - r.nx]!) / (2 * r.pas) };
}
/** Dacă locul e pe o creastă din rețetă. */
export const peCreasta = (x: number, z: number) => roci().some((r) => pe(r, x, z));
/** Unde cresc jnepenii: în petice, pe polițe și pe ce e mai puțin abrupt. */
const cuJnepeni = (c: Creasta, x: number, z: number, prag: number, panta: number) => c.jnepeni > 0 && prag * 0.75 + 0.5 * smooth(1.9, 0.7, panta) + 0.55 * zgomot(x * 0.09 + 3, z * 0.09) + 0.25 * zgomot(x * 0.3, z * 0.3) > 1.15 - c.jnepeni;

/** Scoate arborii care ar sta în stâncă și pune jnepenii de pe polițe, tufișurile de sub pereți și molizii răzleți. Nu atinge șirul de numere la întâmplare al pădurii. */
export function verdePeCreste(t: TallTree[]): TallTree[] {
  if (!reteta.creste) return t;
  const rnd = seeded(431), R = roci(), sus = (x: number, z: number) => { let y = -1e9, pr = 0, pa = 0, k = -1; R.forEach((r, i) => { const q = reteta.creste![i]!.doar ? null : pe(r, x, z); if (q && q.y > y) { y = q.y; pr = q.prag; pa = q.panta; k = i; } }); return { y: k < 0 ? cota(x, z) : y, pr, pa, k }; };
  const goale = reteta.creste.flatMap((c) => c.goale ?? []), o = t.filter((q) => !goale.some(([x, z, r]) => Math.hypot(q.x - x, q.z - z) < r) && !R.some((r, i) => !reteta.creste![i]!.doar && pe(r, q.x, q.z))), pune = (x: number, z: number, y: number, h: number, kind: TallTree["kind"], wide = 1) => o.push({ x, z, y, h, kind, deep: 0.3, id: rnd(), wide });
  reteta.creste.forEach((c, k) => {
    const r = R[k]!, mare = c.scara ?? 1, p = 1.15 * mare ** 0.7; if (c.jnepeni > 0 && !c.doar) for (let z = r.z0; z < r.z0 + r.nz * r.pas; z += p) for (let x = r.x0; x < r.x0 + r.nx * r.pas; x += p) { const a = x + rnd() * p, b = z + rnd() * p, id = rnd(), e = pe(r, a, b); if (!e || !cuJnepeni(c, a, b, e.prag, e.panta)) continue; const q = sus(a, b); if (q.k === k) pune(a, b, q.y - 0.3 * mare ** 0.45, mare ** 0.45 * (0.9 + 0.8 * id), "mugo", 1.25 * mare ** 0.5); }
    for (const [x, z, raza, cati] of c.tufis ?? []) for (let i = 0; i < cati; i++) { const a = rnd() * 6.283, d = raza * Math.sqrt(rnd()), u = x + d * Math.cos(a), v = z + d * Math.sin(a), h = mare ** 0.45 * (1 + 0.9 * rnd()), l = aproape(u, v); if (l && l.d < 3) continue; pune(u, v, sus(u, v).y, h, "mugo"); }
    for (const [x, z, h] of c.molizi ?? []) pune(x, z, sus(x, z).y, h, h < 6 ? "youngSpruce" : "spruceEdge");
    for (const [x, z, raza, cati, h0, h1] of c.padure ?? []) for (let i = 0; i < cati; i++) { const a = rnd() * 6.283, d = raza * Math.sqrt(rnd()), u = x + d * Math.cos(a), v = z + d * Math.sin(a), h = h0 + (h1 - h0) * rnd(), l = aproape(u, v); if (!l || l.d > 4) pune(u, v, sus(u, v).y, h, h < 6 ? "youngSpruce" : "spruceEdge"); }
  });
  return o;
}

/** Blocuri de calcar: puține fețe, drepte, cu muchii vii, cum se rupe piatra; țin între −0,5 și 0,5 pe fiecare parte. */
const colturoase = () => Array.from({ length: 6 }, (_, k) => { const r = seeded(700 + k), g = new ConvexGeometry(Array.from({ length: 23 }, (_, i) => { const v = [r() - 0.5, r() - 0.5, r() - 0.5]; v[i % 3] = (i & 1 ? 0.5 : -0.5) * (0.82 + 0.18 * r()); return new THREE.Vector3(v[0], v[1], v[2]); })); g.computeBoundingSphere(); return g; });

export function creste(g: THREE.Group): [THREE.Mesh, number][] {
  if (!reteta.creste) return [];
  const forme = colturoase(), matP = materialStanca(0.45, "creasta"), matB = materialStanca(0.45, "creasta"), tufe = new THREE.MeshStandardMaterial({ color: 0x24341a, roughness: 1 }), toate: [THREE.Mesh, number][] = [], UP = new THREE.Vector3(0, 1, 0), EST = new THREE.Vector3(1, 0, 0), N = new THREE.Vector3(), Q = new THREE.Quaternion(), QY = new THREE.Quaternion(), CUL = new THREE.Color();
  let matL: THREE.MeshStandardMaterial | null = null, matBeton: THREE.MeshStandardMaterial | null = null; const lespezi = () => { const m = materialStanca(0.2, "creasta"); m.vertexColors = m.flatShading = true; const f = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { f.call(m, s, r); s.fragmentShader = s.fragmentShader.replace("normal = relief(normal, vViewPosition, HS(vW)", "if (length(vViewPosition) < 30.0) normal = relief(normal, vViewPosition, HS(vW)"); }; m.customProgramCacheKey = () => "lespezi"; return m; }; // fețe plane, cu muchii tăioase
  matP.vertexColors = true; // câte un material pentru toate: fiecare fel în plus se compilează separat, iar pe telefon se simte
  /** O mână de blocuri de același fel, câte o plasă pentru fiecare formă. */
  const grup = (l: { p: THREE.Vector3; q: THREE.Quaternion; s: THREE.Vector3; c: number }[], mat: THREE.Material, raza: number, doar?: [number, number]) => forme.forEach((f, i) => { const a = l.filter((_, j) => j % forme.length === i); if (!a.length) return; const im = new THREE.InstancedMesh(f, mat, a.length), M = new THREE.Matrix4(); a.forEach((b, j) => { im.setMatrixAt(j, M.compose(b.p, b.q, b.s)); im.setColorAt(j, CUL.setRGB(b.c * 1.02, b.c, b.c * 0.95)); }); im.computeBoundingSphere(); im.castShadow = im.receiveShadow = true; im.userData.doar = doar; g.add(im); toate.push([im, raza]); });
  roci().forEach((r, k) => {
    const c = reteta.creste![k]!, { nx, nz, pas } = r, n = nx * nz, poz = new Float32Array(n * 3), cul = new Float32Array(n * 3), ix: number[] = [], V = Math.max(1, Math.round(0.7 / pas));
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const o = j * nx + i, x = r.x0 + i * pas, z = r.z0 + j * pas, y = r.y[o]!, Y = (a: number, b: number) => r.y[clamp(j + b, 0, nz - 1) * nx + clamp(i + a, 0, nx - 1)]!; poz.set([x, y, z], o * 3);
      const scobit = (Y(V, 0) + Y(-V, 0) + Y(0, V) + Y(0, -V)) / 4 - y, larg = (Y(3 * V, 0) + Y(-3 * V, 0) + Y(0, 3 * V) + Y(0, -3 * V)) / 4 - y, panta = Math.hypot(Y(1, 0) - Y(-1, 0), Y(0, 1) - Y(0, -1)) / (2 * pas); // crăpăturile țin umbră, muchiile sunt spălate
      const l = c.lespezi ? clamp(0.82 - 0.05 * smooth(0, 0.35 * c.lespezi, larg) + 0.16 * zgomot(x * 0.9 / c.lespezi, z * 0.9 / c.lespezi) + 0.1 * zgomot(x * 3 / c.lespezi, z * 3 / c.lespezi), 0.5, 1.1) : (c.scara && c.scara > 2 ? 0.85 : 1) * clamp(1.22 - 0.75 * smooth(-0.15, 0.9, scobit) - 0.22 * smooth(0, 2.4, larg) + 0.16 * smooth(0, 0.8, -scobit), 0.4, 1.4) * (0.9 + 0.22 * zgomot(x * 0.21, y * 0.13 + z * 0.21)), v = c.jnepeni > 0 && cuJnepeni(c, x, z, r.prag[o]!, panta) ? 0.8 : 0;
      const w = c.scara && c.scara > 2 ? 0 : c.iarba * smooth(-0.1, 0.25, zgomot(x * 0.55 + 7, z * 0.55) + 0.5 * zgomot(x * 1.7, z * 1.7)) * smooth(2.6, 1.1, panta); // iarbă uscată între pietre
      cul.set([lerp(l * lerp(1.05, 0.86, w), 0.16, v), lerp(l * lerp(1.03, 0.68, w), 0.24, v), lerp(l * lerp(0.99, 0.4, w), 0.09, v)], o * 3); // sub jnepeni e verde închis
      if (i < nx - 1 && j < nz - 1 && [o, o + 1, o + nx, o + nx + 1].some((q) => r.y[q]! > r.sol[q]! - 0.5)) ix.push(o, o + nx, o + 1, o + 1, o + nx, o + nx + 1);
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(poz, 3)); geo.setAttribute("color", new THREE.BufferAttribute(cul, 3)); geo.setIndex(ix); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, c.beton ? (matBeton ??= new THREE.MeshStandardMaterial({ color: 0xa9a497, roughness: 0.95, vertexColors: true })) : c.lespezi ? (matL ??= lespezi()) : matP); m.receiveShadow = true; m.userData.stanca = true; m.userData.doar = c.doar; g.add(m); toate.push([m, r.raza]);
    // blocurile prinse în stâncă: culcate pe fața ei, cu latura lungă de-a lungul pragurilor
    const rnd = seeded(811 + k * 7), S = c.scara ?? 1, p = 0.72 * S ** 1.5 / Math.sqrt(c.bolovani ?? 1), l: Parameters<typeof grup>[0] = [];
    for (let z = r.z0; z < r.z0 + r.nz * pas; z += p) for (let x = r.x0; x < r.x0 + r.nx * pas; x += p) {
      const u = x + p * rnd(), v = z + p * rnd(), t = rnd(), a = rnd(), b = rnd(), e = c.lespezi ? null : pe(r, u, v); if (!e || cuJnepeni(c, u, v, e.prag, e.panta)) continue;
      const i = Math.round((u - r.x0) / pas), j = Math.round((v - r.z0) / pas), o = j * nx + i, d = (pas < 0.3 ? 0.7 : 1) * S ** 1.4 * (0.2 + 0.85 * t ** 2.6), q = aproape(u, v); if (q && q.d < bucata(q.s).lat / 2 + 0.3 + d * 0.8) continue;
      N.set(r.y[o - 1]! - r.y[o + 1]!, 2 * pas, r.y[o - nx]! - r.y[o + nx]!).normalize(); const spre = Math.atan2(-c.aplecat * 0.6, 1); // încotro țin pragurile
      N.lerp(UP, 0.35).normalize(); Q.setFromUnitVectors(UP, N).multiply(QY.setFromAxisAngle(UP, spre + (a - 0.5) * 1.3)).multiply(QY.setFromAxisAngle(EST, (b < 0.15 ? 1.2 : 0) + (rnd() - 0.5) * 0.9)); // unele stau în picioare
      l.push({ p: new THREE.Vector3(u, e.y, v).addScaledVector(N, -0.07 * d), q: Q.clone(), s: new THREE.Vector3(d * (1.1 + 0.9 * b), d * (0.5 + 0.35 * a), d * (0.8 + 0.4 * t)), c: (S > 2 ? 0.8 : 1) * (0.95 + 0.3 * b) });
    }
    grup(l, matB, r.raza, c.doar);
    if (c.doar && c.jnepeni > 0) { const v: typeof l = []; for (let z = r.z0; z < r.z0 + r.nz * pas; z += 2.4) for (let x = r.x0; x < r.x0 + r.nx * pas; x += 2.4) { const a = x + 2.4 * rnd(), b = z + 2.4 * rnd(), t = rnd(), e = pe(r, a, b); if (e && cuJnepeni(c, a, b, e.prag, e.panta)) v.push({ p: new THREE.Vector3(a, e.y + 0.3, b), q: new THREE.Quaternion().setFromAxisAngle(UP, t * 6.283), s: new THREE.Vector3(2.4 + 2 * t, 1.3 + t, 3), c: 0.8 + 0.5 * t }); } grup(v, tufe, r.raza, c.doar); }
    // pietre albe risipite pe jos, lângă potecă
    const pt: typeof l = []; for (const [x, z, raza, cate, r0, r1] of c.pietre ?? []) for (let i = 0; i < cate; i++) {
      const a = rnd() * 6.283, d = raza * Math.sqrt(rnd()), u = x + d * Math.cos(a), v = z + d * Math.sin(a), m = r0 + (r1 - r0) * rnd() ** 4, q = aproape(u, v), w = rnd(); if (q && q.d < bucata(q.s).lat * 0.3 + m) continue;
      const e = pe(r, u, v), y = Math.max(cota(u, v), e?.y ?? -1e9); pt.push({ p: new THREE.Vector3(u, y + m * 0.08, v), q: Q.setFromEuler(new THREE.Euler((w - 0.5) * 0.7, a * 7, (a / 6.283 - 0.5) * 0.7)).clone(), s: new THREE.Vector3(m * (1 + w), m * (0.5 + 0.4 * w), m), c: 1.1 + 0.4 * w });
    }
    grup(pt, matB, 60);
  });
  return toate;
}
