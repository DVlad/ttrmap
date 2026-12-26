// Rețeta unui traseu: ce se pune pe teren, metru cu metru. Vine în fișierul traseului (src/trasee/, împachetat de construieste.mjs).
import { traseu } from "./traseu";

/** felul potecii pe bucăți: lățime (m), cât pietriș, câte pietre mari, câtă stâncă la zi, cât de scurmat e malul */
export interface Bucata { de: number; lat: number; pietris: number; bolovani: number; stanca: number; mal: number }
/** [s, lateral (+ sus, − jos), lat, înalt, lung, cât intră în pământ] */
export type Stanca = [s: number, lateral: number, lat: number, inalt: number, lung: number, ingropat: number];
export interface Reteta {
  id: string; nume: string; bucata: string; descriere: string; capat: string; rest: string; video: string; autor: string; lungime: number; cabana: boolean;
  ancore: [secunda: number, s: number][]; bucati: Bucata[]; lanturi: [number, number][]; periculoase: [number, number][];
  hauri: [de: number, la: number, buza: number, h: number, panta: number, stanca: number, ravena: boolean][];
  stanci: Stanca[]; marcaje: [number, number][]; stalpi: [number, number][]; locuri: { s: number; nume: string }[];
  pereti: [de: number, la: number, lateral: number, h: number][]; arbori: [s: number, lateral: number, h: number][];
}
export const { reteta } = traseu;
export const { lungime: LUNGIME, ancore: ANCORE, bucati: BUCATI, lanturi: LANTURI, periculoase: PERICULOASE, hauri: HAURI, stanci: STANCI, marcaje: MARCAJE, stalpi: STALPI, locuri: LOCURI, pereti: PERETI, arbori: ARBORI } = reteta;

/** metrul din potecă → secunda din video */
export function secunda(s: number): number {
  let i = 1;
  while (i < ANCORE.length - 1 && s > ANCORE[i]![1]) i++;
  const [a, b] = [ANCORE[i - 1]!, ANCORE[i]!];
  return Math.round(a[0] + ((s - a[1]) / (b[1] - a[1])) * (b[0] - a[0]));
}

export function bucata(s: number): Bucata {
  let i = 0;
  while (i < BUCATI.length - 1 && BUCATI[i + 1]!.de <= s) i++;
  const [a, b] = [BUCATI[i]!, BUCATI[i + 1] ?? BUCATI[i]!];
  const k = Math.min(1, Math.max(0, (s - b.de + 5) / 5)); // pe ultimii 5 m trece în următoarea
  const m = (x: number, y: number) => x + (y - x) * k;
  return { de: a.de, lat: m(a.lat, b.lat), pietris: m(a.pietris, b.pietris), bolovani: m(a.bolovani, b.bolovani), stanca: m(a.stanca, b.stanca), mal: m(a.mal, b.mal) };
}
