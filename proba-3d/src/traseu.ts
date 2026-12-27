// Traseul deschis: relieful, poteca și rețeta lui. Pagina îl pune în `__traseu` înainte să pornească motorul, iar motorul îl dă mai departe lucrătorului.
import type { Reteta } from "./reteta";

export interface Traseu {
  reteta: Reteta;
  /** Scena e în metri: x spre est, z spre sud față de `origine` [lon, lat], y = altitudinea fără `e0`. Șirurile sunt întregi pe 16 biți, în base64. */
  origine: [lon: number, lat: number]; e0: number; s0: number; poteca: string; rau: string; copaci: string; satF: string; satN: string;
  near: { x0: number; z0: number; pas: number; nx: number; nz: number; d: string }; far: { half: number; n: number; cx: number; d: string };
  /** pădurea, pe celule: înălțimea în pași de 2 m × 16 + cât e de deasă (0–15), câte un octet */
  coroane: { x0: number; z0: number; pas: number; nx: number; nz: number; d: string };
  /** câtă stâncă albă e la zi, pe aceleași celule, câte un octet; lipsește unde stânca se ia doar din pantă */
  piatra?: string;
  /** traseu lung, de peste 6 km de la un capăt la altul: poteca, râul și copacii sunt pe 32 de biți, iar munții din jur au ochiuri mai rare */
  lung?: true;
  /** relieful adevărat de lângă potecă, la 5 m pe punct: ce lipsește din cel de 15 m, în pătrate de `bloc` × `bloc` puncte; `harta` spune care sunt scrise */
  fin?: { x0: number; z0: number; pas: number; nx: number; nz: number; bloc: number; harta: string; d: string };
  /** `near`, `far` și `fin` sunt scrise ca diferențe între puncte vecine, întâi octeții mici, apoi cei mari */
  strans?: true;
  /** casele din OpenStreetMap: [x, z, lungime, lățime, rotire în grade (lungimea față de est, spre nord), etaje (0 = nu se știe), felul: 0 casă, 2 bloc, 3 hotel, 4 biserică, 5 magazie, 6 copertină, 7 magazin] */
  case?: [x: number, z: number, lung: number, lat: number, rot: number, etaje: number, fel: number][];
}
export const traseu = (globalThis as unknown as { __traseu: Traseu }).__traseu;
