// TDS, secțiunea 14: Col de la Sauce – La Gittaz. Metrii sunt de la Col de la Sauce (s = 0). Secunda din film ↔ metrul vine din altitudinea scrisă pe imagine, citită din 20 în 20 s (cu 3 m peste relief), și din repere: vaduri, casa de piatră, brâul din defileu, puntea.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă]; ultimii 100 m, printre case, sunt la începutul filmului următor */
const ANCORE: Reteta["ancore"] = [[39480, 2], [39520, 98], [39560, 196], [39600, 294], [39640, 386], [39680, 476], [39720, 566], [39760, 660], [39800, 756], [39840, 840], [39880, 918], [39920, 1006], [39960, 1102], [40000, 1204], [40040, 1302], [40080, 1390], [40120, 1468], [40160, 1566], [40180, 1606], [40226, 1658], [40260, 1724], [40300, 1816], [40340, 1916], [40384, 2048], [40415, 2100], [40446, 2184], [40470, 2222], [40520, 2300], [40560, 2394], [40600, 2480], [40640, 2568], [40680, 2642], [40720, 2722], [40744, 2780], [40780, 2842], [40820, 2918], [40866, 3000], [40900, 3060], [40940, 3124], [40980, 3204], [41020, 3322], [41060, 3410], [41100, 3498], [41140, 3594], [41180, 3678], [41220, 3748], [41260, 3824], [41312, 3976], [41345, 4070], [41380, 4120], [41420, 4208], [41460, 4312], [41500, 4414], [41540, 4520], [41570, 4600], [41582, 4640], [41620, 4672], [41660, 4718], [41690, 4776], [41706, 4812], [41718, 4908]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 2, -1], [2, 560, 1], [560, 580, -1], [580, 806, 1], [806, 860, -1], [860, 952, 1], [952, 1078, -1], [1078, 1118, 1], [1118, 1134, -1], [1134, 1238, 1], [1238, 1284, -1], [1284, 1316, 1], [1316, 1356, -1], [1356, 1370, 1], [1370, 1394, -1], [1394, 1402, 1], [1402, 1504, -1], [1504, 1538, 1], [1538, 1574, -1], [1574, 1616, 1], [1616, 2774, -1], [2774, 3380, 1], [3380, 3430, -1], [3430, 3788, 1], [3788, 3834, -1], [3834, 4636, 1], [4636, 4782, -1], [4782, 4960, 1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)![2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);

/** sorți care ies mereu la fel */
let samanta = 14; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.55]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 1 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 0.6, pietris: 0.25, bolovani: 0.05, stanca: 0, mal: 0.1 }, // firul din pajiștea șeii
  { de: 70, lat: 1.1, pietris: 0.2, bolovani: 0.05, stanca: 0, mal: 0.25, verde: 0.35 }, // două făgașe
  { de: 176, lat: 1.3, pietris: 0.6, bolovani: 0.3, stanca: 0, mal: 0.4 }, // cotul cu pietriș
  { de: 200, lat: 1.1, pietris: 0.2, bolovani: 0.08, stanca: 0, mal: 0.3, verde: 0.25 },
  { de: 322, lat: 1, pietris: 0.7, bolovani: 0.4, stanca: 0, mal: 0.1 },
  { de: 345, lat: 0.9, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.35, verde: 0.1 },
  { de: 425, lat: 1.4, pietris: 0.75, bolovani: 0.6, stanca: 0, mal: 0 }, // printre lespezi sfărâmate
  { de: 555, lat: 1.5, pietris: 0.85, bolovani: 0.3, stanca: 0, mal: 0 }, // sub grohotiș
  { de: 590, lat: 0.8, pietris: 0.5, bolovani: 0.35, stanca: 0, mal: 0.2 }, // printre blocuri
  { de: 690, lat: 1.3, pietris: 0.7, bolovani: 0.7, stanca: 0, mal: 0 },
  { de: 735, lat: 1.6, pietris: 0.15, bolovani: 0.08, stanca: 0, mal: 0.15, verde: 0.1 }, // pământ bătut, lat
  { de: 790, lat: 1.1, pietris: 0.75, bolovani: 0.2, stanca: 0, mal: 0 }, // pe lângă zăpadă
  { de: 856, lat: 0.8, pietris: 0.35, bolovani: 0.06, stanca: 0, mal: 0.35 },
  { de: 926, lat: 1, pietris: 0.3, bolovani: 0.08, stanca: 0, mal: 0.5 }, // traversarea spre dreapta
  { de: 1006, lat: 1.2, pietris: 0.3, bolovani: 0.15, stanca: 0, mal: 0.6 },
  { de: 1150, lat: 0.7, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0.4 }, // serpentinele prin smirdar
  { de: 1405, lat: 0.6, pietris: 0.35, bolovani: 0.12, stanca: 0, mal: 0.2 },
  { de: 1438, lat: 0.9, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // podină de scânduri
  { de: 1460, lat: 0.6, pietris: 0.15, bolovani: 0.04, stanca: 0, mal: 0.1 },
  { de: 1508, lat: 0.9, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // a doua podină
  { de: 1530, lat: 1.6, pietris: 0.3, bolovani: 0.12, stanca: 0, mal: 0.3 },
  { de: 1584, lat: 1.4, pietris: 1, bolovani: 0.8, stanca: 0, mal: 0 }, // prundișul torentului
  { de: 1676, lat: 1.3, pietris: 0.2, bolovani: 0.05, stanca: 0, mal: 0, verde: 0.55 }, // făgașe în pajiște
  { de: 1716, lat: 1.3, pietris: 0.85, bolovani: 0.3, stanca: 0, mal: 0 },
  { de: 1790, lat: 1.8, pietris: 0.6, bolovani: 0.2, stanca: 0, mal: 0, verde: 0.35 },
  { de: 1890, lat: 0.6, pietris: 0.2, bolovani: 0.04, stanca: 0, mal: 0.1 }, // printre măcriși
  { de: 1980, lat: 0.9, pietris: 0.2, bolovani: 0.04, stanca: 0, mal: 0.1 },
  { de: 2030, lat: 0.8, pietris: 0.15, bolovani: 0.03, stanca: 0, mal: 0, verde: 0.15 }, // la casa de piatră
  { de: 2092, lat: 1.4, pietris: 1, bolovani: 0.9, stanca: 0, mal: 0 }, // conul de prundiș
  { de: 2194, lat: 0.7, pietris: 0.35, bolovani: 0.2, stanca: 0, mal: 0.1 },
  { de: 2210, lat: 0.9, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // podina de la indicator
  { de: 2221, lat: 0.8, pietris: 0.35, bolovani: 0.08, stanca: 0, mal: 0.3 }, // pe malul drept al torentului
  { de: 2420, lat: 0.9, pietris: 0.55, bolovani: 0.35, stanca: 0, mal: 0.2 },
  { de: 2448, lat: 0.9, pietris: 0.9, bolovani: 0.4, stanca: 0, mal: 0.2 }, // moloz negru
  { de: 2484, lat: 0.65, pietris: 0.55, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 2546, lat: 1, pietris: 0.95, bolovani: 0.12, stanca: 0, mal: 0.3 }, // pe poala de pietriș
  { de: 2578, lat: 0.6, pietris: 0.4, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 2602, lat: 0.9, pietris: 0.9, bolovani: 0.7, stanca: 0, mal: 0.1 }, // bolovănișul
  { de: 2632, lat: 0.6, pietris: 0.5, bolovani: 0.12, stanca: 0, mal: 0.3 },
  { de: 2716, lat: 0.8, pietris: 0.7, bolovani: 0.2, stanca: 0, mal: 0 }, // la zăpadă
  { de: 2738, lat: 0.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // pe zăpadă
  { de: 2786, lat: 0.8, pietris: 0.8, bolovani: 0.3, stanca: 0, mal: 0 },
  { de: 2796, lat: 0.9, pietris: 0.65, bolovani: 0.15, stanca: 0, mal: 0.4 }, // celălalt mal
  { de: 2850, lat: 0.6, pietris: 0.35, bolovani: 0.08, stanca: 0, mal: 0.35 }, // prin anini
  { de: 2985, lat: 1.2, pietris: 0.75, bolovani: 0.12, stanca: 0, mal: 0.1 },
  { de: 3002, lat: 1.9, pietris: 0.95, bolovani: 0.12, stanca: 0.1, mal: 0 }, // brâul tăiat în perete
  { de: 3222, lat: 1.3, pietris: 0.7, bolovani: 0.12, stanca: 0, mal: 0.2 },
  { de: 3256, lat: 0.7, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0.3 }, // iar prin anini
  { de: 3400, lat: 0.6, pietris: 0.12, bolovani: 0.03, stanca: 0, mal: 0.25 }, // pământ bătut, prin măcriș
  { de: 3628, lat: 1.1, pietris: 0.8, bolovani: 0.4, stanca: 0, mal: 0.1 },
  { de: 3652, lat: 0.7, pietris: 0.2, bolovani: 0.12, stanca: 0, mal: 0.3 },
  { de: 3786, lat: 0.9, pietris: 0.5, bolovani: 0.35, stanca: 0, mal: 0.25 },
  { de: 3920, lat: 1.1, pietris: 0.85, bolovani: 0.35, stanca: 0, mal: 0.2 }, // pe conul de moloz
  { de: 3990, lat: 0.8, pietris: 0.75, bolovani: 0.2, stanca: 0, mal: 0.2 },
  { de: 4042, lat: 1.3, pietris: 1, bolovani: 1, stanca: 0, mal: 0 }, // albia cu bolovani
  { de: 4090, lat: 0.7, pietris: 0.6, bolovani: 0.12, stanca: 0, mal: 0.1 },
  { de: 4150, lat: 1.5, pietris: 0.8, bolovani: 0.2, stanca: 0, mal: 0.1, verde: 0.15 },
  { de: 4345, lat: 0.7, pietris: 0.45, bolovani: 0.05, stanca: 0, mal: 0.1 }, // prin pajiște
  { de: 4460, lat: 0.5, pietris: 0.3, bolovani: 0.03, stanca: 0, mal: 0.05 },
  { de: 4636, lat: 1.2, pietris: 1, bolovani: 0.4, stanca: 0, mal: 0 }, // puntea și prundișul
  { de: 4664, lat: 2.8, pietris: 0.85, bolovani: 0.08, stanca: 0, mal: 0, verde: 0.22 }, // drumul spre case
  { de: 4768, lat: 3.4, pietris: 0.9, bolovani: 0.05, stanca: 0, mal: 0 }, // parcarea
  { de: 4826, lat: 1.2, pietris: 0.25, bolovani: 0.04, stanca: 0, mal: 0, verde: 0.55 }, // printre case
  { de: 4858, lat: 0.5, pietris: 0.05, bolovani: 0.02, stanca: 0, mal: 0, verde: 0.75 }, // iarbă călcată
];
/** podinele de scânduri de peste locurile mlăștinoase */
const DRUMURI: Reteta["drumuri"] = [[1440, 1458, 0.9, "scandura"], [1510, 1528, 0.9, "scandura"], [2211, 2220, 0.9, "scandura"]];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Col de la Sauce" }, { s: 80, nume: "Cele două făgașe" }, { s: 430, nume: "Printre lespezi" }, { s: 556, nume: "Sub grohotiș" }, { s: 600, nume: "Printre blocuri" }, { s: 740, nume: "Pragul cu pământ" }, { s: 800, nume: "Pe lângă zăpadă" }, { s: 862, nume: "Coasta de deasupra văii" }, { s: 1060, nume: "Serpentinele prin smirdar" }, { s: 1438, nume: "Podina de scânduri" },
  { s: 1586, nume: "Prundișul torentului" }, { s: 1654, nume: "Primul vad" }, { s: 1690, nume: "Pajiștea din lunca Sausse" }, { s: 1920, nume: "Printre măcriși" }, { s: 2040, nume: "Casa de piatră de la Sausse" }, { s: 2095, nume: "Conul Ruisseau des Cavets" }, { s: 2218, nume: "Indicatorul" }, { s: 2310, nume: "Stânca aplecată" }, { s: 2440, nume: "Deasupra torentului" }, { s: 2512, nume: "Lespedea mare" },
  { s: 2604, nume: "Bolovănișul" }, { s: 2700, nume: "Limba de zăpadă" }, { s: 2765, nume: "Peste zăpadă, dincolo de torent" }, { s: 2850, nume: "Prin anini" }, { s: 3000, nume: "Brâul tăiat în stâncă" }, { s: 3110, nume: "Cotul defileului" }, { s: 3230, nume: "Ieșirea din defileu" }, { s: 3400, nume: "Pajiștea cu măcriș" }, { s: 3630, nume: "Pârâiașul cu pietre" },
  { s: 3800, nume: "Coborârea spre luncă" }, { s: 3925, nume: "Conul de moloz" }, { s: 4045, nume: "Albia cu bolovani" }, { s: 4150, nume: "Lunca de la La Gittaz" }, { s: 4632, nume: "Puntea peste torent" }, { s: 4666, nume: "Drumul spre case" }, { s: 4776, nume: "Parcarea" }, { s: 4830, nume: "La Gittaz" },
];

/** Stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, felul, cât de aplecate sunt straturile sau, la „plan”, cât de deschisă e piatra] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // blocurile căzute (39708–39795)
  [462, 3, 3.4, 2, 0.4], [486, -3.4, 2.6, 1.6, 0.4], [607, 5, 2.8, 2.2, 1.3, "bloc"], [614, 3.2, 1.4, 1, 0.5, "bloc"], [620, -4.6, 6, 3, 1.7, "strate", 0.35], [636, 4.4, 4.2, 2.2, 0.9], [652, -6, 3, 2, 0.9, "bloc"], [700, -5, 2.6, 1.8, 0.8, "bloc"], [722, 6, 2.2, 1.4, 0.5, "bloc"], [746, -4, 2.4, 1.6, 0.7, "bloc"], [742, 5, 2, 1, 0.4],
  // între Sausse și zăpadă (40526–40700)
  [2264, -8, 2.6, 1.8, 0.9, "bloc"], [2306, -3.4, 2.4, 1.8, 1, "bloc"], [2318, -5.4, 9, 4, 3.8, "strate", 0.35], [2314, 2.6, 3, 1.4, 0.5], [2392, -4, 2.6, 2, 1.4, "bloc"], [2446, -4, 3, 1.8, 0.9], [2456, 3, 3.4, 1.6, 0.8], [2494, -4, 2.4, 1.6, 0.8, "bloc"], [2528, -4.4, 15, 5, 5.6, "strate", 0.55],
  [2608, -4, 2.2, 1.6, 1.1, "bloc"], [2616, -5, 2.6, 1.8, 1.2, "bloc"], [2622, -3.6, 2, 1.6, 1, "bloc"], [2640, 3.4, 3.4, 2, 1.2], [2650, -4, 2.6, 1.6, 0.7, "bloc"], [2684, -5, 3, 2, 0.8, "bloc"], [2808, 3.4, 7, 2.6, 2.2, "strate", 0.5],
  // după defileu (41165–41345)
  [3636, 3, 2.2, 1.6, 0.6, "bloc"], [3690, 3, 5, 1.6, 0.6, "strate", 0.4], [3734, -14, 6, 4, 3], [3836, -5.4, 6, 4, 3.4, "bloc"], [3820, 2.4, 2.4, 1.2, 0.4], [3936, 4, 2.4, 1.6, 0.8, "bloc"], [4052, 3, 2.4, 1.6, 0.9, "bloc"], [4062, 5, 3, 1.8, 1, "bloc"], [4058, -4, 2, 1.6, 0.8, "bloc"], [4098, 3, 1.8, 1.4, 0.8, "bloc"], [4304, -4, 1.8, 1.2, 0.5, "bloc"],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [320, 345, -4, 4, 26, 0.15, 0.5, 0.35], [425, 555, -9, 11, 150, 0.2, 1, 0.3], [555, 590, 3, 16, 70, 0.2, 0.9, 0.35], [590, 735, -9, 9, 90, 0.2, 0.9, 0.35], [795, 860, -10, 12, 60, 0.15, 0.6, 0.4], [20, 420, -9, 9, 40, 0.15, 0.4, 0.4], [860, 1000, -8, 8, 20, 0.2, 0.7],
  [1584, 1674, -12, 12, 330, 0.15, 0.7, 0.5], [1716, 1790, 1, 13, 130, 0.12, 0.45, 0.45], [1790, 2000, 4, 14, 90, 0.12, 0.45, 0.45], [1960, 2030, -9, -2, 30, 0.15, 0.6, 0.4], [2092, 2194, -13, 14, 330, 0.15, 0.8, 0.5],
  [2260, 2420, 2, 9, 50, 0.15, 0.6], [2424, 2482, -9, 5, 130, 0.15, 0.8, 0.45], [2546, 2578, -8, 3, 90, 0.08, 0.3, 0.5], [2598, 2634, -10, 6, 140, 0.2, 1.1, 0.55], [2640, 2716, -6, 6, 30, 0.2, 0.8], [2784, 2806, 1, 8, 40, 0.15, 0.5],
  [3002, 3040, -1.7, -1.35, 60, 0.25, 0.55, 0.7], [3040, 3225, -1.7, -1.3, 110, 0.15, 0.4, 0.6], [3626, 3654, -7, 6, 50, 0.15, 0.7, 0.45], [3654, 3700, 1, 5, 20, 0.2, 0.6], [3920, 3986, -10, 8, 170, 0.15, 0.7, 0.5], [4040, 4094, -14, 14, 330, 0.2, 1.2, 0.5], [4094, 4250, 1.6, 9, 110, 0.15, 0.6, 0.45], [4250, 4345, -8, 4, 50, 0.12, 0.4, 0.4], [4345, 4460, -9, -3, 50, 0.12, 0.4, 0.4], [4626, 4664, -12, 12, 210, 0.12, 0.5, 0.5],
]);

/** tufișuri: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază]; aninii verzi sunt mai înalți decât omul, smirdarul până la genunchi */
const TUFE: Reteta["tufe"] = ([
  [906, 1010, -1.6, -9, 90, 0.4, 0.9, 0.55], [1010, 1400, 1.6, 9, 230, 0.4, 0.9, 0.7], [1010, 1400, -1.6, -9, 230, 0.4, 0.9, 0.7], [1385, 1430, -2.6, -7, 12, 1, 1.7, 1.5], [1380, 1392, 2.6, 5, 4, 0.8, 1.2, 1.2], [1810, 1840, -4, -9, 20, 0.5, 1, 0.8], [2480, 2500, 4, 8, 8, 0.5, 0.9, 0.7],
  [2796, 2850, 2, 9, 34, 0.5, 1.1, 0.9], [2846, 2990, 1.9, 5, 90, 0.9, 1.5, 1.5], [2846, 2990, 4, 14, 100, 1.2, 2, 1.4], [2850, 2985, -2, -9, 110, 0.7, 1.3, 1.05], [2990, 3000, 3, 6, 6, 0.8, 1.2, 1.3], [3236, 3372, 1.9, 5, 80, 0.9, 1.5, 1.5], [3240, 3372, 4, 13, 80, 1.2, 1.9, 1.4], [3240, 3376, -2, -9, 90, 0.7, 1.2, 0.95], [3372, 3400, -2.4, -8, 16, 0.9, 1.6, 1.3],
  [3500, 3540, 5, 12, 16, 0.9, 1.6, 1.3], [3560, 3700, 5, 14, 40, 0.6, 1.2, 0.8], [3770, 3790, 3, 7, 9, 1.1, 1.8, 1.6], [3790, 3830, 2, 7, 26, 0.8, 1.5, 1.2], [3800, 3920, -4, -11, 20, 0.7, 1.3, 1], [3840, 3920, 2.4, 9, 40, 0.6, 1.2, 0.85], [3990, 4040, -2.4, -7, 14, 0.5, 1, 0.8], [3990, 4040, 3, 11, 26, 0.6, 1.1, 0.8],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1); return [s, pe(s, Math.sign(d0) * Math.max(Math.abs(intre(d0, d1)), r + 0.5)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

const FETE: Reteta["fete"] = ([
  [425, 555, -5, 8, "pamant", 0.5], [425, 555, -8, 9, "grohotis", 0.35], [555, 592, 1, 30, "grohotis", 0.9], [692, 735, -5, 5, "grohotis", 0.4], [740, 792, -4, 4, "pamant", 0.4], [795, 858, -12, 14, "pamant", 0.9], [795, 858, -12, 12, "grohotis", 0.35],
  [1584, 1676, -16, 16, "grohotis", 1], [1716, 1792, 0.4, 18, "grohotis", 0.9], [1792, 2010, 5, 20, "grohotis", 0.6], [2060, 2092, 4, 16, "grohotis", 0.9], [2092, 2194, -18, 16, "grohotis", 1], [2436, 2482, -8, 5, "grohotis", 0.7], [2546, 2580, -12, 4, "grohotis", 0.9], [2600, 2634, -10, 5, "grohotis", 0.8], [2716, 2738, -6, 8, "grohotis", 0.4], [2738, 2788, -9, 9, "pamant", 0.5], [2770, 2796, 1, 10, "pamant", 0.8],
  [3034, 3232, -10, -1.7, "neted", 0.85], [3626, 3654, -6, 6, "grohotis", 0.5], [3920, 3986, -10, 8, "grohotis", 0.8], [4040, 4094, -18, 18, "grohotis", 1], [4094, 4150, 1, 7, "grohotis", 0.6], [4150, 4260, 1, 6, "grohotis", 0.5], [4345, 4460, -8, -4, "grohotis", 0.6], [4626, 4664, -16, 16, "grohotis", 1], [4776, 4812, 2, 8, "pamant", 0.3],
] as const).map(([a, b, d0, d1, fel, tare]) => { const m = (a + b) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

const PLANTE: Reteta["plante"] = ([
  [806, 850, "stevie", 1, 4, 10], [1080, 1100, "brusture", 2, 1.2, 4], [1130, 1290, "brusture", 1.4, 1.2, 5], [1905, 2030, "stevie", 5, -9, -1.2], [2030, 2094, "stevie", 4, -8, -1.2], [2010, 2094, "stevie", 2.4, 1.2, 6], [2250, 2300, "brusture", 1, -5, -1.2],
  [2846, 2990, "brusture", 4, 0.9, 3], [2850, 2985, "zburatoare", 1, 0.9, 3], [2850, 2985, "brusture", 1.4, -3, -0.9], [3004, 3222, "brusture", 1.6, 1.1, 1.6], [3236, 3380, "brusture", 4, 0.9, 3.4], [3380, 3626, "stevie", 4, 1, 9], [3380, 3626, "stevie", 3.4, -9, -1], [3380, 3626, "brusture", 2, -8, 8],
  [3654, 3720, "brusture", 1.6, -7, 7], [3700, 3786, "brusture", 6, 0.8, 7], [3710, 3786, "stevie", 5, -8, -0.8], [3786, 3920, "brusture", 1.4, 1, 6], [4094, 4140, "stevie", 1, -7, -1],
] as const).map(([a, b, fel, cat, d0, d1]) => { const m = (a + b) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [a, b, fel, cat, Math.min(u, v), Math.max(u, v)]; });

/** peretele în care e tăiat brâul: [metrul, cât de departe e piciorul, cât urcă peste potecă, cât iese buza] */
const ZIDURI: Reteta["ziduri"] = [{ fel: "calcar", puncte: [[2995, 3.4, 0.6], [3001, 2.2, 4.5, 0.4], [3009, 2.2, 8, 0.9], [3028, 2.8, 10, 0.4], [3038, 3.3, 11, 0.3], [3048, 2.5, 12, 0.8], [3062, 2.3, 13, 0.6], [3080, 2.3, 12, 0.5], [3096, 2.1, 13, 0.6], [3106, 2, 12, 0.4], [3118, 2.1, 13, 0.8], [3135, 1.4, 14, 1.1], [3152, 1.4, 14, 1.2], [3170, 1.4, 13, 0.9], [3186, 1.5, 11, 0.7], [3202, 1.7, 9, 0.4], [3213, 2.1, 5.5, 0.2], [3223, 3.4, 0.6]] }];
/** sub brâu, defileul: 25–35 m până la torent; relieful îl știe, aici se taie doar buza, ca în film */
const HAURI: Reteta["hauri"] = [[3012, 3240, 0.55, 26, 2.6, 0.9, "brau"]];
/** brâul din peretele defileului, cu hăul la dreapta */
const PERICULOASE: Reteta["periculoase"] = [[3012, 3236]];

const lat2 = (s: number, a: number, b: number): [number, number] => { const [u, v] = [pe(s, a), pe(s, b)]; return [Math.min(u, v), Math.max(u, v)]; };

const sectiunea: Reteta = {
  id: "tds-14", nume: "TDS 14: Col de la Sauce – La Gittaz", descriere: "Traseul cursei TDS, secțiunea 14",
  sensuri: [
    { nume: "Spre La Gittaz", verb: "Spre La Gittaz", bucata: "De la Col de la Sauce la La Gittaz", capat: "Ai ajuns la La Gittaz", rest: "Aici se termină secțiunea 14." },
    { nume: "Spre Col de la Sauce", verb: "Spre Col de la Sauce", bucata: "De la La Gittaz la Col de la Sauce", capat: "Ai ajuns la Col de la Sauce", rest: "Aici începe secțiunea 14." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 4910, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, foioase: 750, inierbat: 0.6, rauRupt: [1.7, 2.4, 0.7, 0.7, 0.5],
  vreme: { toamna: 0, nori: 0, senin: 1, limbi: [430, 0.3] }, zapadaCurata: true,
  // peste potecă la metrul 470, sub grohotiș, lângă balta de la 835, apoi limba de avalanșă de pe torent, pe care se trece dincolo
  peticeZapada: [[753, 441, 7, 3, 109], [722, 355, 9, 3.5, 80], [706, 108, 8, 3, 80], [371, -634, 9, 4, 171], [333, -626, 15, 5, 174], [282, -616, 24, 10, 156], [262, -611, 15, 8, 150]],
  lumina: { piatra: 0.95, straturi: 0.6, pietris: 1.05, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, pamantTon: [0.7, 0.69, 0.63],
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, sus: SUS,
  punti: [[4633, 4647, 1.1, 0, "scandura"]], balti: [[822, pe(822, 11), 9, 5]],
  curti: [[4770, 4782, ...lat2(4776, -13, 0), "pietris"], [4782, 4806, ...lat2(4790, -13, 0), "pietris"], [4810, 4822, ...lat2(4816, 0.4, 5), "pietris"]],
  // ruina de la Sausse și gardul de sub case
  imprejmuiri: [[2008, 2030, pe(2020, -7), 0.6, "zid"], [2012, 2026, pe(2020, -13), 0.5, "zid"], [4850, 4906, pe(4870, -16), 1.1, "lemn"]], ziduriInLung: true,
  caseAltfel: [[0, { fel: -1 }], [1, { etaje: 1, pereti: "alb", acoperis: "ardezie" }], [2, { etaje: 1, pereti: "gri", acoperis: "tabla" }], [3, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [4, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [5, { fel: -1 }], [6, { fel: -1 }]],
  casePuse: [[4811, pe(4811, 12.5), 13, 8, 2, "hambar"], [4864, pe(4864, 9), 5.4, 5, 1, "piatra"]], // casa de lemn înnegrit, pe soclu de piatră, și turnulețul dintre case
  lanturi: [], periculoase: PERICULOASE, hauri: HAURI, ziduri: ZIDURI, stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, tufeVerzi: true, marcaje: [],
  stalpi: [[2223, pe(2223, -3.4), [["La Gittaz", "", 0], ["Col de la Sauce", "", 3.14]]]],
  pereti: [], arbori: [], codru: [], scari: [], cioturi: [], radacini: [], busteni: [], fiare: [], fete: FETE, plante: PLANTE,
  iarba: [[-40, 425, 0.35, 0.35, 0.05], [425, 600, 0.3, 0.2, 0], [600, 740, 0.35, 0.3, 0], [740, 860, 0.3, 0.15, 0], [860, 1010, 0.45, 0.35, 0.05], [1010, 1400, 0.6, 0.4, 0.1], [1400, 1584, 0.7, 0.3, 0.1], [1584, 1690, 0.35, 0.3, 0], [1690, 1900, 0.4, 0.45, 0.1], [1900, 2100, 0.6, 0.3, 0.15], [2100, 2200, 0.2, 0.1, 0], [2200, 2420, 0.7, 0.6, 0.35], [2420, 2720, 0.6, 0.5, 0.25], [2720, 2736, 0.2, 0.1, 0], [2736, 2790, 0.02, 0, 0], [2790, 2800, 0.2, 0.1, 0], [2800, 3000, 0.75, 0.5, 0.35], [3000, 3230, 0.35, 0.15, 0], [3230, 3400, 0.75, 0.4, 0.3], [3400, 3780, 0.75, 0.4, 0.2], [3780, 4040, 0.6, 0.4, 0.2], [4040, 4094, 0.2, 0.1, 0], [4094, 4345, 0.6, 0.6, 0.35], [4345, 4630, 0.65, 0.6, 0.3], [4630, 4666, 0.2, 0.1, 0], [4666, 4770, 0.45, 0.45, 0.1], [4770, 4960, 0.35, 0.4, 0.05]],
};
export default sectiunea;
