// Refugiul Funduri: cupola mică, roșie și decolorată, din panouri cu cinci și șase laturi, cu gura rotunjită de tablă și ușa dată de perete.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { seeded } from "@/three/seeded";

const R = 1.78, MIJLOC = 0.82; // raza și cât de sus îi e mijlocul: se vede ceva mai mult de jumătate din minge
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const desen = (w: number, h: number, f: (x: CanvasRenderingContext2D) => void) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; };

/** Panourile mingii: din icosaedru, fiecare colț tăiat e un panou cu cinci laturi, iar din fiecare față rămâne unul cu șase. */
function panouri(): { p: THREE.Vector3[]; c: THREE.Vector3 }[] {
  const b = Math.atan(0.5), inel = (la: number, de: number) => [0, 1, 2, 3, 4].map((i) => { const a = de + (i * Math.PI * 2) / 5; return V(Math.cos(la) * Math.cos(a), Math.sin(la), Math.cos(la) * Math.sin(a)); });
  const v = [V(0, 1, 0), ...inel(b, 0), ...inel(-b, Math.PI / 5), V(0, -1, 0)], vecin = (i: number, j: number) => i !== j && v[i]!.distanceTo(v[j]!) < 1.2, l: THREE.Vector3[][] = [];
  const pe = (i: number, j: number) => v[i]!.clone().lerp(v[j]!, 1 / 3).setLength(1);
  for (let i = 0; i < 12; i++) l.push(v.flatMap((_, j) => (vecin(i, j) ? [pe(i, j)] : [])));
  for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) if (vecin(i, j) && vecin(j, k) && vecin(i, k)) l.push([pe(i, j), pe(j, i), pe(j, k), pe(k, j), pe(k, i), pe(i, k)]);
  return l.map((p) => { const c = p.reduce((s, q) => s.add(q), V(0, 0, 0)).normalize(), u = p[0]!.clone().sub(c).projectOnPlane(c).normalize(), w = c.clone().cross(u); return { c, p: [...p].sort((a, d) => Math.atan2(a.dot(w), a.dot(u)) - Math.atan2(d.dot(w), d.dot(u))) }; });
}

export function cupolaRosie(c: THREE.Group) {
  const rnd = seeded(29), pune = (o: THREE.Mesh, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; c.add(o); return o; }, simplu = (k: number, r = 0.8) => new THREE.MeshStandardMaterial({ color: k, roughness: r, side: THREE.DoubleSide });
  // vopseaua: roșu ars de soare, cu dâre albicioase și locuri roase
  const rosu = desen(512, 512, (x) => { x.fillStyle = "#b8443a"; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 260; i++) { const r = 14 + rnd() * 60, a = rnd() * 512, b = rnd() * 512, g = x.createRadialGradient(a, b, 0, a, b, r), k = rnd() < 0.55 ? "214,116,100" : "148,40,34"; g.addColorStop(0, `rgba(${k},.35)`); g.addColorStop(1, `rgba(${k},0)`); x.fillStyle = g; x.fillRect(a - r, b - r, 2 * r, 2 * r); } for (let i = 0; i < 340; i++) { x.strokeStyle = `rgba(${rnd() < 0.7 ? "232,196,184" : "96,30,26"},${0.15 + 0.4 * rnd()})`; x.lineWidth = 0.6 + 1.6 * rnd(); x.beginPath(); const a = rnd() * 512, b = rnd() * 512; x.moveTo(a, b); x.lineTo(a + 60 * (rnd() - 0.5), b + 46 * (rnd() - 0.5)); x.stroke(); } });
  const alb = desen(256, 256, (x) => { // panoul alb, cu steaua roșie de vopsea și semnul albastru
    x.fillStyle = "#d9d3c8"; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 120; i++) { x.fillStyle = `rgba(${rnd() < 0.5 ? "150,132,112" : "240,238,232"},.22)`; x.fillRect(rnd() * 256, rnd() * 256, 4 + rnd() * 26, 3 + rnd() * 30); }
    x.strokeStyle = "#b23a32"; x.lineWidth = 7; for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; x.beginPath(); x.moveTo(128 + 40 * Math.cos(a), 128 + 40 * Math.sin(a)); x.lineTo(128 + 122 * Math.cos(a), 128 + 122 * Math.sin(a)); x.stroke(); } x.fillStyle = "#23548f"; x.beginPath(); x.moveTo(128, 74); x.lineTo(178, 166); x.lineTo(78, 166); x.fill(); x.fillStyle = "#1b1b1b"; x.beginPath(); x.arc(128, 136, 15, 0, 7); x.fill();
  });
  const fete: THREE.BufferGeometry[] = [], rost: THREE.BufferGeometry[] = [], geam: THREE.BufferGeometry[] = [], albe: THREE.BufferGeometry[] = [];
  const L = panouri(), lung = (q: THREE.Vector3) => Math.atan2(q.z, q.x);
  const langaUsa = [...L].filter((q) => q.p.length === 6 && Math.abs(q.c.y) < 0.35).sort((a, b) => Math.abs(lung(a.c) - 1.75) - Math.abs(lung(b.c) - 1.75))[0]!; // panoul alb se vede din potecă, venind de pe creastă
  for (const q of L) {
    const cinci = q.p.length === 5, eGeam = cinci && q.c.y > 0.3 && q.c.y < 0.6, eAlb = q === langaUsa, ton = 0.82 + 0.34 * rnd(), du = rnd(), dv = rnd(), u = q.p[0]!.clone().sub(q.c).projectOnPlane(q.c).normalize(), w = q.c.clone().cross(u);
    for (const [lista, mic, raza] of [[eGeam ? geam : eAlb ? albe : fete, 0.955, R], [rost, 1, R * 0.982]] as const) {
      const poz: number[] = [], uv: number[] = [], cul: number[] = [], n = q.p.length, m = q.c.clone().multiplyScalar(raza * 0.985);
      for (let i = 0; i < n; i++) for (const [k, t] of [[m, ton], [q.p[i]!, ton], [q.p[(i + 1) % n]!, ton]] as const) {
        const o = k === m ? m : k.clone().lerp(q.c, 1 - mic).setLength(raza), f = t * (0.93 + 0.14 * ((i * 0.37 + du) % 1)); poz.push(o.x, o.y + MIJLOC, o.z); cul.push(f, f, f); const e = eAlb && lista === albe ? 1.42 : 1.6; uv.push((eAlb ? 0.5 : du) + o.dot(u) / e, (eAlb ? 0.5 : dv) + o.dot(w) / e);
      }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(poz, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(cul, 3)); g.computeVertexNormals();
      { const nr = g.getAttribute("normal"); if (nr.getX(0) * q.c.x + nr.getY(0) * q.c.y + nr.getZ(0) * q.c.z < 0) for (let i = 0; i < nr.count; i++) nr.setXYZ(i, -nr.getX(i), -nr.getY(i), -nr.getZ(i)); } lista.push(g);
    }
  }
  const mat = (map: THREE.Texture | null, k = 0xffffff, r = 0.55) => new THREE.MeshStandardMaterial({ map, color: k, vertexColors: true, roughness: r, side: THREE.DoubleSide });
  pune(new THREE.Mesh(mergeGeometries(fete), mat(rosu))); pune(new THREE.Mesh(mergeGeometries(rost), mat(null, 0xa9826c, 0.9))); pune(new THREE.Mesh(mergeGeometries(geam), mat(null, 0x878c89, 0.4))); pune(new THREE.Mesh(mergeGeometries(albe), mat(alb, 0xffffff, 0.8)));
  pune(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.22, 12), simplu(0xd8d4c8)), 0, MIJLOC + R + 0.04, 0);
  // gura: un tunel scurt, cu colțurile rotunjite, și ușa deschisă
  const rama = (w: number, h: number) => { const s = new THREE.Shape(), r = w / 2; s.moveTo(-r, r); s.lineTo(-r, h - r); s.absarc(0, h - r, r, Math.PI, 0, true); s.lineTo(r, r); s.absarc(0, r, r, 0, -Math.PI, true); return s; };
  const gura = rama(0.98, 1.56), gol = rama(0.82, 1.4); gura.holes.push(new THREE.Path(gol.getPoints(14).map((q) => new THREE.Vector2(q.x, q.y + 0.08)).reverse()));
  const vopsit = new THREE.MeshStandardMaterial({ map: rosu, roughness: 0.5, side: THREE.DoubleSide }), g = new THREE.ExtrudeGeometry(gura, { depth: 1.02, bevelEnabled: false, curveSegments: 14 }); g.rotateY(Math.PI / 2);
  pune(new THREE.Mesh(g, vopsit), 0.98, 0.18, 0); { const f = new THREE.ShapeGeometry(gol, 14); f.rotateY(Math.PI / 2); pune(new THREE.Mesh(f, simplu(0x2a0f0d, 1)), 1.12, 0.26, 0); }
  { const u = new THREE.ExtrudeGeometry(rama(0.98, 1.56), { depth: 0.05, bevelEnabled: false, curveSegments: 14 }); u.translate(0.49, 0, 0); const usa = pune(new THREE.Mesh(u, vopsit), 2.02, 0.18, -0.47); usa.rotation.y = 0.32;
    const text = desen(256, 96, (x) => { x.clearRect(0, 0, 256, 96); x.fillStyle = "#e9e3d8"; x.textAlign = "center"; x.font = "700 34px Sora, sans-serif"; x.fillText("SALVAMONT", 128, 40); x.font = "600 24px Sora, sans-serif"; x.fillText("112", 128, 76); });
    for (const [z, ry] of [[0.056, 0], [-0.006, Math.PI]] as const) { const t = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.23), new THREE.MeshStandardMaterial({ map: text, transparent: true, roughness: 0.8 })); t.position.set(0.49, 1.05, z); t.rotation.y = ry; usa.add(t); } }
  // talpa pe care stă
  pune(new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.62, 0.9, 20), simplu(0x6b5f52, 1)), 0, -0.4, 0);
}
