// Telescaunele de pe pârtii și calea ferată cu cremalieră, date prin puncte în metrii scenei.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { bara, mat, V } from "./constructii";
import { apropiate } from "./decor";
import { reteta } from "./reteta";
import { cota, punct } from "./teren";

const pune = (g: THREE.Group, l: THREE.BufferGeometry[], m: THREE.Material, d: number) => { if (!l.length) return; const o = new THREE.Mesh(mergeGeometries(l), m); o.castShadow = o.receiveShadow = true; o.geometry.computeBoundingSphere(); g.add(o); apropiate(g).push([o, d]); };

/** Stâlpi rotunzi de oțel cu o traversă, două cabluri lăsate între ei și scaune de câte patru locuri. */
function telescaune(g: THREE.Group) {
  for (const { stalpi, h } of reteta.telescaune ?? []) {
    const otel: THREE.BufferGeometry[] = [], negru: THREE.BufferGeometry[] = [], fir: number[] = [], varf = stalpi.map(([x, z]) => V(x, cota(x, z) + h, z));
    for (let i = 0; i < varf.length; i++) {
      const p = varf[i]!, a = varf[Math.max(0, i - 1)]!, b = varf[Math.min(varf.length - 1, i + 1)]!, n = Math.hypot(b.x - a.x, b.z - a.z), lat = V(-(b.z - a.z) / n, 0, (b.x - a.x) / n);
      const t = new THREE.CylinderGeometry(0.24, 0.42, h + 1, 12); t.translate(p.x, p.y - (h + 1) / 2, p.z); otel.push(t.toNonIndexed());
      const cap = [-2.6, 2.6].map((k) => p.clone().addScaledVector(lat, k)); const br: THREE.BufferGeometry[] = []; bara(br, cap[0]!, cap[1]!, 0.32);
      for (const c of cap) { const u = V(b.x - a.x, 0, b.z - a.z).normalize(); bara(br, c.clone().addScaledVector(u, -1.6).setY(c.y + 0.3), c.clone().addScaledVector(u, 1.6).setY(c.y + 0.3), 0.18); }
      bara(br, p.clone().addScaledVector(lat, -0.45).setY(p.y - h), p.clone().addScaledVector(lat, -0.45), 0.07); otel.push(...br.map((q) => q.toNonIndexed()));
      if (i + 1 === varf.length) continue;
      const q = varf[i + 1]!, d = p.distanceTo(q), sag = d * 0.035, loc = (k: number, f: number) => p.clone().lerp(q, f).addScaledVector(lat, k).add(V(0, 0.4 - 4 * sag * f * (1 - f), 0));
      for (const k of [-2.6, 2.6]) {
        for (let j = 0; j < 16; j++) for (const f of [j / 16, (j + 1) / 16]) { const v = loc(k, f); fir.push(v.x, v.y, v.z); }
        const cate = Math.max(1, Math.round(d / 21)); for (let j = 0; j < cate; j++) { // scaunul: tija, șezutul, spătarul și bara de sus
          const v = loc(k, (j + (k > 0 ? 0.3 : 0.7)) / cate), u = V(q.x - p.x, 0, q.z - p.z).normalize(), l: THREE.BufferGeometry[] = [], jos = v.y - 2.9, w = (e: number, y: number, s = 0) => v.clone().addScaledVector(lat, e).addScaledVector(u, s).setY(y);
          bara(l, v, w(0, jos + 1.5), 0.06); bara(l, w(-1.05, jos + 1.5), w(1.05, jos + 1.5), 0.06); for (const e of [-1.05, 1.05]) bara(l, w(e, jos + 1.5), w(e, jos), 0.05);
          for (const [s, y] of [[0, 0], [0.16, 0], [0.32, 0.02], [-0.1, 0.2], [-0.14, 0.4], [-0.18, 0.58]] as const) bara(l, w(-1.05, jos + y, s), w(1.05, jos + y, s), 0.13); negru.push(...l);
        }
      }
    }
    pune(g, otel, mat(0x9aa0a4, 0.55), 1400); pune(g, negru, mat(0x3a3f44, 0.7), 420);
    const c = new THREE.BufferGeometry(); c.setAttribute("position", new THREE.Float32BufferAttribute(fir, 3)); g.add(new THREE.LineSegments(c, new THREE.LineBasicMaterial({ color: 0x3b3f46 })));
  }
}

/** Calea ferată îngustă: traverse, două șine și cremaliera din mijloc. */
function sine(g: THREE.Group) {
  if (!reteta.sine) return;
  const treceri = (reteta.pasaje ?? []).map(([a, b]) => punct((a + b) / 2)), pasaj = (p: { x: number; z: number }) => treceri.some((q) => Math.hypot(q.x - p.x, q.z - p.z) < 8); // peste un pasaj linia merge drept, nu coboară în tăietura potecii
  const c = new THREE.CatmullRomCurve3(reteta.sine.map(([x, z]) => V(x, 0, z))), L = c.getLength(), n = Math.round(L / 0.8), lemn: THREE.BufferGeometry[] = [], fier: THREE.BufferGeometry[] = [], loc = (i: number, l: number, y: number) => { const p = c.getPointAt(i / n), t = c.getTangentAt(i / n); let h = 0; if (pasaj(p)) h = (cota(p.x + t.x * 9, p.z + t.z * 9) + cota(p.x - t.x * 9, p.z - t.z * 9)) / 2; else for (let k = -3; k <= 3; k++) h += cota(p.x + t.x * k, p.z + t.z * k) / 7; return V(p.x + t.z * l, h + y, p.z - t.x * l); }; // terasamentul e neted: media pe 6 m
  for (let i = 0; i < n; i++) { bara(lemn, loc(i, -0.9, 0.06), loc(i, 0.9, 0.06), 0.18); for (const [l, w] of [[-0.5, 0.09], [0.5, 0.09], [0, 0.07]] as const) bara(fier, loc(i, l, 0.2), loc(i + 1, l, 0.2), w); }
  pune(g, lemn, mat(0x5a4c3e), 260); pune(g, fier, mat(0x6b5a4e, 0.5), 260);
}
export const pePartie = (g: THREE.Group) => { telescaune(g); sine(g); };
