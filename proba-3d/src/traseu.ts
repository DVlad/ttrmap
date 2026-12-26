// Traseul deschis: relieful, poteca și rețeta lui. Pagina îl pune în `__traseu` înainte să pornească motorul.
import type { Reteta } from "./reteta";

export interface Traseu {
  reteta: Reteta;
  /** Scena e în metri: x spre est, z spre sud față de `origine` [lon, lat], y = altitudinea fără `e0`. Șirurile sunt întregi pe 16 biți, în base64. */
  origine: [lon: number, lat: number]; e0: number; s0: number; poteca: string; copaci: string; satF: string; satN: string;
  near: { half: number; n: number; d: string }; far: { half: number; n: number; cx: number; d: string };
}
export const traseu = (globalThis as unknown as { __traseu: Traseu }).__traseu;
