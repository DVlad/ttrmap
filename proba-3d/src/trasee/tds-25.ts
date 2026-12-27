// TDS, secțiunea 25: Col de Tricot – Bellevue. Metrii sunt de la Col de Tricot (s = 0). Secunda din film ↔ metrul vine din altitudinea scrisă pe imagine, citită din minut în minut, și din răscruci, punte și calea ferată.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[32440, -10], [32500, 110], [32560, 260], [32620, 410], [32680, 560], [32740, 690], [32785, 810], [32860, 960], [32920, 1065], [32980, 1240], [33040, 1370], [33050, 1390], [33100, 1510], [33160, 1630], [33220, 1730], [33280, 1860], [33340, 2010], [33400, 2110], [33460, 2190], [33520, 2300], [33580, 2390], [33640, 2476], [33663, 2508], [33676, 2544], [33700, 2585], [33760, 2660], [33820, 2730], [33880, 2770], [33940, 2810], [34000, 2860], [34060, 2950], [34120, 3035], [34150, 3088], [34180, 3150], [34240, 3280], [34300, 3400], [34360, 3520], [34420, 3650], [34480, 3790], [34540, 3930], [34600, 4070], [34660, 4220], [34720, 4378], [34750, 4405], [34780, 4428], [34800, 4438], [34830, 4452], [34845, 4478], [34880, 4508], [34890, 4521], [34897, 4533], [34915, 4568], [34925, 4580]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 1062, 1], [1062, 1392, -1], [1392, 2050, 1], [2050, 2640, -1], [2640, 3085, 1], [3085, 4640, -1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)?.[2] ?? 1, pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);

/** sorți care ies mereu la fel */
let samanta = 25; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.6]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 1.1 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 0.9, pietris: 0.17, bolovani: 0.07, stanca: 0, mal: 0.3 }, // șaua: două fire prin iarbă
  { de: 40, lat: 0.8, pietris: 0.07, bolovani: 0.03, stanca: 0, mal: 0.4 }, // balconul de pământ bătut
  { de: 285, lat: 1.2, pietris: 0.11, bolovani: 0.03, stanca: 0, mal: 0.6 },
  { de: 325, lat: 0.9, pietris: 0.08, bolovani: 0.05, stanca: 0, mal: 0.5 },
  { de: 470, lat: 1.4, pietris: 0.45, bolovani: 0.35, stanca: 0.1, mal: 0.6 },
  { de: 505, lat: 0.9, pietris: 0.11, bolovani: 0.05, stanca: 0, mal: 0.5 },
  { de: 538, lat: 1.3, pietris: 0.19, bolovani: 0.05, stanca: 0, mal: 0.45 }, // malul de pământ surpat
  { de: 582, lat: 0.9, pietris: 0.08, bolovani: 0.05, stanca: 0, mal: 0.6 },
  { de: 690, lat: 1.4, pietris: 0.11, bolovani: 0.07, stanca: 0, mal: 0.7 },
  { de: 780, lat: 2, pietris: 0.17, bolovani: 0.05, stanca: 0, mal: 0.2 }, // umărul de pe muchie
  { de: 825, lat: 1.2, pietris: 0.17, bolovani: 0.12, stanca: 0, mal: 0.5 },
  { de: 1040, lat: 1.8, pietris: 0.45, bolovani: 0.35, stanca: 0.1, mal: 0.3 }, // cotul de pe bot
  { de: 1085, lat: 0.9, pietris: 0.14, bolovani: 0.05, stanca: 0, mal: 0.5 },
  { de: 1382, lat: 1.9, pietris: 0.19, bolovani: 0.1, stanca: 0, mal: 0.5 }, // se unește cu firul din fundul văii
  { de: 1470, lat: 2, pietris: 0.65, bolovani: 0.4, stanca: 0.2, mal: 0.5 }, // drum spălat, de piatră albicioasă
  { de: 1680, lat: 1.5, pietris: 0.6, bolovani: 0.4, stanca: 0.1, mal: 0.5 },
  { de: 1785, lat: 2.2, pietris: 0.75, bolovani: 0.6, stanca: 0.2, mal: 0.3 },
  { de: 1900, lat: 1.5, pietris: 0.6, bolovani: 0.4, stanca: 0, mal: 0.3 },
  { de: 1960, lat: 1, pietris: 0.08, bolovani: 0.03, stanca: 0, mal: 0.2 }, // pământ neted prin ștevii
  { de: 2050, lat: 1.1, pietris: 0.5, bolovani: 0.4, stanca: 0.1, mal: 0.5 },
  { de: 2150, lat: 0.9, pietris: 0.4, bolovani: 0.3, stanca: 0, mal: 0.6 }, // prin aninișul des
  { de: 2208, lat: 1, pietris: 0.45, bolovani: 0.5, stanca: 0.4, mal: 0.5 },
  { de: 2232, lat: 0.9, pietris: 0.45, bolovani: 0.3, stanca: 0, mal: 0.6 },
  { de: 2270, lat: 1.2, pietris: 0.65, bolovani: 0.6, stanca: 0.25, mal: 0.5 },
  { de: 2345, lat: 1.3, pietris: 0.8, bolovani: 0.45, stanca: 0.1, mal: 0.5 }, // serpentinele cenușii
  { de: 2480, lat: 1.7, pietris: 0.8, bolovani: 0.3, stanca: 0.2, mal: 0.3 },
  { de: 2507, lat: 0.9, pietris: 0.0, bolovani: 0.0, stanca: 0, mal: 0 }, // puntea
  { de: 2544.5, lat: 1.7, pietris: 0.7, bolovani: 0.6, stanca: 0.5, mal: 0.3 },
  { de: 2556, lat: 1.3, pietris: 0.6, bolovani: 0.9, stanca: 0.45, mal: 0.4 }, // scara de bolovani
  { de: 2600, lat: 1.4, pietris: 0.7, bolovani: 0.6, stanca: 0.2, mal: 0.4 },
  { de: 2762, lat: 1.7, pietris: 0.9, bolovani: 0.6, stanca: 0, mal: 0.6 }, // spinarea morenei
  { de: 2796, lat: 1.4, pietris: 0.95, bolovani: 0.15, stanca: 0, mal: 0.4 },
  { de: 2850, lat: 1.4, pietris: 0.8, bolovani: 0.75, stanca: 0.1, mal: 0.6 },
  { de: 2925, lat: 1.2, pietris: 0.19, bolovani: 0.15, stanca: 0, mal: 0.5 },
  { de: 3012, lat: 1.5, pietris: 0.19, bolovani: 0.07, stanca: 0, mal: 0.2 }, // pajiștea
  { de: 3086, lat: 1.2, pietris: 0.14, bolovani: 0.05, stanca: 0, mal: 0.4 },
  { de: 3175, lat: 1.2, pietris: 0.45, bolovani: 0.35, stanca: 0.1, mal: 0.4 },
  { de: 3225, lat: 0.9, pietris: 0.08, bolovani: 0.04, stanca: 0, mal: 0.6 }, // balconul prin pădure
  { de: 3772, lat: 1.1, pietris: 0.4, bolovani: 0.15, stanca: 0.45, mal: 0.4 }, // lespezile
  { de: 3806, lat: 0.9, pietris: 0.08, bolovani: 0.04, stanca: 0, mal: 0.6 },
  { de: 4046, lat: 1.1, pietris: 0.4, bolovani: 0.1, stanca: 0.35, mal: 0.4 },
  { de: 4082, lat: 1, pietris: 0.08, bolovani: 0.04, stanca: 0, mal: 0.6 },
  { de: 4205, lat: 1.5, pietris: 0.11, bolovani: 0.04, stanca: 0, mal: 0.4 },
  { de: 4265, lat: 2, pietris: 0.17, bolovani: 0.04, stanca: 0, mal: 0.3, verde: 0.35 }, // două făgașe
  { de: 4350, lat: 2.4, pietris: 0.11, bolovani: 0.05, stanca: 0, mal: 0.4 },
  { de: 4382, lat: 3.2, pietris: 0.11, bolovani: 0.07, stanca: 0, mal: 0.4 }, // urcușul cu rădăcini
  { de: 4436, lat: 1.2, pietris: 0.45, bolovani: 0.1, stanca: 0, mal: 0.2 },
  { de: 4454, lat: 0.8, pietris: 0.08, bolovani: 0.03, stanca: 0, mal: 0.1 }, // pe lângă calea ferată
  { de: 4484, lat: 1.3, pietris: 0.08, bolovani: 0.03, stanca: 0, mal: 0.2 },
  { de: 4536, lat: 1.6, pietris: 0.17, bolovani: 0.03, stanca: 0, mal: 0.1 },
  { de: 4570, lat: 3.6, pietris: 0.95, bolovani: 0.1, stanca: 0, mal: 0 }, // drumul de pietriș de la Bellevue
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Col de Tricot" }, { s: 60, nume: "Balconul de sub șa" }, { s: 540, nume: "Malul surpat" }, { s: 785, nume: "Umărul de deasupra văii" }, { s: 930, nume: "Printre molizii de pe muchie" }, { s: 1050, nume: "Cotul de pe bot" }, { s: 1385, nume: "Combe de Tricot" }, { s: 1790, nume: "Drumul de piatră" }, { s: 1960, nume: "Combe des Juments" },
  { s: 2060, nume: "Coborârea prin aniniș" }, { s: 2350, nume: "Serpentinele spre torent" }, { s: 2508, nume: "Puntea suspendată de la Bionnassay" }, { s: 2556, nume: "Scara de bolovani" }, { s: 2610, nume: "Pădurea de pe morenă" }, { s: 2765, nume: "Spinarea morenei" }, { s: 3015, nume: "Pajiștea de la l'Are" }, { s: 3230, nume: "Balconul prin pădure" },
  { s: 3772, nume: "Lespezile de pe coastă" }, { s: 4210, nume: "Drumul din pădure" }, { s: 4385, nume: "Urcușul cu rădăcini" }, { s: 4454, nume: "Calea ferată cu cremalieră" }, { s: 4520, nume: "Treptele de lemn" }, { s: 4572, nume: "Bellevue" },
];

/** Stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, felul, cât de aplecate sunt straturile sau, la „plan”, cât de deschisă e piatra] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
const AFLORIMENTE: Reteta["aflorimente"] = ([
  [1055, -3.4, 2.6, 1.8, 0.7, "bloc"], [1500, -3.6, 1.8, 1.3, 0.9, "bloc"], [1692, -2.6, 1.8, 1.4, 0.6, "bloc"], [1905, 3, 2.4, 1.6, 0.6, "bloc"], [1925, -7, 4, 3, 1, "bloc"], [1940, 5, 5, 3.6, 2, "bloc"],
  [2124, 2.4, 3.4, 2, 1, "bloc"], [2214, -2.2, 3.6, 1.8, 0.9], [2284, -2.4, 3, 1.8, 0.9, "bloc"], [2300, -2.6, 2.4, 1.8, 0.9, "bloc"], [2394, -2.4, 2.2, 1.6, 0.8, "bloc"], [2425, -2.6, 2.4, 1.6, 0.8, "bloc"],
  // blocurile din albie, în susul punții
  [2534, -19, 5, 4, 1.5, "bloc"], [2520, -24, 4.4, 3.4, 1.1, "bloc"], [2540, -27, 4, 3, 1, "bloc"],
  // după punte: lespezi și bolovani printre care urcă poteca
  [2552, -2.8, 4, 2.2, 0.8, "bloc"], [2563, -3.2, 2.6, 2, 0.6, "bloc"], [2572, 2.4, 2.8, 1.8, 0.9, "bloc"], [2580, -2.8, 2.6, 1.9, 0.7, "bloc"], [2588, 2.6, 2.6, 1.8, 1.1, "bloc"], [2612, -2.6, 2.6, 1.9, 1, "bloc"], [2646, -2.8, 2.4, 1.8, 0.9, "bloc"],
  [2765, 2.4, 3, 2, 1, "bloc"], [2772, -2.6, 2.4, 1.6, 0.8, "bloc"], [2858, 2.6, 2.6, 1.8, 1, "bloc"], [2874, 2.8, 3, 2.2, 1.4, "bloc"], [2895, -2.8, 3, 2.2, 1.5, "bloc"],
  [3050, -7, 4, 2.6, 0.9, "bloc"], [3128, 3.4, 3.4, 2, 0.9, "bloc"], [3196, -4.6, 2.6, 2, 0.9, "bloc"],
  // lespezile cenușii din dreapta potecii (34472–34486 și 34592–34600)
  [3768, -9, 6, 2.6, 1.6], [3796, -7, 5, 2.2, 1.2], [3778, -3, 4, 1.4, 0.7], [3787, -4.4, 5, 1.6, 0.8], [3799, -3, 4, 1.4, 0.6], [4058, -2.8, 4, 1.2, 0.6], [4071, -3, 4, 1.3, 0.6],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [470, 505, -2.5, 2.5, 8, 0.2, 0.5], [1040, 1085, -4, 4, 14, 0.2, 0.7], [1470, 1680, -3.4, 3.4, 36, 0.2, 0.6], [1680, 1790, -3, 3, 18, 0.2, 0.6], [1785, 1905, -4, 4, 46, 0.2, 0.8], [1905, 1955, -9, 9, 20, 0.3, 1],
  [2270, 2345, -2.6, 2.6, 22, 0.2, 0.7], [2345, 2505, -2.8, 2.8, 40, 0.2, 0.7], [2512, 2543, -32, -3, 60, 0.4, 1.7], [2516, 2538, 3, 14, 26, 0.4, 1.4], [2548, 2606, -4, 4, 70, 0.3, 1], [2606, 2760, -3.4, 3.4, 70, 0.25, 0.9], [2706, 2745, -2, -4, 40, 0.2, 0.6], [2760, 2796, -4, 4, 44, 0.2, 0.8], [2850, 2925, -3.4, 3.4, 60, 0.25, 0.9], [2925, 2990, -2.8, 2.8, 14, 0.2, 0.6], [3015, 3200, -10, 10, 16, 0.3, 1],
]);

/** Tufișuri verzi (smirdar și afin sus, anini și sălcii mai jos): [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([
  [250, 470, 1.5, 10, 90, 0.5, 1.1, 0.6], [505, 536, 1.6, 9, 14, 0.5, 1, 0.6], [582, 790, 1.5, 11, 120, 0.5, 1.2, 0.7], [600, 790, -2, -10, 50, 0.4, 1, 0.7], [825, 1060, 1.6, 9, 80, 0.5, 1.3, 0.8], [825, 1060, -1.7, -8, 80, 0.5, 1.3, 0.9],
  [1085, 1380, -1.6, -9, 130, 0.6, 1.6, 1], [1085, 1380, 1.8, 9, 60, 0.5, 1.3, 0.9], [1395, 1690, -2.2, -11, 90, 0.5, 1.3, 0.7], [1400, 1690, 2.6, 13, 50, 0.4, 1, 0.6], [1690, 1790, 1.9, 9, 50, 0.6, 1.6, 1.1], [1690, 1900, -2.4, -11, 50, 0.5, 1.4, 0.9],
  [2040, 2350, -1.9, -8, 130, 0.7, 1.7, 1.2], [2040, 2350, 1.8, 8, 130, 0.6, 1.6, 1.1], [2350, 2500, -2.1, -8, 60, 0.6, 1.5, 1.2], [2350, 2500, 2.1, 8, 60, 0.6, 1.5, 1.2], [2556, 2606, -2.4, -7, 22, 0.6, 1.4, 1.1], [2556, 2606, 2.4, 7, 20, 0.6, 1.4, 1.1],
  [2509, 2518, -3, -16, 14, 0.7, 1.6, 1.1], [2509, 2518, 3, 16, 14, 0.7, 1.6, 1.1], [2532, 2545, -2.6, -18, 34, 0.7, 1.7, 1.2], [2532, 2545, 2.6, 13, 24, 0.7, 1.7, 1.2],
  [2796, 2860, -1.9, -7, 26, 0.6, 1.4, 1.1], [3215, 3760, -1.6, -7, 110, 0.5, 1.3, 1], [3215, 3760, 1.8, 7, 110, 0.5, 1.3, 1], [3815, 4260, -2, -7, 60, 0.5, 1.2, 0.9], [4452, 4484, -1.6, -5, 14, 0.5, 1.2, 0.9], [4505, 4522, -3, -7, 8, 0.6, 1.4, 0.9],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1), d = intre(d0, d1); return [s, pe(s, Math.sign(d) * Math.max(Math.abs(d), r * 1.3 + 1.1)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

const lat = (s: number, d0: number, d1: number): [number, number] => { const u = pe(s, d0), v = pe(s, d1); return [Math.min(u, v), Math.max(u, v)]; };
const FETE: Reteta["fete"] = ([
  [288, 325, -7, -0.6, "pamant", 0.6], [535, 582, 0.5, 13, "pamant", 0.95], [540, 580, -9, -0.5, "pamant", 0.8], [785, 822, -4, 4, "pamant", 0.45], [1800, 1880, -4, 3, "grohotis", 0.5],
  [2050, 2500, -24, 24, "iarba", 0.95], [2546, 2562, -4, 3, "grohotis", 0.8], [2562, 2606, -2.2, 2.2, "grohotis", 0.6], [2700, 2745, -5, -0.8, "grohotis", 0.7], [2760, 2798, -4, 4, "grohotis", 0.85], [2852, 2924, -2.5, 2.5, "grohotis", 0.6], [2796, 2852, -10, 10, "iarba", 0.7],
  [-40, 60, -7.2, -6.3, "pamant", 0.9], [3760, 3800, 1.2, 14, "grohotis", 0.55], [3784, 3804, -5, -0.4, "neted", 0.55], [3768, 3784, -12, -4, "grohotis", 0.5], [4048, 4080, -3, -0.4, "neted", 0.5], [4440, 4474, 1.9, 6.5, "grohotis", 0.45],
  [2990, 3240, -20, 20, "iarba", 1], [3225, 4300, -20, 20, "iarba", 0.95], [4300, 4376, -16, -1.4, "iarba", 0.9], [4452, 4484, -10, 1, "iarba", 0.9],
] as const).map(([a, b, d0, d1, fel, tare]) => [a, b, ...lat((a + b) / 2, d0, d1), fel, tare]);

/** molizii răzleți din film: [metrul, la stânga (+) sau la dreapta (−), înălțimea] */
const ARBORI: Reteta["arbori"] = ([[893, -3, 3.5], [918, 4, 4], [934, -3.6, 9], [946, -4.4, 11], [958, -4, 10], [986, -4.6, 10], [1000, -4.2, 11], [1014, 4.4, 10], [1022, -4, 12], [1030, 3.6, 7], [1078, -7, 5], [1212, 7, 6], [1806, 7, 9], [1812, 10, 10], [1822, 6, 7], [1850, 6, 10], [1862, 9, 11], [1858, -11, 6], [1882, 12, 9], [1915, 16, 8], [1938, 11, 5], [2140, 5, 11], [2212, 7, 12], [2266, 4.4, 13], [2290, 3.8, 15], [2358, -4, 12], [2372, 4.4, 11], [2414, 4.6, 15], [2430, 5, 14], [2494, -3.4, 14], [2500, -4.4, 12], [2499, 4.2, 9], [3790, 5, 12], [3798, 6, 14], [4160, -2.6, 22]] as const).map(([s, d, h]) => [s, pe(s, d), h]);

/** puntea suspendată, singurul loc cu gol dedesubt; traversarea îngustă a coastei foarte înclinate, cu lespezi deasupra și sub potecă (34472–34486) */
const PERICULOASE: Reteta["periculoase"] = [[2506, 2546], [3765, 3806]];

const sectiunea: Reteta = {
  id: "tds-25", nume: "TDS 25: Col de Tricot – Bellevue", descriere: "Traseul cursei TDS, secțiunea 25",
  sensuri: [
    { nume: "Spre Bellevue", verb: "Spre Bellevue", bucata: "De la Col de Tricot la Bellevue", capat: "Ai ajuns la Bellevue", rest: "Aici se termină secțiunea 25." },
    { nume: "Spre Col de Tricot", verb: "Spre Col de Tricot", bucata: "De la Bellevue la Col de Tricot", capat: "Ai ajuns la Col de Tricot", rest: "Aici începe secțiunea 25." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 4576, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  pamantTon: [1.04, 0.96, 0.84], gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 150, jnepenis: { inalt: 0.75, liber: 2 }, foioase: 265, larice: 0.1, inierbat: 0.5, rauRupt: [3.4], vreme: { toamna: 0, nori: 0, senin: 1 },
  lumina: { piatra: 1, straturi: 0.6, pietris: 0.85, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  // lacul de sub limba ghețarului, deasupra punții
  lacuri: [[512, 60, 48, 52], [540, 125, 36, 48]],
  ancore: ANCORE, bucati: BUCATI, drumuri: [], locuri: LOCURI, sus: SUS,
  punti: [[2508, 2543.5, 0.85, 0.5]],
  // calea ferată îngustă pe care o trece poteca, și patul ei de piatră
  sine: [[-564, -1351], [-473, -1332], [-291, -1298], [-155, -1264], [-105, -1252.4], [-71.8, -1244.2], [-38.5, -1235.4], [-5.3, -1227.1], [28, -1218.8], [61, -1214], [129, -1213], [192, -1224], [254, -1217], [323, -1189], [368, -1135]],
  curti: [[4563, 4577, ...lat(4570, -5, 1.8), "pietris"], [4577, 4616, ...lat(4580, -3, 1.8), "pietris"]],
  telescaune: [{ stalpi: [[-2, -1325], [-52, -1372], [-130, -1447], [-230, -1541]], h: 8 }],
  // poarta de lemn de pe balcon, gardul de sus de la trepte, pari pe lângă poteca de la Bellevue
  imprejmuiri: [[3299.7, 3300, pe(3300, 0.85), 1.2, "lemn"], [3299.7, 3300, pe(3300, -0.85), 1.2, "lemn"], [4538, 4562, pe(4550, -3.4), 0.9, "sarma"]],
  caseAltfel: [[0, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [2, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [3, { etaje: 1, pereti: "gri", acoperis: "tabla" }], [6, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [11, { fel: -1 }], [5, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [12, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [13, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [15, { etaje: 1, pereti: "lemn", acoperis: "maro" }], ...[1, 4, 7, 8, 9, 10, 14].map((n): [number, { fel: number }] => [n, { fel: -1 }])],
  // cablul de mână de la capetele punții
  lanturi: [[2499, 2507, "stanga", "cablu"], [2545, 2551, "stanga", "cablu"]], periculoase: PERICULOASE, hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, tufeVerzi: true, marcaje: [],
  stalpi: [[56, pe(56, -4), [["Bellevue", "", 0], ["Chalets de Miage", "", 3.14]], "lemn"], [3087, pe(3087, 2.6), [["Bellevue", "", 0], ["Col de Tricot", "", 2.4]]]],
  harti: [[4517, pe(4517, -2.6), 4500]],
  pereti: [], arbori: ARBORI, codru: [[2600, 2762, 1.8], [2800, 2850, 1.2], [2850, 3006, 1.7], [3205, 3250, 1.2], [3260, 3760, 0.45], [3830, 4040, 1.4], [4095, 4260, 1.6], [4270, 4375, 1.3], [4378, 4434, 1.8]],
  fiare: [], scari: [[4521, 4533]], cioturi: [], radacini: [[2938, 2965, 14], [2690, 2720, 6], [4384, 4434, 40]], busteni: [],
  plante: [[1950, 2060, "brusture", 9, -12, -0.9], [1950, 2060, "brusture", 5, 0.9, 8], [1950, 2060, "stevie", 0.3, -12, 8], [2050, 2350, "zburatoare", 1.4, -5, 4], [2050, 2350, "brusture", 1.6, -5, 4], [1090, 1380, "zburatoare", 0.8, -5, -0.9], [3215, 3760, "feriga", 1.4, -5, 4], [3300, 3760, "zburatoare", 0.8, -4, 3], [3810, 4260, "feriga", 1.2, -5, 4], [4180, 4290, "brusture", 1.8, -4, 4], [4510, 4530, "brusture", 4, -5, -1.2]],
  fete: FETE,
  iarba: [[-40, 250, 0.4, 0.35, 0.1], [250, 800, 0.5, 0.3, 0.1], [800, 1085, 0.45, 0.25, 0.1], [1085, 1385, 0.8, 0.4, 0.45], [1385, 1700, 0.6, 0.35, 0.2], [1700, 1960, 0.6, 0.4, 0.25], [1960, 2060, 0.7, 0.2, 0.2], [2060, 2500, 0.85, 0.25, 0.25], [2546, 2800, 0.3, 0.05, 0], [2800, 3000, 0.45, 0.1, 0.05], [3000, 3230, 0.35, 0.35, 0.05], [3230, 3770, 0.85, 0.3, 0.35], [3770, 4090, 0.65, 0.35, 0.2], [4090, 4376, 0.6, 0.25, 0.2], [4376, 4436, 0.3, 0.05, 0], [4436, 4570, 0.6, 0.5, 0.25], [4570, 4640, 0.3, 0.2, 0]],
};
export default sectiunea;
