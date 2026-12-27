// Lacul amenajat de lângă drum și oratoriile de pe drumul bisericii (câmpurile opționale `lacuri` și `oratorii`).
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { apropiate } from "./decor";
import { reteta } from "./reteta";
import { cota, langa } from "./teren";

export function agrement(g: THREE.Group) {
  const pune = (o: THREE.Mesh, d: number) => { o.castShadow = o.receiveShadow = true; o.geometry.computeBoundingSphere(); g.add(o); apropiate(g).push([o, d]); };
  for (const [x, z, rx, rz, apa] of reteta.lacuri ?? []) {
    const f = new THREE.CircleGeometry(1, 64).rotateX(-Math.PI / 2).scale(rx, 1, rz), y = Math.min(...Array.from({ length: 12 }, (_, i) => cota(x + rx * 0.7 * Math.cos(i * 0.524), z + rz * 0.7 * Math.sin(i * 0.524))));
    f.translate(x, apa ?? y + 0.3, z); pune(new THREE.Mesh(f, new THREE.MeshStandardMaterial({ color: 0x2f5a4c, roughness: 0.12, metalness: 0.35 })), 900);
  }
  const zid: THREE.BufferGeometry[] = [], sus: THREE.BufferGeometry[] = [], usa: THREE.BufferGeometry[] = [];
  for (const [s, l] of reteta.oratorii ?? []) {
    const q = langa(s, l), y = cota(q.x, q.z), M = new THREE.Matrix4().makeRotationY(Math.atan2(q.p.x - q.x, q.p.z - q.z)).setPosition(q.x, y, q.z), p = (v: THREE.BufferGeometry[], b: THREE.BufferGeometry, h: number, z = 0) => v.push(b.translate(0, h, z).applyMatrix4(M));
    p(zid, new THREE.BoxGeometry(1.8, 2.7, 1.8), 1.05); p(sus, new THREE.ConeGeometry(1.6, 1.3, 4).rotateY(Math.PI / 4), 3.05); p(usa, new THREE.BoxGeometry(0.95, 1.75, 0.08), 1, 0.9);
  }
  for (const [v, c] of [[zid, 0xd8c79c], [sus, 0x6a6660], [usa, 0x4a3324]] as const) if (v.length) pune(new THREE.Mesh(mergeGeometries(v), new THREE.MeshStandardMaterial({ color: c, roughness: 0.95 })), 700);
}
