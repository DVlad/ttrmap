// Turnurile: stânci înalte, cu pereți aproape drepți, puse una lângă alta ca pereții unui horn sau răzlețe, ca Turnurile Țigănești. Și steagul de pe vârf.
import * as THREE from "three";
import { apropiate } from "./decor";
import { materialStanca } from "./pamant";
import { reteta, TURNURI } from "./reteta";
import { clamp, cota, langa, smooth, zgomot } from "./teren";

/** muchie ascuțită: 1 pe creastă, coboară drept în amândouă părțile */
const muchie = (x: number, y: number) => 1 - 2.4 * Math.abs(zgomot(x, y));
/** Normalele de pe muchia unde se închide cercul, aceleași pe amândouă capetele. */
function cusatura(g: THREE.BufferGeometry, IN_JUR: number, IN_SUS: number) {
  const n = g.getAttribute("normal"), w = IN_JUR + 1; for (let j = 0; j <= IN_SUS; j++) { const a = j * w, b = a + IN_JUR, x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; for (const o of [a, b]) n.setXYZ(o, x / l, y / l, z / l); }
}
/** Un turn: secțiunea e un dreptunghi cu colțuri tocite, crăpat pe înălțime și cu brâuri; se strânge spre vârf cu `ascutit`. */
function forma(lung: number, gros: number, h: number, jos: number, ascutit: number, k: number, IN_JUR: number, IN_SUS: number) {
  const poz: number[] = [], cul: number[] = [], ix: number[] = [], w = IN_JUR + 1, m = Math.min(lung, gros), H = h + jos, plin = 0.12 * m;
  for (let j = 0; j <= IN_SUS; j++) for (let i = 0; i <= IN_JUR; i++) {
    // ultimele rânduri închid vârful, rotunjit
    const t = Math.min(1, j / (IN_SUS - 8)), cap = Math.max(0, (j - IN_SUS + 8) / 8), a = (i / IN_JUR) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), y0 = t * H - jos;
    const r = 1 / (Math.abs(c) ** 3.4 + Math.abs(s) ** 3.4) ** (1 / 3.4), u = c * 3 + k * 7.3, v = s * 3 + k * 3.1, sus = Math.max(0, y0) / h;
    const crapa = Math.max(1 - Math.min(1, Math.abs(zgomot(u * 1.15 + y0 * 0.018, v * 1.15 + 5)) * 6), 0.6 - Math.min(0.6, Math.abs(zgomot(u * 2.7 + y0 * 0.05, v * 2.7 + 9)) * 5)), et = y0 * 0.3 + 1.6 * zgomot(u * 0.5 + k, v * 0.5) + 0.5 * zgomot(u * 2, v * 2), brau = smooth(0.05, 0.3, et - Math.floor(et)) - (et - Math.floor(et));
    const brut = plin * (1.5 * zgomot(u * 0.7 + y0 * 0.05, v * 0.7) + 0.8 * zgomot(u * 1.9, v * 1.9 + y0 * 0.16)) - 0.11 * m * crapa + 0.55 * brau + 0.42 * muchie(u * 2.3 + y0 * 0.31, v * 2.3 - y0 * 0.27) + 0.26 * muchie(u * 4.9 - y0 * 0.7, v * 4.9 + y0 * 0.6) + 0.13 * muchie(u * 9 + y0 * 1.3, v * 9 + y0), iesit = brut > 0 ? 0.75 * Math.tanh(brut / 0.75) : -0.2 * m * Math.tanh(-brut / (0.2 * m)); // în afară iese puțin, ca să nu intre peste potecă; înăuntru nu trece de miez
    const strans = (1 - ascutit * sus ** 1.35) * (1 + 0.05 * (1 - smooth(0, 0.3, sus))) * Math.sqrt(1 - Math.min(1, cap) ** 2);
    const X = (c * r * lung * 0.5 + c * iesit) * strans, Z = (s * r * gros * 0.5 + s * iesit) * strans;
    const y = y0 + (cap ? 1 : t ** 6) * (0.16 * h * zgomot(X * 0.24 + k * 3, Z * 0.24) + 0.05 * h * zgomot(X * 0.8, Z * 0.8 + k)) + 0.1 * m * Math.sin((cap * Math.PI) / 2) + smooth(0, 0.5, cap) * (0.09 * m * muchie(X * 0.22 + k, Z * 0.22) + 0.3 * muchie(X * 0.8, Z * 0.8 + k) - 0.08 * m);
    poz.push(X + ascutit * sus * 0.25 * m * zgomot(k, 3), y, Z + ascutit * sus * 0.25 * m * zgomot(k, 8));
    { let u2 = (0.62 + 0.38 * smooth(-0.6, 0.5, brau + 0.6 * muchie(u * 2.3 + y0 * 0.31, v * 2.3 - y0 * 0.27))) * (1 - 0.55 * crapa) * (0.86 + 0.22 * zgomot(u * 0.6 + k, y0 * 0.09)); if (cap) u2 += (0.84 + 0.3 * zgomot(X * 0.7 + k, Z * 0.7) + 0.2 * zgomot(X * 2.1, Z * 2.1 + k) - u2) * smooth(0, 0.4, cap); /* sus crăpăturile nu se adună ca spițele */ cul.push(u2 * 1.2, u2 * 1.24, u2 * 1.33); } // crăpăturile țin umbră, iar piatra e cenușie
    if (i < IN_JUR && j < IN_SUS) { const o = j * w + i; ix.push(o, o + w, o + 1, o + 1, o + w, o + w + 1); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(poz, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cul, 3)); g.setIndex(ix); g.computeVertexNormals();
  cusatura(g, IN_JUR, IN_SUS);
  return g;
}

/** Un colț de stâncă: fețe drepte, aplecate spre vârf, cu crăpături adânci și vârf rupt, cum sunt Turnurile Țigănești și peretele mare al hornului. */
function colt(lung: number, gros: number, h: number, jos: number, ascutit: number, k: number, IN_JUR: number, IN_SUS: number) {
  const g = forma(lung, gros, h, jos, 0, k, IN_JUR, IN_SUS), poz = g.getAttribute("position") as THREE.BufferAttribute, cul = g.getAttribute("color") as THREE.BufferAttribute, w = IN_JUR + 1, NC = 7, m = Math.min(lung, gros);
  const z = (i: number) => clamp(0.5 + 0.8 * zgomot(k * 5.31 + i * 2.17 + 0.5, i * 3.71 + k * 0.63 + 0.5), 0, 1);
  // fețele: direcția, cât de departe e la bază (parte din jumătatea turnului) și cât se apleacă până sus; primele patru țin turnul în locul lui
  const fete = Array.from({ length: 12 }, (_, i) => { const u = (i < 4 ? i / 4 : (i - 4) / 8 + 0.0625 + 0.11 * (z(i) - 0.5)) * Math.PI * 2; return { c: Math.cos(u), s: Math.sin(u), d: i < 4 ? 1 : 0.88 + 0.4 * z(i + 20), a: (0.25 + 1.05 * z(i + 40)) * ascutit }; });
  const crapaturi = Array.from({ length: 6 }, (_, i) => ({ a: ((i + 0.8 * z(i + 60)) / 6) * Math.PI * 2, t: 0.05 + 0.1 * z(i + 70), f: 0.05 + 0.11 * z(i + 80) }));
  for (let j = 0; j <= IN_SUS; j++) for (let i = 0; i <= IN_JUR; i++) {
    const o = j * w + i, a = (i / IN_JUR) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), t = Math.min(1, j / (IN_SUS - NC)), cap = Math.max(0, (j - IN_SUS + NC) / NC), y = -jos + t * (h * 0.86 + jos), sus = clamp(y / h, 0, 1);
    let r = 9; for (const q of fete) { const cs = c * q.c + s * q.s; if (cs > 0.12) r = Math.min(r, Math.max(0.06, q.d - q.a * sus) / cs); }
    let cr = 0; for (const q of crapaturi) { const da = Math.abs(((a - q.a - q.t * 2.2 * zgomot(y * 0.16 + q.a * 9, k) + Math.PI * 5) % (Math.PI * 2)) - Math.PI); cr = Math.max(cr, q.f * (1 - smooth(0, q.t, da))); }
    // blocurile: rosturi culcate, puțin aplecate, cu bucata de deasupra ieșită sau trasă înapoi
    const X0 = c * r * lung * 0.5, Z0 = s * r * gros * 0.5, st = y * (0.34 + 0.1 * z(90)) + 0.7 * zgomot(X0 * 0.16 + k, Z0 * 0.16) + z(91), rand = Math.floor(st), fr = st - rand, rost = 1 - smooth(0, 0.1, Math.min(fr, 1 - fr));
    const adanc = Math.min(0.55, m * (cr + 0.035 * rost) + m * 0.055 * Math.max(0, zgomot(rand * 3.7 + k, a * 1.3)) + 0.2 * Math.max(0, muchie(X0 * 0.6 + k, Z0 * 0.6 + y * 0.5)) + 0.12 * Math.abs(zgomot(X0 * 1.9 + y, Z0 * 1.9 - y * 0.7 + k))), l = Math.hypot(X0, Z0) || 1, f = Math.max(0.25, 1 - (Math.min(adanc, 0.3 * l) - (y < 0 ? Math.min(0.6, -y * 0.04) : 0)) / l) * (1 - cap);
    const X = X0 * f, Z = Z0 * f, rupt = h * (0.13 * Math.max(-0.5, muchie(X * (1.1 / m) + k * 1.7, Z * (1.1 / m) + 4)) + 0.07 * zgomot(X * (4 / m) + k, Z * (4 / m)) + 0.14 * ascutit * cap);
    poz.setXYZ(o, X, y + (cap ? 1 : t ** 10) * rupt, Z);
    const u = (0.84 + 0.24 * zgomot(X0 * 0.3 + k, y * 0.3 + Z0 * 0.3)) * (1 - Math.min(0.62, cr * 5)) * (1 - 0.3 * rost); cul.setXYZ(o, u * 1.3, u * 1.32, u * 1.34);
  }
  g.computeVertexNormals(); cusatura(g, IN_JUR, IN_SUS);
  return g;
}

export function turnuri(g: THREE.Group) {
  const curat = materialStanca(0.55), nins = materialStanca(0.25, "nins"); curat.vertexColors = nins.vertexColors = true;
  TURNURI.forEach(([s, l, lung, gros, h, ascutit = 0.15, fel], k) => {
    const q = langa(s, l), unghi = Math.atan2(-q.p.tz, q.p.tx) + 0.22 * zgomot(k * 1.7, 2);
    const y0 = fel === "colt" ? cota(q.x, q.z) : q.p.y; let jos = 0; const cu = Math.cos(unghi), su = Math.sin(unghi); // până sub cel mai de jos colț al terenului de sub el
    for (let a = -0.6; a < 0.61; a += 0.12) for (let b = -0.6; b < 0.61; b += 0.12) jos = Math.max(jos, y0 - cota(q.x + a * lung * cu + b * gros * su, q.z - a * lung * su + b * gros * cu));
    const m = new THREE.Mesh((fel === "colt" || fel === "perete" ? colt : forma)(lung, gros, h, clamp(jos + 4, 4, 110), ascutit, k + 1, ...((Math.abs(l) - gros / 2 < 6 ? [108, 60] : [68, 38]) as [number, number])), fel === true || fel === "perete" ? nins : curat);
    m.position.set(q.x, y0, q.z); m.rotation.y = unghi; m.castShadow = m.receiveShadow = true; m.userData.stanca = true; g.add(m); apropiate(g).push([m, 1400]);
  });
}

/** Steagul de pe vârf: o țeavă în trei culori, steagul lăsat pe ea și tăblița cu numele. */
export function steag(g: THREE.Group) {
  if (!reteta.steag) return;
  const [s, l, nume, alt] = reteta.steag, q = langa(s, l), st = new THREE.Group(), pune = (o: THREE.Mesh, x: number, y: number, z: number) => { o.position.set(x, y, z); o.castShadow = true; st.add(o); return o; }, mat = (c: number) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75 });
  st.position.set(q.x, cota(q.x, q.z), q.z); st.rotation.y = Math.atan2(q.p.x - q.x, q.p.z - q.z);
  [0x2b4d9b, 0xd9b32a, 0xb02a28].forEach((c, i) => pune(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 10), mat(c)), 0, 0.5 + i, 0));
  const N = 16, pz: number[] = [], cl: number[] = [], ix: number[] = [], C = [[0.05, 0.12, 0.42], [0.82, 0.6, 0.05], [0.55, 0.03, 0.03]];
  for (let f = 0; f < 3; f++) for (let j = 0; j <= N; j++) for (let i = 0; i <= 4; i++) { const u = (f + i / 4) / 3, v = j / N, lat = 0.55 * u * (0.35 + 0.65 * v); pz.push(0.04 + lat, 2.95 - v * 1.75 - 0.35 * u, 0.12 * Math.sin(u * 9 + v * 3) * (0.3 + v)); cl.push(...C[f]!); if (i < 4 && j < N) { const o = f * (N + 1) * 5 + j * 5 + i; ix.push(o, o + 5, o + 1, o + 1, o + 5, o + 6); } }
  const p = new THREE.BufferGeometry(); p.setAttribute("position", new THREE.Float32BufferAttribute(pz, 3)); p.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); p.setIndex(ix); p.computeVertexNormals(); pune(new THREE.Mesh(p, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.9 })), 0, 0, 0);
  const c = document.createElement("canvas"); c.width = 384; c.height = 256; const x = c.getContext("2d")!; x.fillStyle = "#b9b6ab"; x.fillRect(0, 0, 384, 256); x.strokeStyle = "#5d5a52"; x.lineWidth = 6; x.strokeRect(8, 8, 368, 240); x.fillStyle = "#2a2822"; x.textAlign = "center"; x.font = "700 52px Sora, sans-serif"; x.fillText(nume, 192, 118); x.font = "600 44px Sora, sans-serif"; x.fillText(alt, 192, 188);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const spate = mat(0x8d8a80); pune(new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.4, 0.015), [spate, spate, spate, spate, new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }), spate]), -0.12, 1.75, 0.05);
  for (const m of st.children) { (m as THREE.Mesh).geometry.computeBoundingSphere(); apropiate(g).push([m as THREE.Mesh, 220]); } g.add(st); st.updateMatrixWorld();
}
