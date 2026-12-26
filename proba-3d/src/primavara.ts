// Începutul primăverii în pădurea de jos: fagi fără frunze printre molizi, covor de frunze ruginii, iarbă care înverzește spre vale. Totul se schimbă după cota scenei.
import { reteta } from "./reteta";

const P = reteta.primavara, lin = (a: number, b: number, v: number) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
export const PRIMAVARA = !!P;
/** Cât din pădure e de fagi la cota `y` (0–1). */
export const fagi = (y: number) => (P ? P.fagi.reduce((v, [c, k], i, l) => (i ? v + (k - v) * lin(l[i - 1]![0], c, y) : k), 0) : 0);
/** Același lucru, în shader. */
export const FAGI = P ? `float fagi(float y) { float v = ${P.fagi[0]![1].toFixed(3)}; ${P.fagi.slice(1).map(([c, k], i) => `v = mix(v, ${k.toFixed(3)}, smoothstep(${P.fagi[i]![0].toFixed(1)}, ${c.toFixed(1)}, y));`).join(" ")} return v; }\n` : "";
/** Cât e iarba de uscată (`vreme.toamna`), ca expresie pentru shader; `y` = de unde se citește cota. */
export const uscat = (toamna: number, y: string) => (P?.crud ? `(${toamna.toFixed(2)} * (1.0 - smoothstep(${P.crud[0].toFixed(1)}, ${P.crud[1].toFixed(1)}, ${y})))` : toamna.toFixed(2));
/** Pe jos în pădure: sub molizi ace și conuri, cu smocuri de iarbă, sub fagi frunze ruginii, cu petice crude. Intră în shaderul terenului după ce s-a hotărât `frunze`; `covor` rămâne pentru umbră. */
export const COVOR = P ? `float covor = smoothstep(0.16, 0.5, fagi(vW.y) + (b.r - 0.5) * 0.5 + (a.r - 0.5) * 0.25);
        { float crud = ${P.crud ? `smoothstep(${P.crud[0].toFixed(1)}, ${P.crud[1].toFixed(1)}, vW.y)` : "0.0"}, calcata = smoothstep(0.05, 0.2, vSp.x) * smoothstep(0.75, 0.45, vSp.x) * crud;
          frunze = mix(vec3(0.080, 0.058, 0.041), vec3(0.290, 0.215, 0.152), fu) * (0.70 + 0.50 * a.b) * mix(0.84, 1.1, b.r);
          frunze = mix(frunze, mix(vec3(0.330, 0.250, 0.112), vec3(0.135, 0.185, 0.050), crud) * (0.5 + 0.9 * c.b), max(smoothstep(0.47 + 0.04 * crud, 0.62, e.r * 0.35 + b.r * 0.3 + a.b * 0.35) * 0.52, calcata * smoothstep(0.38, 0.62, a.b) * 0.6));
          // frunză peste frunză, pe trei rânduri: fiecare cu nuanța ei și cu umbră pe margini, în grămezi mai deschise și mai închise
          vec2 q3 = q + 0.035 * vec2(a.r, c.b); vec4 f1 = texture2D(uZ, q3 * vec2(1.45, 1.05) + 0.31), f2 = texture2D(uZ, mat2(0.6, 0.8, -0.8, 0.6) * q3 * vec2(1.2, 1.75) + 0.77), f3 = texture2D(uZ, mat2(0.28, -0.96, 0.96, 0.28) * q3 * vec2(1.9, 1.35) + 0.12);
          vec3 stinsa = vec3(0.155, 0.080, 0.042), vie = vec3(0.500, 0.262, 0.128), rug = mix(stinsa, vie, f1.a * f1.a) * mix(0.6, 1.0, smoothstep(0.0, 0.3, f1.g));
          rug = mix(rug, mix(stinsa, vie, f2.a) * mix(0.62, 1.05, smoothstep(0.0, 0.25, f2.g)), smoothstep(0.55, 0.62, f2.a) * smoothstep(0.02, 0.1, f2.g)); rug = mix(rug, mix(stinsa, vie, 1.6 * f3.a - 0.6) * mix(0.65, 1.0, smoothstep(0.0, 0.2, f3.g)), smoothstep(0.62, 0.68, f3.a) * smoothstep(0.02, 0.1, f3.g));
          rug *= (0.66 + 0.6 * a.b) * mix(0.8, 1.14, b.r) * mix(0.85, 1.1, c.b);
          rug = mix(rug, vec3(0.095, 0.135, 0.030) * (0.55 + 0.9 * c.b), smoothstep(0.62, 0.74, e.r * 0.5 + b.b * 0.5) * 0.55); frunze = mix(frunze, rug, covor);
          pam = mix(mix(vec3(0.125, 0.085, 0.056), vec3(0.290, 0.205, 0.135), a.r) * (0.75 + 0.5 * c.b), frunze, 0.35 + 0.3 * smoothstep(0.4, 0.6, b.b));
          frunze = mix(frunze, mix(vec3(0.030, 0.045, 0.020), vec3(0.150, 0.115, 0.082), covor), smoothstep(60.0, 140.0, length(vViewPosition))); }` : "";
/** Arborii builderului au rămurelele și scoarța roșcate; în martie sunt cenușii. Se adaugă la shaderul lor. */
export const crengi = (s: { fragmentShader: string }) => { s.fragmentShader = s.fragmentShader.replace("0.32 + 0.4 * grain", "0.24 + 0.3 * grain").replace("diffuseColor.rgb *= vTwDeep;", `if (vTwPart.x < 1.5) { float gri = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1)); diffuseColor.rgb = vTwPart.x > 0.5 ? gri * vec3(1.02, 0.90, 0.78) : mix(vec3(gri) * vec3(1.12, 1.0, 0.88), diffuseColor.rgb, 0.35) * 1.15; }\n  diffuseColor.rgb *= vTwDeep;`); };
