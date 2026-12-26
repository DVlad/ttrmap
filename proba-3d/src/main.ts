import * as THREE from "three";
import { arbori, cabana, iarba, lanturi, marcaje, pietre, stanci } from "./decor";
import { teren, zare } from "./pamant";
import { LOCURI, LUNGIME, PERICULOASE, reteta, secunda } from "./reteta";
import { clamp, cota, E0, expus, inLume, lerp, punct, smooth } from "./teren";

const $ = <T extends HTMLElement>(q: string) => document.querySelector<T>(q)!;
for (const e of document.querySelectorAll<HTMLElement>("[data-t]")) e.textContent = String(reteta[e.dataset.t as "nume"]);
// În aplicația hărții, pagina stă într-un cadru peste hartă: îi spune unde ești și primește de la ea unde să te ducă.
const gazda = parent !== window && new URLSearchParams(location.search).has("harta") ? parent : null, laGazda = (m: Record<string, unknown>) => gazda?.postMessage({ plimbare: reteta.id, ...m }, location.origin);
const proba = (globalThis as { __proba?: boolean }).__proba === true; // la capturi: cadrele se cer din afară

async function porneste() {
  const canvas = $<HTMLCanvasElement>("#c");
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.02; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
  const scena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(62, 1, 0.08, 16000), CEATA = new THREE.Color(0x9fb8d3);
  scena.fog = new THREE.FogExp2(CEATA, 0.00017);
  const spreSoare = new THREE.Vector3(-0.32, 0.8, 0.5).normalize();
  const soare = new THREE.DirectionalLight(0xfff0d8, 3.7), cer = new THREE.HemisphereLight(0xbfd6f2, 0x74804e, 1.95);
  soare.castShadow = true; soare.shadow.mapSize.set(2048, 2048); soare.shadow.bias = -0.0006; soare.shadow.normalBias = 0.06;
  Object.assign(soare.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 220 }); scena.add(soare, soare.target, cer);
  // cerul: senin sus, alburiu la orizont, cu norii din video
  const bolta = new THREE.Mesh(new THREE.SphereGeometry(12000, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { uS: { value: spreSoare }, uT: { value: 0 } },
    vertexShader: "varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: /* glsl */ `varying vec3 d; uniform vec3 uS; uniform float uT;
      float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f *= f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.0), f.x), f.y); }
      float fb(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * n(p); p = p * 2.07 + 13.7; a *= 0.5; } return s; }
      void main(){ vec3 v = normalize(d); float y = max(v.y, 0.0);
        vec3 c = mix(vec3(0.44, 0.56, 0.69), vec3(0.10, 0.25, 0.55), pow(y, 0.55));
        vec2 p = v.xz / (y + 0.16) * 1.25 + uT * 0.002; float a = fb(p + fb(p * 0.6) * 0.8), g = smoothstep(0.50, 0.74, a) * smoothstep(0.0, 0.13, y);
        float b = fb(p + uS.xz * 0.12); vec3 nor = mix(vec3(0.92, 0.93, 0.95), vec3(0.50, 0.54, 0.61), smoothstep(0.50, 0.85, b));
        c = mix(c, nor, g * 0.92); c += vec3(1.0, 0.85, 0.6) * pow(max(dot(v, uS), 0.0), 60.0) * 0.35;
        gl_FragColor = vec4(c, 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n }` })); bolta.frustumCulled = false; bolta.renderOrder = -1; scena.add(bolta);

  const lume = new THREE.Group(), timp = { value: 0 }; scena.add(lume);
  const bara = $("#bara"), spune = $("#spune"), pas = async (k: number, t: string) => { bara.style.width = `${Math.round(k * 100)}%`; spune.textContent = t; await new Promise((f) => setTimeout(f, 0)); };
  let ultim = performance.now();
  for (const k of teren(lume)) if (performance.now() - ultim > 60) { await pas(0.05 + k * 0.45, "Așez relieful"); ultim = performance.now(); }
  await pas(0.52, "Ridic munții din jur"); await zare(lume);
  await pas(0.6, "Așez stâncile"); stanci(lume);
  await pas(0.68, "Presar pietrele pe potecă"); pietre(lume);
  await pas(0.76, "Cresc iarba"); iarba(lume, timp);
  await pas(0.86, "Prind lanțurile"); lanturi(lume); marcaje(lume); if (reteta.cabana) cabana(lume);
  await pas(0.92, "Plantez molizii și larițele"); const cod = arbori(); lume.add(cod.group);
  await pas(0.98, "Gata imediat");

  // ---------- mersul ----------
  const VITEZE = [1.3, 2.6, 5.2]; let s = Number(new URLSearchParams(location.search).get("la")) || -9, viteza = 0, merge = false, yaw = innerWidth < innerHeight ? -1.9 : -2.2, pitch = 0.08, ultimLoc = -1e3, tinta: number | null = null;
  const taste = new Set<string>(), apropiate = lume.userData.apropiate as [THREE.Mesh, number][], uita = new THREE.Vector3(), aEuler = new THREE.Euler(0, 0, 0, "YXZ");
  if (s > 0) yaw = pitch = 0; // continui de unde ai rămas: privești înainte
  const zona = (m: number) => PERICULOASE.find(([a, b]) => m >= a && m <= b);
  let directie = 0, panta = 0, prima = true, spreHau = 0, faraHau = false;
  function aseaza(dt: number) {
    const p = punct(s), a = punct(s + 3), b = punct(s + 8), yo = Math.atan2(-(b.x + a.x - 2 * p.x), -(b.z + a.z - 2 * p.z)), po = Math.atan2(b.y - p.y, 8) * 0.75 - 0.06;
    const k = prima ? 1 : 1 - Math.exp(-dt * 2.6); let d = yo - directie; d -= Math.round(d / 6.28318) * 6.28318; directie += d * k; panta += (po - panta) * k;
    // în zonele expuse privirea alunecă singură spre hău, dacă n-ai cerut să te uiți înainte
    const e = Math.min(expus(s), zona(s) ? 1 : 0); if (e <= 0) faraHau = false; spreHau += ((faraHau ? 0 : e) - spreHau) * (prima ? 1 : 1 - Math.exp(-dt * 1.3));
    const talpa = (cota(p.x, p.z) + cota(p.x + p.tx * 0.5, p.z + p.tz * 0.5) + cota(p.x - p.tx * 0.5, p.z - p.tz * 0.5)) / 3, y = talpa + 1.66 + (merge ? Math.sin(s * 4.4) * 0.018 : 0);
    cam.position.set(p.x, prima ? y : lerp(cam.position.y, y, 1 - Math.exp(-dt * 9)), p.z); cam.quaternion.setFromEuler(aEuler.set(clamp(panta + pitch - 0.24 * spreHau, -1.45, 1.45), directie + yaw - (cam.aspect < 1 ? 0.42 : 0.6) * p.sus * spreHau, 0)); prima = false;
    if (Math.hypot(p.x - uita.x, p.z - uita.z) > 9 || ultimLoc < 0) { uita.set(p.x, 0, p.z); ultimLoc = s < 0 ? 0 : s; cod.place(uita); }
    const q = 1.5, sx = Math.round((p.x + p.tx * 14) / q) * q, sz = Math.round((p.z + p.tz * 14) / q) * q; soare.target.position.set(sx, p.y, sz); soare.position.copy(soare.target.position).addScaledVector(spreSoare, 110); bolta.position.copy(cam.position);
    for (const [m, raza] of apropiate) { const c = m instanceof THREE.InstancedMesh ? m.boundingSphere! : m.geometry.boundingSphere!; m.visible = c.center.distanceTo(cam.position) < raza + c.radius; }
  }

  // ---------- ce e pe ecran ----------
  const metri = $("#metri"), alt = $("#alt"), unde = $("#unde"), clipa = $<HTMLAnchorElement>("#clipa"), b = $("#mers"), sv = $("#profil"), glis = $<HTMLInputElement>("#glis"), vb = $("#viteza");
  { const n = 100, y = Array.from({ length: n + 1 }, (_, i) => punct((i / n) * LUNGIME).y), mi = Math.min(...y), ma = Math.max(...y), f = (i: number) => `${i * 4} ${(44 - ((y[i]! - mi) / (ma - mi)) * 36).toFixed(1)}`, l = y.map((_, i) => f(i)).join("L");
    const cale = `M0 52L${l}L400 52Z`; sv.innerHTML = `<svg viewBox="0 0 400 52" preserveAspectRatio="none" aria-hidden="true"><path d="${cale}" class="tot"/><clipPath id="t"><rect id="tr" width="0" height="52"/></clipPath><path d="${cale}" class="facut" clip-path="url(#t)"/><clipPath id="z">${PERICULOASE.map(([a, b]) => `<rect x="${(a / LUNGIME) * 400}" width="${((b - a) / LUNGIME) * 400}" height="52"/>`).join("")}</clipPath><g clip-path="url(#z)"><path d="${cale}" class="risc"/><path d="${cale}" class="risc facut" clip-path="url(#t)"/></g></svg>`
      + PERICULOASE.map(([a, b]) => `<svg class="semn" style="left:${((a + b) / 2 / LUNGIME) * 100}%" viewBox="0 0 24 22" aria-hidden="true"><use href="#atentie"/></svg>`).join("") + `<i id="aici"></i>`; }
  const risc = $("#risc"), aici = $("#aici"), totRisc = PERICULOASE.reduce((n, [a, b]) => n + b - a, 0);
  /** ce scrie deasupra profilului: ești într-o zonă, urmează una, sau câte sunt cu totul */
  const avertizare = (m: number) => {
    const z = zona(m), u = PERICULOASE.find(([a]) => a > m);
    if (z) return m >= z[1] ? "Zonă periculoasă până aici" : `Zonă periculoasă, încă ${z[1] - m > 10 ? Math.ceil((z[1] - m) / 10) * 10 : z[1] - m} m`;
    if (u && u[0] - m <= 60) return `Zonă periculoasă peste ${Math.max(5, Math.round((u[0] - m) / 10) * 10)} m`;
    return `${PERICULOASE.length} zone periculoase, ${totRisc} m din ${LUNGIME}`;
  };
  const tr = document.querySelector("#tr")!; let scris = "";
  function scrie() {
    const m = clamp(Math.round(s), 0, LUNGIME), a = Math.round(E0 + punct(s).y), l = [...LOCURI].reverse().find((x) => s >= x.s - 6) ?? LOCURI[0]!, t = `${m}|${a}|${l.nume}|${merge}`; if (t === scris) return; scris = t;
    metri.textContent = `${m} m`; alt.textContent = `${a} m altitudine`; unde.textContent = l.nume; tr.setAttribute("width", String((m / LUNGIME) * 400)); if (document.activeElement !== glis || merge) glis.value = String(m); glis.setAttribute("aria-valuetext", `${m} metri, ${l.nume}${zona(m) ? ", zonă periculoasă" : ""}`);
    aici.style.left = `${(m / LUNGIME) * 100}%`; const av = avertizare(m); if (risc.textContent !== av) risc.textContent = av; risc.parentElement!.classList.toggle("acum", !!zona(m));
    const sec = secunda(clamp(s, 0, LUNGIME)); clipa.href = `${reteta.video}?t=${sec}`; clipa.textContent = `Vezi în video, ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
    b.setAttribute("aria-label", merge ? "Oprește-te" : "Pornește la vale"); b.classList.toggle("on", merge); $("#gata").hidden = s < LUNGIME;
  }
  const porneste_ = (v: boolean) => { if (v && s >= LUNGIME) s = -9; merge = v; };
  b.onclick = () => porneste_(!merge);
  vb.onclick = () => { viteza = (viteza + 1) % VITEZE.length; vb.textContent = `${[1, 2, 4][viteza]}×`; vb.setAttribute("aria-label", `Viteza ${[1, 2, 4][viteza]}×`); };
  glis.oninput = () => { tinta = +glis.value; }; $("#iar").onclick = () => { s = -9; yaw = innerWidth < innerHeight ? -1.9 : -2.2; pitch = 0.08; prima = true; porneste_(true); };
  $("#drept").onclick = () => { yaw = pitch = 0; faraHau = true; };
  let atins: { x: number; y: number; id: number } | null = null;
  canvas.onpointerdown = (e) => { atins = { x: e.clientX, y: e.clientY, id: e.pointerId }; canvas.setPointerCapture(e.pointerId); };
  canvas.onpointermove = (e) => { if (!atins || e.pointerId !== atins.id) return; const k = 2.1 / Math.min(innerWidth, innerHeight); yaw += (e.clientX - atins.x) * k; pitch = clamp(pitch + (e.clientY - atins.y) * k, -1.3, 1.2); atins = { x: e.clientX, y: e.clientY, id: e.pointerId }; };
  canvas.onpointerup = canvas.onpointercancel = () => { atins = null; };
  addEventListener("keydown", (e) => { if (e.target instanceof HTMLInputElement) return; if (e.code === "Space" && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); porneste_(!merge); } taste.add(e.code); }); addEventListener("keyup", (e) => taste.delete(e.code)); addEventListener("blur", () => taste.clear());

  // ---------- legătura cu harta ----------
  let trimis = "", trimisLa = 0;
  function spuneHartii(acum: number) {
    if (!gazda || acum - trimisLa < 120) return;
    const m = clamp(Math.round(s), 0, LUNGIME), spre = Math.round((((-(directie + yaw) * 180) / Math.PI) % 360) + 360) % 360, t = `${m}|${Math.round(spre / 3)}`; if (t === trimis) return;
    trimis = t; trimisLa = acum; const p = punct(clamp(s, 0, LUNGIME)), [lon, lat] = inLume(p.x, p.z); laGazda({ fel: "loc", m, lon, lat, spre });
  }
  if (gazda) {
    document.body.classList.add("incadrat"); $("#inapoi").onclick = () => laGazda({ fel: "inchide" });
    const bh = $("#cuharta"); bh.onclick = () => laGazda({ fel: "harta" });
    addEventListener("message", (e) => { if (e.source !== gazda || e.origin !== location.origin) return; const d = e.data as { fel?: string; m?: number; da?: boolean };
      if (d.fel === "mergi" && Number.isFinite(d.m)) { tinta = clamp(d.m!, 0, LUNGIME); yaw = pitch = 0; } else if (d.fel === "harta") bh.setAttribute("aria-pressed", String(!!d.da)); else if (d.fel === "pauza") porneste_(false); });
    addEventListener("keydown", (e) => { if (e.key === "Escape") laGazda({ fel: "inchide" }); });
  }

  // ---------- desenul ----------
  let dpr = Math.min(devicePixelRatio, 1.75);
  const marime = () => { const w = innerWidth, h = innerHeight; r.setPixelRatio(dpr); r.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 74 : 58; cam.updateProjectionMatrix(); }; marime(); addEventListener("resize", marime);
  const cadru = (dt: number) => {
    const inainte = taste.has("KeyW") || taste.has("ArrowUp"), inapoi = taste.has("KeyS") || taste.has("ArrowDown"); let v = merge || inainte ? VITEZE[viteza]! : 0; if (inapoi) v = -VITEZE[viteza]!;
    if (taste.has("ArrowLeft") || taste.has("KeyA")) yaw += dt * 1.4; if (taste.has("ArrowRight") || taste.has("KeyD")) yaw -= dt * 1.4;
    if (tinta !== null) { const d = tinta - s; if (Math.abs(d) > 25) { s = tinta; prima = true; tinta = null; } else { s += d * (1 - Math.exp(-dt * 8)); if (Math.abs(d) < 0.2) tinta = null; } }
    s = clamp(s + v * dt, -9, LUNGIME); if (s >= LUNGIME) merge = false;
    // la început privești cabana și valea; după primii pași, poteca
    if (merge && !atins && s < 6) { const k = Math.exp(-dt * 1.1); yaw *= k; pitch *= k; }
    timp.value += dt; (bolta.material as THREE.ShaderMaterial).uniforms.uT!.value = timp.value; aseaza(dt); scrie(); spuneHartii(performance.now()); r.render(scena, cam);
  };
  if (proba) { Object.assign(globalThis, { __cadru: (la: number, y = 0, p = 0) => { s = la; yaw = y; pitch = p; prima = true; ultimLoc = -1; cadru(0.016); return r.info.render; } }); }
  aseaza(0); await r.compileAsync(scena, cam).catch(() => {}); $("#incarca").classList.add("dus"); document.body.classList.add("gata"); laGazda({ fel: "gata" });
  if (proba) { cadru(0.016); return; }
  // câte cadre merg: dacă telefonul nu ține, scade întâi rezoluția
  let t0 = performance.now(), n = 0, de = t0;
  r.setAnimationLoop((t) => { const dt = Math.min(0.1, Math.max(0, (t - t0) / 1000)); t0 = t; cadru(dt); if (++n === 90) { const ms = (t - de) / n; if (ms > 24 && dpr > 0.8) { dpr = Math.max(0.8, dpr * 0.85); marime(); } $("#fps").textContent = `${Math.round(1000 / ms)} cadre/s`; n = 0; de = t; } });
  document.addEventListener("visibilitychange", () => { t0 = de = performance.now(); n = 0; });
}
void smooth;
porneste().catch((e) => { console.error(e); $("#spune").textContent = "Nu am putut porni scena 3D pe telefonul sau browserul ăsta. " + (e instanceof Error ? e.message : ""); });
