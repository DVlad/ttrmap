// Plasa terenului și materialul ei: iarbă, potecă cu pietriș, stâncă de calcar și pământ, desenate în shader.
import * as THREE from "three";
import { aproape, clamp, departe, FAR, loc, SAT, zgomot } from "./teren";

export const zgomotTex = (() => {
  // R: zgomot lin; G: celule (pietriș); B: zgomot mărunt; se repetă
  const N = 256, d = new Uint8Array(N * N * 4), per = (x: number, y: number, k: number, o: number) => {
    const f = (a: number, b: number) => zgomot((((a % k) + k) % k) + o, (((b % k) + k) % k) + o); // colțuri care se repetă
    const p = (x / N) * k, q = (y / N) * k, i = Math.floor(p), j = Math.floor(q); let u = p - i, v = q - j; u *= u * (3 - 2 * u); v *= v * (3 - 2 * v);
    return (f(i, j) * (1 - u) + f(i + 1, j) * u) * (1 - v) + (f(i, j + 1) * (1 - u) + f(i + 1, j + 1) * u) * v;
  };
  const C = 18, pt = Array.from({ length: C * C }, (_, i) => [0.5 + 0.42 * Math.sin(i * 12.9898 * 43.7), 0.5 + 0.42 * Math.sin(i * 78.233 * 17.3), 0.5 + 0.5 * Math.sin(i * 39.1)]);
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

const CULORI = /* glsl */ `
vec3 relief(vec3 n, vec3 v, float h0, float hx, float hy) { vec3 dx = dFdx(v), dy = dFdy(v), r1 = cross(dy, n), r2 = cross(n, dx); float det = dot(dx, r1); return normalize(abs(det) * n + sign(det) * ((hx - h0) * r1 + (hy - h0) * r2)); }
vec3 stancaC(vec3 p, vec3 n, sampler2D z) {
  vec3 w = pow(abs(n), vec3(3.0)); w /= w.x + w.y + w.z;
  vec4 mare = texture2D(z, p.zy * vec2(0.11, 0.17)) * w.x + texture2D(z, p.xz * 0.12) * w.y + texture2D(z, p.xy * vec2(0.11, 0.17)) * w.z;
  vec4 mic = texture2D(z, p.zy * vec2(0.55, 0.9)) * w.x + texture2D(z, p.xz * 0.6) * w.y + texture2D(z, p.xy * vec2(0.55, 0.9)) * w.z;
  float crap = smoothstep(0.0, 0.16, abs(mare.r - 0.5)) * 0.5 + 0.5;
  vec3 c = mix(vec3(0.20, 0.195, 0.18), vec3(0.47, 0.45, 0.41), mic.r * 0.6 + mare.b * 0.4);
  c = mix(c, vec3(0.35, 0.285, 0.21), smoothstep(0.55, 0.8, mare.r) * 0.45);           // pete ruginii
  c = mix(c, vec3(0.17, 0.175, 0.16), smoothstep(0.62, 0.85, mic.b) * 0.5);            // licheni închiși
  return c * mix(0.62, 1.0, crap) * (0.8 + 0.4 * mic.b);
}`;

/** Stânca, pentru blocuri: aceeași culoare ca la zi în teren, cu iarbă pe polițe. */
export function materialStanca(iarba = 1) {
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
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vW; varying vec3 vN; uniform sampler2D uZ;\n${CULORI}`)
      .replace("#include <color_fragment>", `#include <color_fragment>
        vec3 nn = normalize(vN); diffuseColor.rgb *= stancaC(vW, nn, uZ) * 1.02;
        float prins = smoothstep(0.72, 0.9, nn.y + (texture2D(uZ, vW.xz * 0.21).r - 0.5) * 0.7) * ${iarba.toFixed(2)};
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.115, 0.15, 0.04) * (0.6 + 0.8 * texture2D(uZ, vW.xz * 0.9).b), prins);`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        #define HS(p) (texture2D(uZ, (p).xz * 0.45 + (p).y * vec2(0.37, 0.61)).b * 0.035 + texture2D(uZ, (p).xy * 0.13 + (p).z * 0.09).r * 0.22)
        normal = relief(normal, vViewPosition, HS(vW), HS(vW + dFdx(vW)), HS(vW + dFdy(vW)));`);
  };
  m.customProgramCacheKey = () => `stanca${iarba}`;
  return m;
}

/** Terenul apropiat. aSp = (potecă, stâncă, pământ, pietriș). */
export function materialPamant() {
  const m = new THREE.MeshStandardMaterial({ roughness: 1 });
  m.onBeforeCompile = (s) => {
    s.uniforms.uZ = { value: zgomotTex };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aSp; varying vec4 vSp; varying vec3 vW; varying vec3 vN;")
      .replace("#include <project_vertex>", "#include <project_vertex>\nvSp = aSp; vW = (modelMatrix * vec4(transformed, 1.0)).xyz; vN = objectNormal;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec4 vSp; varying vec3 vW; varying vec3 vN; uniform sampler2D uZ; vec2 gK;\n// pe maluri abrupte desenul se așază pe fața lor, altfel iese întins\nvec2 fata(vec3 p) { vec3 a = abs(normalize(vN)); return a.y > 0.62 ? p.xz : a.x > a.z ? p.zy : p.xy; }\nfloat HP(vec3 p) { vec2 q = fata(p); float c = texture2D(uZ, q * 1.9).b; return mix(c * 0.02, texture2D(uZ, q * 0.62).g * 0.006 + texture2D(uZ, q * 0.23 + 0.4).g * 0.009 + c * 0.012, gK.x) + gK.y * (texture2D(uZ, q * 0.31).b * 0.045 + texture2D(uZ, q * 0.09).r * 0.2); }\n${CULORI}`)
      .replace("#include <color_fragment>", `#include <color_fragment>
        vec2 q = fata(vW); vec4 a = texture2D(uZ, q * 0.31), b = texture2D(uZ, vW.xz * 0.037), c = texture2D(uZ, q * 1.9), e = texture2D(uZ, vW.xz * 0.011 + 0.3);
        vec4 pp = texture2D(uZ, q * 0.62), pm = texture2D(uZ, q * 0.23 + 0.4);
        float fir = 0.5 + 0.5 * c.b;
        vec3 iarba = mix(vec3(0.075, 0.115, 0.028), vec3(0.165, 0.185, 0.055), b.r * 0.7 + a.r * 0.4 - 0.1);
        iarba = mix(iarba, vec3(0.23, 0.195, 0.09), smoothstep(0.56, 0.8, a.b * 0.5 + b.b * 0.6) * 0.5) * (0.55 + 0.75 * fir * a.b * 1.5) * mix(0.62, 1.12, smoothstep(0.3, 0.7, e.r * 0.6 + b.b * 0.4));
        vec3 pam = mix(vec3(0.25, 0.175, 0.11), vec3(0.42, 0.32, 0.215), a.r) * (0.75 + 0.5 * c.b);
        // poteca: praf bej, pietricele în două mărimi
        vec3 praf = mix(vec3(0.33, 0.255, 0.175), vec3(0.48, 0.39, 0.285), a.r * 0.6 + c.b * 0.4);
        vec3 pietre = mix(vec3(0.27, 0.245, 0.21), vec3(0.54, 0.495, 0.43), pp.a);
        float p1 = smoothstep(0.10, 0.45, pp.g) * smoothstep(1.12 - vSp.w * 0.62, 1.16 - vSp.w * 0.62, pp.a + a.r * 0.35 - 0.12), p2 = smoothstep(0.12, 0.5, pm.g) * smoothstep(1.12 - vSp.w * 0.4, 1.16 - vSp.w * 0.4, pm.a + a.b * 0.3 - 0.1);
        vec3 drum = mix(praf * (0.86 + 0.28 * c.r), pietre, p1 * 0.85); drum = mix(drum, mix(vec3(0.30, 0.28, 0.25), vec3(0.53, 0.50, 0.45), pm.a), p2);
        float mg = (a.b - 0.5) * 0.9 + (c.r - 0.5) * 0.35;
        float kP = smoothstep(0.35, 0.65, vSp.x + mg), kS = smoothstep(0.38, 0.62, vSp.y + mg * 0.8), kM = smoothstep(0.35, 0.65, vSp.z + mg);
        vec3 gc = mix(iarba, pam, kM); gc = mix(gc, stancaC(vW, normalize(vN), uZ), kS); gc = mix(gc, drum, kP * (1.0 - 0.7 * kS));
        diffuseColor.rgb = gc;
        gK = vec2(kP, kS);`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        { vec3 nb = relief(normal, vViewPosition, HP(vW), HP(vW + dFdx(vW)), HP(vW + dFdy(vW))); normal = normalize(mix(normal, nb, smoothstep(70.0, 6.0, length(vViewPosition)))); }`);
  };
  m.customProgramCacheKey = () => "pamant";
  return m;
}

/** O bucată de teren pătrată cu fustă în jos pe margine, ca să nu se vadă crăpături între treptele de detaliu. */
type Plasa = { p: number[]; n: number[]; s: number[]; i: number[] };
function petic(x0: number, z0: number, lat: number, n: number, out: Plasa) {
  const o = out.p.length / 3, r = n + 3, pas = lat / n, l = Array.from({ length: r * r }, (_, k) => loc(x0 + ((k % r) - 1) * pas, z0 + (Math.floor(k / r) - 1) * pas));
  for (let j = 0; j < r; j++) for (let i = 0; i < r; i++) {
    // normala din cotele vecine, și peste margine, ca să se potrivească între bucăți
    const a = clamp(i, 1, n + 1), b = clamp(j, 1, n + 1), v = l[b * r + a]!, m = a !== i || b !== j, dx = l[b * r + a + 1]!.y - l[b * r + a - 1]!.y, dz = l[(b + 1) * r + a]!.y - l[(b - 1) * r + a]!.y, q = Math.hypot(dx, 2 * pas, dz);
    out.p.push(x0 + (a - 1) * pas, v.y - (m ? 1 : 0), z0 + (b - 1) * pas); out.n.push(-dx / q, (2 * pas) / q, -dz / q); out.s.push(v.pot, v.sta, v.pam, v.pietris);
  }
  for (let j = 0; j < r - 1; j++) for (let i = 0; i < r - 1; i++) { const a = o + j * r + i; out.i.push(a, a + r, a + 1, a + 1, a + r, a + r + 1); }
}
const abrupt = (x: number, z: number) => [2, 8, 14].some((i) => [2, 8, 14].some((j) => loc(x + i, z + j).sta > 0.3));
const BUC = 16, RAZA = 208;
export function* teren(grup: THREE.Group) {
  const mat = materialPamant();
  const gata = (o: Plasa) => {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(o.p, 3)); g.setAttribute("aSp", new THREE.Float32BufferAttribute(o.s, 4)); g.setAttribute("normal", new THREE.Float32BufferAttribute(o.n, 3)); g.setIndex(o.i);
    const m = new THREE.Mesh(g, mat); m.receiveShadow = true; grup.add(m);
  };
  const bloc = 64;
  for (let bz = -RAZA; bz < RAZA; bz += bloc) for (let bx = -RAZA; bx < RAZA; bx += bloc) {
    const o: Plasa = { p: [], n: [], s: [], i: [] };
    for (let z = bz; z < Math.min(RAZA, bz + bloc); z += BUC) for (let x = bx; x < Math.min(RAZA, bx + bloc); x += BUC) {
      const d = aproape(x + BUC / 2, z + BUC / 2)?.d ?? 99;
      petic(x, z, BUC, d < 12 ? 48 : d < 23 ? 28 : abrupt(x, z) ? 24 : 8, o);
    }
    gata(o); yield (bz + RAZA) / (2 * RAZA);
  }
}

/** Munții din jur, cu poza din satelit pe ei; în mijloc e gaura terenului apropiat. */
export async function zare(grup: THREE.Group) {
  const poza = async (src: string) => {
    const im = new Image(); im.src = src; await im.decode();
    const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const g = c.getContext("2d")!; g.drawImage(im, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height), a = d.data;
    for (let i = 0; i < a.length; i += 4) { // sfârșit de august, uscat și cu umbre: spre verdele din video
      let r = a[i]! / 255, v = a[i + 1]! / 255, b = a[i + 2]! / 255; const l = (r + v + b) / 3;
      r = Math.pow(r, 0.6); v = Math.pow(v, 0.6); b = Math.pow(b, 0.62);
      const uscat = clamp((r - v) * 6, 0, 1) * clamp(1 - (l - 0.45) * 4, 0, 1); r = r * (1 - 0.28 * uscat); v = v * (1 + 0.1 * uscat); b *= 1 - 0.15 * uscat;
      a[i] = r * 205; a[i + 1] = v * 205; a[i + 2] = b * 185;
    }
    g.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const [tf, tn] = await Promise.all([poza(SAT.departe), poza(SAT.aproape)]);
  const plasa = (half: number, n: number, cx: number, gol: number, h: (x: number, z: number) => number, jos: number, uv: (x: number, z: number) => [number, number], map: THREE.Texture) => {
    const p: number[] = [], u: number[] = [], ix: number[] = [], pas = (2 * half) / n;
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const x = cx - half + i * pas, z = -half + j * pas; p.push(x, h(x, z) - jos, z); u.push(...uv(x, z)); }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = cx - half + (i + 0.5) * pas, z = -half + (j + 0.5) * pas; if (Math.max(Math.abs(x), Math.abs(z)) < gol) continue; const a = j * (n + 1) + i; ix.push(a, a + n + 1, a + 1, a + 1, a + n + 1, a + n + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ map, roughness: 1 });
    mat.onBeforeCompile = (s) => { // stâncă pe pereții abrupți și un pic de grăunte, că satelitul are 10 m pe punct
      s.uniforms.uZ = { value: zgomotTex };
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vW; varying vec3 vN;").replace("#include <project_vertex>", "#include <project_vertex>\nvW = transformed; vN = objectNormal;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vW; varying vec3 vN; uniform sampler2D uZ;\n${CULORI}`).replace("#include <map_fragment>", `#include <map_fragment>
        vec3 nn = normalize(vN); vec4 a = texture2D(uZ, vW.xz * 0.021), b = texture2D(uZ, vW.xz * 0.0043); diffuseColor.rgb *= 0.72 + 0.56 * (a.b * 0.6 + b.r * 0.4);
        diffuseColor.rgb = mix(diffuseColor.rgb, (stancaC(vW * 0.16, nn, uZ) * 0.5 + stancaC(vW * 0.7, nn, uZ) * 0.25), smoothstep(0.70, 0.56, nn.y + (a.r - 0.5) * 0.35) * 0.75);
        { vec4 g = texture2D(uZ, vec2(vW.x + vW.z, vW.y * 0.35) * 0.0105), k = texture2D(uZ, vec2(vW.x - vW.z * 0.6, vW.y * 2.2) * 0.013 + 0.3); float ab = smoothstep(0.86, 0.66, nn.y);
          diffuseColor.rgb *= mix(1.0, mix(0.42, 1.12, smoothstep(0.34, 0.62, g.r * 0.7 + g.b * 0.3)), ab); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.075, 0.11, 0.035) * (0.6 + a.b), ab * smoothstep(0.52, 0.64, k.r * 0.75 + a.b * 0.25) * 0.85); }`);
    };
    mat.customProgramCacheKey = () => "zare";
    grup.add(new THREE.Mesh(g, mat));
  };
  const n3 = (x: number, z: number) => loc(x, z).y;
  plasa(880, 220, 0, RAZA - 6, (x, z) => { const m = Math.max(Math.abs(x), Math.abs(z)), k = clamp((m - 760) / 110, 0, 1); return n3(x, z) * (1 - k) + (departe(x, z)) * k; }, 0.25, (x, z) => [(x + 900) / 1800, 1 - (z + 900) / 1800], tn);
  plasa(FAR.half, 200, FAR.cx, 850, departe, 3, (x, z) => [(x - FAR.cx + FAR.half) / (2 * FAR.half), 1 - (z + FAR.half) / (2 * FAR.half)], tf);
}
