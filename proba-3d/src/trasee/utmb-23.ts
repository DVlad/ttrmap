// UTMB, secțiunea 23: Praz-de-Fort – Champex-Lac. Metrii sunt de la Praz-de-Fort (s = 0). Secunda din film ↔ metrul: repere (răscruci, case, poduri, serpentine) și altitudinea scrisă pe imagine (cu 8–10 m peste relief).
// Linia diferă de cea comună înainte de Issert și de la popasul din pădure până aproape de șosea (vezi date/utmb-23.py), de aceea secțiunea are 5896 m.
// Aici laterala se scrie după mers: + la dreapta, − la stânga; `pe` o întoarce cum o cere motorul (+ spre munte).
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[18500, -175], [18536, -60], [18557, 0], [18572, 50], [18582, 75], [18594, 112], [18632, 246], [18740, 592], [18756, 650], [18776, 718], [18786, 748], [18821, 857], [18836, 905], [18851, 945], [18872, 1013], [18938, 1208], [19004, 1385], [19022, 1441], [19052, 1522], [19087, 1616], [19122, 1722], [19142, 1788], [19155, 1836], [19180, 1910], [19200, 1965], [19248, 2107], [19304, 2213], [19370, 2304], [19424, 2375], [19496, 2470], [19592, 2580], [19688, 2692], [19724, 2775], [19772, 2842], [19844, 2938], [19916, 3040], [19964, 3110], [20048, 3272], [20060, 3290], [20132, 3385], [20156, 3410], [20204, 3472], [20300, 3595], [20348, 3660], [20420, 3760], [20456, 3812], [20540, 3930], [20564, 3990], [20600, 4060], [20648, 4155], [20672, 4215], [20732, 4312], [20756, 4350], [20780, 4396], [20812, 4412], [20850, 4478], [20898, 4568], [20913, 4590], [20939, 4628], [20974, 4662], [21012, 4708], [21046, 4738], [21063, 4756], [21100, 4806], [21116, 4830], [21140, 4872], [21176, 4934], [21206, 4986], [21248, 5046], [21296, 5120], [21348, 5230], [21372, 5272], [21404, 5330], [21440, 5394], [21452, 5418], [21476, 5462], [21524, 5542], [21560, 5600], [21621, 5695], [21653, 5748], [21677, 5798], [21685, 5818], [21698, 5850], [21707, 5876], [21713, 5894]];
/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1); între 4404 și 4756 sunt serpentinele */
const SUS: Reteta["sus"] = [[-60, 1795, -1], [1795, 4404, 1], [4404, 4570, -1], [4570, 4590, 1], [4590, 4628, -1], [4628, 4662, 1], [4662, 4708, -1], [4708, 4738, 1], [4738, 4756, -1], [4756, 5436, 1], [5436, 5702, -1], [5702, 5980, 1]];
const pe = (s: number, d: number) => +(d * -(SUS.find(([a, b]) => s >= a && s < b)?.[2] ?? 1)).toFixed(2);
/** o fâșie de la `d0` la `d1`, după mers */
const intre2 = (s: number, d0: number, d1: number): [number, number] => { const u = pe(s, d0), v = pe(s, d1); return u < v ? [u, v] : [v, u]; };
/** sorți care ies mereu la fel */
let samanta = 23; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();

const BUCATI: Reteta["bucati"] = [
  // Praz-de-Fort: ulița, șoseaua cu podul, apoi drumul asfaltat prin fânețe
  { de: -40, lat: 3.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 44, lat: 5.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 112, lat: 3.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 160, lat: 2.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // Les Arlaches
  { de: 712, lat: 3.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 1000, lat: 2.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.15 },
  // răscrucea cu moloz, apoi drumul alb de pietriș
  { de: 1196, lat: 4.2, pietris: 0.6, bolovani: 0.03, stanca: 0, mal: 0.2 },
  { de: 1240, lat: 2.6, pietris: 0.35, bolovani: 0, stanca: 0, mal: 0.2 },
  // cărarea de sub taluz
  { de: 1446, lat: 1.7, pietris: 0.12, bolovani: 0, stanca: 0, mal: 0.15, verde: 0.55 },
  { de: 1490, lat: 1.2, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0.2, verde: 0.2 },
  { de: 1612, lat: 2.8, pietris: 0.4, bolovani: 0, stanca: 0, mal: 0.15 },
  // Issert
  { de: 1752, lat: 3.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 1836, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 2004, lat: 0.9, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0.05 },
  { de: 2106, lat: 3, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // drumul pietros
  { de: 2208, lat: 2.5, pietris: 0.7, bolovani: 0.08, stanca: 0, mal: 0.25, verde: 0.2 },
  { de: 2236, lat: 2.4, pietris: 0.85, bolovani: 0.14, stanca: 0, mal: 0.3 },
  // cărarea prin pășune
  { de: 2302, lat: 1, pietris: 0.12, bolovani: 0.02, stanca: 0, mal: 0.4 },
  { de: 2466, lat: 0.9, pietris: 0.08, bolovani: 0.02, stanca: 0, mal: 0.5 },
  { de: 2552, lat: 1.7, pietris: 0.12, bolovani: 0.05, stanca: 0, mal: 0.44 },
  { de: 2655, lat: 1.5, pietris: 0.4, bolovani: 0.35, stanca: 0.05, mal: 0.39 },
  // drumul forestier
  { de: 2690, lat: 2.6, pietris: 0.45, bolovani: 0.04, stanca: 0, mal: 0.33 },
  { de: 2790, lat: 2.8, pietris: 0.4, bolovani: 0.01, stanca: 0, mal: 0.33 },
  { de: 3128, lat: 1.1, pietris: 0.15, bolovani: 0.02, stanca: 0, mal: 0.22 },
  // dincolo de punte
  { de: 3288, lat: 1.7, pietris: 0.25, bolovani: 0.04, stanca: 0, mal: 0.44 },
  { de: 3385, lat: 2.4, pietris: 0.2, bolovani: 0.02, stanca: 0, mal: 0.33 },
  { de: 3430, lat: 1.5, pietris: 0.12, bolovani: 0.03, stanca: 0, mal: 0.5 },
  { de: 3700, lat: 1.3, pietris: 0.12, bolovani: 0.03, stanca: 0, mal: 0.5 },
  { de: 4030, lat: 1, pietris: 0.08, bolovani: 0.02, stanca: 0, mal: 0.33 },
  { de: 4200, lat: 1, pietris: 0.06, bolovani: 0.01, stanca: 0, mal: 0.33 },
  // popasul, apoi serpentinele
  { de: 4384, lat: 2.4, pietris: 0.1, bolovani: 0.02, stanca: 0, mal: 0.28 },
  { de: 4412, lat: 1.3, pietris: 0.12, bolovani: 0.04, stanca: 0, mal: 0.44 },
  { de: 4600, lat: 1.3, pietris: 0.25, bolovani: 0.1, stanca: 0, mal: 0.5 },
  { de: 4690, lat: 1.3, pietris: 0.45, bolovani: 0.3, stanca: 0.05, mal: 0.39 },
  { de: 4760, lat: 1.7, pietris: 0.15, bolovani: 0.08, stanca: 0.03, mal: 0.28 },
  { de: 4840, lat: 1.3, pietris: 0.15, bolovani: 0.08, stanca: 0.05, mal: 0.28 },
  { de: 5010, lat: 1.1, pietris: 0.2, bolovani: 0.12, stanca: 0.05, mal: 0.33 },
  { de: 5262, lat: 2.3, pietris: 0.3, bolovani: 0.05, stanca: 0, mal: 0.22 },
  { de: 5318, lat: 1.1, pietris: 0.12, bolovani: 0.03, stanca: 0, mal: 0.2, verde: 0.05 },
  { de: 5374, lat: 2.6, pietris: 0.6, bolovani: 0, stanca: 0, mal: 0.2 },
  // pe lângă șosea
  { de: 5410, lat: 5, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 5452, lat: 1.2, pietris: 0.3, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.3 },
  { de: 5492, lat: 2.2, pietris: 0.65, bolovani: 0.03, stanca: 0, mal: 0.3 },
  { de: 5556, lat: 1, pietris: 0.08, bolovani: 0, stanca: 0, mal: 0.4 },
  { de: 5588, lat: 1.5, pietris: 0.12, bolovani: 0.06, stanca: 0.03, mal: 0.6 },
  { de: 5704, lat: 2.3, pietris: 0.35, bolovani: 0.05, stanca: 0, mal: 0.4, verde: 0.15 },
  { de: 5760, lat: 2.5, pietris: 0.55, bolovani: 0.05, stanca: 0, mal: 0.3 },
  // drumul asfaltat și parcarea nepavată de la capăt
  { de: 5800, lat: 3.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 },
  { de: 5852, lat: 4.6, pietris: 0.6, bolovani: 0, stanca: 0, mal: 0 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, 44, 3.8, "asfalt"], [44, 112, 6, "asfalt"], [112, 160, 3.6, "asfalt"], [160, 712, 3, "asfalt"], [712, 1000, 3.6, "asfalt"], [1000, 1196, 2.8, "asfalt"], [1752, 1787, 3.6, "asfalt"], [1804, 1836, 3.8, "asfalt"], [1836, 2004, 6.4, "asfalt"], [2106, 2208, 3.2, "asfalt"], [5410, 5452, 5.4, "asfalt"], [5800, 5850, 3.5, "asfalt"]];
const CURTI: Reteta["curti"] = ([
  // Praz-de-Fort: curțile dintre hambare, trotuarul podului
  [-40, -28, -6, -1.8, "asfalt"], [-6, 14, 1.8, 5, "asfalt"], [28, 44, -4, -1.8, "asfalt"], [46, 56, 2.8, 7, "asfalt"], [56, 110, -4, -2.9, "beton"], [108, 130, 1.8, 7, "asfalt"], [112, 130, -4, -1.8, "asfalt"],
  // Les Arlaches
  [716, 742, -11, -1.8, "asfalt"], [740, 752, 1.8, 6, "asfalt"], [776, 786, 1.8, 6, "asfalt"], [806, 820, 1.8, 6, "asfalt"], [840, 866, 1.8, 6, "asfalt"], [858, 884, -4, -1.8, "asfalt"], [918, 930, -8, -1.8, "asfalt"],
  // Issert: piața de lângă pod, trotuarul din dreapta, parcările din stânga
  [1756, 1784, -4, -1.8, "asfalt"], [1806, 1834, -4.6, -1.9, "asfalt"], [1838, 1846, -20, -3.2, "asfalt"], [1838, 1975, 3.2, 4.7, "beton"], [1846, 1912, -6.5, -3.2, "asfalt"], [1912, 2000, -8.5, -3.2, "asfalt"], [1926, 1950, 4.7, 12, "asfalt"], [1975, 2004, 3.2, 8, "asfalt"], [2004, 2106, 0.7, 6.9, "asfalt"],
  // răscrucea de deasupra stațiunii: șoseaua din stânga, locul de parcare din dreapta
  [5410, 5452, 2.7, 13, "pietris"], [5410, 5440, -7, -2.7, "asfalt"], [5440, 5452, -7.5, -2.7, "asfalt"], [5452, 5494, -8, -1.4, "asfalt"], [5494, 5512, -9.5, -3, "asfalt"], [5512, 5530, -12, -5.6, "asfalt"], [5530, 5548, -18, -11.5, "asfalt"], [5548, 5572, -17, -10.5, "asfalt"], [5572, 5600, -20, -13.5, "asfalt"],
  // capătul: curtea casei cenușii, apoi parcarea mare, de pietriș, din stânga
  [5798, 5812, 1.8, 7, "pietris"], [5852, 5862, -12, -1.6, "pietris"], [5862, 5876, -24, -1.6, "pietris"], [5876, 5900, -52, -1.6, "pietris"], [5900, 5930, -46, -1.6, "pietris"], [5866, 5912, 1.6, 6, "pietris"],
] as const).map(([a, b, d0, d1, fel]) => [a, b, ...intre2(a, d0, d1), fel]);
const LINII: Reteta["linii"] = ([[46, 110, -2.7, false], [58, 110, 0, true], [1846, 2000, 3, false], [1840, 2000, 0, true], [1846, 1910, -3, false], [2004, 2106, 1, false], [2004, 2106, 3.8, true], [5412, 5450, 2.6, true], [5454, 5494, -1.7, false], [5454, 5494, -7.7, false], [5496, 5510, -3.3, false]] as [number, number, number, boolean][]).map(([a, b, d, r]) => [a, b, pe(a, d), r]);
/** garduri, ziduri, balustrade: laterala după mers */
const IMPREJMUIRI: Reteta["imprejmuiri"] = ([
  [-40, -30, 1.9, 0.9, "zid"], [8, 26, -4.6, 1.1, "lemn"], [-6, 10, 5.4, 0.8, "viu"], [84, 112, -4.2, 1, "metal"], [124, 176, -2.6, 0.9, "sarma"], [170, 200, 3.4, 0.9, "sarma"],
  [632, 646, 7, 0.5, "beton"], [676, 696, 3.4, 1.7, "viu"], [700, 716, 3.2, 1, "lemn"], [702, 718, -3, 0.9, "lemn"], [750, 764, -3, 1, "lemn"], [828, 838, 3, 0.7, "zid"],
  // zidurile de sprijin de la ieșirea din Les Arlaches
  [896, 926, 2.4, 1.2, "zid"], [938, 962, 2.5, 1.4, "zid"], [968, 1000, 2.2, 0.8, "zid"],
  // zidul de piatră seacă de sub taluz
  [1512, 1562, 2.1, 1.7, "zid"], [1590, 1602, 2.2, 1.1, "zid"],
  [1722, 1738, -3.2, 1, "lemn"], [1744, 1756, -3, 0.9, "lemn"], [1776, 1786, -4, 1, "metal"], [1808, 1824, 2.6, 0.9, "lemn"], [1912, 1926, 5.2, 0.6, "beton"],
  // gardul electric al pășunii
  [2380, 2470, 3.2, 0.9, "sarma"], [2425, 2465, -5, 0.9, "sarma"],
  [3390, 3426, 7.4, 1, "lemn"], [3942, 3984, 1.3, 1, "lemn"], [4180, 4384, 5.5, 0.9, "sarma"],
  // zidul scund de la popas, pe care stau drumeții
  [4386, 4397, -1.5, 0.75, "zid"],
  [5374, 5402, -3.6, 1.2, "zid"], [5494, 5500, -3.2, 0.9, "beton"], [5766, 5790, 1.9, 0.35, "lemn"], [5826, 5846, 9.5, 1.4, "beton"],
] as [number, number, number, number, "zid"][]).map(([a, b, d, h, fel]) => [a, b, pe(a, d), h, fel]);
/** casele de pe hartă, după film: H = hambar de bârne înnegrite, pe soclu de piatră */
const H = (etaje: number) => ({ etaje, pereti: "hambar", acoperis: "ardezie" }) as const;
const CASE: Reteta["caseAltfel"] = [
  // Praz-de-Fort
  [31, H(2)], [35, H(2)], [56, { etaje: 2, pereti: "crem", acoperis: "ardezie" }], [55, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [32, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [34, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [30, H(2)], [58, H(1)], [61, H(1)], [57, H(1)], [59, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [60, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [54, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [17, H(1)], [18, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [49, { etaje: 4, pereti: "piatra", acoperis: "ardezie" }], [50, { etaje: 2, pereti: "lemn" }], [51, H(2)],
  [22, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [21, { etaje: 2, pereti: "alb" }], [19, { etaje: 4, pereti: "alb", acoperis: "ardezie" }], [20, H(2)], [44, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [43, H(1)], [48, { etaje: 1, pereti: "alb", acoperis: "ardezie" }], [47, H(3)], [42, { etaje: 2, pereti: "lemn" }], [45, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [46, { etaje: 2, pereti: "lemn", acoperis: "maro" }],
  // Les Arlaches
  [2, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [69, { etaje: 2, pereti: "alb", acoperis: "maro" }], [4, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [5, H(1)], [6, { etaje: 1, pereti: "lemn" }], [8, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [67, H(1)], [7, H(2)], [9, H(3)], [68, H(1)], [10, H(2)], [14, H(2)], [12, { etaje: 3, pereti: "piatra", acoperis: "maro" }], [11, H(1)], [13, H(1)], [70, H(2)],
  [73, { etaje: 1, pereti: "lemn" }], [71, H(1)], [72, H(1)], [76, { etaje: 2, pereti: "crem", acoperis: "ardezie" }], [77, H(2)], [75, { etaje: 2, pereti: "crem", acoperis: "ardezie" }], [74, { etaje: 1, pereti: "gri" }], [78, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [79, H(1)], [80, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [81, H(2)], [85, H(2)], [86, H(1)], [84, H(1)], [83, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [87, { etaje: 2, pereti: "crem", acoperis: "ardezie" }], [91, H(2)], [92, H(1)], [82, H(1)], [88, H(2)], [89, { etaje: 4, pereti: "gri", acoperis: "ardezie" }], [93, { etaje: 3, pereti: "lemn" }], [90, H(1)],
  // Issert
  [120, H(2)], [121, H(1)], [122, H(1)], [104, H(1)], [129, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [123, { etaje: 2, pereti: "gri", acoperis: "ardezie" }], [130, H(2)], [103, { etaje: 2, pereti: "gri", acoperis: "ardezie" }], [125, H(2)], [124, H(2)], [126, { etaje: 2, pereti: "alb" }], [128, H(2)], [131, H(1)], [96, { etaje: 3, pereti: "alb", acoperis: "maro" }], [97, H(2)], [98, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [99, { etaje: 3, pereti: "lemn", acoperis: "ardezie" }], [100, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [101, { etaje: 3, pereti: "lemn", acoperis: "ardezie" }], [102, H(1)],
  // cabanele de sub popas, casele de la Champex-Lac
  [159, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [160, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [158, { etaje: 3, pereti: "lemn", acoperis: "maro" }], [146, { etaje: 3, pereti: "lemn", acoperis: "maro" }], [148, { etaje: 2, pereti: "lemn" }], [147, { etaje: 2, pereti: "lemn" }], [144, { etaje: 2, pereti: "lemn" }], [161, { etaje: 1, pereti: "crem", acoperis: "maro", fel: 0 }],
  [136, { etaje: 2, pereti: "lemn" }], [134, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [157, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [137, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [133, { etaje: 3, pereti: "alb", acoperis: "maro" }], [154, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [153, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [132, { etaje: 3, pereti: "lemn", acoperis: "maro" }], [155, { etaje: 2, pereti: "lemn" }], [151, { etaje: 2, pereti: "lemn" }],
];
/** case care nu sunt pe hartă, puse din ochi după film: [s, laterala după mers, lungime, lățime, etaje, pereți, rotire] */
const CASE_PUSE: Reteta["casePuse"] = ([
  [784, 12, 10, 9, 2, "piatra", 90], [798, 6.6, 11, 7.5, 2, "hambar"], [800, -7, 12, 7.5, 2, "lemn"],
  // șirul de hambare de la șoseaua din Issert
  [1866, 9.6, 15, 8, 2, "hambar"], [1846, -13, 12, 8, 2, "crem"], [1866, -15, 9, 9, 2, "hambar"], [1882, 9.4, 11, 7.5, 2, "hambar"], [1938, 9, 6.5, 3.4, 1, "hambar"], [1960, 11, 12, 10, 3, "roz", 90], [1973, 10.5, 9, 8, 2, "hambar"], [2020, 16, 8, 6, 1, "hambar"],
  // baraca de șantier de la marginea parcării
  [5862, -10, 9, 3, 1, "roz"],
] as [number, number, number, number, number, "hambar", number?][]).map(([s, d, ...r]) => [s, pe(s, d), ...r]);
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Praz-de-Fort" }, { s: 70, nume: "Podul peste Dranse de Ferret" }, { s: 250, nume: "Fânețele" }, { s: 725, nume: "Les Arlaches" }, { s: 1208, nume: "Răscrucea din deal" }, { s: 1535, nume: "Zidul de piatră seacă" }, { s: 1796, nume: "Podul de la Issert" }, { s: 1880, nume: "Issert" }, { s: 2107, nume: "Începe urcușul" }, { s: 2375, nume: "Pășunea de deasupra văii" }, { s: 2552, nume: "Pădurea de mesteceni" }, { s: 2778, nume: "Drumul forestier" }, { s: 3110, nume: "Cotul cu stâncă" }, { s: 3278, nume: "Puntea din pădure" }, { s: 3408, nume: "Platforma cu masă" }, { s: 3475, nume: "Poteca sculpturilor" }, { s: 4215, nume: "Poiana cu vedere" }, { s: 4394, nume: "Popasul cu zid" }, { s: 4570, nume: "Serpentinele" }, { s: 4826, nume: "Stânca cea mare" }, { s: 5330, nume: "Drumul înierbat" }, { s: 5430, nume: "Șoseaua Champex-Lac" }, { s: 5702, nume: "Cotul de sub case" }, { s: 5876, nume: "Champex-Lac, parcarea" }];
const PUNTI: Reteta["punti"] = [[57, 82, 6.6, 0, "asfalt"], [1787, 1804, 3.4, 0, "lemn"], [3271, 3285, 1.4, 0, "lemn"]];

/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?, ("muschi" | "neted")?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.5, fel]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 1.2 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4, fel]; }));
/** stâncile mari văzute în film: [s, laterala după mers, lat, înalt, lung, îngropat, felul] */
const MARI = ([[672, 26, 3, 2, 4, 0.5], [1706, -9, 3.6, 2.2, 6, 0.5], [2374, -4.2, 2.6, 2.2, 3, 0.5], [2404, 3, 1.6, 1.1, 2.4, 0.4], [2706, -2.7, 1.1, 0.8, 1.4, 0.3], [2700, 2.8, 1.2, 0.9, 1.6, 0.3, "muschi"], [2733, -3, 1.7, 1.2, 2.4, 0.4], [2768, -4.4, 2.2, 1.3, 3.4, 0.4], [3110, -4.6, 3, 3.2, 7, 0.7], [3124, -3.4, 2.4, 3, 6, 0.6], [4326, 2.4, 1.2, 1.1, 1.5, 0.3], [5078, -3.6, 3, 3.4, 5, 0.6], [5118, -2.8, 2, 1.7, 2.6, 0.4], [5138, -3.4, 2.2, 1.7, 3, 0.5, "muschi"], [4866, 3.2, 2.4, 2.1, 6, 0.4, "muschi"], [4873, 3.4, 2.6, 2.2, 4, 0.4, "muschi"], [5126, 1.4, 1, 0.35, 1.4, 0.2, "neted"], [5366, 3.6, 1.3, 0.8, 2, 0.3]] as [number, number, number, number, number, number, ("muschi" | "neted")?][]).map(([s, d, ...r]): Stanca => [s, pe(s, d), ...r]);
const STANCI: Reteta["stanci"] = [...MARI, ...camp([
  [2300, 2330, -6, -2, 6, 0.4, 1.2], [2395, 2450, 1.5, 7, 16, 0.3, 1.1], [2655, 2690, -4, 4, 22, 0.25, 0.8], [2690, 2790, 2, 4, 16, 0.2, 0.7], [3288, 3320, -6, -1.4, 14, 0.2, 0.6], [3640, 3670, -4, -1.2, 9, 0.3, 0.8], [3930, 3960, -4, -1.4, 7, 0.3, 0.8],
  // blocurile de sub stânca cea mare
  [4690, 4712, -10, 12, 46, 0.3, 1.2, 0.6], [4712, 4756, 1.3, 10, 34, 0.25, 0.9], [4712, 4760, -9, -1.3, 20, 0.3, 1, 0.5, "muschi"],
  [4830, 4870, 1.5, 9, 26, 0.3, 1.1], [4876, 4900, 1.3, 5, 14, 0.3, 0.8], [5040, 5140, -5, -1.3, 30, 0.25, 1], [5040, 5140, 1.3, 4, 24, 0.2, 0.6], [5140, 5260, -5, -1.3, 14, 0.3, 0.9, 0.5, "muschi"], [5340, 5374, 1.6, 5, 10, 0.3, 1],
  // movila de moloz de la răscrucea din deal, grămada de bolovani de lângă drum
  [1200, 1216, -8, -3.4, 60, 0.25, 0.8, 0.8], [5788, 5800, -4.6, -1.9, 34, 0.4, 0.9, 0.9], [5752, 5762, -4.2, -2.4, 12, 0.3, 0.6], [5552, 5558, 3, 6, 10, 0.3, 0.8],
])];
const FETE: Reteta["fete"] = ([
  // peretele de moloz din deal, zidurile de pământ scurmat de deasupra potecii
  [1196, 1222, -9, 6, "grohotis", 0.9], [2300, 2316, -5, -1, "pamant", 0.6], [2560, 2582, -3.4, -0.6, "pamant", 0.5], [2604, 2650, -3, -0.6, "pamant", 0.5], [3108, 3132, -5, -1, "galben", 0.5], [3290, 3308, -5, -0.9, "grohotis", 0.4], [3322, 3372, -3, -0.8, "pamant", 0.5], [3388, 3426, -4, 8, "pamant", 0.5],
  [3446, 3480, -2.6, -0.7, "pamant", 0.5], [3512, 3560, -3, -0.7, "pamant", 0.5], [3590, 3640, -2.4, -0.7, "pamant", 0.5], [3746, 3800, -2.8, -0.7, "pamant", 0.5], [3830, 3880, -2.4, -0.7, "pamant", 0.5], [3910, 3970, -3, -0.7, "pamant", 0.55], [4384, 4412, -6, 4, "pamant", 0.6],
  [4540, 4568, 0.7, 4, "pamant", 0.6], [4572, 4590, -4, -0.7, "pamant", 0.7], [4592, 4612, 0.7, 4, "pamant", 0.6], [4612, 4628, -3, 3, "grohotis", 0.5], [4630, 4660, -5, -0.7, "grohotis", 0.35], [4630, 4664, -6, -0.7, "pamant", 0.5], [4664, 4692, 0.7, 7, "pamant", 0.9], [4692, 4714, -8, 9, "grohotis", 0.5], [4714, 4740, 0, 6, "grohotis", 0.35], [4692, 4712, 1, 12, "pamant", 0.5], [4740, 4756, -3, 4, "pamant", 0.5],
  [4796, 4846, -2, 16, "pamant", 0.7], [5040, 5130, -1.4, 3, "grohotis", 0.45],
  // taluzul galben de lângă atelierul de lut
  [5496, 5514, 1, 5, "galben", 0.5], [5514, 5554, 1.1, 11, "galben", 1],
  // iarbă sub copaci, pe marginea drumului forestier
  [4196, 4386, 0.8, 34, "iarba", 1], [4196, 4384, -7, -0.8, "iarba", 0.7], [2470, 2790, -9, -0.8, "iarba", 0.8], [2470, 2790, 0.8, 8, "iarba", 0.6], [2790, 3110, -9, -1.6, "iarba", 0.9], [2790, 3110, 1.6, 9, "iarba", 0.8], [3130, 3270, -8, 9, "iarba", 1], [4040, 4200, -8, 8, "iarba", 0.7], [4920, 5030, -10, 10, "iarba", 0.7], [5264, 5400, -10, 10, "iarba", 1], [5704, 5800, -9, 9, "iarba", 0.9],
] as const).map(([a, b, d0, d1, fel, tare]) => [a, b, ...intre2((a + b) / 2, d0, d1), fel, tare]);

const ARBORI: Reteta["arbori"] = ([
  [22, -3.6, 4], [118, -6, 5], [152, -5, 9], [160, -6, 8], [586, -14, 6], [652, -7, 5], [664, -9, 5], [912, -9, 11], [1236, 4.5, 8], [1244, 6, 10], [1206, -7, 14], [1214, -9, 13], [1462, -3, 9], [1470, -4, 8], [1484, 3, 7], [1508, 3.6, 8], [1562, 3.4, 10], [1570, 4, 9], [1548, -3.6, 5], [1588, 3.2, 9], [1650, 5, 11], [1656, 6, 13], [1664, 5, 12], [2020, 13, 11], [2034, 13, 12], [2046, 12, 13],
  [2218, 5, 4], [2262, 13, 11], [2274, 15, 10], [2292, 4, 6], [2300, 3.4, 5], [2312, 3, 5], [2322, 4, 5], [2348, 9, 12], [2356, 10, 11], [2364, 11, 13], [2396, 8, 8],
  [2724, 2.6, 17], [2696, -2.2, 18], [2742, -2.6, 16], [3416, 5, 12], [3422, 3.4, 17], [3338, 2.4, 18],
  // molizii și pinii bătrâni de pe marginea potecii
  [3528, 2.2, 21], [3566, 2, 22], [3608, 1.9, 23], [3644, -2.6, 22], [3652, -3, 23], [3670, 2.4, 20], [3682, -2.4, 21], [3750, -3, 20], [3790, 2, 22], [3806, 2.2, 21], [3846, 2.4, 20], [3862, 2.6, 21], [4330, 1.9, 20], [4362, 2, 16], [4400, -4.8, 21], [4406, 3.2, 20], [4428, -1.9, 21], [4440, 1.9, 22], [4452, -1.8, 20], [4470, 1.8, 21], [4512, 2.1, 20], [4530, -1.9, 21],
  [4770, -2.4, 20], [4786, 2.2, 21], [4800, 2, 22], [4808, 3, 21], [4814, 2, 20], [4824, -2.6, 22], [4832, -2.4, 21], [4884, 1.9, 21], [4898, -1.9, 22], [4914, 2, 20], [4930, 1.9, 21], [4948, -2, 20], [4958, 2, 19], [5000, -2, 21], [5088, 2, 20], [5136, 1.8, 22], [5170, -1.9, 21], [5210, 2, 20], [5246, 2, 19], [5398, 4, 15], [5402, 5, 14],
  [5444, 14, 13], [5450, 13, 11], [5470, 6, 12], [5478, 7, 13], [5486, 5.5, 11], [5494, 5, 9], [5502, 6, 10], [5594, -2.2, 19], [5612, -2, 20], [5630, 2.4, 20], [5642, -2, 19], [5660, 2.2, 20],
  // la capăt: pinii din stânga drumului, cei doi de la intrarea în parcare, perdeaua din spatele ei
  [5790, -5, 11], [5806, -8, 12], [5812, -10, 13], [5822, -9, 12], [5830, -11, 13], [5838, -5, 9], [5848, -7, 8], [5862, 4, 16], [5868, 6, 17], [5828, 9, 9],
] as [number, number, number][]).map(([s, d, h]) => [s, pe(s, d), h]);
const CODRU: Reteta["codru"] = [[2470, 2690, 3], [2690, 2790, 2.4], [2790, 3110, 2.2], [3130, 3262, 1.2], [3300, 3390, 3], [3430, 3680, 3], [3680, 4035, 3], [4035, 4190, 1.6], [4412, 4690, 4], [4712, 5020, 3.6], [5040, 5260, 2.8], [5262, 5320, 2], [5560, 5700, 3.6], [5704, 5790, 1.6]];
const PLANTE: Reteta["plante"] = ([[1486, 1600, 1, 4], [2470, 2560, -5, -0.7], [2470, 2560, 0.7, 4], [2790, 3110, -5.5, -1.6], [2790, 3110, 1.7, 5], [3132, 3268, -5, -0.7], [3132, 3268, 0.7, 6], [4050, 4180, -4, -0.7], [4050, 4180, 0.7, 4], [4960, 5040, -5, -0.8], [4960, 5040, 0.8, 5], [5264, 5330, -5, -1.4], [5264, 5330, 1.4, 5], [5704, 5790, -5, -1.4]] as const).flatMap(([a, b, d0, d1]): NonNullable<Reteta["plante"]> => { const [u, v] = intre2(a, d0, d1); return [[a, b, "brusture", 0.8, u, v], [a, b, "feriga", 0.7, u, v]]; });
/** tufișuri de foioase: [de la, până la, laterala de la, până la, câte, raza de la, până la, înălțimea față de rază] */
const TUFE: Reteta["tufe"] = ([
  [16, 34, -6, -4, 5, 0.6, 1, 1.2], [84, 112, -8, -4.6, 14, 1, 1.8, 1.2], [1480, 1512, 1.8, 5, 16, 0.6, 1.2, 1], [1512, 1564, 3.2, 7, 22, 0.7, 1.5, 0.9], [1562, 1612, 2, 6, 26, 0.8, 1.6, 1.2], [1622, 1662, 2.4, 6, 18, 0.8, 1.5, 1.2], [1600, 1720, -9, -4, 14, 0.8, 1.6, 1.1], [1806, 1826, 3, 4.4, 5, 0.5, 0.9, 1],
  [2214, 2302, -6, -2, 44, 0.8, 1.8, 1.2], [2286, 2330, 1.6, 6, 16, 0.7, 1.5, 1.2], [2440, 2552, -6, -1.6, 40, 0.7, 1.5, 1.1], [2440, 2690, 1.6, 6, 70, 0.7, 1.6, 1.2], [2790, 3110, -7, -2.8, 90, 0.8, 1.8, 1.1], [2790, 3110, 2.4, 7, 100, 0.9, 2, 1.3], [3130, 3268, -6, -1.4, 56, 0.8, 1.7, 1.4], [3130, 3268, 1.8, 10, 70, 0.9, 1.9, 1.1], [3288, 3330, 1.8, 6, 20, 0.8, 1.7, 1.2],
  [4030, 4200, -6, -1.4, 46, 0.8, 1.7, 1.2], [4030, 4180, 1.6, 6, 40, 0.8, 1.7, 1.2], [4200, 4300, -6, -1.6, 34, 0.7, 1.5, 1.1], [4215, 4300, 1.6, 5, 9, 0.6, 1.3, 1.2], [4940, 5060, 1.6, 6, 40, 0.7, 1.5, 1.1], [5060, 5150, -6, -1.8, 26, 0.7, 1.5, 1.1], [5262, 5330, -6, -2, 26, 0.8, 1.8, 1.3], [5262, 5330, 2, 6, 24, 0.8, 1.8, 1.3], [5262, 5312, -8, -4, 8, 2, 2.8, 1.7], [5262, 5312, 4, 8, 6, 2, 2.6, 1.7], [5330, 5376, -7, -2.6, 14, 0.8, 1.6, 1.2], [5330, 5376, 3, 8, 12, 0.8, 1.6, 1], [5376, 5402, -5.4, -3.8, 8, 0.7, 1.3, 1.2], [5455, 5500, 3, 7, 22, 0.8, 1.6, 1.2], [5700, 5790, 1.8, 6, 40, 0.8, 1.7, 1.2], [5706, 5760, -6, -2.2, 20, 0.7, 1.5, 1.1], [5778, 5800, -7, -4, 8, 0.8, 1.6, 1.3],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1), d = intre(d0, d1); return [s, pe(s, Math.sign(d) * Math.max(Math.abs(d), r * 1.3 + (s < 4000 && s > 2780 && s < 3120 ? 1.5 : 0.9))), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }))
  .filter(([s, d]) => !["5708,-5.57"].includes(`${s},${d}`)); // cădea pe celălalt braț al potecii
/** cioturile sculptate de pe marginea potecii: trunchiuri înalte, lăsate în picioare; în film au forme de animale și de ciuperci */
const CIOTURI: Reteta["cioturi"] = ([[3462, 2, 0.16, 1], [3476, 2.1, 0.3, 0.7], [3524, -2.6, 0.2, 1.3], [3598, -4.4, 0.2, 1.2], [3634, -2.4, 0.28, 0.7], [3812, -1.5, 0.3, 2.4], [3818, -3.4, 0.16, 1.3], [3414, 6.4, 0.26, 0.6], [4020, -2.6, 0.24, 1.2], [4408, 3.4, 0.14, 1.4], [4490, 3, 0.26, 1.5], [4494, 3.7, 0.22, 1.3], [5120, 1.6, 0.18, 1.7], [5052, -2, 0.2, 1], [5232, -2, 0.3, 0.8]] as const).map(([s, d, r, h]) => [s, pe(s, d), r, h]);
/** bușteni: bordurile din marginea dinspre vale și trunchiurile căzute */
const BUSTENI: Reteta["busteni"] = ([[3620, 1.4, 0, 11, 0.13], [3630, 2.4, 14, 8, 0.12], [3816, 1.1, 0, 9, 0.09], [3826, 1.1, 0, 9, 0.09], [3880, 1.1, 0, 9, 0.11], [3890, 1.1, 0, 9, 0.11], [3904, 1.1, 0, 9, 0.11], [3780, -3.4, 30, 5, 0.14], [3990, -3.4, 20, 9, 0.1], [4722, 2.4, 15, 7, 0.12], [4650, -4, 40, 6, 0.1], [4654, -4.6, 25, 7, 0.1], [4806, 5, 60, 8, 0.12], [4812, -3, 55, 7, 0.1], [4890, 2, 25, 6, 0.13], [4892, 2.6, 60, 5, 0.12], [5142, 1.7, 6, 9, 0.13], [5236, 1.8, 10, 6, 0.1], [5774, 1.6, 0, 12, 0.14]] as const).map(([s, d, u, l, r]) => [s, pe(s, d), u, l, r]);

const sectiunea: Reteta = {
  faraArbori: [[-4.1, -57.5, 0.6], [-284.3, -412.4, 0.6]], // crengile lor acopereau tot ecranul
  id: "utmb-23", nume: "UTMB 23: Praz-de-Fort – Champex-Lac", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 23",
  sensuri: [
    { nume: "Spre Champex-Lac", verb: "Spre Champex-Lac", bucata: "De la Praz-de-Fort la Champex-Lac", capat: "Ai ajuns la Champex-Lac", rest: "Aici se termină secțiunea 23." },
    { nume: "Spre Praz-de-Fort", verb: "Spre Praz-de-Fort", bucata: "De la Champex-Lac la Praz-de-Fort", capat: "Ai ajuns la Praz-de-Fort", rest: "Aici începe secțiunea 23." },
  ],
  video: "https://youtu.be/P8sFOSV_bqQ", autor: "Trail With Ben", lungime: 5896, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  vreme: { toamna: 0, nori: 0, senin: 1 }, larice: 0.1, foioase: -250, pamantNegru: [-150, -100], pamantTon: [0.88, 0.89, 0.89], inierbat: 0.4, ziduriInLung: true, tufeVerzi: true, rauRupt: [3, 0.6],
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 0.85, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e, padure: 1.25 },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, curti: CURTI, linii: LINII, imprejmuiri: IMPREJMUIRI, caseAltfel: CASE, casePuse: CASE_PUSE, locuri: LOCURI, punti: PUNTI, sus: SUS,
  felinare: [[652, 700, 44, pe(660, -2.6)], [846, 960, 56, pe(850, -2.6)], [1900, 1990, 45, pe(1900, 5)]],
  // nicăieri în film nu e hău lângă potecă: pante de pădure și drumuri de țară
  lanturi: [], periculoase: [], hauri: [], pereti: [], marcaje: [],
  stanci: STANCI, arbori: ARBORI, codru: CODRU, tufe: TUFE, fete: FETE, plante: PLANTE, cioturi: CIOTURI, busteni: BUSTENI,
  stalpi: [[2779, pe(2779, 2.4), [["Champex-Lac", "", 0.1], ["Issert", "", 3.1]]]], harti: [[4826, pe(4826, 3), 4812], [5463, pe(5463, 3.6), 5446]], tabara: [["masa", 3412, pe(3412, 4.4), 0.4], ["masa", 4816, pe(4816, 6), 0.6], ["masa", 4826, pe(4826, 8), 1.2]],
  fiare: [], scari: [], radacini: [[2560, 2650, 10], [3318, 3380, 10], [3430, 3680, 14], [3760, 3990, 16], [4430, 4600, 14], [4714, 4756, 8], [4756, 4800, 10], [4880, 4960, 14], [5120, 5250, 12], [5600, 5700, 16]],
  iarba: [[-60, 120, 0.3, 0.1, 0.05], [120, 712, 0.5, 0.08, 0.06], [712, 1000, 0.3, 0.08, 0.05], [1000, 1200, 0.45, 0.04, 0.04], [1200, 1450, 0.9, 0.12, 0.1], [1450, 1620, 0.9, 0.15, 0.12], [1620, 1756, 0.6, 0.1, 0.08], [1756, 2004, 0.25, 0.05, 0.02], [2004, 2210, 0.5, 0.08, 0.06], [2210, 2310, 0.9, 0.1, 0.2], [2310, 2470, 0.55, 0.12, 0.05], [2470, 2790, 0.6, 0.03, 0.06], [2790, 3290, 0.8, 0.05, 0.15], [3290, 4030, 0.35, 0.02, 0.02], [4030, 4200, 0.7, 0.05, 0.08], [4200, 4384, 0.8, 0.12, 0.06], [4384, 4760, 0.3, 0.02, 0], [4760, 5260, 0.4, 0.03, 0.02], [5260, 5410, 0.95, 0.15, 0.15], [5410, 5560, 0.5, 0.1, 0.05], [5560, 5704, 0.35, 0.02, 0.02], [5704, 5800, 0.7, 0.08, 0.06], [5800, 5960, 0.35, 0.06, 0.03]],
};
export default sectiunea;
