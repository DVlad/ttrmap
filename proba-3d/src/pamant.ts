// Plasa terenului și materialul ei: iarbă, potecă cu pietriș, stâncă de calcar și pământ, desenate în shader.
import * as THREE from "three";
import { seeded } from "@/three/seeded";
import { BLOC, FASII, type Plasa } from "./felii";
import type { Cerere } from "./flux";
import { COVOR, FAGI, PRIMAVARA, uscat } from "./primavara";
import { JNEPENI, LUMINA, MOLIDIS, reteta, SIST, TURNURI, VREME } from "./reteta";
import { clamp, CU_PIATRA, departe, FAR, NEAR, SAT, stinge, toamnaLa, zgomot } from "./teren";

export const zgomotTex = (() => {
  // R: zgomot lin; G: celule (pietriș); B: zgomot mărunt; se repetă
  const N = 256, d = new Uint8Array(N * N * 4), per = (x: number, y: number, k: number, o: number) => {
    const f = (a: number, b: number) => zgomot((((a % k) + k) % k) + o, (((b % k) + k) % k) + o); // colțuri care se repetă
    const p = (x / N) * k, q = (y / N) * k, i = Math.floor(p), j = Math.floor(q); let u = p - i, v = q - j; u *= u * (3 - 2 * u); v *= v * (3 - 2 * v);
    return (f(i, j) * (1 - u) + f(i + 1, j) * u) * (1 - v) + (f(i, j + 1) * (1 - u) + f(i + 1, j + 1) * u) * v;
  };
  const C = 18, sorti = seeded(19), pt = Array.from({ length: C * C }, () => [0.06 + 0.88 * sorti(), 0.06 + 0.88 * sorti(), sorti()]);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const o = (y * N + x) * 4, g = (k: number, s: number) => per(x, y, k, s);
    d[o] = clamp(128 + 127 * (g(4, 0.37) * 0.55 + g(9, 5.37) * 0.3 + g(21, 9.37) * 0.25) * 1.5, 0, 255);
    d[o + 2] = clamp(128 + 127 * (g(32, 3.37) * 0.5 + g(64, 7.37) * 0.35 + g(128, 1.37) * 0.3) * 1.5, 0, 255);
    const p = (x / N) * C, q = (y / N) * C, i = Math.floor(p), j = Math.floor(q); let a = 9, b = 9, id = 0;
    for (let m = -1; m < 2; m++) for (let n = -1; n < 2; n++) { const c = pt[((j + m + C) % C) * C + ((i + n + C) % C)]!, e = Math.hypot(i + n + c[0]! - p, j + m + c[1]! - q); if (e < a) { b = a; a = e; id = c[2]!; } else if (e < b) b = e; }
    d[o + 1] = clamp((b - a) * 330, 0, 255); d[o + 3] = 60 + id * 195;
  }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
})();

// calcarul e în straturi: desenul e turtit pe verticală; la conglomerat nu, altfel pereții înalți ies dungați
const [VMARE, VMIC] = LUMINA.straturi < 0.5 ? ["vec2(0.083, 0.047)", "vec2(0.37, 0.21)"] : ["vec2(0.11, 0.17)", "vec2(0.55, 0.9)"];
const CULORI = /* glsl */ `
vec3 relief(vec3 n, vec3 v, float h0, float hx, float hy) { vec3 dx = dFdx(v), dy = dFdy(v), r1 = cross(dy, n), r2 = cross(n, dx); float det = dot(dx, r1); return normalize(abs(det) * n + sign(det) * ((hx - h0) * r1 + (hy - h0) * r2)); }
vec3 stancaC(vec3 p, vec3 n, sampler2D z) {
  vec3 w = pow(abs(n), vec3(3.0)); w /= w.x + w.y + w.z;
  vec4 mare = texture2D(z, p.zy * ${VMARE}) * w.x + texture2D(z, p.xz * 0.12) * w.y + texture2D(z, p.xy * ${VMARE}) * w.z;
  vec4 mic = texture2D(z, p.zy * ${VMIC}) * w.x + texture2D(z, p.xz * 0.6) * w.y + texture2D(z, p.xy * ${VMIC}) * w.z;
  float crap = smoothstep(0.0, 0.16, abs(mare.r - 0.5)) * 0.5 + 0.5;
  vec3 c = mix(vec3(0.125, 0.125, 0.12), vec3(0.43, 0.42, 0.39), mic.r * 0.6 + mare.b * 0.4);
  c = mix(c, vec3(0.35, 0.285, 0.21), smoothstep(0.55, 0.8, mare.r) * 0.45);           // pete ruginii
  c = mix(c, vec3(0.17, 0.175, 0.16), smoothstep(0.62, 0.85, mic.b) * 0.5);            // licheni închiși
  // pete și scurgeri mari, ca desenul să nu se repete pe pereții de departe
  vec2 lat = vec2(p.x + p.z, p.y); vec4 larg = texture2D(z, lat * vec2(0.019, 0.0061)), curg = texture2D(z, lat * vec2(0.067, 0.009) + 0.37), strat = texture2D(z, vec2(lat.x * 0.004, p.y * 0.031 + larg.r * 0.06));
  float ab = smoothstep(0.85, 0.5, abs(n.y)); c *= mix(1.0, mix(0.58, 1.12, larg.r) * mix(0.72, 1.08, smoothstep(0.35, 0.6, curg.r)) * mix(1.0, mix(0.78, 1.05, smoothstep(0.38, 0.5, strat.r)), ${LUMINA.straturi.toFixed(2)}), ab);
  float fis = smoothstep(0.0, 0.11, texture2D(z, (abs(n.y) > 0.6 ? p.xz : lat) * 0.13 + 0.1).g); c *= mix(1.0, 0.7 + 0.3 * fis, smoothstep(0.45, 0.6, mare.b * 0.5 + larg.b * 0.5));
${SIST ? "  c = mix(c, vec3(0.31, 0.303, 0.28) * (0.7 + 0.6 * mic.b), 0.55); c = mix(c, vec3(0.33, 0.335, 0.19), smoothstep(0.56, 0.74, texture2D(z, (p.xz + p.y * 0.6) * 0.31).r * 0.6 + mic.r * 0.4) * 0.45); // licheni gălbui\n" : ""}  return c * mix(0.62, 1.0, crap) * (0.8 + 0.4 * mic.b) * ${(0.84 * LUMINA.piatra).toFixed(3)}${VREME.nori > 0 ? " * vec3(1.06, 1.0, 0.90)" : ""};
}`;

/** Iarba de toamnă ține doar de la o cotă în sus. */
const SUS = VREME.verde ? ` * smoothstep(${VREME.verde[1].toFixed(1)}, ${VREME.verde[0].toFixed(1)}, vW.y + (texture2D(uZ, vW.xz * 0.043).r - 0.5) * 170.0 + (texture2D(uZ, vW.xz * 0.37).b - 0.5) * 130.0)` : "";
/** Cât de deschisă poate fi iarba din poza din satelit, ca să nu treacă drept stâncă. */
const CEL_MULT = VREME.verde ? `mix(vec3(0.20, 0.235, 0.085), vec3(0.30, 0.235, 0.13), 1.0${SUS})` : VREME.stins ? "vec3(0.30, 0.235, 0.135)" : "vec3(0.30, 0.225, 0.095)";
/** Limbi de zăpadă pe versanți: fâșii care coboară pe văiugi, mai rare spre vale. */
/** Peretele de granit din fundul văii (`granit`): coaste și jgheaburi care coboară pe fața muntelui, cu lumina din poza din satelit, zăpadă pe ce e mai puțin abrupt, sus. */
const GRANIT = reteta.granit ? `{ float dinc = smoothstep(-250.0, 250.0, (vW.x - ${reteta.granit[0].toFixed(1)}) * ${Math.sin((reteta.granit[2] * Math.PI) / 180).toFixed(4)} - (vW.z - ${reteta.granit[1].toFixed(1)}) * ${Math.cos((reteta.granit[2] * Math.PI) / 180).toFixed(4)});
  if (dinc > 0.0) { float ex = smoothstep(0.35, 0.65, abs(nn.x) / (abs(nn.x) + abs(nn.z) + 1e-4)), lum = dot(poza, vec3(0.3, 0.59, 0.11));
  #define FATA(k, v) mix(texture2D(uZ, vec2(vW.x * k, vW.y * v)), texture2D(uZ, vec2(vW.z * k + 0.37, vW.y * v)), ex)
  vec4 g1 = FATA(0.0019, 0.0005), g2 = FATA(0.0071, 0.0021), g3 = FATA(0.026, 0.011), g4 = texture2D(uZ, vW.xz * 0.0013 + 0.2);
  float coasta = g1.r * 0.34 + g2.r * 0.36 + g3.b * 0.30, sus = smoothstep(500.0, 1000.0, vW.y);
  vec3 st = mix(vec3(0.055, 0.052, 0.050), vec3(0.235, 0.222, 0.208), smoothstep(0.32, 0.64, coasta)) * mix(vec3(0.95, 0.99, 1.05), vec3(1.08, 0.99, 0.90), g4.r) * clamp(0.62 + 1.5 * lum, 0.6, 1.25);
  float verde = smoothstep(0.98, 1.16, poza.g / max(poza.r, 0.004)) * (1.0 - sus);
  diffuseColor.rgb = mix(diffuseColor.rgb, st, dinc * mix(1.0, 0.25, verde));
  float nea = smoothstep(0.0, 0.10, g2.g * 0.40 + g4.b * 0.30 + g1.b * 0.30 + 0.30 * (nn.y - 0.72) + 0.13 * smoothstep(${reteta.granit[3].toFixed(1)}, ${(reteta.granit[3] + 1100).toFixed(1)}, vW.y) - 0.545) * smoothstep(${(reteta.granit[3] - 250).toFixed(1)}, ${(reteta.granit[3] + 150).toFixed(1)}, vW.y);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.84, 0.91), dinc * nea * 0.95); } }` : "";
const LIMBI = VREME.limbi ? `{ vec3 nl = normalize(vN); float ex = smoothstep(0.35, 0.65, abs(nl.x) / (abs(nl.x) + abs(nl.z) + 1e-4)); vec4 l1 = texture2D(uZ, vec2(vW.x * 0.0105, vW.y * 0.0016 + 0.21)), l2 = texture2D(uZ, vec2(vW.z * 0.0105 + 0.4, vW.y * 0.0016)), l3 = texture2D(uZ, vW.xz * 0.0031 + 0.6), l4 = texture2D(uZ, vW.xz * 0.031);
  float lb = mix(l1.r * 0.62 + l1.b * 0.3, l2.r * 0.62 + l2.b * 0.3, ex) + (l4.r - 0.5) * 0.16 + (l3.r - 0.5) * 0.35, prag = ${(0.75 - 0.3 * VREME.limbi[1]).toFixed(3)} + 0.3 * smoothstep(${(VREME.limbi[0] + 110).toFixed(1)}, ${VREME.limbi[0].toFixed(1)}, vW.y);
  LIMBA = mix(LIMBA, vec3(0.70, 0.74, 0.80), smoothstep(prag, prag + 0.035, lb) * smoothstep(0.985, 0.955, nl.y) * DEPARTE); }` : "";
/** Petice de zăpadă puse la locul lor, cu marginea ruptă. */
const PETICE = reteta.peticeZapada ? `{ float pz = -9.0; ${reteta.peticeZapada.map(([x, z, a, b, rot]) => { const c = Math.cos((rot * Math.PI) / 180).toFixed(4), s = Math.sin((rot * Math.PI) / 180).toFixed(4); return `pz = max(pz, 1.0 - length((mat2(${c}, -(${s}), ${s}, ${c}) * (vW.xz - vec2(${x.toFixed(1)}, ${z.toFixed(1)}))) / vec2(${a.toFixed(1)}, ${b.toFixed(1)}))); `; }).join("")}
  vec4 p1 = texture2D(uZ, vW.xz * 0.031), p2 = texture2D(uZ, vW.xz * 0.21); pz += (p1.r - 0.5) * 0.8 + (p2.b - 0.5) * 0.3; LIMBA = mix(LIMBA, vec3(0.72, 0.76, 0.82) * (0.88 + 0.24 * p2.r), smoothstep(0.0, 0.07, pz)); }` : "";
/** Lespezile netede din chei: cenușii, spălate de apă, cu dungi care curg. */
const NETED = /* glsl */ `
vec3 netedC(vec3 p, sampler2D z) { float d = texture2D(z, vec2(p.x + p.z, p.y * 0.12) * 0.11).r, g = texture2D(z, (p.xz + p.y) * 0.7).b, c = texture2D(z, vec2(p.x - p.z, p.y) * 0.05 + 0.2).r;
  return mix(mix(vec3(0.19, 0.19, 0.18), vec3(0.38, 0.375, 0.35), d), vec3(0.135, 0.13, 0.11), smoothstep(0.5, 0.72, c) * 0.65) * (0.82 + 0.34 * g) * mix(0.72, 1.0, smoothstep(0.0, 0.1, texture2D(z, vec2(p.x + p.z, p.y * 1.7) * 0.055).g)) * ${LUMINA.piatra.toFixed(2)}; }`;

/** Cât scade verdele de primăvară în poienile din `uscatLa`, ca adaos la o sumă din GLSL. */
export const uscatLa = (xz: string, semn = "-") => (VREME.uscatLa ?? []).map(([x, z, r, k]) => ` ${semn} ${k.toFixed(2)} * smoothstep(${r.toFixed(1)}, ${(r * 0.7).toFixed(1)}, distance(${xz}, vec2(${x.toFixed(1)}, ${z.toFixed(1)})))`).join("");
/** Stânca, pentru blocuri: aceeași culoare ca la zi în teren, cu iarbă pe polițe; `neted` = lespezile din chei, `muschi` = blocurile din pădure. */
export function materialStanca(iarba = 1, fel: "neted" | "muschi" | "nins" | "galeti" | "perete" | "creasta" | "" = "") {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.95 });
  m.onBeforeCompile = (s) => {
    s.uniforms.uZ = { value: zgomotTex };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vW; varying vec3 vN;")
      .replace("#include <project_vertex>", `#include <project_vertex>
        #ifdef USE_INSTANCING
          vW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz; vN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal);
        #else
          vW = (modelMatrix * vec4(transformed, 1.0)).xyz; vN = normalize(mat3(modelMatrix) * objectNormal);
        #endif`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vW; varying vec3 vN; uniform sampler2D uZ;\n${CULORI}${NETED}`)
      .replace("#include <color_fragment>", `#include <color_fragment>
        vec3 nn = normalize(vN); diffuseColor.rgb *= ${fel === "neted" ? "netedC(vW, uZ)" : "stancaC(vW, nn, uZ) * 1.02"};
        ${fel === "muschi" ? `diffuseColor.rgb = mix(diffuseColor.rgb * ${VREME.verdeJos ? "0.36, vec3(0.045, 0.064, 0.016)" : "0.8, vec3(0.085, 0.13, 0.03)"} * (0.6 + 0.9 * texture2D(uZ, vW.xz * 0.8 + vW.y).b), smoothstep(0.05, 0.6, nn.y + (texture2D(uZ, vW.xz * 0.3 + vW.y * 0.2).r - 0.5) * 1.5) * 0.92);` : ""}
        float prins = smoothstep(${fel === "perete" ? "0.52, 0.74" : fel === "creasta" ? "0.86, 0.95" : "0.72, 0.9"}, nn.y + (texture2D(uZ, vW.xz * 0.21).r - 0.5) * 0.7) * ${iarba.toFixed(2)};
        diffuseColor.rgb = mix(diffuseColor.rgb, ${fel === "creasta" ? "mix(vec3(0.165, 0.118, 0.05), vec3(0.33, 0.25, 0.125), texture2D(uZ, vW.xz * 0.31).r)" : PRIMAVARA ? "vec3(0.10, 0.115, 0.035)" : VREME.verdeJos && fel === "muschi" ? "vec3(0.040, 0.054, 0.016)" : VREME.toamna > 0 ? (VREME.verde ? `mix(vec3(0.075, 0.095, 0.03), vec3(0.16, 0.115, 0.032), 1.0${SUS})` : "vec3(0.16, 0.115, 0.032)") : "vec3(0.075, 0.095, 0.03)"} * (0.6 + 0.8 * texture2D(uZ, vW.xz * 0.9).b), prins);${VREME.stins ? ` { vec3 sc = diffuseColor.rgb;${stinge("sc", SUS)} diffuseColor.rgb = mix(diffuseColor.rgb, sc, prins); }` : ""}
        ${fel === "galeti" ? `{ // conglomerat văzut de aproape: pietre rotunde, albicioase și cafenii, prinse într-un nisip mai închis
          vec4 g1 = texture2D(uZ, vFa * 0.105), g2 = texture2D(uZ, vFa * 0.23 + 0.31), g3 = texture2D(uZ, vFa * 0.47 + 0.6), gr = texture2D(uZ, vFa * 0.9), gm = texture2D(uZ, vFa * 0.05 + 0.1);
          vec3 cg = mix(vec3(0.125, 0.105, 0.078), vec3(0.235, 0.205, 0.160), gr.b * 0.7 + gm.r * 0.3);
          cg = mix(cg, mix(vec3(0.17, 0.158, 0.138), vec3(0.40, 0.38, 0.34), fract(g3.a * 7.7)) * (0.8 + 0.35 * gr.b), smoothstep(0.14, 0.30, g3.g) * step(0.45, g3.a));
          cg = mix(cg, mix(vec3(0.18, 0.165, 0.142), vec3(0.45, 0.43, 0.385), fract(g2.a * 5.3)) * (0.8 + 0.35 * gr.b), smoothstep(0.20, 0.32, g2.g) * step(0.5, g2.a));
          cg = mix(cg, mix(vec3(0.20, 0.188, 0.165), vec3(0.47, 0.45, 0.41), fract(g1.a * 5.7)) * (0.8 + 0.35 * gr.b), smoothstep(0.24, 0.33, g1.g) * step(0.62, g1.a));
          diffuseColor.rgb = mix(cg * vColor.rgb * mix(0.8, 1.1, gm.r), diffuseColor.rgb, prins); }` : ""}
        ${fel === "nins" ? "{ float zp = smoothstep(0.42, 0.62, nn.y * 0.85 + (texture2D(uZ, vW.xz * 0.11 + vW.y * 0.05).r - 0.5) * 0.9 + (texture2D(uZ, vW.xz * 0.6 + vW.y * 0.3).b - 0.5) * 0.35); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.66, 0.72), zp); }" : ""}`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        ${fel === "perete" || fel === "galeti" ? `// peretele are locul lui pe față (aFa: metri de-a lungul lui și în sus), ca asprimea să nu iasă întinsă; muchiile rămân tăioase
        #define HS(p) (${fel === "galeti" ? "texture2D(uZ, (p) * 0.105).g * 0.07 + texture2D(uZ, (p) * 0.23 + 0.31).g * 0.035 + texture2D(uZ, (p) * 0.9).b * 0.014" : "texture2D(uZ, (p) * 0.37).b * 0.055 + texture2D(uZ, (p) * vec2(0.17, 0.09)).r * 0.14 + texture2D(uZ, (p) * vec2(0.16, 0.1) + 0.2).g * 0.05"})
        normal = normalize(mix(normal, normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))), ${fel === "galeti" ? "0.2" : "0.5"}));` : SIST ? `// lespezi de șist: asprime mică, așezată pe fața pietrei, ca să nu iasă dungi pieziș
        #define HF(p) (abs(nn.y) > 0.6 ? (p).xz : abs(nn.x) > abs(nn.z) ? (p).zy : (p).xy)
        #define HS(p) (texture2D(uZ, HF(p) * 0.55).b * 0.014 + texture2D(uZ, HF(p) * 0.14 + 0.3).r * 0.07)` : fel === "creasta" ? `// calcar rupt: asprimea stă pe fața pietrei
        #define HF(p) (abs(nn.y) > 0.6 ? (p).xz : abs(nn.x) > abs(nn.z) ? (p).zy : (p).xy)
        #define HS(p) (texture2D(uZ, HF(p) * 0.8).b * 0.03 + texture2D(uZ, HF(p) * 0.13).r * 0.16)`: LUMINA.straturi < 0.5 ? `// conglomerat: pietre rotunde prinse în stâncă, nu straturi
        #define HF(p) (nn.y > 0.6 || nn.y < -0.6 ? (p).xz : abs(nn.x) > abs(nn.z) ? (p).zy : (p).xy)
        #define HS(p) (texture2D(uZ, HF(p) * 0.5).g * 0.022 + texture2D(uZ, HF(p) * 0.4).b * 0.05 + texture2D(uZ, HF(p) * 0.12).r * 0.2)` : `#define HS(p) (texture2D(uZ, (p).xz * 0.45 + (p).y * vec2(0.37, 0.61)).b * 0.035 + texture2D(uZ, (p).xy * 0.13 + (p).z * 0.09).r * 0.22)`}
        ${fel === "perete" || fel === "galeti" ? "normal = relief(normal, vViewPosition, HS(vFa), HS(vFa + dFdx(vFa)), HS(vFa + dFdy(vFa)));" : "normal = relief(normal, vViewPosition, HS(vW), HS(vW + dFdx(vW)), HS(vW + dFdy(vW)));"}`);
    if (fel === "perete" || fel === "galeti") { s.vertexShader = s.vertexShader.replace("varying vec3 vW;", "attribute vec2 aFa; varying vec2 vFa; varying vec3 vW;").replace("#include <project_vertex>", "#include <project_vertex>\nvFa = aFa;"); s.fragmentShader = s.fragmentShader.replace("varying vec3 vW;", "varying vec2 vFa; varying vec3 vW;"); }
  };
  m.customProgramCacheKey = () => `stanca${iarba}${fel}`;
  return m;
}

const [NEGRU, NEGRU_JOS] = reteta.pamantNegru ?? [0, 0];
/** Terenul apropiat. aSp = (potecă, stâncă, pământ, pietriș), aSq = (frunze moarte, albie, lespede netedă, pământ galben). */
export function materialPamant() {
  const m = new THREE.MeshStandardMaterial({ roughness: 1 });
  m.onBeforeCompile = (s) => {
    s.uniforms.uZ = { value: zgomotTex };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aSp; attribute vec4 aSq; varying vec4 vSp; varying vec4 vSq; varying vec3 vW; varying vec3 vN;")
      .replace("#include <project_vertex>", "#include <project_vertex>\nvSp = aSp; vSq = aSq; vW = (modelMatrix * vec4(transformed, 1.0)).xyz; vN = objectNormal;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec4 vSp; varying vec4 vSq; varying vec3 vW; varying vec3 vN; uniform sampler2D uZ; vec2 gK;\n// pe maluri abrupte desenul se așază pe fața lor, altfel iese întins\nvec2 fata(vec3 p) { vec3 a = abs(normalize(vN)); return a.y > 0.62 ? p.xz : a.x > a.z ? p.zy : p.xy; }\nfloat HP(vec3 p) { vec2 q = fata(p); float c = texture2D(uZ, q * 1.9).b; return mix(c * 0.02, texture2D(uZ, q * 0.62).g * 0.006 + texture2D(uZ, q * 0.23 + 0.4).g * 0.009 + c * 0.012, gK.x) + gK.y * (texture2D(uZ, q * 0.31).b * 0.045 + texture2D(uZ, q * 0.09).r * 0.2); }\n${FAGI}${CULORI}${NETED}`)
      .replace("#include <color_fragment>", `#include <color_fragment>
        vec2 q = fata(vW); vec4 a = texture2D(uZ, q * 0.31), b = texture2D(uZ, vW.xz * 0.037), c = texture2D(uZ, q * 1.9), e = texture2D(uZ, vW.xz * 0.011 + 0.3);
        vec4 pp = texture2D(uZ, q * 0.62), pm = texture2D(uZ, q * 0.23 + 0.4);${SIST ? "\n        // pe versanții de peste vale desenul mărunt s-ar vedea repetat, ca o catifea reiată: de departe rămâne cel mare\n        float dep = smoothstep(30.0, 120.0, length(vViewPosition)) * 0.88; vec2 qd = mat2(0.79, 0.61, -0.61, 0.79) * q; a = mix(a, texture2D(uZ, qd * 0.071), dep); pp = mix(pp, texture2D(uZ, qd * 0.113 + 0.3), dep); pm = mix(pm, texture2D(uZ, qd * 0.052 + 0.6), dep);" : ""}
        float fir = 0.5 + 0.5 * c.b;
        vec3 iarba = mix(vec3(0.075, 0.115, 0.028), vec3(0.165, 0.185, 0.055), b.r * 0.7 + a.r * 0.4 - 0.1);
        iarba = mix(iarba, vec3(0.23, 0.195, 0.09), smoothstep(0.56, 0.8, a.b * 0.5 + b.b * 0.6) * 0.5) * (0.55 + 0.75 * fir * a.b * 1.5) * mix(0.62, 1.12, smoothstep(0.3, 0.7, e.r * 0.6 + b.b * 0.4));
        ${VREME.toamna > 0 ? `{ // iarbă de toamnă: ocru, cu pete mai verzi, și verde crud pe unde se calcă
          vec3 uscata = mix(vec3(0.165, 0.112, 0.034), vec3(0.345, 0.258, 0.105), b.r * 0.55 + a.r * 0.45); uscata = mix(uscata, vec3(0.135, 0.130, 0.040), smoothstep(0.46, 0.68, e.r * 0.55 + b.b * 0.45) * 0.7);
          uscata = mix(uscata, vec3(0.150, 0.150, 0.046), smoothstep(0.08, 0.28, vSp.x) * ${SIST ? "0.0); uscata = mix(uscata, vec3(0.37, 0.30, 0.135), smoothstep(0.03, 0.14, vSp.x) * 0.8" : "0.7"}); iarba = mix(iarba, uscata * (0.6 + 0.8 * fir * a.b), ${uscat(VREME.toamna, "vW.y")}${VREME.verdeJos ? ` * (1.0 - 0.92 * smoothstep(0.25, 0.7, 0.86 * smoothstep(${VREME.verdeJos[0].toFixed(1)}, ${VREME.verdeJos[1].toFixed(1)}, vW.y)${uscatLa("vW.xz")} + (e.r - 0.5) * 0.9 + (b.b - 0.5) * 0.5))` : ""}${SUS});${stinge("iarba", SUS)}${VREME.stins ? " iarba *= mix(vec3(1.06, 1.05, 1.08), vec3(0.70, 0.84, 0.58), smoothstep(0.44, 0.60, e.r * 0.5 + b.b * 0.25 + a.r * 0.25));" : ""} }` : ""}
        ${VREME.pal ? `iarba = mix(iarba, dot(iarba, vec3(0.3, 0.59, 0.11)) * mix(vec3(1.08, 1.04, 0.52), vec3(1.18, 1.02, 0.57), smoothstep(0.38, 0.6, e.r)), ${VREME.pal.toFixed(2)});` : ""}
        vec3 pam = mix(vec3(0.25, 0.175, 0.11), vec3(0.42, 0.32, 0.215), a.r) * (0.75 + 0.5 * c.b);
        ${VREME.toamna > 0 && !VREME.prafVara ? "pam = mix(vec3(0.135, 0.090, 0.052), vec3(0.26, 0.185, 0.112), a.r) * (0.75 + 0.5 * c.b); pam = mix(pam, iarba, smoothstep(0.42, 0.6, a.b * 0.5 + b.b * 0.5) * 0.7);" : ""}${SIST ? " pam *= vec3(0.96, 1.08, 1.12);" : ""}
        ${MOLIDIS ? "pam = mix(vec3(0.085, 0.058, 0.036), vec3(0.205, 0.142, 0.088), a.r) * (0.75 + 0.5 * c.b); pam = mix(pam, iarba * 0.8, smoothstep(0.5, 0.66, a.b * 0.5 + b.b * 0.5) * 0.6);" : ""}
        // poteca: praf bej, pietricele în două mărimi
        vec3 praf = mix(vec3(0.255, 0.21, 0.155), vec3(0.42, 0.355, 0.275), a.r * 0.6 + c.b * 0.4);
        ${VREME.toamna > 0 && !VREME.prafVara ? "praf = mix(vec3(0.115, 0.080, 0.050), vec3(0.235, 0.172, 0.112), a.r * 0.6 + c.b * 0.4); // pământ de munte, maroniu" : ""}
        ${MOLIDIS ? "praf = mix(vec3(0.095, 0.066, 0.043), vec3(0.215, 0.155, 0.102), a.r * 0.6 + c.b * 0.4); // ace călcate" : ""}
        vec3 pietre = mix(vec3(0.27, 0.245, 0.21), vec3(0.54, 0.495, 0.43) * ${LUMINA.pietris.toFixed(2)}, pp.a);
        float p1 = smoothstep(0.10, 0.45, pp.g) * smoothstep(1.12 - vSp.w * 0.62, 1.16 - vSp.w * 0.62, pp.a + a.r * 0.35 - 0.12), p2 = smoothstep(0.12, 0.5, pm.g) * smoothstep(1.12 - vSp.w * 0.4, 1.16 - vSp.w * 0.4, pm.a + a.b * 0.3 - 0.1);
        vec3 drum = mix(praf * (0.86 + 0.28 * c.r), pietre, p1 * 0.85); drum = mix(drum, mix(vec3(0.30, 0.28, 0.25), vec3(0.53, 0.50, 0.45) * ${LUMINA.pietris.toFixed(2)}, pm.a), p2);
        float mg = (a.b - 0.5) * 0.9 + (c.r - 0.5) * 0.35;
        float kP = smoothstep(0.35, 0.65, vSp.x + mg), kS = smoothstep(0.38, 0.62, vSp.y + mg * 0.8), kM = smoothstep(0.35, 0.65, vSp.z + mg);
        // pe jos în pădure: frunze de fag și ace, bucată cu bucată
        vec4 fz = texture2D(uZ, q * 1.35 + 0.17); float kF = smoothstep(0.3, 0.7, vSq.x + mg * 0.8), kA = smoothstep(0.35, 0.65, vSq.y + mg * 0.7), kN = smoothstep(0.35, 0.65, vSq.z + mg * 0.5), kG = ${VREME.zapada ? "0.0" : "smoothstep(0.35, 0.65, vSq.w + mg)"};
        vec4 fy = texture2D(uZ, mat2(0.8, 0.6, -0.6, 0.8) * q * 1.9 + 0.43); float fu = clamp(fz.a * 0.55 + fy.a * 0.75 - 0.25, 0.0, 1.0);
        vec3 frunze = mix(vec3(0.06, 0.046, 0.031), vec3(0.235, 0.158, 0.092), fu * fu) * (0.62 + 0.7 * a.b) * mix(0.8, 1.1, b.r);
        frunze = mix(frunze, vec3(0.07, 0.09, 0.025), smoothstep(0.62, 0.78, b.b * 0.6 + a.r * 0.5) * 0.55);
        ${JNEPENI < Infinity ? `frunze = mix(frunze, mix(vec3(0.022, 0.034, 0.014), vec3(0.06, 0.072, 0.026), a.b) * (0.6 + 0.8 * c.b), ${NEGRU ? `smoothstep(${(NEGRU - 260).toFixed(1)}, ${(NEGRU - 130).toFixed(1)}, vW.y)` : "1.0"});` : ""}
        ${reteta.inierbat ? "frunze = mix(frunze * vec3(0.92, 0.97, 1.0), vec3(0.05, 0.078, 0.02) * (0.6 + 0.9 * c.b), smoothstep(0.44, 0.60, b.r * 0.55 + e.r * 0.3 + a.b * 0.15) * 0.8); // măcriș și lăstari printre frunze" : ""}
        ${MOLIDIS ? "frunze = mix(frunze, vec3(0.06, 0.095, 0.02) * (0.6 + 0.8 * c.b), smoothstep(0.42, 0.62, b.r * 0.55 + e.r * 0.45) * smoothstep(0.35, 0.6, a.b) * 0.8); // mușchi și măcriș\n        frunze = mix(frunze, mix(vec3(0.018, 0.032, 0.013), vec3(0.04, 0.062, 0.022), a.b), smoothstep(55.0, 130.0, length(vViewPosition))); // de departe se văd coroanele, nu pământul" : ""}
        ${COVOR}
        vec3 galben = mix(vec3(0.24, 0.17, 0.09), vec3(0.42, 0.32, 0.18), a.r) * (0.7 + 0.6 * c.b) * mix(0.75, 1.1, b.r) * mix(0.8, 1.1, texture2D(uZ, vec2(vW.x + vW.z, vW.y * 0.1) * 0.35).b);
        vec3 prund = mix(vec3(0.165, 0.155, 0.135), mix(vec3(0.20, 0.195, 0.175), vec3(0.43, 0.42, 0.385), pm.a), smoothstep(0.04, 0.34, pm.g) * 0.8 + 0.1); prund = mix(prund, vec3(0.36, 0.35, 0.32) * (0.5 + 0.75 * pp.a), smoothstep(0.1, 0.42, pp.g) * 0.6) * (0.75 + 0.5 * b.r);
        ${SIST ? `{ // grohotiș de șist: lespezi cenușii de toate mărimile, cu goluri întunecate între ele; poteca e praf deschis cu pietre
          vec4 s2 = texture2D(uZ, q * 0.125 + 0.7);
          #define LES(t, jos, sus) mix(vec3(0.115, 0.11, 0.10), vec3(0.36, 0.35, 0.325), (t).a) * (0.66 + 0.68 * c.b) * mix(0.6, 1.0, smoothstep(jos, sus, (t).g + (c.r - 0.5) * 0.22))
          vec3 l1 = mix(vec3(0.14, 0.132, 0.115), LES(pp, 0.04, 0.34), smoothstep(0.02, 0.2, pp.g));
          l1 = mix(l1, LES(pm, 0.05, 0.3), smoothstep(0.08, 0.16, pm.g) * step(0.6, fract(pm.a * 7.3)));
          l1 = mix(l1, LES(s2, 0.04, 0.2), smoothstep(0.05, 0.1, s2.g) * step(0.86, fract(s2.a * 7.3)));
          prund = mix(l1, l1 * vec3(1.0, 1.03, 0.7), smoothstep(0.5, 0.7, a.r) * 0.45) * (0.75 + 0.5 * b.r) * ${(LUMINA.piatra * 0.56).toFixed(2)};
          prund = mix(prund, iarba, smoothstep(0.46, 0.6, texture2D(uZ, vW.xz * 0.19 + 0.3).r * 0.6 + a.b * 0.4) * smoothstep(0.95, 0.5, vSq.y) * 0.9);
          drum = mix(drum * vec3(1.7, 1.86, 2.05), l1 * ${(LUMINA.piatra * 0.5).toFixed(2)}, smoothstep(0.3, 0.8, vSp.w) * 0.75); }` : ""}
        ${TURNURI.length ? `{ // pietriș de conglomerat spălat: pietre cenușii de toate mărimile în pământ, nu lespezi îmbinate; pe potecă la fel, mai călcat
          vec4 pf = texture2D(uZ, q * 1.35 + 0.17); vec3 mz = mix(vec3(0.125, 0.112, 0.092), vec3(0.265, 0.242, 0.205), a.r * 0.5 + c.b * 0.5);
          vec3 g1 = mix(mz, mix(vec3(0.17, 0.165, 0.155), vec3(0.40, 0.39, 0.365), pf.r), smoothstep(0.08, 0.34, pf.g) * smoothstep(0.30, 0.36, pf.a + (a.b - 0.5) * 0.5));
          g1 = mix(g1, mix(vec3(0.19, 0.185, 0.17), vec3(0.45, 0.44, 0.41), pp.r), smoothstep(0.12, 0.4, pp.g) * smoothstep(0.56, 0.62, pp.a + (b.r - 0.5) * 0.4));
          g1 = mix(g1, mix(vec3(0.21, 0.205, 0.19), vec3(0.47, 0.46, 0.43), pm.r), smoothstep(0.16, 0.42, pm.g) * smoothstep(0.76, 0.80, pm.a)) * (0.78 + 0.44 * b.r);
          prund = mix(g1, iarba, smoothstep(0.54, 0.66, texture2D(uZ, vW.xz * 0.055 + 0.7).r * 0.7 + a.b * 0.3) * 0.85);
          drum = mix(drum, g1 * vec3(1.0, 0.94, 0.85), 0.2 + 0.7 * smoothstep(0.1, 0.4, vSp.w)); }` : ""}
        ${NEGRU ? `{ float jos = smoothstep(${NEGRU.toFixed(1)}, ${(NEGRU - 90).toFixed(1)}, vW.y) * smoothstep(${(NEGRU_JOS - 12).toFixed(1)}, ${NEGRU_JOS.toFixed(1)}, vW.y); drum *= mix(vec3(0.95, 0.88, 0.80), vec3(0.58, 0.47, 0.38), jos); pam *= mix(vec3(0.85), vec3(0.50, 0.44, 0.38), jos); }` : ""}
        ${reteta.pamantTon ? `{ vec3 ton = vec3(${reteta.pamantTon.map((v) => v.toFixed(3)).join(", ")}); drum *= ton; pam *= ton; }` : ""}
        ${reteta.pamantGalben ? `{ float gl = max(0.0, ${reteta.pamantGalben.map(([sus, jos]) => `smoothstep(${sus.toFixed(1)}, ${(sus - Math.min(25, (sus - jos) * 0.1)).toFixed(1)}, vW.y) * smoothstep(${(jos - 12).toFixed(1)}, ${jos.toFixed(1)}, vW.y)`).join(" + ")}); vec3 gp = mix(vec3(0.185, 0.115, 0.052), vec3(0.42, 0.278, 0.135), a.r * 0.55 + c.b * 0.45) * (0.78 + 0.44 * b.r);${reteta.galbenTon ? ` gp *= vec3(${reteta.galbenTon.map((v) => v.toFixed(3)).join(", ")});` : ""} pam = mix(pam, gp, gl * 0.85); drum = mix(drum, mix(gp, pietre * vec3(1.02, 0.92, 0.74), max(p1, p2) * 0.6), gl); }` : ""}
        drum = mix(drum, frunze * 1.05, kF * smoothstep(0.35, 0.7, a.b * 0.6 + c.r * 0.4 + 0.1) * 0.7);
        float drept = smoothstep(0.58, 0.4, normalize(vN).y + mg * 0.12); ${MOLIDIS || reteta.inierbat ? "drept *= smoothstep(0.25, 0.6, vSp.y);" : ""} kS = max(kS, drept); kF *= 1.0 - drept; // pe ce e aproape drept nu stau nici iarba, nici frunzele
        vec3 st = mix(stancaC(vW, normalize(vN), uZ), netedC(vW, uZ), kN);
        vec3 gc = mix(mix(iarba, frunze, kF), mix(pam, galben, kG), max(kM, kG)); gc = mix(gc, prund, kA); gc = mix(gc, st, kS); gc = mix(gc, drum, kP * (1.0 - 0.7 * kS));
        ${VREME.zapada ? `{ float zp = smoothstep(0.35, 0.62, vSq.w + mg * 0.55); gc = mix(gc, ${reteta.hornuri ? "mix(vec3(0.63, 0.67, 0.74), vec3(0.86, 0.82, 0.75) * mix(1.0, 0.72, smoothstep(0.5, 0.66, a.b * 0.6 + b.r * 0.4)), smoothstep(0.3, 0.7, vSq.z))" : "vec3(0.63, 0.67, 0.74)"} * (0.86 + 0.2 * a.r) * (0.94 + 0.1 * c.b), zp); kP *= 1.0 - zp; kS *= 1.0 - 0.8 * zp; kA *= 1.0 - zp; }` : ""}
        ${MOLIDIS ? `gc *= mix(1.0, mix(0.5, 1.3, smoothstep(0.5, 0.66, texture2D(uZ, vW.xz * 0.075 + 0.6).r * 0.55 + a.r * 0.3 + c.r * 0.15)), smoothstep(0.12, 0.45, vSq.x)${PRIMAVARA ? " * mix(0.7, 0.2, covor)" : ""}); // umbra coroanelor, cu pete de soare` : ""}
        ${PETICE.replaceAll("LIMBA", "gc")}${LIMBI.replaceAll("LIMBA", "gc").replace("DEPARTE", "smoothstep(70.0, 150.0, length(vViewPosition))")}
        diffuseColor.rgb = gc;
        gK = vec2(max(kP, kA * 0.8), kS * (1.0 - 0.55 * kN))${SIST ? " * (1.0 - dep)" : ""};`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        { vec3 nb = relief(normal, vViewPosition, HP(vW), HP(vW + dFdx(vW)), HP(vW + dFdy(vW))); normal = normalize(mix(normal, nb, smoothstep(34.0, 5.0, length(vViewPosition)))); }`);
  };
  m.customProgramCacheKey = () => "pamant";
  return m;
}

/** Peste ce celule de 64 m e deja teren amănunțit: acolo munții din spate nu se mai desenează. */
const MX = Math.ceil((NEAR.x1 - NEAR.x0) / BLOC) + 2, MZ = Math.ceil((NEAR.z1 - NEAR.z0) / BLOC) + 2, M0 = Math.floor(NEAR.x0 / BLOC), N0 = Math.floor(NEAR.z0 / BLOC);
const masca = new THREE.DataTexture(new Uint8Array(MX * MZ), MX, MZ, THREE.RedFormat, THREE.UnsignedByteType);
masca.magFilter = masca.minFilter = THREE.NearestFilter; masca.needsUpdate = true;

const RAZA = 205, DES = 92;
/** Unde satelitul vede mari întinderi deschise (căldarea Țigănești), piatra albă de departe se rărește, altfel se vede desenul cum se repetă. */
const RAR = TURNURI.length ? " - 0.10 + (texture2D(uZ, vW.xz * 0.0031 + 0.2).r - 0.5) * 0.3" : "";
/** Blocurile de teren de care e nevoie când ești în (x, z): amănunțite aproape, mai rare spre margine. */
export function blocuri(grup: THREE.Group): (x: number, z: number) => Cerere[] {
  const mat = materialPamant(), cate = new Map<number, number>(), rare = new Map<number, THREE.Mesh>(), dese = new Set<number>();
  const pune = (bx: number, bz: number, departat: boolean) => (o: Plasa) => {
    const g = new THREE.BufferGeometry(), at = (n: string, v: THREE.TypedArray, k: number, norm: boolean) => g.setAttribute(n, new THREE.BufferAttribute(v, k, norm));
    at("position", o.p, 3, false); at("normal", o.n, 3, true); at("aSp", o.s, 4, true); at("aSq", o.q, 4, true); g.setIndex(new THREE.BufferAttribute(o.i, 1)); g.computeBoundingSphere();
    const m = new THREE.Mesh(g, mat); m.receiveShadow = true; grup.add(m);
    const c = (bz - N0) * MX + bx - M0, d = masca.image.data as unknown as Uint8Array, n = (v: number) => { cate.set(c, (cate.get(c) ?? 0) + v); d[c] = cate.get(c)! > 0 ? 255 : 0; masca.needsUpdate = true; }; n(1);
    if (departat) { rare.set(c, m); m.visible = !dese.has(c); } else { dese.add(c); const r = rare.get(c); if (r) r.visible = false; }
    return () => { n(-1); if (departat) rare.delete(c); else { dese.delete(c); const r = rare.get(c); if (r) r.visible = true; } grup.remove(m); g.dispose(); };
  };
  const vechi = new Map<string, boolean>(); // ce s-a cerut amănunțit rămâne așa cât e în jur
  return (x, z) => {
    const l: Cerere[] = [], noi = new Map<string, boolean>();
    for (let bz = Math.floor((z - RAZA) / BLOC); bz <= Math.floor((z + RAZA) / BLOC); bz++) for (let bx = Math.floor((x - RAZA) / BLOC); bx <= Math.floor((x + RAZA) / BLOC); bx++) {
      if (bx < M0 + 1 || bz < N0 + 1 || bx > M0 + MX - 4 || bz > N0 + MZ - 4) continue;
      const d = Math.hypot(Math.max(0, Math.abs((bx + 0.5) * BLOC - x) - BLOC / 2), Math.max(0, Math.abs((bz + 0.5) * BLOC - z) - BLOC / 2)); if (d > RAZA) continue;
      const k = `${bx},${bz}`, des = d < DES || (d < DES + 50 && !!vechi.get(k)); noi.set(k, des);
      // întâi forma rară, ca să fie ceva sub ochi, apoi cea amănunțită
      if (d > 20) l.push({ cheie: `r${k}`, fel: "bloc", a: [bx * BLOC, bz * BLOC, true], d: d * 0.6, pune: pune(bx, bz, true) as Cerere["pune"] });
      if (des) l.push({ cheie: `t${k}`, fel: "bloc", a: [bx * BLOC, bz * BLOC, false], d, pune: pune(bx, bz, false) as Cerere["pune"] });
    }
    vechi.clear(); for (const [k, v] of noi) vechi.set(k, v);
    return l;
  };
}

const PAJISTI = (reteta.pajisti ?? []).map(([x, z, r, k]) => `${k.toFixed(2)} * smoothstep(${r.toFixed(1)}, ${(r * 0.55).toFixed(1)}, distance(vW.xz, vec2(${x.toFixed(1)}, ${z.toFixed(1)})) + (b.r - 0.5) * 60.0)`).join(" + ");
/** Munții din jur, cu poza din satelit pe ei. Cei de departe se fac aici; cei mai apropiați vin pe fâșii, de la lucrător. */
export async function zare(grup: THREE.Group): Promise<Cerere[]> {
  const poza = async (src: string, [px, pz, lx, lz]: [number, number, number, number]) => {
    const im = new Image(); im.src = src; await im.decode();
    const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const g = c.getContext("2d")!; g.drawImage(im, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height), a = d.data;
    const w = c.width, DS = 8, cat = new Map<number, number>(), toamna = (k: number) => { if (!VREME.verde) return VREME.toamna; const u = ((k % w) / DS) | 0, v = (k / w / DS) | 0, o = v * 4096 + u; let t = cat.get(o); if (t === undefined) cat.set(o, (t = toamnaLa(departe(px + ((u + 0.5) * DS * lx) / w, pz + ((v + 0.5) * DS * lz) / c.height)))); return t; };
    for (let i = 0; i < a.length; i += 4) { // sfârșit de august, uscat și cu umbre: spre verdele din video
      const T = toamna(i / 4); let r = a[i]! / 255, v = a[i + 1]! / 255, b = a[i + 2]! / 255; const l = (r + v + b) / 3;
      r = Math.pow(r, 0.6); v = Math.pow(v, 0.6); b = Math.pow(b, 0.62);
      const uscat = clamp((r - v) * 6, 0, 1) * clamp(1 - (l - 0.45) * 4, 0, 1) * (1 - T); r = r * (1 - 0.28 * uscat); v = v * (1 + 0.1 * uscat); b *= 1 - 0.15 * uscat;
      if (T) { const k = T * (SIST ? 0.45 : 1) * clamp((l - 0.13) * 9, 0, 1) * clamp(1 - (l - 0.42) * 5, 0, 1), m = (r + v) / 2; r += k * (m * 1.1 - r); v += k * (m * 0.92 - v); b *= 1 - 0.26 * k; if (VREME.stins) { const q = k * VREME.stins, n = (r + v) / 2; r += q * (n * 1.06 - r); v += q * (n * 0.94 - v); b += q * (n * 0.79 - b); } } // iarba din toamnă
      if (VREME.verdeJos) { const k = 1.1 + 0.2 * clamp((v - r) * 5, 0, 1); const m = (r + v) * 0.5; r = (r + (m - r) * 0.45) * k * 1.12; v = (v + (m - v) * 0.3) * k * 1.08; b = (b + (m - b) * 0.2) * 1.18; } // primăvara pădurile sunt verde crud, nu ca la sfârșit de august
      if (VREME.pal) { const k = VREME.pal * clamp((r / v - 0.86) * 7, 0, 1), m = 0.3 * r + 0.59 * v + 0.11 * b; r += k * (m * 1.08 - r); v += k * (m * 1.01 - v); b += k * (m * 0.74 - b); }
      a[i] = Math.min(255, r * 205); a[i + 1] = Math.min(255, v * 205); a[i + 2] = Math.min(255, b * 185);
    }
    g.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const [tf, tn] = await Promise.all([poza(SAT.departe, [FAR.cx - FAR.half, -FAR.half, 2 * FAR.half, 2 * FAR.half]), poza(SAT.aproape, [NEAR.x0, NEAR.z0, NEAR.x1 - NEAR.x0, NEAR.z1 - NEAR.z0])]);
  const material = (map: THREE.Texture, aproape: boolean) => {
    const mat = new THREE.MeshStandardMaterial({ map, roughness: 1 });
    mat.onBeforeCompile = (s) => { // stâncă pe pereții abrupți și un pic de grăunte, că satelitul are 10 m pe punct
      s.uniforms.uZ = { value: zgomotTex }; s.uniforms.uM = { value: masca };
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vW; varying vec3 vN;").replace("#include <project_vertex>", "#include <project_vertex>\nvW = transformed; vN = objectNormal;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vW; varying vec3 vN; uniform sampler2D uZ; uniform sampler2D uM;\nfloat plin(vec2 p) { return texture2D(uM, (p / ${BLOC}.0 - vec2(${M0}.0, ${N0}.0)) / vec2(${MX}.0, ${MZ}.0)).r; }\n${CULORI}`).replace("#include <map_fragment>", `#include <map_fragment>
        ${aproape ? "if (min(min(plin(vW.xz + vec2(5.0, 5.0)), plin(vW.xz + vec2(-5.0, 5.0))), min(plin(vW.xz + vec2(5.0, -5.0)), plin(vW.xz - 5.0))) > 0.5) discard;" : ""}
        ${reteta.gheata !== undefined || reteta.zareDinPoza || reteta.granit ? "vec3 poza = diffuseColor.rgb;" : ""}
        vec3 nn = normalize(vN); vec4 a = texture2D(uZ, vW.xz * 0.021), b = texture2D(uZ, vW.xz * 0.0043);${SIST ? "\n        #define PIET(p) mix(texture2D(uZ, (p) * 0.047), texture2D(uZ, mat2(0.79, 0.61, -0.61, 0.79) * (p) * 0.036 + 0.2), smoothstep(0.4, 0.6, b.b * 0.6 + a.r * 0.4))\n       " : ""} diffuseColor.rgb *= 0.72 + 0.56 * (a.b * 0.6 + b.r * 0.4);
        ${aproape && CU_PIATRA ? "{ float alb = smoothstep(" + (SIST ? "0.17, 0.27, min(diffuseColor.g, diffuseColor.b * 1.35) + (a.b - 0.5) * 0.10 + (b.r - 0.5) * 0.08" : "0.17, 0.32, min(diffuseColor.g, diffuseColor.b * 1.35) + (a.b - 0.5) * 0.22 + (texture2D(uZ, vW.xz * 0.06).r - 0.5) * 0.3") + RAR + "); diffuseColor.rgb = mix(min(diffuseColor.rgb, " + CEL_MULT + "), " + (SIST ? "mix(vec3(0.13, 0.125, 0.115), vec3(0.36, 0.35, 0.325), PIET(vW.xz).a) * mix(0.4, 1.0, smoothstep(0.02, 0.25, PIET(vW.xz).g)) * (0.6 + 0.8 * a.b)" + ` * ${(LUMINA.piatra * 0.75).toFixed(2)}` : "stancaC(vW * 0.45, nn, uZ)") + ", alb); }" : ""}
        ${PAJISTI ? `float pj = clamp(${PAJISTI}, 0.0, 1.0); diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.150, 0.137, 0.050), vec3(0.235, 0.205, 0.088), b.r * 0.6 + a.r * 0.4) * (0.62 + 0.76 * a.b), pj);` : ""}
        ${SIST ? `{ // munții de șist: pajiște mai stinsă, cu pietre peste tot, mai multe pe pante, în fâșii la vale
          float sus = smoothstep(180.0, 380.0, vW.y + (b.r - 0.5) * 160.0); vec4 fs = texture2D(uZ, vec2(vW.x + vW.z, vW.y * 0.25) * 0.019), pt = mix(PIET(vW.xz), texture2D(uZ, vW.zx * 0.0137 + 0.1), smoothstep(250.0, 900.0, length(vViewPosition)) * 0.7), pd = texture2D(uZ, vW.zx * 0.0123 + 0.4);
          float cat = sus * smoothstep(0.985, 0.80, nn.y) * smoothstep(0.30, 0.66, fs.r * 0.45 + pd.r * 0.55) * 1.15${PAJISTI ? " * (1.0 - 0.72 * pj)" : ""}; float lum = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = mix(diffuseColor.rgb, lum * vec3(1.02, 0.98, 0.62) * 0.86, sus * 0.7);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.10, 0.097, 0.088), vec3(0.34, 0.33, 0.305), pt.a) * mix(0.4, 1.0, smoothstep(0.02, 0.3, pt.g)) * ${(LUMINA.piatra * 0.62).toFixed(2)}, clamp(cat, 0.0, 0.85) * smoothstep(0.25, 0.5, pt.a * 0.5 + a.b * 0.5)); }` : ""}
        ${reteta.brauriZare ? "vec3 iarbaLui = diffuseColor.rgb; float exN = smoothstep(0.35, 0.65, abs(nn.x) / (abs(nn.x) + abs(nn.z) + 1e-4)), yN = vW.y + (texture2D(uZ, vW.xz * 0.0043 + 0.4).r - 0.5) * 60.0;" : ""}
        diffuseColor.rgb = mix(diffuseColor.rgb, (stancaC(vW * 0.16, nn, uZ) * 0.5 + stancaC(vW * 0.7, nn, uZ) * 0.25), smoothstep(0.70, 0.56, nn.y + (a.r - 0.5) * 0.35) * 0.75);
        ${reteta.brauriZare ? `{ // scurgerile și brâurile se citesc de-a lungul feței muntelui, oricum ar fi ea întoarsă; pe brâuri e iarba de acolo
          vec4 g = mix(texture2D(uZ, vec2(vW.x, yN * 0.35) * 0.0105), texture2D(uZ, vec2(vW.z, yN * 0.35) * 0.0105 + 0.37), exN), k = mix(texture2D(uZ, vec2(vW.x * 0.6, yN * 1.6) * 0.013 + 0.3), texture2D(uZ, vec2(vW.z * 0.6, yN * 1.6) * 0.013 + 0.7), exN); float ab = smoothstep(0.86, 0.66, nn.y);
          diffuseColor.rgb *= mix(1.0, mix(0.62, 1.10, smoothstep(0.34, 0.62, g.r * 0.7 + g.b * 0.3)), ab); diffuseColor.rgb = mix(diffuseColor.rgb, iarbaLui * (0.75 + 0.5 * a.b), ab * smoothstep(0.46, 0.60, k.r * 0.75 + a.b * 0.25) * 0.85); }` : `{ vec4 g = texture2D(uZ, vec2(vW.x + vW.z, vW.y * 0.35) * 0.0105), k = texture2D(uZ, vec2(vW.x - vW.z * 0.6, vW.y * ${(0.8 + 1.4 * LUMINA.straturi).toFixed(2)}) * 0.013 + 0.3); float ab = smoothstep(0.86, 0.66, nn.y);
          diffuseColor.rgb *= mix(1.0, mix(0.42, 1.12, smoothstep(0.34, 0.62, g.r * 0.7 + g.b * 0.3)), ab); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.075, 0.11, 0.035) * (0.6 + a.b), ab * smoothstep(0.52, 0.64, k.r * 0.75 + a.b * 0.25) * 0.85); }`}
        ${reteta.zareStanca ? `{ // pereții goi, cenușii, cu brâuri de iarbă
          vec4 g = texture2D(uZ, vW.xz * 0.0047), k = texture2D(uZ, vec2(vW.x + vW.z * 0.8, vW.y * 1.7 + g.r * 60.0) * 0.0071); float aici = smoothstep(${(reteta.zareStanca[2] * 1.15).toFixed(1)}, ${(reteta.zareStanca[2] * 0.85).toFixed(1)}, distance(vW.xz, vec2(${reteta.zareStanca[0].toFixed(1)}, ${reteta.zareStanca[1].toFixed(1)})));
          float pr = smoothstep(0.84, 0.70, nn.y + (g.b - 0.5) * 0.16 + (a.r - 0.5) * 0.16) * smoothstep(-420.0, -250.0, vW.y + (g.r - 0.5) * 220.0) * (1.0 - 0.75 * smoothstep(0.55, 0.66, k.r * 0.7 + a.b * 0.3));
          diffuseColor.rgb = mix(diffuseColor.rgb, stancaC(vW * vec3(0.22, 0.34, 0.22), nn, uZ) * mix(0.62, 1.0, smoothstep(0.34, 0.6, g.r * 0.5 + k.b * 0.5)), aici * pr * 0.92); }` : ""}
        ${reteta.zarePadure ? `{ // molidiș închis, unde poza din satelit, întinsă pe pante, iese dungată
          vec4 g = texture2D(uZ, vW.xz * 0.0031), k = texture2D(uZ, vW.xz * 0.019); float aici = smoothstep(${(reteta.zarePadure[2] * 1.1).toFixed(1)}, ${(reteta.zarePadure[2] * 0.75).toFixed(1)}, distance(vW.xz, vec2(${reteta.zarePadure[0].toFixed(1)}, ${reteta.zarePadure[1].toFixed(1)})) + (g.r - 0.5) * 500.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.034, 0.055, 0.023) * (0.55 + 0.9 * k.g * k.a + 0.5 * g.b), aici * 0.94); }` : ""}
        ${reteta.zareNinsa ? `{ // primăvara: zăpada rămasă pe crestele de departe, în petice
          vec4 g = texture2D(uZ, vW.xz * 0.00093), k = texture2D(uZ, vW.xz * 0.0031 + 0.3); float sus = smoothstep(${reteta.zareNinsa[0].toFixed(1)}, ${reteta.zareNinsa[1].toFixed(1)}, vW.y + (g.r - 0.5) * 260.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.84, 0.90), smoothstep(0.62, 0.50, k.r * 0.6 + g.b * 0.4 - (sus - 0.5) * 0.45) * smoothstep(0.02, 0.3, sus) * smoothstep(3500.0, 6000.0, length(vW.xz))); }` : ""}
        ${VREME.zapada ? `{ // căldarea: pereți cenușii, ninși pe polițe, cu grohotiș la poale
          vec4 g = texture2D(uZ, vW.xz * 0.0047), k = texture2D(uZ, vec2(vW.x + vW.z * 0.8, vW.y * 0.8 + g.r * 110.0) * 0.0083) * 0.5 + texture2D(uZ, vec2(vW.y * 0.9 - vW.z * 0.4, vW.x * 0.7 + vW.y * 0.5) * 0.0151 + 0.37) * 0.5;
          float aici = smoothstep(${(VREME.zapada[2] * 1.2).toFixed(1)}, ${VREME.zapada[2].toFixed(1)}, distance(vW.xz, vec2(${VREME.zapada[0].toFixed(1)}, ${VREME.zapada[1].toFixed(1)}))), sus = aici * smoothstep(120.0, 330.0, vW.y + (g.r - 0.5) * 260.0), pr = smoothstep(0.93, 0.80, nn.y + (g.b - 0.5) * 0.12 + (a.r - 0.5) * 0.14);
          vec3 st = stancaC(vW * vec3(0.3, 0.5, 0.3), nn, uZ) * vec3(0.80, 0.86, 0.96); diffuseColor.rgb = mix(diffuseColor.rgb, st, aici * pr * 0.9 * smoothstep(40.0, 190.0, vW.y));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.56, 0.60, 0.67), sus * pr * smoothstep(0.52, 0.62, k.r * 0.6 + a.b * 0.4) * 0.85); }` : ""}
        ${reteta.zareDinPoza ? `{ // culoarea adevărată din satelit; pădurile, închise, cu coroane, nu dungi
          float pd = smoothstep(0.085, 0.045, poza.g) * smoothstep(0.92, 0.70, poza.b / max(poza.g, 0.004)); vec4 g = texture2D(uZ, vW.xz * 0.031), k = texture2D(uZ, vW.xz * 0.0067);
          vec3 cod = vec3(0.021, 0.038, 0.013) * (0.45 + 1.0 * g.g * g.a + 0.5 * k.b); float verde = smoothstep(1.02, 1.25, poza.g / max(poza.r, 0.004)) * smoothstep(0.55, 0.75, nn.y);
          diffuseColor.rgb = mix(mix(diffuseColor.rgb, poza * (0.7 + 0.6 * a.b), 0.55 * verde), cod, pd * ${reteta.zareDinPoza.toFixed(2)}); }` : ""}
        ${GRANIT}${reteta.gheata !== undefined ? `{ float gh = smoothstep(0.42, 0.62, min(poza.r, poza.b)) * smoothstep(${(reteta.gheata - 60).toFixed(1)}, ${(reteta.gheata + 60).toFixed(1)}, vW.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.79, 0.87) * (0.8 + 0.3 * a.b), gh); }` : ""}${PETICE.replaceAll("LIMBA", "diffuseColor.rgb")}${LIMBI.replaceAll("LIMBA", "diffuseColor.rgb").replace("DEPARTE", "1.0")}`);
      if (reteta.granit && reteta.neaPoza) s.fragmentShader = s.fragmentShader.replace("#include <color_fragment>", `{ float dinc = smoothstep(-250.0, 250.0, (vW.x - ${reteta.granit[0].toFixed(1)}) * ${Math.sin((reteta.granit[2] * Math.PI) / 180).toFixed(4)} - (vW.z - ${reteta.granit[1].toFixed(1)}) * ${Math.cos((reteta.granit[2] * Math.PI) / 180).toFixed(4)});
        float sat = max(poza.r, poza.b) - poza.b, alb = min(poza.r, poza.b * 1.28) + (a.b - 0.5) * 0.09 + (b.r - 0.5) * 0.07 - sat * 0.35, nz = smoothstep(${reteta.neaPoza[1].toFixed(3)}, ${(reteta.neaPoza[1] + 0.06).toFixed(3)}, alb) * smoothstep(${(reteta.neaPoza[0] - 150).toFixed(1)}, ${(reteta.neaPoza[0] + 150).toFixed(1)}, vW.y + (b.b - 0.5) * 300.0) * smoothstep(0.42, 0.56, nn.y + (a.r - 0.5) * 0.12);
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * ${reteta.neaPoza[2].toFixed(3)}, vec3(0.86, 0.89, 0.94), nz), dinc); }
        #include <color_fragment>`);
    };
    mat.customProgramCacheKey = () => (aproape ? "zare-aproape" : "zare"); return mat;
  };
  const plasa = (p: ArrayLike<number>, ix: THREE.BufferAttribute, uv: (x: number, z: number) => [number, number], mat: THREE.Material) => {
    const u = new Float32Array((p.length / 3) * 2); for (let i = 0; i < p.length / 3; i++) u.set(uv(p[i * 3]!, p[i * 3 + 2]!), i * 2);
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p instanceof Float32Array ? p : new Float32Array(p), 3)); g.setAttribute("uv", new THREE.BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat); grup.add(m); return () => { grup.remove(m); g.dispose(); };
  };
  { // munții de departe, cu gaură unde e relieful mai fin
    const n = FAR.n - 1, pas = (2 * FAR.half) / n, p: number[] = [], ix: number[] = [], x0 = FAR.cx - FAR.half, in_ = (x: number, z: number) => x > NEAR.x0 + 20 && x < NEAR.x1 - 20 - pas && z > NEAR.z0 + 20 && z < NEAR.z1 - 20 - pas;
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const x = x0 + i * pas, z = -FAR.half + j * pas; p.push(x, departe(x, z) - 1, z); }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { if (in_(x0 + i * pas, -FAR.half + j * pas)) continue; const a = j * (n + 1) + i; ix.push(a, a + n + 1, a + 1, a + 1, a + n + 1, a + n + 2); }
    plasa(p, new THREE.Uint32BufferAttribute(ix, 1), (x, z) => [(x - x0) / (2 * FAR.half), 1 - (z + FAR.half) / (2 * FAR.half)], material(tf, false));
  }
  const mn = material(tn, true);
  return Array.from({ length: FASII }, (_, k): Cerere => ({ cheie: `z${k}`, fel: "zare", a: [k], d: 5 + k, pune: ((o: { p: Float32Array; i: Uint32Array }) => plasa(o.p, new THREE.BufferAttribute(o.i, 1), (x, z) => [(x - NEAR.x0) / (NEAR.x1 - NEAR.x0), 1 - (z - NEAR.z0) / (NEAR.z1 - NEAR.z0)], mn)) as Cerere["pune"] }));
}
