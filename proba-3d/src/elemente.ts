// Ce mai e pe traseu în afară de lanțuri: râul cu bolovanii lui, stâlpii de fier, treptele, buștenii, cioturile și rădăcinile.
import * as THREE from "three";
import { rockGeometry } from "@/ttr/rockLook";
import { seeded } from "@/three/seeded";
import { mergeGeometries, mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { apropiate } from "./decor";
import { materialStanca, zgomotTex } from "./pamant";
import { PRIMAVARA } from "./primavara";
import { bucata, BUSTENI, CIOTURI, FETE, FIARE, LUMINA, PERICULOASE, RADACINI, reteta, SCARI } from "./reteta";
import { aproape, clamp, cota, firul, langa, latRau, loc, NEAR, punct, punte, RAU, S_MAX, zgomot } from "./teren";

const P = new THREE.Vector3(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), E = new THREE.Euler();
const vede = (g: THREE.Group, m: THREE.Mesh, raza: number) => { if (m instanceof THREE.InstancedMesh) m.computeBoundingSphere(); else m.geometry.computeBoundingSphere(); g.add(m); apropiate(g).push([m, raza]); };

/** Apa: o fâșie care coboară pe firul văii, albă unde cade, și bolovanii din albie. */
export function rau(g: THREE.Group, timp: { value: number }) {
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.12, metalness: 0, transparent: true });
  mat.onBeforeCompile = (s) => {
    s.uniforms.uT = timp; s.uniforms.uZ = { value: zgomotTex };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec3 aCur; varying vec3 vC;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvC = aCur;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vC; uniform float uT; uniform sampler2D uZ; float gA;")
      .replace("#include <color_fragment>", `
        float v = 0.7 + 2.2 * vC.z; vec4 a = texture2D(uZ, vec2(vC.y * 0.42, vC.x * 0.13 - uT * 0.16 * v)), b = texture2D(uZ, vec2(vC.y * 0.21 + 0.4, vC.x * 0.055 - uT * 0.09 * v)); gA = a.b;
        float sp = smoothstep(0.7 - 0.46 * vC.z, 0.9 - 0.36 * vC.z, a.b * 0.55 + b.r * 0.5), mal = abs(vC.y);
        diffuseColor.rgb = mix(mix(vec3(0.16, 0.18, 0.15), vec3(0.045, 0.085, 0.075), smoothstep(1.0, 0.2, mal)), vec3(0.80, 0.85, 0.86), sp); diffuseColor.a = mix(mix(0.5, 0.78, smoothstep(1.0, 0.3, mal)), 0.94, sp) * smoothstep(1.0, 0.86, mal);${reteta.apaLaptoasa ? "\n        diffuseColor.rgb = mix(mix(vec3(0.235, 0.26, 0.165), vec3(0.285, 0.31, 0.205), a.b), vec3(0.55, 0.57, 0.47), sp * 0.4); diffuseColor.a = mix(0.9, 0.98, sp) * smoothstep(1.0, 0.93, mal);" : ""}`)
      .replace("#include <normal_fragment_maps>", "normal = normalize(normal + 0.35 * vec3(texture2D(uZ, vec2(vC.y * 0.9, vC.x * 0.33 - uT * 0.3)).b - 0.5, 0.0, gA - 0.5));");
  };
  const mb = materialStanca(0), mn = materialStanca(0.25, "neted"), forme = [2, 9, 31].map((k) => rockGeometry(k, 3)), rnd = seeded(41), BU = 14;
  const bucati: number[] = []; for (let a = 0; a < RAU.length - 2; ) { bucati.push(a); let b = a; while (b < a + BU && b < RAU.length && firul(b) === firul(a)) b++; a = b; }
  for (let k = 0; k < bucati.length; k++) {
    const l = RAU.slice(bucati[k]!, bucati[k]! + BU + 1).map((p, i) => ({ ...p, i: bucati[k]! + i })).filter((p) => firul(p.i) === firul(bucati[k]!) && p.x > NEAR.x0 + 30 && p.x < NEAR.x1 - 30), m = l[l.length >> 1]; if (l.length < 2 || !m) continue;
    const pas = l.map((p) => p.i), aproapeDe = Math.min(...Array.from({ length: Math.max(40, Math.ceil(S_MAX / 92)) }, (_, i) => { const p = punct(i * 92); return Math.hypot(p.x - m.x, p.z - m.z); }));
    if (aproapeDe > 260) continue;
    const pz: number[] = [], cu: number[] = [], ix: number[] = [], N = 6, sub = 4;
    for (let t = pas[0]!; t < pas[pas.length - 1]! + 1e-6; t += 1 / sub) {
      const i = Math.min(RAU.length - 2, Math.floor(t)), f = t - i, a = RAU[i]!, b = RAU[i + 1]!, u = firul(i - 1) === firul(i) ? RAU[Math.max(0, i - 1)]! : a, v = firul(i + 2) === firul(i) ? RAU[Math.min(RAU.length - 1, i + 2)]! : b, dx = v.x - u.x, dz = v.z - u.z, L = Math.hypot(dx, dz) || 1, w = latRau(t) * 1.15, c = clamp((a.y - b.y) / 4 * 1.6, 0, 1), o = pz.length / 3;
      for (let j = 0; j <= N; j++) { const q = (j / N) * 2 - 1; pz.push(a.x + (b.x - a.x) * f + (dz / L) * q * w, a.y + (b.y - a.y) * f + 0.05 * c * zgomot(t * 3, q * 2), a.z + (b.z - a.z) * f - (dx / L) * q * w); cu.push(t * 4, q, c); if (j < N && t + 1 / sub <= pas[pas.length - 1]! + 1e-6) ix.push(o + j, o + j + 1, o + N + 1 + j, o + j + 1, o + N + 2 + j, o + N + 1 + j); }
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pz, 3)); geo.setAttribute("aCur", new THREE.Float32BufferAttribute(cu, 3)); geo.setIndex(ix); geo.computeVertexNormals(); const nor = geo.getAttribute("normal"); if (nor.getY(0) < 0) { geo.setIndex(ix.map((_, i) => ix[i - (i % 3) + (2 - (i % 3))]!)); geo.computeVertexNormals(); }
    const apa = new THREE.Mesh(geo, mat); apa.receiveShadow = true; vede(g, apa, 200);
    const pus: [THREE.Matrix4, number][] = [];
    for (const p of l) for (let n = 0; n < (reteta.apaLaptoasa ? 2 : 7); n++) {
      if (p.y - (RAU[p.i + 1]?.y ?? p.y) > 2.2) break; // pe perete nu stau bolovani
      const w = latRau(p.i), t = rnd() * 4, b = RAU[p.i + 1] ?? p, dx = b.x - p.x, dz = b.z - p.z, L = Math.hypot(dx, dz) || 1, q = (rnd() < 0.7 ? (rnd() < 0.5 ? 1 : -1) * (w * 0.7 + rnd() * 1.8) : (rnd() - 0.5) * 2 * w), x = p.x + (dx / L) * t + (dz / L) * q, z = p.z + (dz / L) * t - (dx / L) * q, a = aproape(x, z), r = 0.18 + 1.05 * rnd() ** 2.4; if (a && a.d < bucata(a.s).lat / 2 + r * 0.9) continue;
      pus.push([new THREE.Matrix4().compose(P.set(x, Math.min(cota(x, z), p.y + 0.7) + r * 0.1, z), Q.setFromEuler(E.set(rnd() * 0.5, rnd() * 6.28, rnd() * 0.5)), S.set(r * (0.9 + 0.5 * rnd()), r * (0.6 + 0.3 * rnd()), r * (0.9 + 0.4 * rnd()))), 1.05 + 0.4 * rnd()]);
    }
    if (!pus.length) continue;
    const im = new THREE.InstancedMesh(forme[k % 3]!, k % 3 ? mb : mn, pus.length), C = new THREE.Color(); pus.forEach(([mm, v], i) => { im.setMatrixAt(i, mm); im.setColorAt(i, C.setRGB(v * 1.02, v, v * 0.95)); }); im.castShadow = im.receiveShadow = true; vede(g, im, 110);
  }
  // pietrele pe care se calcă la treceri: mari, plate, din pas în pas
  const plate: THREE.Matrix4[] = []; if (RAU.length) for (let s = 0; s < S_MAX; s += 0.92) { if (punte(s)) continue; const p = punct(s); let apr = 9, y = 0; for (let i = 0; i < RAU.length - 1; i++) { const q = RAU[i]!, d = Math.hypot(q.x - p.x, q.z - p.z); if (d > 6) continue; const n = RAU[i + 1]!, ux = n.x - q.x, uz = n.z - q.z, k = clamp(((p.x - q.x) * ux + (p.z - q.z) * uz) / (ux * ux + uz * uz), 0, 1), e = Math.hypot(p.x - q.x - ux * k, p.z - q.z - uz * k); if (e < apr) { apr = e; y = q.y + (n.y - q.y) * k; } }
    if (apr > 3) continue; const l = langa(s, 0.35 * zgomot(s * 1.7, 3)); plate.push(new THREE.Matrix4().compose(P.set(l.x, y + 0.02, l.z), Q.setFromEuler(E.set(0.1 * zgomot(s, 1), s * 2.3, 0.1 * zgomot(s, 2))), S.set(0.38, 0.17, 0.33))); }
  if (plate.length) for (let a = 0; a < plate.length; a += 12) { const l = plate.slice(a, a + 12), im = new THREE.InstancedMesh(forme[0]!, mb, l.length); l.forEach((m, i) => im.setMatrixAt(i, m)); im.receiveShadow = im.castShadow = true; vede(g, im, 90); }
}

export const scoarta = (() => { let t: THREE.Texture | null = null; return () => { if (t) return t; const c = document.createElement("canvas"); c.width = 128; c.height = 256; const x = c.getContext("2d")!, r = seeded(12); x.fillStyle = "#6a5a49"; x.fillRect(0, 0, 128, 256); for (let i = 0; i < 900; i++) { const v = 46 + r() * 86; x.fillStyle = `rgba(${v + 12},${v},${v - 14},.55)`; x.fillRect(r() * 128, r() * 256, 1 + r() * 3, 8 + r() * 34); } for (let i = 0; i < (PRIMAVARA ? 9 : 60); i++) { x.fillStyle = `rgba(${70 + r() * 30},${92 + r() * 30},38,.5)`; x.beginPath(); x.arc(r() * 128, r() * 256, 3 + r() * 11, 0, 7); x.fill(); } t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }; })();

/** Stâlpii de fier, scara culcată, buștenii căzuți, cioturile și rădăcinile de peste potecă. */
export function marunte(g: THREE.Group) {
  const fier = new THREE.MeshStandardMaterial({ color: 0x5a4b3f, metalness: 0.6, roughness: 0.6 }), galben = new THREE.MeshStandardMaterial({ color: 0xd9a521, roughness: 0.6 }), coaja = new THREE.MeshStandardMaterial({ map: scoarta(), roughness: 1 }), miez = new THREE.MeshStandardMaterial({ color: 0xa98a5f, roughness: 1 }), lemn = new THREE.MeshStandardMaterial({ color: 0x7c6a55, roughness: 1 });
  const teava = new THREE.CylinderGeometry(0.024, 0.026, 1, 8);
  for (const [s, l, h, gal] of FIARE) { const q = langa(s, l), y = Math.min(cota(q.x, q.z), q.p.y), m = new THREE.Mesh(teava, gal ? galben : fier); m.scale.set(1, h + 0.5, 1); m.position.set(q.x, y + h / 2 - 0.1, q.z); m.rotation.set(0.07 * zgomot(s, 1), 0, 0.08 * zgomot(s, 2)); m.castShadow = true; vede(g, m, 70); }
  for (const [de, la] of SCARI) {
    const tr: THREE.BufferGeometry[] = [], sine: THREE.BufferGeometry[] = [], y = (s: number) => { const q = punct(s); return cota(q.x, q.z); };
    for (let s = de; s < la; s += 0.42) { const p = punct(s), b = new THREE.BoxGeometry(0.78, 0.055, 0.1); b.applyMatrix4(new THREE.Matrix4().compose(P.set(p.x, y(s) + 0.06, p.z), Q.setFromEuler(E.set(0, Math.atan2(p.tx, p.tz), 0.04 * zgomot(s * 3, 1))), S.set(1, 1, 1))); tr.push(b); }
    for (const l of [-0.36, 0.36]) { const pt: THREE.Vector3[] = []; for (let s = de; s <= la; s += 1) { const q = langa(s, l); pt.push(new THREE.Vector3(q.x, y(s) + 0.05, q.z)); } sine.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pt), pt.length * 3, 0.018, 5)); }
    for (const [l, m] of [[tr, lemn], [sine, fier]] as const) { const o = new THREE.Mesh(mergeGeometries(l), m); o.castShadow = o.receiveShadow = true; vede(g, o, 70); }
  }
  BUSTENI.forEach(([s, l, unghi, L, r], i) => {
    const q = langa(s, l), a = Math.atan2(q.p.tx, q.p.tz) + (unghi * Math.PI) / 180, dx = Math.sin(a), dz = Math.cos(a), y = (k: number) => cota(q.x + dx * L * k, q.z + dz * L * k), y0 = y(-0.45), y1 = y(0.45), geo = new THREE.CylinderGeometry(r * 0.8, r, 1, 12, 6), p = geo.getAttribute("position"); for (let k = 0; k < p.count; k++) { const e = 1 + 0.1 * zgomot(p.getX(k) * 9 + i, p.getY(k) * 7 + p.getZ(k) * 9); p.setX(k, p.getX(k) * e); p.setZ(k, p.getZ(k) * e); } geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, [coaja, miez, miez]); m.scale.y = L; m.position.set(q.x, Math.max((y0 + y1) / 2, y(0)) + r * 0.7, q.z); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), P.set(dx * L * 0.9, y1 - y0, dz * L * 0.9).normalize()); m.castShadow = m.receiveShadow = true; vede(g, m, 110);
  });
  CIOTURI.forEach(([s, l, r, h]) => { const q = langa(s, l), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.35, h + 0.3, 14), [coaja, miez, miez]); m.position.set(q.x, cota(q.x, q.z) + h / 2 - 0.1, q.z); m.rotation.set(0.05, s, 0.06); m.castShadow = m.receiveShadow = true; vede(g, m, 80); });
  const rnd = seeded(61);
  for (const [de, la, cate] of RADACINI) {
    const bucati = new Map<number, THREE.BufferGeometry[]>();
    for (let i = 0; i < cate; i++) {
      const s = de + rnd() * (la - de), semn = rnd() < 0.7 ? 1 : -1, w = bucata(s).lat, o = (rnd() - 0.5) * 1.6, r = 0.018 + 0.034 * rnd(), pt: THREE.Vector3[] = [], fel = rnd();
      for (let k = 0; k <= 5; k++) { const t = k / 5, q = langa(s + o * t + 0.18 * zgomot(k * 1.7, i), semn * (w * 0.9 - t * w * (fel < 0.6 ? 1.5 : 0.8))), z = loc(q.x, q.z); pt.push(new THREE.Vector3(q.x, z.y + r * (0.7 * Math.sin(Math.PI * Math.min(1, t * 1.1)) - 0.35), q.z)); }
      const k = Math.floor(s / 40); (bucati.get(k) ?? bucati.set(k, []).get(k)!).push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pt), 14, r, 5));
    }
    for (const l of bucati.values()) { const m = new THREE.Mesh(mergeGeometries(l), lemn); m.castShadow = m.receiveShadow = true; vede(g, m, 45); }
  }
}

/** Colții de stâncă de lângă potecă, unde se coboară pe stâncă: ies pe jumătate din pământ, pe amândouă părțile. */
export function colti(g: THREE.Group) {
  const rnd = seeded(83), neteda = (b: THREE.BufferGeometry) => { b.deleteAttribute("normal"); b.deleteAttribute("uv"); const a = mergeVertices(b, 1e-3); a.computeVertexNormals(); return a; }, forme = [4, 13, 22].map((k) => (LUMINA.straturi < 0.5 ? neteda(rockGeometry(k, 9)) : rockGeometry(k, 5))), mate = [materialStanca(0.55), materialStanca(0.15, "neted")];
  for (const [de, la] of PERICULOASE) for (let s0 = de - 6; s0 < la + 6; s0 += 14) {
    const l: THREE.Matrix4[] = [], neted = FETE.some(([a, b, , , f, t]) => f === "neted" && t > 0.8 && s0 > a && s0 < b && b - a > 40);
    for (let s = s0; s < Math.min(la + 6, s0 + 14); s += 0.55) {
      const b = bucata(s); if (rnd() > b.stanca * 0.95) continue;
      const sus = rnd() < 0.8, r = sus ? 0.16 + 0.36 * rnd() ** 1.6 : 0.12 + 0.2 * rnd(), // spre vale rămân mici, ca să se vadă golul 
        lat = b.lat / 2 + (sus ? 0.12 + r * 0.55 + 0.5 * rnd() : 0.02 + r * 0.25), q = langa(s, sus ? lat : -lat), a = aproape(q.x, q.z); if (!a || a.d < b.lat / 2) continue;
      l.push(new THREE.Matrix4().compose(P.set(q.x, Math.min(...[0, 1, -1].map((k) => { const v = langa(s + k * r * 0.6, sus ? lat - Math.abs(k) * r * 0.6 : -lat + Math.abs(k) * r * 0.5); return cota(v.x, v.z); }), q.p.y + 0.9) + r * (sus ? 0.15 : -0.12), q.z), Q.setFromEuler(E.set((rnd() - 0.5) * 0.7, rnd() * 6.28, (rnd() - 0.5) * 0.7)), S.set(r * (1 + 0.7 * rnd()), r * (0.8 + 0.6 * rnd()), r * (1 + 0.5 * rnd()))));
    }
    if (!l.length) continue;
    const im = new THREE.InstancedMesh(forme[Math.floor(rnd() * 3)]!, mate[neted ? 1 : 0]!, l.length); l.forEach((m, i) => im.setMatrixAt(i, m)); im.castShadow = im.receiveShadow = true; vede(g, im, 75);
  }
}
