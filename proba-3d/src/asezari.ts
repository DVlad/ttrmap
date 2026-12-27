// Satele prin care trece poteca: casele din OpenStreetMap, drumurile cu asfalt sau pavaj, gardurile, punțile și felinarele.
import * as THREE from "three";
import { seeded } from "@/three/seeded";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { agrement } from "./agrement";
import { colibe } from "./coliba";
import { apropiate } from "./decor";
import { bucata, CURTI, PUNTI, reteta } from "./reteta";
import { pasaje } from "./pasaje";
import { sosele } from "./sosele";
import { poduriAcoperite } from "./pod-acoperit";
import { trepte } from "./trepte";
import { cota, cotaPuntii, langa, lerp, punct, stanga } from "./teren";
import { traseu } from "./traseu";

type Panza = CanvasRenderingContext2D;
type Perete = "bisericaRoz" | "lemn" | "alb" | "crem" | "piatra" | "roz" | "gri" | "hambar";
type Acoperis = "ardezie" | "maro" | "tabla" | "rosu";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const desen = (w: number, h: number, f: (x: Panza) => void) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; };
const TENCUIALA: Record<Exclude<Perete, "lemn" | "piatra" | "hambar">, string> = { alb: "#e6e2d8", crem: "#dccfae", roz: "#d2a68e", gri: "#b9b6ae", bisericaRoz: "#d69aae" };
const ETAJ = 2.7, PAS = 3.2; // cât ține o repetare a texturii: un etaj înalt, o fereastră lată

/** O travee de fațadă: o fereastră cu obloane pe un etaj. `jos` = parterul, cu soclu de piatră. */
function fatada(p: Perete, jos: boolean) {
  const rnd = seeded(p.length * 7 + (jos ? 3 : 0));
  return new THREE.MeshStandardMaterial({ roughness: 0.9, map: desen(256, 216, (x) => {
    const lemn = () => { for (let j = 0; j < 14; j++) { const v = 0.8 + 0.35 * rnd(); x.fillStyle = `rgb(${96 * v},${60 * v},${36 * v})`; x.fillRect(0, j * 15.5, 256, 14.6); x.fillStyle = "rgba(24,12,6,.6)"; x.fillRect(0, j * 15.5 + 14.4, 256, 1.2); } };
    const zidarie = (y0: number, y1: number) => { x.fillStyle = "#7d7668"; x.fillRect(0, y0, 256, y1 - y0); for (let y = y0; y < y1; y += 18) { let i = -rnd() * 24; while (i < 256) { const w = 18 + rnd() * 30, v = 110 + rnd() * 62; x.fillStyle = `rgb(${v + 6},${v},${v - 12})`; x.beginPath(); x.roundRect(i, y + 1, w - 3, 15, 5); x.fill(); i += w; } } };
    if (p === "lemn" && !jos) lemn(); else if (p === "piatra") zidarie(0, 216); else { x.fillStyle = p === "lemn" ? TENCUIALA.crem : TENCUIALA[p as "alb"]; x.fillRect(0, 0, 256, 216); for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(${90 + rnd() * 60},${84 + rnd() * 54},70,.05)`; x.fillRect(rnd() * 256, rnd() * 216, 20 + rnd() * 80, 8 + rnd() * 40); } }
    if (jos && p !== "piatra") zidarie(170, 216);
    if (p === "bisericaRoz") { // o fereastră înaltă, arcuită, cât peretele, între doi pilaștri de piatră
      x.fillStyle = "#a39d92"; x.fillRect(0, 0, 20, 216); x.fillRect(236, 0, 20, 216);
      const arc = (m: number, k: string) => { x.fillStyle = k; x.fillRect(128 - m, jos ? 0 : 86, 2 * m, jos ? 96 : 130); if (!jos) { x.beginPath(); x.arc(128, 86, m, Math.PI, 0); x.fill(); } else x.fillRect(128 - m - 4, 90, 2 * m + 8, 10); }; arc(33, "#b3ada2"); arc(23, "#39424a"); return;
    }
    const oblon = p === "lemn" ? "#5a3a24" : p === "alb" ? "#7a3c2a" : p === "crem" ? "#4f6a4a" : "#6a4a34";
    x.fillStyle = "#efeade"; x.fillRect(90, 52, 76, 104); x.fillStyle = "#27313a"; x.fillRect(96, 58, 64, 92); const g = x.createLinearGradient(96, 58, 160, 150); g.addColorStop(0, "rgba(160,190,215,.55)"); g.addColorStop(0.6, "rgba(60,76,90,.2)"); x.fillStyle = g; x.fillRect(96, 58, 64, 92);
    x.fillStyle = "#efeade"; x.fillRect(126, 58, 4, 92); x.fillRect(96, 100, 64, 4); x.fillStyle = "rgba(20,14,8,.35)"; x.fillRect(90, 156, 76, 5);
    for (const a of [52, 168]) { x.fillStyle = oblon; x.fillRect(a, 52, 36, 104); x.fillStyle = "rgba(0,0,0,.25)"; for (let j = 0; j < 13; j++) x.fillRect(a + 3, 56 + j * 7.6, 30, 1.6); }
    if (!jos && rnd() < 0.9) { x.fillStyle = "#6b4a30"; x.fillRect(88, 150, 80, 12); for (let i = 0; i < 16; i++) { x.fillStyle = ["#c22f3a", "#d8455a", "#e6e2e0", "#4e7a34"][i % 4]!; x.beginPath(); x.arc(92 + i * 4.8, 149 - 4 * rnd(), 4.4, 0, 7); x.fill(); } }
  }) });
}
function invelis(a: Acoperis) {
  const rnd = seeded(a.length), k = { ardezie: [74, 76, 80], maro: [92, 66, 52], tabla: [120, 124, 126], rosu: [140, 72, 54] }[a];
  return new THREE.MeshStandardMaterial({ roughness: a === "tabla" ? 0.45 : 0.85, metalness: a === "tabla" ? 0.3 : 0, side: THREE.DoubleSide, map: desen(256, 256, (x) => {
    x.fillStyle = `rgb(${k})`; x.fillRect(0, 0, 256, 256);
    if (a === "tabla") { x.fillStyle = "rgba(30,34,38,.5)"; for (let i = 0; i < 6; i++) x.fillRect(i * 42.7, 0, 3, 256); } else for (let j = 0; j < 12; j++) for (let i = 0; i < 13; i++) { const v = 0.78 + 0.4 * rnd(); x.fillStyle = `rgb(${k.map((q) => q! * v)})`; x.fillRect(i * 21.3 - (j & 1) * 10, j * 21.4, 20, 20); x.fillStyle = "rgba(0,0,0,.35)"; x.fillRect(i * 21.3 - (j & 1) * 10, j * 21.4 + 18.6, 20, 2); }
  }) });
}

/** O travee de hambar vechi: bârne înnegrite de soare, fără ferestre; jos soclu de piatră tencuită, cu o ușă scundă de scânduri. */
function hambar(jos: boolean) {
  const rnd = seeded(jos ? 19 : 11);
  return new THREE.MeshStandardMaterial({ roughness: 0.95, map: desen(256, 216, (x) => {
    for (let j = 0; j < 12; j++) { const v = 0.75 + 0.5 * rnd(); x.fillStyle = `rgb(${66 * v},${49 * v},${37 * v})`; x.fillRect(0, j * 18, 256, 17); for (let i = 0; i < 9; i++) { x.fillStyle = `rgba(${rnd() < 0.5 ? "22,14,9" : "128,106,86"},.25)`; x.fillRect(rnd() * 200, j * 18 + 2 + rnd() * 12, 40 + rnd() * 90, 1.4); } x.fillStyle = "#130c07"; x.fillRect(0, j * 18 + 16, 256, 2.4); }
    if (!jos) { x.fillStyle = "#33241a"; x.fillRect(0, 0, 13, 216); x.fillStyle = "rgba(0,0,0,.4)"; x.fillRect(13, 0, 3, 216); return; }
    x.fillStyle = "#96907f"; x.fillRect(0, 84, 256, 132); for (let i = 0; i < 90; i++) { const v = 84 + rnd() * 84; x.fillStyle = `rgba(${v + 6},${v},${v - 12},.45)`; x.beginPath(); x.ellipse(rnd() * 256, 92 + rnd() * 124, 8 + rnd() * 14, 5 + rnd() * 6, 0, 0, 7); x.fill(); }
    x.fillStyle = "#17100b"; x.fillRect(96, 104, 66, 112); for (let i = 0; i < 6; i++) { const v = 0.8 + 0.4 * rnd(); x.fillStyle = `rgb(${84 * v},${60 * v},${42 * v})`; x.fillRect(99 + i * 10.2, 108, 9, 108); }
    x.fillStyle = "rgba(0,0,0,.35)"; x.fillRect(0, 84, 256, 5);
  }) });
}

/** O casă în două ape, cu coama pe lungime (x). Întoarce bucățile pe materiale; baza e la y = 0, iar zidul coboară `sub` metri în pământ. */
function casa(L: number, W: number, et: number, pereti: Perete, fel: number, sub: number, rnd: () => number) {
  const parti: [string, THREE.BufferGeometry][] = [], H = et * ETAJ, a = L / 2, b = W / 2, panta = fel === 4 ? 0.95 : fel === 2 || fel === 3 ? 0.5 : 0.48 + 0.16 * rnd(), sus = Math.min(b * panta, 6.5), str = fel === 5 || W < 5 ? 0.35 : 1.0;
  const patru = (m: string, p: THREE.Vector3[], uv: number[]) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p.flatMap((q) => [q.x, q.y, q.z]), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(p.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2]); g.computeVertexNormals(); parti.push([m, g]); };
  const colt = [V(-a, 0, b), V(a, 0, b), V(a, 0, -b), V(-a, 0, -b)], simplu = fel === 5 || fel === 6;
  if (fel !== 6) for (let k = 0; k < 4; k++) {
    const p = colt[k]!, q = colt[(k + 1) % 4]!, lung = k % 2 ? W : L, n = Math.max(1, Math.round(lung / PAS)), r = (y: number, o: THREE.Vector3) => V(o.x, y, o.z);
    // soclul din pământ, parterul, etajele
    patru("piatra", [r(-sub, p), r(-sub, q), r(0.12, q), r(0.12, p)], [0, 0, lung / 3, 0, lung / 3, sub / 3, 0, sub / 3]);
    if (simplu) patru("scanduri", [p, q, r(H, q), r(H, p)], [0, 0, lung / 3, 0, lung / 3, H / 3, 0, H / 3]);
    else { patru(`${pereti}|jos`, [p, q, r(ETAJ, q), r(ETAJ, p)], [0, 0, n, 0, n, 1, 0, 1]); if (et > 1) patru(`${pereti}|sus`, [r(ETAJ, p), r(ETAJ, q), r(H, q), r(H, p)], [0, 0, n, 0, n, et - 1, 0, et - 1]); }
    if (k % 2) patru(pereti === "hambar" ? "hambar|sus" : pereti === "lemn" || simplu ? "scanduri" : `zid|${pereti}`, [r(H, p), r(H, q), V(p.x, H + sus, 0)], [0, 0, W / 3, 0, W / 6, sus / 3]); // frontonul
  }
  // cele două ape, cu streașină și cu grosime
  const h0 = H - str * (sus / b), z0 = b + str, x0 = a + str, l = Math.hypot(z0, sus + str * (sus / b)); for (const s of [1, -1]) { const P = [V(-x0 * s, h0, z0 * s), V(x0 * s, h0, z0 * s), V(x0 * s, H + sus, 0), V(-x0 * s, H + sus, 0)]; patru("acoperis", P.map((q) => q.clone().setY(q.y + 0.18)), [0, 0, (2 * x0) / 3, 0, (2 * x0) / 3, l / 3, 0, l / 3]); patru("grinzi", [P[1]!, P[0]!, P[3]!, P[2]!], [0, 0, 1, 0, 1, 1, 0, 1]); patru("grinzi", [P[0]!, P[1]!, P[1]!.clone().setY(h0 + 0.18), P[0]!.clone().setY(h0 + 0.18)], [0, 0, 1, 0, 1, 1, 0, 1]); }
  for (const x of [-x0, x0]) for (const s of [1, -1]) { const e = Math.sign(x) * s, P = [V(x, h0 - 0.12, z0 * s), V(x, H + sus - 0.12, 0), V(x, H + sus + 0.2, 0), V(x, h0 + 0.2, z0 * s)]; patru("grinzi", e > 0 ? P : P.reverse(), [0, 0, 1, 0, 1, 1, 0, 1]); }
  const cutie = (m: string, w: number, h: number, d: number, x: number, y: number, z: number) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); parti.push([m, g]); };
  if (fel === 4) { // clopotnița, cu turlă ascuțită
    const t = Math.min(4.2, W * 0.55), ht = H + sus + 5; cutie(`zid|${pereti === "lemn" ? "crem" : pereti}`, t, ht + sub, t, a + t / 2 - 0.2, (ht - sub) / 2, 0); const g = new THREE.ConeGeometry(t * 0.78, t * 2.4, 4).rotateY(Math.PI / 4); g.translate(a + t / 2 - 0.2, ht + t * 1.2, 0); parti.push(["acoperis", g]); for (const z of [-t / 2, t / 2]) cutie("grinzi", 1, 1.7, 0.06, a + t / 2 - 0.2, ht - 1.8, z);
  } else if (!simplu) {
    if (rnd() < 0.85 && pereti !== "hambar") cutie("cos", 0.7, 1.5 + 0.5 * rnd(), 0.7, (rnd() - 0.5) * L * 0.5, H + sus * 0.72 + 0.6, (rnd() < 0.5 ? 1 : -1) * b * 0.28);
    // balcoanele de pe fațada cu fronton, câte unul la fiecare etaj
    if (W > 6.5) for (let e = 1; e < et; e++) for (const s of fel === 2 || fel === 3 ? [1, -1] : [rnd() < 0.5 ? 1 : -1]) { const x = s * (a + 0.55), y = e * ETAJ, bal = pereti === "hambar" ? "grinzi" : "balustrada"; cutie("grinzi", 1.1, 0.14, W * 0.86, x, y - 0.07, 0); cutie(bal, 0.05, 0.85, W * 0.86, s * (a + 1.08), y + 0.5, 0); for (const z of [-1, 1]) cutie(bal, 1.05, 0.85, 0.05, x, y + 0.5, z * W * 0.43); }
  }
  return parti;
}

const materiale = new Map<string, THREE.Material>();
function material(k: string): THREE.Material {
  let m = materiale.get(k); if (m) return m; const [a, b] = k.split("|") as [string, string?], rnd = seeded(5);
  if (a === "acoperis") m = invelis(b as Acoperis); else if (a === "zid") m = new THREE.MeshStandardMaterial({ color: b === "piatra" ? 0x8d877a : TENCUIALA[(b === "lemn" ? "crem" : b) as "alb"], roughness: 0.95 });
  else if (a === "grinzi") m = new THREE.MeshStandardMaterial({ color: 0x4a3324, roughness: 0.9, side: THREE.DoubleSide }); else if (a === "balustrada") m = new THREE.MeshStandardMaterial({ color: 0x6a4a31, roughness: 0.9 }); else if (a === "cos") m = new THREE.MeshStandardMaterial({ color: 0x9a9284, roughness: 0.95 });
  else if (a === "scanduri") m = new THREE.MeshStandardMaterial({ roughness: 0.95, map: desen(256, 256, (x) => { for (let i = 0; i < 16; i++) { const v = 0.75 + 0.4 * rnd(); x.fillStyle = `rgb(${104 * v},${76 * v},${54 * v})`; x.fillRect(i * 16, 0, 15, 256); x.fillStyle = "#24170e"; x.fillRect(i * 16 + 15, 0, 1, 256); } }) });
  else if (a === "piatra" && !b) m = new THREE.MeshStandardMaterial({ roughness: 0.95, map: desen(256, 256, (x) => { x.fillStyle = "#6f695d"; x.fillRect(0, 0, 256, 256); for (let y = 0; y < 256; y += 21.3) { let i = -rnd() * 30; while (i < 256) { const w = 20 + rnd() * 40, v = 104 + rnd() * 60; x.fillStyle = `rgb(${v + 5},${v},${v - 10})`; x.beginPath(); x.roundRect(i, y + 1, w - 3, 18, 5); x.fill(); i += w; } } }) });
  else if (a === "hambar") m = hambar(b === "jos"); else m = fatada(a as Perete, b === "jos");
  materiale.set(k, m); return m;
}

export function case_(g: THREE.Group) {
  const pe = new Map<string, Map<string, THREE.BufferGeometry[]>>(), altfel = new Map(reteta.caseAltfel ?? []);
  const pune = (x: number, z: number, L: number, W: number, rot: number, et: number, fel: number, pereti: Perete, ac: Acoperis, sort: number) => {
    const rnd = seeded(sort), c = Math.cos(rot), s = Math.sin(rot), y = [[0, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]].map(([i, j]) => { const u = (i! * L) / 2, v = (j! * W) / 2; return cota(x + u * c + v * s, z - u * s + v * c); }), jos = Math.min(...y), sus = Math.max(...y), y0 = lerp(jos, sus, 0.45);
    const m = new THREE.Matrix4().makeRotationY(rot).setPosition(x, y0, z), cel = `${Math.floor(x / 90)},${Math.floor(z / 90)}`, l = pe.get(cel) ?? pe.set(cel, new Map()).get(cel)!;
    for (const [mat, geo] of casa(L, W, et, pereti, fel, y0 - jos + 1, rnd)) { const k = mat === "acoperis" ? `acoperis|${ac}` : mat, q = geo.index ? geo.toNonIndexed() : geo; q.applyMatrix4(m); (l.get(k) ?? l.set(k, []).get(k)!).push(q); }
  };
  (traseu.case ?? []).forEach(([x, z, L0, W0, r, et0, fel0], i) => {
    const a = altfel.get(i) ?? {}, fel = a.fel ?? fel0; if (fel < 0) return; const rnd = seeded(77 + i * 13), lat = W0 > L0, L = lat ? W0 : L0, W = lat ? L0 : W0, S = L * W, u = rnd();
    const et = a.etaje ?? (et0 || (fel === 5 || fel === 6 || S < 30 ? 1 : fel === 4 ? 2 : fel === 2 || fel === 3 ? 4 : S < 70 ? 2 : S > 420 ? 4 : 2 + (u > 0.65 ? 1 : 0)));
    pune(x, z, L, W, (r * Math.PI) / 180 + (lat ? Math.PI / 2 : 0), Math.max(1, Math.round(et)), S < 26 && fel === 0 && a.pereti !== "hambar" ? 5 : fel, a.pereti ?? (fel === 4 ? "crem" : fel === 2 || fel === 3 || S > 420 ? (["crem", "alb", "roz", "gri"] as const)[Math.floor(u * 4)]! : u < 0.5 ? "lemn" : u < 0.75 ? "alb" : u < 0.9 ? "crem" : "piatra"), a.acoperis ?? (rnd() < 0.55 ? "ardezie" : rnd() < 0.6 ? "maro" : "tabla"), 31 + i * 7);
  });
  (reteta.casePuse ?? []).forEach(([s, l, L, W, et, pereti, rot = 0], i) => { const q = langa(s, l); pune(q.x, q.z, L, W, Math.atan2(-q.p.tz, q.p.tx) + (rot * Math.PI) / 180, et, L * W < 26 && pereti !== "hambar" ? 5 : 0, pereti, "ardezie", 900 + i * 7); });
  for (const l of pe.values()) for (const [k, geo] of l) { const m = new THREE.Mesh(mergeGeometries(geo), material(k)); m.castShadow = m.receiveShadow = true; m.geometry.computeBoundingSphere(); g.add(m); apropiate(g).push([m, 900]); }
}

const CULOARE = { asfalt: [92, 92, 94], pavaj: [138, 128, 116], beton: [156, 152, 144], scandura: [122, 98, 74] };
/** Îmbrăcămintea drumului: o fâșie lipită de teren, din 1 în 1 m. */
export function drumuri(g: THREE.Group) {
  const mat = new Map<string, THREE.Material>();
  const toate = [...(reteta.drumuri ?? []).map((q) => [...q.slice(0, 4), q[4] ?? 0, 0.06] as const), ...CURTI.filter((q) => q[4] !== "pietris").map(([a, b, l0, l1, f]) => [a, b, l1 - l0, f, (l0 + l1) / 2, 0.045] as const)] as [number, number, number, keyof typeof CULOARE, number, number][];
  for (const [de, la, lat, fel, mijloc, sus] of toate) {
    if (!mat.has(fel)) { const rnd = seeded(fel.length * 3), k = CULOARE[fel]; mat.set(fel, new THREE.MeshStandardMaterial({ roughness: 0.96, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -24, map: desen(256, 256, (x) => {
      x.fillStyle = `rgb(${k})`; x.fillRect(0, 0, 256, 256);
      if (fel === "pavaj") for (let j = 0; j < 12; j++) for (let i = 0; i < 9; i++) { const v = 0.8 + 0.35 * rnd(); x.fillStyle = "rgba(60,54,48,.7)"; x.fillRect(i * 28.4 - (j & 1) * 14, j * 21.3, 28, 21); x.fillStyle = `rgb(${k.map((q) => q! * v)})`; x.fillRect(i * 28.4 - (j & 1) * 14 + 1.5, j * 21.3 + 1.5, 25.6, 18.6); }
      else if (fel === "scandura") for (let j = 0; j < 14; j++) { const v = 0.78 + 0.4 * rnd(); x.fillStyle = `rgb(${k.map((q) => q! * v)})`; x.fillRect(0, j * 18.3, 256, 17); x.fillStyle = "#2a2018"; x.fillRect(0, j * 18.3 + 17, 256, 1.4); }
      else { for (let i = 0; i < 5200; i++) { const v = rnd() < 0.5 ? 40 : 190; x.fillStyle = `rgba(${v},${v},${v},${0.05 + 0.12 * rnd()})`; x.fillRect(rnd() * 256, rnd() * 256, 1.6, 1.6); } x.strokeStyle = "rgba(40,40,42,.4)"; for (let i = 0; i < 4; i++) { x.beginPath(); let a = rnd() * 256, b = rnd() * 256; x.moveTo(a, b); for (let q = 0; q < 6; q++) x.lineTo((a += (rnd() - 0.5) * 60), (b += (rnd() - 0.5) * 60)); x.stroke(); } }
    }) })); }
    const N = Math.max(2, Math.ceil(lat / 0.6));
    for (let s0 = de; s0 < la; s0 += 48) {
      const s1 = Math.min(la, s0 + 48), n = Math.max(1, Math.round((s1 - s0) / 0.8)), p: number[] = [], uv: number[] = [], ix: number[] = [];
      for (let i = 0; i <= n; i++) { const s = s0 + ((s1 - s0) * i) / n; for (let j = 0; j <= N; j++) { const l = mijloc * punct(s).sus + (j / N - 0.5) * lat, q = stanga(s, l), dincolo = Math.abs(l) - bucata(s).lat / 2; p.push(q.x, Math.max(cota(q.x, q.z), dincolo < 0.4 ? q.p.y - 0.06 : -1e9) + sus, q.z); uv.push(l / 3, s / 3); } }
      for (let i = 0; i < n; i++) for (let j = 0; j < N; j++) { const a = i * (N + 1) + j; ix.push(a, a + 1, a + N + 1, a + 1, a + N + 2, a + N + 1); }
      const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); q.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); q.setIndex(ix); q.computeVertexNormals(); { const nn = q.getAttribute("normal"); if (nn.getY(0) < 0) { q.setIndex(ix.map((_, i) => ix[i - (i % 3) + (2 - (i % 3))]!)); q.computeVertexNormals(); } }
      const m = new THREE.Mesh(q, mat.get(fel)!); m.receiveShadow = true; q.computeBoundingSphere(); g.add(m); apropiate(g).push([m, 260]);
    }
  }
}

/** Liniile albe de pe asfalt. */
export function linii(g: THREE.Group) {
  const l: THREE.BufferGeometry[] = [];
  for (const [de, la, lat, rupta] of reteta.linii ?? []) for (let s = de; s < la; s += rupta ? 9 : 2) {
    const e = Math.min(la, s + (rupta ? 3 : 2.04)); for (let u = s; u < e - 0.01; u += 1) { const p = langa(u, lat), q = langa(Math.min(e, u + 1.02), lat), y = (o: ReturnType<typeof langa>) => Math.max(cota(o.x, o.z), Math.abs(lat) < bucata(u).lat / 2 + 0.4 ? o.p.y - 0.06 : -1e9) + 0.075; bara(l, V(p.x, y(p), p.z), V(q.x, y(q), q.z), 0.13, 0.03); }
  }
  gata(g, l, new THREE.MeshStandardMaterial({ color: 0xd9d8d2, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -60 }), 160);
}

const bara = (l: THREE.BufferGeometry[], a: THREE.Vector3, b: THREE.Vector3, w: number, h = w) => { const d = b.clone().sub(a), q = new THREE.BoxGeometry(w, h, d.length()); q.applyMatrix4(new THREE.Matrix4().lookAt(b, a, V(0, 1, 0)).setPosition(a.clone().add(b).multiplyScalar(0.5))); l.push(q); };
const gata = (g: THREE.Group, l: THREE.BufferGeometry[], m: THREE.Material, d: number) => { if (!l.length) return; const o = new THREE.Mesh(mergeGeometries(l), m); o.castShadow = o.receiveShadow = true; o.geometry.computeBoundingSphere(); g.add(o); apropiate(g).push([o, d]); };
const LEMN = new THREE.MeshStandardMaterial({ color: 0x7c6249, roughness: 0.95 }), VIU = new THREE.MeshStandardMaterial({ color: 0x2f4a1c, roughness: 1 }), BETON = new THREE.MeshStandardMaterial({ color: 0x98948a, roughness: 0.95 }), ASFALT = new THREE.MeshStandardMaterial({ color: 0x5c5c5e, roughness: 0.96 }), FIER = new THREE.MeshStandardMaterial({ color: 0x6d7274, roughness: 0.6, metalness: 0.4 });

export function imprejmuiri(g: THREE.Group) {
  for (const [de, la, lat, h, fel] of reteta.imprejmuiri ?? []) for (let s0 = de; s0 < la; s0 += 40) {
    const l: THREE.BufferGeometry[] = [], s1 = Math.min(la, s0 + 40), loc = (s: number, y: number) => { const q = langa(s, lat); return V(q.x, cota(q.x, q.z) + y, q.z); };
    if (fel === "viu") { // gard viu: tufe tunse, dese, cu muchiile rotunjite de frunze
      const rnd = seeded(41 + s0); for (let s = s0; s < s1; s += 0.55) for (let k = 0; k < 3; k++) { const p = loc(s + rnd() * 0.4, h * (0.2 + 0.32 * k)), q = new THREE.IcosahedronGeometry(0.36 + 0.1 * rnd(), 1), v = q.getAttribute("position"); for (let i = 0; i < v.count; i++) { const e = 0.82 + 0.36 * Math.abs(Math.sin(v.getX(i) * 91 + v.getY(i) * 57 + v.getZ(i) * 73)); v.setXYZ(i, v.getX(i) * e, v.getY(i) * e * (h / 1.5), v.getZ(i) * e); } q.computeVertexNormals(); q.translate(p.x, p.y, p.z); l.push(q); }
      gata(g, l, VIU, 260); continue;
    }
    if (fel === "glisiera") { for (let s = s0; s < s1; s += 2) { bara(l, loc(s, -0.3), loc(s, h).add(V(0.001, 0, 0)), 0.1); bara(l, loc(s, h - 0.12), loc(Math.min(s1, s + 2.03), h - 0.12), 0.06, 0.3); } gata(g, l, FIER, 260); continue; }
    if (fel === "zid" || fel === "beton") { for (let s = s0; s < s1; s += 1.5) { const a = loc(s, 0), b = loc(Math.min(s1, s + 1.55), 0); a.y = b.y = Math.min(a.y, b.y); bara(l, a.setY(a.y + h / 2 - 0.4), b.setY(a.y), 0.45, h + 0.8); } for (const [k, q] of l.entries()) { const u = q.getAttribute("uv"), p = q.getAttribute("position"), o = loc(s0 + k * 1.5, 0), d = loc(Math.min(s1, s0 + k * 1.5 + 1.55), 0).sub(o).setY(0).normalize(); for (let i = 0; i < u.count; i++) u.setXY(i, reteta.ziduriInLung ? (s0 + k * 1.5 + (p.getX(i) - o.x) * d.x + (p.getZ(i) - o.z) * d.z) / 3 : (p.getX(i) + p.getZ(i)) / 3, p.getY(i) / 3); } gata(g, l, fel === "zid" ? material("piatra") : BETON, 260); continue; }
    const pas = fel === "sarma" ? 3.4 : 2.2, n = Math.max(1, Math.round((s1 - s0) / pas));
    for (let i = 0; i <= n; i++) { const s = s0 + ((s1 - s0) * i) / n, w = fel === "metal" ? 0.05 : 0.11; bara(l, loc(s, -0.4), loc(s, h).add(V(0.001, 0, 0)), w); if (i < n) for (const k of fel === "sarma" ? [0.35, 0.62, 0.92] : [0.45, 0.88]) bara(l, loc(s, h * k), loc(s + (s1 - s0) / n, h * k), fel === "sarma" ? 0.012 : fel === "metal" ? 0.04 : 0.05, fel === "lemn" ? 0.12 : undefined); }
    gata(g, l, fel === "metal" ? FIER : LEMN, 220);
  }
}

/** Punțile: tablierul merge drept de la un capăt la celălalt, peste ce e dedesubt. */
export function punti(g: THREE.Group) {
  for (const pod of PUNTI) {
    const [de, la, lat, , fel] = pod; if (!fel) continue;
    const sub = fel === "piatra" && (reteta.drumuri ?? []).some(([a, b]) => a < la && b > de) ? 0.14 : 0; // peste pod trece asfaltul: lespezile stau sub el
    const n = Math.max(2, Math.round((la - de) / 0.22)), tabla: THREE.BufferGeometry[] = [], rest: THREE.BufferGeometry[] = [], loc = (s: number, l: number, y: number) => { const q = stanga(s, l); return V(q.x, cotaPuntii(pod, s) - 0.05 + y, q.z); };
    if (fel === "piatra") for (let s = de; s < la; s += 1) bara(tabla, loc(s, 0, -0.35 - sub), loc(Math.min(la, s + 1.02), 0, -0.35 - sub), lat + 0.5, 0.7); else if (fel === "asfalt") for (let s = de; s < la; s += 1) bara(tabla, loc(s, 0, -0.2), loc(Math.min(la, s + 1.02), 0, -0.2), lat, 0.3); else for (let i = 0; i < n; i++) { const s = de + ((la - de) * (i + 0.5)) / n; bara(tabla, loc(s, -lat / 2, 0), loc(s, lat / 2, 0), 0.2, 0.06); }
    for (const e of [-1, 1]) { const l = (e * lat) / 2; for (let s = de; s < la - 0.01; s += 2) { const t = Math.min(la, s + 2); if (fel !== "piatra") bara(rest, loc(s, l * 0.8, -0.18), loc(t, l * 0.8, -0.18), 0.18, 0.28); else { bara(tabla, loc(s, l + e * 0.12, 0.42), loc(t, l + e * 0.12, 0.42), 0.32, 0.85); continue; } if (fel === "scandura") continue; bara(rest, loc(s, l, 0), loc(s, l, 1.05).add(V(0.001, 0, 0)), 0.09); for (const k of [0.55, 1.03]) bara(rest, loc(s, l, k), loc(t, l, k), 0.07, 0.09); } if (fel === "lemn" || fel === "metal" || fel === "asfalt") bara(rest, loc(la, l, 0), loc(la, l, 1.05).add(V(0.001, 0, 0)), 0.09); }
    gata(g, tabla, fel === "piatra" ? material("piatra") : fel === "asfalt" ? ASFALT : LEMN, 260); gata(g, rest, fel === "metal" || fel === "asfalt" ? FIER : LEMN, 260);
  }
}

export function felinare(g: THREE.Group) {
  for (const [de, la, pas, lat] of reteta.felinare ?? []) for (let s = de; s <= la; s += pas) { const q = langa(s, lat), y = cota(q.x, q.z), l: THREE.BufferGeometry[] = [], m = langa(s, lat - Math.sign(lat) * 1.1); bara(l, V(q.x, y - 0.3, q.z), V(q.x + 0.001, y + 5.4, q.z), 0.1); bara(l, V(q.x, y + 5.35, q.z), V(m.x, y + 5.55, m.z), 0.07); bara(l, V(lerp(q.x, m.x, 0.7), y + 5.48, lerp(q.z, m.z, 0.7)), V(lerp(q.x, m.x, 1.3), y + 5.6, lerp(q.z, m.z, 1.3)), 0.2, 0.08); gata(g, l, FIER, 300); }
}

export function asezari(g: THREE.Group) { case_(g); drumuri(g); linii(g); imprejmuiri(g); punti(g); poduriAcoperite(g); felinare(g); colibe(g, material("piatra")); pasaje(g, material("piatra"), BETON, FIER); agrement(g); sosele(g, ASFALT, new THREE.MeshStandardMaterial({ color: 0xd9d8d2, roughness: 0.9 })); trepte(g, new THREE.MeshStandardMaterial({ color: 0x8d8a84, roughness: 0.95 })); }
export const ARE_ASEZARI = !!(traseu.case?.length || reteta.drumuri?.length || reteta.imprejmuiri?.length || PUNTI.some((q) => q[4]) || CURTI.length || reteta.linii?.length || reteta.casePuse?.length || reteta.felinare?.length || reteta.colibe?.length || reteta.pasaje?.length || reteta.trepte?.length || reteta.sosele?.length);
