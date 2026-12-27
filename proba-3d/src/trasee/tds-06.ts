// TDS, secțiunea 6: Petit-Saint-Bernard – Cantine Sainte-Barbe. Metrii sunt de la casele din șa (s = 0). Secunda din film ↔ metrul vine din altitudinea scrisă pe imagine și din repere: case, iaz, vad, parcare, pod, stâlpi.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import { mutat } from "../mutat";
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[20590, -40], [20610, 0], [20616, 26], [20622, 38], [20628, 50], [20634, 62], [20640, 76], [20652, 104], [20660, 122], [20664, 136], [20680, 172], [20691, 200], [20697, 222], [20703, 245], [20720, 282], [20774, 452], [20848, 658], [20903, 792], [20970, 968], [20996, 1036], [21006, 1062], [21012, 1084], [21018, 1104], [21040, 1152], [21058, 1190], [21070, 1218], [21082, 1249], [21106, 1300], [21158, 1424], [21162, 1434], [21170, 1455], [21188, 1494], [21223, 1560], [21238, 1590], [21350, 1874], [21366, 1915], [21390, 1972], [21399, 1990], [21408, 2018], [21416, 2046], [21421, 2064], [21450, 2150], [21648, 2777], [21720, 2996], [21757, 3103], [21791, 3204], [21800, 3228], [21805, 3240]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 1086, 1], [1086, 1252, -1], [1252, 2046, 1], [2046, 3280, -1]];
const semn = (s: number) => (SUS.find(([a, b]) => s >= a && s <= b) ?? SUS[0]!)[2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);
const lat2 = (s: number, a: number, b: number): [number, number] => { const [u, v] = [pe(s, a), pe(s, b)]; return [Math.min(u, v), Math.max(u, v)]; };

/** sorți care ies mereu la fel */
let samanta = 6; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.6]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, d), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 5, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // parcarea de lângă șosea
  { de: -6, lat: 4, pietris: 0.8, bolovani: 0.06, stanca: 0, mal: 0 }, // curtea de pietriș dintre case
  { de: 60, lat: 2.4, pietris: 0.6, bolovani: 0.08, stanca: 0, mal: 0, verde: 0.45 }, // drumul cu două făgașe
  { de: 122, lat: 0.45, pietris: 0.04, bolovani: 0.04, stanca: 0, mal: 0, verde: 0.95 }, // prin iarbă, fără potecă
  { de: 206, lat: 0.7, pietris: 0.25, bolovani: 0.05, stanca: 0, mal: 0.15, verde: 0.2 },
  { de: 236, lat: 3.4, pietris: 0.9, bolovani: 0.25, stanca: 0, mal: 0 }, // drumul roman, pietriș lat
  { de: 268, lat: 2.6, pietris: 0.8, bolovani: 0.3, stanca: 0, mal: 0.1, verde: 0.25 },
  { de: 330, lat: 2.6, pietris: 0.5, bolovani: 0.15, stanca: 0, mal: 0, verde: 0.5 },
  { de: 400, lat: 2.6, pietris: 0.8, bolovani: 0.3, stanca: 0, mal: 0, verde: 0.15 },
  { de: 440, lat: 2.2, pietris: 0.55, bolovani: 0.12, stanca: 0, mal: 0, verde: 0.4 }, // pe lângă iaz
  { de: 474, lat: 3.1, pietris: 0.9, bolovani: 0.25, stanca: 0, mal: 0 },
  { de: 620, lat: 2.5, pietris: 0.7, bolovani: 0.2, stanca: 0, mal: 0, verde: 0.2 },
  { de: 650, lat: 4, pietris: 0.9, bolovani: 0.2, stanca: 0, mal: 0 }, // încrucișarea cu drumul care vine din șosea
  { de: 670, lat: 2.4, pietris: 0.65, bolovani: 0.12, stanca: 0, mal: 0, verde: 0.35 },
  { de: 730, lat: 2.3, pietris: 0.45, bolovani: 0.08, stanca: 0, mal: 0, verde: 0.55 }, // două făgașe
  { de: 786, lat: 3, pietris: 0.95, bolovani: 0.8, stanca: 0, mal: 0 }, // vadul
  { de: 799, lat: 2.4, pietris: 0.55, bolovani: 0.1, stanca: 0, mal: 0, verde: 0.45 },
  { de: 850, lat: 2.9, pietris: 0.85, bolovani: 0.2, stanca: 0, mal: 0.1 },
  { de: 942, lat: 2.4, pietris: 0.6, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.35 }, // pe malul de deasupra lacului
  { de: 1030, lat: 4.4, pietris: 0.85, bolovani: 0.06, stanca: 0, mal: 0 }, // parcarea de la vechiul ospiciu
  { de: 1074, lat: 1.3, pietris: 0.6, bolovani: 0.04, stanca: 0, mal: 0 }, // printre tufe, pe malul lacului
  { de: 1102, lat: 0.5, pietris: 0.12, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.25 }, // firul din pajiște
  { de: 1140, lat: 0.6, pietris: 0.45, bolovani: 0.2, stanca: 0, mal: 0.35 }, // printre stânci
  { de: 1214, lat: 0.6, pietris: 0.3, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 1232, lat: 0.7, pietris: 0.5, bolovani: 0.35, stanca: 0, mal: 0.5 }, // coborâșul în cot
  { de: 1262, lat: 0.6, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.2 }, // prin flori albe
  { de: 1304, lat: 0.6, pietris: 0.25, bolovani: 0.08, stanca: 0, mal: 0.15 }, // pe malul torentului
  { de: 1352, lat: 0.7, pietris: 0.4, bolovani: 0.5, stanca: 0, mal: 0.3 },
  { de: 1392, lat: 0.6, pietris: 0.25, bolovani: 0.12, stanca: 0, mal: 0.25 },
  { de: 1428, lat: 3, pietris: 0.85, bolovani: 0.1, stanca: 0, mal: 0 }, // pietrișul de lângă podul de pășune
  { de: 1454, lat: 2, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // pe marginea șoselei
  { de: 1493, lat: 1.4, pietris: 0.7, bolovani: 0.08, stanca: 0, mal: 0 },
  { de: 1502, lat: 1.7, pietris: 0.2, bolovani: 0.12, stanca: 0, mal: 0.05, verde: 0.65 }, // urma veche prin iarbă
  { de: 1545, lat: 0.9, pietris: 0.12, bolovani: 0.1, stanca: 0, mal: 0.05, verde: 0.75 },
  { de: 1584, lat: 1.5, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.1 }, // firul de apă
  { de: 1598, lat: 1.7, pietris: 0.5, bolovani: 0.15, stanca: 0, mal: 0.25, verde: 0.35 }, // sub zidul șoselei
  { de: 1640, lat: 2.2, pietris: 0.75, bolovani: 0.45, stanca: 0, mal: 0.1 }, // drumul vechi, cu piatră
  { de: 1714, lat: 2, pietris: 0.45, bolovani: 0.3, stanca: 0, mal: 0.05, verde: 0.4 },
  { de: 1776, lat: 2, pietris: 0.85, bolovani: 0.6, stanca: 0, mal: 0.15 },
  { de: 1876, lat: 1.6, pietris: 0.7, bolovani: 0.6, stanca: 0, mal: 0 }, // pârâiașul
  { de: 1884, lat: 1.8, pietris: 0.35, bolovani: 0.3, stanca: 0, mal: 0, verde: 0.55 }, // drept prin pășune
  { de: 1950, lat: 2, pietris: 0.6, bolovani: 0.5, stanca: 0, mal: 0, verde: 0.25 },
  { de: 1976, lat: 5, pietris: 0.9, bolovani: 0.06, stanca: 0, mal: 0 }, // drumul de pietriș
  { de: 2012, lat: 3.4, pietris: 0.75, bolovani: 0.12, stanca: 0, mal: 0, verde: 0.15 }, // podul
  { de: 2062, lat: 4, pietris: 0.9, bolovani: 0.05, stanca: 0, mal: 0.1 },
  { de: 2230, lat: 3.6, pietris: 0.92, bolovani: 0.07, stanca: 0, mal: 0.15 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul, laterala mijlocului] */
const DRUMURI: Reteta["drumuri"] = [[-40, -6, 7, "asfalt"], [1454, 1493, 2.4, "asfalt", pe(1470, 0.2)], [2030, 2057, 3.8, "pavaj"]];
const LOCURI: Reteta["locuri"] = [
  { s: 20, nume: "Petit-Saint-Bernard" }, { s: 66, nume: "Drumul cu două făgașe" }, { s: 126, nume: "Coborâșul prin iarbă" }, { s: 246, nume: "Drumul roman" }, { s: 450, nume: "Iazul" }, { s: 658, nume: "Răscrucea din șes" }, { s: 790, nume: "Vadul" }, { s: 960, nume: "Deasupra lacului" },
  { s: 1040, nume: "Vechiul ospiciu" }, { s: 1108, nume: "Firul din pajiște" }, { s: 1150, nume: "Printre stânci" }, { s: 1234, nume: "Coborâșul în cot" }, { s: 1304, nume: "Pe malul torentului" }, { s: 1430, nume: "Podul de pășune" }, { s: 1456, nume: "Pe marginea șoselei" }, { s: 1505, nume: "Drumul vechi" },
  { s: 1600, nume: "Sub zidul șoselei" }, { s: 1876, nume: "Pârâiașul" }, { s: 1890, nume: "Drept prin pășune" }, { s: 2030, nume: "Podul de piatră" }, { s: 2070, nume: "Drumul de pietriș de pe coastă" }, { s: 2780, nume: "Sub stâlpul electric" }, { s: 2996, nume: "Pârâul Bouliu" }, { s: 3200, nume: "Malul de stâncă" },
  { s: 3234, nume: "Cantine Sainte-Barbe" },
];

/** Stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, felul, cât de deschisă e la „plan”] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // lângă drumul cu două făgașe, apoi la începutul drumului roman (20652–20724)
  [106, -3.6, 1.9, 1.4, 0.8, "bloc"], [122, 2.6, 1.4, 1.2, 0.9, "bloc"], [266, 3.6, 2, 1.4, 0.9, "bloc"], [282, 5.4, 6, 2.4, 1.3], [291, 5, 4, 2, 0.9], [330, 6, 1.8, 1.2, 0.6, "bloc"],
  // printre stânci, după ospiciu (21030–21082)
  [1133, 1.9, 2.2, 1.5, 0.8, "bloc"], [1154, -10, 5, 3, 1.7, "bloc"], [1159, -6.5, 5.4, 2.6, 0.8], [1171, -13, 3.6, 2.8, 2, "bloc"], [1174, -5.5, 2, 1.4, 0.7, "bloc"], [1178, 2, 2, 1.4, 0.8, "bloc"], [1193, 3.4, 4, 2.6, 1.9, "bloc"], [1206, -2.4, 2.2, 1.6, 0.9, "bloc"], [1217, -7, 3.4, 2.6, 2.2, "bloc"], [1222, 3.6, 4, 2.8, 2, "bloc"], [1226, -3.4, 1.8, 1.4, 0.7, "bloc"], [1240, 5, 4.2, 3, 1.7, "bloc"], [1250, 3, 2.6, 1.8, 0.9, "bloc"],
  // pe malul torentului (21106–21155)
  [1312, -9, 3.6, 2.2, 1.2, "bloc"], [1356, 3, 3, 1.8, 0.5, "bloc"], [1372, -6.8, 4.4, 2.4, 1.4, "bloc"], [1407, -3.4, 3, 1.8, 1.1, "bloc"], [1378, 3, 1.8, 1.2, 0.6, "bloc"], [1446, -7, 3, 2, 1.1, "bloc"],
  // malul de stâncă de peste șosea (21166–21182)
  [1464, 13, 18, 5, 2.6], [1476, 14, 9, 4, 1.8],
  // pe drumul vechi (21198–21350)
  [1511, -5, 2.2, 1.6, 0.9, "bloc"], [1522, -7, 3, 1.4, 0.8], [1546, 6, 2.4, 1.6, 1.1, "bloc"], [1550, 4.6, 2, 1.2, 1.2, "bloc"], [1561, 5.6, 4, 2.8, 2.1, "bloc"], [1572, 6, 2.6, 1.6, 0.7, "bloc"], [1556, -8, 4, 2.4, 1.1, "bloc"],
  [1650, 4, 1.8, 1.4, 1, "bloc"], [1658, -3.6, 2.4, 1.6, 0.9, "bloc"], [1666, 6.4, 3.6, 2.4, 1.1, "bloc"], [1678, 6, 4.4, 2.8, 1.2, "bloc"], [1682, -4, 2, 1.6, 1, "bloc"], [1700, 4, 2.4, 1.6, 0.9, "bloc"], [1716, 5.6, 1.8, 1.4, 1, "bloc"], [1722, -3.4, 2, 1.4, 1, "bloc"], [1754, -4.6, 3.2, 1.8, 0.9, "bloc"], [1760, -6.4, 2.6, 1.8, 1.1, "bloc"], [1858, 4.6, 3.4, 2.2, 1.4, "bloc"], [1846, -4, 2.4, 1.6, 0.9, "bloc"], [1932, -6, 2.2, 1.6, 0.9, "bloc"], [1952, 5, 3, 1.8, 0.8, "bloc"], [1964, 3.2, 2, 1.4, 0.7, "bloc"],
  // pe drumul de pietriș de pe coastă (21450–21700)
  [2150, 5.4, 4.4, 2.6, 1.7, "bloc"], [2290, -7.5, 3, 2.2, 1.3, "bloc"], [2310, 10, 4.4, 2.6, 0.9, "bloc"], [2336, -8, 3, 2, 0.9, "bloc"], [2434, -8, 2.6, 2, 1.5, "bloc"], [2466, 6.6, 3, 2.4, 1.8, "bloc"], [2478, -8.5, 2.8, 2, 1.4, "bloc"], [2506, -12, 9, 3.4, 1.4], [2560, -9, 6, 2.6, 1], [2588, -10, 3, 2, 1, "bloc"], [2656, 7, 2.2, 1.6, 0.8, "bloc"],
  [2770, 6, 3, 1.8, 0.7], [2822, -9, 13, 5, 1.4], [2832, -14, 7, 4, 1.4], [2852, 8, 14, 6, 1.2], [2888, 7, 6, 3, 1], [2890, -8, 3, 2.2, 1.5, "bloc"], [2922, 4.4, 2.4, 1.6, 1.1, "bloc"], [2928, -8.5, 3, 2.2, 1.3, "bloc"], [2992, 5, 4, 2.2, 0.7],
  // malurile de stâncă dinspre capăt (21720–21800)
  [3036, -11, 12, 4, 1.3], [3090, -6.5, 12, 4, 1.3], [3104, -5.6, 8, 3, 1.1], [3148, -5.4, 7, 2.4, 0.9], [3176, -6, 9, 3, 1.4], [3191, -3, 9, 3, 2.2, "plan", 1], [3202, -2.9, 12, 3.4, 3.1, "plan", 0.95], [3214, -3.1, 8, 3, 2, "plan", 1],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [92, 122, -5, -2, 5, 0.2, 0.5], [256, 300, 3, 12, 26, 0.3, 1], [260, 330, -7, -2.4, 16, 0.2, 0.6], [340, 440, 3, 12, 10, 0.2, 0.6], [402, 440, -7, -2, 14, 0.2, 0.7], [458, 474, 2, 4, 10, 0.2, 0.6], [474, 620, -9, -2.2, 40, 0.15, 0.6], [474, 620, 2.2, 9, 34, 0.15, 0.5], [640, 680, 2.4, 9, 40, 0.1, 0.4],
  [784, 802, -9, 10, 90, 0.15, 0.5, 0.5], [830, 940, 2, 8, 20, 0.15, 0.5], [830, 940, -8, -2, 24, 0.15, 0.6],
  [1126, 1150, -9, -1.2, 12, 0.2, 0.7], [1146, 1262, -16, -1.2, 90, 0.2, 1.3], [1146, 1262, 1.2, 10, 40, 0.2, 1], [1226, 1262, -5, 5, 30, 0.15, 0.6], [1300, 1430, -16, -5, 70, 0.3, 1.2], [1345, 1392, 0.9, 5, 24, 0.2, 0.8], [1345, 1392, -4, -0.9, 20, 0.15, 0.6],
  [1500, 1580, -14, -2, 60, 0.3, 1.3], [1500, 1580, 2, 12, 34, 0.3, 1.1], [1576, 1614, 2, 9, 130, 0.2, 0.7, 0.45], [1614, 1880, 2, 16, 230, 0.25, 1.1], [1614, 1880, -14, -1.8, 230, 0.25, 1.2], [1868, 1886, -8, 8, 40, 0.2, 0.6], [1886, 1976, 1.8, 14, 60, 0.25, 0.9], [1886, 1976, -14, -1.8, 60, 0.25, 0.9],
  [2040, 2060, -16, -5, 40, 0.3, 0.9], [2210, 2290, -9, -2.6, 70, 0.2, 0.9], [2210, 2260, 2.6, 8, 60, 0.2, 0.8], [2290, 2560, -14, -2.6, 90, 0.2, 1], [2400, 2480, 2.6, 10, 40, 0.2, 0.8], [2560, 2990, -14, -2.6, 90, 0.2, 0.9], [2660, 2990, 2.8, 10, 60, 0.2, 0.7], [2984, 3010, -9, -2.6, 30, 0.2, 0.7], [3010, 3240, -8, -2.4, 70, 0.15, 0.6],
]);

/** tufe: sălcii pitice, smirdar, măceș: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([
  [118, 146, 4.5, 10, 26, 0.7, 1.4, 0.9], [262, 330, -5, -11, 70, 0.4, 0.9, 0.5], [1070, 1082, 1.7, 4.5, 14, 0.5, 0.9, 1], [1082, 1100, -1.6, -3.6, 18, 0.4, 0.8, 0.7], [1150, 1240, -4, -14, 40, 0.4, 0.8, 0.5], [1240, 1270, 2, 8, 34, 0.4, 0.9, 0.8], [1255, 1300, -2, -6, 26, 0.4, 0.8, 0.6],
  [1556, 1568, 3, 7, 10, 0.5, 1.1, 1], [2180, 2260, -4, -12, 60, 0.4, 0.9, 0.5], [2320, 2380, -4, -10, 34, 0.4, 0.9, 0.6], [2840, 2960, -6, -16, 60, 0.4, 1, 0.55], [3190, 3230, -5, -10, 16, 0.4, 0.8, 0.6],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1); return [s, pe(s, intre(d0, d1)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

const FETE: Reteta["fete"] = ([
  [786, 800, -8, 9, "grohotis", 0.4], [644, 676, 2, 10, "grohotis", 0.5], [1579, 1612, 2.5, 8, "grohotis", 0.38], [1586, 1597, -5, 2, "grohotis", 0.35], [1872, 1880, -4, 5, "grohotis", 0.4], [1640, 1700, -8, -1.5, "grohotis", 0.3], [1776, 1876, -5, 5, "grohotis", 0.35],
  [2684, 2724, 3.4, 13, "grohotis", 0.7], [2990, 3004, 2.4, 9, "grohotis", 0.6], [2990, 3002, -7, -2.2, "grohotis", 0.6], [3188, 3222, -6, -2, "grohotis", 0.5],
] as const).map(([a, b, d0, d1, fel, tare]) => { const [u, v] = lat2((a + b) / 2, d0, d1); return [a, b, u, v, fel, tare]; });

const PLANTE: Reteta["plante"] = ([
  [118, 150, "brusture", 1.4, 3, 9], [282, 300, "brusture", 1.6, 2.4, 6], [676, 704, "brusture", 1.6, -7, -2], [940, 1004, "brusture", 7, 1.8, 8], [940, 1000, "brusture", 7, -7, -1.8], [940, 1000, "stevie", 0.3, 2, 8], [1072, 1084, "brusture", 5, 1.4, 5], [1084, 1140, "brusture", 3, 1.2, 9], [1100, 1140, "brusture", 2, -8, -1.2], [1150, 1200, "brusture", 1.6, 3, 10], [1246, 1262, "brusture", 4, -6, -1], [1246, 1270, "brusture", 4, 1.2, 6],
  // măcrișul cu spice ruginii de după pod
  [2070, 2170, "stevie", 1.6, 3, 8], [2070, 2170, "brusture", 5, 2.6, 8], [2066, 2140, "stevie", 1.3, -8, -3.2], [2066, 2140, "brusture", 5, -8, -2.6], [2380, 2420, "brusture", 4, 4, 11], [2670, 2716, "brusture", 2.4, 3, 9], [2670, 2716, "stevie", 0.8, 3, 9],
] as const).map(([a, b, fel, des, d0, d1]) => { const [u, v] = lat2((a + b) / 2, d0, d1); return [a, b, fel, des, u, v]; });

/** Lacul de la ospiciu, din cercuri așezate după relief, apoi iazul de lângă drumul roman, băltoaca din iarbă și balta de sub zidul parcării: [x, z, raza, raza, cota apei] */
const LACURI: Reteta["lacuri"] = [[443.0, -249.0, 24.9, 24.9, 250.72], [429.0, -271.0, 19.8, 19.8, 250.72], [417.0, -295.0, 11.6, 11.6, 250.72], [407.0, -311.0, 8.8, 8.8, 250.72], [431.0, -227.0, 10.8, 10.8, 250.72], [463.0, -259.0, 10.8, 10.8, 250.72], [447.0, -235.0, 14.8, 14.8, 250.72], [421.0, -289.0, 13.6, 13.6, 250.72], [411.0, -303.0, 9.7, 9.7, 250.72], [423.0, -219.0, 5.3, 5.3, 250.72], [419.0, -253.0, 7.1, 7.1, 250.72], [423.0, -271.0, 16.0, 16.0, 250.72], [461.0, -253.0, 11.0, 11.0, 250.72], [463.0, -267.0, 5.3, 5.3, 250.72], [425.0, -225.0, 7.1, 7.1, 250.72], [413.0, -305.0, 9.3, 9.3, 250.72], [425.0, -279.0, 16.8, 16.8, 250.72], [788.3, -708.5, 3.9, 3.9, 259.05], [791.2, -708.0, 5.5, 5.5, 259.05], [794.1, -707.5, 6.3, 6.3, 259.05], [797.0, -707.0, 6.5, 6.5, 259.05], [799.9, -706.5, 6.3, 6.3, 259.05], [802.8, -706.0, 5.5, 5.5, 259.05], [805.7, -705.5, 3.9, 3.9, 259.05], [911.7, -935.0, 1.0, 1.0, 279.35], [912.3, -934.7, 1.4, 1.4, 279.35], [912.9, -934.3, 1.6, 1.6, 279.35], [913.5, -934.0, 1.7, 1.7, 279.35], [914.1, -933.7, 1.6, 1.6, 279.35], [914.7, -933.3, 1.4, 1.4, 279.35], [915.3, -933.0, 1.0, 1.0, 279.35], [420.3, -211.4, 1.4, 1.4, 250.95], [419.7, -210.6, 1.8, 1.8, 250.95], [419.2, -209.9, 2.1, 2.1, 250.95], [418.6, -209.1, 2.3, 2.3, 250.95], [418.1, -208.3, 2.4, 2.4, 250.95], [417.5, -207.5, 2.4, 2.4, 250.95], [416.9, -206.7, 2.4, 2.4, 250.95], [416.4, -205.9, 2.3, 2.3, 250.95], [415.8, -205.1, 2.1, 2.1, 250.95], [415.3, -204.4, 1.8, 1.8, 250.95], [414.7, -203.6, 1.4, 1.4, 250.95]];

const sectiunea: Reteta = {
  id: "tds-06", nume: "TDS 6: Petit-Saint-Bernard – Cantine Sainte-Barbe", descriere: "Traseul cursei TDS, secțiunea 6",
  sensuri: [
    { nume: "Spre Cantine Sainte-Barbe", verb: "Spre Cantine Sainte-Barbe", bucata: "De la Petit-Saint-Bernard la Cantine Sainte-Barbe", capat: "Ai ajuns la Cantine Sainte-Barbe", rest: "Aici se termină secțiunea 6." },
    { nume: "Spre Petit-Saint-Bernard", verb: "Spre Petit-Saint-Bernard", bucata: "De la Cantine Sainte-Barbe la Petit-Saint-Bernard", capat: "Ai ajuns la Petit-Saint-Bernard", rest: "Aici începe secțiunea 6." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 3216, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, sist: true, lespezi: 0.4, inierbat: 0.6, rauRupt: [0.9, 1.5, 1.9, 0.3, 0.25, 0.5],
  vreme: { toamna: 0, nori: 0, senin: 1, limbi: [430, 0.3] }, zapadaCurata: true,
  lumina: { piatra: 0.98, straturi: 0.6, pietris: 1.35, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, pamantTon: [0.68, 0.69, 0.69],
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, sus: SUS, lacuri: LACURI,
  punti: [[2030, 2057, 3.8, 0, "piatra"]],
  // șoseaua care coboară din șa, după poza aeriană
  sosele: [[6.5, [1078, -1116], [1060, -1112], [1040, -1103], [1022, -1088], [1010, -1070], [1000, -1055], [990, -1041], [978, -1021], [968, -1000], [961, -980], [957, -960], [951, -938], [943, -912], [935, -885], [925, -857], [917, -832], [905, -800], [893, -775], [868, -732], [835, -690], [800, -643], [770, -603], [735, -556], [700, -513], [668, -473], [645, -443], [622, -412], [598, -381], [570, -342], [540, -306], [510, -271], [482, -238], [462, -212], [450, -192], [437, -172], [421, -150], [385, -102], [342, -51], [300, -2], [275, 28], [257, 49], [246, 54], [239, 48], [238, 30], [245, 4], [260, -21], [276, -46], [285, -66], [282, -80], [269, -87], [256, -83], [245, -71], [230, -46], [220, -21], [214, -1], [208, 18], [198, 37], [188, 57], [189, 74], [196, 94], [203, 114], [203, 130], [193, 143], [177, 155], [168, 171], [168, 190], [173, 210], [175, 235], [172, 256], [165, 278], [157, 302], [146, 350], [135, 392], [113, 440], [103, 480], [100, 522], [68, 596], [35, 670], [25, 750]]],
  curti: [[0, 24, ...lat2(12, -5, 3), "pietris"], [24, 62, ...lat2(40, -5, 7), "pietris"], [1032, 1070, ...lat2(1050, -3, 10), "pietris"], [1428, 1453, ...lat2(1440, -4, 2.5), "pietris"], [1978, 2010, ...lat2(1990, -5, 4), "pietris"]],
  imprejmuiri: [
    [66, 98, pe(80, -14), 0.5, "zid"], [1090, 1116, pe(1100, 11), 1.1, "zid"], // ruina veche din șa; zidul parcării
    [1592, 1624, pe(1595, 12), 1.5, "zid"], [1866, 1879, pe(1872, 4), 0.5, "zid"], // zidul de sub șosea; cel de lângă pârâiaș
    [2010, 2030, pe(2020, 2.3), 0.5, "zid"], [2010, 2030, pe(2020, -2.3), 0.5, "zid"], [2057, 2066, pe(2060, 2.3), 0.5, "zid"],
  ], ziduriInLung: true,
  caseAltfel: [
    [0, { etaje: 3, pereti: "crem", acoperis: "maro" }], [1, { etaje: 2, pereti: "alb", acoperis: "ardezie" }], [2, { fel: 0, etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [3, { etaje: 1, pereti: "piatra", acoperis: "tabla" }], [4, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }],
    [5, { etaje: 4, pereti: "gri", acoperis: "ardezie" }], [6, { fel: -1 }], [7, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [9, { etaje: 1, pereti: "hambar", acoperis: "maro" }], [8, { fel: -1 }], [10, { fel: -1 }],
  ],
  // corpul din spate al vechiului ospiciu
  casePuse: [[1130, pe(1130, 26), 16, 11, 3, "gri", 0]],
  piloni: [[2812, pe(2812, -46), 38, 5], [3118, pe(3118, 21), 38, 0], [2388, pe(2388, 154), 40, 26]], firePiloni: [[2, 0], [0, 1]],
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, tufeVerzi: true, marcaje: [],
  // monumentul ca un con ascuțit de pe dâmbul de lângă șosea
  turnuri: [[1212, pe(1212, 65.7), 4.6, 4.6, 11, 0.95, "colt"]],
  momai: [[1911, pe(1911, -4), 0.8, 1.2]],
  jaloane: [[1066, pe(1066, -4.5), 1.4], [1500, pe(1500, 3.4), 5], [1964, pe(1964, 2.2), 1.1], [1994, pe(1994, 4.4), 1.3]],
  stalpi: [[70, pe(70, -2.6), [["Séez", "", 0]]], [1428, pe(1428, 2.4), [["Séez", "", 0]]], [1498, pe(1498, -2.6), [["Séez", "", 0]]]],
  pereti: [], arbori: [], codru: [], scari: [], cioturi: [], radacini: [], fiare: [],
  // scândurile care scurg apa de pe drum
  busteni: [[2086, 0, 72, 4.4, 0.045], [3228, 0, 62, 4.6, 0.045]],
  plante: PLANTE, fete: FETE,
  iarba: [[-40, 62, 0.2, 0.2, 0], [62, 240, 0.42, 0.35, 0.1], [240, 640, 0.35, 0.4, 0.06], [640, 940, 0.3, 0.35, 0.05], [940, 1030, 0.45, 0.3, 0.05], [1030, 1076, 0.2, 0.1, 0], [1076, 1240, 0.42, 0.4, 0.12], [1240, 1360, 0.7, 0.45, 0.85], [1360, 1452, 0.5, 0.5, 0.3], [1452, 1500, 0.35, 0.3, 0.05], [1500, 1600, 0.4, 0.45, 0.1], [1600, 1880, 0.32, 0.35, 0.06], [1880, 2010, 0.3, 0.5, 0.05], [2010, 2060, 0.25, 0.2, 0], [2060, 2240, 0.5, 0.4, 0.1], [2240, 3000, 0.38, 0.4, 0.06], [3000, 3280, 0.5, 0.5, 0.12]],
};
// linia pleacă cu 20 m mai încolo (`fara_inceput` în date/tds-06.py); metrii de mai sus sunt cei dinainte
export default mutat(sectiunea, 20);
