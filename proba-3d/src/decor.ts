// Ce stă pe teren: arborii (din builder), stâncile, pietrele de pe potecă, iarba, lanțurile, marcajele și cabana.
import * as THREE from "three";
import { TallWoods, type TallTree } from "@/three/tallWoods";
import { meadowSheet, SHEET_COLS, SHEET_ROWS } from "@/three/meadowSheet";
import { rockGeometry } from "@/ttr/rockLook";
import { seeded } from "@/three/seeded";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { materialStanca } from "./pamant";
import { bucata, LANTURI, MARCAJE, STALPI, STANCI } from "./reteta";
import { aproape, clamp, COPACI, cota, expus, langa, loc, punct, smooth, zgomot } from "./teren";

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3(), C = new THREE.Color();

// ---------- arborii: locul și înălțimea din harta coroanelor ----------
export function arbori(): TallWoods {
  const rnd = seeded(77), t: TallTree[] = [];
  const pune = (x: number, z: number, h: number) => {
    const d = aproape(x, z); if (d && d.d < 2.6 + h * 0.06) return;
    if (STANCI.some(([s, l, w, , b]) => { const q = langa(s, l); return w > 5 && Math.hypot(q.x - x, q.z - z) < Math.max(w, b) * 0.6; })) return;
    if (loc(x, z).sta > 0.7) return; // pe stâncă goală nu crește nimic înalt
    const id = rnd(), jos = h <= 3.4 && id < 0.65;
    t.push({ x, z, h: jos ? 1.5 + id : h * (0.92 + 0.25 * rnd()), y: cota(x, z), kind: jos ? "mugo" : id < 0.38 ? "larch" : h < 6 ? "youngSpruce" : "spruceEdge", deep: 0.15, id });
  };
  for (const c of COPACI) pune(c.x, c.z, c.h);
  // larițele și molizii pe lângă care trece poteca în video, pe care harta de 1 m nu îi prinde
  for (const [s, l, h] of [[100, -9, 6], [112, -8, 5], [119, -7, 8], [123, -9, 9], [121, 12, 9], [128, 16, 7], [140, 15, 6], [416, -8, 9], [432, -7, 11], [441, -9, 13], [452, -6, 9], [462, -5, 14], [470, -6, 12], [479, -7, 13], [486, -5, 10], [497, -8, 12], [505, -6, 9], [476, 7, 8], [462, 8, 7]] as const) { const q = langa(s, l); pune(q.x, q.z, h); }
  const cod = new TallWoods(t, { x: 0, z: 0 }, 6, { near: 34, mid: 95, yard: 150, yardNear: 0 }, cota);
  // larița, mai închisă decât în builder, ca în video
  (cod as unknown as { mats: THREE.MeshLambertMaterial[][] }).mats[1]!.forEach((m) => m.color.setRGB(0.5, 0.52, 0.5));
  return cod;
}

// ---------- stânci și pietre ----------
export function stanci(g: THREE.Group) {
  const mat = materialStanca(1), forme = [3, 11, 24, 37].map((k) => { const brut = rockGeometry(k, 24); brut.deleteAttribute("normal"); brut.deleteAttribute("uv"); const a = mergeVertices(brut, 1e-3), p = a.getAttribute("position");
    // straturi orizontale și crăpături: calcar, nu bolovan de râu
    for (let i = 0; i < p.count; i++) { const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)], r = 1 + 0.13 * zgomot(y * 5 + k, x * 1.3 + z * 1.7) + 0.16 * zgomot(x * 2.3 + z * 1.9 + k, y * 0.8) + 0.05 * zgomot(x * 9 + y * 7, z * 9 + k); p.setXYZ(i, x * r, y * (1 + 0.1 * zgomot(x * 3, z * 3 + k)), z * r); }
    a.computeVertexNormals(); return a; });
  STANCI.forEach(([s, l, w, h, b, ing], i) => {
    const q = langa(s, l), m = new THREE.Mesh(forme[i % 4]!, mat);
    // partea dinspre vale a blocurilor mari cade mai jos decât mijlocul lor
    m.position.set(q.x, cota(q.x, q.z) + h * (0.5 - ing), q.z); m.scale.set(b * 0.5, h * 0.66, w * 0.55);
    m.rotation.set(0.1 * zgomot(i, 1), Math.atan2(-q.p.tz, q.p.tx) + 0.35 * zgomot(i, 2), 0.12 * zgomot(i, 3));
    m.castShadow = m.receiveShadow = true; g.add(m);
  });
}
export function pietre(g: THREE.Group) {
  const rnd = seeded(5), mat = materialStanca(0), puse: THREE.Matrix4[][] = [[], [], []], cul: THREE.Color[][] = [[], [], []];
  const una = (x: number, z: number, r: number) => {
    const k = Math.floor(rnd() * 3); E.set(rnd() * 0.6, rnd() * 6.28, rnd() * 0.6);
    puse[k]!.push(new THREE.Matrix4().compose(P.set(x, cota(x, z) + r * 0.12, z), Q.setFromEuler(E), S.set(r * (0.8 + rnd() * 0.5), r * (0.55 + rnd() * 0.35), r * (0.8 + rnd() * 0.5))));
    const v = 0.86 + rnd() * 0.42; cul[k]!.push(new THREE.Color(v * 1.02, v, v * 0.96));
  };
  for (let s = -40; s < 540; s += 0.25) {
    const b = bucata(s), n = b.pietris * 10 * (0.5 + 0.8 * Math.max(0, zgomot(s * 0.3, 7) + 0.4));
    for (let i = 0; i < n; i++) { const m = (rnd() + rnd() - 1) * (b.lat * 0.75) + (rnd() < 0.35 ? -b.lat * 0.4 : 0), q = langa(s + rnd() * 0.25, m); una(q.x, q.z, 0.018 + 0.05 * rnd() ** 2); }
    if (rnd() < b.bolovani * 0.75) { const l = (rnd() < 0.7 ? (rnd() < 0.5 ? 1 : -1) * (b.lat * 0.5 + rnd() * 0.7) : (rnd() - 0.5) * b.lat), q = langa(s, l); una(q.x, q.z, 0.07 + 0.16 * rnd() ** 2.2); }
    if (rnd() < 0.05) { const q = langa(s, (rnd() < 0.6 ? 1 : -1) * (2 + rnd() * 9)); una(q.x, q.z, 0.15 + 0.4 * rnd() ** 2); }
  }
  // pe bucăți de potecă, ca să nu se deseneze tot deodată
  const forme = [1, 2, 3].map((k) => rockGeometry(k * 7, 1));
  puse.forEach((l, k) => { const taie = Math.ceil(l.length / 10); for (let a = 0; a < l.length; a += taie) {
    const n = Math.min(taie, l.length - a), im = new THREE.InstancedMesh(forme[k]!, mat, n);
    for (let i = 0; i < n; i++) { im.setMatrixAt(i, l[a + i]!); im.setColorAt(i, cul[k]![a + i]!); }
    im.receiveShadow = true; im.computeBoundingSphere(); g.add(im); (g.userData.apropiate ??= []).push([im, 70]);
  } });
}

// ---------- iarba ----------
export function iarba(g: THREE.Group, timp: { value: number }) {
  const rnd = seeded(9), CEL = 12, celule = new Map<string, number[]>();
  const pune = (x: number, z: number, d: number, sus: number) => {
    const l = loc(x, z), plin = 1 - Math.max(l.pot * 1.1, l.sta * 1.05, l.pam * 1.15); if (plin < 0.35 + 0.35 * rnd()) return;
    const petic = 0.5 + 0.5 * zgomot(x * 0.13, z * 0.13), margine = d < 3.2 ? 1 : 0.86;
    // florile din video: umbelifere albe la cabană, galbene pe lângă lespezi, puține violete
    const f = rnd(), s = aproape(x, z)?.s ?? 0; let fel = f < 0.18 ? 0 : f < 0.62 ? 1 : f < 0.86 ? 2 : 3;
    const flori = rnd(); if (flori < (s < 14 ? 0.11 : 0.02)) fel = 7; else if (flori > 0.978) fel = 5; else if (flori > 0.968) fel = 6; else if (flori > 0.955) fel = 4;
    const scund = sus > 0 || d > 5 ? 1 : 1 - 0.5 * expus(s); // la buza hăului iarba nu ascunde golul
    const h = scund * (0.24 + 0.5 * petic) * (0.7 + 0.6 * rnd()) * margine * (s < 0 ? 0.55 : 1) * (sus > 0 ? 1.1 : 1), k = `${Math.floor(x / CEL)},${Math.floor(z / CEL)}`;
    let c = celule.get(k); if (!c) celule.set(k, (c = []));
    c.push(x, l.y - 0.04, z, h, (fel > 3 ? 0.45 : 0.62 + 0.45 * rnd()) * (0.75 + h * 0.6), rnd() * 6.283, fel, 0.75 * petic + 0.25 * rnd());
  };
  for (let s = -45; s < 545; s += 0.5) { const p = punct(s); for (const [de, la, n] of [[0.35, 2.2, 5], [2.2, 6, 7], [6, 15, 8], [15, 23, 4]] as const) for (const semn of [1, -1]) for (let i = 0; i < n; i++) {
    const l = (de + (la - de) * rnd()) * semn, q = langa(s + rnd() * 0.5, l), a = aproape(q.x, q.z); if (!a || Math.abs(a.s - s) > 4) continue; // la serpentină, o dată
    pune(q.x, q.z, Math.abs(l), semn * p.sus * p.sus);
  } }
  const geo = new THREE.BufferGeometry(), pos: number[] = [], uv: number[] = [];
  for (const card of [0, 1]) for (const y of [0, 0.5, 1]) for (const x of [-0.5, 0.5]) { pos.push(x, y, card); uv.push(x + 0.5, y); }
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  geo.setIndex([0, 1, 2, 2, 1, 3, 2, 3, 4, 4, 3, 5, 6, 7, 8, 8, 7, 9, 8, 9, 10, 10, 9, 11]);
  const mat = new THREE.MeshLambertMaterial({ map: meadowSheet(), side: THREE.DoubleSide, alphaTest: 0.38 });
  mat.onBeforeCompile = (s) => {
    s.uniforms.uT = timp;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aLoc; attribute vec4 aFel; uniform float uT; varying float vSus; varying float vUsc; varying float vFl;")
      .replace("#include <uv_vertex>", `#include <uv_vertex>
        vMapUv = (vec2(mod(aFel.z, ${SHEET_COLS}.0), floor(aFel.z / ${SHEET_COLS}.0)) + vec2(uv.x, 1.0 - uv.y * 0.99)) / vec2(${SHEET_COLS}.0, ${SHEET_ROWS}.0);`)
      .replace("#include <beginnormal_vertex>", "vec3 objectNormal = normalize(vec3(0.25 * cos(aFel.y), 1.0, 0.25 * sin(aFel.y)));")
      .replace("#include <begin_vertex>", `
        float tr = aFel.y + position.z * 1.5708, d = distance(cameraPosition, aLoc.xyz), k = 1.0 - smoothstep(34.0, 58.0, d + 14.0 * fract(aFel.w * 91.7));
        vec2 cul = vec2(cos(aFel.y * 3.0), sin(aFel.y * 3.0)) * 0.42; float v = sin(uT * 1.6 + aLoc.x * 0.5 + aLoc.z * 0.4) + 0.4 * sin(uT * 3.9 + aFel.y * 5.0);
        vec3 transformed = aLoc.xyz + vec3(cos(tr) * position.x * aFel.x, position.y * aLoc.w * k, sin(tr) * position.x * aFel.x) + vec3(cul.x + 0.07 * v, -0.25, cul.y + 0.05 * v) * position.y * position.y * aLoc.w * k;
        vSus = position.y; vUsc = aFel.w; vFl = step(3.5, aFel.z);`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vSus; varying float vUsc; varying float vFl;")
      .replace("#include <map_fragment>", `vec4 t = texture2D(map, vMapUv); diffuseColor.a *= t.a;
        float fl = smoothstep(-0.12, -0.03, max(t.r, t.b) - t.g);
        vec3 fir = mix(vec3(0.115, 0.175, 0.035), vec3(0.27, 0.275, 0.09), vUsc * 0.8 + 0.2 * vSus) * (0.32 + 1.5 * t.g) * mix(0.5, 1.2, vSus);
        diffuseColor.rgb = mix(fir, mix(vec3(0.34, 0.29, 0.15) * (0.6 + 0.9 * t.g), t.rgb * 0.95, vFl), fl);`)
      .replace("#include <normal_fragment_begin>", THREE.ShaderChunk.normal_fragment_begin.replace("normal *= faceDirection;", ""));
  };
  let n = 0; const lista: [THREE.Mesh, number][] = (g.userData.apropiate ??= []);
  for (const c of celule.values()) {
    const cate = c.length / 8, ig = new THREE.InstancedBufferGeometry(); ig.index = geo.index; for (const a of ["position", "uv", "normal"]) ig.setAttribute(a, geo.getAttribute(a));
    const L = new Float32Array(cate * 4), F = new Float32Array(cate * 4), cutie = new THREE.Box3();
    for (let i = 0; i < cate; i++) { L.set(c.slice(i * 8, i * 8 + 4), i * 4); F.set(c.slice(i * 8 + 4, i * 8 + 8), i * 4); cutie.expandByPoint(P.set(c[i * 8]!, c[i * 8 + 1]!, c[i * 8 + 2]!)); }
    ig.setAttribute("aLoc", new THREE.InstancedBufferAttribute(L, 4)); ig.setAttribute("aFel", new THREE.InstancedBufferAttribute(F, 4)); ig.instanceCount = cate; ig.boundingSphere = cutie.getBoundingSphere(new THREE.Sphere()); ig.boundingSphere.radius += 1.2;
    const m = new THREE.Mesh(ig, mat); m.receiveShadow = true; g.add(m); lista.push([m, 62]); n += cate;
  }
  return n;
}

// ---------- lanțuri, marcaje, stâlpi ----------
export function lanturi(g: THREE.Group) {
  const fier = new THREE.MeshStandardMaterial({ color: 0x4d463f, metalness: 0.75, roughness: 0.55 }), za = new THREE.TorusGeometry(0.034, 0.0095, 5, 10).scale(1.5, 0.95, 1), ms: THREE.Matrix4[] = [], pini: THREE.Matrix4[] = [];
  for (const [de, la] of LANTURI) for (let s = de; s < la; s += 4) {
    const cap = (v: number) => { const b = bucata(v), q = langa(v, b.lat / 2 + 0.55); return new THREE.Vector3(q.x, Math.max(cota(q.x, q.z) + 0.55, q.p.y + 0.85), q.z); };
    const a = cap(s), b = cap(Math.min(la, s + 4)), l = a.distanceTo(b), n = Math.ceil((l * 1.02) / 0.078), pt = (t: number) => a.clone().lerp(b, t).add(P.set(0, -0.32 * 4 * t * (1 - t), 0));
    for (let i = 0; i < n; i++) { const p = pt((i + 0.5) / n), d = pt(Math.min(1, (i + 1) / n)).sub(pt(i / n)).normalize(); Q.setFromUnitVectors(new THREE.Vector3(1, 0, 0), d).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), (i % 2) * 1.57 + 0.4)); ms.push(new THREE.Matrix4().compose(p, Q, S.set(1, 1, 1))); }
    for (const c of [a, b]) pini.push(new THREE.Matrix4().compose(c.clone().setY(c.y - 0.32), Q.identity(), S.set(1, 1, 1)));
  }
  const pune = (geo: THREE.BufferGeometry, l: THREE.Matrix4[]) => { const im = new THREE.InstancedMesh(geo, fier, l.length); l.forEach((m, i) => im.setMatrixAt(i, m)); im.castShadow = true; im.frustumCulled = false; g.add(im); };
  pune(za, ms); pune(new THREE.CylinderGeometry(0.014, 0.016, 0.72, 6), pini);
}
const crucea = (fond: string | null) => { const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d")!; if (fond) { x.fillStyle = fond; x.fillRect(0, 0, 128, 128); } else { x.fillStyle = "#e9e9e2"; x.fillRect(14, 14, 100, 100); } x.fillStyle = "#1c66b8"; x.fillRect(48, 14, 32, 100); x.fillRect(14, 48, 100, 32); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
export function marcaje(g: THREE.Group) {
  const mat = materialStanca(0), piatra = rockGeometry(41, 4), semn = new THREE.MeshStandardMaterial({ map: crucea(null), transparent: true, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -2 });
  for (const [s, l] of MARCAJE) {
    const q = langa(s, l), y = cota(q.x, q.z), b = new THREE.Mesh(piatra, mat); b.position.set(q.x, y + 0.18, q.z); b.scale.set(0.62, 0.55, 0.5); b.rotation.y = s; b.castShadow = b.receiveShadow = true; g.add(b);
    // semnul stă pe piatră, întors spre cel care coboară
    b.updateMatrixWorld(); const ochi = langa(s - 5, 0), o = new THREE.Vector3(ochi.x, ochi.p.y + 1.6, ochi.z), dir = b.position.clone().setY(y + 0.32).sub(o).normalize(), h = new THREE.Raycaster(o, dir).intersectObject(b)[0]; if (!h) continue;
    const n = h.face!.normal.clone().transformDirection(b.matrixWorld), f = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), semn); f.position.copy(h.point).addScaledVector(n, 0.05); f.lookAt(f.position.clone().sub(dir).lerp(f.position.clone().add(n), 0.5)); g.add(f);
  }
  const lemn = new THREE.MeshStandardMaterial({ color: 0xd9d6cc, roughness: 0.8 }), negru = new THREE.MeshStandardMaterial({ color: 0x26241f, roughness: 0.8 });
  const placa = (text: string, sub: string) => { const c = document.createElement("canvas"); c.width = 512; c.height = 128; const x = c.getContext("2d")!; x.fillStyle = "#f1efe6"; x.fillRect(0, 0, 512, 128); x.fillStyle = "#1c66b8"; x.fillRect(44, 24, 22, 80); x.fillRect(15, 53, 80, 22); x.fillStyle = "#1a1a18"; x.font = "600 50px Sora, sans-serif"; x.fillText(text, 122, 62); x.font = "500 34px Manrope, sans-serif"; x.fillText(sub, 122, 106); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }); };
  STALPI.forEach(([s, l], k) => {
    const q = langa(s, l), y = cota(q.x, q.z), st = new THREE.Group(); st.position.set(q.x, y, q.z);
    for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.52, 8), i % 2 ? negru : lemn); m.position.y = 0.26 + i * 0.52; m.castShadow = true; st.add(m); }
    [["Bușteni", "Valea Jepilor"], ["Crucea Caraiman", "peste brâu"]].slice(0, 2 - k).forEach(([a, b], i) => { const f = placa(a!, b!), m = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.23, 0.025), [negru, negru, negru, negru, f, f]); m.position.set(0.3, 2.3 - i * 0.28, 0); m.castShadow = true; const h = new THREE.Group(); h.rotation.y = Math.atan2(q.p.tx, q.p.tz) + (i ? 0.7 : -0.25); h.add(m); st.add(h); });
    g.add(st);
  });
}

// ---------- Cabana Caraiman, după cum se vede în secundele 16–20 ----------
export function cabana(g: THREE.Group) {
  const q = langa(-15, -15.5), c = new THREE.Group(), y = Math.max(cota(q.x, q.z), punct(-12).y - 0.6); c.position.set(q.x, y - 0.3, q.z); c.rotation.y = Math.atan2(-(langa(-15, 0).z - q.z), langa(-15, 0).x - q.x); // fața (+x) spre potecă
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
void C; void clamp; void smooth; void M;
