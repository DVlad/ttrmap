// UTMB, secțiunea 20: Grand Col Ferret – La Peule. Metrii sunt de la Grand Col Ferret (s = 0). Secunda din film ↔ metrul: din altitudinea scrisă pe imagine, potrivită cu relieful din 10 în 10 secunde.
// Aici laterala se scrie după mers: + la dreapta, − la stânga; `pe` o întoarce cum o cere motorul. Muntele stă în stânga, valea (Combe des Fonds) cade în dreapta; numai pe cele două întoarceri de deasupra stânei e invers.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[11870, 0], [11890, 38], [11910, 88], [11930, 150], [11950, 214], [11970, 274], [11990, 330], [12010, 390], [12030, 448], [12050, 508], [12070, 562], [12090, 616], [12110, 670], [12130, 726], [12150, 786], [12170, 840], [12190, 896], [12210, 954], [12230, 1018], [12250, 1080], [12270, 1140], [12290, 1204], [12310, 1270], [12330, 1334], [12350, 1390], [12370, 1452], [12390, 1514], [12410, 1568], [12430, 1622], [12450, 1678], [12470, 1730], [12490, 1790], [12510, 1850], [12530, 1906], [12550, 1954], [12570, 1998], [12590, 2046], [12610, 2098], [12630, 2154], [12650, 2210], [12670, 2264], [12690, 2322], [12710, 2382], [12730, 2442], [12750, 2498], [12770, 2550], [12790, 2604], [12810, 2660], [12830, 2716], [12850, 2770], [12870, 2816], [12890, 2868], [12910, 2934], [12930, 2996], [12950, 3046], [12970, 3096], [12990, 3148], [13010, 3200], [13030, 3252], [13050, 3308], [13070, 3368], [13090, 3428], [13110, 3492], [13130, 3554], [13140, 3584]];
/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-60, 3026, 1], [3026, 3096, -1], [3096, 3432, 1], [3432, 3592, -1], [3592, 3700, 1]];
const pe = (s: number, d: number) => +(d * -(SUS.find(([a, b]) => s >= a && s < b)?.[2] ?? 1)).toFixed(2);
/** sorți care ies mereu la fel */
let samanta = 31; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.45]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 1.3 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.8)).toFixed(2), 0.42]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 4, pietris: 0.8, bolovani: 0.1, stanca: 0, mal: 0 }, // platoul șeii, larg și bătătorit, ca la capătul secțiunii 19
  { de: 14, lat: 2.4, pietris: 0.56, bolovani: 0.09, stanca: 0, mal: 0.14 }, // șaua, șist cenușiu bătătorit
  { de: 45, lat: 1.7, pietris: 0.49, bolovani: 0.09, stanca: 0, mal: 0.21 },
  { de: 130, lat: 2.6, pietris: 0.52, bolovani: 0.12, stanca: 0, mal: 0.28 }, // cărări care se împletesc prin pășune
  { de: 420, lat: 1.8, pietris: 0.45, bolovani: 0.09, stanca: 0, mal: 0.28 },
  { de: 480, lat: 2.8, pietris: 0.6, bolovani: 0.15, stanca: 0, mal: 0.28 }, // ravena
  { de: 560, lat: 2.4, pietris: 0.56, bolovani: 0.12, stanca: 0, mal: 0.21 },
  { de: 740, lat: 1.8, pietris: 0.52, bolovani: 0.09, stanca: 0, mal: 0.35 },
  { de: 885, lat: 2.4, pietris: 0.68, bolovani: 0.21, stanca: 0, mal: 0.07 }, // evantaiul de grohotiș
  { de: 975, lat: 1.7, pietris: 0.45, bolovani: 0.12, stanca: 0, mal: 0.28 },
  { de: 1560, lat: 2.3, pietris: 0.45, bolovani: 0.18, stanca: 0, mal: 0.28 }, // făgașe
  { de: 1670, lat: 1.5, pietris: 0.34, bolovani: 0.09, stanca: 0, mal: 0.28 },
  { de: 1860, lat: 1.3, pietris: 0.26, bolovani: 0.06, stanca: 0, mal: 0.35 }, // balconul, pământ bătut
  { de: 1972, lat: 1.3, pietris: 0.68, bolovani: 0.24, stanca: 0, mal: 0.42 }, // surpătura
  { de: 2118, lat: 1.2, pietris: 0.26, bolovani: 0.07, stanca: 0, mal: 0.35 },
  { de: 2310, lat: 1.3, pietris: 0.38, bolovani: 0.15, stanca: 0, mal: 0.49 },
  { de: 2440, lat: 1.2, pietris: 0.26, bolovani: 0.07, stanca: 0, mal: 0.35 },
  { de: 3470, lat: 1.3, pietris: 0.45, bolovani: 0.18, stanca: 0, mal: 0.42 }, // pe lângă stânca deschisă
  { de: 3575, lat: 1.4, pietris: 0.38, bolovani: 0.06, stanca: 0, mal: 0.14 },
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Grand Col Ferret" }, { s: 95, nume: "Intrarea în pășune" }, { s: 290, nume: "Malul de șist" }, { s: 510, nume: "Ravena" }, { s: 640, nume: "Lespezile cenușii" }, { s: 800, nume: "Malul negru" }, { s: 900, nume: "Evantaiul de grohotiș" }, { s: 1150, nume: "Jalonul alb-roșu" },
  { s: 1350, nume: "Pășunea domoală" }, { s: 1580, nume: "Făgașele" }, { s: 1870, nume: "Începe balconul" }, { s: 1975, nume: "Surpătura" }, { s: 2130, nume: "Balconul de iarbă" }, { s: 2350, nume: "Malul rupt" }, { s: 2560, nume: "Gardul păstorilor" }, { s: 2740, nume: "Pășunea vacilor" },
  { s: 3030, nume: "Prima întoarcere" }, { s: 3096, nume: "A doua întoarcere" }, { s: 3200, nume: "Terasele bătute de vite" }, { s: 3365, nume: "Stâlpul cu semn" }, { s: 3434, nume: "Cotul de deasupra stânei" }, { s: 3520, nume: "Stânca deschisă" }, { s: 3589, nume: "La Peule" },
];

const FETE: Reteta["fete"] = ([
  [16, 20, -26, 22, "grohotis", 0.9], [12, 48, -13, 18, "grohotis", 0.9], [120, 160, -7, 2, "grohotis", 0.6], [272, 306, -9, 6, "grohotis", 0.8], [480, 545, -7, 9, "grohotis", 0.8], [560, 612, 1, 7, "grohotis", 0.55], [612, 668, -5, 3, "grohotis", 0.85],
  [785, 822, -7, -1, "grohotis", 0.9], [868, 950, -60, 34, "grohotis", 1], [975, 1000, 9, 24, "grohotis", 0.8], [1128, 1160, -5, -1, "pamant", 0.6], [1325, 1350, -2, 6, "pamant", 0.7], [1560, 1660, -4, 4, "grohotis", 0.55], [1690, 1720, 5, 14, "pamant", 0.7],
  [1974, 1996, -9, 3, "grohotis", 0.9], [1996, 2024, -30, 9, "grohotis", 1], [2024, 2060, -34, 13, "grohotis", 1], [2060, 2084, -26, 20, "grohotis", 1], [2084, 2116, -8, 5, "grohotis", 0.95],
  [2312, 2350, -5, -0.7, "grohotis", 0.8], [2390, 2440, -11, -0.7, "grohotis", 0.6], [2390, 2440, -11, -0.7, "pamant", 0.7], [2655, 2675, 1, 4, "grohotis", 0.6], [2850, 2880, -3, -0.7, "pamant", 0.6], [3072, 3092, 0.7, 4, "grohotis", 0.6], [3160, 3182, 1, 9, "grohotis", 0.6], [3250, 3268, 3, 9, "grohotis", 0.6],
  [3340, 3375, -5, -1, "pamant", 0.5], [3478, 3545, 0.7, 12, "grohotis", 0.7], [3478, 3545, 0.7, 12, "pamant", 0.5],
] as const).map(([a, b, d0, d1, fel, tare]) => { const [u, v] = [pe((a + b) / 2, d0), pe((a + b) / 2, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

const STANCI: Reteta["stanci"] = camp([
  [14, 45, 3, 16, 30, 0.15, 0.35], [14, 45, -12, -3, 12, 0.15, 0.4], [-34, 14, 9, 18, 14, 0.12, 0.3], [60, 300, -14, -2, 40, 0.2, 0.7], [272, 310, -8, 6, 26, 0.2, 0.4], [310, 480, -14, 10, 30, 0.2, 0.7], [480, 545, -7, 9, 34, 0.2, 0.4], [612, 668, -6, 5, 24, 0.2, 0.6], [785, 822, -5, -1.5, 14, 0.2, 0.6],
  [868, 950, -40, 24, 120, 0.15, 0.4], [960, 1010, 6, 24, 26, 0.2, 0.6], [1000, 1180, -10, 8, 26, 0.2, 0.6], [1560, 1660, -4, 4, 14, 0.2, 0.5],
  [1974, 2116, -18, -1.4, 110, 0.15, 0.45], [1980, 2100, 1.4, 14, 60, 0.15, 0.32], [2310, 2440, -9, -1.5, 34, 0.15, 0.5], [2500, 2900, -10, 6, 20, 0.15, 0.4], [3478, 3545, 1.4, 10, 30, 0.15, 0.6],
]);

/** Stânca la zi: [metrul, la dreapta (+) sau la stânga (−) mersului, lungime, lățime, cât iese, felul, cât de deschisă] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
const AFLORIMENTE: Reteta["aflorimente"] = ([
  [18, 9, 9, 3, 0.7], [30, 7, 7, 2.4, 0.6], [286, -4, 12, 2.4, 1], [508, -4, 8, 2, 0.8], [804, -3.4, 22, 2.2, 1.1],
  [2094, -3.4, 14, 3, 2.2], [3492, 3.4, 16, 5, 2.6, "plan", 1.2], [3510, 3.6, 14, 5, 2.8, "plan", 1.25], [3530, 3.6, 14, 4, 2, "plan", 1.15],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

/** afin, smirdar și arini mici: [de la, până la, laterala de la, până la, câte, raza de la, până la, înălțimea față de rază] */
const TUFE: Reteta["tufe"] = ([[1260, 1500, -14, -3, 30, 0.4, 1, 0.45], [1690, 1960, -14, -2, 60, 0.4, 1, 0.45], [1900, 1950, 2, 6, 10, 0.5, 1, 0.7], [2044, 2052, -4, -2.4, 4, 0.9, 1.4, 0.8], [2120, 2300, -14, -2, 40, 0.4, 0.9, 0.45], [2440, 2660, -14, -2.4, 60, 0.4, 1, 0.5], [2700, 3020, -14, -2.4, 60, 0.4, 1, 0.5], [3040, 3090, 3, 14, 14, 0.5, 1.1, 0.6], [3180, 3420, -16, -5, 50, 0.5, 1.5, 0.75], [3440, 3590, 6, 18, 16, 0.5, 1.2, 0.7]] as const)
  .flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1); return [s, pe(s, intre(d0, d1)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

/** Piramida de lespezi cu borna de granit deasupra, din șa: felii de zid din ce în ce mai înguste și mai înalte; [jumătatea laturii, înălțimea]. Aceeași ca la capătul secțiunii 19. */
const BORNA: [number, number] = [-6, -3.6]; // [metrul, laterala, după mers]
const PIRAMIDA: Reteta["imprejmuiri"] = ([[0.76, 0.25], [0.71, 0.45], [0.66, 0.65], [0.61, 0.85], [0.56, 1.05], [0.51, 1.25], [0.46, 1.42], [0.41, 1.58]] as const).flatMap(([r, h]) => [-(r - 0.22), 0, r - 0.22].map((l): [number, number, number, number, "zid"] => [BORNA[0] - r, BORNA[0] + r, +(pe(-6, BORNA[1]) + l).toFixed(2), h, "zid"]));

const PERICULOASE: Reteta["periculoase"] = [
  // surpătura: poteca trece pe pietriș fugit, pe o pantă care cade în dreapta aproape o sută de metri, până la pârâu
  [1980, 2112],
];

const sectiunea: Reteta = {
  id: "utmb-20", nume: "UTMB 20: Grand Col Ferret – La Peule", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 20",
  sensuri: [
    { nume: "Spre La Peule", verb: "Spre La Peule", bucata: "De la Grand Col Ferret la La Peule", capat: "Ai ajuns la La Peule", rest: "Aici se termină secțiunea 20." },
    { nume: "Spre Grand Col Ferret", verb: "Spre Grand Col Ferret", bucata: "De la La Peule la Grand Col Ferret", capat: "Ai ajuns la Grand Col Ferret", rest: "Aici începe secțiunea 20." },
  ],
  video: "https://youtu.be/P8sFOSV_bqQ", autor: "Trail With Ben", lungime: 3589, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, peticeZapada: [[-690, 345, 14, 4, 40], [-520, 560, 18, 4, 10]], zareDinPoza: 0.9, jnepeni: 130, sist: true, lespezi: 0.2, inierbat: 0.4, tufeVerzi: true, vreme: { toamna: 0, nori: 0, senin: 1, limbi: [790, 0.3] }, granit: [-2600, -2000, 309, 800], neaPoza: [650, 0.36, 1.3], pajisti: [[-1250, -100, 650, 1]],
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 0.7, privireHau: 0.6, ceata: 0.00005, deJos: 0x8a9658 }, pamantGalben: [[430, 400], [387, 160]], galbenTon: [1.12, 1.3, 1.6], pamantTon: [0.8, 0.78, 0.74],
  ancore: ANCORE, bucati: BUCATI, drumuri: [], locuri: LOCURI, sus: SUS, fete: FETE, stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, periculoase: PERICULOASE,
  // piramida și borna din șa, apoi firul păstorilor, pe marginea dinspre vale
  curti: [[-41, 14, -8, 8, "pietris"]],
  imprejmuiri: [...PIRAMIDA, [BORNA[0] - 0.13, BORNA[0] + 0.13, pe(-6, BORNA[1]), 2.25, "beton"], [2540, 2700, pe(2600, 3), 0.9, "sarma"], [3290, 3420, pe(3300, 2.4), 0.9, "sarma"]],
  cruci: [[-4, pe(-4, 42), 4]], jaloane: [[1146, pe(1146, -4.5), 1.6], [3578, pe(3578, 14), 6]],
  stalpi: [[-6, pe(-6, -3.35), [["La Peule", "", 1.4], ["Arnouvaz", "", -1.7]]]],
  fiare: [[3366, pe(3366, 1.9), 1.1, true]],
  caseAltfel: [[0, { fel: -1 }], [1, { etaje: 1, pereti: "alb", acoperis: "tabla" }]],
  santuri: [[1190, 1300, pe(1200, 2.4), 0.8, 0.12], [1330, 1500, pe(1400, 2), 0.7, 0.15], [1760, 1850, pe(1800, 1.6), 0.6, 0.15], [2240, 2270, pe(2250, 1), 0.4, 0.15], [2930, 3020, pe(2950, 0.8), 0.35, 0.18], [3120, 3240, pe(3200, 0.8), 0.35, 0.2], [3290, 3420, pe(3300, 0.8), 0.35, 0.2]],
  lanturi: [], hauri: [], marcaje: [], pereti: [], arbori: [], codru: [], plante: [], scari: [], busteni: [], cioturi: [], radacini: [],
  iarba: [[-40, 60, 0.3, 0.2, 0], [60, 1250, 0.35, 0.8, 0.05], [1250, 1870, 0.45, 0.8, 0.05], [1870, 2500, 0.55, 0.7, 0.1], [2500, 3700, 0.5, 0.7, 0.15]],
};
export default sectiunea;
