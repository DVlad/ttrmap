// Reperele care nu țin de teren: Crucea Eroilor, stânca aplecată peste potecă, panourile galbene, jaloanele de iarnă și colții de calcar din iarbă.
import * as THREE from "three";
import { rockGeometry } from "@/ttr/rockLook";
import { seeded } from "@/three/seeded";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { apropiate, peStanca } from "./decor";
import { peCreasta } from "./creste";
import { peZapada } from "./felii";
import { materialStanca } from "./pamant";
import { JALOANE, PANOURI, reteta, SIST, SURPLOMBE } from "./reteta";
import { lespede, stiva } from "./sist";
import { albul, albulDinPoza, aproape, cota, langa, lerp, loc, punct, S_MAX, smooth, zgomot } from "./teren";

const pune = (g: THREE.Group, m: THREE.Mesh, raza: number) => { m.castShadow = m.receiveShadow = true; m.geometry.computeBoundingSphere(); g.add(m); apropiate(g).push([m, raza]); };
const imagine = (w: number, h: number, f: (x: CanvasRenderingContext2D) => void) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

/** Stânca aplecată: un perete tras de-a lungul potecii, cu buza ieșită deasupra umărului dinspre munte și golul de sub ea. */
export function surplombe(g: THREE.Group) {
  const mat = materialStanca(0.6);
  for (const [de, la, buza, h] of SURPLOMBE) {
    // tăietura, văzută din mers: [laterala spre munte, înălțimea], de sub buză, din fundul scobiturii, până sus pe perete
    const taie: [number, number][] = [[4.6, -1.2], [4.0, 0.1], [3.4, 0.75], [2.5, buza * 0.62], [1.6, buza * 0.84], [0.85, buza], [0.72, buza + 0.35], [1.0, buza + 0.95], [1.7, buza + 1.9], [2.3, buza + 3], [3.4, h * 0.62], [4.6, h * 0.8], [6.2, h * 0.94], [9, h], [13, h * 0.96]];
    const sub = 5, m = (taie.length - 1) * sub, n = Math.ceil((la - de) / 0.28), poz: number[] = [], ix: number[] = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, s = lerp(de, la, t), capat = smooth(0, 0.3, t) * (1 - smooth(0.7, 1, t)), val = 0.5 + 0.5 * zgomot(s * 0.31, 4), inapoi = 5.2 * (1 - capat) + 0.8 * val * capat;
      for (let j = 0; j <= m; j++) {
        const k = Math.min(taie.length - 2, Math.floor(j / sub)), f = j / sub - k, a = taie[k]!, b = taie[k + 1]!; let l = lerp(a[0], b[0], f), y = lerp(a[1], b[1], f);
        // straturi și crăpături; buza rămâne la înălțimea ei, ca să nu intre în cel care trece
        const aer = j / m, gros = 0.2 + 0.5 * smooth(0.3, 0.6, aer), z = zgomot(s * 0.55 + 3, y * 0.9) * 0.55 + zgomot(s * 1.5, y * 2.3 + l) * 0.28 + zgomot(s * 4.1, y * 4.7 + l * 3) * 0.1, muchie = (1 - 2 * Math.abs(zgomot(s * 0.42 + y * 0.12, 9))) * 0.35;
        l = Math.max(l + inapoi * (1 - 0.6 * smooth(0.75, 1, aer)) + (z + muchie) * gros, aer > 0.16 ? 0.7 : 0); y += 0.16 * zgomot(s * 0.9, l * 1.3) * smooth(0.05, 0.3, aer) - (1 - capat) * smooth(0.45, 1, aer) * h * 0.35;
        const q = langa(s, l); poz.push(q.x, q.p.y + y, q.z);
        if (i < n && j < m) { const o = i * (m + 1) + j; ix.push(o, o + 1, o + m + 1, o + 1, o + m + 2, o + m + 1); }
      }
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(poz, 3)); geo.setIndex(ix); geo.computeVertexNormals();
    // fețele se uită spre potecă, oricare ar fi partea muntelui
    const j = 6 * sub, o = Math.floor(n / 2) * (m + 1) + j, nor = geo.getAttribute("normal"), p = punct((de + la) / 2), v = new THREE.Vector3(p.x - poz[o * 3]!, 0, p.z - poz[o * 3 + 2]!);
    if (nor.getX(o) * v.x + nor.getZ(o) * v.z < 0) { geo.setIndex(ix.map((_, i) => ix[i - (i % 3) + 2 - (i % 3)]!)); geo.computeVertexNormals(); }
    const ob = new THREE.Mesh(geo, mat); ob.userData.stanca = true; pune(g, ob, 700);
  }
}

/** Panourile galbene cu dungi negre de la capetele zonei cu cablu. */
export function panouri(g: THREE.Group) {
  if (!PANOURI.length) return;
  const fata = new THREE.MeshStandardMaterial({ roughness: 0.6, map: imagine(640, 440, (x) => {
    x.fillStyle = "#f2b90f"; x.fillRect(0, 0, 640, 440); x.fillStyle = "#17150f";
    for (const y of [0, 396]) { x.save(); x.beginPath(); x.rect(0, y, 640, 44); x.clip(); for (let i = -1; i < 17; i++) { x.beginPath(); x.moveTo(i * 42, y + 44); x.lineTo(i * 42 + 22, y + 44); x.lineTo(i * 42 + 52, y); x.lineTo(i * 42 + 30, y); x.fill(); } x.restore(); }
    x.textAlign = "center"; x.font = "700 96px Sora, sans-serif"; x.fillText("ATENȚIE", 320, 158); x.font = "600 54px Sora, sans-serif"; x.fillText("Zonă expusă", 320, 244); x.fillText("Ține-te de cablu", 320, 322);
  }) }), spate = new THREE.MeshStandardMaterial({ color: 0x8d8a80, roughness: 0.7 }), teava = new THREE.CylinderGeometry(0.025, 0.025, 1, 8);
  for (const [s, l, sus, spre] of PANOURI) {
    const h = peStanca(g, s, l, sus), q = langa(s, l), o = punct(spre), m = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.63, 0.02), [spate, spate, spate, spate, fata, spate]);
    if (h) m.position.copy(h.p).addScaledVector(h.n, 0.1); else m.position.set(q.x, Math.max(q.p.y + sus, cota(q.x, q.z) + 0.6), q.z);
    m.rotation.y = Math.atan2(o.x - m.position.x, o.z - m.position.z); pune(g, m, 160);
    const jos = cota(m.position.x, m.position.z), drept = new THREE.Vector3(Math.cos(m.rotation.y), 0, -Math.sin(m.rotation.y));
    if (!h) for (const e of [-0.36, 0.36]) { const t = new THREE.Mesh(teava, spate); t.scale.y = m.position.y + 0.3 - jos + 0.4; t.position.copy(m.position).addScaledVector(drept, e).setY(m.position.y + 0.3 - t.scale.y / 2); pune(g, t, 90); }
  }
}

/** Jaloanele de iarnă: țevi înalte, vopsite pe bucăți, cu o tablă în vârf. */
export function jaloane(g: THREE.Group) {
  const negru = new THREE.MeshStandardMaterial({ color: 0x2a2824, roughness: 0.7 }), alb = new THREE.MeshStandardMaterial({ color: 0xe8e5dc, roughness: 0.7 }), rosu = new THREE.MeshStandardMaterial({ color: 0xb8322a, roughness: 0.7 });
  JALOANE.forEach(([s, l, h], k) => {
    const q = langa(s, l), y = cota(q.x, q.z), n = 6, st = new THREE.Group(); st.position.set(q.x, y - 0.2, q.z); st.rotation.set(0.03 * zgomot(k, 1), k, 0.04 * zgomot(k, 2));
    for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, h / n, 8), i === n - 1 ? rosu : i % 2 ? alb : negru); m.position.y = ((i + 0.5) * h) / n; m.castShadow = true; st.add(m); }
    g.add(st);
  });
}

/** Crucea Eroilor de pe Caraiman: soclul de piatră cu ușă, terasa și crucea de grinzi, vreo 40 m cu totul. */
export function crucea(g: THREE.Group, [s, l]: [number, number]) {
  // dincolo de capătul potecii merge drept înainte
  const c = langa(Math.max(s, 0), 0), e = Math.min(s, 0), x = c.x + c.p.tx * e + c.p.tz * l * c.p.sus, z = c.z + c.p.tz * e - c.p.tx * l * c.p.sus, st = new THREE.Group(), rnd = seeded(15);
  const jos = Math.min(...[[0, 0], [6, 6], [-6, 6], [6, -6], [-6, -6]].map(([a, b]) => cota(x + a!, z + b!))), y0 = Math.max(cota(x, z), jos + 0.4); st.position.set(x, y0, z); st.rotation.y = Math.atan2(c.p.tx, c.p.tz); // fața (+z) spre potecă
  const tex = imagine(512, 512, (k) => { k.fillStyle = "#77756d"; k.fillRect(0, 0, 512, 512); for (let j = 0; j < 12; j++) { let i = -rnd() * 60; while (i < 512) { const w = 58 + rnd() * 52, v = 142 + rnd() * 38; k.fillStyle = `rgb(${v},${v - 2},${v - 10})`; k.fillRect(i, j * 42.7, w - 3, 39.7); i += w; } } for (let i = 0; i < 60; i++) { k.fillStyle = `rgba(50,48,42,${0.05 + 0.1 * rnd()})`; k.fillRect(rnd() * 512, rnd() * 300, 4 + rnd() * 20, 80 + rnd() * 200); } });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; const piatra = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }), otel = new THREE.MeshStandardMaterial({ color: 0x6d7478, metalness: 0.45, roughness: 0.6 }), inchis = new THREE.MeshStandardMaterial({ color: 0x23211d, roughness: 0.8 });
  const bloc = (w0: number, w1: number, h: number, y: number, m: THREE.Material = piatra) => { // trunchi de piramidă: lat jos, lat sus
    const b = new THREE.CylinderGeometry(w1 / Math.SQRT2, w0 / Math.SQRT2, h, 4, 1).toNonIndexed(); b.rotateY(Math.PI / 4); const u = b.getAttribute("uv"); for (let i = 0; i < u.count; i++) u.setXY(i, (u.getX(i) * 4 * w0) / 4.5, (u.getY(i) * h) / 4.5); b.computeVertexNormals(); const o = new THREE.Mesh(b, m); o.position.y = y + h / 2; o.castShadow = o.receiveShadow = true; st.add(o);
  };
  bloc(15, 14.4, 4, -3.2); bloc(11.6, 11, 1.1, 0.8); bloc(9.4, 8.6, 1.5, 1.9); // terasa, în trepte
  bloc(6.4, 5, 5.6, 3.4); bloc(5.7, 5.7, 0.45, 9); bloc(4.6, 4, 2.2, 9.45); bloc(4.7, 4.7, 0.35, 11.65); bloc(3.4, 2.6, 1.3, 12);
  const cutie = (w: number, h: number, d: number, a: number, b: number, k: number, m: THREE.Material) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(a, b, k); o.castShadow = o.receiveShadow = true; st.add(o); };
  cutie(1.25, 2.3, 0.3, 0, 4.5, 3.05, inchis); cutie(1.9, 0.35, 0.5, 0, 5.85, 3.05, piatra); cutie(0.7, 1, 0.3, 0, 7.6, 2.62, inchis);
  for (let i = 0; i < 9; i++) cutie(3, 0.3, 0.42, 0, 0.25 + i * 0.36, 7.9 - i * 0.42, piatra); // scara
  for (const a of [-5, 5]) for (const b of [-5, 5]) bloc2(a, b); function bloc2(a: number, b: number) { cutie(0.9, 1.5, 0.9, a, 2.4, b, piatra); cutie(1.1, 0.25, 1.1, a, 3.2, b, piatra); }
  // grinzile: patru colțuri și zăbrele în X
  const bare: THREE.BufferGeometry[] = [], sus = new THREE.Vector3(0, 1, 0), bara = (a: THREE.Vector3, b: THREE.Vector3, w: number) => { const d = b.clone().sub(a), q = new THREE.BoxGeometry(w, d.length(), w); q.applyMatrix4(new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(sus, d.normalize()), new THREE.Vector3(1, 1, 1))); bare.push(q); };
  const grinda = (a: THREE.Vector3, b: THREE.Vector3, u: THREE.Vector3, v: THREE.Vector3, r0: number, r1: number, n: number) => {
    const colt = (t: number, k: number) => { const r = lerp(r0, r1, t), [i, j] = [[1, 1], [1, -1], [-1, -1], [-1, 1]][k % 4]!; return a.clone().lerp(b, t).addScaledVector(u, i! * r).addScaledVector(v, j! * r); };
    for (let k = 0; k < 4; k++) { bara(colt(0, k), colt(1, k), 0.17); for (let i = 0; i < n; i++) { bara(colt(i / n, k), colt((i + 1) / n, k + 1), 0.075); bara(colt(i / n, k + 1), colt((i + 1) / n, k), 0.075); bara(colt((i + 1) / n, k), colt((i + 1) / n, k + 1), 0.09); } }
  };
  const V = (a: number, b: number, k: number) => new THREE.Vector3(a, b, k), dx = V(1, 0, 0), dy = V(0, 1, 0), dz = V(0, 0, 1);
  grinda(V(0, 13, 0), V(0, 39.5, 0), dx, dz, 1.05, 0.72, 15); for (const a of [-1, 1]) grinda(V(a * 0.8, 33.2, 0), V(a * 7, 33.2, 0), dy, dz, 0.78, 0.72, 4);
  const lucr = new THREE.Mesh(mergeGeometries(bare), otel); lucr.castShadow = true; st.add(lucr); g.add(st);
}

/** Colții de calcar din iarbă, acolo unde poza din satelit e albă: până la 130 m de potecă, strânși pe pătrate de 80 m. */
export function colturi(g: THREE.Group) {
  const rnd = seeded(57), CEL = 10, vazut = new Set<string>(), bucati = new Map<string, THREE.Matrix4[]>(), forme = SIST ? [lespede(4), stiva(9), lespede(8)] : [4, 13, 22].map((k) => rockGeometry(k, 4)), mat = materialStanca(SIST ? 0 : 0.45);
  const Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3();
  for (let s = 0; s < S_MAX; s += 20) {
    const p = punct(s), n = 13;
    for (let j = Math.floor(p.z / CEL) - n; j <= Math.floor(p.z / CEL) + n; j++) for (let i = Math.floor(p.x / CEL) - n; i <= Math.floor(p.x / CEL) + n; i++) {
      const k = `${i},${j}`; if (vazut.has(k)) continue; vazut.add(k);
      const v = albulDinPoza((i + 0.5) * CEL, (j + 0.5) * CEL); if (v < 0.08) continue;
      for (let c = Math.floor(v * 5 + rnd()); c > 0; c--) {
        const x = (i + rnd()) * CEL, z = (j + rnd()) * CEL, r = (0.3 + 1.5 * rnd() ** 2.2 * (0.5 + v)) * (reteta.lespezi ?? 1), a = aproape(x, z); if (a && a.d < 1.4 + r * 1.2) continue;
        const l = loc(x, z), t = `${Math.floor(x / 80)},${Math.floor(z / 80)}`, m = new THREE.Matrix4().compose(P.set(x, l.y + r * 0.1, z), Q.setFromEuler(E.set((rnd() - 0.5) * 0.6, rnd() * 6.28, (rnd() - 0.5) * 0.6)), S.set(r * (1 + 0.8 * rnd()), r * (0.6 + 0.5 * rnd()), r * (0.8 + 0.5 * rnd())));
        if (peZapada(x, z)) continue;
        if (reteta.creste && (peCreasta(x, z) || albul(x, z) < 0.5 * albulDinPoza(x, z))) continue; // creasta își are stâncile ei
        bucati.get(t)?.push(m) ?? bucati.set(t, [m]);
      }
    }
  }
  let k = 0; for (const l of bucati.values()) { const im = new THREE.InstancedMesh(forme[k++ % 3]!, mat, l.length); l.forEach((m, i) => im.setMatrixAt(i, m)); im.computeBoundingSphere(); im.castShadow = im.receiveShadow = true; g.add(im); apropiate(g).push([im, 230]); }
}
