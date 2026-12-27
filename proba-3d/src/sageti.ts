// Stâlpii cu săgeți de scândură scrijelită sau de tablă albă, panourile cu harta zonei și ce e pe lângă un refugiu: vatra și masa din trunchiuri.
import * as THREE from "three";
import { rockGeometry } from "@/ttr/rockLook";
import { seeded } from "@/three/seeded";
import { apropiate, semnul } from "./decor";
import { scoarta } from "./elemente";
import { reteta, STALPI, type Semn } from "./reteta";
import { cota, langa, zgomot } from "./teren";

const mat = (k: number, r = 0.85) => new THREE.MeshStandardMaterial({ color: k, roughness: r });
const desen = (w: number, h: number, f: (x: CanvasRenderingContext2D) => void) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const vede = (g: THREE.Group, o: THREE.Object3D, raza: number) => { g.add(o); o.updateMatrixWorld(true); o.traverse((m) => { if (m instanceof THREE.Mesh) { m.castShadow = m.receiveShadow = true; m.geometry.computeBoundingSphere(); apropiate(g).push([m, raza]); } }); };
const LAT = 1.16, INALT = 0.29;

/** Săgeata: vârf spre +x; cea de scândură are coada crestată, cea de tablă are două vârfuri. */
function sageata(a: string, b: string, semne: Semn[], lemn: boolean, k: number): THREE.Group {
  const o = new THREE.Group(), w = LAT / 2, h = INALT / 2, v = 0.15, p: [number, number][] = lemn ? [[-w, -h], [w - v, -h], [w, 0], [w - v, h], [-w, h], [-w + 0.11, 0]] : [[-w + v, -h], [w - v, -h], [w, 0], [w - v, h], [-w + v, h], [-w, 0]];
  const s = new THREE.Shape(p.map(([x, y]) => new THREE.Vector2(x, y))), corp = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false }); corp.translate(0, 0, -0.015); o.add(new THREE.Mesh(corp, mat(lemn ? 0x3c3129 : 0xc9c6bb)));
  for (const fata of [1, -1]) {
    const W = 928, H = 232, t = desen(W, H, (x) => {
      const rnd = seeded(7 + k * 5);
      if (lemn) { x.fillStyle = "#55483b"; x.fillRect(0, 0, W, H); for (let i = 0; i < 130; i++) { const y = rnd() * H, c = rnd(); x.strokeStyle = c < 0.55 ? "rgba(38,30,24,.5)" : "rgba(128,114,96,.32)"; x.lineWidth = 0.8 + 2.4 * rnd(); x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(W * 0.3, y + 9 * (rnd() - 0.5), W * 0.7, y + 9 * (rnd() - 0.5), W, y + 8 * (rnd() - 0.5)); x.stroke(); } }
      else { x.fillStyle = "#e4e1d6"; x.fillRect(0, 0, W, H); for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(150,82,40,${0.1 + 0.25 * rnd()})`; x.beginPath(); x.ellipse(rnd() * W, rnd() * H * 0.35, 6 + rnd() * 60, 3 + rnd() * 16, 0, 0, 7); x.fill(); } }
      // semnele stau la capătul dinspre vârf, scrisul pe restul scândurii
      const varf = fata > 0 ? 1 : -1, m = semne.length, l = m > 1 ? 88 : 116, lat = lemn ? 640 : 560, cx = varf > 0 ? W / 2 - 70 : W / 2 + 70;
      semne.forEach((q, i) => { const u = varf > 0 ? W - 128 - l : 128, y = m > 1 ? 18 + i * 104 : (H - l) / 2; x.fillStyle = "#e6e3da"; if (q.forma === "punct") { x.beginPath(); x.arc(u + l / 2, y + l / 2, l / 2, 0, 7); x.fill(); } else if (q.forma === "triunghi") { x.beginPath(); x.moveTo(u + l / 2, y - 4); x.lineTo(u + l * 1.08, y + l); x.lineTo(u - l * 0.08, y + l); x.fill(); } else x.fillRect(u, y, l, l); semnul(x, u + l * 0.14, y + l * 0.18, l * 0.72, q); });
      x.fillStyle = lemn ? "#d5cdbd" : "#1d1b18"; x.textAlign = "center"; x.font = `600 ${lemn ? 58 : 62}px Sora, sans-serif`; x.fillText(a, cx, b ? 104 : 134, lat); x.font = `600 ${lemn ? 54 : 56}px Sora, sans-serif`; if (b) x.fillText(b, cx, 178, lat);
    });
    const g = new THREE.ShapeGeometry(new THREE.Shape(p.map(([x, y]) => new THREE.Vector2(x * fata, y)))), u = g.getAttribute("position"), uv = g.getAttribute("uv"); for (let i = 0; i < u.count; i++) uv.setXY(i, u.getX(i) / LAT + 0.5, u.getY(i) / INALT + 0.5);
    const f = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, side: THREE.DoubleSide })); f.position.z = fata * 0.0165; if (fata < 0) f.rotation.y = Math.PI; o.add(f);
  }
  return o;
}

const rosu = mat(0xa8352c, 0.6), alb = mat(0xd9d6cc, 0.7), negru = mat(0x24221e, 0.7), galben = mat(0xc9a44a, 0.7);
export function stalpiAltfel(g: THREE.Group) {
  STALPI.forEach(([s, l, sageti, fel], n) => {
    if (!fel) return; const q = langa(s, l), st = new THREE.Group(), culori = fel === "lemn" ? [rosu, rosu, alb, alb, negru, rosu] : [galben, negru, galben, negru, galben, galben]; st.position.set(q.x, cota(q.x, q.z), q.z);
    culori.forEach((m, i) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.46, 10), m); b.position.y = 0.05 + i * 0.46; st.add(b); });
    sageti.forEach(([a, b, u, semne], i) => { const o = sageata(a, b, semne ?? [reteta.semnStalpi ?? reteta.semn], fel === "lemn", n * 3 + i), h = new THREE.Group(); o.position.set(0.12, 2.36 - i * 0.33, 0.055); h.rotation.y = Math.atan2(q.p.tx, q.p.tz) + u; h.add(o); st.add(h); });
    vede(g, st, 170);
  });
}

/** Panoul cu harta parcului: tablă înclinată, cu titlul pe verde, pe două picioare negre. */
export function harti(g: THREE.Group) {
  for (const [s, l, spre, titlu] of reteta.harti ?? []) {
    if (!titlu) continue; // panoul alb, fără titlu, e în sist.ts
    const q = langa(s, l), o = langa(spre, 0), c = new THREE.Group(), rnd = seeded(43); c.position.set(q.x, cota(q.x, q.z), q.z); c.rotation.y = Math.atan2(o.x - q.x, o.z - q.z);
    const t = desen(1024, 640, (x) => {
      x.fillStyle = "#f3f1ea"; x.fillRect(0, 0, 1024, 640); x.fillStyle = "#1f7a5c"; x.fillRect(0, 0, 1024, 96); x.fillStyle = "#f7f6f0"; x.font = "700 44px Sora, sans-serif"; x.fillText(titlu, 34, 64);
      x.fillStyle = "#c9d8b0"; x.fillRect(300, 120, 690, 490); for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(${rnd() < 0.5 ? "120,160,96" : "226,214,170"},.45)`; x.beginPath(); x.ellipse(300 + rnd() * 690, 120 + rnd() * 490, 20 + rnd() * 70, 10 + rnd() * 40, rnd() * 3, 0, 7); x.fill(); }
      x.fillStyle = "#a9a69c"; x.beginPath(); x.moveTo(380, 580); for (const [a, b] of [[430, 500], [520, 410], [600, 330], [690, 250], [770, 170], [800, 150], [790, 210], [700, 310], [620, 390], [530, 480], [440, 590]] as const) x.lineTo(a, b); x.fill();
      for (const k of ["#c0392b", "#2a5fa5", "#c0392b", "#d9a521", "#2a5fa5"]) { x.strokeStyle = k; x.lineWidth = 4; x.beginPath(); let a = 320 + rnd() * 200, b = 150 + rnd() * 430; x.moveTo(a, b); for (let i = 0; i < 9; i++) x.lineTo((a += 20 + 50 * rnd()), (b += 90 * (rnd() - 0.5))); x.stroke(); }
      x.fillStyle = "#4b4a45"; for (let i = 0; i < 22; i++) x.fillRect(34, 130 + i * 21, 120 + rnd() * 110, 8);
    });
    const p = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.94, 0.03), [negru, negru, negru, negru, new THREE.MeshStandardMaterial({ map: t, roughness: 0.45 }), negru]); p.position.set(0, 1.02, 0); p.rotation.x = -0.85; c.add(p);
    for (const e of [-0.52, 0.52]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.35, 0.07), negru); b.position.set(e, 0.3, -0.06); c.add(b); }
    vede(g, c, 170);
  }
}

/** Vatra înconjurată de pietre albe, cu tăciuni, și masa bătută din trunchiuri. */
export function tabara(g: THREE.Group) {
  const lemn = new THREE.MeshStandardMaterial({ map: scoarta(), roughness: 1 }), taiat = mat(0xb3aca0, 0.9), piatra = new THREE.MeshStandardMaterial({ color: 0xc9c5ba, roughness: 0.95, flatShading: true }), carbune = mat(0x1a1816, 1), cenusa = mat(0x57524b, 1);
  for (const [fel, s, l, unghi] of reteta.tabara ?? []) {
    const q = langa(s, l), c = new THREE.Group(), y0 = cota(q.x, q.z), rnd = seeded(Math.round(s * 7) + 3), dir = Math.atan2(q.p.tx, q.p.tz) + (unghi * Math.PI) / 180; c.position.set(q.x, y0, q.z); c.rotation.y = dir;
    const jos = (x: number, z: number) => cota(q.x + x * Math.cos(dir) + z * Math.sin(dir), q.z - x * Math.sin(dir) + z * Math.cos(dir)) - y0;
    const bat = (r: number, L: number, x: number, y: number, z: number, m: THREE.Material, d: THREE.Vector3) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.9, r, L, 10), m); o.position.set(x, y, z); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); c.add(o); };
    if (fel === "vatra") {
      const forme = [3, 8, 19].map((k) => rockGeometry(k, 2)); for (let i = 0; i < 17; i++) { const a = (i / 17) * 6.283 + 0.25 * rnd(), r = 0.62 + 0.2 * rnd(), x = Math.cos(a) * r, z = Math.sin(a) * r, m = 0.13 + 0.13 * rnd(), o = new THREE.Mesh(forme[i % 3]!, piatra); o.position.set(x, jos(x, z) + m * 0.35, z); o.scale.set(m * 1.25, m * 0.8, m); o.rotation.set(rnd(), rnd() * 6, rnd()); c.add(o); }
      const d = new THREE.Mesh(new THREE.CircleGeometry(0.62, 20).rotateX(-Math.PI / 2), cenusa); d.position.y = Math.max(jos(0.4, 0), jos(-0.4, 0), jos(0, 0.4), jos(0, -0.4), 0) + 0.03; c.add(d);
      for (let i = 0; i < 6; i++) { const a = rnd() * 6.283; bat(0.045 + 0.03 * rnd(), 0.6 + 0.5 * rnd(), 0.2 * (rnd() - 0.5), d.position.y + 0.08 + 0.05 * i * rnd(), 0.2 * (rnd() - 0.5), carbune, new THREE.Vector3(Math.cos(a), 0.12 * (rnd() - 0.5), Math.sin(a))); }
      for (const [x, z, a] of [[1.5, 0.7, 0.5], [1.7, -0.6, 1.2], [-1.3, 1.5, 2.2]] as const) bat(0.11, 1.5, x, jos(x, z) + 0.1, z, lemn, new THREE.Vector3(Math.cos(a), 0, Math.sin(a)));
    } else {
      const h = 0.92; for (const x of [-0.62, 0.62]) { for (const z of [-0.3, 0.3]) { const j = jos(x, z); bat(0.07, h - j + 0.1, x, (h + j) / 2 - 0.06, z, lemn, new THREE.Vector3(0.02, 1, 0.03 * zgomot(x, z))); } bat(0.055, 0.8, x, h - 0.06, 0, lemn, new THREE.Vector3(0, 0, 1)); bat(0.05, 0.8, x, 0.36, 0, lemn, new THREE.Vector3(0, 0, 1)); }
      for (let i = 0; i < 4; i++) { const o = new THREE.Mesh(new THREE.BoxGeometry(1.75 - 0.12 * rnd(), 0.05, 0.19), taiat); o.position.set(0.05 * (rnd() - 0.5), h + 0.02, -0.31 + i * 0.205); o.rotation.y = 0.02 * (rnd() - 0.5); c.add(o); }
      bat(0.05, 1.3, 0, 0.36, 0, lemn, new THREE.Vector3(1, 0.05, 0));
    }
    vede(g, c, 150);
  }
}
