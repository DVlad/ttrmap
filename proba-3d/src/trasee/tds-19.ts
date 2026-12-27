// TDS, secțiunea 19: Beaufort – Hauteluce. Metrii sunt de la Beaufort (s = 0). Linia diferă de cea comună în Beaufort (vezi date/tds-19.py), deci metrii sunt ai liniei de aici: 6510 m.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul (+ spre munte).
import { mutat } from "../mutat";
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă], prinse de repere: sensuri giratorii, case, poduri, serpentine, răscruci. Primii 60 m nu sunt în film. */
const ANCORE: Reteta["ancore"] = [[10780, -40], [10840, 60], [10871, 175], [10889, 240], [10907, 295], [10925, 345], [10943, 395], [10961, 478], [10979, 530], [10994, 610], [11012, 660], [11030, 700], [11075, 752], [11102, 778], [11120, 802], [11138, 858], [11156, 905], [11218, 1050], [11272, 1230], [11344, 1450], [11398, 1600], [11434, 1655], [11452, 1715], [11560, 1845], [11610, 1909], [11765, 2129], [11880, 2280], [12000, 2420], [12040, 2480], [12100, 2560], [12140, 2607], [12200, 2648], [12220, 2660], [12340, 2788], [12380, 2840], [12460, 2925], [12500, 2962], [12640, 3170], [12780, 3385], [12800, 3412], [12858, 3503], [12874, 3525], [12944, 3645], [13018, 3790], [13120, 4030], [13180, 4180], [13260, 4395], [13280, 4435], [13298, 4508], [13306, 4530], [13394, 4700], [13466, 4785], [13502, 4840], [13556, 4975], [13610, 5098], [13646, 5185], [13682, 5250], [13712, 5290], [13754, 5390], [13826, 5622], [13862, 5715], [13898, 5785], [13934, 5850], [13970, 5955], [14006, 6020], [14088, 6225], [14102, 6262], [14130, 6300], [14158, 6375], [14172, 6410], [14200, 6478], [14228, 6550]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 736, -1], [736, 770, 1], [770, 1052, -1], [1052, 1130, 1], [1130, 1222, -1], [1222, 1346, 1], [1346, 1748, -1], [1748, 1910, 1], [1910, 2124, -1], [2124, 2484, 1], [2484, 2532, -1], [2532, 2656, 1], [2656, 2682, -1], [2682, 2890, 1], [2890, 2972, -1], [2972, 3394, 1], [3394, 3426, -1], [3426, 5626, 1], [5626, 5732, -1], [5732, 6356, 1], [6356, 6550, -1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)?.[2] ?? 1, pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);
/** tăiat unde se schimbă partea muntelui: [de la, până la, cât din rând rămâne la fel] */
const bucatele = (a: number, b: number): [number, number][] => SUS.filter(([u, v]) => v > a && u < b).map(([u, v]) => [Math.max(a, u), Math.min(b, v)]);
const lat2 = (s: number, a: number, b: number): [number, number] => { const [u, v] = [pe(s, a), pe(s, b)]; return [Math.min(u, v), Math.max(u, v)]; };

const BUCATI: Reteta["bucati"] = [
  // Beaufort: șoseaua mare, pe lângă case
  { de: -40, lat: 6.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  // Rue des Champs
  { de: 268, lat: 5.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 478, lat: 3, pietris: 0.2, bolovani: 0, stanca: 0, mal: 0 }, // aleea de lângă terenurile de tenis
  { de: 506, lat: 2, pietris: 0.8, bolovani: 0.05, stanca: 0, mal: 0 },
  { de: 540, lat: 0.45, pietris: 0.05, bolovani: 0, stanca: 0, mal: 0, verde: 0.8 }, // firul prin iarbă, pe marginea pădurii
  { de: 592, lat: 0.8, pietris: 0.15, bolovani: 0, stanca: 0, mal: 0.05, verde: 0.45 },
  { de: 634, lat: 1.3, pietris: 0.2, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.45 },
  { de: 688, lat: 1.1, pietris: 0.6, bolovani: 0.45, stanca: 0.05, mal: 0.5 }, // intră în pădure
  { de: 742, lat: 1, pietris: 0.45, bolovani: 0.4, stanca: 0.3, mal: 0.5 }, // urcușul abrupt, pe lângă stânci
  { de: 786, lat: 0.8, pietris: 0.2, bolovani: 0.12, stanca: 0, mal: 0.1, verde: 0.3 }, // pe lângă casa de la Domelin
  { de: 814, lat: 0.9, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 862, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.15 }, // drumurile de la Domelin și de la uzină
  { de: 1692, lat: 0.9, pietris: 0.45, bolovani: 0.1, stanca: 0, mal: 0.2 }, // pe marginea pădurii
  { de: 1740, lat: 1.2, pietris: 0.35, bolovani: 0.35, stanca: 0.05, mal: 0.5 },
  { de: 1800, lat: 0.8, pietris: 0.15, bolovani: 0.08, stanca: 0, mal: 0.45 }, // poteca pe coasta cu frunze
  { de: 2100, lat: 0.7, pietris: 0.12, bolovani: 0.08, stanca: 0, mal: 0.4 },
  { de: 2400, lat: 0.9, pietris: 0.55, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 2436, lat: 0.5, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0.05, verde: 0.6 }, // printre drum și pădure
  { de: 2462, lat: 3, pietris: 0.75, bolovani: 0.05, stanca: 0, mal: 0 }, // drumul de la Les Fermes Brûlées
  { de: 2480, lat: 0.55, pietris: 0.05, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.65 },
  { de: 2514, lat: 0.6, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.2 },
  { de: 2546, lat: 3.6, pietris: 0.3, bolovani: 0, stanca: 0, mal: 0.3 }, // Route des Vanches
  { de: 2604, lat: 0.9, pietris: 0.3, bolovani: 0.25, stanca: 0, mal: 0.6 }, // scurtăturile dintre serpentinele drumului
  { de: 2690, lat: 0.9, pietris: 0.4, bolovani: 0.55, stanca: 0, mal: 0.3 },
  { de: 2786, lat: 3.6, pietris: 0.25, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 2822, lat: 0.8, pietris: 0.2, bolovani: 0.08, stanca: 0, mal: 0.3 },
  { de: 2886, lat: 1.2, pietris: 0.12, bolovani: 0.1, stanca: 0, mal: 0.4 }, // pădurea de fag
  { de: 2975, lat: 1.1, pietris: 0.12, bolovani: 0.12, stanca: 0, mal: 0.45 },
  { de: 3360, lat: 1.2, pietris: 0.35, bolovani: 0.4, stanca: 0, mal: 0.4 },
  { de: 3430, lat: 0.8, pietris: 0.15, bolovani: 0.08, stanca: 0, mal: 0.5 },
  { de: 3496, lat: 1.2, pietris: 0.2, bolovani: 0.15, stanca: 0.05, mal: 0 }, // sub stâncă, cu parapet de lemn
  { de: 3524, lat: 1.4, pietris: 0.35, bolovani: 0.3, stanca: 0.05, mal: 0.4 },
  { de: 3570, lat: 0.9, pietris: 0.15, bolovani: 0.08, stanca: 0, mal: 0.55 },
  { de: 3675, lat: 0.8, pietris: 0.7, bolovani: 0.35, stanca: 0, mal: 0.4 },
  { de: 3730, lat: 1, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0.45 },
  { de: 4010, lat: 0.8, pietris: 0.3, bolovani: 0.08, stanca: 0, mal: 0.3 }, // marginea fânețelor
  { de: 4160, lat: 0.45, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.35 },
  { de: 4412, lat: 2.4, pietris: 0.75, bolovani: 0, stanca: 0, mal: 0 }, // Les Côtes
  { de: 4452, lat: 0.6, pietris: 0.05, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.7 },
  { de: 4512, lat: 1.2, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // puntea de lemn
  { de: 4522, lat: 0.5, pietris: 0.2, bolovani: 0.05, stanca: 0, mal: 0.15, verde: 0.3 },
  { de: 4660, lat: 1.1, pietris: 0.4, bolovani: 0.45, stanca: 0.05, mal: 0.3 }, // pârâul din pâlc
  { de: 4712, lat: 0.6, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.45 },
  { de: 4764, lat: 1.8, pietris: 0.12, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.7 },
  { de: 4824, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 }, // Route des Maisons, Route du Praz
  { de: 5392, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 }, // Route d'Hauteluce
  { de: 5622, lat: 3.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 }, // Route du Chozal
  { de: 5785, lat: 5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 },
  { de: 6000, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 }, // Route des Combes
  { de: 6270, lat: 0.6, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0.05, verde: 0.45 }, // coboară prin pajiște
  { de: 6388, lat: 2.4, pietris: 0.3, bolovani: 0, stanca: 0, mal: 0 }, // printre case
  { de: 6430, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, 268, 6.4, "asfalt"], [268, 478, 5.4, "asfalt"], [478, 506, 3, "asfalt"], [862, 1692, 4, "asfalt"], [2570, 2604, 3.6, "asfalt"], [2800, 2822, 3.6, "asfalt"], [4824, 5392, 4, "asfalt"], [5392, 5622, 6, "asfalt"], [5622, 5785, 3.6, "asfalt"], [5785, 6000, 5, "asfalt"], [6000, 6270, 4, "asfalt"], [6396, 6430, 2.4, "beton"], [6430, 6550, 4, "asfalt"]];
const PUNTI: Reteta["punti"] = [[1674, 1692, 4.4, 0, "asfalt"], [4513, 4521, 1.3, 0, "lemn"]];
/** trotuare, parcări, curți: [de la, până la, din, până în, felul] */
const CURTI: Reteta["curti"] = ([
  [80, 236, -5.6, -3.2, "beton"], [290, 356, 2.7, 9, "asfalt"], [322, 368, -5.2, -2.7, "beton"], [424, 474, -5.5, -2.7, "beton"], [500, 540, 3.6, 20, "asfalt"], [506, 520, -6, -1, "pietris"],
  [644, 676, 1.8, 7, "asfalt"], [790, 812, 1.2, 6, "asfalt"], [1640, 1664, -9, -2, "pietris"], [2464, 2478, -9, 9, "pietris"],
  [4866, 4892, -7, -2, "beton"], [5046, 5070, -8, -2, "asfalt"], [5092, 5116, 2, 4, "asfalt"], [5602, 5620, -9, 7, "asfalt"], [5772, 5792, -10, 2, "asfalt"], [5925, 5975, 2.5, 8, "asfalt"], [5985, 6000, 2.5, 7, "pietris"], [6256, 6268, 2, 9, "pietris"], [6440, 6466, -6, -2, "asfalt"],
] as const).flatMap(([a, b, u, v, fel]) => bucatele(a, b).map(([p, q]): [number, number, number, number, typeof fel] => [p, q, ...lat2((p + q) / 2, u, v), fel]));
const LINII: Reteta["linii"] = ([[85, 232, 1.6, true], [330, 470, -1.2, true], [5398, 5600, -0.6, true]] as const).flatMap(([a, b, l, i]) => bucatele(a, b).map(([p, q]): [number, number, number, boolean] => [p, q, pe((p + q) / 2, l), i]));
/** garduri, ziduri, garduri vii, parapeți: [de la, până la, lateral, înălțime, felul] */
const IMPREJMUIRI: Reteta["imprejmuiri"] = ([
  // Beaufort
  [262, 284, -5, 1.5, "viu"], [366, 392, 3.3, 1.5, "viu"], [372, 390, -3.4, 1.5, "viu"], [418, 468, 3.3, 1.3, "viu"], [478, 502, -2.3, 1.2, "viu"], [492, 542, 3.2, 3, "metal"], [600, 636, 4.5, 1, "viu"],
  // Domelin și drumul uzinei
  [934, 956, -3, 1.7, "zid"], [1150, 1228, 3, 1.8, "viu"], [1180, 1228, -3, 1.1, "sarma"], [1588, 1612, -2.9, 0.9, "beton"],
  // parapetul de sub stâncă
  [3496, 3524, -0.95, 1.1, "lemn"],
  // fânețele, Les Côtes
  [4200, 4284, -4, 1, "sarma"], [4440, 4454, -3.4, 1.1, "lemn"], [4770, 4808, -1.6, 1.15, "lemn"],
  // Les Maisons, Le Praz
  [4828, 4862, -2.7, 1.1, "viu"], [4914, 4948, 3, 0.8, "zid"], [5036, 5058, 3, 1.7, "viu"], [5070, 5096, -3, 0.75, "zid"], [5196, 5236, 2.8, 1.9, "zid"],
  // șoseaua, pe lângă peretele de piatră și peste Nant du Chozal
  [5402, 5452, 4, 2.6, "zid"], [5430, 5548, -3.7, 0.8, "glisiera"], [5550, 5604, -3.8, 1.1, "metal"],
  [5650, 5692, -2.4, 0.9, "beton"], [5696, 5726, 2.4, 1, "metal"], [5886, 5914, 3.4, 1, "zid"], [6140, 6160, 2.8, 0.5, "zid"], [6344, 6384, 1.8, 1, "sarma"], [6484, 6500, 3, 0.9, "metal"],
] as const).flatMap(([a, b, l, h, fel]) => bucatele(a, b).filter(([p, q]) => q - p > 3).map(([p, q]): [number, number, number, number, typeof fel] => [p, q, pe((p + q) / 2, l), h, fel]));

const CASE: Reteta["caseAltfel"] = [
  // Beaufort: șirul de case din dreapta șoselei, apoi Rue des Champs
  [2, { etaje: 2, pereti: "gri" }], [19, { etaje: 2, pereti: "gri" }], [157, { etaje: 1, pereti: "lemn" }], [136, { etaje: 3, pereti: "alb" }], [26, { etaje: 3, pereti: "crem" }], [59, { etaje: 2, pereti: "alb" }], [140, { etaje: 1, pereti: "lemn" }], [0, { etaje: 3 }],
  [102, { etaje: 2, pereti: "alb" }], [9, { etaje: 4, pereti: "crem", acoperis: "maro" }], [21, { etaje: 1, pereti: "crem", acoperis: "ardezie" }], [168, { etaje: 1, pereti: "lemn" }], [71, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [155, { etaje: 1, pereti: "lemn" }], [38, { etaje: 3, pereti: "roz", acoperis: "maro" }], [196, { etaje: 1, pereti: "lemn" }],
  [87, { etaje: 1, pereti: "gri", acoperis: "tabla" }], [104, { etaje: 1, pereti: "gri", acoperis: "tabla" }],
  // Domelin
  [64, { etaje: 2, pereti: "alb", acoperis: "tabla" }], [88, { etaje: 2, pereti: "lemn" }], [16, { etaje: 2, pereti: "lemn" }], [132, { etaje: 2, pereti: "alb", acoperis: "maro" }],
  [13, { etaje: 1, pereti: "alb", acoperis: "tabla" }], // hala de peste pod
  // casa de la Les Fermes Brûlées
  [193, { etaje: 1, pereti: "lemn" }],
  // Les Côtes
  [207, { fel: 0, etaje: 1, pereti: "hambar" }], [76, { etaje: 2, pereti: "hambar", acoperis: "tabla" }], [93, { etaje: 2, pereti: "alb" }], [52, { etaje: 2, pereti: "lemn" }], [200, { etaje: 1, pereti: "hambar" }], [91, { etaje: 2, pereti: "lemn" }],
  // Les Maisons
  [202, { etaje: 1, pereti: "lemn" }], [77, { etaje: 2, pereti: "lemn" }], [131, { etaje: 2, pereti: "lemn" }], [167, { etaje: 2, pereti: "lemn" }], [144, { etaje: 2, pereti: "lemn" }], [113, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [57, { etaje: 2, pereti: "crem", acoperis: "ardezie" }], [166, { etaje: 1, pereti: "alb", acoperis: "ardezie" }], [85, { etaje: 1, pereti: "alb", acoperis: "ardezie" }], [177, { etaje: 1, pereti: "hambar" }], [66, { etaje: 2, pereti: "lemn" }], [99, { etaje: 1, pereti: "alb", acoperis: "ardezie" }], [98, { etaje: 1, pereti: "alb", acoperis: "ardezie" }],
  // Le Praz
  [60, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [240, { fel: 0, etaje: 1, pereti: "hambar" }], [230, { fel: 0, etaje: 1, pereti: "hambar" }], [236, { fel: 0, etaje: 1, pereti: "hambar" }], [63, { etaje: 3, pereti: "crem", acoperis: "ardezie" }],
  [149, { etaje: 1, pereti: "hambar" }], [188, { etaje: 2, pereti: "lemn" }], [212, { etaje: 2, pereti: "lemn" }], [220, { etaje: 2, pereti: "lemn" }], [61, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [51, { etaje: 2, pereti: "hambar", acoperis: "ardezie" }], [171, { etaje: 2, pereti: "alb" }], [110, { etaje: 2, pereti: "lemn" }], [89, { etaje: 2, pereti: "roz", acoperis: "ardezie" }], [184, { etaje: 2, pereti: "lemn" }],
  // Le Chozal
  [124, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [101, { etaje: 2, pereti: "alb" }], [46, { etaje: 1, pereti: "hambar", acoperis: "ardezie" }], [133, { etaje: 2, pereti: "lemn" }], [68, { etaje: 1, pereti: "hambar" }], [37, { etaje: 3, pereti: "lemn" }], [73, { etaje: 2, pereti: "lemn" }], [69, { etaje: 1, pereti: "hambar", acoperis: "ardezie" }], [47, { etaje: 3, pereti: "lemn", acoperis: "maro" }],
  // Hauteluce: casele de sus, ulița, biserica cu turlă, primăria
  [209, { fel: 0, etaje: 2, pereti: "lemn", acoperis: "maro" }], [90, { etaje: 2, pereti: "hambar", acoperis: "maro" }], [265, { etaje: 3, pereti: "crem", acoperis: "maro" }], [278, { etaje: 2, pereti: "alb" }], [288, { etaje: 2, pereti: "crem", acoperis: "maro" }], [163, { etaje: 2, pereti: "lemn" }], [291, { fel: 0, etaje: 1, pereti: "lemn" }], [84, { etaje: 3, pereti: "alb", acoperis: "maro" }], [43, { etaje: 3, pereti: "crem", acoperis: "maro" }], [45, { etaje: 2, pereti: "hambar", acoperis: "maro" }], [269, { etaje: 2, pereti: "lemn" }], [266, { etaje: 2, pereti: "lemn" }], [267, { etaje: 3, pereti: "crem", acoperis: "maro" }], [261, { etaje: 3, pereti: "lemn" }], [257, { fel: 4, pereti: "crem", acoperis: "ardezie" }], [259, { etaje: 2, pereti: "crem", acoperis: "ardezie" }],
];
/** magazia cenușie de lângă stadion, care nu e pe hartă: [s, lateral, lungime, lățime, etaje, pereți, rotire] */
const CASE_PUSE: Reteta["casePuse"] = [[664, pe(664, 13), 20, 9, 1, "gri"]];

const LOCURI: Reteta["locuri"] = [
  { s: 76, nume: "Beaufort" }, { s: 285, nume: "Rue des Champs" }, { s: 500, nume: "Terenurile de tenis" }, { s: 545, nume: "Pe marginea pajiștii" }, { s: 692, nume: "Urcușul prin pădure" }, { s: 800, nume: "Domelin" }, { s: 1240, nume: "Drumul uzinei electrice" }, { s: 1676, nume: "Podul peste Dorinet" },
  { s: 1700, nume: "Poteca prin pădure" }, { s: 1909, nume: "Prima serpentină" }, { s: 2129, nume: "A doua serpentină" }, { s: 2464, nume: "Les Fermes Brûlées" }, { s: 2606, nume: "Scurtăturile de la Les Vanches" }, { s: 2830, nume: "Pădurea de fag" }, { s: 3410, nume: "Cotul din pădure" }, { s: 3498, nume: "Sub stâncă" },
  { s: 3535, nume: "Pe coasta împădurită" }, { s: 4030, nume: "Marginea fânețelor" }, { s: 4410, nume: "Les Côtes" }, { s: 4513, nume: "Puntea de lemn" }, { s: 4826, nume: "Les Maisons" }, { s: 5100, nume: "Le Praz" }, { s: 5395, nume: "Drumul spre Hauteluce" }, { s: 5625, nume: "Le Chozal" },
  { s: 6005, nume: "Drumul de deasupra satului" }, { s: 6272, nume: "Poteca prin pajiște" }, { s: 6400, nume: "Hauteluce" },
];
/** stâncile de lângă potecă, din film: [s, laterala piciorului, cota buzei, cât iese buza] */
const ZIDURI: Reteta["ziduri"] = ([
  [[750, -3.4, 0.2], [755, -2.2, 3], [762, -1.7, 4.6, 0.3], [769, -2.6, 2.4]],
  [[1834, 3, 0.3], [1840, 1.8, 2.6], [1848, 1.6, 3.2, 0.2], [1855, 2.6, 0.6]],
  [[2138, 4, 0.4], [2144, 2.8, 3.4], [2152, 2.7, 3.8, 0.2], [2160, 3.8, 0.8]],
  [[3488, 3.2, 0.4], [3495, 1.7, 4.8], [3503, 1.25, 8.5, 0.5], [3512, 1.25, 8, 0.4], [3520, 1.5, 4.5], [3529, 3, 0.6]],
  [[3778, 3.4, 0.4], [3785, 2, 3.8], [3792, 1.7, 4.4, 0.2], [3800, 3, 0.8]],
] as [number, number, number, number?][][]).map((l) => ({ fel: "calcar", puncte: l.map(([s, d, ...r]): [number, number, number, number?] => [s, pe(s, d), ...r]) }));
/** [metrul, la stânga (+) sau la dreapta (−), lungime, lățime, cât iese din pământ, felul] */
const AFLORIMENTE: Reteta["aflorimente"] = ([
  [1660, -4, 2.2, 1.4, 0.8, "bloc"], [1948, -3.4, 2.4, 1.6, 0.9, "bloc"], [1972, -4, 3, 1.8, 0.8], [2230, 3.6, 3, 1.8, 0.8], [2938, 3, 1.8, 1.2, 0.8, "bloc"], [3090, -2.4, 2.4, 1.3, 0.6], [3128, -2.6, 3, 1.4, 0.6], [3258, 3, 3.4, 1.8, 1], [3310, 2.8, 2.6, 1.8, 1.4, "bloc"], [3322, -3, 2, 1.6, 0.9, "bloc"], [3536, -3, 1.4, 1.2, 0.7, "bloc"], [3896, 3, 2.4, 1.8, 1.2, "bloc"], [4672, -2.4, 2, 1.5, 0.8, "bloc"], [4516, 5, 1.6, 1, 0.5, "bloc"],
] as [number, number, number, number, number, ("strate" | "bloc")?][]).map(([s, d, ...r]) => [s, pe(s, d), ...r]);
/** parapet de lemn la marginea ruperii de sub stâncă; restul coastelor sunt păduri înclinate, fără hău */
const PERICULOASE: Reteta["periculoase"] = [[3496, 3524]];
const FETE: Reteta["fete"] = ([[1744, 1800, 0.6, 3, "pamant", 0.35], [2606, 2622, 0.6, 3.5, "pamant", 0.6], [2912, 2960, -3.5, -0.8, "pamant", 0.6], [3600, 3660, 0.6, 4, "pamant", 0.55]] as const).map(([a, b, u, v, fel, t]) => [a, b, ...lat2((a + b) / 2, u, v), fel, t]);
const IARBA: Reteta["iarba"] = [[-40, 540, 0.35, 0, 0], [540, 690, 0.6, 0.1, 0.1], [860, 1130, 0.7, 0.2, 0.1], [1130, 1660, 0.6, 0.2, 0.1], [690, 785, 0.4, 0, 0], [815, 860, 0.5, 0, 0], [1695, 1800, 0.6, 0, 0.1], [1800, 2425, 0.3, 0, 0], [2436, 2516, 0.8, 0.3, 0.2], [2604, 2780, 0.35, 0, 0], [2840, 4012, 0.28, 0, 0], [2780, 2830, 1.1, 0.4, 0.2], [4020, 4400, 1.15, 0.6, 0.35], [4400, 4460, 0.5, 0.2, 0.1], [4460, 4660, 0.9, 0.4, 0.2], [4660, 4710, 0.4, 0, 0], [4710, 4826, 0.9, 0.4, 0.2], [4826, 5390, 0.45, 0.2, 0.05], [5390, 5770, 0.6, 0.2, 0.1], [5770, 6270, 0.6, 0.3, 0.1], [6270, 6390, 0.7, 0.5, 0.2], [6390, 6550, 0.3, 0, 0]];

const sectiunea: Reteta = {
  id: "tds-19", nume: "TDS 19: Beaufort – Hauteluce", descriere: "Traseul cursei TDS, secțiunea 19",
  sensuri: [
    { nume: "Spre Hauteluce", verb: "Spre Hauteluce", bucata: "De la Beaufort la Hauteluce", capat: "Ai ajuns la Hauteluce", rest: "Aici se termină secțiunea 19." },
    { nume: "Spre Beaufort", verb: "Spre Beaufort", bucata: "De la Hauteluce la Beaufort", capat: "Ai ajuns la Beaufort", rest: "Aici începe secțiunea 19." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 6431, privire: [0, 0, 0], motor: 3, faraArbori: [[-608.3,1602.3,0.4], [-602,868.8,0.4], [-645,761.5,0.4], [-717.3,884.6,0.4], [-729.5,865.6,0.4], [-725.8,859.7,0.4], [-746.6,752.3,0.4], [-671.9,-47,0.4], [-648.2,-104.9,0.4], [-598.5,-194,0.4], [-324.7,-466.5,0.4], [-196.9,-619.5,0.4]], semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130, ziduriInLung: true, inierbat: 0.5, pamantNegru: [-430, -1190], pamantTon: [0.9, 0.96, 1],
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e, padure: 1.25 }, vreme: { toamna: 0, nori: 0, senin: 0.2 },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, punti: PUNTI, curti: CURTI, linii: LINII, imprejmuiri: IMPREJMUIRI, caseAltfel: CASE, casePuse: CASE_PUSE, ziduri: ZIDURI, aflorimente: AFLORIMENTE,
  felinare: [[84, 232, 37, 5], [5790, 6000, 52, 3.4]],
  lanturi: [], periculoase: PERICULOASE, hauri: [[3490, 3530, 1.1, 9, 1.6, 0.35, "brau"]], stanci: [], marcaje: [], stalpi: [[486, pe(486, -2.6), [["Hauteluce", "", 0]]], [2470, pe(2470, 3), [["Hauteluce", "", 0], ["Beaufort", "", 3.1]]]], pereti: [], arbori: [], codru: [], sus: SUS,
  fete: FETE, plante: [[1700, 1760, "feriga", 0.4, 1, 4], [3680, 3730, "feriga", 0.3, 1, 4]], fiare: [], scari: [], busteni: [[3064, pe(3064, -1.6), 8, 7, 0.16], [3190, pe(3190, -3), 10, 8, 0.18]], cioturi: [[1846, pe(1846, -1.5), 0.3, 0.5]], radacini: [[1745, 1790, 10], [2606, 2616, 6], [2912, 2960, 16], [3600, 3625, 6]], iarba: IARBA,
};
// linia pleacă cu 76 m mai încolo (`fara_inceput` în date/tds-19.py); metrii de mai sus sunt cei dinainte
export default mutat(sectiunea, 76);
