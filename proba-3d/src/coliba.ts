// Colibe de munte din piatră fără mortar, cu iarbă pe acoperiș, băgate pe jumătate în pantă (câmpul opțional `colibe`).
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { apropiate } from "./decor";
import { reteta } from "./reteta";
import { cota, langa, zgomot } from "./teren";

export function colibe(g: THREE.Group, piatra: THREE.Material) {
  for (const [s, l, L, W, h, rot] of reteta.colibe ?? []) {
    const q = langa(s, l), M = new THREE.Matrix4().makeRotationY(Math.atan2(-q.p.tz, q.p.tx) + (rot * Math.PI) / 180).setPosition(q.x, 0, q.z), la = (x: number, z: number) => { const p = new THREE.Vector3(x, 0, z).applyMatrix4(M); return cota(p.x, p.z); };
    M.setPosition(q.x, la(0, W / 2), q.z); // podeaua e la nivelul ușii; fața e spre +z
    const zid: THREE.BufferGeometry[] = [], goluri: THREE.BufferGeometry[] = [], grinzi: THREE.BufferGeometry[] = [], cutie = (o: THREE.BufferGeometry[], w: number, H: number, d: number, x: number, y: number, z: number) => { const c = new THREE.BoxGeometry(w, H, d), u = c.getAttribute("uv"), p = c.getAttribute("position"), n = c.getAttribute("normal"); for (let i = 0; i < u.count; i++) u.setXY(i, (Math.abs(n.getX(i)) > 0.5 ? p.getZ(i) : p.getX(i)) / 1.8, p.getY(i) / 1.5); o.push(c.translate(x, y, z).applyMatrix4(M)); };
    cutie(zid, L, h + 1.6, 0.5, 0, (h - 1.6) / 2, W / 2 - 0.25); cutie(zid, L, h + 1.6, 0.5, 0, (h - 1.6) / 2, 0.25 - W / 2); for (const x of [-1, 1]) cutie(zid, 0.5, h + 1.6, W - 0.02, x * (L / 2 - 0.25), (h - 1.6) / 2, 0);
    cutie(goluri, 0.85, 1.65, 0.1, L * 0.06, 0.82, W / 2 - 0.02); cutie(goluri, 0.6, 0.55, 0.1, -L * 0.3, 1.1, W / 2 - 0.02); cutie(grinzi, 1.3, 0.16, 0.2, L * 0.06, 1.74, W / 2); cutie(grinzi, 0.95, 0.12, 0.2, -L * 0.3, 1.43, W / 2);
    // acoperișul: o movilă de iarbă, cu marginea neregulată, sprijinită pe grinzi
    const N = 18, R = 8, f = new THREE.PlaneGeometry(L + 0.7, W + 0.7, N, R).rotateX(-Math.PI / 2), p = f.getAttribute("position"), c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), u = Math.abs(x) / (L / 2 + 0.35), v = Math.abs(z) / (W / 2 + 0.35), m = Math.max(u, v) > 0.999, b = m ? -0.12 : 0.22 + 0.95 * Math.sqrt(Math.max(0, 1 - u ** 3)) * (1 - v ** 2.2) + 0.14 * zgomot(x * 1.9 + s, z * 1.9), t = 0.8 + 0.5 * zgomot(x * 2.3, z * 2.3 + s); p.setY(i, h + b); c.set(m ? [0.1, 0.085, 0.05] : [0.125 * t, 0.17 * t, 0.045 * t], i * 3); }
    f.setAttribute("color", new THREE.BufferAttribute(c, 3)); f.computeVertexNormals(); f.applyMatrix4(M);
    for (const [v, m] of [[zid, piatra], [goluri, new THREE.MeshStandardMaterial({ color: 0x17120d, roughness: 1 })], [grinzi, new THREE.MeshStandardMaterial({ color: 0x5b4a38, roughness: 1 })], [[f], new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide })]] as [THREE.BufferGeometry[], THREE.Material][]) { const o = new THREE.Mesh(mergeGeometries(v), m); o.castShadow = o.receiveShadow = true; o.geometry.computeBoundingSphere(); g.add(o); apropiate(g).push([o, 700]); }
  }
}
