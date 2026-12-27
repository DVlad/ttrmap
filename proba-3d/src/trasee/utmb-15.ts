// UTMB, secțiunea 15: Maison Vieille – Courmayeur. Metrii sunt de la Maison Vieille (s = 0). Secunda din film ↔ metrul: repere (răscruci, serpentine, case, podul), iar între ele viteza de pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale. De la metrul 3385 (pajiștea, satul, orașul) + e la stânga mersului, cum spune `sus`.
// Linia diferă de cea comună de la Plan Chécrouit încolo și se termină în piața bisericii din Courmayeur, unde se oprește filmul (vezi date/utmb-15.py).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[36850, -20], [36862, 30], [36898, 150], [36934, 235], [36946, 270], [36970, 340], [36994, 430], [37018, 535], [37066, 692], [37114, 857], [37162, 1012], [37186, 1092], [37222, 1202], [37234, 1247], [37258, 1302], [37282, 1377], [37306, 1492], [37342, 1577], [37366, 1662], [37390, 1772], [37402, 1807], [37426, 1862], [37438, 1897], [37450, 1922], [37474, 1962], [37498, 2015], [37558, 2117], [37618, 2202], [37678, 2297], [37714, 2362], [37738, 2412], [37750, 2474], [37822, 2593], [37870, 2643], [37882, 2663], [37894, 2678], [37966, 2798], [37978, 2813], [37996, 2853], [38030, 2918], [38078, 3003], [38098, 3048], [38116, 3083], [38134, 3118], [38200, 3377], [38208, 3418], [38290, 3712], [38332, 3826], [38347, 3902], [38372, 3998], [38427, 4152], [38447, 4214], [38541, 4514], [38553, 4564], [38576, 4646], [38596, 4728], [38632, 4854], [38656, 4934], [38674, 4998], [38708, 5128], [38782, 5364], [38796, 5412], [38816, 5454], [38834, 5512], [38852, 5558], [38872, 5600], [38888, 5648], [38896, 5677], [38916, 5716], [38938, 5764]];
const BUCATI: Reteta["bucati"] = [
  // drumul de pietriș de pe pârtii
  { de: -40, lat: 2.8, pietris: 0.16, bolovani: 0, stanca: 0, mal: 0.3 },
  { de: 70, lat: 3, pietris: 0.22, bolovani: 0, stanca: 0, mal: 0.4 },
  { de: 200, lat: 3.6, pietris: 0.16, bolovani: 0, stanca: 0, mal: 0.4 },
  // două făgașe, cu iarbă între ele
  { de: 375, lat: 2.4, pietris: 0.12, bolovani: 0, stanca: 0, mal: 0.4, verde: 0.3 },
  { de: 505, lat: 3, pietris: 0.22, bolovani: 0, stanca: 0, mal: 0.4 },
  { de: 892, lat: 3.2, pietris: 0.14, bolovani: 0, stanca: 0, mal: 0.4 },
  { de: 1242, lat: 3, pietris: 0.22, bolovani: 0, stanca: 0, mal: 0.4 },
  { de: 1652, lat: 3, pietris: 0.16, bolovani: 0, stanca: 0, mal: 0.3 },
  // platforma de la Plan Chécrouit
  { de: 1812, lat: 4.5, pietris: 0.2, bolovani: 0, stanca: 0, mal: 0.1 },
  // poteca de sub telegondolă
  { de: 1902, lat: 0.7, pietris: 0.12, bolovani: 0.03, stanca: 0, mal: 0.35 },
  { de: 2072, lat: 0.9, pietris: 0.12, bolovani: 0.04, stanca: 0, mal: 0.55 },
  // prin pădure, pe serpentine
  { de: 2312, lat: 1.2, pietris: 0.15, bolovani: 0.08, stanca: 0.03, mal: 0.6 },
  { de: 2662, lat: 1.3, pietris: 0.15, bolovani: 0.06, stanca: 0.02, mal: 0.6 },
  { de: 2912, lat: 1, pietris: 0.08, bolovani: 0.04, stanca: 0, mal: 0.5 },
  { de: 3352, lat: 0.9, pietris: 0.05, bolovani: 0, stanca: 0, mal: 0.2 },
  // aleea asfaltată din pajiște
  { de: 3412, lat: 2.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.15 },
  { de: 3757, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  // Dolonne, satul vechi
  { de: 3892, lat: 3.2, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 4177, lat: 5.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // centrul sportiv
  { de: 4512, lat: 4.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 4854, lat: 5.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  // urcușul spre oraș, pe trotuar
  { de: 5130, lat: 2, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 5492, lat: 5, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 5612, lat: 3.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 5724, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul, laterala] */
const DRUMURI: Reteta["drumuri"] = [[3412, 3757, 2.8, "asfalt"], [3757, 3937, 4, "asfalt"], [3937, 4180, 3.6, "pavaj"], [4180, 4518, 5.6, "asfalt"], [4518, 4854, 4.8, "pavaj"], [4854, 5052, 5.8, "asfalt"], [5124, 5362, 2, "asfalt"], [5362, 5410, 2.6, "pavaj"], [5410, 5498, 2.2, "pavaj"], [5498, 5616, 5.4, "asfalt"], [5616, 5724, 3.8, "pavaj"], [5724, 5804, 6, "pavaj"]];
/** trotuare, parcări, piețe, șoseaua de lângă trotuar */
const CURTI: Reteta["curti"] = [
  [1840, 1902, 2.2, 14, "pietris"], [1840, 1902, -8, -2.2, "pietris"],
  [3764, 3812, 2, 13, "asfalt"], [3878, 3912, -5, -1.8, "asfalt"], [3812, 3882, 1.9, 3.6, "asfalt"], [3937, 4122, 1.7, 3, "pavaj"], [3937, 4144, -3.2, -1.7, "pavaj"], [4144, 4178, 1.7, 4.6, "pavaj"], [4706, 4854, -4.6, -2.3, "pavaj"],
  [4312, 4364, -8, -2.8, "asfalt"], [4500, 4542, 2.4, 9, "asfalt"], [4508, 4546, -8, -2.4, "asfalt"], [4552, 4602, -9, -2.4, "pavaj"], [4612, 4702, -14, -2.4, "pavaj"], [4838, 4860, 2.4, 13, "asfalt"],
  [4858, 5050, -4.6, -2.9, "beton"], [4932, 4957, 2.8, 8, "asfalt"], [4932, 4957, -9, -2.9, "asfalt"],
  [5128, 5362, -8, -0.7, "asfalt"], [5412, 5496, -8.2, -0.9, "asfalt"], [5492, 5557, -16, -2.5, "asfalt"], [5492, 5557, 2.5, 15, "asfalt"], [5558, 5614, -5.2, -2.7, "pavaj"], [5558, 5596, 2.6, 9, "asfalt"], [5596, 5624, 2.6, 14, "asfalt"], [5612, 5680, -4.2, -1.8, "pavaj"], [5654, 5684, 1.8, 6, "pavaj"], [5624, 5654, 3.4, 10, "pietris"], [5720, 5804, 3, 17, "pavaj"], [5728, 5804, -7, -3, "pavaj"],
];
const LINII: Reteta["linii"] = [[4188, 4312, 2.6, false], [4188, 4512, -2.6, false], [4858, 5052, -2.7, false], [4858, 5052, 2.7, false], [4858, 5048, 0, true], [5132, 5356, -1.5, false], [5132, 5356, -7.6, false], [5142, 5352, -4.6, true], [5414, 5492, -1.6, false], [5414, 5492, -4.8, true], [5560, 5610, -2.5, false]];
/** garduri, ziduri, glisiere */
const IMPREJMUIRI: Reteta["imprejmuiri"] = [
  // plasa și glisiera de pe marginea pârtiei
  [226, 300, -2.7, 0.75, "glisiera"], [230, 298, -2.9, 3.4, "metal"],
  [1624, 1652, 4, 1, "zid"], [1774, 1824, -3.4, 1.1, "lemn"], [2664, 2676, -1.9, 1, "lemn"],
  [3680, 3750, -3, 1, "metal"], [3798, 3812, -2.6, 1, "lemn"], [3818, 3846, 2.8, 0.9, "lemn"], [3828, 3854, -3, 1, "metal"],
  [4160, 4208, -3.2, 1, "lemn"], [4208, 4312, 3.8, 1.7, "zid"], [4312, 4358, 3.6, 2.2, "zid"], [4282, 4312, -3.4, 0.9, "lemn"], [4442, 4500, 3.4, 0.9, "lemn"],
  [4574, 4620, 3.2, 1, "lemn"], [4712, 4802, 3, 1.1, "lemn"], [4720, 4772, -3, 0.7, "zid"], [4860, 4874, -4.8, 1.6, "zid"], [4874, 4896, -4.8, 1.8, "viu"], [4878, 4896, 3.4, 1, "zid"], [4896, 4926, -4.8, 1, "lemn"], [4900, 4930, 3.4, 1.2, "lemn"], [4900, 4930, 3.9, 1.7, "viu"],
  [4960, 5052, 3.4, 1, "lemn"], [4960, 5052, -4.8, 1, "lemn"],
  // urcușul: zidul de sprijin din stânga, parapetul de lemn din dreapta
  [5140, 5202, 1.6, 1.3, "zid"], [5202, 5262, 1.6, 2.6, "zid"], [5262, 5312, 1.6, 1.6, "zid"], [5312, 5360, 1.6, 2.6, "zid"], [5128, 5354, -8.4, 1, "lemn"],
  [5412, 5436, 1.8, 2.8, "zid"], [5412, 5458, -9, 3.6, "zid"], [5436, 5452, 2, 0.8, "zid"],
  [5568, 5590, -5.6, 1, "lemn"], [5624, 5654, 3, 1.7, "metal"], [5616, 5654, 2.6, 0.7, "zid"], [5642, 5676, -2.8, 1, "metal"], [5680, 5718, -2.8, 0.9, "viu"], [5724, 5764, 16.5, 0.9, "viu"],
];
const CASE: Reteta["caseAltfel"] = [
  [0, { etaje: 1, pereti: "lemn", acoperis: "tabla" }], [4, { etaje: 2, pereti: "piatra", acoperis: "ardezie" }], [5, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }],
  [8, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [12, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [10, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [23, { etaje: 1, pereti: "piatra", acoperis: "tabla" }], [24, { etaje: 1, pereti: "gri", acoperis: "tabla" }], [6, { etaje: 2, pereti: "piatra", acoperis: "maro" }],
  [22, { etaje: 2, pereti: "gri", acoperis: "tabla" }], [16, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [20, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [19, { fel: -1 }], [28, { fel: 4, etaje: 3, pereti: "crem", acoperis: "ardezie" }],
];
/** case care nu sunt pe hartă, puse din ochi după film: [s, lateral, lungime, lățime, etaje, pereți, rotire] */
const CASE_PUSE: Reteta["casePuse"] = [
  // parcul de la marginea satului
  [3757, 32, 12, 8, 1, "crem"], [3790, 30, 16, 12, 4, "piatra"], [3740, -5.5, 5, 4, 1, "lemn"], [3764, -8, 8, 5, 1, "lemn"], [3784, -10, 11, 9, 2, "piatra", 90], [3812, -13, 14, 11, 2, "alb"], [3829, 14, 13, 12, 4, "crem", 90],
  // satul vechi
  [3854, 8, 12, 9, 3, "piatra"], [3869, 7.4, 11, 8, 3, "lemn", 90], [3888, 7.5, 9, 5.5, 1, "lemn"], [3904, 7, 10, 8, 2, "piatra"], [3868, -8.5, 13, 10, 3, "piatra", 90], [3888, -11, 14, 10, 3, "crem"], [3909, -8, 12, 9, 2, "alb"],
  [3924, -8, 11, 9, 3, "piatra"], [3938, -7.6, 11, 9, 2, "alb"], [3953, -7.6, 11, 8, 3, "crem"], [3969, -7.6, 11, 8, 2, "piatra"], [3984, -7.4, 11, 8, 3, "piatra"], [3922, 6.6, 9, 8, 2, "piatra"], [3948, 8, 9, 8, 3, "crem"], [3980, 8.4, 9, 8, 2, "alb"],
  [4000, 6.4, 12, 8, 2, "piatra"], [4013, 6.4, 12, 8, 3, "alb"], [4026, 6.2, 12, 8, 2, "piatra"], [4040, 6.4, 13, 8, 3, "crem"], [4054, 6.2, 12, 8, 2, "piatra"], [4070, 8.6, 11, 9, 3, "lemn", 90], [4088, 6.3, 12, 8, 2, "piatra"], [4102, 6.3, 13, 8, 2, "alb"], [4120, 6.6, 18, 9, 3, "crem"],
  [3999, -6.6, 12, 9, 2, "piatra"], [4012, -6.4, 12, 8, 3, "crem"], [4025, -6.4, 11, 8, 2, "piatra"], [4038, -6.4, 12, 8, 2, "gri"], [4052, -7.6, 11, 9, 3, "alb", 90], [4066, -6.4, 11, 8, 2, "piatra"], [4079, -6.4, 11, 8, 3, "piatra"], [4093, -6.4, 13, 8, 2, "gri"], [4108, -6.6, 13, 9, 3, "alb"], [4138, -8, 22, 10, 3, "crem"],
  [4160, 8.4, 6, 4.4, 1, "lemn"], [4188, 12, 13, 10, 3, "crem"], [4254, -13, 12, 10, 3, "alb"], [4290, -11, 12, 9, 1, "piatra"],
  // între centrul sportiv și pod
  [4740, 12, 12, 10, 2, "alb"], [4824, -11.5, 20, 12, 3, "lemn"], [4850, 24, 16, 11, 3, "piatra"], [4868, -13, 13, 10, 2, "piatra"], [4886, 12.5, 18, 9, 2, "crem"], [4912, 13, 12, 9, 1, "lemn", 90], [4915, -13, 12, 9, 1, "piatra", 90], [4962, -26, 16, 14, 5, "crem"], [4987, 22, 14, 11, 3, "crem"], [5030, -11, 10, 9, 2, "crem"],
  // orașul: piața de jos, strada, clădirea rotundă de la scări, piața bisericii
  [5532, 30, 26, 14, 2, "lemn"], [5544, -26, 20, 13, 4, "crem"], [5574, 16, 16, 12, 4, "alb"], [5598, 26, 16, 12, 5, "gri"], [5582, -13, 16, 11, 3, "piatra"], [5605, -13, 14, 12, 4, "crem"], [5630, -9.5, 17, 11, 4, "crem"], [5654, -11, 20, 11, 4, "roz"], [5634, 16, 13, 10, 3, "lemn"], [5656, 17, 12, 11, 4, "alb"],
  [5694, 11, 28, 14, 3, "piatra"], [5700, -10.5, 20, 11, 4, "crem"], [5802, -12, 13, 11, 3, "crem", 90],
];
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Maison Vieille" }, { s: 250, nume: "Peretele de la pârtie" }, { s: 530, nume: "Casele de la cotitură" }, { s: 1212, nume: "Cotitura mare" }, { s: 1832, nume: "Plan Chécrouit" }, { s: 2122, nume: "Poteca de sub telegondolă" }, { s: 2667, nume: "Ultima cotitură lângă drum" }, { s: 3112, nume: "Serpentinele din pădurea de foioase" }, { s: 3418, nume: "Pajiștea din Dolonne" }, { s: 3972, nume: "Dolonne, satul vechi" }, { s: 4224, nume: "Stația telegondolei" }, { s: 4612, nume: "Centrul sportiv" }, { s: 5087, nume: "Podul peste Dora Baltea" }, { s: 5386, nume: "Pe sub șosea" }, { s: 5522, nume: "Piața de la intrarea în oraș" }, { s: 5764, nume: "Courmayeur, piața bisericii" }];
/** unde e muntele: +1 = la stânga mersului */
const SUS: Reteta["sus"] = [[-60, 530, 1], [530, 762, -1], [762, 1022, 1], [1022, 1237, -1], [1237, 2377, 1], [2377, 2452, -1], [2452, 2577, 1], [2577, 2662, -1], [2662, 2802, 1], [2802, 2827, -1], [2827, 2862, 1], [2862, 2970, -1], [2970, 3007, 1], [3007, 3057, -1], [3057, 3102, 1], [3102, 3397, -1], [3397, 5832, 1]];
const FETE: Reteta["fete"] = [
  // malurile goale de lângă drum
  [150, 215, 2.6, 7, "grohotis", 0.5], [520, 712, 2, 6, "pamant", 0.35], [892, 972, 2.2, 7, "pamant", 0.55], [912, 942, 2, 6, "grohotis", 0.6], [1062, 1172, 2, 5, "grohotis", 0.5], [1352, 1492, 2.2, 9, "grohotis", 0.6], [1572, 1652, 2.4, 6, "pamant", 0.3],
  [1972, 2002, 0.7, 5, "pamant", 0.8], [2092, 2212, 0.8, 3, "pamant", 0.5], [2242, 2302, 0.8, 4, "pamant", 0.55], [2452, 2572, 0.8, 4, "pamant", 0.5], [2712, 2872, 0.8, 4, "pamant", 0.5], [3052, 3122, 0.8, 5, "pamant", 0.4],
  // iarbă, nu ace, pe sub foioasele de jos
  [2912, 3392, -10, 10, "iarba", 0.7], [3392, 3772, -14, 14, "iarba", 1],
];
const STANCI: Reteta["stanci"] = [[318, 3.6, 1.1, 0.8, 1.4, 0.3], [322, 4.6, 1.3, 1, 1.6, 0.3], [328, 3.8, 0.9, 0.7, 1.2, 0.3], [334, 4.4, 1.2, 0.8, 1.4, 0.3], [1508, 5, 1.4, 0.9, 1.6, 0.3], [1514, 6.4, 1.6, 1.1, 1.8, 0.3], [1502, 6.6, 1.2, 0.8, 1.4, 0.3], [2138, 1.8, 0.6, 0.4, 0.8, 0.2]];
const STALPI: Reteta["stalpi"] = [[24, -3.2, [["Courmayeur", "", 0.1], ["Maison Vieille", "1956 m", 3.1]]], [1898, 3, [["Dolonne", "", 0.1], ["Courmayeur", "", 0.1]]], [3424, 2.6, [["Dolonne", "", 0.1], ["Plan Chécrouit", "", 3.1]]]];
const IARBA: Reteta["iarba"] = [
  [-60, 380, 0.45, 0.25, 0.1], [380, 712, 0.7, 0.15, 0.1], [712, 892, 0.6, 0.35, 0.25], [892, 1652, 0.6, 0.2, 0.1], [1652, 1902, 0.35, 0.05, 0.03], [1902, 2362, 0.75, 0.1, 0.1], [2362, 2912, 0.55, 0.03, 0.03], [2912, 3397, 0.5, 0.02, 0.02],
  [3397, 3752, 0.8, 0.06, 0.05], [3752, 4512, 0.25, 0.02, 0], [4512, 5812, 0.2, 0, 0],
];
const PLANTE: Reteta["plante"] = [[430, 520, "brusture", 0.6, 1.8, 6], [832, 912, "brusture", 0.25, 2, 7], [2032, 2312, "zburatoare", 0.35, 0.8, 5], [2712, 2912, "brusture", 0.35, 0.8, 5], [2712, 3112, "feriga", 0.2, 0.8, 6]];
const zar = (n: number) => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1;
/** Tufele de lângă poteca de sub telegondolă și copacii de pe malurile Dorei: [de la, până la, partea, din câți în câți metri, înălțimea] */
const TUFE: Reteta["tufe"] = ([[2002, 2072, 1, 5, 2], [2072, 2312, 1, 6, 2.6], [2042, 2312, -1, 5, 2.2], [2712, 2892, -1, 7, 1.8], [3572, 3612, -1, 5, 1.8], [5142, 5352, 1, 5, 2]] as [number, number, 1 | -1, number, number][]).flatMap(([a, b, parte, pas, h]) => Array.from({ length: Math.floor((b - a) / pas) }, (_, i): [number, number, number, number] => { const q = zar(a + i), r = 0.7 + 0.6 * zar(a + i + 0.5); return [a + i * pas + pas * q, parte * (2 + r + 2.4 * zar(a + 3 * i)), r * 1.3, h * (0.6 + 0.6 * q)]; }));
/** copaci văzuți în film, pe care harta coroanelor nu îi are lângă drum */
const ARBORI: Reteta["arbori"] = [
  [3458, -4, 11], [3490, -4.4, 9], [3520, -4.6, 13], [3524, -6, 11], [3564, -4, 12], [3598, -4.4, 13], [3624, 4.2, 12], [3652, 4.4, 9], [3676, -12, 11], [3718, 4.6, 12], [3746, -5, 10], [3824, -9, 13], [3842, 9, 8], [4170, 8, 11], [4238, -7, 9],
  ...[4324, 4338, 4350].map((s): [number, number, number] => [s, 7, 10]), ...[4372, 4384, 4398, 4412, 4426, 4442, 4458, 4472].map((s): [number, number, number] => [s, -6 - 2 * zar(s), 9 + 5 * zar(s + 1)]), [4506, -9, 14], [4514, -11, 13],
  [4548, -6, 11], [4556, 6, 10], [4564, -7, 12], [4574, 7, 11], [4584, -11, 11], [4662, 6, 12], [4674, 7, 13], [4686, 6, 12], [4696, -8, 6], [4714, -7, 7], [4754, -7, 11], [4766, 6, 9], [4778, -6, 12], [4790, 6, 11], [4892, -9, 8], [4938, 12, 8], [5002, -9, 11], [5014, 9, 9],
  ...[5134, 5146, 5159, 5172, 5186, 5200, 5214, 5228, 5242, 5256, 5270, 5284, 5298, 5312, 5326, 5340].flatMap((s): [number, number, number][] => [[s, 4.5 + 3 * zar(s), 8 + 5 * zar(s + 2)], [s + 6, -11 - 3 * zar(s + 1), 8 + 5 * zar(s + 3)]]),
  [5442, 5, 10], [5450, -11, 8], [5464, 5, 11], [5470, -11, 9], [5488, 12, 12], [5512, 18, 13], [5680, -5.6, 7], [5696, -5.4, 6], [5712, -5.4, 7], [5726, 19, 7],
];
const CODRU: Reteta["codru"] = [[1947, 2022, 1.2], [2092, 2302, 1.4], [2302, 2652, 3], [2662, 2882, 3], [2882, 3342, 3.6]];
const BUSTENI: Reteta["busteni"] = [[2200, 3.4, 60, 2.4, 0.2], [2602, 5, 30, 7, 0.14], [2930, 5, 60, 9, 0.24], [2942, 7, 40, 7, 0.16]];
const RADACINI: Reteta["radacini"] = [[1967, 1997, 6], [2312, 2452, 18], [2572, 2652, 14], [2702, 2912, 20], [3102, 3212, 10]];

const sectiunea: Reteta = {
  faraArbori: [[393.9, 135.4, 0.6], [419.2, 99.2, 0.6]], // crengile lor acopereau tot ecranul
  id: "utmb-15", nume: "UTMB 15: Maison Vieille – Courmayeur", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 15",
  sensuri: [
    { nume: "Spre Courmayeur", verb: "Spre Courmayeur", bucata: "De la Maison Vieille la Courmayeur", capat: "Ai ajuns la Courmayeur", rest: "Aici se termină secțiunea 15." },
    { nume: "Spre Maison Vieille", verb: "Spre Maison Vieille", bucata: "De la Courmayeur la Maison Vieille", capat: "Ai ajuns la Maison Vieille", rest: "Aici începe secțiunea 15." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 5764, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  inierbat: 0.4, rauLat: 5, prundis: -705, pamantNegru: [-225, -640], pamantTon: [1, 1, 0.97],
  lumina: { piatra: 1.2, straturi: 0.6, pietris: 1, privireHau: 0, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, curti: CURTI, linii: LINII, imprejmuiri: IMPREJMUIRI, caseAltfel: CASE, casePuse: CASE_PUSE,
  trepte: [[5678, 5687, 4.4], [5697, 5705, 4.4], [5710, 5718, 4.4]],
  punti: [[5052, 5124, 9, 0, "asfalt"]], pasaje: [[5364, 5410, 3, 2.7]],
  felinare: [[4198, 4498, 50, -3.8], [4592, 4842, 50, 3.6], [4872, 5042, 45, -5.2], [5146, 5352, 40, -8], [5422, 5492, 35, 2.4], [5562, 5612, 40, 4]],
  // peretele cenușiu tăiat pentru pârtie
  aflorimente: [[222, 4.2, 14, 3, 3.6, "plan", 1.25], [238, 3.9, 16, 3.4, 5.4, "plan", 1.3], [254, 3.7, 16, 3.6, 6.2, "plan", 1.3], [270, 3.7, 16, 3.4, 5.6, "plan", 1.25], [286, 4, 14, 3, 3.8, "plan", 1.2], [312, 4.6, 6, 2.2, 1.6, "strate"]],
  telescaune: [
    // telescaunul care trece pe deasupra drumului și telegondola până în Dolonne
    { h: 12, stalpi: [[-368, 25], [-505, 49], [-662, 76], [-810, 102], [-960, 128], [-1120, 156], [-1300, 187]] },
    { h: 15, stalpi: [[-300, 28], [-200, 21], [-20, 3], [160, -12], [380, -31], [640, -54], [925, -79]] },
  ],
  tufe: TUFE, tufeVerzi: true, coroane: 0.12,
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, marcaje: [], stalpi: STALPI, pereti: [], arbori: ARBORI, codru: CODRU, sus: SUS,
  fete: FETE, plante: PLANTE, fiare: [], scari: [], busteni: BUSTENI, cioturi: [[2622, 3, 0.25, 0.5]], radacini: RADACINI, iarba: IARBA,
};
export default sectiunea;
