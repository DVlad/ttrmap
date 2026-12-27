// Trepte late de piatră, de oraș: lespezi de-a curmezișul drumului, din marginea lui până în cealaltă, câte una la 16 cm urcați (câmpul `trepte` din rețetă).
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { apropiate } from "./decor";
import { reteta } from "./reteta";
import { stanga } from "./teren";

export function trepte(g: THREE.Group, piatra: THREE.Material) {
  for (const [de, la, lat] of reteta.trepte ?? []) {
    const y = (s: number) => stanga(s, 0).p.y, n = Math.max(2, Math.round(Math.abs(y(la) - y(de)) / 0.16)), l: THREE.BufferGeometry[] = [];
    for (let i = 0; i < n; i++) {
      const a = de + ((la - de) * i) / n, b = de + ((la - de) * (i + 1)) / n, sus = Math.max(y(a), y(b)) + 0.1, m = (a + b) / 2, p = stanga(m, -lat / 2), q = stanga(m, lat / 2), d = new THREE.Vector3(q.x - p.x, 0, q.z - p.z);
      for (const [h, gros, iese] of [[0.45, sus - 0.06, 0], [0.06, sus, 0.05]] as const) { const k = new THREE.BoxGeometry(lat, h, b - a + iese); k.applyMatrix4(new THREE.Matrix4().makeRotationY(Math.atan2(-d.z, d.x)).setPosition((p.x + q.x) / 2, gros - h / 2, (p.z + q.z) / 2)); l.push(k); }
    }
    const o = new THREE.Mesh(mergeGeometries(l), piatra); o.castShadow = o.receiveShadow = true; o.geometry.computeBoundingSphere(); g.add(o); apropiate(g).push([o, 160]);
  }
}
