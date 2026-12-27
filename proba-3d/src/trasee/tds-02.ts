// TDS, secțiunea 2: Col des Chavannes – Alpe Berrio Blanc. Metrii sunt de la Col des Chavannes (s = 0). Secunda din film ↔ metrul vine din altitudinea scrisă pe imagine (cu 6–14 m peste relief), din cotituri, din case și din pâraie.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă]; la 12470–12500 și la 13412–13440 omul stă pe loc, iar la 12575–12605 trece de capătul drumului și se întoarce */
const ANCORE: Reteta["ancore"] = [[12440, -40], [12462, 0], [12504, 6], [12520, 34], [12545, 70], [12570, 108], [12606, 112], [12630, 152], [12664, 214], [12706, 284], [12746, 364], [12768, 402], [12808, 474], [12818, 504], [12854, 580], [12890, 612], [12912, 672], [12926, 692], [12956, 728], [13040, 914], [13052, 934], [13088, 974], [13100, 994], [13156, 1100], [13202, 1188], [13286, 1340], [13312, 1358], [13358, 1398], [13376, 1428], [13410, 1522], [13440, 1526], [13457, 1580], [13640, 2065], [13760, 2387], [13870, 2680], [14060, 3190], [14094, 3300], [14214, 3612], [14390, 4055], [14424, 4137], [14444, 4180]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 118, 1], [118, 156, -1], [156, 216, 1], [216, 244, -1], [244, 254, 1], [254, 284, -1], [284, 364, 1], [364, 396, -1], [396, 418, 1], [418, 432, -1], [432, 456, 1], [456, 466, -1], [466, 490, 1], [490, 502, -1], [502, 524, 1], [524, 546, -1], [546, 582, 1], [582, 612, -1], [612, 670, 1], [670, 696, -1], [696, 744, 1], [744, 760, -1], [760, 922, 1], [922, 960, -1], [960, 972, 1], [972, 1096, -1], [1096, 1306, 1], [1306, 1318, -1], [1318, 1340, 1], [1340, 1400, -1], [1400, 4180, 1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)![2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);

/** sorți care ies mereu la fel */
let samanta = 202; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.6]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), (s > 1400 ? 1.8 : 0.8) + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 1.2, pietris: 0.85, bolovani: 0.5, stanca: 0, mal: 0.3 }, // ultimii metri până în șa, pe șist mărunt
  { de: -8, lat: 3.4, pietris: 0.85, bolovani: 0.15, stanca: 0, mal: 0 }, // șaua
  { de: 10, lat: 2.2, pietris: 0.65, bolovani: 0.15, stanca: 0, mal: 0.2, verde: 0.15 }, // drumul vechi, sub malul de șist
  { de: 58, lat: 2, pietris: 0.5, bolovani: 0.1, stanca: 0, mal: 0.2, verde: 0.45 },
  { de: 88, lat: 1.8, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.7 },
  { de: 113, lat: 0.45, pietris: 0.12, bolovani: 0.1, stanca: 0, mal: 0.15, verde: 0.4 }, // firul care coboară prin pajiște
  { de: 356, lat: 0.6, pietris: 0.45, bolovani: 0.3, stanca: 0, mal: 0.3 },
  { de: 408, lat: 0.45, pietris: 0.1, bolovani: 0.1, stanca: 0, mal: 0.15, verde: 0.45 },
  { de: 548, lat: 0.6, pietris: 0.3, bolovani: 0.15, stanca: 0, mal: 0.3 },
  { de: 616, lat: 0.6, pietris: 0.35, bolovani: 0.3, stanca: 0, mal: 0.3 },
  { de: 672, lat: 0.4, pietris: 0.1, bolovani: 0.2, stanca: 0, mal: 0.1, verde: 0.6 }, // aproape fără urmă, prin iarba cu pietre
  { de: 830, lat: 0.5, pietris: 0.2, bolovani: 0.2, stanca: 0, mal: 0.2, verde: 0.3 },
  { de: 985, lat: 0.9, pietris: 0.4, bolovani: 0.25, stanca: 0, mal: 0.7 }, // făgașul de pământ spălat de ape
  { de: 1106, lat: 0.6, pietris: 0.25, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 1170, lat: 0.7, pietris: 0.3, bolovani: 0.15, stanca: 0, mal: 0.6 }, // pe marginea limbii de zăpadă
  { de: 1232, lat: 0.75, pietris: 0.3, bolovani: 0, stanca: 0, mal: 0.4 },
  { de: 1335, lat: 0.45, pietris: 0.1, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.55 },
  { de: 1394, lat: 2.4, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0, verde: 0.7 }, // curtea stânei, unde începe drumul
  { de: 1428, lat: 2.4, pietris: 0.5, bolovani: 0.1, stanca: 0, mal: 0.2, verde: 0.5 },
  { de: 1524, lat: 2.6, pietris: 0.75, bolovani: 0.25, stanca: 0, mal: 0.1, verde: 0.15 }, // la pârâu
  { de: 1604, lat: 2.5, pietris: 0.6, bolovani: 0.12, stanca: 0, mal: 0.3, verde: 0.4 },
  { de: 2055, lat: 2.7, pietris: 0.9, bolovani: 0.35, stanca: 0, mal: 0, verde: 0.1 }, // prin grohotiș
  { de: 2112, lat: 2.5, pietris: 0.6, bolovani: 0.12, stanca: 0, mal: 0.3, verde: 0.42 },
  { de: 2372, lat: 2.6, pietris: 0.9, bolovani: 0.3, stanca: 0, mal: 0, verde: 0.1 },
  { de: 2412, lat: 2.5, pietris: 0.6, bolovani: 0.12, stanca: 0, mal: 0.3, verde: 0.42 },
  { de: 2654, lat: 3.3, pietris: 0.8, bolovani: 0.2, stanca: 0, mal: 0.2 }, // cotul cu izvor
  { de: 2700, lat: 2.5, pietris: 0.6, bolovani: 0.12, stanca: 0, mal: 0.3, verde: 0.4 },
  { de: 2798, lat: 2.6, pietris: 0.85, bolovani: 0.2, stanca: 0, mal: 0.3, verde: 0.1 },
  { de: 2946, lat: 3.1, pietris: 0.9, bolovani: 0.4, stanca: 0.1, mal: 0, verde: 0 }, // cotul de sub grohotiș
  { de: 2976, lat: 2.5, pietris: 0.6, bolovani: 0.15, stanca: 0, mal: 0.3, verde: 0.45 },
  { de: 3026, lat: 2.3, pietris: 0.15, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.85 }, // drumul înierbat
  { de: 3114, lat: 2.7, pietris: 0.85, bolovani: 0.25, stanca: 0, mal: 0.1 },
  { de: 3140, lat: 2.4, pietris: 0.3, bolovani: 0.12, stanca: 0, mal: 0.1, verde: 0.7 },
  { de: 3250, lat: 2.4, pietris: 0.5, bolovani: 0.1, stanca: 0, mal: 0.2, verde: 0.5 },
  { de: 3380, lat: 2.6, pietris: 0.7, bolovani: 0.12, stanca: 0, mal: 0.3, verde: 0.25 },
  { de: 3590, lat: 3, pietris: 0.85, bolovani: 0.25, stanca: 0, mal: 0.1, verde: 0.05 }, // urcușul peste umăr
  { de: 3700, lat: 2.8, pietris: 0.9, bolovani: 0.35, stanca: 0, mal: 0.3, verde: 0.12 }, // pietriș mare, cu iarbă pe mijloc
  { de: 4030, lat: 2.7, pietris: 0.8, bolovani: 0.2, stanca: 0, mal: 0.4, verde: 0.3 },
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Col des Chavannes" }, { s: 12, nume: "Drumul vechi de sub șa" }, { s: 114, nume: "Firul prin pajiște" }, { s: 284, nume: "Serpentinele de sus" }, { s: 400, nume: "Pe lângă limba de zăpadă" }, { s: 612, nume: "Pajiștea cu pietre" }, { s: 985, nume: "Făgașul de pământ" }, { s: 1106, nume: "Spre stână" }, { s: 1176, nume: "Zăpada din vâlcea" }, { s: 1240, nume: "Ultima coborâre" },
  { s: 1385, nume: "Stâna de piatră" }, { s: 1430, nume: "Începe drumul" }, { s: 1510, nume: "Șanțul cu apă" }, { s: 1576, nume: "Pârâul de sub drum" }, { s: 1770, nume: "Pe sub lespezi" }, { s: 2055, nume: "Prin grohotiș" }, { s: 2380, nume: "Malul de șist" }, { s: 2656, nume: "Cotul cu izvor" }, { s: 2800, nume: "Drumul de pe coastă" }, { s: 2946, nume: "Cotul de sub grohotiș" },
  { s: 3030, nume: "Drumul înierbat" }, { s: 3170, nume: "Acoperișurile roșii" }, { s: 3250, nume: "Balta" }, { s: 3290, nume: "Casele de piatră" }, { s: 3480, nume: "Sub grohotișul cenușiu" }, { s: 3600, nume: "Urcușul peste umăr" }, { s: 3715, nume: "Pe lângă zidurile de piatră" }, { s: 4035, nume: "Cotul din viroagă" }, { s: 4100, nume: "Alpe Berrio Blanc" },
];

/** Stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, „bloc” = o piatră dintr-o bucată, „plan” = față plecată pe spate, cât de aplecate sunt straturile sau, la „plan”, cât de deschisă e piatra] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
/** colți mai mici, risipiți: [de la, până la, laterala de la, până la, câți, cât de lungi, până la cât, cât ies față de lungime] */
const risipiti = (l: [number, number, number, number, number, number, number, number][], fel?: "bloc") => l.flatMap(([a, b, d0, d1, n, m0, m1, h]) => Array.from({ length: n }, (_, i): Colt => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.5, lat = w * (fel ? intre(0.6, 0.85) : intre(0.3, 0.45)), d = intre(d0, d1); return [Math.round(s), Math.sign(d) * Math.max(Math.abs(d), (s > 1400 ? 2.2 : 1.2) + lat * 0.7), +w.toFixed(1), +lat.toFixed(1), +(w * h * intre(0.7, 1.3)).toFixed(1), fel]; }));
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // șaua: malul tăiat al drumului (12440–12545)
  [20, 4.6, 9, 2.2, 1, "plan", 1.1], [40, 5, 12, 2.4, 1.2, "plan", 1.1], [62, 5.4, 9, 2.2, 1, "plan", 1.1], [108, 6, 5, 2.4, 0.8],
  // colții din pajiște: 12764, 12884, 13052
  [388, -3, 4, 1.6, 0.6], [606, -5, 6, 2.4, 1.1], [614, -7, 4, 2, 0.8], [938, -4, 4, 2, 0.7], [946, -5, 3, 1.6, 0.6],
  // stânca de peste limba de zăpadă (13196–13226)
  [1200, -23, 12, 5, 2.4], [1218, -21, 14, 5, 3.4], [1238, -20, 10, 4, 2.4],
  // lespezile de deasupra drumului (13532–13544)
  [1778, 6, 8, 3, 1.8, "plan", 0.9], [1792, 7, 9, 3.4, 2.4, "plan", 0.95], [1808, 5, 5, 2.4, 1.4, "bloc"], [1784, 14, 12, 4, 2.4],
  // grohotișul cu pereți sfărâmați (13636–13656)
  [2074, 12, 12, 4, 2.4], [2090, 9, 9, 3.6, 3.4, "plan", 0.95], [2101, 7, 9, 3.4, 4, "plan", 1], [2110, 9, 6, 3, 2.6], [2096, 16, 14, 5, 3.4],
  // malul de șist cu izvor (13744–13770)
  [2352, 14, 10, 3, 2], [2366, 14, 14, 3.4, 2.6, "plan", 1], [2384, 15, 14, 3.4, 2.8, "plan", 1.05], [2402, 8, 7, 3, 2.4, "strate"], [2414, 10, 9, 3, 1.6],
  [2956, 13, 12, 4, 2.2], [2972, 14, 10, 4, 2],
  // colții de deasupra stânii cu acoperișuri roșii (14044–14070)
  [3150, 8, 8, 3, 2], [3164, 7, 6, 2.4, 1.6], [3190, 8, 9, 3, 2.2], [3206, 7, 7, 2.6, 1.9], [3490, 9, 14, 4, 2.4], [3548, 9, 9, 3, 1.8],
  [4048, 7, 7, 2.6, 1.6], [4064, 6, 6, 2.4, 1.4], [4176, 6, 8, 2.6, 1.6],
  // blocuri cât o masă, unde se văd în film
  [764, 4, 2.2, 1.8, 0.7, "bloc"], [913, -2.6, 1.6, 1.2, 0.5, "bloc"], [2164, 4.6, 1.6, 1.3, 0.9, "bloc"], [2197, 4.4, 1.8, 1.4, 1, "bloc"], [2282, 4.4, 2.4, 1.6, 1.1, "bloc"], [2552, 6, 2, 1.4, 0.9, "bloc"], [2706, 3.8, 2, 1.5, 1, "bloc"], [2711, 3.4, 1.6, 1.2, 0.7, "bloc"], [3172, 4.6, 1.7, 1.2, 1, "bloc"], [3176, 4, 1.2, 0.9, 0.7, "bloc"], [3254, 4.6, 2.4, 1.6, 0.9, "bloc"], [3284, 5, 2, 1.5, 0.9, "bloc"],
  [3231, -5.4, 1.6, 1.3, 1, "bloc"], [3418, 6, 2, 1.6, 1, "bloc"], [3566, 4.6, 2.6, 1.9, 1.3, "bloc"], [3570, 3.8, 1.8, 1.3, 0.8, "bloc"], [3722, 6, 2.2, 1.6, 1, "bloc"], [4036, 6, 1.4, 1.2, 0.8, "bloc"],
  ...risipiti([[1690, 1722, 3, 16, 12, 0.5, 1.4, 0.55], [1772, 1822, 3, 16, 22, 0.5, 1.8, 0.55], [2058, 2116, 3, 18, 40, 0.5, 1.8, 0.55], [2060, 2112, -2.6, -9, 14, 0.5, 1.3, 0.5], [2340, 2432, 3, 14, 40, 0.5, 1.5, 0.55], [2536, 2560, 3.4, 12, 12, 0.6, 1.5, 0.55], [2696, 2724, 3, 12, 14, 0.6, 1.5, 0.55], [2796, 2826, 3, 14, 18, 0.5, 1.4, 0.55], [2856, 2892, 3, 12, 22, 0.5, 1.3, 0.55], [2948, 2984, 3, 18, 34, 0.5, 1.5, 0.55], [3116, 3220, 3.2, 14, 44, 0.5, 1.7, 0.55], [3476, 3514, 3, 16, 34, 0.6, 1.8, 0.55], [3540, 3562, 3, 13, 20, 0.6, 1.7, 0.55]], "bloc"),
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [-40, -6, -4, 4, 26, 0.15, 0.5, 0.4], [96, 124, 2, 9, 26, 0.25, 0.9], [130, 360, -7, 7, 30, 0.2, 0.6, 0.45], [360, 600, -6, 7, 40, 0.2, 0.6, 0.45], [600, 960, -10, 10, 190, 0.2, 0.75, 0.45], [960, 1120, -8, 8, 40, 0.2, 0.6, 0.45], [1120, 1180, -7, 7, 14, 0.3, 0.9],
  [1355, 1392, -4, -2, 16, 0.25, 0.6], [1500, 1600, 2.4, 9, 40, 0.2, 0.6], [1572, 1590, -6, -2.2, 16, 0.25, 0.8], [1600, 1760, 2.6, 12, 40, 0.25, 0.8], [1760, 1830, 2.2, 12, 50, 0.2, 0.7], [1900, 2050, 2.4, 11, 50, 0.2, 0.6], [2052, 2114, 2, 14, 120, 0.2, 0.7], [2052, 2114, -9, -2, 50, 0.2, 0.7], [2120, 2330, 2.6, 11, 70, 0.2, 0.7],
  [2336, 2434, 2, 12, 150, 0.2, 0.7], [2376, 2404, -8, -2, 24, 0.2, 0.6], [2440, 2650, 2.6, 11, 60, 0.2, 0.7], [2656, 2730, 2, 11, 70, 0.2, 0.7], [2790, 2830, 2, 12, 80, 0.2, 0.7], [2830, 2946, 2.2, 11, 120, 0.2, 0.7], [2946, 2986, 2, 16, 110, 0.2, 0.7], [2986, 3110, 2.4, 11, 40, 0.2, 0.7],
  [3110, 3220, 2.2, 11, 100, 0.2, 0.8], [3224, 3300, 2.4, 10, 34, 0.2, 0.7], [3400, 3470, 2.4, 10, 40, 0.2, 0.7], [3470, 3516, 2, 14, 110, 0.2, 0.8], [3516, 3600, 2.4, 12, 70, 0.2, 0.7], [3570, 3600, -12, -6, 24, 0.3, 0.8], [3700, 3880, 2.6, 11, 40, 0.2, 0.6], [3880, 4030, 3, 12, 40, 0.2, 0.7], [4030, 4080, 2, 10, 70, 0.2, 0.8], [4080, 4176, 2.6, 11, 40, 0.2, 0.7],
]);

/** sălcii scunde, urzici și tufe de foioase: [metrul, la stânga (+) sau la dreapta (−), raza, înălțimea] */
const TUFE: Reteta["tufe"] = ([
  [1792, 10, 0.9, 1], [2030, -4.2, 1.5, 2], [2034, -5.6, 1.3, 1.7], [2108, -4.6, 1, 1.1], [2132, -6, 1.1, 1.1], [2150, -6.4, 1.3, 1.4], [2160, -7.4, 1.4, 1.5], [2222, -6, 1.2, 1.2], [2230, -7, 1.2, 1.2], [2256, -5, 1.3, 1.3], [2264, -6.4, 1.5, 1.5], [2378, -5.6, 1, 1], [2532, -6.6, 1, 1], [2802, 9, 1.6, 2], [2812, -4.6, 1.6, 2.2], [2816, -6, 1.5, 1.9], [2790, -6, 1, 1], [2898, -4, 1, 1.2], [2912, -4.6, 1.1, 1.3], [3918, -4, 1, 1.3], [3926, -5, 0.9, 1],
] as [number, number, number, number][]).concat(([[1348, 1392, -5, 5, 60, 0.35, 0.7, 0.8], [3024, 3110, 3, 9, 26, 0.4, 0.9, 0.7], [3090, 3150, -2.4, -7, 34, 0.4, 0.8, 0.9], [3190, 3225, -2.6, -5, 22, 0.4, 0.8, 0.9], [3306, 3350, -3, -7, 44, 0.4, 0.9, 0.9], [3860, 3900, 4, 12, 24, 0.4, 0.9, 0.6]] as const)
  .flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1), d = intre(d0, d1); return [s, Math.sign(d) * Math.max(Math.abs(d), (s > 1394 ? 1.4 : 0.5) + r), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }))).map(([s, d, r, h]) => [s, pe(s, d), r, h]);

const FETE: Reteta["fete"] = ([
  [-40, -4, -3, 5, "grohotis", 0.5], [12, 72, 1.4, 7, "grohotis", 0.75], [98, 126, 2, 9, "grohotis", 0.7], [380, 396, -6, -0.6, "grohotis", 0.6], [598, 618, -7, -1.2, "pamant", 0.5], [930, 950, -7, -1.4, "grohotis", 0.6], [1020, 1074, -4.5, -0.6, "pamant", 0.5], [1030, 1070, 0.8, 2.4, "pamant", 0.4],
  [1176, 1236, -3, -0.6, "pamant", 0.8], [1180, 1240, -12, -2.6, "grohotis", 1], [1190, 1240, -26, -16, "grohotis", 0.6], [1356, 1392, -4, -0.5, "pamant", 0.5], [1504, 1524, 2, 12, "grohotis", 0.5], [1524, 1578, 1.6, 4.4, "grohotis", 0.6], [1570, 1592, -9, -1.6, "grohotis", 0.6],
  [1690, 1722, 3, 14, "grohotis", 0.4], [1772, 1822, 1.8, 14, "grohotis", 0.6], [2056, 2114, 1.4, 24, "grohotis", 1], [2056, 2112, -14, -1.4, "grohotis", 0.75], [2340, 2374, 3, 14, "grohotis", 0.6], [2374, 2404, 1.4, 14, "grohotis", 0.95], [2404, 2432, 2, 11, "grohotis", 0.6], [2376, 2400, -7, -1.4, "grohotis", 0.6],
  [2536, 2572, 2, 6, "pamant", 0.6], [2656, 2696, 1.6, 14, "grohotis", 0.85], [2696, 2724, 4, 14, "grohotis", 0.45], [2796, 2828, 1.4, 16, "grohotis", 0.85], [2828, 2892, 2, 12, "grohotis", 0.45], [2946, 2986, 1.4, 24, "grohotis", 1], [2980, 3010, 3, 10, "grohotis", 0.4],
  [3114, 3142, 1.6, 12, "grohotis", 0.6], [3142, 3220, 3, 12, "grohotis", 0.4], [3476, 3516, 1.8, 22, "grohotis", 0.95], [3538, 3562, 1.8, 14, "grohotis", 0.8], [4030, 4078, 1.6, 9, "pamant", 0.4], [4170, 4180, 1.6, 9, "pamant", 0.4],
] as const).map(([a, b, d0, d1, fel, tare]) => { const m = (a + b) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

/** Zăpada din iulie: limba lungă din vâlceaua de sub șa, cea de lângă potecă (13196–13226), dungile de pe creasta din vest și limbile de peste râu; cele de departe sunt puse din ochi. */
const ZAPADA: Reteta["peticeZapada"] = [
  [-1535, -343, 52, 7.5, 8], [-1450, -327, 46, 7, 14], [-1068, -137, 14, 4.5, -4], [-1046, -141, 17, 4.5, 4],
  // dungile de pe versantul de la vest de șa
  [-1531, 275, 30, 3.6, -20], [-1469, 263, 30, 3.6, -7], [-1553, 156, 30, 3.6, -4], [-1589, 285, 30, 3.6, -10], [-1614, 152, 30, 3.6, 12], [-1512, 68, 30, 3.6, 12], [-1410, 267, 30, 3.6, -12], [-1463, 101, 30, 3.6, -7], [-1427, 42, 30, 3.6, 9], [-1680, 135, 30, 3.6, 14], [-1692, -40, 30, 3.6, -12],
  // hornurile muntelui de peste râu, de sus până la grohotiș
  [441, 581, 34, 4.5, -69], [466, 527, 34, 4.5, -60], [-134, 497, 34, 4.5, -66], [-117, 439, 34, 4.5, -81], [626, 712, 34, 4.5, -71], [635, 654, 34, 4.5, -91], [-8, 497, 34, 4.5, -66], [8, 440, 34, 4.5, -82], [-641, 417, 34, 4.5, -73], [-627, 360, 34, 4.5, -79], [-696, 321, 34, 4.5, -74], [-681, 263, 34, 4.5, -79], [-300, 465, 34, 4.5, -74], [-281, 408, 34, 4.5, -70], [80, 548, 34, 4.5, -95], [73, 489, 34, 4.5, -99], [-504, 417, 34, 4.5, -75], [-497, 358, 34, 4.5, -91], [637, 598, 34, 4.5, -72], [668, 549, 34, 4.5, -44], [-872, 696, 34, 4.5, -114], [-906, 650, 34, 4.5, -139],
  // căldarea din capul văii
  [-643, 418, 40, 7, -69], [-711, 316, 40, 7, -72], [-1005, 662, 40, 7, -82], [-646, 1113, 40, 7, -74], [-876, 692, 40, 7, -118], [-1444, 429, 40, 7, -17], [-1125, 395, 40, 7, -111], [-1106, 1205, 40, 7, -110], [-1460, 262, 40, 7, -6], [-865, 515, 40, 7, -130],
  // limbile de la poalele peretelui de peste râu, mai jos de case (14048–14340)
  [1220, 883, 34, 8, -58], [728, 514, 34, 8, -71], [1431, 1016, 34, 8, -54], [1002, 880, 34, 8, -47], [1969, 1169, 34, 8, -44], [1565, 1161, 34, 8, -51], [963, 556, 34, 8, -69], [1590, 690, 40, 13, -80],
];

const sectiunea: Reteta = {
  id: "tds-02", nume: "TDS 2: Col des Chavannes – Alpe Berrio Blanc", descriere: "Traseul cursei TDS, secțiunea 2",
  sensuri: [
    { nume: "Spre Alpe Berrio Blanc", verb: "Spre Alpe Berrio Blanc", bucata: "De la Col des Chavannes la Alpe Berrio Blanc", capat: "Ai ajuns la Alpe Berrio Blanc", rest: "Aici se termină secțiunea 2." },
    { nume: "Spre Col des Chavannes", verb: "Spre Col des Chavannes", bucata: "De la Alpe Berrio Blanc la Col des Chavannes", capat: "Ai ajuns la Col des Chavannes", rest: "Aici începe secțiunea 2." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 4137, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, sist: true, lespezi: 0.5, inierbat: 0.6,
  vreme: { toamna: 0, nori: 0, senin: 1 }, peticeZapada: ZAPADA, zapadaCurata: true, rauRupt: [0.45, 5, 0.6],
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 0.7, privireHau: 0.6, ceata: 0.00007, deJos: 0x74804e }, pamantTon: [0.8, 0.77, 0.71],
  ancore: ANCORE, bucati: BUCATI, drumuri: [], locuri: LOCURI, sus: SUS,
  curti: [[-8, 12, -5, 4, "pietris"]],
  lacuri: [[842, 150, 22, 11]],
  // zidurile de piatră: ruina și terasa stânii, cele de la casele de jos și cele care țin malul drumului
  imprejmuiri: ([[1370, 1384, -3.6, 1.1, "zid"], [1413, 1434, 3.4, 1.7, "zid"], [1470, 1488, 15, 1, "zid"], [1495.4, 1497.6, 7, 1.3, "zid"], [3082, 3098, 7, 1.3, "zid"], [3310, 3340, -8, 0.8, "zid"], [3328, 3352, -9.5, 1, "lemn"], [3716, 3744, 2.6, 1, "zid"], [3878, 3932, 2.5, 0.8, "zid"], [3966, 4022, 2.5, 1, "zid"], [4086, 4104, 2.6, 0.8, "zid"]] as const).map(([a, b, d, h, fel]) => [a, b, pe((a + b) / 2, d), h, fel]), ziduriInLung: true,
  // cele două ruine fără acoperiș de lângă șa nu se văd în film
  caseAltfel: [[1, { fel: -1 }], [7, { fel: -1 }], [5, { fel: -1 }], [4, { etaje: 1, pereti: "gri", acoperis: "rosu" }], [12, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [3, { etaje: 2, pereti: "piatra", acoperis: "ardezie" }], [0, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [8, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [11, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [13, { fel: -1 }], [2, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [6, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [9, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [10, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }]],
  // cele două clădiri scunde ale stânii, cu iarbă pe acoperiș, și pivnița de lângă casa de piatră
  colibe: [[1388, pe(1388, -6.4), 13, 5.5, 2.4, 180], [1398, pe(1398, -36), 11, 6, 2.2, 180], [3298, pe(3298, 6), 4.5, 3.5, 1.8, 0]],
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, tufeVerzi: true, marcaje: [], stalpi: [],
  momai: [[-10, pe(-10, -8), 0.6, 1.3], [11, pe(11, 5), 0.6, 1.3]],
  // țărușii care arată pe unde coboară firul
  fiare: ([[113, -0.9, 0.7], [150, 0.8, 0.5], [474, -1, 0.7], [1206, 0.9, 0.5]] as const).map(([s, d, h]) => [s, pe(s, d), h, false]),
  pereti: [], arbori: [[2900, 8, 4.5], [4062, 13, 4.5]], codru: [], scari: [], busteni: [], cioturi: [], radacini: [],
  plante: ([[1346, 1396, "stevie", 0.25, -5, 5], [1346, 1396, "brusture", 0.8, -5, 5], [1430, 1500, "stevie", 0.3, 1.6, 6], [3024, 3110, "stevie", 0.3, -6, 6], [3110, 3240, "brusture", 0.8, -6, -1.6], [3300, 3350, "stevie", 0.4, -7, -1.6]] as const).map(([a, b, fel, n, d0, d1]) => { const m = (a + b) / 2, u = pe(m, d0), v = pe(m, d1); return [a, b, fel, n, Math.min(u, v), Math.max(u, v)]; }),
  fete: FETE,
  iarba: [[-40, 110, 0.3, 0.4, 0], [110, 420, 0.42, 0.8, 0.05], [420, 620, 0.45, 0.9, 0.05], [620, 980, 0.3, 0.5, 0], [980, 1110, 0.35, 0.9, 0], [1110, 1340, 0.42, 0.6, 0.05], [1340, 1400, 0.6, 0.4, 0.1], [1400, 1510, 0.55, 0.5, 0.7], [1510, 1760, 0.45, 0.5, 0.2], [1760, 2060, 0.45, 0.5, 0.15], [2060, 2660, 0.5, 0.5, 0.15], [2660, 3020, 0.5, 0.5, 0.3], [3020, 3400, 0.55, 0.5, 0.2], [3400, 3720, 0.42, 0.4, 0.1], [3720, 4180, 0.5, 0.5, 0.2]],
};
export default sectiunea;
