// Refugiile și casele de pe traseu: cupola în dungi roșii și albe și căsuța roșie de lemn cu cerdac; cantonul și coliba sunt în constructii.ts.
import * as THREE from "three";
import { seeded } from "@/three/seeded";
import { canton, coliba } from "./constructii";
import { cupolaRosie } from "./cupola-rosie";
import { apropiate } from "./decor";
import { OMU } from "./omu";
import { reteta } from "./reteta";
import { cota } from "./teren";

type Panza = CanvasRenderingContext2D;
const mat = (k: number, r = 0.85) => new THREE.MeshStandardMaterial({ color: k, roughness: r });
const desen = (w: number, h: number, f: (x: Panza) => void) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

/** Cupola: 5,4 m la bază, 12 felii roșii și albe, o căciulă în vârf și o ușă albă care iese din ea, spre +x. */
function cupola(c: THREE.Group, nume = "Șaua Bătrâna", alt = "2.170 m") {
  const R = 2.7, H = 2.75, coaja = new THREE.LatheGeometry(Array.from({ length: 19 }, (_, i) => { const a = (i / 18) * (Math.PI / 2) * 0.93; return new THREE.Vector2(R * Math.cos(a), H * Math.sin(a)); }), 48);
  const dungi = desen(768, 64, (x) => { for (let i = 0; i < 12; i++) { x.fillStyle = i % 2 ? "#dd6257" : "#e9e7e2"; x.fillRect(i * 64, 0, 64, 64); x.fillStyle = "rgba(70,60,55,.45)"; x.fillRect(i * 64, 0, 2, 64); } });
  const pune = (o: THREE.Mesh, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; c.add(o); return o; };
  pune(new THREE.Mesh(coaja, new THREE.MeshStandardMaterial({ map: dungi, roughness: 0.45, side: THREE.DoubleSide })));
  pune(new THREE.Mesh(new THREE.CylinderGeometry(R + 0.12, R + 0.2, 0.7, 48), mat(0x8b8a84)), 0, -0.33, 0);
  pune(new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.34, 20), mat(0xd9d2bd)), 0, H + 0.08, 0); pune(new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 8, 0, 6.3, 0, 1.4).scale(1, 0.45, 1), mat(0xb7a878)), 0, H + 0.24, 0);
  // tocul alb al ușii, ca un cufăr ieșit din cupolă
  pune(new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.75, 1.15), mat(0xe4e3df, 0.5)), R - 0.42, 0.88, 0); pune(new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.5, 0.86), mat(0xd3d3d0, 0.5)), R + 0.245, 0.84, 0);
  const afis = desen(256, 320, (x) => { x.fillStyle = "#f4f3ee"; x.fillRect(0, 0, 256, 320); x.fillStyle = "#22201c"; x.font = "700 27px Sora, sans-serif"; x.fillText("Refugiul", 16, 44); x.fillText(nume, 16, 80); x.font = "500 22px Manrope, sans-serif"; x.fillText(`altitudine ${alt}`, 16, 130); x.font = "700 20px Manrope, sans-serif"; x.fillText("Închide ușa la plecare", 16, 290); });
  const f = pune(new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.62), new THREE.MeshStandardMaterial({ map: afis, roughness: 0.8 })), R + 0.265, 1.15, 0); f.rotation.y = Math.PI / 2;
  // cablurile care o țin de pământ
  for (const a of [0.7, 2.3, 3.9, 5.4]) { const p = new THREE.Vector3(Math.cos(a) * 1.5, H * 0.83, Math.sin(a) * 1.5), q = new THREE.Vector3(Math.cos(a) * 6, 0.1, Math.sin(a) * 6), l = p.distanceTo(q), m = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, l, 5), mat(0x3a3a3a)); m.position.copy(p).lerp(q, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.sub(p).normalize()); c.add(m); }
}

/** Căsuța: scânduri roșii, acoperiș gri închis în două ape, cerdac cu balustradă neagră sub fronton, spre +x. */
function casuta(c: THREE.Group) {
  const rnd = seeded(31), scanduri = desen(512, 256, (x) => { for (let i = 0; i < 32; i++) { const v = 0.8 + 0.3 * rnd(); x.fillStyle = `rgb(${150 * v},${58 * v},${46 * v})`; x.fillRect(i * 16, 0, 15, 256); x.fillStyle = "#3f120d"; x.fillRect(i * 16 + 15, 0, 1, 256); } });
  scanduri.wrapS = scanduri.wrapT = THREE.RepeatWrapping; const rosu = new THREE.MeshStandardMaterial({ map: scanduri, roughness: 0.85 }), negru = mat(0x1f1d1b), lemn = mat(0x7a7468), tabla = mat(0x3f4348, 0.55), usa = mat(0x6b2a22);
  const cutie = (m: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number) => { const b = new THREE.BoxGeometry(w, h, d); if (m === rosu) { const u = b.getAttribute("uv"), n = b.getAttribute("normal"); for (let i = 0; i < u.count; i++) u.setX(i, (u.getX(i) * (Math.abs(n.getX(i)) > 0.5 ? d : w)) / 4.8); } const o = new THREE.Mesh(b, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; c.add(o); return o; };
  const L = 5.4, W = 4.6, C = 1.5, Y = 0.75, H = 2.25; // lungimea, lățimea, cerdacul, podeaua, pereții
  cutie(negru, L, 0.24, W, -L / 2, Y - 0.12, 0); for (const x of [-0.15, -2.6, -L + 0.2]) for (const z of [-W / 2 + 0.15, W / 2 - 0.15]) cutie(negru, 0.18, 2.2, 0.18, x, Y - 1.2, z);
  cutie(rosu, L - C, H, W, -C - (L - C) / 2, Y + H / 2, 0);
  // frontonul stă deasupra cerdacului, sprijinit pe stâlpi
  const f = new THREE.ExtrudeGeometry(new THREE.Shape([[-W / 2, 0], [W / 2, 0], [0, 1.55]].map(([a, b]) => new THREE.Vector2(a, b))), { depth: L, bevelEnabled: false }); f.rotateY(Math.PI / 2); { const u = f.getAttribute("uv"); for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / 4.8, u.getY(i) / 4.8); }
  const fr = new THREE.Mesh(f, rosu); fr.position.set(-L, Y + H, 0); fr.castShadow = true; c.add(fr);
  const a = Math.atan2(1.55, W / 2), lung = Math.hypot(1.55, W / 2) + 0.55; for (const s of [1, -1]) { const p = cutie(tabla, L + 0.9, 0.09, lung, -L / 2 + 0.05, Y + H + 0.68, s * (W / 4 + 0.16)); p.rotation.x = s * a; const b = cutie(rosu, 0.07, 0.24, lung, 0.48, Y + H + 0.58, s * (W / 4 + 0.16)); b.rotation.x = s * a; }
  for (const z of [-W / 2 + 0.08, -0.75, 0.9, W / 2 - 0.08]) cutie(z < -2 ? usa : negru, 0.14, H, 0.14, -0.08, Y + H / 2, z);
  for (let z = -0.6; z < W / 2 - 0.1; z += 0.17) cutie(negru, 0.05, 0.75, 0.08, -0.08, Y + 0.48, z); cutie(negru, 0.1, 0.09, W / 2 + 0.7, -0.08, Y + 0.92, W / 4 - 0.35);
  for (const z of [-W / 2 + 0.05, W / 2 - 0.05]) { cutie(negru, C, 0.09, 0.1, -C / 2, Y + 0.92, z); cutie(negru, C, 0.6, 0.05, -C / 2, Y + 0.45, z); }
  cutie(usa, 0.08, 1.95, 0.95, -C + 0.04, Y + 0.98, -W / 2 + 0.85);
  // steagul de lângă ușă și scândura galbenă cu numele
  const steag = desen(96, 48, (x) => { ["#1f3f8f", "#f2c81e", "#c02a2a"].forEach((k, i) => { x.fillStyle = k; x.fillRect(i * 32, 0, 32, 48); }); }), st = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 1), new THREE.MeshStandardMaterial({ map: steag, roughness: 0.9 })); st.position.set(-C + 0.09, Y + 1.25, 0.65); st.rotation.y = Math.PI / 2; c.add(st);
  const nume = desen(512, 80, (x) => { x.fillStyle = "#b98a2c"; x.fillRect(0, 0, 512, 80); x.fillStyle = "#4a2a10"; x.font = "700 40px Sora, sans-serif"; x.textAlign = "center"; x.fillText("ȘAUA STRUNGA", 256, 54); }), pl = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.3, 1.9), [new THREE.MeshStandardMaterial({ map: nume, roughness: 0.8 }), lemn, lemn, lemn, lemn, lemn]); pl.position.set(0.04, Y + H + 0.4, 0); c.add(pl);
  for (let i = 0; i < 4; i++) cutie(lemn, 0.3, 0.08, 1, 0.2 + i * 0.28, Y - 0.12 - i * 0.2, -W / 2 + 0.85);
  // banca verde din fața cerdacului și cea de scândură de lângă trepte
  const verde = mat(0x53724a); cutie(verde, 0.4, 0.06, 2.6, 0.75, 0.42, 1); cutie(verde, 0.05, 0.2, 2.6, 0.52, 0.8, 1); for (const z of [-0.1, 2.1]) cutie(verde, 0.4, 0.42, 0.08, 0.72, 0.2, z);
  cutie(lemn, 0.4, 0.07, 1.5, 1.2, 0.4, -W / 2 - 1); for (const z of [-0.5, 0.5]) cutie(lemn, 0.3, 0.4, 0.12, 1.2, 0.18, -W / 2 - 1 + z);
}

export function refugii(g: THREE.Group) {
  for (const [fel, x, z, spreX, spreZ, nume, alt] of reteta.refugii ?? []) {
    const c = new THREE.Group(), rotund = fel === "cupola" || fel === "cupolaRosie", r = rotund ? 2.2 : 1.6; c.position.set(x, rotund ? Math.max(...[[r, 0], [-r, 0], [0, r], [0, -r]].map(([a, b]) => cota(x + a!, z + b!))) - 0.12 : cota(x, z), z); c.rotation.y = Math.atan2(z - spreZ, spreX - x);
    if (fel === "cupola") cupola(c, nume, alt); else if (fel === "cupolaRosie") cupolaRosie(c); else if (fel === "canton") canton(c); else if (fel === "coliba") coliba(c); else if (fel === "casuta") casuta(c); else OMU[fel](c); g.add(c); c.updateMatrixWorld();
    for (const m of c.children) if (m instanceof THREE.Mesh) { m.geometry.computeBoundingSphere(); apropiate(g).push([m, 700]); }
  }
}
