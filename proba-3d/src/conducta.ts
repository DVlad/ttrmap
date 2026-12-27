// Conducta mare de fier a unei hidrocentrale, pe lângă drum sau pe deasupra lui, pe picioare de beton (UTMB, la Bionnay).
import * as THREE from "three";
import { seeded } from "@/three/seeded";
import { apropiate } from "./decor";
import { reteta } from "./reteta";
import { cota, langa, punct } from "./teren";

export function conducte(g: THREE.Group) {
  for (const { puncte, raza, picioare } of reteta.conducte ?? []) {
    const rnd = seeded(23), c = document.createElement("canvas"); c.width = 512; c.height = 256; const x = c.getContext("2d")!;
    x.fillStyle = "#6e675a"; x.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 900; i++) { const v = rnd(); x.fillStyle = v < 0.5 ? `rgba(58,48,38,${0.05 + 0.12 * rnd()})` : v < 0.8 ? "rgba(150,142,122,.09)" : "rgba(120,72,40,.1)"; x.fillRect(rnd() * 512, rnd() * 256, 3 + 22 * rnd(), 2 + 10 * rnd()); }
    x.fillStyle = "rgba(24,20,16,.55)"; x.fillRect(0, 0, 5, 256); x.fillStyle = "rgba(170,160,140,.35)"; x.fillRect(5, 0, 3, 256); // îmbinarea dintre tuburi
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
    const p = puncte.map(([s, l, h]) => { const q = langa(s, l); return new THREE.Vector3(q.x, punct(s).y + h, q.z); }), linie = new THREE.CatmullRomCurve3(p, false, "centripetal"), lung = linie.getLength(), geo = new THREE.TubeGeometry(linie, Math.ceil(lung / 1.5), raza, 20);
    const uv = geo.getAttribute("uv"), n = geo.getAttribute("normal"), col = new Float32Array(n.count * 3); for (let i = 0; i < n.count; i++) { uv.setX(i, (uv.getX(i) * lung) / 6); const m = Math.min(1, Math.max(0, (n.getY(i) - 0.45 + 0.35 * Math.sin(uv.getX(i) * 9)) * 1.6)); col.set([1 - 0.25 * m, 1 + 0.02 * m, 1 - 0.6 * m], i * 3); } // mușchi pe spinare
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3)); geo.computeBoundingSphere();
    const o = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, vertexColors: true, roughness: 0.9 })); o.castShadow = o.receiveShadow = true; g.add(o); apropiate(g).push([o, 400]);
    const beton = new THREE.MeshStandardMaterial({ color: 0x87837a, roughness: 0.95 });
    for (const [s, l] of picioare) { // picioarele stau în pământ și urcă până sub burta conductei
      const q = langa(s, l), jos = cota(q.x, q.z); let sus = jos, d = 1e9, tan = new THREE.Vector3(1, 0, 0); for (let k = 0; k <= 200; k++) { const v = linie.getPoint(k / 200), e = Math.hypot(v.x - q.x, v.z - q.z); if (e < d) { d = e; sus = v.y - raza * 0.8; tan = linie.getTangent(k / 200); } }
      const h = sus - jos + 0.6; if (h < 0.7) continue; const b = new THREE.Mesh(new THREE.BoxGeometry(raza * 1.9, h, 1), beton); b.position.set(q.x, jos - 0.6 + h / 2, q.z); b.rotation.y = Math.atan2(tan.x, tan.z); b.castShadow = b.receiveShadow = true; g.add(b); apropiate(g).push([b, 160]);
    }
  }
}
