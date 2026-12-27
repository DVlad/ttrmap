// UTMB, secțiunea 21: La Peule – La Fouly. Metrii sunt de la La Peule (s = 0). Secunda din film ↔ metrul: din altitudinea scrisă pe imagine, citită din 10 în 10 secunde, și din repere (văiugi, căsuțe, poduri, răscruci).
// Aici laterala se scrie după mers: + la dreapta, − la stânga; `pe` o întoarce cum o cere motorul. Până la căsuța Pramplo muntele e în stânga, iar Val Ferret cade în dreapta; pe coborârea prin pădure e invers.
// Filmul nu intră în satul Ferret: rămâne pe malul stâng al Dransei (date/utmb-21.py). Pe ultimii 130 m linia ține ulița Petite Combe, paralelă cu strada mare din film, ca să se lege cu secțiunea 22.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[13040, -240], [13140, 0], [13160, 65], [13180, 114], [13200, 175], [13220, 236], [13240, 300], [13260, 361], [13280, 422], [13300, 475], [13320, 524], [13340, 561], [13360, 610], [13380, 655], [13400, 688], [13410, 712], [13420, 736], [13440, 776], [13460, 824], [13480, 855], [13500, 887], [13520, 947], [13540, 995], [13560, 1039], [13580, 1091], [13600, 1127], [13604, 1133], [13620, 1155], [13640, 1188], [13660, 1225], [13680, 1257], [13700, 1290], [13720, 1323], [13740, 1352], [13760, 1377], [13780, 1405], [13800, 1438], [13820, 1463], [13840, 1492], [13860, 1524], [13880, 1557], [13900, 1590], [13920, 1631], [13940, 1679], [13960, 1728], [13980, 1781], [14000, 1830], [14010, 1850], [14020, 1866], [14040, 1917], [14060, 1973], [14080, 2025], [14100, 2052], [14120, 2100], [14140, 2159], [14160, 2219], [14180, 2267], [14200, 2302], [14220, 2354], [14240, 2393], [14247, 2410], [14260, 2441], [14280, 2485], [14300, 2533], [14320, 2585], [14340, 2645], [14360, 2701], [14380, 2757], [14400, 2817], [14420, 2873], [14440, 2918], [14460, 2950], [14480, 2998], [14500, 3038], [14520, 3082], [14540, 3130], [14560, 3186], [14580, 3230], [14600, 3278], [14620, 3310], [14640, 3354], [14660, 3402], [14680, 3430], [14700, 3458], [14710, 3478], [14720, 3499], [14740, 3544], [14760, 3602], [14780, 3675], [14800, 3737], [14820, 3795], [14838, 3840], [14840, 3845], [14847, 3862], [14860, 3888], [14880, 3921], [14900, 3969], [14920, 4009], [14940, 4053], [14948, 4076], [14960, 4108], [14980, 4170], [14984, 4182], [15000, 4239], [15020, 4307], [15040, 4375], [15060, 4443], [15080, 4519], [15100, 4596], [15120, 4668], [15140, 4744], [15160, 4820], [15180, 4896], [15200, 4972], [15212, 5018], [15220, 5034], [15222, 5038], [15240, 5096], [15252, 5126], [15260, 5149], [15280, 5208], [15300, 5271], [15320, 5337], [15340, 5404], [15360, 5470], [15380, 5537], [15400, 5604], [15420, 5670], [15440, 5745], [15460, 5815], [15465, 5832], [15480, 5874], [15500, 5934], [15512, 5968]];
/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-60, 2470, 1], [2470, 3478, -1], [3478, 4076, 1], [4076, 4180, -1], [4180, 5028, 1], [5028, 6100, -1]];
const pe = (s: number, d: number) => +(d * -(SUS.find(([a, b]) => s >= a && s < b)?.[2] ?? 1)).toFixed(2);
/** sorți care ies mereu la fel */
let samanta = 57; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.45]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 1.3 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.8)).toFixed(2), 0.42]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 1.4, pietris: 0.38, bolovani: 0.04, stanca: 0, mal: 0.14 }, // cotul de la stână, ca la capătul secțiunii 20
  { de: 40, lat: 0.8, pietris: 0.2, bolovani: 0.02, stanca: 0, mal: 0.3 }, // șanțul bătut de vite, prin pășune
  { de: 470, lat: 1.1, pietris: 0.3, bolovani: 0.05, stanca: 0, mal: 0.3 }, // printre sălcii și anini
  { de: 540, lat: 1.1, pietris: 0.6, bolovani: 0.13, stanca: 0, mal: 0.35 }, // lespezi mărunte
  { de: 576, lat: 1, pietris: 0.25, bolovani: 0.04, stanca: 0, mal: 0.3 },
  { de: 655, lat: 1, pietris: 0.75, bolovani: 0.1, stanca: 0, mal: 0.45 }, // văiuga cu șist negru
  { de: 745, lat: 1.7, pietris: 0.3, bolovani: 0.04, stanca: 0, mal: 0.15, verde: 0.55 }, // drum vechi, înierbat, printre anini
  { de: 1040, lat: 1.2, pietris: 0.6, bolovani: 0.07, stanca: 0, mal: 0.35 },
  { de: 1118, lat: 1.1, pietris: 0.85, bolovani: 0.12, stanca: 0, mal: 0.3 }, // văiuga cu lespezi
  { de: 1142, lat: 1.4, pietris: 0.65, bolovani: 0.05, stanca: 0, mal: 0.1 },
  { de: 1172, lat: 1.7, pietris: 0.25, bolovani: 0.03, stanca: 0, mal: 0.15, verde: 0.55 }, // urcă, drum înierbat
  { de: 1300, lat: 1.5, pietris: 0.22, bolovani: 0.03, stanca: 0, mal: 0.2, verde: 0.4 },
  { de: 1485, lat: 1.4, pietris: 0.7, bolovani: 0.07, stanca: 0, mal: 0.35 }, // pământ gol, apoi pietriș
  { de: 1530, lat: 1, pietris: 0.3, bolovani: 0.04, stanca: 0, mal: 0.25 },
  { de: 1600, lat: 0.8, pietris: 0.25, bolovani: 0.02, stanca: 0, mal: 0.2 }, // pajiștea
  { de: 1810, lat: 1, pietris: 0.8, bolovani: 0.1, stanca: 0, mal: 0.4 }, // râpele de șist
  { de: 1885, lat: 0.9, pietris: 0.4, bolovani: 0.05, stanca: 0, mal: 0.2 },
  { de: 1960, lat: 0.8, pietris: 0.18, bolovani: 0.03, stanca: 0, mal: 0.25 }, // pe sub larice, apoi de-a coasta
  { de: 2290, lat: 0.6, pietris: 0.18, bolovani: 0.02, stanca: 0, mal: 0.35 }, // prin măcriș
  { de: 2392, lat: 2, pietris: 0.55, bolovani: 0.05, stanca: 0, mal: 0.1 }, // la căsuță
  { de: 2432, lat: 1.1, pietris: 0.45, bolovani: 0.07, stanca: 0, mal: 0.2 },
  { de: 2540, lat: 1.3, pietris: 0.6, bolovani: 0.08, stanca: 0, mal: 0.3 }, // de-a coasta, spre pădure
  { de: 2800, lat: 1.1, pietris: 0.25, bolovani: 0.05, stanca: 0, mal: 0.25 }, // rariștea de larice
  { de: 3020, lat: 1.2, pietris: 0.35, bolovani: 0.04, stanca: 0, mal: 0.1 }, // muchia cu iarbă
  { de: 3180, lat: 1, pietris: 0.5, bolovani: 0.07, stanca: 0, mal: 0.35 },
  { de: 3256, lat: 1, pietris: 0.3, bolovani: 0.06, stanca: 0, mal: 0.4 }, // pădurea abruptă
  { de: 3445, lat: 0.9, pietris: 0.3, bolovani: 0.03, stanca: 0, mal: 0.1 },
  { de: 3474, lat: 1.6, pietris: 0.45, bolovani: 0.05, stanca: 0, mal: 0.15 }, // pe malul Dransei
  { de: 3690, lat: 2.6, pietris: 0.75, bolovani: 0.06, stanca: 0, mal: 0.1 }, // luminișul cu pietriș
  { de: 3772, lat: 1.7, pietris: 0.4, bolovani: 0.07, stanca: 0, mal: 0.2 },
  { de: 3862, lat: 1.3, pietris: 0.35, bolovani: 0.05, stanca: 0, mal: 0.3 },
  { de: 3932, lat: 0.9, pietris: 0.2, bolovani: 0.02, stanca: 0, mal: 0.15 }, // de-a coasta, prin fâneață
  { de: 4074, lat: 3, pietris: 0.45, bolovani: 0.01, stanca: 0, mal: 0.05 }, // drumul de pietriș
  { de: 4240, lat: 3.8, pietris: 0.45, bolovani: 0.02, stanca: 0, mal: 0.05 }, // lat, pe marginea albiei
  { de: 4550, lat: 2.8, pietris: 0.42, bolovani: 0.02, stanca: 0, mal: 0.08 },
  { de: 4600, lat: 5, pietris: 0.45, bolovani: 0.03, stanca: 0, mal: 0 },
  { de: 5012, lat: 2.6, pietris: 0.42, bolovani: 0.01, stanca: 0, mal: 0.05 }, // podul, apoi aleea
  { de: 5126, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 }, // șoseaua
  { de: 5834, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 }, // ulița Petite Combe
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[5126, 5834, 5.5, "asfalt"], [5834, 6008, 4, "asfalt"]];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "La Peule" }, { s: 90, nume: "Poteca vitelor" }, { s: 475, nume: "Primii anini" }, { s: 585, nume: "Sub molidul gros" }, { s: 690, nume: "Văiuga neagră" }, { s: 790, nume: "Drumul înierbat" }, { s: 1128, nume: "Văiuga cu lespezi" }, { s: 1200, nume: "Urcușul prin anini" },
  { s: 1300, nume: "Primele larice" }, { s: 1505, nume: "Malul gol" }, { s: 1640, nume: "Pajiștea de deasupra văii" }, { s: 1835, nume: "Râpele de șist" }, { s: 1892, nume: "Cei doi zâmbri" }, { s: 1990, nume: "Pe sub larice" }, { s: 2100, nume: "Coasta înclinată" }, { s: 2330, nume: "Măcrișul" }, { s: 2410, nume: "Căsuța Pramplo" },
  { s: 2500, nume: "Ocolul de sub căsuță" }, { s: 2620, nume: "De-a coasta, spre pădure" }, { s: 2850, nume: "Rariștea de larice" }, { s: 3090, nume: "Laricele singuratic" }, { s: 3150, nume: "Muchia de deasupra satului Ferret" }, { s: 3270, nume: "Pădurea abruptă" }, { s: 3474, nume: "Puntea spre Ferret" }, { s: 3560, nume: "Pe malul Dransei" },
  { s: 3720, nume: "Luminișul cu pietriș" }, { s: 3850, nume: "Puntea peste Merdenson" }, { s: 3990, nume: "Fâneața de pe coastă" }, { s: 4080, nume: "Drumul de pietriș" }, { s: 4180, nume: "Întoarcerea de sub molizi" }, { s: 4400, nume: "Lângă apă" }, { s: 4750, nume: "Albia largă" }, { s: 5028, nume: "Podul peste Dranse" },
  { s: 5130, nume: "Șoseaua" }, { s: 5215, nume: "Căsuțele din poiană" }, { s: 5420, nume: "Parapetul" }, { s: 5790, nume: "Parcarea" }, { s: 5845, nume: "Petite Combe" }, { s: 5961, nume: "La Fouly" },
];

const FETE: Reteta["fete"] = ([
  [15, 60, -9, -1, "pamant", 0.7], [40, 95, 1, 9, "pamant", 0.5], [268, 276, -5, -3, "pamant", 0.8], [540, 576, -1.4, 0.8, "grohotis", 0.6],
  // văiuga neagră: malul de șist din stânga, apoi firul de grohotiș
  [655, 692, -5, 1.6, "grohotis", 0.8], [692, 726, -14, 20, "grohotis", 0.75], [698, 718, -34, 34, "grohotis", 0.95], [1050, 1118, -3, 0.8, "grohotis", 0.6], [1120, 1142, -30, 34, "grohotis", 0.95], [1142, 1170, -1.5, 1.5, "grohotis", 0.6],
  [1480, 1500, -3, 2, "pamant", 0.7], [1500, 1532, -1.6, 1.4, "grohotis", 0.8],
  // râpele de șist: coasta fugită, din mal până jos
  [1808, 1836, -5, 26, "grohotis", 0.9], [1836, 1872, -8, 44, "grohotis", 1], [1872, 1890, -3, 10, "grohotis", 0.7], [1945, 1955, 0.8, 5, "pamant", 0.4],
  [2388, 2430, -4, 3.5, "pamant", 0.6], [2388, 2430, -4, 3.5, "grohotis", 0.4], [2470, 2535, -3, 3, "pamant", 0.45], [2540, 2760, -2.4, 1.4, "grohotis", 0.4], [2795, 2815, 0.7, 3, "pamant", 0.7],
  [3130, 3178, -3, 2, "pamant", 0.35], [3186, 3222, 2, 12, "pamant", 0.8], [3186, 3222, 2, 10, "grohotis", 0.4], [3256, 3445, -8, 9, "pamant", 0.35],
  [3480, 3500, -2, 5, "pamant", 0.4], [3575, 3625, -7, -1, "pamant", 0.7], [3560, 3590, 2, 8, "grohotis", 0.5], [3690, 3772, -4, 6, "grohotis", 0.85], [3740, 3790, -9, -2, "pamant", 0.5], [3772, 3836, -3, 3, "pamant", 0.5],
  [3862, 3905, -2.4, 1.2, "pamant", 0.45], [4180, 4215, 2, 7, "pamant", 0.6],
  // pietrișul albiei, până în drum
  [4240, 4420, 1, 9, "grohotis", 0.75], [4420, 4470, -4, 9, "grohotis", 0.8], [4550, 4600, 2, 8, "grohotis", 0.6], [4600, 5010, -3.4, 13, "grohotis", 1], [4660, 4690, -9, -3, "grohotis", 0.7],
] as const).map(([a, b, d0, d1, fel, tare]) => { const [u, v] = [pe((a + b) / 2, d0), pe((a + b) / 2, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

const STANCI: Reteta["stanci"] = [...camp([
  [20, 60, -9, -2, 14, 0.12, 0.3], [540, 576, -1.4, 1.4, 14, 0.12, 0.3], [655, 735, -7, -1.2, 40, 0.12, 0.45], [690, 730, -18, 18, 70, 0.12, 0.5], [1118, 1144, -20, -1.3, 70, 0.15, 0.6], [1118, 1144, 1.3, 22, 50, 0.15, 0.55], [1500, 1530, -3, 2, 10, 0.1, 0.2],
  [1808, 1885, -7, -1.2, 34, 0.12, 0.45], [1808, 1885, 1.3, 26, 80, 0.12, 0.45], [1900, 1950, -8, 6, 10, 0.2, 0.7], [2395, 2470, -4, 5, 18, 0.12, 0.35], [2560, 2760, -4, 3, 30, 0.12, 0.35], [2900, 3010, -9, 9, 14, 0.2, 0.7], [3130, 3240, -8, 6, 26, 0.12, 0.4],
  [3256, 3440, -7, 8, 34, 0.2, 0.7], [3484, 3560, 5, 13, 40, 0.3, 1.3], [3560, 3660, 8, 16, 40, 0.3, 1.2], [3690, 3770, 3, 14, 60, 0.15, 0.7], [3835, 3842, -5, 5, 10, 0.3, 0.8],
  [4240, 4420, 4, 12, 90, 0.2, 1.1], [4420, 4600, 4, 12, 80, 0.25, 1.3], [4600, 5010, 4, 18, 240, 0.15, 0.8], [4650, 4700, -9, -3.5, 40, 0.2, 0.7], [5010, 5020, 3, 9, 12, 0.5, 1.3], [5036, 5046, 2.6, 12, 26, 0.7, 1.7, 0.7],
  [5195, 5260, 5, 12, 12, 0.6, 1.8], [5195, 5260, -16, -6, 6, 0.3, 0.9],
]),
  // bolovanii de deasupra drumului (14970–14976), cel de la marginea șoselei (15256) și cei din pădure (15286)
  [4142, pe(4142, 8), 3, 1.1, 3.6, 0.4], [4164, pe(4164, 9), 3.6, 2, 4.6, 0.4], [4169, pe(4169, 12), 2, 1.2, 2.6, 0.4], [4408, pe(4408, 5.5), 2.2, 1.3, 3, 0.4], [5139, pe(5139, 9.5), 3.2, 2.4, 3.8, 0.3], [5222, pe(5222, 9), 3, 1.5, 5, 0.4], [5231, pe(5231, 10), 3, 1.8, 4, 0.4], [5164, pe(5164, -14), 1.8, 1, 2.4, 0.4], [2417, pe(2417, 1.6), 0.7, 0.5, 0.8, 0.3]];

/** Stânca la zi: [metrul, la dreapta (+) sau la stânga (−) mersului, lungime, lățime, cât iese, felul, cât de deschisă] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // șistul în lespezi din malul văiugii negre și colții de calcar de deasupra ei
  [664, -2.6, 9, 2, 2, "strate", 0.5], [674, -2.8, 7, 2, 1.6, "strate", 0.5], [700, -46, 14, 6, 5, "bloc"], [712, -50, 9, 5, 4, "bloc"], [735, -52, 10, 5, 4.5, "bloc"], [1132, -4.4, 6, 2.6, 0.9, "plan", 1], [1842, -3.4, 10, 2.4, 1.6, "plan", 0.55], [1856, -3.6, 9, 2.4, 1.4, "plan", 0.6], [1915, -4.5, 2.2, 1.4, 0.4, "bloc"],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

/** Anini, sălcii și afin: [de la, până la, laterala de la, până la, câte, raza de la, până la, înălțimea față de rază] */
const TUFE: Reteta["tufe"] = ([
  [330, 470, -16, -5, 30, 0.6, 1.2, 0.7], [420, 480, 2, 9, 26, 0.6, 1.2, 0.7],
  [472, 545, -12, -1.6, 110, 0.8, 1.6, 1], [472, 560, 1.4, 11, 120, 0.6, 1.2, 0.75], [545, 655, -10, -1.5, 130, 0.9, 1.9, 1.15], [560, 655, 1.7, 9, 60, 0.8, 1.5, 1], [655, 692, 2, 9, 30, 0.8, 1.6, 1.05], [664, 690, -10, -5, 24, 0.9, 1.7, 1.1],
  [735, 900, -11, -1.8, 200, 0.9, 1.9, 1.2], [735, 800, 1.8, 10, 80, 0.7, 1.3, 0.8], [800, 900, 1.8, 11, 120, 0.9, 1.8, 1.15], [900, 1045, -11, -1.8, 190, 0.9, 2, 1.2], [900, 1045, 1.8, 11, 170, 0.8, 1.6, 1.05], [1045, 1120, -10, -1.5, 110, 1, 2.1, 1.25], [1045, 1118, 1.8, 10, 80, 0.9, 1.8, 1.15],
  [1146, 1172, -14, -6, 14, 0.8, 1.5, 0.9], [1146, 1172, 4, 12, 16, 0.8, 1.6, 1], [1172, 1310, -11, -1.8, 160, 0.9, 1.9, 1.15], [1172, 1290, 1.8, 10, 110, 0.8, 1.8, 1.1], [1310, 1480, -11, -1.7, 210, 0.7, 1.5, 0.95], [1310, 1480, 1.7, 9, 150, 0.5, 1, 0.6],
  [1500, 1530, -9, -2, 40, 0.5, 1.1, 0.55], [1532, 1602, -10, -1.4, 100, 0.9, 1.9, 1.2], [1540, 1602, 1.6, 9, 60, 0.8, 1.6, 1], [1602, 1680, -16, -6, 50, 0.8, 1.7, 1], [1602, 1680, 5, 12, 14, 0.7, 1.4, 0.9], [1680, 1808, -10, -1.4, 180, 0.9, 1.9, 1.2], [1680, 1740, 1.6, 9, 70, 0.8, 1.7, 1.1], [1740, 1808, 2, 10, 40, 0.7, 1.4, 0.9],
  [1808, 1836, -11, -5, 26, 0.9, 1.8, 1.1], [1872, 1885, -9, -2, 14, 0.8, 1.6, 1], [1885, 1960, 2, 12, 60, 0.8, 1.6, 0.95], [1900, 1960, -14, -6, 14, 0.7, 1.3, 0.9], [1960, 2060, -10, -1.8, 90, 0.8, 1.6, 1], [1960, 2050, 2, 9, 30, 0.7, 1.3, 0.8], [2060, 2140, -14, -4, 34, 0.7, 1.4, 0.8], [2060, 2140, 2, 10, 60, 0.4, 0.9, 0.5],
  [2150, 2282, -10, -1.3, 200, 0.8, 1.7, 1.1], [2200, 2290, 2, 10, 30, 0.5, 1, 0.6], [2282, 2330, -14, -5, 40, 0.8, 1.6, 0.9], [2428, 2475, -9, -1.6, 60, 0.6, 1.3, 0.75], [2475, 2540, 3, 12, 60, 0.7, 1.4, 0.8], [2540, 2700, 1.8, 11, 210, 0.9, 1.9, 1.15], [2700, 2812, 1.6, 11, 150, 0.9, 2, 1.15], [2812, 2900, 2, 10, 60, 0.7, 1.4, 0.9],
  [3180, 3212, 5, 16, 22, 0.4, 0.9, 0.7], [3256, 3440, 2, 9, 60, 0.6, 1.3, 0.8], [3486, 3560, 2.6, 5, 16, 0.5, 1, 0.8], [3562, 3650, 2.2, 7, 60, 0.8, 1.7, 1.2], [3570, 3640, -14, -6, 12, 0.5, 1, 0.7], [3828, 3840, -7, -1.7, 14, 0.8, 1.5, 1], [3862, 3905, -6, -1.6, 24, 0.6, 1.3, 0.9], [3862, 3930, 1.6, 7, 46, 0.7, 1.5, 1], [3920, 3936, -7, -1.6, 14, 0.8, 1.5, 1],
  [3990, 4076, -10, -3, 20, 0.5, 1.1, 0.7], [4090, 4170, 4, 14, 26, 0.4, 1, 0.6], [4245, 4420, -8, -3, 60, 0.6, 1.3, 0.85], [4300, 4420, 3.4, 6, 24, 0.5, 1.1, 0.8], [4420, 4600, -8, -2.6, 90, 0.7, 1.5, 1], [4550, 4600, 2.4, 5, 20, 0.5, 1, 0.8], [4600, 5000, -11, -5, 100, 0.7, 1.5, 1],
  [5395, 5560, 5, 13, 90, 0.7, 1.4, 0.8], [5600, 5830, 4.6, 12, 130, 0.6, 1.3, 0.7],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1), n0 = Math.min(Math.abs(d0), Math.abs(d1)), n1 = Math.max(Math.abs(d0), Math.abs(d1)), d = Math.max(n0 + (n1 - n0) * sort() ** 1.6, r * 0.75 + 0.75); return [s, pe(s, Math.sign(d1) * d), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

/** Copacii mari de lângă potecă pe care îi arată filmul: [metrul, laterala după mers, înălțimea] */
const ARBORI: Reteta["arbori"] = ([
  [552, -5, 7], [558, -7, 8], [583, 2.6, 15], [588, 4, 14], [612, 2.8, 9], [632, -5, 9], [768, 6, 8], [775, 9, 8], [802, 4, 9], [818, 6, 7],
  [1256, -5, 10], [1268, 4, 11], [1282, 3.6, 13], [1296, -4, 13], [1303, 3, 14], [1312, 5, 13], [1342, 4, 9], [1352, -4.5, 9], [1376, 3.4, 12], [1392, 8, 11], [1410, 5, 13], [1428, 9, 11], [1455, 6, 9],
  [1745, -4, 12], [1762, 3.6, 13], [1778, 4, 14], [1788, 3, 13], [1800, -4, 9], [1897, 5.5, 12], [1903, 8, 11], [1925, 4.5, 14], [1968, 4, 14], [1978, 5, 13], [1992, 3, 12], [2010, 4.4, 14], [2024, 3.4, 13], [2032, -6, 11], [2078, 12, 12], [2096, 14, 13], [2108, -7, 9], [2140, 3, 13], [2158, 4.5, 10], [2166, -4, 12], [2232, 5, 8],
  [3088, 4.4, 14], [3036, -4.4, 13], [3044, 4.4, 14], [3052, -6.5, 12], [2990, -4, 15], [3000, 5, 14],
  [4166, -9, 10], [4176, -8, 13], [4182, 8, 17], [4186, 6, 18], [4190, 8.5, 17], [4194, 7, 16], [4318, 4.6, 16], [4322, 7, 15], [4332, 5, 13], [5146, -12, 14], [5236, -7, 13], [5246, -8, 14], [5330, -6, 14], [5352, -7, 15], [5505, -7, 13],
] as [number, number, number][]).map(([s, d, h]) => [s, pe(s, d), h]);

/** Cocioaba joasă de beton de lângă căsuța Pramplo, cu acoperișul într-o apă: felii de zid una lângă alta */
const COCIOABA: Reteta["imprejmuiri"] = Array.from({ length: 16 }, (_, i): [number, number, number, number, "beton"] => [2400.5, 2407, pe(2404, 1.75 + i * 0.26), +(1.45 + i * 0.07).toFixed(2), "beton"]);

const PERICULOASE: Reteta["periculoase"] = [
  // văiuga neagră: poteca îngustă pe șist sfărâmat, cu râpa în dreapta
  [686, 732],
  // râpele de șist: marginea mâncată a potecii, iar în dreapta grohotiș abrupt până departe, spre fundul văii
  [1808, 1886],
];

const sectiunea: Reteta = {
  id: "utmb-21", nume: "UTMB 21: La Peule – La Fouly", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 21",
  sensuri: [
    { nume: "Spre La Fouly", verb: "Spre La Fouly", bucata: "De la La Peule la La Fouly", capat: "Ai ajuns la La Fouly", rest: "Aici se termină secțiunea 21." },
    { nume: "Spre La Peule", verb: "Spre La Peule", bucata: "De la La Fouly la La Peule", capat: "Ai ajuns la La Peule", rest: "Aici începe secțiunea 21." },
  ],
  video: "https://youtu.be/P8sFOSV_bqQ", autor: "Trail With Ben", lungime: 5961, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, granit: [-3305, 416, 309, 800], neaPoza: [650, 0.36, 1.3], zareDinPoza: 0.9, jnepeni: 330, larice: 0.6, sist: true, lespezi: 0.3, inierbat: 0.4, tufeVerzi: true, vreme: { toamna: 0, nori: 0, senin: 1 }, rauRupt: [3.4, 1.2], prundis: -148,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 0.95, privireHau: 0.6, ceata: 0.00005, deJos: 0x8a9658 }, pamantTon: [0.66, 0.635, 0.6],
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, sus: SUS, fete: FETE, stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, arbori: ARBORI, periculoase: PERICULOASE,
  punti: [[3836, 3860, 1.5, 0, "lemn"], [5014, 5034, 3, 0, "lemn"]],
  linii: [[5150, 5400, pe(5200, -2.5), false]],
  curti: ([
    [2388, 2411, -2, 1.7, "pietris"], [5565, 5628, -11, -2.5, "asfalt"], [5745, 5832, -20, -7, "asfalt"], [5862, 5990, -41, -31, "asfalt"], [5866, 5886, -27, -11, "pavaj"], [5840, 5856, 2, 9, "pietris"], [5868, 5884, 2, 14, "pietris"],
  ] as [number, number, number, number, "asfalt" | "pavaj" | "beton" | "pietris"][]).map(([a, b, d0, d1, fel]) => { const [u, v] = [pe(a, d0), pe(a, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel]; }),
  imprejmuiri: [...COCIOABA, [60, 470, pe(200, 7), 0.9, "sarma"], [5396, 5446, pe(5400, -3.5), 0.75, "glisiera"], [5722, 5746, pe(5730, -5), 1.1, "zid"], [5856, 5890, pe(5870, -10), 1, "lemn"], [5936, 5962, pe(5940, -4), 0.9, "lemn"], [5905, 5935, pe(5920, 3), 0.7, "zid"]],
  // adăpostul lung de la La Peule e ca în secțiunea 20; căsuța Pramplo e pusă mai jos, din film
  caseAltfel: [[0, { fel: -1 }], [1, { etaje: 1, pereti: "alb", acoperis: "tabla" }], [2, { fel: -1 }], [13, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [14, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], ...[15, 16, 18, 21, 22, 36, 33, 42, 43, 46, 48, 49, 54, 55].map((n): [number, { etaje: number; pereti: "lemn"; acoperis: "ardezie" }] => [n, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }]),
    [17, { etaje: 1, pereti: "lemn" }], [19, { etaje: 1, pereti: "lemn" }], [56, { etaje: 1, pereti: "lemn" }], [20, { etaje: 1, pereti: "lemn" }], [58, { etaje: 1, pereti: "alb", acoperis: "tabla" }], [37, { etaje: 2, pereti: "alb", acoperis: "ardezie" }], [30, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [39, { etaje: 2, pereti: "piatra", acoperis: "ardezie" }], [26, { etaje: 2, pereti: "alb", acoperis: "ardezie" }], [57, { etaje: 1, pereti: "lemn" }], [47, { etaje: 2, pereti: "lemn" }], [29, { etaje: 2, pereti: "lemn" }], [27, { etaje: 3, pereti: "alb" }]],
  casePuse: [[2394, pe(2394, 8), 4.4, 3.4, 1, "lemn", 8], [5897, pe(5897, -20), 18, 15, 2, "lemn", 0]],
  felinare: [[5440, 5445, 40, pe(5440, -4.4)], [5520, 5525, 40, pe(5520, -4.4)], [5770, 5775, 40, pe(5770, -5.4)], [5850, 5990, 45, pe(5900, -3.2)]],
  stalpi: [[2408, pe(2408, 1.2), [["La Fouly", "", 0], ["La Peule", "", 3.1]]], [3472, pe(3472, 2), [["Ferret", "", -0.7], ["La Fouly", "", 0.9], ["La Peule", "", 3.1]]], [3868, pe(3868, -1.8), [["La Fouly", "", 0]]], [5042, pe(5042, -2.6), [["La Fouly", "", 0], ["Ferret", "", 3]]], [5824, pe(5824, 5), [["La Fouly", "", 0], ["Ferret", "", 3.1]]]],
  busteni: [[3708, pe(3708, 5.2), 4, 7, 0.22], [3806, pe(3806, -5), 70, 8, 0.18], [3824, pe(3824, 2.6), 20, 5, 0.2], [2935, pe(2935, -5), 40, 4, 0.2]], cioturi: [[3722, pe(3722, 6), 0.35, 0.5], [2975, pe(2975, 6), 0.35, 0.4], [3798, pe(3798, -6), 0.4, 0.8]], radacini: [[3300, 3430, 10], [2840, 2900, 5], [3808, 3834, 5]],
  plante: ([
    [470, 690, "brusture", 1.2, -5, -0.8], [735, 1120, "brusture", 1.6, -5, -1], [735, 1120, "zburatoare", 1.2, -6, 7], [1130, 1175, "brusture", 1.5, 1.2, 9], [1172, 1480, "zburatoare", 1, -6, 6], [1310, 1480, "feriga", 0.8, -7, 6], [1540, 1810, "brusture", 1.6, -5, -0.8], [1680, 1760, "feriga", 1.5, -5, -0.9],
    [2150, 2290, "brusture", 1.6, -4, -0.7], [2150, 2290, "zburatoare", 1, -4, -0.7], [2300, 2392, "stevie", 9, 1.5, 16], [2300, 2360, "stevie", 2, -12, -3], [2396, 2420, "stevie", 4, 5, 16], [2540, 2830, "zburatoare", 1, 0.8, 5], [2800, 2900, "brusture", 2, 0.8, 6], [3256, 3445, "brusture", 1.4, 0.8, 6], [3445, 3466, "brusture", 3, 1.5, 9], [3862, 3935, "brusture", 1.5, -5, -0.9],
    [4000, 4076, "brusture", 0.7, -7, 5], [4245, 4420, "brusture", 1, -7, -2.6], [5400, 5830, "brusture", 1, 4, 10],
  ] as [number, number, "brusture" | "stevie" | "zburatoare" | "feriga", number, number, number][]).map(([a, b, fel, n, d0, d1]) => { const [u, v] = [pe((a + b) / 2, d0), pe((a + b) / 2, d1)]; return [a, b, fel, n, Math.min(u, v), Math.max(u, v)]; }),
  codru: [[2845, 2935, 4], [3256, 3440, 12], [3500, 3560, 3], [3625, 3700, 3], [3775, 3835, 4], [3864, 3928, 7], [4425, 4600, 3]],
  lanturi: [], hauri: [], marcaje: [], pereti: [], fiare: [], scari: [],
  iarba: [[-40, 60, 0.35, 0.5, 0.05], [60, 470, 0.5, 0.9, 0.15], [470, 1120, 0.8, 0.9, 0.5], [1120, 1180, 0.6, 0.8, 0.2], [1180, 1540, 0.75, 0.8, 0.4], [1540, 2140, 0.7, 0.9, 0.3], [2140, 2290, 0.85, 0.9, 0.4], [2290, 2540, 0.5, 0.8, 0.1], [2540, 2840, 0.7, 0.8, 0.35], [2840, 3260, 0.4, 0.5, 0.1], [3260, 3480, 0.45, 0.3, 0.15], [3480, 3930, 0.4, 0.4, 0.15], [3930, 4240, 0.7, 0.9, 0.2], [4240, 5030, 0.6, 0.6, 0.2], [5030, 5400, 0.4, 0.7, 0.1], [5400, 5850, 0.5, 0.5, 0.25], [5850, 6010, 0.22, 0.4, 0]],
};
export default sectiunea;
