// UTMB, secțiunea 06: Les Contamines – Notre-Dame de la Gorge. Metrii sunt de la Les Contamines (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[12989, 0], [13030, 130], [13070, 262], [13095, 335], [13125, 432], [13150, 518], [13203, 694], [13218, 742], [13226, 766], [13250, 818], [13295, 966], [13340, 1090], [13367, 1150], [13386, 1192], [13394, 1218], [13440, 1385], [13484, 1530], [13500, 1590], [13515, 1645], [13540, 1728], [13565, 1806], [13574, 1832], [13596, 1890], [13636, 2010], [13664, 2093], [13684, 2170], [13705, 2243], [13720, 2290], [13832, 2632], [13855, 2694], [13866, 2726], [13890, 2800], [13915, 2866], [13922, 2888], [13990, 3108], [14020, 3196], [14080, 3385], [14143, 3602], [14200, 3772], [14215, 3820], [14305, 4055], [14315, 4084]];
const BUCATI: Reteta["bucati"] = [
  { de: -60, lat: 7, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 }, // strada mare din Les Contamines
  { de: 744, lat: 4.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 }, // drumul cătunelor, asfalt crăpat
  { de: 1008, lat: 4.4, pietris: 0.22, bolovani: 0, stanca: 0, mal: 0.1 }, // desfundat, în lucru
  { de: 1186, lat: 4.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 1590, lat: 7, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 }, // parcarea și șoseaua
  { de: 1830, lat: 1.2, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.6 },
  { de: 1846, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 }, // pistele de role ale parcului
  { de: 1975, lat: 8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 },
  { de: 2085, lat: 5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 },
  { de: 2246, lat: 3.4, pietris: 0.3, bolovani: 0, stanca: 0, mal: 0.2 }, // aleea din pădure
  { de: 2620, lat: 4.4, pietris: 0.3, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 2740, lat: 4.2, pietris: 0.25, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 2828, lat: 4.2, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 2880, lat: 3, pietris: 0.35, bolovani: 0, stanca: 0, mal: 0.2 }, // malul stâng al lui Bon Nant
  { de: 2955, lat: 2, pietris: 0.5, bolovani: 0.1, stanca: 0, mal: 0.2, verde: 0.25 },
  { de: 3085, lat: 2.4, pietris: 0.35, bolovani: 0.03, stanca: 0, mal: 0.2 },
  { de: 3245, lat: 5, pietris: 0.35, bolovani: 0.03, stanca: 0, mal: 0.1 },
  { de: 3345, lat: 2.5, pietris: 0.35, bolovani: 0.03, stanca: 0, mal: 0.2 },
  { de: 3604, lat: 5.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 },
  { de: 3754, lat: 6, pietris: 0.5, bolovani: 0, stanca: 0, mal: 0.05 },
  { de: 3796, lat: 5.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 }, // drumul drept spre biserică
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-60, 676.5, 7.2, "asfalt"], [711, 748, 7.2, "asfalt"], [742, 1010, 4.6, "asfalt"], [1184, 1594, 4.4, "asfalt"], [1588, 1833, 7.2, "asfalt"], [1846, 1980, 4, "asfalt"], [1974, 2090, 9, "asfalt"], [2086, 2246, 5, "asfalt"], [2698, 2727, 5.4, "scandura"], [2826, 2857.5, 4.4, "asfalt"], [2879.5, 2886, 4.4, "asfalt"], [3604, 3756, 5.6, "asfalt"], [3796, 4090, 5.6, "asfalt"]];
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Les Contamines" }, { s: 694, nume: "Podul peste Nant d'Armancette" }, { s: 1100, nume: "Cătunele de sub pădure" }, { s: 1200, nume: "Marginea pădurii" }, { s: 1600, nume: "Parcarea de la capătul satului" }, { s: 2000, nume: "Parcul de schi fond" }, { s: 2715, nume: "Lacul de agrement" }, { s: 2866, nume: "Podul peste Bon Nant" }, { s: 3680, nume: "Parcarea de sus" }, { s: 4084, nume: "Notre-Dame de la Gorge" }];

/** aleile prin pădure: [de la, până la, câți arbori la 10 m] */
const PADURI: Reteta["codru"] = [[1782, 1835, 2], [1848, 1872, 3], [2282, 2390, 6], [2470, 2505, 3], [2545, 2605, 6], [3345, 3440, 3], [3455, 3560, 3]];
/** Copaci puși cu mâna: [de la, până la, din câți în câți metri, de la ce lateral, până la ce lateral, înălțimea cea mai mică, cea mai mare] */
const RANDURI: [number, number, number, number, number, number, number][] = [
  [1225, 1530, 3.4, 5.5, 13, 9, 17], // marginea pădurii, la stânga drumului care coboară
  [1260, 1340, 9, -6, -4.6, 3, 5], [1440, 1500, 9, -8, -5, 9, 15],
  [1615, 1690, 5, -24, -9, 9, 15], [2390, 2470, 7, -9, -4, 9, 16], [2505, 2545, 6, -9, -4.5, 9, 15], [2605, 2690, 9, -14, -6, 9, 16],
  [2884, 2960, 4, -9, -4.4, 9, 17], [2880, 3085, 7, 7, 12, 2.5, 5], [3020, 3110, 30, -5, -3.4, 8, 14], [3110, 3345, 7, 6, 10, 4, 10], [3205, 3240, 5, -8, -5, 7, 13], [3560, 3700, 5, 8, 13, 6, 12], [3610, 3680, 11, -13, -8, 8, 13],
  [3835, 4030, 9, 11, 24, 12, 21], [3940, 4030, 22, -11, -8, 11, 17],
];
const PUSI: Reteta["arbori"] = RANDURI.flatMap(([a, b, pas, l0, l1, h0, h1], k) => Array.from({ length: Math.floor((b - a) / pas) + 1 }, (_, i): Reteta["arbori"][number] => { const r = (n: number) => Math.abs(Math.sin((a + i * 7 + k) * n) * 43758.5453) % 1; return [a + i * pas + pas * 0.6 * r(12.9898), l0 + (l1 - l0) * r(78.233), h0 + (h1 - h0) * r(37.719)]; }));
/** zidul de bolovani de la răscrucea de unde urcă drumul cătunelor: trei rânduri, unul peste altul */
const ZID: Reteta["stanci"] = [0, 1, 2].flatMap((j) => Array.from({ length: 16 - 2 * j }, (_, i): Reteta["stanci"][number] => { const q = Math.abs(Math.sin(i * 5.17 + j * 3.3) * 971) % 1; return [716 + j * 2.4 + i * 2.5 + 0.6 * q, 6.2 + 1.25 * j + 0.3 * q, 1.5, 1.7 + 0.5 * q + 0.55 * j, 2.3 + 0.7 * q, 0.35]; }));

const sectiunea: Reteta = {
  id: "utmb-06", nume: "UTMB 6: Les Contamines – Notre-Dame de la Gorge", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 6",
  sensuri: [
    { nume: "Spre Notre-Dame de la Gorge", verb: "Spre Notre-Dame de la Gorge", bucata: "De la Les Contamines la Notre-Dame de la Gorge", capat: "Ai ajuns la Notre-Dame de la Gorge", rest: "Aici se termină secțiunea 6." },
    { nume: "Spre Les Contamines", verb: "Spre Les Contamines", bucata: "De la Notre-Dame de la Gorge la Les Contamines", capat: "Ai ajuns la Les Contamines", rest: "Aici începe secțiunea 6." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 4085, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130, rauLat: 2,
  inierbat: 0.4, lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e, padure: 1.35 }, pamantTon: [0.86, 0.9, 0.95], foioase: -260,
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  sus: [[-60, 4170, 1]], // peste tot: + = la stânga mersului
  punti: [[677, 712, 9.5, 0, "asfalt"], [2857, 2880, 4.6, 0, "asfalt"]],
  linii: [[-60, 660, 0, true], [719, 744, 0, true], [1600, 1828, 0, true], [-60, 676, -3.4, false], [1600, 1828, -3.3, false], [1980, 2084, -0.6, false]],
  curti: [
    [-60, 676, -6.3, -3.6, "asfalt"], [-60, 40, 3.6, 5, "asfalt"], [55, 130, 3.6, 7, "asfalt"], [270, 345, 3.6, 7, "asfalt"], [262, 300, -9.5, -6.3, "asfalt"], [325, 385, -8, -6.3, "asfalt"], [420, 452, 3.6, 9, "asfalt"], [500, 676, -8.5, -6.3, "asfalt"], [596, 676, 3.6, 8, "pietris"],
    [1030, 1045, 2.3, 6, "pietris"], [1108, 1130, -8, -2.2, "pavaj"], [1168, 1182, -8, -2.2, "pietris"], [1192, 1206, 2.2, 4.2, "asfalt"], [1535, 1560, -13, -2.2, "pietris"],
    [1562, 1612, 3.6, 17, "pietris"], [1562, 1650, -19, -3.6, "asfalt"], [2168, 2204, -11, -2.4, "pietris"], [2204, 2236, -18, -8, "pietris"], [2622, 2640, -9, -2, "pietris"], [2700, 2727, -11, -2.8, "pavaj"], [2728, 2776, 2, 9, "pietris"], [2786, 2812, -26, -5, "pavaj"],
    [3250, 3335, -9, -2.4, "pietris"], [3604, 3756, 2.8, 5.6, "beton"], [3604, 3730, -7, -2.8, "beton"], [3690, 3796, -34, -3, "pietris"], [3736, 3790, 3, 13, "pietris"], [3800, 4040, -4.7, -2.95, "pietris"], [4036, 4086, 2.8, 15, "asfalt"], [4040, 4082, -7, -2.8, "asfalt"],
  ],
  imprejmuiri: [
    [132, 262, -6.9, 1.15, "lemn"], [138, 178, 7.4, 1.3, "zid"], [214, 232, 5, 0.8, "zid"], [342, 352, -9, 1.1, "lemn"], [344, 372, 5.4, 1, "zid"], [408, 455, -6.8, 0.8, "zid"], [455, 512, 4.7, 2.4, "zid"],
    [2, 45, -7.2, 1.3, "viu"], [838, 862, -3.6, 1.8, "viu"], [872, 900, 3.6, 2.3, "viu"], [1016, 1032, 3.8, 1.7, "viu"], [1078, 1093, 3.4, 0.8, "zid"], [1076, 1088, -3.6, 2.2, "viu"], [1104, 1116, 3.6, 1.7, "viu"], [1184, 1200, -3.4, 1.1, "viu"], [1236, 1256, -3.6, 1.3, "viu"], [1330, 1346, -3.6, 1.7, "viu"], [1400, 1432, -3.3, 1.7, "lemn"],
    [1990, 2084, 6.4, 1.1, "sarma"], [2212, 2226, 4.2, 1, "lemn"], [2392, 2424, -2.9, 0.9, "lemn"], [2560, 2606, -2.9, 0.9, "lemn"], [2668, 2694, -3, 1, "lemn"], [2699, 2727, 2.9, 1.05, "lemn"], [2746, 2766, 2.6, 0.7, "lemn"], [2784, 2812, 2.9, 1, "lemn"], [2784, 2812, -3, 1, "lemn"], [2828, 2842, -3, 2, "viu"], [2842, 2856, 2.8, 1, "lemn"],
    [3334, 3342, 3.2, 1.3, "metal"], [3580, 3602, -2.6, 1.8, "metal"],
  ],
  felinare: [[24, 250, 45, -6.6], [300, 660, 60, -6.6], [2000, 2085, 40, -9]],
  casePuse: [
    // drumul cătunelor, pe stânga
    [838, 14, 13, 10, 2, "lemn"], [856, 9.5, 13, 8, 2, "lemn"], [875, 12, 10, 9, 2, "lemn"], [908, 15, 12, 9, 2, "lemn"], [930, 10, 11, 9, 3, "lemn"], [957, 18, 10, 8, 2, "lemn"], [990, 21, 10, 9, 2, "lemn"], [1026, 15, 13, 9, 2, "alb"],
    [1056, 11, 14, 10, 3, "crem"], [1076, 14, 10, 9, 3, "lemn"], [1097, 9.5, 11, 9, 2, "lemn"], [1119, 9.5, 10, 8, 2, "lemn"], [1138, 7, 6.4, 4, 1, "lemn"], [1160, 9.5, 12, 8, 2, "crem"], [1174, 11, 11, 9, 2, "alb"], [1187, 6.5, 6.4, 4, 1, "lemn"],
    // pe dreapta
    [916, -13, 12, 9, 1, "alb"], [971, -10.5, 11, 8, 2, "lemn"], [990, -7, 6.4, 4, 1, "lemn"], [1008, -11.5, 9, 8, 2, "lemn"], [1050, -15, 12, 9, 2, "alb"], [1076, -15, 11, 9, 2, "crem"], [1093, -7.4, 12, 8, 2, "lemn"], [1116, -12, 14, 8, 1, "crem"], [1136, -9.5, 9, 8, 2, "lemn"], [1154, -7.6, 15, 9, 2, "lemn"],
    [1222, -15, 10, 8, 2, "lemn"], [1246, -21, 12, 9, 2, "lemn"], [1285, -26, 12, 9, 2, "lemn"], [1335, -13, 11, 8, 1, "alb"], [1382, -20, 11, 9, 2, "lemn"], [1408, -13, 9, 7, 1, "lemn"], [1455, -15, 10, 8, 2, "lemn"], [1500, -36, 30, 13, 4, "lemn"], [1526, -6.6, 6.4, 4, 1, "lemn"], [1532.4, -6.6, 6.4, 4, 1, "lemn"], [1552, -40, 28, 13, 4, "lemn"],
    [1640, 17, 6.4, 4, 1, "lemn"], [1648, 17, 6.4, 4, 1, "lemn"], [2014, 10.5, 12, 8, 1, "lemn"], [2176, -6.5, 4, 4, 1, "lemn"], [3792, 9, 6, 4, 1, "lemn"],
  ],
  caseAltfel: [
    [119, { fel: -1 }], [120, { fel: -1 }], [121, { fel: -1 }], [104, { fel: 5 }], [70, { fel: -1 }], [34, { fel: -1 }], [64, { pereti: "piatra", acoperis: "ardezie" }], [68, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [60, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [12, { etaje: 1, pereti: "lemn" }], [27, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [31, { etaje: 1, pereti: "piatra" }],
    [14, { etaje: 2, pereti: "alb", acoperis: "maro" }], [16, { etaje: 3, pereti: "lemn", acoperis: "maro", fel: 0 }], [63, { etaje: 5, pereti: "lemn", acoperis: "maro" }], [82, { etaje: 4, pereti: "crem", acoperis: "maro", fel: 0 }], [62, { etaje: 2, pereti: "alb" }], [85, { etaje: 2, pereti: "alb" }], [50, { etaje: 3, pereti: "lemn", acoperis: "ardezie", fel: 0 }], [5, { etaje: 3, pereti: "lemn", acoperis: "maro" }],
    [46, { etaje: 2, pereti: "alb", acoperis: "maro" }], [19, { etaje: 1, pereti: "lemn" }], [11, { etaje: 2, pereti: "lemn" }], [80, { etaje: 3, pereti: "crem" }], [44, { etaje: 3, pereti: "alb", acoperis: "maro" }], [13, { etaje: 3, pereti: "lemn" }], [0, { etaje: 2, pereti: "crem", acoperis: "maro" }], [21, { etaje: 1, pereti: "gri" }], [65, { etaje: 1, pereti: "lemn" }], [72, { etaje: 2, pereti: "lemn" }], [23, { etaje: 1, pereti: "gri" }], [37, { etaje: 6, pereti: "lemn", acoperis: "maro", fel: 0 }], [54, { fel: 5 }],
    [77, { etaje: 4, pereti: "alb", acoperis: "maro" }], [3, { etaje: 1, pereti: "crem", acoperis: "maro" }], [48, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [96, { etaje: 2, pereti: "lemn" }],
    [117, { etaje: 1, pereti: "crem", acoperis: "ardezie" }], [118, { etaje: 1, pereti: "crem", acoperis: "ardezie" }], [115, { fel: 5 }], [98, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [116, { fel: 5 }], [89, { etaje: 1, pereti: "lemn" }], [94, { etaje: 1, pereti: "crem" }], [109, { pereti: "crem", acoperis: "ardezie" }],
  ],
  lacuri: [[150, 578, 47, 57]],
  oratorii: [[3826, -6.4], [3880, -6.4], [3932, -6.4], [3985, -6.4], [4030, -6.4]],
  lanturi: [], periculoase: [], hauri: [], stanci: [...ZID, [2230, -4, 1.6, 0.8, 1.9, 0.3], [2235, -4.6, 1.2, 0.7, 1.4, 0.3], [2244, 3.6, 1.3, 1.1, 1.3, 0.3]], marcaje: [], pereti: [],
  stalpi: [[1200, 4, [["Notre-Dame de la Gorge", "", 0], ["Les Contamines", "", 180]]], [1836, 2, [["Notre-Dame de la Gorge", "", 0]]], [2634, 5, [["Notre-Dame de la Gorge", "", 0], ["Les Contamines", "", 180]]], [3795, -4.2, [["Notre-Dame de la Gorge", "", 0], ["Les Contamines", "", 180]]]],
  harti: [[1210, 5, 1200], [1372, -4, 1362], [2292, -3.2, 2282], [2700, -4.5, 2690]],
  arbori: PUSI, codru: PADURI,
  fete: [...PADURI.map(([a, b]): Reteta["fete"][number] => [a, b, -23, 23, "iarba", 0.85]), [660, 714, 5.5, 40, "grohotis", 1], [672, 714, -36, -5.5, "grohotis", 1]],
  plante: PADURI.slice(1).flatMap(([a, b]): Reteta["plante"] => [[a, b, "brusture", 2.5, 1.2, 6], [a, b, "brusture", 2.5, -6, -1.2], [a, b, "feriga", 1.5, 2, 9], [a, b, "feriga", 1.5, -9, -2]]), fiare: [], scari: [], busteni: [], cioturi: [], radacini: [],
  iarba: [[-60, 740, 0.4, 0, 0], [744, 1200, 0.5, 0.15, 0.1], [1200, 1560, 0.7, 0.3, 0.2], [1560, 1832, 0.5, 0.15, 0.05], [1846, 2246, 0.45, 0.2, 0.1], [2246, 2700, 0.7, 0.2, 0.2], [2700, 2880, 0.3, 0, 0], [2880, 3600, 0.9, 0.4, 0.4], [3600, 4090, 0.35, 0.1, 0]],
};
export default sectiunea;
