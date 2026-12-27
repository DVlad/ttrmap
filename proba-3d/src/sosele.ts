// Șosele care trec pe lângă potecă, nu pe ea (câmpul `sosele` din rețetă): o fâșie de asfalt lipită de teren, prin punctele date în metrii scenei, cu linia albă de la mijloc.
import * as THREE from "three";
import { apropiate } from "./decor";
import { reteta } from "./reteta";
import { aproape, clamp, cota, lerp } from "./teren";

export function sosele(g: THREE.Group, asfalt: THREE.Material, alb: THREE.Material) {
  for (const [lat, ...puncte] of reteta.sosele ?? []) {
    const v = new THREE.CatmullRomCurve3((puncte as [number, number][]).map(([x, z]) => new THREE.Vector3(x, 0, z)), false, "centripetal"), n = Math.max(4, Math.round(v.getLength() / 2)), P = v.getSpacedPoints(n), N = Math.ceil(lat / 0.8);
    /** peste un tunel de pe potecă terenul e tăiat: acolo șoseaua merge drept, de pe un mal pe celălalt */
    const tunel = (x: number, z: number) => { const q = aproape(x, z); return !!q && q.d < 11 && (reteta.pasaje ?? []).some(([a, b]) => q.s > a - 7 && q.s < b + 7); };
    const Y = P.map((p) => (tunel(p.x, p.z) ? NaN : cota(p.x, p.z)));
    for (let i = 0; i < Y.length; i++) if (Number.isNaN(Y[i])) { let a = i, b = i; while (a > 0 && Number.isNaN(Y[a])) a--; while (b < n && Number.isNaN(Y[b])) b++; const ya = Y[a]!, yb = Y[b]!; for (let k = a + 1; k < b; k++) Y[k] = lerp(ya, yb, (k - a) / (b - a)); i = b; }
    const lin = Y.map((_, i) => { let t = 0, c = 0; for (let k = -3; k <= 3; k++) { t += Y[clamp(i + k, 0, n)]!; c++; } return t / c; });
    for (let i0 = 0; i0 < n; i0 += 24) {
      const i1 = Math.min(n, i0 + 24), fasie = (l0: number, l1: number, M: number, sus: number, doar?: (i: number) => boolean) => {
        const p: number[] = [], uv: number[] = [], ix: number[] = [];
        for (let i = i0; i <= i1; i++) { const a = P[Math.max(0, i - 1)]!, b = P[Math.min(n, i + 1)]!, d = Math.hypot(b.x - a.x, b.z - a.z), tx = (b.x - a.x) / d, tz = (b.z - a.z) / d; for (let j = 0; j <= M; j++) { const l = lerp(l0, l1, j / M), x = P[i]!.x - tz * l, z = P[i]!.z + tx * l; p.push(x, Math.max(lin[i]!, Math.min(tunel(x, z) ? -1e9 : cota(x, z), lin[i]! + 0.5)) + sus, z); uv.push(l / 3, (i * 2) / 3); } }
        for (let i = 0; i < i1 - i0; i++) if (!doar || doar(i0 + i)) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j; ix.push(a, a + 1, a + M + 1, a + 1, a + M + 2, a + M + 1); }
        const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); q.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); q.setIndex(ix); q.computeVertexNormals();
        if (q.getAttribute("normal").getY(0) < 0) { q.setIndex(ix.map((_, i) => ix[i - (i % 3) + (2 - (i % 3))]!)); q.computeVertexNormals(); }
        q.computeBoundingSphere(); return q;
      };
      const a = new THREE.Mesh(fasie(-lat / 2, lat / 2, N, 0.07), asfalt), l = new THREE.Mesh(fasie(-0.07, 0.07, 1, 0.1, (i) => i % 4 < 2), alb); a.receiveShadow = l.receiveShadow = true; g.add(a, l); apropiate(g).push([a, 700], [l, 260]);
    }
  }
}
