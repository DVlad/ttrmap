// Rețeta unui traseu: ce se pune pe teren, metru cu metru. Vine în fișierul traseului (src/trasee/, împachetat de construieste.mjs).
import { traseu } from "./traseu";

/** felul potecii pe bucăți: lățime (m), cât pietriș, câte pietre mari, câtă stâncă la zi, cât de scurmat e malul */
export interface Bucata { de: number; lat: number; pietris: number; bolovani: number; stanca: number; mal: number }
/** [s, lateral (+ sus, − jos), lat, înalt, lung, cât intră în pământ] */
export type Stanca = [s: number, lateral: number, lat: number, inalt: number, lung: number, ingropat: number, fel?: "neted" | "muschi"];
/** Ce se vede pe o fâșie de teren: lespede netedă, pământ galben spălat de ape, grohotiș, pământ gol. */
export type FelFata = "neted" | "galben" | "grohotis" | "pamant";
/** Plante cu frunza mare sau cu flori înalte, care ies din iarbă. */
export type FelPlanta = "brusture" | "stevie" | "zburatoare" | "feriga";
/** `capat` și `rest`: ce scrie când ai ajuns la capăt. */
export interface Sens { nume: string; verb: string; bucata: string; capat: string; rest: string }
export interface Reteta {
  id: string; nume: string; descriere: string; video: string; autor: string; lungime: number; cabana: boolean;
  /** cele două sensuri: cum e scris traseul (de la s = 0) și întors. `verb` e pe butonul care te întoarce din mers. */
  sensuri: [Sens, Sens];
  ancore: [secunda: number, s: number][]; bucati: Bucata[]; periculoase: [number, number][];
  /** ce ține mâna: de la, până la, pe ce parte a mersului, lanț cu zale sau cablu de oțel */
  lanturi: [de: number, la: number, parte: "stanga" | "dreapta", fel: "lant" | "cablu", /** întins peste lespezile de lângă potecă, nu pe stâlpi */ pePiatra?: true][];
  /** unde relieful de 30 m încurcă versanții: +1 = muntele e la stânga mersului, −1 = la dreapta */
  sus: [de: number, la: number, semn: 1 | -1][];
  hauri: [de: number, la: number, buza: number, h: number, panta: number, stanca: number, ravena: boolean][];
  stanci: Stanca[]; marcaje: [number, number][]; stalpi: [number, number][]; locuri: { s: number; nume: string }[];
  pereti: [de: number, la: number, lateral: number, h: number][]; arbori: [s: number, lateral: number, h: number][];
  /** unde poteca trece prin pădure deasă, deși harta coroanelor are goluri: [de la, până la, câți arbori la 10 m] */
  codru: [de: number, la: number, cati: number][];
  /** [de la, până la, lateral de la, lateral până la, felul, cât de tare 0–1] */
  fete: [de: number, la: number, l0: number, l1: number, fel: FelFata, tare: number][];
  /** desimea = câte la metru de potecă; lateralele cu + spre munte */
  plante: [de: number, la: number, fel: FelPlanta, desime: number, l0: number, l1: number][];
  /** stâlpi de fier pe marginea dinspre vale: [s, lateral, înălțime, vopsit galben] */
  fiare: [s: number, lateral: number, h: number, galben: boolean][];
  /** trepte prinse pe pământ, ca o scară culcată: [de la, până la] */
  scari: [number, number][];
  /** bușteni căzuți: [s, lateral, unghiul față de potecă (grade), lungime, rază] și cioturi: [s, lateral, rază, înălțime] */
  busteni: [s: number, lateral: number, unghi: number, lung: number, raza: number][]; cioturi: [s: number, lateral: number, raza: number, h: number][];
  /** rădăcini peste potecă: [de la, până la, câte] */
  radacini: [de: number, la: number, cate: number][];
}
export const { reteta } = traseu;
export const { lungime: LUNGIME, ancore: ANCORE, bucati: BUCATI, lanturi: LANTURI, periculoase: PERICULOASE, hauri: HAURI, stanci: STANCI, marcaje: MARCAJE, stalpi: STALPI, locuri: LOCURI, pereti: PERETI, arbori: ARBORI, codru: CODRU, sus: SUS, fete: FETE, plante: PLANTE, fiare: FIARE, scari: SCARI, busteni: BUSTENI, cioturi: CIOTURI, radacini: RADACINI } = reteta;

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
