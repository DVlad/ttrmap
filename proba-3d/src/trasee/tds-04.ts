// TDS, secțiunea 4: Arpettes – Lacul Verney. Metrii sunt de la Arpettes (s = 0). Secunda din film ↔ metrul vine din poduri, răscruci, cotituri și case, apoi din altitudinile scrise pe imagine.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[16250, -38], [16266, -6], [16272, 4], [16277, 14], [16286, 24], [16301, 40], [16316, 52], [16331, 64], [16341, 72], [16360, 99], [16420, 186], [16480, 273], [16540, 360], [16590, 432], [16668, 548], [16720, 627], [16752, 675], [16785, 730], [16840, 825], [16853, 847], [16900, 971], [16960, 1129], [17020, 1288], [17080, 1446], [17144, 1615], [17198, 1728], [17240, 1809], [17260, 1848], [17320, 1963], [17380, 2079], [17440, 2194], [17500, 2310], [17560, 2395], [17610, 2465], [17680, 2564], [17740, 2648], [17754, 2668], [17800, 2719], [17850, 2775], [17900, 2900], [17932, 2975], [17980, 3102], [18040, 3261], [18100, 3420], [18168, 3600], [18176, 3618]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 46, -1], [46, 432, 1], [432, 548, -1], [548, 1615, 1], [1615, 3638, -1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)![2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);

/** sorți care ies mereu la fel */
let samanta = 104; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.6]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 1 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 0.5, pietris: 0.1, bolovani: 0.1, stanca: 0, mal: 0, verde: 0.5 }, // firul prin ștevie, printre ruine
  { de: 0, lat: 1.2, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0, verde: 0.3 },
  { de: 16, lat: 0.6, pietris: 0.15, bolovani: 0.4, stanca: 0, mal: 0.6 }, // urcă drept prin pădure
  { de: 58, lat: 0.8, pietris: 0.4, bolovani: 0.7, stanca: 0, mal: 0.6 }, // printre pietrele de la marginea drumului
  { de: 74, lat: 2.6, pietris: 0.55, bolovani: 0.1, stanca: 0, mal: 0.4, verde: 0.36 }, // drumul cu două făgașe
  { de: 215, lat: 2.6, pietris: 0.7, bolovani: 0.1, stanca: 0, mal: 0.4, verde: 0.35 },
  { de: 285, lat: 2.8, pietris: 0.4, bolovani: 0.1, stanca: 0, mal: 0.5, verde: 0.12 },
  { de: 440, lat: 2.6, pietris: 0.5, bolovani: 0.12, stanca: 0, mal: 0.4, verde: 0.45 },
  { de: 548, lat: 2.6, pietris: 0.75, bolovani: 0.1, stanca: 0, mal: 0.15, verde: 0.42 }, // prin pajiște
  { de: 675, lat: 3, pietris: 0.85, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.25 },
  { de: 732, lat: 0.5, pietris: 0.1, bolovani: 0.2, stanca: 0, mal: 0.1, verde: 0.65 }, // firul prin iarbă, pe sub zid
  { de: 792, lat: 0.5, pietris: 0.2, bolovani: 0.3, stanca: 0, mal: 0.2, verde: 0.3 },
  { de: 845, lat: 3.2, pietris: 0.85, bolovani: 0.12, stanca: 0, mal: 0.4, verde: 0.18 }, // drumul de pietriș prin pădure
  { de: 1248, lat: 3.2, pietris: 0.6, bolovani: 0.12, stanca: 0, mal: 0.4, verde: 0.05 },
  { de: 1368, lat: 3.4, pietris: 0.85, bolovani: 0.1, stanca: 0, mal: 0.4, verde: 0.12 },
  { de: 1617, lat: 1.7, pietris: 0.55, bolovani: 0.35, stanca: 0, mal: 0.5 }, // rampa care coboară spre râu
  { de: 1650, lat: 1.2, pietris: 0.15, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.7 },
  { de: 1680, lat: 0.6, pietris: 0.15, bolovani: 0.3, stanca: 0, mal: 0.2, verde: 0.2 },
  { de: 1710, lat: 1.1, pietris: 0.2, bolovani: 0.9, stanca: 0.2, mal: 0.1 }, // lespezi așezate, spre pod
  { de: 1734, lat: 1, pietris: 0.15, bolovani: 0.9, stanca: 0.1, mal: 0.1, verde: 0.4 }, // poteca veche, pietruită, pe lângă zid
  { de: 1800, lat: 0.6, pietris: 0.3, bolovani: 0.9, stanca: 0, mal: 0.3 }, // prin grohotiș
  { de: 1833, lat: 0.55, pietris: 0.45, bolovani: 0.35, stanca: 0, mal: 0.4 },
  { de: 1890, lat: 0.55, pietris: 0.4, bolovani: 0.8, stanca: 0, mal: 0.4 },
  { de: 1958, lat: 0.6, pietris: 0.55, bolovani: 0.25, stanca: 0, mal: 0.5 },
  { de: 2128, lat: 0.5, pietris: 0.6, bolovani: 0.12, stanca: 0, mal: 0.4 },
  { de: 2290, lat: 0.9, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.7 }, // pe sub malul de șist
  { de: 2368, lat: 0.7, pietris: 0.7, bolovani: 0.35, stanca: 0, mal: 0.6 },
  { de: 2483, lat: 1.3, pietris: 0.85, bolovani: 0.4, stanca: 0.15, mal: 0.5 }, // rupturile cu lespezi
  { de: 2514, lat: 0.8, pietris: 0.65, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 2568, lat: 0.5, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0.3, verde: 0.2 },
  { de: 2614, lat: 1.4, pietris: 0.2, bolovani: 0.6, stanca: 0.35, mal: 0.3 }, // lespezile cu apă
  { de: 2656, lat: 1.4, pietris: 0.7, bolovani: 0.7, stanca: 0.2, mal: 0 },
  { de: 2674, lat: 0.7, pietris: 0.25, bolovani: 0.2, stanca: 0, mal: 0.2, verde: 0.35 },
  { de: 2700, lat: 1.5, pietris: 0.35, bolovani: 1, stanca: 0.15, mal: 0.1, verde: 0.35 }, // pietruirea veche
  { de: 2758, lat: 1.3, pietris: 0.7, bolovani: 0.35, stanca: 0, mal: 0.2 },
  { de: 2776, lat: 3.2, pietris: 0.9, bolovani: 0.08, stanca: 0, mal: 0.3, verde: 0.12 }, // drumul de pietriș, până la capăt
  { de: 2993, lat: 3.2, pietris: 0.9, bolovani: 0.08, stanca: 0, mal: 0.3, verde: 0.22 },
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Arpettes" }, { s: 4, nume: "Puntea de lemn peste râu" }, { s: 18, nume: "Urcușul prin pădure" }, { s: 74, nume: "Drumul de deasupra râului" }, { s: 146, nume: "Zidul de piatră" }, { s: 215, nume: "Printre larici" }, { s: 432, nume: "Cotul din pădure" }, { s: 545, nume: "Ieșirea în pajiște" }, { s: 663, nume: "Lângă baltă" },
  { s: 735, nume: "Pe sub zidul drumului" }, { s: 848, nume: "Drumul prin pădure" }, { s: 1053, nume: "Pe sub stânci" }, { s: 1233, nume: "Pereții cu strate" }, { s: 1378, nume: "Drumul coboară spre vale" }, { s: 1617, nume: "Poteca spre podul de piatră" }, { s: 1720, nume: "Podul de piatră" }, { s: 1738, nume: "Poteca pietruită" }, { s: 1793, nume: "Stânca roșie" },
  { s: 1808, nume: "Prin grohotiș" }, { s: 1848, nume: "Pe coasta de peste râu" }, { s: 2128, nume: "Firul prin pajiște" }, { s: 2293, nume: "Pe sub malul de șist" }, { s: 2458, nume: "Stâna părăsită" }, { s: 2488, nume: "Rupturile cu lespezi" }, { s: 2618, nume: "Izvorul de pe lespezi" }, { s: 2700, nume: "Pietruirea veche" }, { s: 2776, nume: "Drumul spre Verney" }, { s: 2888, nume: "Casele de piatră" }, { s: 2958, nume: "Malul tăiat" }, { s: 2998, nume: "Drumul prin pășune" }, { s: 3584, nume: "Lacul Verney" },
];

/** Stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, „bloc” = o piatră dintr-o bucată, „plan” = față plecată pe spate, cât de aplecate sunt straturile sau, la „plan”, cât de deschisă e piatra] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
/** colți mai mici, risipiți: [de la, până la, laterala de la, până la, câți, cât de lungi, până la cât, cât ies față de lungime] */
const risipiti = (l: [number, number, number, number, number, number, number, number][], fel?: "bloc") => l.flatMap(([a, b, d0, d1, n, m0, m1, h]) => Array.from({ length: n }, (_, i): Colt => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.5, lat = w * (fel ? intre(0.6, 0.85) : intre(0.3, 0.45)), d = intre(d0, d1); return [Math.round(s), Math.sign(d) * Math.max(Math.abs(d), 1.4 + lat * 0.7), +w.toFixed(1), +lat.toFixed(1), +(w * h * intre(0.7, 1.3)).toFixed(1), fel]; }));
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // la ieșirea în drum și lângă el (16326–16365)
  [62, 3, 2.6, 1.8, 1.2, "bloc"], [66, 3.4, 2, 1.6, 1, "bloc"], [70, -2.6, 2.2, 1.6, 0.9, "bloc"], [84, -4, 5, 2.4, 1.2], [96, -4.4, 6, 2.6, 1.4], [104, -4.6, 3, 2, 1.1, "bloc"],
  // malul de stâncă de după zid (16425)
  [190, 3.4, 7, 2.6, 2.4], [198, 3.6, 5, 2.4, 1.8],
  // pajiștea de lângă baltă (16736–16836)
  [667, -10, 3.2, 2.4, 1.3, "bloc"], [659, -13, 2.4, 1.8, 1, "bloc"], [703, -9, 1.6, 1.2, 0.6, "bloc"], [728, 13, 3, 2.4, 2, "bloc"], [738, -5, 2.6, 1.8, 0.7, "bloc"], [748, -3.6, 1.8, 1.3, 0.6, "bloc"], [754, 4, 2.4, 1.6, 0.6, "bloc"], [761, -4, 2.6, 1.8, 0.8, "bloc"], [798, -3.4, 2.8, 2, 1.9, "bloc"], [810, 4.6, 2.2, 1.8, 1.4, "bloc"], [816, 3.4, 1.4, 1, 0.7, "bloc"], [811, -2.6, 2.4, 1.6, 0.5, "bloc"],
  // stâncile cu strate de lângă drumul din pădure (16956–17040, 17100)
  [1066, 2.9, 15, 3, 2.4, "plan", 0.8], [1084, 3, 17, 3.2, 3, "plan", 0.75], [1104, 3, 15, 3, 2.6, "plan", 0.8], [1246, 2.9, 15, 3, 2.6, "plan", 0.8], [1266, 3, 18, 3.4, 3.2, "plan", 0.75], [1290, 3, 20, 3.4, 3, "plan", 0.85], [1316, 3, 18, 3.4, 3.2, "plan", 0.75], [1338, 2.9, 14, 3, 2.6, "plan", 0.8], [1492, 3, 12, 2.6, 2, "plan", 0.8],
  // stâncile de lângă pod și de dincolo de el (17172–17212)
  [1672, 3.2, 3.4, 2, 2, "bloc"], [1665, 3.6, 2.6, 1.6, 0.8, "bloc"], [1704, -3.4, 2.8, 1.8, 1.2, "bloc"], [1712, 3.2, 2.6, 2, 0.9, "bloc"], [1718, 4, 2, 1.6, 0.8, "bloc"], [1742, -5, 4.6, 3, 2.9, "bloc"], [1739, 6, 5, 3, 0.9], [1752, -9, 3, 2, 1.4, "bloc"], [1756, -5, 3.4, 2.4, 1, "bloc"], [1766, 3, 2.6, 1, 0.8, "bloc"], [1776, -8, 3.6, 2.6, 0.9, "bloc"],
  // stânca roșie și grohotișul (17224–17244)
  [1796, -9.4, 6.4, 5, 5.6, "bloc"], [1792, -7.4, 4, 3.2, 3.4, "bloc"], [1800, -8, 4.6, 3.4, 4, "bloc"], [1789, -10, 3.4, 2.6, 2, "bloc"], [1791, -5, 2, 1.5, 1, "bloc"], [1804, -5, 2.2, 1.6, 0.8, "bloc"], [1813, -5.5, 4.4, 3, 1.9, "bloc"], [1817, -3.6, 3.4, 1.8, 0.9, "bloc"], [1830, -3, 2.4, 1.8, 0.9, "bloc"], [1832, 3.4, 2, 1.6, 0.7, "bloc"],
  ...risipiti([[1802, 1824, -2, -18, 26, 0.7, 1.9, 0.6], [1802, 1820, 1.8, 8, 14, 0.6, 1.5, 0.6]], "bloc"),
  // coasta cu lespezi răzlețe (17256–17420)
  [1840, 9, 4, 2.6, 1.4, "bloc"], [1854, -10, 3, 2, 1.2, "bloc"], [1869, 6, 3.2, 2, 1.6, "bloc"], [1877, -8, 3, 1.8, 0.8], [1894, -7, 3.4, 1.8, 0.8], [1904, -3, 2, 1.5, 1.1, "bloc"], [1910, 4, 3, 1.8, 0.6], [1936, 3, 3, 1.4, 0.5], [1948, -5, 2, 1.6, 0.8, "bloc"], [1980, 3, 3, 1.6, 0.7], [2002, -9, 8, 3, 1.8], [2022, -10, 5, 2.4, 1.2], [2040, -14, 7, 2.6, 1.6], [2078, -6, 2.2, 1.6, 0.8, "bloc"], [2118, -4.4, 3.2, 2.2, 1.3, "bloc"], [2134, -4.6, 2, 1.5, 0.9, "bloc"], [2152, 6, 3, 2, 1.1, "bloc"], [2158, -4.6, 4, 2.4, 1.4], [2176, -14, 5, 2.4, 1],
  // malul de șist și rupturile (17500–17640)
  [2304, -4, 9, 2.6, 1.8], [2316, -5, 10, 3, 2.4], [2330, -5.4, 8, 3, 1.8], [2354, -7, 6, 2.4, 1.2], [2380, -4.4, 7, 2.4, 1.6], [2420, -9, 9, 3, 1.6], [2444, -8, 8, 3, 1.6], [2467, -6, 5, 2, 0.8], [2500, -7, 6, 2.4, 1], [2506, 2.4, 5, 1.8, 0.5], [2536, -8, 3, 2.2, 1.2, "bloc"], [2550, -9, 6, 2, 0.6],
  // lespezile cu apă, pietruirea veche și lespedea mare (17710–17834)
  [2604, -5, 4, 2, 0.5], [2636, -3, 7, 2.6, 0.6], [2646, 2.8, 5, 1.8, 0.5], [2696, -5, 3.4, 2.6, 0.6, "bloc"], [2708, -4, 2.8, 2, 0.4, "bloc"], [2748, -5.4, 12, 6, 1.5, "plan", 1.35],
  // malul tăiat de lângă drum (17916–17936)
  [2946, -4.4, 8, 2.4, 1.4], [2956, -4.6, 10, 2.8, 2.6], [2967, -4.8, 11, 3, 3], [2978, -4.8, 8, 2.6, 2.2], [3034, -7, 7, 2.4, 0.9], [3286, -13, 3, 2.2, 1.4, "bloc"], [3264, -12, 2, 1.6, 0.8, "bloc"],
  ...risipiti([[1836, 2128, -5, -26, 30, 0.8, 2.2, 0.45], [1836, 1968, 3, 14, 12, 0.8, 1.8, 0.45], [1734, 1798, -4, -20, 10, 0.8, 2, 0.5]], "bloc"),
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [18, 72, -4, 4, 22, 0.2, 0.7], [130, 150, 2.2, 5, 26, 0.2, 0.7], [186, 206, 2, 4, 14, 0.2, 0.6], [560, 719, -12, 9, 18, 0.25, 0.8], [732, 845, -8, 10, 46, 0.2, 0.7], [1617, 1648, -5, -1.6, 34, 0.2, 0.7], [1708, 1768, -6, 6, 40, 0.25, 0.8],
  [1768, 1800, -8, 6, 30, 0.25, 0.8], [1801, 1826, -16, 8, 130, 0.25, 0.9], [1828, 1968, -10, 8, 60, 0.25, 0.8], [1968, 2288, -9, 6, 36, 0.2, 0.7], [2290, 2368, -7, 3, 50, 0.2, 0.6], [2368, 2518, -8, 2, 46, 0.2, 0.6], [2608, 2676, -4, 4, 40, 0.2, 0.6], [2680, 2774, -8, 6, 80, 0.2, 0.7], [2774, 2798, -8, -2.4, 40, 0.15, 0.5], [2942, 2986, -4, -2.2, 30, 0.2, 0.6],
]);

/** ienupăr, afin și arini pitici: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([[548, 581, 2.4, 9, 24, 0.5, 1.2, 0.6], [787, 842, 3, 12, 18, 0.4, 1, 0.9], [864, 1053, 3, 9, 90, 0.8, 1.7, 1.15], [1168, 1233, 2.8, 8, 40, 0.9, 1.8, 1.2], [1158, 1248, -2.8, -8, 44, 0.7, 1.5, 1.1], [1353, 1488, 3, 9, 34, 0.7, 1.4, 1], [1428, 1603, -3, -7, 40, 0.5, 1.2, 1], [1553, 1603, 2.8, 8, 26, 0.7, 1.5, 1.1], [1624, 1668, -4, -10, 26, 0.7, 1.6, 1.2], [1638, 1652, 2, 4, 6, 0.6, 1, 1.2], [1822, 1830, -3, -5, 5, 0.9, 1.5, 1.3], [1824, 1868, 2, 8, 14, 0.5, 1.1, 0.7], [1846, 1850, -2, -3, 3, 0.8, 1.2, 0.6], [2282, 2304, -3, -14, 30, 0.6, 1.2, 0.8], [2448, 2488, -2, -7, 24, 0.4, 0.9, 0.7], [2618, 2674, -3, -12, 30, 0.5, 1.2, 0.8], [2708, 2738, 2, 7, 14, 0.5, 1, 0.5], [2963, 2980, -5, -10, 14, 0.5, 1.1, 0.7]] as const)
  .flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1); return [s, pe(s, intre(d0, d1)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

const FETE: Reteta["fete"] = ([
  // sub larici crește iarbă, nu sunt ace pe jos
  [16, 128, -14, -0.9, "iarba", 0.9], [16, 128, 0.9, 14, "iarba", 0.8], [128, 432, -9, -1.4, "iarba", 0.9], [206, 432, 1.5, 12, "iarba", 0.7], [440, 560, -12, 12, "iarba", 0.8], [848, 1617, 1.7, 9, "iarba", 0.8], [848, 1617, -9, -1.7, "iarba", 0.9],
  [58, 74, -2, 3, "pamant", 0.5], [128, 152, 2, 8, "grohotis", 0.8], [186, 206, 1.8, 6, "grohotis", 0.5], [206, 250, 1.6, 6, "pamant", 0.45], [250, 262, 1.8, 6, "grohotis", 0.5], [500, 540, -4, -1.6, "pamant", 0.4], [624, 644, 1.6, 4.4, "pamant", 0.8], [655, 665, 1.6, 4, "pamant", 0.6],
  [1617, 1650, -5, -1, "grohotis", 0.8], [1617, 1640, 0.8, 3, "grohotis", 0.5], [1801, 1825, -40, -0.6, "grohotis", 1], [1801, 1822, 0.6, 8, "grohotis", 0.9], [2292, 2348, -12, -0.6, "grohotis", 0.65], [2368, 2398, -8, -0.8, "pamant", 0.6], [2404, 2452, -10, -2, "grohotis", 0.6], [2482, 2514, -8, 2.4, "grohotis", 0.8], [2614, 2652, -1.3, 1.9, "grohotis", 0.7], [2614, 2652, -12, -1.7, "iarba", 0.9], [2656, 2674, -3, 3, "grohotis", 0.8],
  [2680, 2768, -7, 3, "grohotis", 0.35], [2732, 2768, -9, -2, "pamant", 0.4], [2742, 2758, 3, 8, "pamant", 0.7], [2772, 2800, -9, -1.6, "grohotis", 0.9], [2942, 2984, -7, -1.6, "grohotis", 0.8], [3026, 3044, -9, -2, "pamant", 0.6], [3272, 3290, -5, -1.8, "pamant", 0.5],
] as const).map(([a, b, d0, d1, fel, tare]) => { const m = (a + b) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

/** molizii și laricii singuratici: [metrul, la stânga (+) sau la dreapta (−), înălțimea] */
const ARBORI: Reteta["arbori"] = ([[777, -9, 15], [780, -12, 13], [785, -8, 14], [797, -15, 14], [826, -6, 14], [832, -9, 15], [868, 5, 8], [874, -5, 9], [1630, 6, 5], [1694, 16, 7], [1708, 9, 4], [1768, -34, 9], [1772, -37, 8]] as const).map(([s, d, h]) => [s, pe(s, d), h]);

type Zid = NonNullable<Reteta["imprejmuiri"]>[number];
/** Zidurile unei ruine, rupte la înălțimi diferite: [de la, până la, de la laterala, până la laterala, cât de înalte] */
const ruina = (s0: number, s1: number, d0: number, d1: number, h: number): Zid[] => {
  const v = (s: number, d: number) => +(h * (0.7 + 0.3 * Math.sin(s * 1.7 + d * 2.3))).toFixed(2), l: Zid[] = [], cap = Math.round((d1 - d0) / 0.44);
  for (const d of [d0, d1]) for (let s = s0; s < s1; s += 3) l.push([s, Math.min(s1, s + 3), pe(s, d), v(s, d), "zid"]);
  for (const s of [s0, s1]) for (let i = 1; i < cap; i++) { const d = d0 + ((d1 - d0) * i) / cap; if (s === s0 && Math.abs(i - cap / 2) < 1.2) continue; l.push([s - 0.24, s + 0.24, pe(s, d), v(s + i * 0.3, d0), "zid"]); }
  return l;
};

const sectiunea: Reteta = {
  id: "tds-04", nume: "TDS 4: Arpettes – Lacul Verney", descriere: "Traseul cursei TDS, secțiunea 4",
  sensuri: [
    { nume: "Spre Lacul Verney", verb: "Spre Lacul Verney", bucata: "De la Arpettes la Lacul Verney", capat: "Ai ajuns la Lacul Verney", rest: "Aici se termină secțiunea 4." },
    { nume: "Spre Arpettes", verb: "Spre Arpettes", bucata: "De la Lacul Verney la Arpettes", capat: "Ai ajuns la Arpettes", rest: "Aici începe secțiunea 4." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 3584, privire: [0, 0, 0], motor: 3, faraArbori: [[876.3,-365.2,0.4]], semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, larice: 0.6, sist: true, lespezi: 0.45, inierbat: 0.5, rauRupt: [3.4, 0.45, 0.6], ziduriInLung: true,
  vreme: { toamna: 0, nori: 0, senin: 1, limbi: [480, 0.28] },
  lumina: { piatra: 1.25, straturi: 0.6, pietris: 0.62, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, pamantTon: [0.7, 0.66, 0.6],
  ancore: ANCORE, bucati: BUCATI, drumuri: [], locuri: LOCURI, sus: SUS,
  // puntea de lemn, podul vechi de piatră și podul cu balustradă verde de la capăt
  punti: [[-7, 13, 1.7, 0, "lemn"], [1720, 1732, 2, 0, "piatra"], [3593, 3607, 3.4, 0, "metal"]],
  // balta de lângă răscruce
  lacuri: [[1132, -404, 30, 24, -46.6]],
  // răscrucile de lângă baltă și de sub zid, capătul drumului care vine de sus
  curti: ([[670, 726, 1, 3.4, "pietris"], [819, 858, 1.5, 7, "pietris"], [2771, 2785, -9, -1.2, "pietris"]] as const).map(([a, b, d0, d1, fel]) => { const [u, v] = [pe((a + b) / 2, d0), pe((a + b) / 2, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel]; }),
  imprejmuiri: [
    ...ruina(-26, -11, -9, -2.6, 2.1), ...ruina(-24, -17, 3, 7, 1.7), // ruinele dinaintea punții
    [153, 179, pe(160, 2.1), 2.5, "zid"], [146, 153, pe(150, 2.1), 1.5, "zid"], // zidul nou de lângă drum
    [757, 806, pe(780, 10.5), 2.3, "zid"], [806, 822, pe(810, 9), 1.5, "zid"], [757, 806, pe(780, 12), 1, "lemn"], // zidul drumului de sus, cu gardul de pe el
    [1180, 1206, pe(1188, -2.7), 1, "lemn"], [1244, 1258, pe(1248, -2.8), 1, "lemn"],
    [1520, 1554, pe(1538, 2.8), 1.2, "zid"], // zidul acoperit de verdeață
    [1708, 1720, pe(1713, -1.4), 1, "lemn"],
    [1746, 1768, pe(1758, 1.8), 0.8, "zid"], [1771, 1802, pe(1783, 1.7), 0.6, "zid"], // zidul prăbușit de pe marginea potecii
    ...ruina(2451, 2461, 7, 14, 1.7), // stâna părăsită
    [2690, 2704, pe(2698, 2.6), 0.9, "zid"], [2706, 2720, pe(2708, 2.4), 0.6, "zid"], [2762, 2771, pe(2768, 1.8), 0.7, "zid"],
    ...ruina(2914, 2928, -33, -27, 1.4),
  ],
  caseAltfel: [[0, { fel: -1 }], [1, { fel: -1 }], [2, { fel: -1 }], [3, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [4, { fel: -1 }], [5, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [6, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }]],
  // căsuța întunecată de sub izvor
  casePuse: [[2700, pe(2700, 42), 8, 6, 1, "hambar"]],
  lanturi: [], hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, tufeVerzi: true, marcaje: [],
  // drum forestier, pajiște și o potecă pe o coastă de iarbă: în film nu e niciun hău lângă picior
  periculoase: [],
  stalpi: [[1613, pe(1613, -3.2), [["Lacul Verney", "", -0.5], ["Arpettes", "", 3.14]]]], harti: [[874, pe(874, -3.4), 858]],
  momai: [[2736, pe(2736, 2.4), 0.6, 0.7]],
  // stâncile de lângă drumul din pădure, de la stânga
  pereti: [[1052, 1174, 4.4, 4], [1232, 1356, 4.2, 5], [1480, 1508, 4.6, 3]],
  fiare: [], arbori: ARBORI, codru: [[90, 425, 3], [440, 535, 3], [870, 1060, 4], [1170, 1230, 2], [1360, 1570, 2]], scari: [], cioturi: [[29, pe(29, -2.6), 0.22, 0.6], [92, pe(92, 4), 0.25, 0.4]],
  radacini: [[18, 60, 14]],
  plante: ([[-40, 0, "stevie", 3, -9, 9], [-40, 0, "brusture", 4, -9, 9], [40, 58, "brusture", 3, -4, 4], [560, 642, "stevie", 0.3, -10, 8], [848, 898, "brusture", 6, 2.2, 9], [908, 1358, "brusture", 4.5, 2, 4.6], [1358, 1488, "brusture", 1.5, 2, 5], [1656, 1718, "stevie", 2, -7, 7], [1672, 1710, "zburatoare", 2.2, -6, 6], [1822, 1832, "stevie", 2, -6, -1], [2186, 2206, "stevie", 3, 1.5, 9], [2208, 2228, "stevie", 1, -8, -1], [2508, 2524, "brusture", 4, 0.8, 5], [2652, 2680, "stevie", 1.6, -8, 6], [2813, 2918, "stevie", 1.2, -9, -2], [2948, 2958, "stevie", 1.6, 2, 6], [3292, 3368, "stevie", 1.6, 2, 10]] as const).map(([a, b, fel, n, d0, d1]) => { const m = (a + b) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [a, b, fel, n, Math.min(u, v), Math.max(u, v)]; }),
  // peretele de bușteni din cotul drumului, grinzile ruinelor, buștenii de peste drum
  busteni: [[129, 0, 66, 4.6, 0.1], [678, -0.4, 60, 3.4, 0.12], [437, pe(437, -2.9), 0, 6, 0.13], [437, pe(437, -3.1), 0, 6, 0.13], [437, pe(437, -3.3), 0, 6, 0.13], [437, pe(437, -3.5), 0, 6, 0.13], [52, 2.2, 40, 4, 0.12], [22, 2, 20, 3, 0.09], [1580, pe(1580, -4.4), 6, 6, 0.12], [1605, pe(1605, 4), 12, 5, 0.1], [2454, pe(2454, 9), 30, 5, 0.1], [2458, pe(2458, 11), 80, 5, 0.09]],
  fete: FETE,
  iarba: [[-40, 0, 1, 0.3, 0.6], [0, 74, 0.7, 0.3, 0.5], [74, 215, 0.6, 0.3, 0.3], [215, 440, 0.55, 0.3, 0.2], [440, 548, 0.7, 0.3, 0.3], [548, 601, 0.75, 0.4, 0.2], [601, 848, 0.42, 0.4, 0.1], [848, 1368, 0.7, 0.3, 0.6], [1368, 1617, 0.55, 0.4, 0.3], [1617, 1733, 0.8, 0.6, 0.5], [1733, 1828, 0.6, 0.5, 0.2], [1828, 2288, 0.6, 0.7, 0.35], [2288, 2488, 0.55, 0.6, 0.35], [2488, 2608, 0.65, 0.8, 0.4], [2608, 2680, 0.95, 0.5, 0.4], [2680, 2776, 0.35, 0.5, 0.05], [2776, 2998, 0.6, 0.6, 0.4], [2998, 3638, 0.5, 0.6, 0.25]],
};
export default sectiunea;
