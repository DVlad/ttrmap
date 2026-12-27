// Pasajul pe sub o șosea: două ziduri de piatră, tavanul de beton cu grinzi, umărul de pământ îngrădit de portaluri și balustrada de deasupra. Terenul e tăiat de potecă; placa acoperă tăietura.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { apropiate } from "./decor";
import { reteta } from "./reteta";
import { cota, lerp, stanga } from "./teren";

export function pasaje(g: THREE.Group, piatra: THREE.Material, beton: THREE.Material, fier: THREE.Material) {
  for (const [de, la, lat, h] of reteta.pasaje ?? []) {
    const P = (s: number, l: number, y: number) => { const q = stanga(s, l); return new THREE.Vector3(q.x, q.p.y + y, q.z); }, zid: THREE.BufferGeometry[] = [], tavan: THREE.BufferGeometry[] = [], bare: THREE.BufferGeometry[] = [], LARG = lat / 2 + 9, GROS = 1;
    /** cutie între două secțiuni, dată prin colțurile ei: [s, de la l0 la l1, de la y0 la y1] */
    const prisma = (o: THREE.BufferGeometry[], a: THREE.Vector3[], b: THREE.Vector3[]) => {
      const v = [...a, ...b], F = [[0, 1, 2, 3], [7, 6, 5, 4], [0, 4, 5, 1], [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0]], p: number[] = [], uv: number[] = [];
      for (const f of F) { const [A, B, C, D] = f.map((i) => v[i]!) as [THREE.Vector3, THREE.Vector3, THREE.Vector3, THREE.Vector3], u = A.distanceTo(B) / 3, w = B.distanceTo(C) / 3; for (const [q, x, y] of [[A, 0, 0], [B, u, 0], [C, u, w], [A, 0, 0], [C, u, w], [D, 0, w]] as [THREE.Vector3, number, number][]) { p.push(q.x, q.y, q.z); uv.push(x, y); } }
      const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); q.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); q.computeVertexNormals(); o.push(q);
    };
    const sect = (s: number, l0: number, l1: number, y0: number, y1: number) => [P(s, l0, y0), P(s, l1, y0), P(s, l1, y1), P(s, l0, y1)];
    for (let s = de; s < la - 0.01; s += 2) { const t = Math.min(la, s + 2); for (const e of [-1, 1]) prisma(zid, sect(s, (e * lat) / 2, e * (lat / 2 + 0.6), -1, h), sect(t, (e * lat) / 2, e * (lat / 2 + 0.6), -1, h)); prisma(tavan, sect(s, -LARG, LARG, h, h + GROS), sect(t, -LARG, LARG, h, h + GROS)); prisma(tavan, sect(s + 0.8, -lat / 2, lat / 2, h - 0.35, h), sect(Math.min(la, s + 1.15), -lat / 2, lat / 2, h - 0.35, h)); }
    for (const [s, e] of [[de, -1], [la, 1]] as const) for (const o of [-1, 1]) {
      prisma(zid, sect(s, (o * lat) / 2, o * LARG, -1, h + 0.1), sect(s + 0.5 * e, (o * lat) / 2, o * LARG, -1, h + 0.1)); // portalul
      for (let k = 0; k < 4; k++) { const f = (i: number) => { const l = lat / 2 + 0.5 * i, u = s + e * (0.4 + 1.7 * i), q = stanga(u, o * (l + 1.4)), sus = Math.max(0.5, Math.min(lerp(h, 1, i / 4), cota(q.x, q.z) - q.p.y + 0.35)); return sect(u, o * l, o * (l + 0.6), -1, sus); }; prisma(zid, f(k), f(k + 1)); } // aripile, tot mai joase
    }
    for (const s of [de + 0.15, la - 0.15]) for (let l = -LARG; l < LARG - 0.1; l += LARG / 9) { const a = P(s, l, h + GROS), b = P(s, l + LARG / 9, h + GROS), bara = (p: THREE.Vector3, q: THREE.Vector3, w: number) => { const d = q.clone().sub(p), k = new THREE.BoxGeometry(w, w, d.length()); k.applyMatrix4(new THREE.Matrix4().lookAt(q, p, new THREE.Vector3(0, 1, 0.01)).setPosition(p.clone().add(q).multiplyScalar(0.5))); bare.push(k); }, sus = (p: THREE.Vector3, y: number) => p.clone().setY(p.y + y); bara(a, sus(a, 1), 0.07); for (const y of [0.35, 0.68, 1]) bara(sus(a, y), sus(b, y), 0.05); }
    for (const [l, m] of [[zid, piatra], [tavan, beton], [bare, fier]] as const) { const m2 = m.clone(); m2.side = THREE.DoubleSide; const q = new THREE.Mesh(mergeGeometries(l), m2); q.castShadow = q.receiveShadow = true; q.geometry.computeBoundingSphere(); g.add(q); apropiate(g).push([q, 300]); }
  }
}
