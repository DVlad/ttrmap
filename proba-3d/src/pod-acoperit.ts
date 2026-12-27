// Podul acoperit de lemn: rame din grinzi groase, contrafișe și un acoperiș de șindrilă în două ape, peste o punte din `punti`.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { apropiate } from "./decor";
import { PUNTI, reteta } from "./reteta";
import { cotaPuntii, stanga } from "./teren";

export function poduriAcoperite(g: THREE.Group) {
  for (const [de, la, lat, h] of reteta.podAcoperit ?? []) {
    const pod = PUNTI.find((q) => q[0] <= (de + la) / 2 && q[1] >= (de + la) / 2); if (!pod) continue;
    const lemn: THREE.BufferGeometry[] = [], sindrila: THREE.BufferGeometry[] = [], A = stanga(de, 0), B = stanga(la, 0), e = lat / 2 + 0.15, L = Math.hypot(B.x - A.x, B.z - A.z), dx = (B.x - A.x) / L, dz = (B.z - A.z) / L;
    /** u = 0–1 de la un capăt la altul, în linie dreaptă; l = lateral; y = peste scândurile punții */
    const loc = (u: number, l: number, y: number) => new THREE.Vector3(A.x + dx * L * u + dz * l, cotaPuntii(pod, pod[0] + (pod[1] - pod[0]) * Math.min(1, Math.max(0, u))) + y, A.z + dz * L * u - dx * l);
    const grinda = (a: THREE.Vector3, b: THREE.Vector3, w: number, o = lemn, gros = w) => { const d = b.clone().sub(a), q = new THREE.BoxGeometry(w, gros, d.length()); q.applyMatrix4(new THREE.Matrix4().lookAt(b, a, new THREE.Vector3(0.001, 1, 0)).setPosition(a.clone().add(b).multiplyScalar(0.5))); o.push(q); };
    const n = Math.max(2, Math.round(L / 3.2)), coama = h + e * 0.62;
    for (let i = 0; i <= n; i++) {
      const u = i / n; grinda(loc(u, -e - 0.3, h), loc(u, e + 0.3, h), 0.2);
      for (const s of [-1, 1]) {
        grinda(loc(u, s * e, -0.3), loc(u, s * e, h), 0.22); grinda(loc(u, s * e, h - 0.75), loc(u, s * (e - 0.8), h), 0.14); grinda(loc(u, s * (e + 0.5), h - 0.18), loc(u, 0, coama), 0.16);
        if (i < n) { const v = (i + 1) / n; grinda(loc(u, s * e, h), loc(v, s * e, h), 0.2); grinda(loc(u, s * e, 0.5), loc((u + v) / 2, s * e, h), 0.13); grinda(loc(v, s * e, 0.5), loc((u + v) / 2, s * e, h), 0.13); }
      }
    }
    for (const s of [-1, 1]) { const m = (k: number, u: number) => loc(u, s * (e + 0.7) * (1 - k), h - 0.24 + (coama + 0.12 - h + 0.24) * k), P = [m(0, -0.05), m(0, 1.05), m(1, 1.05), m(1, -0.05)], q = new THREE.BufferGeometry().setFromPoints([P[0]!, P[1]!, P[2]!, P[0]!, P[2]!, P[3]!]); q.computeVertexNormals(); sindrila.push(q); }
    for (const [l, mat] of [[lemn, new THREE.MeshStandardMaterial({ color: 0x7a5236, roughness: 0.9 })], [sindrila, new THREE.MeshStandardMaterial({ color: 0x55483d, roughness: 0.95, side: THREE.DoubleSide })]] as const) { const o = new THREE.Mesh(mergeGeometries(l), mat); o.castShadow = o.receiveShadow = true; o.geometry.computeBoundingSphere(); g.add(o); apropiate(g).push([o, 500]); }
  }
}
