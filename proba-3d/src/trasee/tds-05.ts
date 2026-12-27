// TDS, secțiunea 5: Lacul Verney – Petit-Saint-Bernard. Metrii sunt de la podul de sub Arpettes (s = 0). Secunda din film ↔ metrul vine din altitudinea scrisă pe imagine (cu 4 m peste relief) și din repere: pod, vad, case.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[18120, -70], [18155, -18], [18171, 14], [18186, 48], [18218, 105], [18250, 150], [18276, 190], [18305, 210], [18335, 232], [18355, 246], [18375, 258], [18400, 288], [18425, 300], [18480, 355], [18520, 377], [18560, 404], [18615, 434], [18637, 446], [18655, 455], [18682, 470], [18706, 492], [18730, 522], [18750, 545], [18775, 575], [18790, 600], [18820, 648], [18855, 715], [18885, 780], [18930, 845], [18960, 898], [19020, 962], [19050, 1000], [19080, 1045], [19110, 1110], [19140, 1190], [19152, 1232], [19200, 1330], [19320, 1620], [19440, 1895], [19455, 1938], [19500, 2002], [19560, 2095], [19590, 2175], [19620, 2222], [19645, 2258], [19670, 2268], [19700, 2292], [19730, 2302], [19800, 2334], [19830, 2356], [19860, 2380], [19935, 2423], [19980, 2452], [20010, 2485], [20040, 2508], [20064, 2530], [20088, 2570], [20103, 2602], [20120, 2650], [20145, 2690], [20200, 2730], [20260, 2885], [20290, 2938], [20320, 2980], [20340, 3010], [20372, 3055], [20396, 3092], [20420, 3130], [20436, 3155], [20452, 3178], [20480, 3208], [20530, 3280], [20575, 3370], [20600, 3420], [20620, 3470], [20640, 3505]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 506, -1], [506, 542, 1], [542, 2332, -1], [2332, 2348, 1], [2348, 2390, -1], [2390, 2420, 1], [2420, 2448, -1], [2448, 2508, 1], [2508, 2846, -1], [2846, 2924, 1], [2924, 3048, -1], [3048, 3208, 1], [3208, 3224, -1], [3224, 3292, 1], [3292, 3482, -1], [3482, 3560, 1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)![2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);

/** sorți care ies mereu la fel */
let samanta = 5; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.6]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 0.9 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 3.6, pietris: 0.8, bolovani: 0.12, stanca: 0, mal: 0.1 }, // drumul de pietriș și podul
  { de: 26, lat: 5, pietris: 0.85, bolovani: 0.12, stanca: 0, mal: 0 }, // răscrucea de după pod
  { de: 50, lat: 2.8, pietris: 0.8, bolovani: 0.15, stanca: 0, mal: 0.1, verde: 0.3 }, // urcă la dreapta, cu iarbă pe mijloc
  { de: 92, lat: 3.4, pietris: 0.85, bolovani: 0.2, stanca: 0, mal: 0.1 }, // cotitura
  { de: 114, lat: 0.45, pietris: 0.05, bolovani: 0.1, stanca: 0, mal: 0, verde: 0.85 }, // prin măcriș, fără potecă bătută
  { de: 262, lat: 0.45, pietris: 0.1, bolovani: 0.25, stanca: 0, mal: 0.05, verde: 0.75 }, // drept în sus prin iarbă
  { de: 436, lat: 0.6, pietris: 0.45, bolovani: 0.3, stanca: 0, mal: 0.35 }, // pe marginea surpării
  { de: 464, lat: 0.9, pietris: 0.55, bolovani: 0.4, stanca: 0, mal: 0.4 },
  { de: 502, lat: 0.5, pietris: 0.1, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.75 }, // cotul prin iarbă
  { de: 528, lat: 0.9, pietris: 0.45, bolovani: 0.25, stanca: 0, mal: 0.5 },
  { de: 594, lat: 1.4, pietris: 0.8, bolovani: 0.6, stanca: 0, mal: 0.2 }, // firul de apă
  { de: 610, lat: 1.7, pietris: 0.35, bolovani: 0.12, stanca: 0, mal: 0.3, verde: 0.3 }, // cele două făgașe
  { de: 760, lat: 1.1, pietris: 0.45, bolovani: 0.3, stanca: 0, mal: 0.35 },
  { de: 872, lat: 1.2, pietris: 0.5, bolovani: 0.45, stanca: 0, mal: 0.2 }, // printre pietre
  { de: 940, lat: 0.42, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0.4 }, // firul de pe buza văii
  { de: 1100, lat: 0.38, pietris: 0.12, bolovani: 0.05, stanca: 0, mal: 0.15 },
  { de: 1236, lat: 0.42, pietris: 0.15, bolovani: 0.06, stanca: 0, mal: 0.2 }, // coasta de iarbă de deasupra lacului
  { de: 1930, lat: 1, pietris: 0.8, bolovani: 0.8, stanca: 0, mal: 0 }, // rostogolișul
  { de: 1947, lat: 0.45, pietris: 0.2, bolovani: 0.2, stanca: 0, mal: 0.2 },
  { de: 2050, lat: 0.8, pietris: 0.35, bolovani: 0.5, stanca: 0.3, mal: 0.1 }, // printre lespezi
  { de: 2130, lat: 0.9, pietris: 0.7, bolovani: 0.6, stanca: 0.15, mal: 0 }, // pe lângă zăpadă
  { de: 2225, lat: 0.6, pietris: 0.15, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.5 },
  { de: 2262, lat: 1.2, pietris: 0.8, bolovani: 0.9, stanca: 0, mal: 0 }, // vadul
  { de: 2274, lat: 0.7, pietris: 0.15, bolovani: 0.08, stanca: 0, mal: 0.4 },
  { de: 2310, lat: 0.8, pietris: 0.2, bolovani: 0.08, stanca: 0, mal: 0.22 }, // urcușul prin smirdar
  { de: 2512, lat: 0.5, pietris: 0.2, bolovani: 0.08, stanca: 0, mal: 0.3 }, // balconul
  { de: 2576, lat: 1.3, pietris: 0.45, bolovani: 0.15, stanca: 0, mal: 0.2 },
  { de: 2598, lat: 3, pietris: 0.85, bolovani: 0.2, stanca: 0, mal: 0 }, // în fața cazărmii vechi
  { de: 2636, lat: 2.4, pietris: 0.75, bolovani: 0.2, stanca: 0, mal: 0.2, verde: 0.2 }, // drumul vechi, pietruit
  { de: 2850, lat: 3.4, pietris: 0.8, bolovani: 0.08, stanca: 0, mal: 0 }, // parcarea de pietriș
  { de: 2992, lat: 2.4, pietris: 0.7, bolovani: 0.1, stanca: 0, mal: 0 },
  { de: 3016, lat: 0.8, pietris: 0.3, bolovani: 0.05, stanca: 0, mal: 0, verde: 0.6 }, // pe lângă terasă
  { de: 3046, lat: 5, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // asfaltul din fața casei mari
  { de: 3122, lat: 1.5, pietris: 0.6, bolovani: 0.1, stanca: 0, mal: 0 }, // pe malul bălții
  { de: 3158, lat: 0.7, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // peste zăpadă
  { de: 3184, lat: 1.3, pietris: 0.55, bolovani: 0.5, stanca: 0, mal: 0.1 },
  { de: 3204, lat: 0.6, pietris: 0.2, bolovani: 0.08, stanca: 0, mal: 0.05, verde: 0.35 }, // pajiștea șeii
  { de: 3338, lat: 0.8, pietris: 0.55, bolovani: 0.12, stanca: 0, mal: 0.05 },
  { de: 3418, lat: 5, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // în spatele clădirii din șa
  { de: 3466, lat: 4, pietris: 0.8, bolovani: 0.06, stanca: 0, mal: 0 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[3046, 3122, 5, "asfalt"], [3418, 3466, 5, "asfalt"]];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Podul de sub Arpettes" }, { s: 116, nume: "Pajiștea cu măcriș" }, { s: 262, nume: "Urcușul prin iarbă" }, { s: 438, nume: "Marginea surpării" }, { s: 470, nume: "Poteca veche" }, { s: 598, nume: "Firul de apă" }, { s: 615, nume: "Cele două făgașe" }, { s: 875, nume: "Printre pietre" },
  { s: 960, nume: "Pe buza văii" }, { s: 1200, nume: "Capătul lacului Verney" }, { s: 1340, nume: "Coasta de deasupra lacului" }, { s: 1930, nume: "Rostogolișul" }, { s: 2055, nume: "Printre lespezi" }, { s: 2135, nume: "Pe lângă zăpadă" }, { s: 2262, nume: "Vadul" }, { s: 2310, nume: "Urcușul prin smirdar" },
  { s: 2512, nume: "Balconul de deasupra lacului" }, { s: 2598, nume: "Cazarma veche" }, { s: 2650, nume: "Drumul vechi, pietruit" }, { s: 2870, nume: "Parcarea de sus" }, { s: 3046, nume: "Casele din șa" }, { s: 3124, nume: "Balta din șa" }, { s: 3156, nume: "Petic de zăpadă" }, { s: 3204, nume: "Pajiștea din șa" },
  { s: 3418, nume: "Petit-Saint-Bernard" }, { s: 3496, nume: "Petit-Saint-Bernard" },
];

/** Stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, felul, cât de deschisă e la „plan”] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // pietre în măcriș și pe urcușul prin iarbă (18250–18560)
  [150, 3, 2.6, 1.8, 1, "bloc"], [156, -3, 1.6, 1.2, 0.7, "bloc"], [190, 7, 2, 1.6, 1.1, "bloc"], [207, -6, 3, 2, 1.3, "bloc"], [262, 3.4, 2.4, 1.8, 1.1, "bloc"], [266, 2, 1.6, 1.2, 0.9, "bloc"], [280, -4, 2.2, 1.4, 0.7, "bloc"], [292, 3.4, 2.8, 2.2, 0.9, "bloc"], [300, -2.4, 2.4, 1.4, 0.7, "bloc"], [365, -12, 8, 3, 1.6], [378, -5, 2.4, 1.6, 0.8, "bloc"], [382, -8, 2, 1.4, 0.8, "bloc"],
  [472, 3, 2, 1.6, 1.3, "bloc"], [645, 6, 2.2, 1.6, 0.7, "bloc"], [662, -5, 2.4, 1.6, 0.8, "bloc"], [882, 5, 3.4, 1.8, 0.9, "bloc"], [892, -7, 2.6, 1.8, 0.9, "bloc"], [900, -12, 3, 2, 1, "bloc"],
  // lespezile de deasupra lacului (19500–19575)
  [2006, -4, 2.2, 1.6, 1.1, "bloc"], [1992, 4, 3, 1.4, 0.7], [2052, -4.6, 5, 2.4, 1.2], [2062, -3.2, 4, 2, 0.8], [2070, -7, 6, 3, 1.8], [2084, -5, 4, 2, 1], [2096, -7, 5, 3, 2.4, "bloc"], [2108, -5, 5, 2.2, 1.2], [2122, -4, 4, 2, 0.9], [2136, 4, 4, 2.4, 0.7], [2148, 5, 5, 2.4, 0.6], [2160, -4, 3, 1.8, 1, "bloc"], [2176, -6, 2.4, 1.8, 1.4, "bloc"], [2200, 6, 5, 2.4, 0.5],
  // stâncile de sub balcon și din dreptul cazărmii (19935, 20088)
  [2428, 16, 11, 5, 1.9], [2548, -6, 2.4, 1.6, 0.8, "bloc"], [2572, 3.4, 2.6, 1.8, 1, "bloc"], [2580, 3.6, 3, 2, 1.2, "bloc"], [2588, 4.4, 3.4, 1.8, 0.9],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [140, 215, -8, 8, 10, 0.2, 0.6], [255, 330, -7, 7, 34, 0.2, 0.9], [340, 436, -9, 8, 26, 0.2, 0.7], [438, 470, -4, 7, 26, 0.12, 0.4], [592, 612, -5, 5, 40, 0.15, 0.6], [630, 700, -9, 9, 16, 0.2, 0.7], [800, 870, -7, 6, 16, 0.2, 0.6], [872, 935, -14, 10, 60, 0.2, 0.9],
  [1926, 1950, -26, 18, 130, 0.25, 1.2, 0.5], [1950, 2050, -16, 10, 60, 0.2, 1], [2050, 2135, -14, 14, 120, 0.25, 1.3, 0.5], [2130, 2222, -12, 14, 110, 0.2, 1.1, 0.5], [2258, 2276, -10, 10, 90, 0.2, 0.7, 0.5], [2560, 2600, 2, 9, 20, 0.2, 0.7], [3180, 3210, -5, 5, 26, 0.15, 0.5], [3330, 3400, -8, 6, 16, 0.2, 0.5],
]);

/** în coturile urcușului, din 8 în 8 m de la metrul 2304: până la câți metri la stânga și la dreapta pot sta tufe fără să cadă pe potecă */
const LIBER: [number, number][] = [[17.0, 17.0], [17.0, 17.0], [17.0, 17.0], [17.0, 17.0], [17.0, 17.0], [17.0, 17.0], [17.0, 17.0], [17.0, 17.0], [17.0, 17.0], [17.0, 17.0], [17.0, 17.0], [17.0, 17.0], [17.0, 17.0], [5.5, 17.0], [1.5, 17.0], [2.0, 17.0], [17.0, 9.5], [17.0, 2.0], [17.0, 13.5], [17.0, 17.0], [17.0, 17.0], [17.0, 17.0], [17.0, 17.0], [17.0, 17.0], [17.0, 17.0], [17.0, 17.0], [14.5, 17.0]];
/** tufe: smirdar, afin și sălcii pitice: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([
  [270, 440, -1.6, -10, 46, 0.4, 0.9, 0.7], [270, 440, 1.6, 9, 30, 0.4, 0.8, 0.7], [388, 412, -1.6, -5, 12, 0.7, 1.2, 1.1], [388, 412, 1.6, 5, 10, 0.6, 1.1, 1.1], [470, 590, -1.6, -9, 60, 0.4, 0.9, 0.6], [615, 860, -2, -9, 80, 0.4, 0.9, 0.6], [960, 1100, -1.5, -9, 110, 0.4, 0.9, 0.6], [1100, 1240, -4, -14, 24, 0.4, 0.8, 0.5],
  [2300, 2336, -1.5, 9, 60, 0.35, 0.8, 0.55], [2312, 2512, 1.6, 6, 420, 0.5, 1.05, 0.6], [2312, 2512, -1.6, -6, 400, 0.5, 1.05, 0.6], [2316, 2512, 6, 17, 420, 0.8, 1.5, 0.5], [2316, 2512, -6, -17, 420, 0.8, 1.5, 0.5], [2512, 2600, -3, -11, 80, 0.4, 0.9, 0.55], [2640, 2840, -2.4, -9, 90, 0.4, 0.9, 0.55],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1); return [s, pe(s, intre(d0, d1)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; })).filter(([s, l]) => { const q = LIBER[Math.floor((s - 2304) / 8)], d = l * semn(s); return !q || Math.abs(d) <= q[d > 0 ? 0 : 1]; });

const FETE: Reteta["fete"] = ([
  [446, 466, 0.4, 24, "grohotis", 0.8], [438, 446, 0.6, 14, "grohotis", 0.45], [592, 612, -7, 7, "grohotis", 0.6], [876, 930, -5, 4, "grohotis", 0.3],
  [1928, 1948, -40, 26, "grohotis", 0.95], [2056, 2130, -9, 9, "grohotis", 0.35], [2130, 2222, -9, 13, "pamant", 0.7], [2140, 2215, -16, -1, "grohotis", 0.6], [2260, 2274, -14, 14, "grohotis", 0.8], [3150, 3204, -6, 6, "pamant", 0.6],
] as const).map(([a, b, d0, d1, fel, tare]) => { const m = (a + b) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

const lat2 = (s: number, a: number, b: number): [number, number] => { const [u, v] = [pe(s, a), pe(s, b)]; return [Math.min(u, v), Math.max(u, v)]; };

/** Lacul Verney, din cercuri așezate după conturul lui (relief și poza din satelit), apoi balta de la parcare, cea de lângă casa mare și cea din pajiște: [x, z, raza, raza, cota apei] */
const LACURI: Reteta["lacuri"] = [[14, 258, 196, 196, 189.60], [46, 46, 137, 137, 189.60], [-66, 326, 161, 161, 189.60], [-170, 398, 85, 85, 189.60], [62, 138, 166, 166, 189.60], [30, 322, 151, 151, 189.60], [122, 266, 109, 109, 189.60], [114, 38, 89, 89, 189.60], [130, 402, 43, 43, 189.60], [54, 6, 106, 106, 189.60], [-30, 282, 178, 178, 189.60], [178, 6, 33, 33, 189.60], [38, 170, 171, 171, 189.60], [146, 118, 89, 89, 189.60], [214, 302, 25, 25, 189.60], [22, 30, 114, 114, 189.60], [122, -66, 22, 22, 189.60], [-98, 346, 138, 138, 189.60], [-226, 378, 34, 34, 189.60], [-222, 462, 18, 18, 189.60], [158, 398, 24, 24, 189.60], [62, -14, 89, 89, 189.60], [-50, 202, 117, 117, 189.60], [10, 394, 85, 85, 189.60], [150, 198, 74, 74, 189.60], [162, 18, 50, 50, 189.60], [-154, 454, 34, 34, 189.60], [38, -42, 61, 61, 189.60], [150, 6, 50, 50, 189.60], [-70, 366, 125, 125, 189.60], [150, 418, 23, 23, 189.60], [34, 118, 146, 146, 189.60], [-22, -30, 44, 44, 189.60], [178, 350, 16, 16, 189.60], [-106, 270, 105, 105, 189.60], [-58, 2, 34, 34, 189.60], [268.1, 695.7, 4.3, 4.3, 280.37], [266.9, 699.0, 5.4, 5.4, 280.37], [265.7, 702.2, 5.4, 5.4, 280.37], [264.5, 705.5, 4.3, 4.3, 280.37], [209.5, 824.3, 5.2, 5.2, 283.66], [207.7, 828.8, 6.8, 6.8, 283.66], [205.9, 833.2, 7.5, 7.5, 283.66], [204.1, 837.6, 7.5, 7.5, 283.66], [202.3, 842.0, 6.8, 6.8, 283.66], [200.5, 846.5, 5.2, 5.2, 283.66], [130.2, 974.5, 3.3, 3.3, 290.36], [128.8, 977.9, 4.5, 4.5, 290.36], [127.4, 981.3, 5.1, 5.1, 290.36], [125.9, 984.6, 5.5, 5.5, 290.36], [124.5, 988.0, 5.6, 5.6, 290.36], [123.1, 991.4, 5.5, 5.5, 290.36], [121.6, 994.7, 5.1, 5.1, 290.36], [120.2, 998.1, 4.5, 4.5, 290.36], [118.8, 1001.5, 3.3, 3.3, 290.36]];

/** marginea surpării de sub poteca veche; coasta foarte înclinată de deasupra lacului și a văii pârâului; ruptura de lângă potecă, cu lacul dedesubt */
const PERICULOASE: Reteta["periculoase"] = [[440, 468], [2410, 2506], [2564, 2592]];

const sectiunea: Reteta = {
  id: "tds-05", nume: "TDS 5: Lacul Verney – Petit-Saint-Bernard", descriere: "Traseul cursei TDS, secțiunea 5",
  sensuri: [
    { nume: "Spre Petit-Saint-Bernard", verb: "Spre Petit-Saint-Bernard", bucata: "De la Lacul Verney la Petit-Saint-Bernard", capat: "Ai ajuns la Petit-Saint-Bernard", rest: "Aici se termină secțiunea 5." },
    { nume: "Spre Lacul Verney", verb: "Spre Lacul Verney", bucata: "De la Petit-Saint-Bernard la Lacul Verney", capat: "Ai ajuns la Lacul Verney", rest: "Aici începe secțiunea 5." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 3496, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, sist: true, lespezi: 0.4, inierbat: 0.6, rauRupt: [2.6, 1.8, 1.8, 0.6],
  vreme: { toamna: 0, nori: 0, senin: 1, limbi: [430, 0.3] }, zapadaCurata: true,
  // în valea care iese din lac, pe coasta de deasupra lui, lângă potecă la metrul 2180, sub dealul cu smirdar, pe firul pârâului, sub balcon și peste potecă, în șa
  peticeZapada: [[157, -312, 9, 3, 62], [-287, 384, 17, 7, 62], [-259, 538, 37, 9.5, 27], [-309, 500, 7, 3, 40], [-72, 500, 9, 3, 170], [-157, 652, 46, 5, 88], [4, 613, 6, 2, 160], [175, 891, 14, 7, 130]],
  lumina: { piatra: 0.95, straturi: 0.6, pietris: 1.15, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, pamantTon: [0.56, 0.54, 0.5],
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, sus: SUS, lacuri: LACURI,
  punti: [[1, 25, 4.2, 0, "metal"]],
  // șoseaua din șa, după poza aeriană
  sosele: [[6.5, [404, 582], [384, 615], [350.6, 677.6], [317, 727.7], [294, 765], [271, 811], [250, 845], [236, 865], [217, 911], [200, 945], [184, 974], [179, 1003], [180, 1028], [187, 1053], [186, 1074], [175, 1099], [154, 1116], [121, 1126], [96, 1135], [79, 1147], [63, 1174], [46, 1199], [29, 1224], [13, 1266], [6, 1280]]],
  curti: [[2599, 2633, ...lat2(2616, -3.4, 0), "pietris"], [2872, 2966, ...lat2(2900, -3, 11), "pietris"], [3046, 3096, ...lat2(3080, -4, 7.5), "asfalt"], [3420, 3466, ...lat2(3440, -3, 5), "asfalt"], [3466, 3482, ...lat2(3470, -8, 6), "pietris"], [3482, 3556, ...lat2(3500, -8, 9), "pietris"]],
  imprejmuiri: [[3182, 3206, pe(3195, 4), 1.2, "zid"], [3210, 3222, pe(3215, 6), 0.7, "zid"], [3225, 3282, pe(3250, 9), 0.5, "zid"], [3225, 3282, pe(3250, 24), 0.5, "zid"], [3226, 3262, pe(3250, 36), 0.5, "zid"]], ziduriInLung: true,
  // cazarma veche, din piatră, cu iarbă pe acoperișul drept
  colibe: [[2616, pe(2616, -7.6), 30, 8, 2.7, 180]],
  caseAltfel: [
    [0, { fel: -1 }], [1, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [2, { etaje: 3, pereti: "crem", acoperis: "maro" }], [3, { etaje: 2, pereti: "alb", acoperis: "ardezie" }], [4, { fel: -1 }], [5, { etaje: 2, pereti: "alb", acoperis: "maro" }],
    [6, { etaje: 1, pereti: "gri", acoperis: "tabla" }], [7, { etaje: 1, pereti: "alb", acoperis: "maro" }], [8, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [9, { etaje: 1, pereti: "alb", acoperis: "tabla" }], [10, { etaje: 1, pereti: "alb", acoperis: "maro" }], [12, { etaje: 1, pereti: "lemn", acoperis: "maro" }],
  ],
  // telescaunul care pleacă de lângă șosea spre munte
  telescaune: [{ stalpi: [[352, 697], [400, 728], [470, 773], [545, 821]], h: 9 }],
  lanturi: [], periculoase: PERICULOASE, hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, tufeVerzi: true, marcaje: [],
  stalpi: [[818, pe(818, 9), [["Lac Verney", "", 0], ["Arpettes", "", 3.14]]], [2846, pe(2846, -3), [["Lac Verney", "", 3.14]]]],
  pereti: [], arbori: [[372, pe(372, -48), 7]], codru: [], scari: [], cioturi: [], radacini: [], busteni: [], fiare: [],
  plante: [[52, 112, "stevie", 0.5, -8, -2.4], [52, 112, "brusture", 1.6, 2, 9], [116, 262, "stevie", 3.4, -14, 14], [116, 262, "brusture", 12, -12, 12], [262, 440, "brusture", 1.2, -7, 7], [436, 470, "zburatoare", 2.4, 1.4, 6], [560, 760, "brusture", 0.6, 1.4, 7]],
  fete: FETE,
  iarba: [[-40, 112, 0.6, 0.3, 0.3], [112, 265, 1, 0.45, 0.8], [265, 470, 0.85, 0.35, 0.2], [470, 940, 0.55, 0.3, 0.12], [940, 1240, 0.45, 0.25, 0.08], [1240, 1930, 0.42, 0.4, 0.08], [1930, 2096, 0.4, 0.3, 0], [2096, 2225, 0.1, 0.1, 0], [2225, 2310, 0.5, 0.5, 0.4], [2310, 2600, 0.5, 0.5, 0.05], [2600, 3050, 0.45, 0.4, 0.1], [3050, 3156, 0.3, 0.2, 0], [3156, 3186, 0.05, 0, 0], [3186, 3200, 0.3, 0.2, 0], [3200, 3420, 0.38, 0.5, 0.05], [3420, 3600, 0.3, 0.2, 0]],
};
export default sectiunea;
