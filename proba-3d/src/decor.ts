// Ce stă pe teren: arborii (din builder), stâncile, pietrele de pe potecă, iarba, lanțurile, marcajele și cabana.
import * as THREE from "three";
import { TallWoods, type TallTree } from "@/three/tallWoods";
import { meadowSheet, SHEET_COLS, SHEET_ROWS } from "@/three/meadowSheet";
import { rockGeometry } from "@/ttr/rockLook";
import { seeded } from "@/three/seeded";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { verdePeCreste } from "./creste";
import { materialStanca, uscatLa } from "./pamant";
import { type Verdeata } from "./felii";
import { crengi, fagi, PRIMAVARA, uscat } from "./primavara";
import { hornurile } from "./hornuri";
import { culca, lespede as sisturi, stiva } from "./sist";
import { ARBORI, bucata, CODRU, JNEPENI, LANTURI, MARCAJE, MOLIDIS, type Reteta, reteta, SIST, STALPI, STANCI, TURNURI, VREME } from "./reteta";
import { aproape, COPACI, cota, fag, langa, lerp, loc, padure, punct, stanga, S_MAX, smooth, stinge, zgomot } from "./teren";

const Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3();
/** Ce se vede doar de aproape: [obiectul, până la câți metri]. */
export const apropiate = (g: THREE.Group) => (g.userData.apropiate ??= []) as [THREE.Mesh, number][];

// ---------- arborii: locul și înălțimea din harta coroanelor ----------
const TRUNCHI = 100; // marcajele cu lateralul peste 100 sunt pe trunchiuri
export function arbori(): TallWoods {
  const rnd = seeded(77), t: TallTree[] = [], CEL = 4, pusi = new Map<string, [number, number][]>(), mari = STANCI.filter(([, , w]) => w > 1.5).map(([s, l, w, , b]) => ({ ...langa(s, l), r: Math.max(w, b) * 0.6 }));
  const liber = (x: number, z: number, r: number) => { const i = Math.floor(x / CEL), j = Math.floor(z / CEL); for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) for (const [u, v] of pusi.get(`${a},${b}`) ?? []) if ((u - x) ** 2 + (v - z) ** 2 < r * r) return false; return true; };
  const pune = (x: number, z: number, h: number, sigur = false) => {
    const d = aproape(x, z); if (!sigur && ((d && d.d < bucata(d.s).lat / 2 + (reteta.jnepenis && (h <= 3.4 || fag(d.y) < 0.6) ? reteta.jnepenis.liber : 1) + h * (reteta.coroane && padure(x, z).des <= 0.5 ? reteta.coroane : 0.035)) || !liber(x, z, d ? 2.3 : MOLIDIS ? 3 : 4))) return;
    if (mari.some((q) => Math.hypot(q.x - x, q.z - z) < q.r)) return;
    const l = loc(x, z); if (l.sta > 0.7 || l.albie > 0.35) return; // pe stâncă goală și în albie nu crește nimic înalt
    const id = rnd(), tufa = l.y > JNEPENI, jos = tufa || (h <= 3.4 && id < 0.65), p = padure(x, z).des, f = PRIMAVARA ? fagi(l.y) : fag(l.y), des = sigur || !d ? p : Math.max(p, 0.5 * f);
    const kind: TallTree["kind"] = PRIMAVARA && jos ? (rnd() < f ? "youngBeech" : "youngSpruce") : jos ? (l.y < -330 && !tufa ? (reteta.ienuperi ? "youngSpruce" : "youngBeech") : "mugo") : MOLIDIS && !(PRIMAVARA && id < f) ? (h < 6 ? "youngSpruce" : des > 0.5 ? "spruceDeep" : "spruceEdge") : id < f ? (h < 7 ? "youngBeech" : des > 0.55 ? "beechDeep" : "beechEdge") : !reteta.molizi && (id - f) / (1 - f) < (reteta.larice ?? (l.y > -430 ? 0.38 : 0.08)) ? "larch" : h < 6 ? "youngSpruce" : (des > 0.6 && l.y < -430) || (reteta.jnepenis && d && d.d < 9 && h > 9) ? "spruceDeep" : "spruceEdge";
    const k = `${Math.floor(x / CEL)},${Math.floor(z / CEL)}`; pusi.get(k)?.push([x, z]) ?? pusi.set(k, [[x, z]]);
    t.push({ x, z, h: tufa ? (1 + 0.9 * id) * (reteta.jnepenis?.inalt ?? 1) : jos ? (1.5 + id) * (kind === "mugo" ? reteta.ienuperi ?? 1 : 1) : h * (0.92 + 0.25 * rnd()), y: l.y - (PRIMAVARA ? 0.3 : 0), kind, deep: Math.max(0.15, Math.min(0.85, des * (PRIMAVARA ? 0.5 : 0.9) * (MOLIDIS ? 1 : smooth(-300, -450, l.y)))), id: rnd() });
  };
  // arborii cu semn stau exact unde se vede marcajul în video
  for (const [s, l] of MARCAJE) if (l > TRUNCHI / 2) { const q = langa(s, l - TRUNCHI); pune(q.x, q.z, 17, true); }
  for (const c of COPACI) pune(c.x, c.z, c.h);
  // larițele și molizii pe lângă care trece poteca în video, pe care harta de 1 m nu îi prinde
  for (const [s, l, h] of ARBORI) { const q = langa(s, l); pune(q.x, q.z, h); }
  for (const h of hornurile().hornuri) for (const q of h.jnepeni) pune(q.x, q.z, q.h);
  // pădurea în care harta coroanelor are goluri, chiar lângă potecă
  for (const [de, la, cati] of CODRU) for (let s = de; s < la; s += 10 / cati) { const l = (rnd() < 0.5 ? 1 : -1) * (1.6 + 26 * rnd() ** 1.35), q = langa(s + rnd() * 3, l), h = padure(q.x, q.z).h; pune(q.x, q.z, rnd() < 0.2 ? 4 + 4 * rnd() : Math.max(11, h * (0.8 + 0.4 * rnd()), 15 + 9 * rnd() - (MOLIDIS ? 2 : 6) * smooth(-420, -300, q.p.y))); }
  // molidișul bătrân: trunchi lângă trunchi pe amândouă părțile, ca printre ele să nu se vadă cerul
  if (MOLIDIS) for (const [de, la, cati] of CODRU) for (let k = Math.round((la - de) * cati * 0.9); k > 0; k--) { const l = (rnd() < 0.5 ? 1 : -1) * (1.5 + 34 * rnd()), q = langa(lerp(de, la, rnd()), l), h = padure(q.x, q.z).h; pune(q.x, q.z, rnd() < 0.1 ? 4 + 5 * rnd() : Math.max(15, h) * (0.85 + 0.4 * rnd())); }
  // mai departe, după cât de deasă e pădurea; în codru nu se vede dincolo de primii arbori, în gol da
  const vazut = new Set<string>();
  for (let s = 0; s < S_MAX; s += 24) {
    const p = punct(s), R = MOLIDIS ? (padure(p.x, p.z).des > 0.5 ? 110 : 200) : p.y > -250 ? 250 : p.y > -440 ? 170 : 105, pas = PRIMAVARA ? 5.1 : MOLIDIS ? 4.4 : 5.5;
    for (let j = Math.floor((p.z - R) / pas); j <= (p.z + R) / pas; j++) for (let i = Math.floor((p.x - R) / pas); i <= (p.x + R) / pas; i++) {
      const d = Math.hypot(i * pas - p.x, j * pas - p.z), k = `${i},${j}`; if (d > R || d < 26 || vazut.has(k) || (d > 100 && (i + j) & 1 && p.y <= JNEPENI)) continue; vazut.add(k);
      const x = (i + rnd() * 0.9) * pas, z = (j + rnd() * 0.9) * pas, c = padure(x, z), a = aproape(x, z); if (rnd() > c.des * 1.05 || (c.h < 3 && cota(x, z) <= JNEPENI) || (a && a.d < 23 && rnd() < 0.6)) continue;
      pune(x, z, c.h * (0.75 + 0.45 * rnd()));
    }
  }
  const scosi = reteta.faraArbori ?? [], cod = new TallWoods(verdePeCreste(scosi.length ? t.filter((q) => !scosi.some(([x, z, r]) => Math.hypot(q.x - x, q.z - z) < r)) : t), { x: 0, z: 0 }, 6, { near: 26, mid: 78, yard: 150, yardNear: 0 }, cota);
  // larița, mai închisă decât în builder, ca în video
  (cod as unknown as { mats: THREE.MeshLambertMaterial[][] }).mats[1]!.forEach((m) => m.color.setRGB(0.5, 0.52, 0.5));
  // fagul e crud în builder; aici e sfârșit de vară
  (cod as unknown as { mats: THREE.MeshLambertMaterial[][] }).mats[0]!.forEach((m) => m.color.setRGB(0.66, 0.64, 0.6));
  if (PRIMAVARA) { // fagii sunt goi, iar prin crengile lor ajunge lumina până jos
    cod.setLeaves({ leaf: 1, rust: 0, fallen: 1 }); (cod as unknown as { mats: THREE.MeshLambertMaterial[][] }).mats[0]!.forEach((m) => { m.color.setRGB(0.98, 0.86, 0.68); const f = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { f.call(m, s, r); crengi(s); }; });
  }
  return cod;
}

// ---------- stânci și pietre ----------
export function stanci(g: THREE.Group) {
  const mat = { "": materialStanca(SIST ? 0.2 : 1), neted: materialStanca(0.35, "neted"), muschi: materialStanca(1, "muschi"), conglomerat: materialStanca(0.7) }, forma = (k: number, det: number) => { const brut = rockGeometry(k, det); brut.deleteAttribute("normal"); brut.deleteAttribute("uv"); const a = mergeVertices(brut, 1e-3), p = a.getAttribute("position");
    // straturi orizontale și crăpături: calcar, nu bolovan de râu
    for (let i = 0; i < p.count; i++) { const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)], r = 1 + 0.13 * zgomot(y * 5 + k, x * 1.3 + z * 1.7) + 0.16 * zgomot(x * 2.3 + z * 1.9 + k, y * 0.8) + 0.05 * zgomot(x * 9 + y * 7, z * 9 + k); p.setXYZ(i, x * r, y * (1 + 0.1 * zgomot(x * 3, z * 3 + k)), z * r); }
    a.computeVertexNormals(); return a; };
  // lespezile din chei: fețe mari, rotunjite de apă
  const lespede = (k: number) => { const a = mergeVertices((() => { const b = new THREE.IcosahedronGeometry(1, 14); b.deleteAttribute("normal"); b.deleteAttribute("uv"); return b; })(), 1e-3), p = a.getAttribute("position"); for (let i = 0; i < p.count; i++) { const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)], m = Math.max(Math.abs(x), Math.abs(y) * 0.9, Math.abs(z)), r = (0.62 + 0.3 / m) * (1 + 0.1 * zgomot(x * 1.4 + k, y * 0.7 + z)); p.setXYZ(i, x * r, y * r, z * r); } a.computeVertexNormals(); return a; };
  // blocurile de conglomerat: colțuri tocite, cu scobituri și umflături
  const bloc = (k: number) => { const a = lespede(k), p = a.getAttribute("position"); for (let i = 0; i < p.count; i++) { const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)], r = 1 + 0.3 * zgomot(x * 1.1 + k * 7, y * 1.3 - z) + 0.17 * zgomot(x * 2.6 - z * 1.4, y * 2.9 + k) + 0.05 * zgomot(x * 7 + y * 5, z * 7 - y * 3); p.setXYZ(i, x * r, y * r, z * r); } a.computeVertexNormals(); return a; };
  const conglomerate = STANCI.some((q) => q[6] === "conglomerat") ? [2, 5, 9, 14].map(bloc) : [];
  const mari = SIST ? [1, 2, 3, 4].map(stiva) : [3, 11, 24, 37].map((k) => forma(k, 24)), mici = SIST ? [5, 6].map(stiva) : [5, 17].map((k) => forma(k, 10)), netede = [1, 6].map(lespede);
  STANCI.forEach(([s, l, w, h, b, ing, fel], i) => {
    const q = langa(s, l), m = new THREE.Mesh(fel === "conglomerat" ? conglomerate[i % 4]! : fel === "neted" ? netede[i % 2]! : Math.max(w, h, b) < 2.7 ? mici[i % 2]! : mari[i % 4]!, mat[fel ?? ""]);
    // partea dinspre vale a blocurilor mari cade mai jos decât mijlocul lor; pe pereți stau la înălțimea potecii, nu sus pe ei
    const jos = Math.min(...(Math.abs(l) < 6 && h < 3 ? [[0, 0], [1, -1], [-1, -1]] : [[0, 0]]).map(([u, v]) => { const c = langa(s + u! * b * 0.28, l + v! * w * 0.28 * Math.sign(l)); return cota(c.x, c.z); })); // nici colțul dinspre potecă nu rămâne în aer
    m.position.set(q.x, Math.min(jos, Math.abs(l) < 6 && !SIST ? q.p.y + 0.45 * h : 1e9) + h * (0.5 - ing), q.z); m.scale.set(b * 0.5, h * 0.66, w * 0.55);
    m.rotation.set(0.1 * zgomot(i, 1), Math.atan2(-q.p.tz, q.p.tx) + (fel === "neted" ? 0.15 : 0.35) * zgomot(i, 2), 0.12 * zgomot(i, 3)); if (SIST) culca(m, b * 0.4, 0.65);
    m.castShadow = m.receiveShadow = true; m.userData.stanca = true; g.add(m); apropiate(g).push([m, h > 5 ? 900 : 190]);
  });
}
/** Pietrele unei felii de potecă (vezi felii.ts). */
export function pietre(g: THREE.Group): (o: Float32Array) => () => void {
  const mat = materialStanca(0), forme = [1, 2, 3].map((k) => (SIST ? sisturi(k) : rockGeometry(k * 7, 1))), M = new THREE.Matrix4(), C = new THREE.Color();
  return (o) => {
    const cate = [0, 0, 0]; for (let i = 0; i < o.length; i += 11) cate[o[i + 9]!]!++;
    const l = cate.map((n, k) => { const im = new THREE.InstancedMesh(forme[k]!, mat, n); im.count = 0; im.receiveShadow = true; return im; });
    for (let i = 0; i < o.length; i += 11) { const im = l[o[i + 9]!]!, n = im.count++, v = o[i + 10]!; im.setMatrixAt(n, M.compose(P.set(o[i]!, o[i + 1]!, o[i + 2]!), Q.setFromEuler(E.set(o[i + 3]!, o[i + 4]!, o[i + 5]!)), S.set(o[i + 6]!, o[i + 7]!, o[i + 8]!))); im.setColorAt(n, C.setRGB(v * 1.02, v, v * 0.96)); }
    for (const im of l) if (im.count) { im.computeBoundingSphere(); g.add(im); }
    return () => { for (const im of l) { g.remove(im); im.dispose(); } };
  };
}

// ---------- iarba ----------
/** Frunzele mari și florile înalte din video, desenate din linii: brusture, ștevie ruginie, zburătoare, ferigă. */
function plansaPlante(): THREE.Texture {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 256; const x = c.getContext("2d")!, rnd = seeded(23), rgb = (r: number, g: number, b: number, k = 0.8 + 0.4 * rnd()) => `rgb(${r * k},${g * k},${b * k})`;
  const cel = (i: number, f: () => void) => { x.save(); x.beginPath(); x.rect(i * 256 + 2, 2, 252, 254); x.clip(); x.translate(i * 256 + 128, 256); x.lineCap = "round"; f(); x.restore(); };
  cel(0, () => { for (let k = 0; k < 11; k++) { // brusture: frunze cât pălăria, pe cozi groase
    const a = (k / 10 - 0.5) * 1.9 + 0.2 * (rnd() - 0.5), h = 235 * (0.5 + 0.5 * rnd()) * Math.cos(a * 0.55), u = Math.sin(a) * 105, w = 34 + 24 * rnd(), hh = w * (0.42 + 0.25 * rnd()), v = -Math.min(222, h);
    x.strokeStyle = rgb(120, 128, 70); x.lineWidth = 5; x.beginPath(); x.moveTo(u * 0.1, 0); x.quadraticCurveTo(u * 0.3, v * 0.6, u, v); x.stroke();
    x.save(); x.translate(u, v); x.rotate(a * 0.35 + 0.3 * (rnd() - 0.5)); x.fillStyle = rgb(96, 122, 56); x.beginPath(); x.ellipse(0, 0, w, hh, 0, 0, 7); x.fill(); x.strokeStyle = "rgba(170,190,110,.7)"; x.lineWidth = 2; for (const e of [-0.9, -0.45, 0, 0.45, 0.9]) { x.beginPath(); x.moveTo(0, hh * 0.7); x.lineTo(w * 0.85 * Math.sin(e * 1.4), -hh * 0.75 * Math.cos(e)); x.stroke(); } x.restore();
  } });
  cel(1, () => { for (let k = 0; k < 5; k++) { // ștevie: spice ruginii
    const u = (k - 2) * 24 + 10 * (rnd() - 0.5), h = 170 + 75 * rnd(); x.strokeStyle = rgb(120, 78, 44); x.lineWidth = 4; x.beginPath(); x.moveTo(u * 0.3, 0); x.quadraticCurveTo(u * 0.7, -h * 0.5, u, -h); x.stroke();
    for (let i = 0; i < 90; i++) { const t = 0.35 + 0.65 * rnd(), w = 15 * (1.1 - t); x.fillStyle = rgb(134, 72, 40); x.beginPath(); x.ellipse(u * (0.3 + 0.7 * t) + (rnd() - 0.5) * 2 * w, -h * t, 3.6, 4.6, 0, 0, 7); x.fill(); }
    for (const e of [-1, 1]) { x.fillStyle = rgb(96, 124, 52); x.beginPath(); x.ellipse(u * 0.4 + e * 26, -24 - 22 * rnd(), 32, 9, -e * 0.6, 0, 7); x.fill(); }
  } });
  cel(2, () => { for (let k = 0; k < 4; k++) { // zburătoare: spic roz peste frunze înguste
    const u = (k - 1.5) * 38 + 12 * (rnd() - 0.5), h = 190 + 58 * rnd(), la = (t: number) => u * (0.4 + 0.6 * t); x.strokeStyle = rgb(120, 92, 62); x.lineWidth = 3.5; x.beginPath(); x.moveTo(la(0), 0); x.lineTo(la(1), -h); x.stroke();
    for (let i = 0; i < 26; i++) { const t = 0.1 + 0.52 * rnd(), e = rnd() < 0.5 ? -1 : 1; x.strokeStyle = rgb(88, 122, 50); x.lineWidth = 5; x.beginPath(); x.moveTo(la(t), -h * t); x.quadraticCurveTo(la(t) + e * 16, -h * t - 12, la(t) + e * 27, -h * t - 2); x.stroke(); }
    for (let i = 0; i < 46; i++) { const t = 0.58 + 0.42 * rnd(), w = 15 * (1.15 - t) * 2; x.fillStyle = rgb(186, 92, 156); x.beginPath(); x.ellipse(la(t) + (rnd() - 0.5) * 2 * w, -h * t, 5.4, 4.6, rnd() * 3, 0, 7); x.fill(); }
  } });
  cel(3, () => { for (let k = 0; k < 9; k++) { // ferigă: evantai de frunze pieptănate
    const a = (k / 8 - 0.5) * 2.3, L = 205 * (0.75 + 0.3 * rnd()); for (let i = 2; i < 23; i++) { const t = i / 23, q = a * (0.75 + 0.5 * t), u = Math.sin(q) * L * t, v = -Math.cos(q) * L * t * (1 - 0.18 * t * Math.abs(a)), w = 30 * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.12)), n = q + Math.PI / 2; x.strokeStyle = rgb(98, 124, 52); x.lineWidth = 3.6; x.beginPath(); x.moveTo(u - Math.sin(n) * w, v + Math.cos(n) * w - 5); x.lineTo(u, v); x.lineTo(u + Math.sin(n) * w, v - Math.cos(n) * w - 5); x.stroke(); }
  } });
  // marginile goale iau culoarea frunzei, ca să nu iasă tivuri închise la distanță
  const { data } = x.getImageData(0, 0, 1024, 256), px = new Uint8Array(data); for (let i = 0; i < px.length; i += 4) if (!px[i + 3]) { px[i] = 88; px[i + 1] = 118; px[i + 2] = 48; }
  const gol = new Uint8Array(px.length); for (let y = 0; y < 256; y++) gol.set(px.subarray(y * 4096, (y + 1) * 4096), (255 - y) * 4096);
  const t = new THREE.DataTexture(gol, 1024, 256); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
/** Verdeața unei felii de potecă: iarba builderului și plantele cu frunza mare. */
export function iarba(g: THREE.Group, timp: { value: number }): (v: Verdeata) => () => void {
  const geo = new THREE.BufferGeometry(), pos: number[] = [], uv: number[] = [];
  for (const card of [0, 1]) for (const y of [0, 0.5, 1]) for (const x of [-0.5, 0.5]) { pos.push(x, y, card); uv.push(x + 0.5, y); }
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  geo.setIndex([0, 1, 2, 2, 1, 3, 2, 3, 4, 4, 3, 5, 6, 7, 8, 8, 7, 9, 8, 9, 10, 10, 9, 11]);
  const USCAT = (VREME.verdeJos ? " varying float vUsk;" : "") + (PRIMAVARA ? " varying float vCota;" : "") + (VREME.verde ? " varying float vTo;" : ""); // cât de uscat sau de toamnă e firul la cota lui
  const material = (map: THREE.Texture, col: number, ran: number, frunze: boolean) => {
    const mat = new THREE.MeshLambertMaterial({ map, side: THREE.DoubleSide, alphaTest: 0.38 });
    mat.onBeforeCompile = (s) => {
      s.uniforms.uT = timp;
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aLoc; attribute vec4 aFel; uniform float uT; varying float vSus; varying float vUsc; varying float vFl;" + USCAT)
        .replace("#include <uv_vertex>", `#include <uv_vertex>
        vMapUv = (vec2(mod(aFel.z, ${col}.0), floor(aFel.z / ${col}.0)) + vec2(uv.x, ${frunze ? "uv.y * 0.99" : "1.0 - uv.y * 0.99"})) / vec2(${col}.0, ${ran}.0);`)
        .replace("#include <beginnormal_vertex>", "vec3 objectNormal = normalize(vec3(0.25 * cos(aFel.y), 1.0, 0.25 * sin(aFel.y)));")
        .replace("#include <begin_vertex>", `
        float tr = aFel.y + position.z * 1.5708, d = distance(cameraPosition, aLoc.xyz), k = 1.0 - smoothstep(34.0, 58.0, d + 14.0 * fract(aFel.w * 91.7));
        vec2 cul = vec2(cos(aFel.y * 3.0), sin(aFel.y * 3.0)) * ${frunze ? "0.14" : "0.42"}; float v = sin(uT * 1.6 + aLoc.x * 0.5 + aLoc.z * 0.4) + 0.4 * sin(uT * 3.9 + aFel.y * 5.0);
        vec3 transformed = aLoc.xyz + vec3(cos(tr) * position.x * aFel.x, position.y * aLoc.w * k, sin(tr) * position.x * aFel.x) + vec3(cul.x + 0.07 * v, -0.25, cul.y + 0.05 * v) * position.y * position.y * aLoc.w * k;
        vSus = position.y; vUsc = aFel.w; vFl = step(3.5, aFel.z);${VREME.verdeJos ? ` vUsk = smoothstep(0.35, 0.65, smoothstep(${VREME.verdeJos[1].toFixed(1)}, ${VREME.verdeJos[0].toFixed(1)}, aLoc.y) * 0.9 + 0.1${uscatLa("aLoc.xz", "+")} + 0.8 * (aFel.w - 0.5));` : ""}${PRIMAVARA ? " vCota = aLoc.y;" : ""}${VREME.verde ? ` vTo = smoothstep(${VREME.verde[1].toFixed(1)}, ${VREME.verde[0].toFixed(1)}, aLoc.y + 150.0 * (fract(sin(dot(floor(aLoc.xz * 1.7), vec2(12.9898, 78.233))) * 43758.5453) - 0.5));` : ""}`);
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vSus; varying float vUsc; varying float vFl;" + USCAT)
        .replace("#include <map_fragment>", frunze ? `vec4 t = texture2D(map, vMapUv); diffuseColor.a *= t.a; diffuseColor.rgb = t.rgb * mix(0.3, 0.8, vSus) * (0.75 + 0.4 * vUsc);` : `vec4 t = texture2D(map, vMapUv); diffuseColor.a *= t.a;
        float fl = smoothstep(-0.12, -0.03, max(t.r, t.b) - t.g);
        vec3 fir = mix(vec3(0.115, 0.175, 0.035), vec3(0.27, 0.275, 0.09), vUsc * 0.8 + 0.2 * vSus) * (0.32 + 1.5 * t.g) * mix(0.5, 1.2, vSus);
        ${VREME.toamna > 0 ? `fir = mix(fir, mix(vec3(0.165, 0.112, 0.036), vec3(0.39, 0.298, 0.130), vUsc * 0.75 + 0.25 * vSus) * (0.35 + 1.45 * t.g) * mix(0.5, 1.15, vSus), ${uscat(VREME.toamna, "vCota")}${VREME.verdeJos ? " * vUsk" : ""}${VREME.verde ? " * vTo" : ""});${stinge("fir", VREME.verde ? " * vTo" : "")}` : ""}
        ${VREME.pal ? `fir = mix(fir, dot(fir, vec3(0.3, 0.59, 0.11)) * mix(vec3(1.02, 1.06, 0.46), vec3(1.20, 1.01, 0.58), vUsc), ${VREME.pal.toFixed(2)});` : ""}
        diffuseColor.rgb = mix(fir, mix(vec3(0.34, 0.29, 0.15) * (0.6 + 0.9 * t.g), t.rgb * 0.95, vFl), fl);`)
        .replace("#include <normal_fragment_begin>", THREE.ShaderChunk.normal_fragment_begin.replace("normal *= faceDirection;", ""));
    };
    mat.customProgramCacheKey = () => (frunze ? "plante" : "iarba"); return mat;
  };
  const fire = material(meadowSheet(), SHEET_COLS, SHEET_ROWS, false), mari = material(plansaPlante(), 4, 1, true);
  const una = ([L, F]: [Float32Array, Float32Array], mat: THREE.Material) => {
    if (!L.length) return null;
    const ig = new THREE.InstancedBufferGeometry(), cutie = new THREE.Box3(); ig.index = geo.index; for (const a of ["position", "uv", "normal"]) ig.setAttribute(a, geo.getAttribute(a));
    for (let i = 0; i < L.length; i += 4) cutie.expandByPoint(P.set(L[i]!, L[i + 1]!, L[i + 2]!));
    ig.setAttribute("aLoc", new THREE.InstancedBufferAttribute(L, 4)); ig.setAttribute("aFel", new THREE.InstancedBufferAttribute(F, 4)); ig.instanceCount = L.length / 4; ig.boundingSphere = cutie.getBoundingSphere(new THREE.Sphere()); ig.boundingSphere.radius += 1.6;
    const m = new THREE.Mesh(ig, mat); m.receiveShadow = true; g.add(m); return m;
  };
  return (v) => { const l = [una(v.iarba, fire), una(v.plante, mari)]; return () => { for (const m of l) if (m) { g.remove(m); m.geometry.dispose(); } }; };
}

// ---------- lanțuri, marcaje, stâlpi ----------
/** Unde stă ce ține mâna: spre munte pe perete, spre vale pe marginea potecii; la vreun metru înălțime. */
const prins = (s: number, stg: boolean) => {
  const p = punct(s), semn = stg ? 1 : -1, b = bucata(s).lat / 2; if (semn !== p.sus) { const q = stanga(s, semn * (b + 0.02), p); return new THREE.Vector3(q.x, p.y + 0.92, q.z); }
  // cât de departe e peretele, aici și la o jumătate de metru în față și în spate, ca lanțul să nu intre în el
  let l = b + 0.6; for (const e of [-1, -0.5, 0, 0.5, 1]) { const o = punct(s + e); for (let k = b * 0.8; k < l; k += 0.08) { const q = stanga(s + e, semn * (k + 0.14), o); if (cota(q.x, q.z) > p.y + 0.8) { l = k; break; } } }
  for (const [so, lo, w, , lung] of STANCI) if (lo > 0 && lo < 4 && Math.abs(so - s) < lung / 2 + 0.6) l = Math.min(l, Math.max(b * 0.8, lo - w * 0.6 - 0.12)); // nici în lespezile puse lângă potecă
  const q = stanga(s, semn * l, p); return new THREE.Vector3(q.x, Math.min(p.y + 1.15, Math.max(cota(q.x, q.z) + 0.5, p.y + 0.9)), q.z);
};
/** Un lanț întins peste lespezi: atinge stânca unde iese spre potecă și trece drept peste golurile dintre lespezi. `prinderi` sunt locurile unde atinge. */
function intins(de: number, la: number, stg: boolean, lespezi: THREE.Object3D[], sus: number) {
  const semn = stg ? 1 : -1, raza = new THREE.Raycaster(), n = Math.ceil((la - de) / 0.25), l: { s: number; l: number }[] = [];
  for (let i = 0; i <= n; i++) {
    const s = de + ((la - de) * i) / n, p = punct(s), v = stanga(s, semn, p); let aproape = Infinity;
    for (const y of [sus - 0.1, sus, sus + 0.1]) { raza.set(new THREE.Vector3(p.x, p.y + y, p.z), new THREE.Vector3(v.x - p.x, 0, v.z - p.z).normalize()); raza.far = 2.4; aproape = Math.min(aproape, raza.intersectObjects(lespezi)[0]?.distance ?? Infinity); }
    if (aproape < Infinity) l.push({ s, l: Math.max(0.3, aproape - 0.035) });
  }
  const h: typeof l = []; for (const q of l) { while (h.length > 1) { const [a, b] = [h.at(-2)!, h.at(-1)!]; if ((b.l - a.l) * (q.s - a.s) < (q.l - a.l) * (b.s - a.s)) break; h.pop(); } h.push(q); }
  const loc = (s: number) => { const i = Math.max(1, h.findIndex((q) => q.s >= s)), a = h[i - 1]!, b = h[i]!, t = (s - a.s) / (b.s - a.s), q = stanga(s, semn * lerp(a.l, b.l, t)); const y = q.p.y + sus - Math.min(0.09, 0.02 * (b.s - a.s)) * 4 * t * (1 - t); return new THREE.Vector3(q.x, TURNURI.length ? Math.max(y, cota(q.x, q.z) + 0.3) : y, q.z); }; // în horn malul urcă repede: lanțul rămâne peste zăpadă
  const m = Math.ceil((h.at(-1)!.s - h[0]!.s) / 0.1), linie = Array.from({ length: m + 1 }, (_, i) => loc(lerp(h[0]!.s, h.at(-1)!.s, i / m)));
  if (TURNURI.length) { const y = linie.map((q) => q.y); linie.forEach((q, i) => { let u = 0, n = 0; for (let k = -9; k <= 9; k++) { const v = y[i + k]; if (v !== undefined) { u += v; n++; } } q.y = Math.max(u / n, y[i]! - 0.06); }); } // întins, nu după fiecare denivelare
  return { linie, prinderi: h.filter((q, i) => i === 0 || i === h.length - 1 || q.s - h[i - 1]!.s > 0.8).map((q) => ({ p: loc(q.s), spre: stanga(q.s, semn * (q.l + 1)) })) };
}
/** Stâlpul de fier de care e prins cablul: înalt de 1, ruginit, cu resturi de vopsea roșie și albă. */
const vopsit = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 });
const stalpRosu = () => {
  const n = 9, b = new THREE.CylinderGeometry(0.03, 0.034, 1, 8, n).toNonIndexed(), p = b.getAttribute("position"), c = new Float32Array(p.count * 3), k = new THREE.Color();
  for (let i = 0; i < p.count; i += 3) { const y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3 + 0.5; k.set(y > 0.86 ? 0x83382a : y > 0.7 ? 0xa89c8c : y > 0.52 ? 0x7c3d2c : 0x54352a); for (let j = 0; j < 3; j++) k.toArray(c, (i + j) * 3); }
  b.setAttribute("color", new THREE.BufferAttribute(c, 3)); return b;
};
export function lanturi(g: THREE.Group) {
  const RUGINA = !!reteta.rugina, gros = RUGINA ? 0.019 : 0.017, fier = new THREE.MeshStandardMaterial({ color: 0x4d463f, metalness: 0.75, roughness: 0.55 }), otel = new THREE.MeshStandardMaterial(RUGINA ? { color: 0x57382a, metalness: 0.2, roughness: 0.85 } : { color: 0x9c9d9a, metalness: 0.25, roughness: 0.42 }), za = new THREE.TorusGeometry(0.034, 0.0095, 5, 10).scale(1.5, 0.95, 1), pin = new THREE.CylinderGeometry(0.014, 0.016, 0.72, 6);
  const pune = (geo: THREE.BufferGeometry, l: THREE.Matrix4[], mat: THREE.Material = fier) => { const im = new THREE.InstancedMesh(geo, mat, l.length); l.forEach((m, i) => im.setMatrixAt(i, m)); im.castShadow = true; im.computeBoundingSphere(); g.add(im); apropiate(g).push([im, 55]); };
  const lespezi = g.children.filter((m) => m.userData.stanca); for (const m of lespezi) m.updateMatrixWorld();
  for (const [de, la, parte, fel, pePiatra] of LANTURI) if (pePiatra) {
    const { linie, prinderi } = intins(de, la, parte === "stanga", lespezi, pePiatra === true ? 1.02 : pePiatra), curba = new THREE.CatmullRomCurve3(linie), ms: THREE.Matrix4[] = [];
    if (fel === "cablu") { const t = new THREE.Mesh(new THREE.TubeGeometry(curba, linie.length, gros, 6), otel); t.castShadow = true; t.geometry.computeBoundingSphere(); g.add(t); apropiate(g).push([t, 60]); }
    else { const n = Math.ceil(curba.getLength() / 0.078); for (let i = 0; i < n; i++) { Q.setFromUnitVectors(new THREE.Vector3(1, 0, 0), curba.getTangentAt((i + 0.5) / n)).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), (i % 2) * 1.57 + 0.4)); ms.push(new THREE.Matrix4().compose(curba.getPointAt((i + 0.5) / n), Q, S.set(1, 1, 1))); } pune(za, ms); }
    // cârligele intră în stâncă, nu în pământ
    pune(pin, prinderi.map(({ p, spre }) => { const d = new THREE.Vector3(spre.x - p.x, -0.1, spre.z - p.z).normalize(); return new THREE.Matrix4().compose(p.clone().addScaledVector(d, 0.1), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d), S.set(1, 0.36, 1)); }));
  } else for (let s0 = de; s0 < la; s0 += 16) { // pe bucăți scurte, ca să se deseneze doar ce e aproape
    const ms: THREE.Matrix4[] = [], pini: THREE.Matrix4[] = [], traseul: THREE.Vector3[] = [], pas = fel === "cablu" ? 2.7 : 2.3;
    for (let s = s0; s < Math.min(la, s0 + 16) - 0.01; s += pas) {
      const e = Math.min(la, s0 + 16, s + pas), a = prins(s, parte === "stanga"), b = prins(e, parte === "stanga"), l = a.distanceTo(b), n = fel === "cablu" ? 8 : Math.ceil((l * 1.02) / 0.078), sag = fel === "cablu" ? 0.05 : 0.13, pt = (t: number) => a.clone().lerp(b, t).add(P.set(0, -sag * 4 * t * (1 - t), 0));
      if (fel === "cablu") for (let i = traseul.length ? 1 : 0; i <= n; i++) traseul.push(pt(i / n));
      else for (let i = 0; i < n; i++) { const p = pt((i + 0.5) / n), d = pt(Math.min(1, (i + 1) / n)).sub(pt(i / n)).normalize(); Q.setFromUnitVectors(new THREE.Vector3(1, 0, 0), d).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), (i % 2) * 1.57 + 0.4)); ms.push(new THREE.Matrix4().compose(p, Q, S.set(1, 1, 1))); }
      if (Math.round((s - s0) / pas) % 2 === 0) { const jos = Math.min(1.5, Math.max(0.35, a.y - cota(a.x, a.z) + 0.15)); pini.push(new THREE.Matrix4().compose(a.clone().setY(a.y + 0.03 - jos / 2), Q.identity(), S.set(1, jos / 0.72, 1))); }
    }
    if (traseul.length > 1) { const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(traseul), traseul.length * 2, gros, 6), otel); t.castShadow = true; t.geometry.computeBoundingSphere(); g.add(t); apropiate(g).push([t, 60]); }
    if (ms.length) pune(za, ms); if (RUGINA) pune(stalpRosu(), pini.map((m) => { const [x, , z] = m.elements.slice(12, 15) as [number, number, number], jos = cota(x, z) - 0.25, sus = m.elements[13]! + (m.elements[5]! * 0.72) / 2 + 0.07; return new THREE.Matrix4().compose(P.set(x, (jos + sus) / 2, z), Q.setFromEuler(E.set(0.09 * zgomot(x, 1), 0, 0.09 * zgomot(z, 2))), S.set(1, sus - jos, 1)); }), vopsit); else pune(pin, pini);
  }
}
/** semnul traseului, cât un pătrat de `l`, cu colțul în (u, v) */
export const semnul = (x: CanvasRenderingContext2D, u: number, v: number, l: number, semn = reteta.semn) => { x.fillStyle = semn.culoare; if (semn.forma === "punct") { x.beginPath(); x.arc(u + l / 2, v + l / 2, l * 0.31, 0, 7); x.fill(); return; } if (semn.forma === "triunghi") { x.beginPath(); x.moveTo(u + l / 2, v + l * 0.12); x.lineTo(u + l * 0.94, v + l * 0.88); x.lineTo(u + l * 0.06, v + l * 0.88); x.fill(); return; } x.fillRect(u + l * 0.34, v, l * 0.32, l); if (semn.forma === "banda") return; x.fillRect(u, v + l * 0.34, l, l * 0.32); };
/** Semnul drumului la metrul `s`. */
const semnulLa = (s: number) => reteta.semne?.findLast(([de]) => s >= de)?.[1] ?? reteta.semn;
const vopsea = (culoare = reteta.semn.culoare, semn = reteta.semn) => { const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d")!; if (!semn.faraFond) { x.fillStyle = "#e9e9e2"; x.fillRect(14, 14, 100, 100); } semnul(x, 14, 14, 100, { ...semn, culoare }); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
/** Fața stâncii văzută din potecă la `sus` metri înălțime, în dreptul locului (s, l); null dacă acolo nu e stâncă. */
export function peStanca(g: THREE.Group, s: number, l: number, sus: number): { p: THREE.Vector3; n: THREE.Vector3 } | null {
  const p = punct(s), q = langa(s, l), o = new THREE.Vector3(p.x, p.y + sus, p.z), d = new THREE.Vector3(q.x - p.x, 0, q.z - p.z).normalize(), l1 = g.children.filter((m) => m.userData.stanca); for (const m of l1) m.updateMatrixWorld();
  const h = new THREE.Raycaster(o, d, 0, 9).intersectObjects(l1)[0]; return h ? { p: h.point, n: h.face!.normal.clone().transformDirection(h.object.matrixWorld) } : null;
}
const lemn = new THREE.MeshStandardMaterial({ color: 0xd9d6cc, roughness: 0.8 }), negru = new THREE.MeshStandardMaterial({ color: 0x26241f, roughness: 0.8 });
/** Fața unei săgeți sau a unei tăblițe: semnul traseului și două rânduri. */
export const placa = (text: string, sub: string, semn = reteta.semnStalpi) => { const c = document.createElement("canvas"); c.width = 512; c.height = 128; const x = c.getContext("2d")!; x.fillStyle = "#f1efe6"; x.fillRect(0, 0, 512, 128); semnul(x, 15, 24, 80, semn); x.fillStyle = "#1a1a18"; x.font = "600 50px Sora, sans-serif"; x.fillText(text, 122, 62); x.font = "500 34px Manrope, sans-serif"; x.fillText(sub, 122, 106); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }); };
export function marcaje(g: THREE.Group) {
  const mat = materialStanca(0), piatra = rockGeometry(41, 4), altele = new Map<Reteta["semn"], THREE.MeshStandardMaterial>(), vopsit = (culoare?: string, semn?: Reteta["semn"]) => new THREE.MeshStandardMaterial({ map: vopsea(culoare, semn), transparent: true, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -2 }), unul = vopsit(), altul = reteta.semn.aDoua ? vopsit(reteta.semn.aDoua, { ...reteta.semn, forma: reteta.semn.aDouaForma ?? reteta.semn.forma }) : unul;
  for (const [i, [s, l, sus]] of MARCAJE.entries()) {
    const nou = semnulLa(s), semn = nou !== reteta.semn ? (altele.get(nou) ?? altele.set(nou, vopsit(nou.culoare, nou)).get(nou)!) : i % 3 === 2 ? altul : unul;
    if (sus) { // pictat pe stânca de lângă potecă
      const h = peStanca(g, s, l, sus); if (!h) continue;
      const f = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), semn); f.position.copy(h.p).addScaledVector(h.n, 0.05); f.lookAt(f.position.clone().add(h.n)); g.add(f); apropiate(g).push([f, 90]); continue;
    }
    if (l > TRUNCHI / 2) { // semnul pe trunchi, întors spre cel care coboară
      const q = langa(s, l - TRUNCHI), o = langa(s - 7, 0), d = P.set(o.x - q.x, 0, o.z - q.z).normalize(), f = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.24), semn); f.position.set(q.x + d.x * 0.36, cota(q.x, q.z) + 1.55, q.z + d.z * 0.36); f.lookAt(f.position.clone().add(d)); g.add(f); apropiate(g).push([f, 90]); continue;
    }
    // piatra intră în pământ și pe partea dinspre vale, altfel pare că plutește
    const q = langa(s, l), y = Math.min(...[[0, 0], [0.4, 0], [-0.4, 0], [0, 0.4], [0, -0.4]].map(([u, v]) => cota(q.x + u!, q.z + v!))) - 0.1, b = new THREE.Mesh(piatra, mat); b.position.set(q.x, y + 0.18, q.z); b.scale.set(0.62, 0.55, 0.5); b.rotation.y = s; b.castShadow = b.receiveShadow = true; g.add(b); apropiate(g).push([b, 90]);
    // semnul stă pe piatră, întors spre cel care coboară
    b.updateMatrixWorld(); const ochi = langa(s - 5, 0), o = new THREE.Vector3(ochi.x, ochi.p.y + 1.6, ochi.z), dir = b.position.clone().setY(y + 0.32).sub(o).normalize(), h = new THREE.Raycaster(o, dir).intersectObject(b)[0]; if (!h) continue;
    const n = h.face!.normal.clone().transformDirection(b.matrixWorld), f = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), semn); f.position.copy(h.point).addScaledVector(n, 0.05); f.lookAt(f.position.clone().sub(dir).lerp(f.position.clone().add(n), 0.5)); g.add(f);
  }
  STALPI.forEach(([s, l, sageti, fel]) => {
    if (fel) return; // cei de scândură și de tablă sunt în sageti.ts
    const q = langa(s, l), y = cota(q.x, q.z), st = new THREE.Group(); st.position.set(q.x, y, q.z);
    for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.52, 8), i % 2 ? negru : lemn); m.position.y = 0.26 + i * 0.52; m.castShadow = true; st.add(m); }
    sageti.forEach(([a, b, u, semne], i) => { const f = placa(a, b, semne?.[0] ?? (reteta.semne ? semnulLa(s) : undefined)), m = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.23, 0.025), [negru, negru, negru, negru, f, f]); m.position.set(0.3, 2.3 - i * 0.28, 0); m.castShadow = true; const h = new THREE.Group(); h.rotation.y = Math.atan2(q.p.tx, q.p.tz) + u; h.add(m); st.add(h); });
    g.add(st);
  });
}

// ---------- Cabana Caraiman, după cum se vede în secundele 16–20 ----------
export function cabana(g: THREE.Group, [u, v, jos, spreX, spreZ]: NonNullable<typeof reteta.cabana>) {
  const c = new THREE.Group(), y = Math.max(cota(u, v), jos); c.position.set(u, y - 0.3, v); c.rotation.y = Math.atan2(v - spreZ, spreX - u); // fața (+x) spre potecă
  const tex = (f: (x: CanvasRenderingContext2D) => void, rx: number, ry: number) => { const k = document.createElement("canvas"); k.width = k.height = 256; f(k.getContext("2d")!); const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }); };
  const rnd = seeded(8);
  const sindrila = tex((x) => { x.fillStyle = "#2b2826"; x.fillRect(0, 0, 256, 256); for (let j = 0; j < 12; j++) for (let i = 0; i < 17; i++) { const v = 62 + rnd() * 40; x.fillStyle = `rgb(${v + 4},${v},${v - 3})`; x.fillRect(i * 16 - (j % 2) * 8, j * 21.4, 15, 19); } }, 1, 1);
  const piatra = tex((x) => { x.fillStyle = "#6b665c"; x.fillRect(0, 0, 256, 256); for (let j = 0; j < 9; j++) { let i = -rnd() * 30; while (i < 256) { const w = 22 + rnd() * 42, v = 128 + rnd() * 52; x.fillStyle = `rgb(${v},${v - 5},${v - 14})`; x.fillRect(i, j * 28.5, w - 3, 25.5); i += w; } } }, 1, 1);
  const mat = (k: number) => new THREE.MeshStandardMaterial({ color: k, roughness: 0.9 }), cadru = mat(0xe8e4d8), geam = new THREE.MeshStandardMaterial({ color: 0x24303a, roughness: 0.15, metalness: 0.4 }), lemn = mat(0x5f4630), beton = mat(0x8d887d);
  const cutie = (m: THREE.MeshStandardMaterial, w: number, h: number, d: number, x: number, yy: number, z: number, rep = 2.4) => {
    const b = new THREE.BoxGeometry(w, h, d); if (m.map) { const u = b.getAttribute("uv"), n = b.getAttribute("normal"); for (let i = 0; i < u.count; i++) u.setXY(i, (u.getX(i) * (Math.abs(n.getX(i)) > 0.5 ? d : w)) / rep, (u.getY(i) * (Math.abs(n.getY(i)) > 0.5 ? d : h)) / rep); }
    const o = new THREE.Mesh(b, m); o.position.set(x, yy, z); o.castShadow = o.receiveShadow = true; c.add(o); return o;
  };
  cutie(piatra, 14, 6, 20, -3, -0.9, 0); // terasa de piatră, cu fundația în pantă
  cutie(sindrila, 10, 3.4, 13, -5, 3.8, 0); // corpul
  const fronton = new THREE.Shape([[-7.4, 0], [7.4, 0], [0, 3]].map(([a, b]) => new THREE.Vector2(a, b))), fg = new THREE.ExtrudeGeometry(fronton, { depth: 10, bevelEnabled: false }); fg.rotateY(Math.PI / 2); { const u = fg.getAttribute("uv"); for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / 2.4, u.getY(i) / 2.4); }
  const f = new THREE.Mesh(fg, sindrila); f.position.set(-10, 5.45, 0); f.castShadow = true; c.add(f);
  for (const s of [1, -1]) { const a = cutie(sindrila, 11.2, 0.16, 8.1, -5, 6.98, s * 3.75, 2.4); a.rotation.x = s * 0.385; }
  for (const z of [-4.2, -1.7, 3.6]) { cutie(cadru, 0.1, 1.15, 1.35, 0.03, 4, z); cutie(geam, 0.12, 0.92, 0.5, 0.05, 4, z - 0.3); cutie(geam, 0.12, 0.92, 0.5, 0.05, 4, z + 0.3); }
  cutie(lemn, 0.12, 2.1, 1.1, 0.03, 3.15, 1.1); cutie(cadru, 0.08, 0.36, 2.4, 0.08, 6.5, 0);
  for (let i = 0; i < 10; i++) cutie(beton, 0.34, 0.24, 1.9, 4.2 + i * 0.32, 1.98 - i * 0.23, 3.5); // scara
  for (let z = -9.6; z <= 9.7; z += 1.6) if (Math.abs(z - 3.5) > 1.1) cutie(lemn, 0.09, 1, 0.09, 3.85, 2.55, z);
  for (const [a, b] of [[-9.7, 2.4], [4.6, 9.7]] as const) for (const h of [2.62, 3.02]) cutie(lemn, 0.05, 0.1, b - a, 3.85, h, (a + b) / 2);
  for (const z of [-7.5, -4.8]) { cutie(lemn, 0.8, 0.07, 2, 2.2, 2.85, z); cutie(lemn, 0.3, 0.06, 2, 1.45, 2.55, z); cutie(lemn, 0.3, 0.06, 2, 2.95, 2.55, z); cutie(lemn, 0.7, 0.7, 0.08, 2.2, 2.5, z - 0.7); cutie(lemn, 0.7, 0.7, 0.08, 2.2, 2.5, z + 0.7); }
  g.add(c);
}

