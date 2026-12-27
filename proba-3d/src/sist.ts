// Munții de șist: lespezi colțuroase, stive de lespezi înclinate, momâi și stâlpii vopsiți de pe vârfuri. Se folosesc doar la traseele care le cer în rețetă.
import * as THREE from "three";
import { seeded } from "@/three/seeded";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { apropiate, placa } from "./decor";
import { materialStanca } from "./pamant";
import { bucata, reteta } from "./reteta";
import { aproape, cota, langa, punct, zgomot } from "./teren";

/** O lespede: un poligon strâmb, gros, cu muchii vii; raza 1, gros de 1, cu mijlocul în origine. */
export function lespede(k: number): THREE.BufferGeometry {
  const rnd = seeded(300 + k * 17), n = 5 + (k % 3), p: number[] = [], sus: THREE.Vector3[] = [], jos: THREE.Vector3[] = [], lung = 0.62 + 0.3 * rnd();
  for (let i = 0; i < n; i++) {
    const a = ((i + 0.55 * (rnd() - 0.5)) / n) * Math.PI * 2, r = 0.8 + 0.3 * rnd(), x = Math.cos(a) * r, z = Math.sin(a) * r * lung, s = 0.72 + 0.26 * rnd();
    jos.push(new THREE.Vector3(x, -0.5 + 0.16 * (rnd() - 0.5), z)); sus.push(new THREE.Vector3(x * s, 0.5 + 0.3 * (rnd() - 0.5), z * s));
  }
  const fata = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) => p.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z), mijloc = new THREE.Vector3(0.2 * (rnd() - 0.5), 0.52 + 0.12 * rnd(), 0.2 * (rnd() - 0.5));
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; fata(sus[j]!, sus[i]!, mijloc); fata(jos[i]!, sus[i]!, jos[j]!); fata(sus[i]!, sus[j]!, jos[j]!); if (i > 0 && i < n - 1) fata(jos[0]!, jos[i]!, jos[j]!); } // și talpa: pietrele stau și răsturnate
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); return g;
}
/** Un colț de șist ieșit din pământ: lespezi culcate una peste alta, toate înclinate la fel; intră într-un cub cu latura de vreo 2. */
export function stiva(k: number): THREE.BufferGeometry {
  const rnd = seeded(700 + k * 29), l: THREE.BufferGeometry[] = [], M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler(), cadeX = 0.2 + 0.3 * rnd(), cadeZ = 0.3 * (rnd() - 0.5), etaje = 6;
  for (let e = 0; e < etaje; e++) {
    const t = e / (etaje - 1), cate = e < 4 ? 4 : e < 5 ? 3 : 2;
    for (let i = 0; i < cate; i++) {
      const a = rnd() * 6.28, d = (0.62 - 0.42 * t) * (0.5 + 0.6 * rnd()), r = (0.62 - 0.22 * t) * (0.7 + 0.5 * rnd()), g = lespede(Math.floor(rnd() * 12));
      g.applyMatrix4(M.compose(P.set(Math.cos(a) * d, -0.75 + 1.5 * t + 0.16 * (rnd() - 0.5), Math.sin(a) * d), Q.setFromEuler(E.set(cadeZ + 0.16 * (rnd() - 0.5), rnd() * 6.28, cadeX + 0.16 * (rnd() - 0.5), "ZXY")), S.set(r, 0.24 + 0.26 * rnd(), r))); l.push(g);
    }
  }
  return mergeGeometries(l);
}

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler();
/** Înclină un bloc după panta de sub el (cât = 1: culcat de tot pe ea), ca să nu iasă din versant doar un colț subțire. */
export function culca(m: THREE.Object3D, raza: number, cat: number) {
  const { x, z } = m.position, e = Math.max(1, raza), n = P.set((cota(x - e, z) - cota(x + e, z)) / (2 * e), 1, (cota(x, z - e) - cota(x, z + e)) / (2 * e)).normalize().lerp(S.set(0, 1, 0), 1 - cat).normalize();
  m.quaternion.premultiply(Q.setFromUnitVectors(S.set(0, 1, 0), n));
}
/** Momâi: grămezi de lespezi puse de mână, late jos și înguste sus. */
function momaie(g: THREE.Group, x: number, z: number, raza: number, h: number, k: number, mat: THREE.Material) {
  const rnd = seeded(900 + k * 7), l: THREE.BufferGeometry[] = [], y = cota(x, z), n = Math.round(14 + 26 * Math.min(1.6, raza * h));
  for (let i = 0; i < n; i++) {
    const t = (i / n) ** 1.15, a = i * 2.4 + rnd(), d = raza * (1 - 0.72 * t) * (0.55 + 0.45 * rnd()), u = x + Math.cos(a) * d, v = z + Math.sin(a) * d, r = (0.2 + 0.2 * rnd()) * (1.15 - 0.4 * t) * (0.7 + 0.35 * raza), b = lespede(i % 12);
    b.applyMatrix4(M.compose(P.set(u - x, Math.max(cota(u, v) - y, 0) * (1 - t) + h * t * (0.86 + 0.2 * rnd()) + 0.03, v - z), Q.setFromEuler(E.set(0.55 * (rnd() - 0.5), rnd() * 6.28, 0.55 * (rnd() - 0.5))), S.set(r, 0.07 + 0.1 * rnd(), r))); l.push(b);
  }
  const m = new THREE.Mesh(mergeGeometries(l), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; m.geometry.computeBoundingSphere(); g.add(m); apropiate(g).push([m, 260]);
}
/** Frunzișul tufelor: în stânga o rămurică cu frunze mărunte, în dreapta umbra din mijlocul tufei. */
function frunzis(): THREE.Texture {
  const c = document.createElement("canvas"); c.width = 256; c.height = 128; const x = c.getContext("2d")!, rnd = seeded(29);
  x.fillStyle = "#2c331b"; x.fillRect(128, 0, 128, 128); for (let i = 0; i < 500; i++) { const v = 38 + 42 * rnd(); x.fillStyle = `rgb(${v * 0.95},${v * 1.05},${v * 0.5})`; x.fillRect(128 + rnd() * 128, rnd() * 128, 3, 4); }
  for (let k = 0; k < 7; k++) { const a = (k / 6 - 0.5) * 2, L = 88 + 30 * rnd(); for (let i = 0; i < 24; i++) { const t = 0.12 + 0.88 * (i / 24), u = 64 + Math.sin(a * (0.7 + 0.3 * t)) * L * t * 0.62 + 5 * (rnd() - 0.5), v = 126 - Math.cos(a * 0.8) * L * t + 5 * (rnd() - 0.5), l = 46 + 40 * t + 34 * rnd(); x.fillStyle = `rgb(${l * 0.92},${l},${l * 0.5})`; x.beginPath(); x.ellipse(u, v, 5.5, 3.2, a + (i % 2 ? 0.8 : -0.8), 0, 7); x.fill(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
/** Tufele scunde de ienupăr și afin: o cupolă întunecată, îmbrăcată în rămurele, strânse pe bucăți de 60 m de potecă. */
export function tufe(g: THREE.Group) {
  const { tufe: l = [] } = reteta; if (!l.length) return;
  const forme = [0, 1, 2].map((k) => {
    const rnd = seeded(80 + k), p: number[] = [], n: number[] = [], uv: number[] = [], m = new THREE.IcosahedronGeometry(0.86, 3).getAttribute("position"), v = new THREE.Vector3(), d = new THREE.Vector3(), lat = new THREE.Vector3(), sus = new THREE.Vector3();
    const punctul = (q: THREE.Vector3, u: number, w: number, nr = q) => { p.push(q.x, q.y, q.z); const o = d.copy(nr).setY(Math.abs(nr.y) + 0.45).normalize(); n.push(o.x, o.y, o.z); uv.push(u, w); }, umfla = (q: THREE.Vector3) => 1 + 0.28 * zgomot(q.x * 1.9 + k * 9, q.z * 1.9 + q.y);
    for (let i = 0; i < m.count; i++) { v.fromBufferAttribute(m, i); const r = umfla(v); v.multiplyScalar(r); if (v.y < 0) v.y *= 0.3; punctul(v.clone(), 0.55 + 0.4 * Math.abs(v.x), 0.1 + 0.8 * Math.abs(v.z)); }
    for (let i = 0; i < 210; i++) { // rămurelele stau pieziș pe cupolă
      const a = rnd() * 6.283, y = rnd() ** 0.8, r = Math.sqrt(1 - y * y), c = new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r), w = 0.1 + 0.08 * rnd(); c.multiplyScalar(0.83 * umfla(c)); const b = rnd() * 6.283; lat.set(Math.cos(b), 0, Math.sin(b)).multiplyScalar(w); sus.set(c.x * 0.55, 0.55 + 0.5 * c.y, c.z * 0.55).normalize().multiplyScalar(w * 1.9);
      const q = [c.clone().sub(lat), c.clone().add(lat), c.clone().add(lat).add(sus), c.clone().sub(lat).add(sus)]; for (const [j, u, z] of [[0, 0.01, 0.02], [1, 0.49, 0.02], [2, 0.49, 0.98], [0, 0.01, 0.02], [2, 0.49, 0.98], [3, 0.01, 0.98]] as const) punctul(q[j]!, u, z, c);
    }
    const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); return b; });
  const mat = new THREE.MeshLambertMaterial({ map: frunzis(), alphaTest: 0.35, side: THREE.DoubleSide }), bucati = new Map<number, THREE.Matrix4[]>(), C = new THREE.Color(), rnd = seeded(66);
  mat.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_begin>", THREE.ShaderChunk.normal_fragment_begin.replace("normal *= faceDirection;", "")); };
  for (const [s, lat, raza, h] of l) {
    const q = langa(s, Math.sign(lat) * Math.max(Math.abs(lat), 1.8 + raza)), y = (a: number, b: number) => cota(q.x + a, q.z + b), e = raza * 0.6, n = P.set((y(-e, 0) - y(e, 0)) / (2 * e), 1, (y(0, -e) - y(0, e)) / (2 * e)).normalize(), k = Math.floor(s / 60) * 3 + Math.floor(rnd() * 3); // culcate după pantă
    const drum = aproape(q.x, q.z), rotire = rnd() * 6.28, latul = rnd(); if (drum && drum.d < bucata(drum.s).lat / 2 + raza * 0.7) continue; // la cotituri, tufa ar cădea pe celălalt braț al potecii
    const m = new THREE.Matrix4().compose(new THREE.Vector3(q.x, y(0, 0) - 0.04, q.z), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n).multiply(Q.setFromEuler(E.set(0, rotire, 0))), S.set(raza, h, raza * (0.6 + 0.4 * latul))); bucati.get(k)?.push(m) ?? bucati.set(k, [m]);
  }
  for (const [k, ms] of bucati) { const im = new THREE.InstancedMesh(forme[k % 3]!, mat, ms.length); ms.forEach((m, i) => { im.setMatrixAt(i, m); im.setColorAt(i, reteta.tufeVerzi ? C.setRGB(0.8 + 0.35 * rnd(), 1.2 + 0.35 * rnd(), 0.7) : C.setRGB(1 + 0.3 * rnd(), 0.95 + 0.2 * rnd(), 1)); }); im.receiveShadow = true; im.computeBoundingSphere(); g.add(im); apropiate(g).push([im, 150]); }
}
/** Momâile și stâlpii vopsiți, cu tricolor, tăbliță și săgeți, după caz. */
export function semne(g: THREE.Group) {
  const { stalpiVopsiti = [], momai = [] } = reteta, harti = (reteta.harti ?? []).filter((h) => !h[3]); if (!stalpiVopsiti.length && !momai.length && !harti.length) return;
  const piatra = materialStanca(0), mat = (c: number) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75 }), negru = mat(0x24221f), alb = mat(0xdedbd2), galben = mat(0xd9a02a), rosu = mat(0xa8322a), tabla = mat(0xcfccc2);
  for (const [k, [s, l, raza, h]] of momai.entries()) { const q = langa(s, l); momaie(g, q.x, q.z, raza, h, k, piatra); }
  for (const [k, o] of stalpiVopsiti.entries()) {
    const q = langa(o.s, o.lateral), st = new THREE.Group(), pune = (m: THREE.Mesh, x: number, y: number, z: number, raza = 230) => { m.position.set(x, y, z); m.castShadow = true; st.add(m); m.geometry.computeBoundingSphere(); apropiate(g).push([m, raza]); return m; };
    if (o.momaie) momaie(g, q.x, q.z, o.momaie, o.momaie * 0.62, 50 + k, piatra);
    st.position.set(q.x, cota(q.x, q.z) - 0.2, q.z); st.rotation.set(0.03 * Math.sin(k * 3), Math.atan2(q.p.x - q.x, q.p.z - q.z), 0.03 * Math.cos(k * 5));
    // dungile: câte una la vreo 40 cm; cele de aceeași culoare sunt un singur obiect
    const n = Math.max(4, Math.round((o.h + 0.2) / 0.42)), pas = (o.h + 0.2) / n; for (const e of [0, 1]) { const l: THREE.BufferGeometry[] = []; for (let i = e; i < n; i += 2) { const c = new THREE.CylinderGeometry(0.045, 0.045, pas, 10); c.translate(0, (i + 0.5) * pas, 0); l.push(c); } pune(new THREE.Mesh(mergeGeometries(l), e ? (o.culori === "galben" ? galben : alb) : o.culori === "rosu" ? rosu : negru), 0, 0, 0, 330); }
    let sus = o.h + 0.2;
    if (o.tablita) { const f = placa(o.tablita[0], o.tablita[1]); pune(new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.3, 0.02), [tabla, tabla, tabla, tabla, f, f]), 0, sus + 0.03, 0.05); sus -= 0.3; }
    o.sageti?.forEach(([a, b, u], i) => { const f = placa(a, b), h = new THREE.Group(), m = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.24, 0.025), [tabla, tabla, tabla, tabla, f, f]); m.position.set(0.32, sus - 0.12 - i * 0.29, 0); m.castShadow = true; h.rotation.y = Math.atan2(q.p.tx, q.p.tz) + u - st.rotation.y; h.add(m); st.add(h); });
    if (o.steag) { // tricolorul legat de stâlp, lăsat de vânt într-o parte
      const N = 12, pz: number[] = [], cl: number[] = [], ix: number[] = [], C = [[0.03, 0.12, 0.45], [0.85, 0.58, 0.04], [0.6, 0.03, 0.03]], y0 = sus - (o.sageti ? 0.3 * o.sageti.length + 0.1 : 0.1);
      for (let f = 0; f < 3; f++) for (let j = 0; j <= N; j++) for (let i = 0; i <= 4; i++) { const u = (f + i / 4) / 3, v = j / N; pz.push(0.05 + 0.8 * u, y0 - 0.55 * v - 0.42 * u * u - 0.1 * u, 0.09 * Math.sin(u * 8 + v * 2.5) * (0.3 + u)); if (o.sageti) { const c = pz.length - 3, r = pz[c]!; pz[c] = 0.5 * r; pz[c + 2] = pz[c + 2]! + 0.86 * r; } cl.push(...C[f]!); if (i < 4 && j < N) { const a = f * (N + 1) * 5 + j * 5 + i; ix.push(a, a + 5, a + 1, a + 1, a + 5, a + 6); } }
      const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(pz, 3)); b.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); b.setIndex(ix); b.computeVertexNormals(); pune(new THREE.Mesh(b, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.9 })), 0, 0, 0);
    }
    g.add(st); st.updateMatrixWorld();
  }
  if (harti.length) { // panoul alb cu harta potecilor, pe două picioare
    const c = document.createElement("canvas"); c.width = 384; c.height = 448; const x = c.getContext("2d")!, rnd = seeded(41); x.fillStyle = "#eceae2"; x.fillRect(0, 0, 384, 448); x.strokeStyle = "#b9c4ae"; x.lineWidth = 1.5; for (let i = 0; i < 26; i++) { x.beginPath(); x.moveTo(20, 40 + i * 15); for (let u = 40; u < 370; u += 22) x.lineTo(u, 40 + i * 15 + 16 * Math.sin(u * 0.02 + i * 0.5) + 6 * rnd()); x.stroke(); } x.lineWidth = 4; for (const k of ["#c8202a", "#2456a6", "#c8202a"]) { x.strokeStyle = k; x.beginPath(); x.moveTo(30 + 300 * rnd(), 50); for (let i = 1; i < 7; i++) x.lineTo(40 + 300 * rnd(), 50 + i * 58); x.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const f = new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 });
    for (const [s, l, spre] of harti) {
      const q = langa(s, l), o = punct(spre), m = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1, 0.03), [tabla, tabla, tabla, tabla, f, tabla]); m.position.set(q.x, cota(q.x, q.z) + 0.78, q.z); m.rotation.set(-0.12, Math.atan2(o.x - q.x, o.z - q.z), 0, "YXZ"); m.castShadow = true;
      for (const e of [-0.34, 0.34]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.3, 0.06), negru); p.position.set(e, -0.3, -0.05); m.add(p); } g.add(m); apropiate(g).push([m, 160]);
    }
  }
}
