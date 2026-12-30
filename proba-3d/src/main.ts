import * as THREE from "three";
import { apropiate, arbori, cabana, iarba, lanturi, marcaje, pietre, stanci } from "./decor";
import { aflorimente } from "./aflorimente";
import { colti, marunte, rau } from "./elemente";
import { avize, dale, peste, piloni } from "./constructii";
import { refugii } from "./refugii";
import { pePartie } from "./telescaun";
import { conducte } from "./conducta";
import { ARE_ASEZARI, asezari } from "./asezari";
import { colturi, crucea, jaloane, panouri, surplombe } from "./repere";
import { drumLung } from "./omu";
import { pereti } from "./pereti";
import { F0, F1, FELIE } from "./felii";
import { type Cerere, Flux } from "./flux";
import { blocuri, zare } from "./pamant";
import { fagi, PRIMAVARA } from "./primavara";
import { JNEPENI, LANTURI, LOCURI, LUMINA, LUNGIME, PERICULOASE, reteta, secunda, VREME } from "./reteta";
import { semne, tufe } from "./sist";
import { harti, stalpiAltfel, tabara } from "./sageti";
import { creste } from "./creste";
import { steag, turnuri } from "./turnuri";
import { calca, clamp, E0, expus, FAR, inLume, lerp, padure, punct, RAU, smooth } from "./teren";

const $ = <T extends HTMLElement>(q: string) => document.querySelector<T>(q)!;
for (const e of document.querySelectorAll<HTMLElement>("[data-t]")) e.textContent = String(reteta[e.dataset.t as "nume"]);
if (/^(utmb|tds)-/.test(reteta.id)) document.querySelector("#relief")!.textContent = "Mapterhorn, din modelele IGN (Franța, Licence Ouverte 2.0), swisstopo și Regione Autonoma Valle d’Aosta; departe, Copernicus GLO-30, © DLR/Airbus, ESA";
// În aplicația hărții, pagina stă într-un cadru peste hartă: îi spune unde ești și primește de la ea unde să te ducă.
const gazda = parent !== window && new URLSearchParams(location.search).has("harta") ? parent : null, laGazda = (m: Record<string, unknown>) => gazda?.postMessage({ plimbare: reteta.id, ...m }, location.origin);
const proba = (globalThis as { __proba?: boolean }).__proba === true; // la capturi: cadrele se cer din afară

async function porneste() {
  const canvas = $<HTMLCanvasElement>("#c");
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.02; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
  const scena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(62, 1, 0.08, Math.max(16000, FAR.half * 1.6)), NORI = VREME.nori, CEATA = new THREE.Color(0x9fb8d3).lerp(new THREE.Color(0xaab4c0), NORI);
  scena.fog = new THREE.FogExp2(CEATA, LUMINA.ceata);
  const spreSoare = new THREE.Vector3(-0.32, 0.8, 0.5).normalize();
  const soare = new THREE.DirectionalLight(0xfff0d8, 3.7), cer = new THREE.HemisphereLight(0xbfd6f2, LUMINA.deJos, 1.95);
  soare.castShadow = true; soare.shadow.mapSize.set(2048, 2048); soare.shadow.bias = -0.0006; soare.shadow.normalBias = 0.06;
  Object.assign(soare.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 220 }); scena.add(soare, soare.target, cer);
  // cerul: senin sus, alburiu la orizont, cu norii din video
  const bolta = new THREE.Mesh(new THREE.SphereGeometry(12000, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { uS: { value: spreSoare }, uT: { value: 0 }, uN: { value: NORI } },
    vertexShader: "varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: /* glsl */ `varying vec3 d; uniform vec3 uS; uniform float uT; uniform float uN;
      float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.0), f.x), f.y); }
      float fb(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * n(p); p = p * 2.07 + 13.7; a *= 0.5; } return s; }
      void main(){ vec3 v = normalize(d); float y = max(v.y, 0.0);
        vec3 c = mix(vec3(0.44, 0.56, 0.69), vec3(0.10, 0.25, 0.55), pow(y, 0.55));
        vec2 p = v.xz / (y + 0.16) * 1.25 + uT * 0.002; float a = fb(p + fb(p * 0.6) * 0.8), g = smoothstep(0.50 - 0.42 * uN${VREME.senin ? ` + ${(0.13 * VREME.senin).toFixed(3)}` : ""}, 0.74 - 0.3 * uN${VREME.senin ? ` - ${(0.02 * VREME.senin).toFixed(3)}` : ""}, a) * smoothstep(0.0, 0.13 - 0.1 * uN, y);
        float b = fb(p + uS.xz * 0.12); vec3 nor = mix(vec3(0.92, 0.93, 0.95), vec3(0.50, 0.54, 0.61), smoothstep(0.50 - 0.18 * uN, 0.85 - 0.1 * uN, b));
        ${VREME.senin ? `c = mix(c, mix(vec3(0.36, 0.53, 0.74), vec3(0.045, 0.165, 0.46), pow(y, 0.5)), ${VREME.senin.toFixed(2)}); nor *= ${(1 + 0.12 * VREME.senin).toFixed(3)};` : ""}
        c = mix(c, vec3(0.60, 0.66, 0.73), uN * 0.7); nor = mix(nor, nor * vec3(0.80, 0.83, 0.88), uN);
        c = mix(c, nor, g * 0.92); c += vec3(1.0, 0.85, 0.6) * pow(max(dot(v, uS), 0.0), 60.0) * 0.35 * (1.0 - uN);
        gl_FragColor = vec4(c, 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n }` })); bolta.frustumCulled = false; bolta.renderOrder = -1; scena.add(bolta);

  const lume = new THREE.Group(), timp = { value: 0 }; scena.add(lume);
  const bara = $("#bara"), spune = $("#spune"), pas = async (k: number, t: string) => { bara.style.width = `${Math.round(k * 100)}%`; spune.textContent = t; await new Promise((f) => setTimeout(f, 0)); };
  // `s` e mereu metrul din potecă, cum e scris traseul. Pe ecran și în vorba cu harta sunt metrii parcurși în sensul în care mergi (`parcurs`).
  const cerut = new URLSearchParams(location.search); let sens: 1 | -1 = cerut.has("intors") ? -1 : 1;
  const parcurs = (m: number) => (sens > 0 ? m : LUNGIME - m), inceputul = () => (sens > 0 ? -9 : LUNGIME), laCapat = () => (sens > 0 ? s >= LUNGIME : s <= 0);
  let s = Number(cerut.get("la")) ? parcurs(clamp(Number(cerut.get("la")), 0, LUNGIME)) : inceputul();
  const flux = new Flux(), cere = blocuri(lume), pune = { verdeata: iarba(lume, timp), pietre: pietre(lume) };
  await pas(0.05, "Ridic munții din jur"); const munti = await zare(lume);
  /** Ce trebuie construit când ești în (x, z): terenul din jur, iarba și pietrele de pe potecă până la vreo 70 m. */
  const inJur = (x: number, z: number) => {
    const l: Cerere[] = [...munti, ...cere(x, z)];
    for (let k = F0; k <= F1; k++) { const p = punct((k + 0.5) * FELIE), d = Math.max(0, Math.hypot(p.x - x, p.z - z) - FELIE / 2); if (d > 66) continue; for (const fel of ["pietre", "verdeata"] as const) l.push({ cheie: `${fel}${k}`, fel, a: [k], d: d + (fel === "pietre" ? 12 : 22), pune: pune[fel] as Cerere["pune"] }); }
    flux.vrea(l);
  };
  { const p = punct(s); inJur(p.x, p.z); }
  const PASI: [string, () => void][] = [...(ARE_ASEZARI ? [["Ridic casele", () => asezari(lume)] as [string, () => void]] : []), ["Așez stâncile", () => { stanci(lume); apropiate(lume).push(...creste(lume)); turnuri(lume); pereti(lume); colturi(lume); surplombe(lume); colti(lume); aflorimente(lume); }], ...(RAU.length ? [["Dau drumul la apă", () => rau(lume, timp)] as [string, () => void]] : []), ...(LANTURI.length ? [["Prind lanțurile", () => lanturi(lume)] as [string, () => void]] : []), ["Pun marcajele", () => { marcaje(lume); marunte(lume); panouri(lume); jaloane(lume); refugii(lume); piloni(lume); pePartie(lume); dale(lume); peste(lume); avize(lume); steag(lume); semne(lume); tufe(lume); stalpiAltfel(lume); harti(lume); tabara(lume); drumLung(lume); conducte(lume); if (reteta.cabana) cabana(lume, reteta.cabana); if (reteta.crucea) crucea(lume, reteta.crucea); }]];
  for (const [i, [text, f]] of PASI.entries()) { await pas(0.12 + i * 0.08, text); f(); }
  await pas(0.46, JNEPENI < Infinity ? "Plantez jnepenii" : "Plantez pădurea"); const cod = arbori(); lume.add(cod.group);
  const [, dinCate] = flux.stare(proba ? Infinity : 60); while (flux.stare(proba ? Infinity : 60)[0] < dinCate) { flux.pas(40); const [a, b] = flux.stare(proba ? Infinity : 60); await pas(0.6 + (0.38 * a) / b, "Așez relieful"); await new Promise((f) => setTimeout(f, 30)); }
  await pas(0.98, "Gata imediat");

  // ---------- mersul ----------
  const VITEZE = [1.3, 2.6, 5.2]; let viteza = 0, merge = false, yaw = reteta.privire[innerWidth < innerHeight ? 0 : 1], pitch = reteta.privire[2], ultimLoc = -1e3, tinta: number | null = null;
  const taste = new Set<string>(), departe = apropiate(lume).map(([m, raza]) => { m.updateMatrixWorld(); const b = (m instanceof THREE.InstancedMesh ? m.boundingSphere! : (m.geometry.boundingSphere ?? (m.geometry.computeBoundingSphere(), m.geometry.boundingSphere!))).clone().applyMatrix4(m.matrixWorld); return { m, c: b.center, r: raza + b.radius }; }), uita = new THREE.Vector3(), aEuler = new THREE.Euler(0, 0, 0, "YXZ");
  if (s > 0) yaw = pitch = 0; // continui de unde ai rămas: privești înainte
  const zona = (m: number) => PERICULOASE.find(([a, b]) => m >= a && m <= b);
  let directie = 0, panta = 0, prima = true, spreHau = 0, faraHau = false, umbra = 0;
  function aseaza(dt: number) {
    const p = punct(s), a = punct(s + 3 * sens), b = punct(s + 8 * sens), yo = Math.atan2(-(b.x + a.x - 2 * p.x), -(b.z + a.z - 2 * p.z)), po = Math.atan2(b.y - p.y, 8) * 0.75 - 0.06;
    const k = prima ? 1 : 1 - Math.exp(-dt * 2.6); let d = yo - directie; d -= Math.round(d / 6.28318) * 6.28318; directie += d * k; panta += (po - panta) * k;
    // în zonele expuse privirea alunecă singură spre hău, dacă n-ai cerut să te uiți înainte
    const e = Math.min(expus(s), zona(s) ? 1 : 0); if (e <= 0) faraHau = false; spreHau += ((faraHau ? 0 : e) - spreHau) * (prima ? 1 : 1 - Math.exp(-dt * 1.3));
    const talpa = (calca(p.x, p.z) + calca(p.x + p.tx * 0.5, p.z + p.tz * 0.5) + calca(p.x - p.tx * 0.5, p.z - p.tz * 0.5)) / 3, y = talpa + 1.66 + (merge ? Math.sin(s * 4.4) * 0.018 : 0);
    cam.position.set(p.x, prima ? y : lerp(cam.position.y, y, 1 - Math.exp(-dt * 9)), p.z); cam.quaternion.setFromEuler(aEuler.set(clamp(panta + pitch - 0.24 * LUMINA.privireHau * spreHau, -1.45, 1.45), directie + yaw - (cam.aspect < 1 ? 0.42 : 0.6) * LUMINA.privireHau * p.sus * sens * spreHau, 0)); prima = false;
    if (Math.hypot(p.x - uita.x, p.z - uita.z) > 9 || ultimLoc < 0) { uita.set(p.x, 0, p.z); ultimLoc = s < 0 ? 0 : s; cod.place(uita); inJur(p.x, p.z); }
    const q = 1.5, sx = Math.round((p.x + p.tx * 14 * sens) / q) * q, sz = Math.round((p.z + p.tz * 14 * sens) / q) * q; soare.target.position.set(sx, p.y, sz); soare.position.copy(soare.target.position).addScaledVector(spreSoare, 110); bolta.position.copy(cam.position);
    for (const { m, c, r } of departe) m.visible = c.distanceToSquared(cam.position) < r * r && (!m.userData.doar || (s >= m.userData.doar[0] && s <= m.userData.doar[1]));
    // în pădure soarele ajunge jos mai mult printre frunze
    const des = smooth(0.25, 0.75, padure(p.x, p.z).des) * (PRIMAVARA ? 0.5 - 0.3 * fagi(p.y) : 1); umbra += (des - umbra) * k; soare.intensity = lerp(3.7, 2.1, umbra) * (1 - 0.42 * NORI); cer.intensity = lerp(1.95, 1.45 * (LUMINA.padure ?? 1), umbra) * (1 + 0.3 * NORI) * (PRIMAVARA ? 1.25 : 1);
  }

  // ---------- ce e pe ecran ----------
  const metri = $("#metri"), sari = $("#sari"), alt = $("#alt"), unde = $("#unde"), clipa = $<HTMLAnchorElement>("#clipa"), b = $("#mers"), sv = $("#profil"), glis = $<HTMLInputElement>("#glis"), vb = $("#viteza"); glis.max = String(LUNGIME);
  /** Zonele periculoase, în metri parcurși. */
  const zoneleTale = () => (sens > 0 ? PERICULOASE : PERICULOASE.map(([a, b]): [number, number] => [LUNGIME - b, LUNGIME - a]).reverse());
  let zone = zoneleTale();
  const profil = () => { const n = 200, y = Array.from({ length: n + 1 }, (_, i) => punct(parcurs((i / n) * LUNGIME)).y), mi = Math.min(...y), ma = Math.max(...y), f = (i: number) => `${i * 2} ${(44 - ((y[i]! - mi) / (ma - mi)) * 36).toFixed(1)}`, l = y.map((_, i) => f(i)).join("L");
    const cale = `M0 52L${l}L400 52Z`; sv.innerHTML = `<svg viewBox="0 0 400 52" preserveAspectRatio="none" aria-hidden="true"><path d="${cale}" class="tot"/><clipPath id="t"><rect id="tr" width="0" height="52"/></clipPath><path d="${cale}" class="facut" clip-path="url(#t)"/><clipPath id="z">${zone.map(([a, b]) => `<rect x="${(a / LUNGIME) * 400}" width="${((b - a) / LUNGIME) * 400}" height="52"/>`).join("")}</clipPath><g clip-path="url(#z)"><path d="${cale}" class="risc"/><path d="${cale}" class="risc facut" clip-path="url(#t)"/></g></svg>`
      + zone.map(([a, b]) => `<svg class="semn" style="left:${((a + b) / 2 / LUNGIME) * 100}%" viewBox="0 0 24 22" aria-hidden="true"><use href="#atentie"/></svg>`).join("") + `<i id="aici"></i>`; };
  const risc = $("#risc"), totRisc = PERICULOASE.reduce((n, [a, b]) => n + b - a, 0);
  risc.parentElement!.classList.toggle("fara", !PERICULOASE.length);
  const metriRo = (m: number) => `${m >= 1000 ? `${Math.floor(m / 1000)}.${String(m % 1000).padStart(3, "0")}` : m} m`;
  /** ce scrie deasupra profilului: ești într-o zonă, urmează una, sau câte sunt cu totul */
  const avertizare = (m: number) => {
    const z = zone.find(([a, b]) => m >= a && m <= b), u = zone.find(([a]) => a > m);
    if (!zone.length) return "Nicio zonă periculoasă marcată pe traseul ăsta";
    if (z) return m >= z[1] ? "Zonă periculoasă până aici" : `Zonă periculoasă, încă ${z[1] - m > 10 ? Math.ceil((z[1] - m) / 10) * 10 : z[1] - m} m`;
    if (u && u[0] - m <= 60) return `Zonă periculoasă peste ${Math.max(5, Math.round((u[0] - m) / 10) * 10)} m`;
    if (u) return `Zonă periculoasă peste ${metriRo(Math.round((u[0] - m) / 10) * 10)}`;
    return `${PERICULOASE.length === 1 ? "O zonă periculoasă" : `${PERICULOASE.length} zone periculoase`}, ${metriRo(totRisc)} din ${metriRo(LUNGIME)}`;
  };
  // Filmul: în aplicație îl trimite harta, și numai la administratori. Traseele descărcate mai demult îl au în ele, dar nu se folosește. Pagina de probă, fără hartă, îl arată mereu.
  let film = ""; const puneFilmul = (v: string) => { film = v; clipa.hidden = false; scris = ""; };
  let scris = "";
  function scrie() {
    const aici = $("#aici"), tr = document.querySelector("#tr")!, m = parcurs(clamp(Math.round(s), 0, LUNGIME)), a = Math.round(E0 + punct(s).y), l = [...LOCURI].reverse().find((x) => s >= x.s - 6) ?? LOCURI[0]!, t = `${sens}|${m}|${a}|${l.nume}|${merge}`; if (t === scris) return; scris = t;
    metri.textContent = metriRo(m); alt.textContent = `${metriRo(a)} altitudine`; sari.hidden = !zone.some(([z]) => z - 8 > m); unde.textContent = l.nume; tr.setAttribute("width", String((m / LUNGIME) * 400)); if (document.activeElement !== glis || merge) glis.value = String(m); glis.setAttribute("aria-valuetext", `${m} metri, ${l.nume}${zona(s) ? ", zonă periculoasă" : ""}`);
    aici.style.left = `${(m / LUNGIME) * 100}%`; const av = avertizare(m); if (risc.textContent !== av) risc.textContent = av; risc.parentElement!.classList.toggle("acum", !!zona(clamp(Math.round(s), 0, LUNGIME)));
    const sec = secunda(clamp(s, 0, LUNGIME)); clipa.href = `${film}?t=${sec}`; clipa.textContent = `Vezi în video, ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
    b.setAttribute("aria-label", merge ? "Oprește-te" : "Pornește"); b.classList.toggle("on", merge); $("#gata").hidden = !laCapat();
  }
  /** La începutul sensului ales. La s = 0 te uiți întâi încotro zice rețeta (cabana, Crucea), altfel înainte. */
  const dinCap = () => { s = inceputul(); prima = true; tinta = null; if (sens > 0) { yaw = reteta.privire[innerWidth < innerHeight ? 0 : 1]; pitch = reteta.privire[2]; } else yaw = pitch = 0; };
  /** Scrie ce ține de sens: titlul, capătul, profilul și butoanele de întors. */
  const scrieSensul = () => {
    const [x, y] = sens > 0 ? reteta.sensuri : [reteta.sensuri[1], reteta.sensuri[0]];
    $("#bucata").textContent = x.bucata; $("#capat").textContent = x.capat; $("#rest").textContent = x.rest; $("#sens").textContent = `${y.verb} de aici`; $("#intoarce").textContent = y.inapoi ?? `${y.verb} înapoi`;
    zone = zoneleTale(); profil(); scris = "";
  };
  scrieSensul();
  const intoarce = () => {
    sens = sens > 0 ? -1 : 1; tinta = null; yaw = pitch = 0; faraHau = false; if (laCapat()) dinCap();
    scrieSensul(); laGazda({ fel: "sens", intors: sens < 0 }); trimis = "";
  };
  $("#sens").onclick = intoarce; $("#intoarce").onclick = () => { intoarce(); porneste_(true); };
  const porneste_ = (v: boolean) => { if (v && laCapat()) dinCap(); merge = v; };
  b.onclick = () => porneste_(!merge);
  vb.onclick = () => { viteza = (viteza + 1) % VITEZE.length; vb.textContent = `${[1, 2, 4][viteza]}×`; vb.setAttribute("aria-label", `Viteza ${[1, 2, 4][viteza]}×`); };
  glis.oninput = () => { tinta = parcurs(+glis.value); }; $("#iar").onclick = () => porneste_(true);
  sari.onclick = () => { const u = zone.find(([z]) => z - 8 > parcurs(s)); if (u) { tinta = parcurs(Math.max(0, u[0] - 6)); yaw = pitch = 0; } };
  $("#drept").onclick = () => { yaw = pitch = 0; faraHau = true; };
  let trimis = "", trimisLa = 0; // ce știe harta
  let atins: { x: number; y: number; id: number } | null = null;
  canvas.onpointerdown = (e) => { atins = { x: e.clientX, y: e.clientY, id: e.pointerId }; canvas.setPointerCapture(e.pointerId); };
  canvas.onpointermove = (e) => { if (!atins || e.pointerId !== atins.id) return; const k = 2.1 / Math.min(innerWidth, innerHeight); yaw += (e.clientX - atins.x) * k; pitch = clamp(pitch + (e.clientY - atins.y) * k, -1.3, 1.2); atins = { x: e.clientX, y: e.clientY, id: e.pointerId }; };
  canvas.onpointerup = canvas.onpointercancel = () => { atins = null; };
  addEventListener("keydown", (e) => { if (e.target instanceof HTMLInputElement) return; if (e.code === "Space" && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); porneste_(!merge); } taste.add(e.code); }); addEventListener("keyup", (e) => taste.delete(e.code)); addEventListener("blur", () => taste.clear());

  // ---------- legătura cu harta ----------
  function spuneHartii(acum: number) {
    if (!gazda || acum - trimisLa < 120) return;
    const m = parcurs(clamp(Math.round(s), 0, LUNGIME)), spre = Math.round((((-(directie + yaw) * 180) / Math.PI) % 360) + 360) % 360, t = `${m}|${Math.round(spre / 3)}`; if (t === trimis) return;
    trimis = t; trimisLa = acum; const p = punct(clamp(s, 0, LUNGIME)), [lon, lat] = inLume(p.x, p.z); laGazda({ fel: "loc", m, lon, lat, spre });
  }
  if (!gazda) puneFilmul(reteta.video);
  if (gazda) {
    document.body.classList.add("incadrat"); $("#inapoi").onclick = () => laGazda({ fel: "inchide" });
    const bh = $("#cuharta"); bh.onclick = () => laGazda({ fel: "harta" });
    addEventListener("message", (e) => { if (e.source !== gazda || e.origin !== location.origin) return; const d = e.data as { fel?: string; m?: number; da?: boolean; video?: string };
      if (d.fel === "mergi" && Number.isFinite(d.m)) { tinta = parcurs(clamp(d.m!, 0, LUNGIME)); yaw = pitch = 0; } else if (d.fel === "harta") bh.setAttribute("aria-pressed", String(!!d.da)); else if (d.fel === "pauza") porneste_(false); else if (d.fel === "film" && d.video?.startsWith("https://")) puneFilmul(d.video); });
    addEventListener("keydown", (e) => { if (e.key === "Escape") laGazda({ fel: "inchide" }); });
  }

  // ---------- desenul ----------
  const val = $("#val"); // până se construiește locul în care ai sărit
  let dpr = Math.min(devicePixelRatio, 1.75);
  const marime = () => { const w = innerWidth, h = innerHeight; r.setPixelRatio(dpr); r.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 74 : 58; cam.updateProjectionMatrix(); }; marime();
  const redim = () => { marime(); r.render(scena, cam); }; addEventListener("resize", redim); // schimbarea mărimii golește imaginea: o desenează pe loc
  const cadru = (dt: number) => {
    const inainte = taste.has("KeyW") || taste.has("ArrowUp"), inapoi = taste.has("KeyS") || taste.has("ArrowDown"); let v = merge || inainte ? VITEZE[viteza]! : 0; if (inapoi) v = -VITEZE[viteza]!;
    if (taste.has("ArrowLeft") || taste.has("KeyA")) yaw += dt * 1.4; if (taste.has("ArrowRight") || taste.has("KeyD")) yaw -= dt * 1.4;
    if (tinta !== null) { const d = tinta - s; if (Math.abs(d) > 25) { s = tinta; prima = true; tinta = null; } else { s += d * (1 - Math.exp(-dt * 8)); if (Math.abs(d) < 0.2) tinta = null; } }
    s = clamp(s + v * dt * sens, sens > 0 ? -9 : 0, LUNGIME); if (laCapat()) merge = false;
    // la început privești cabana sau Crucea; după primii pași, poteca
    if (merge && !atins && sens > 0 && s < 6) { const k = Math.exp(-dt * 1.1); yaw *= k; pitch *= k; }
    flux.pas(); { const [a, b] = flux.stare(24); val.classList.toggle("da", a < b); }
    timp.value += dt; (bolta.material as THREE.ShaderMaterial).uniforms.uT!.value = timp.value; aseaza(dt); scrie(); spuneHartii(performance.now()); r.render(scena, cam);
  };
  if (proba) { Object.assign(globalThis, { __cadru: async (la: number, y = 0, p = 0, inapoi = false) => { if (inapoi !== sens < 0) intoarce(); s = la; yaw = y; pitch = p; prima = true; ultimLoc = -1; cadru(0.016); for (let [a, b] = flux.stare(); a < b; [a, b] = flux.stare()) { flux.pas(40); await new Promise((f) => setTimeout(f, 20)); } prima = true; cadru(0.016); return r.info.render; } }); }
  aseaza(0); await r.compileAsync(scena, cam).catch(() => {}); $("#incarca").classList.add("dus"); document.body.classList.add("gata"); laGazda({ fel: "gata" });
  if (proba) { cadru(0.016); return; }
  // Câte cadre merg: dacă telefonul nu ține, scade întâi rezoluția. Cât stai pe loc, desenează mai rar: cruță bateria și lasă
  // butoanele și harta să răspundă și pe un calculator lent.
  let t0 = performance.now(), n = 0, suma = 0, costul = 16, desenat = false, miscat = t0, stare = "";
  r.setAnimationLoop((t) => {
    const trecut = Math.max(0, t - t0), [a, b] = flux.stare(24), acum = `${s.toFixed(2)}|${yaw.toFixed(3)}|${pitch.toFixed(3)}|${a < b}`;
    if (desenat) { costul += (Math.min(trecut, 3000) - costul) * 0.2; suma += trecut; n++; desenat = false; }
    if (merge || atins || tinta !== null || taste.size || a < b || acum !== stare) { stare = acum; miscat = t; }
    if (t - miscat > 700 && trecut < Math.max(30, costul * 2.5)) return;
    t0 = t; desenat = true; cadru(Math.min(0.1, trecut / 1000));
    if (n >= 90) { const ms = suma / n; if (ms > 24 && dpr > 0.8) { dpr = Math.max(0.8, dpr * 0.85); redim(); } $("#fps").textContent = `${Math.round(1000 / ms)} cadre/s`; n = suma = 0; }
  });
  document.addEventListener("visibilitychange", () => { t0 = performance.now(); n = suma = 0; desenat = false; });
}
void smooth;
porneste().catch((e) => { console.error(e); $("#spune").textContent = "Nu am putut porni scena 3D pe telefonul sau browserul ăsta. " + (e instanceof Error ? e.message : ""); });
