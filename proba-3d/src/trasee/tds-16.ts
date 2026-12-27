// TDS, secțiunea 16: Col de la Gittaz – Pas d'Outray. Metrii sunt de la Col de la Gittaz (s = 0). Secunda din film ↔ metrul vine din altitudinea scrisă pe imagine și din repere: lacuri, câmpul de bolovani, Col du Sallestet, serpentine.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[3900, -30], [3936, 15], [3972, 60], [4008, 100], [4044, 138], [4080, 168], [4116, 200], [4152, 245], [4188, 325], [4224, 400], [4260, 475], [4296, 525], [4332, 577], [4368, 626], [4404, 678], [4440, 720], [4476, 764], [4512, 860], [4548, 912], [4570, 995], [4590, 1040], [4610, 1085], [4625, 1108], [4656, 1145], [4710, 1200], [4746, 1260], [4782, 1350], [4818, 1398], [4850, 1445], [4872, 1500], [4908, 1590], [4980, 1712], [5052, 1850], [5088, 1935], [5124, 2010], [5196, 2170], [5232, 2270], [5250, 2322], [5286, 2378], [5322, 2420], [5358, 2460], [5394, 2496], [5430, 2538], [5466, 2566], [5502, 2612], [5538, 2670], [5574, 2765], [5610, 2845], [5646, 2915], [5682, 2985], [5718, 3045], [5754, 3178], [5790, 3288], [5826, 3360], [5862, 3440], [5898, 3548], [5934, 3602], [5970, 3680], [6015, 3745], [6060, 3850], [6105, 3932], [6150, 3990], [6195, 4045], [6240, 4100], [6285, 4150], [6330, 4260], [6375, 4308], [6420, 4366], [6465, 4456], [6510, 4488], [6555, 4540], [6600, 4620], [6645, 4668], [6690, 4706], [6705, 4756], [6720, 4796], [6735, 4824], [6750, 4880], [6765, 4918], [6780, 4938], [6795, 4956], [6825, 4990]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 76, -1], [76, 112, 1], [112, 390, -1], [390, 416, 1], [416, 624, -1], [624, 908, 1], [908, 958, -1], [958, 990, 1], [990, 1164, -1], [1164, 2394, 1], [2394, 2476, -1], [2476, 2718, 1], [2718, 3082, -1], [3082, 3498, 1], [3498, 3548, -1], [3548, 3688, 1], [3688, 5060, -1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)![2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);

/** sorți care ies mereu la fel */
let samanta = 16; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.6]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 0.9 + w * 0.75)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 0.4, pietris: 0.11, bolovani: 0.25, stanca: 0, mal: 0.1, verde: 0.4 }, // firul prin iarbă, printre lespezi
  { de: 44, lat: 1.8, pietris: 0.85, bolovani: 0.4, stanca: 0.1, mal: 0.1 }, // panta de piatră sfărâmată
  { de: 78, lat: 0.4, pietris: 0.14, bolovani: 0.12, stanca: 0, mal: 0.05, verde: 0.45 }, // spinarea rotundă
  { de: 160, lat: 0.48, pietris: 0.17, bolovani: 0.35, stanca: 0, mal: 0, verde: 0.5 }, // pajiștea cu pietre
  { de: 385, lat: 0.9, pietris: 0.6, bolovani: 0.45, stanca: 0.2, mal: 0.1 }, // printre stânci, pietriș roșcat
  { de: 500, lat: 0.8, pietris: 0.45, bolovani: 0.4, stanca: 0.25, mal: 0.05 }, // pe sub lespezile înclinate
  { de: 640, lat: 0.9, pietris: 0.55, bolovani: 0.3, stanca: 0, mal: 0.25 },
  { de: 740, lat: 0.56, pietris: 0.19, bolovani: 0.2, stanca: 0, mal: 0.25 }, // coboară spre lac
  { de: 1080, lat: 0.56, pietris: 0.4, bolovani: 0.35, stanca: 0, mal: 0.15 },
  { de: 1225, lat: 0.9, pietris: 0.75, bolovani: 0.8, stanca: 0, mal: 0 }, // câmpul de bolovani
  { de: 1330, lat: 0.48, pietris: 0.5, bolovani: 0.3, stanca: 0, mal: 0.05 }, // fir bătut printre blocuri
  { de: 1410, lat: 0.56, pietris: 0.19, bolovani: 0.4, stanca: 0, mal: 0.3 },
  { de: 1490, lat: 0.48, pietris: 0.14, bolovani: 0.05, stanca: 0, mal: 0.45 }, // poteca de pe coasta de iarbă
  { de: 1735, lat: 0.48, pietris: 0.4, bolovani: 0.2, stanca: 0, mal: 0.6 }, // peste văiuga cu pământ rupt
  { de: 1790, lat: 0.48, pietris: 0.14, bolovani: 0.05, stanca: 0, mal: 0.5 },
  { de: 1920, lat: 1, pietris: 0.19, bolovani: 0.08, stanca: 0, mal: 0.5 },
  { de: 2050, lat: 0.48, pietris: 0.14, bolovani: 0.06, stanca: 0, mal: 0.45 },
  { de: 2284, lat: 1.3, pietris: 0.45, bolovani: 0.05, stanca: 0, mal: 0 }, // răscrucea din șa
  { de: 2312, lat: 0.8, pietris: 0.19, bolovani: 0.12, stanca: 0, mal: 0.4 }, // serpentinele
  { de: 2630, lat: 0.48, pietris: 0.14, bolovani: 0.05, stanca: 0, mal: 0.4 }, // platoul cu lac
  { de: 2960, lat: 0.48, pietris: 0.14, bolovani: 0.08, stanca: 0, mal: 0.25 },
  { de: 3170, lat: 0.48, pietris: 0.14, bolovani: 0.1, stanca: 0, mal: 0.15, verde: 0.3 }, // coboară prin pășune
  { de: 3500, lat: 0.56, pietris: 0.4, bolovani: 0.4, stanca: 0.05, mal: 0.3 }, // printre blocuri
  { de: 3580, lat: 0.48, pietris: 0.17, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 3655, lat: 0.9, pietris: 0.6, bolovani: 0.8, stanca: 0.3, mal: 0.2 }, // trepte de lespezi
  { de: 3720, lat: 0.56, pietris: 0.4, bolovani: 0.2, stanca: 0, mal: 0.25 },
  { de: 3930, lat: 0.56, pietris: 0.6, bolovani: 0.15, stanca: 0, mal: 0.2 }, // urcă pe coasta de iarbă, pietriș cenușiu
  { de: 4085, lat: 1.4, pietris: 0.85, bolovani: 0.35, stanca: 0, mal: 0.3 }, // limba de grohotiș
  { de: 4125, lat: 0.56, pietris: 0.55, bolovani: 0.15, stanca: 0, mal: 0.25 },
  { de: 4270, lat: 0.48, pietris: 0.19, bolovani: 0.06, stanca: 0, mal: 0.2 },
  { de: 4335, lat: 0.48, pietris: 0.08, bolovani: 0.04, stanca: 0, mal: 0.1, verde: 0.5 }, // iarbă cu flori galbene
  { de: 4420, lat: 0.48, pietris: 0.4, bolovani: 0.12, stanca: 0, mal: 0.2 },
  { de: 4600, lat: 0.56, pietris: 0.45, bolovani: 0.4, stanca: 0, mal: 0.1 }, // spinarea cu pietre
  { de: 4700, lat: 0.48, pietris: 0.4, bolovani: 0.12, stanca: 0, mal: 0.35 }, // trece pe versantul abrupt
  { de: 4784, lat: 1, pietris: 0.8, bolovani: 0.35, stanca: 0, mal: 0.15 }, // peste grohotiș
  { de: 4895, lat: 1.5, pietris: 0.9, bolovani: 0.55, stanca: 0.1, mal: 0.1 }, // pe sub stânca mare
  { de: 4968, lat: 1.1, pietris: 0.85, bolovani: 0.45, stanca: 0.05, mal: 0.1 },
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Col de la Gittaz" }, { s: 80, nume: "Spinarea de iarbă" }, { s: 180, nume: "Pajiștea cu bălți" }, { s: 390, nume: "Printre stânci" }, { s: 510, nume: "Sub lespezile înclinate" }, { s: 640, nume: "Coborârea spre lac" }, { s: 960, nume: "Lac Noir" }, { s: 1035, nume: "Groapa de lângă potecă" }, { s: 1100, nume: "Printre pietre" }, { s: 1225, nume: "Câmpul de bolovani" }, { s: 1495, nume: "Coasta de iarbă" }, { s: 1735, nume: "Văiuga cu pământ rupt" }, { s: 1800, nume: "Spre Col du Sallestet" },
  { s: 2290, nume: "Col du Sallestet" }, { s: 2330, nume: "Serpentinele din șa" }, { s: 2650, nume: "Platoul de sus" }, { s: 2780, nume: "Lac du Bout de Crêt" }, { s: 3030, nume: "Balta lungă" }, { s: 3170, nume: "Coborârea prin pășune" }, { s: 3505, nume: "Printre blocuri" }, { s: 3655, nume: "Treptele de lespezi" }, { s: 3735, nume: "Fundul văii" }, { s: 3935, nume: "Urcușul pe coastă" }, { s: 4085, nume: "Limba de grohotiș" },
  { s: 4340, nume: "Pajiștea cu flori galbene" }, { s: 4610, nume: "Spinarea cu pietre" }, { s: 4710, nume: "Pe versantul abrupt" }, { s: 4786, nume: "Peste grohotiș" }, { s: 4900, nume: "Sub stânca mare" }, { s: 4975, nume: "Pas d'Outray" },
];

/** Stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, felul, cât de deschisă e la „plan”] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // lespezile de la început și moviliță din pajiște (3900, 4100)
  [-22, 5, 3, 2, 0.6, "bloc"], [-6, -6, 3.4, 2.2, 0.7, "bloc"], [8, -9, 4, 2.4, 0.9, "bloc"], [96, 14, 9, 4, 1.4], [188, -4.5, 5, 3, 1.4], [205, 14, 8, 4, 1.3], [232, 22, 9, 4, 1.5],
  // printre stânci (4224–4335)
  [398, 5, 6, 3, 1.7], [402, -4.5, 8, 3.4, 1.2], [415, 11, 8, 4, 2.2], [432, -9, 8, 4, 1.4], [470, 8, 8, 4, 2.4], [482, 15, 10, 5, 3], [500, -9, 10, 5, 2.2], [522, -5, 9, 3.4, 1.1], [534, -13, 14, 6, 3.6], [548, -7, 9, 4, 1.4], [574, -6, 10, 4, 2.6], [588, -5.5, 8, 4, 2.4], [604, -9, 9, 4, 2], [640, 6.5, 9, 4, 3.2], [650, 9, 10, 5, 3.6], [668, 10, 9, 4, 2],
  [726, 6, 2.6, 1.8, 0.9, "bloc"], [738, 10, 3, 2, 1.1, "bloc"], [748, -5, 1.8, 1.4, 0.8, "bloc"], [1120, 6, 2.4, 1.8, 1, "bloc"], [1192, -7, 2.8, 2.2, 1.5, "bloc"],
  // blocurile mari din câmpul de bolovani
  [1246, 7, 3.4, 2.6, 1.5, "bloc"], [1262, 12, 4, 3, 1.8, "bloc"], [1288, 5, 3, 2.4, 1.3, "bloc"], [1304, 16, 5, 3.6, 2, "bloc"], [1328, 9, 3.6, 2.8, 1.5, "bloc"], [1352, 6, 3, 2.4, 1.5, "bloc"], [1372, 13, 4.6, 3.2, 1.9, "bloc"], [1392, 5, 3, 2.2, 1.2, "bloc"], [1422, 6, 3, 2.4, 1.2, "bloc"], [1436, 10, 3.6, 2.6, 1.6, "bloc"],
  // fața de stâncă de deasupra coastei (5016) și blocul mare de lângă potecă (5124)
  [1790, 24, 22, 5, 1.4, "plan", 0.8], [2016, 3.6, 3.2, 2.4, 1.8, "bloc"], [2032, 10, 1.8, 1.5, 1, "bloc"], [2040, -9, 1.6, 1.3, 0.8, "bloc"],
  // în pășune și printre blocuri (5826–5970)
  [2922, 3, 1.6, 1.2, 0.5, "bloc"], [3372, 5, 3.4, 2.4, 1.5, "bloc"], [3388, -14, 4, 3, 1.6, "bloc"], [3455, 6, 1.8, 1.4, 0.8, "bloc"], [3546, 9, 7, 4, 1.8], [3560, 6, 4, 2.8, 1.8, "bloc"], [3560, -4, 2.2, 1.6, 1.3, "bloc"], [3574, 11, 5, 3, 1.6, "bloc"], [3636, 9, 4, 3, 1.5, "bloc"],
  [3672, -2.6, 1.8, 1.4, 0.8, "bloc"], [3690, -4.4, 3, 2.2, 1.2, "bloc"], [3700, -8, 5, 3, 1.4, "bloc"], [3668, 3, 2, 1.5, 0.6, "bloc"], [3712, -5, 2.4, 1.8, 0.9, "bloc"],
  [4108, 5, 2.4, 1.6, 0.8, "bloc"], [4120, 4, 2, 1.4, 0.7, "bloc"], [4182, -13, 12, 5, 1.8], [4204, -15, 9, 4, 1.6],
  // spinarea cu pietre (6600–6645)
  [4548, 9, 3.6, 2, 0.6, "bloc"], [4622, -6, 7, 3.4, 1.2], [4634, -10, 8, 4, 1.6], [4624, 6, 6, 2.6, 0.7], [4660, -7, 6, 3, 0.9], [4676, 8, 3, 2, 0.7, "bloc"],
  // stânca de deasupra potecii, la capăt (6735–6825)
  [4822, -4, 5, 2.4, 2], [4836, -4.6, 6, 3, 2.2], [4850, -6, 7, 3.6, 2.2], [4866, -4.4, 5, 2.6, 1.6], [4876, -8, 7, 4, 2.4], [4884, -5, 5, 3, 1.8, "bloc"], [4922, -5.6, 6, 4.4, 3.2, "bloc"], [4931, -3.8, 4.4, 2.8, 2, "bloc"], [4944, 3, 2.4, 1.7, 1, "bloc"], [4962, -5, 5, 3, 1.8, "bloc"], [4990, -3.4, 9, 3, 2.6], [5006, -4, 8, 3, 2.4],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [-36, 44, -9, 9, 40, 0.2, 1, 0.4], [44, 80, -6, 4, 40, 0.12, 0.5], [84, 160, -10, 10, 24, 0.15, 0.5], [160, 390, -12, 12, 190, 0.12, 0.6, 0.5], [390, 500, -12, 12, 200, 0.15, 1], [500, 640, -14, 10, 230, 0.15, 0.9, 0.5], [640, 760, -9, 10, 70, 0.15, 0.8], [760, 1080, -10, 10, 60, 0.15, 0.6], [1080, 1225, -12, 12, 110, 0.2, 0.9],
  [1225, 1330, 1, 26, 330, 0.35, 1.7, 0.55], [1225, 1330, -1, -26, 300, 0.3, 1.4, 0.55], [1330, 1420, 1, 26, 230, 0.35, 1.7, 0.55], [1330, 1420, -2, -26, 170, 0.25, 1.1, 0.5], [1225, 1330, -2, 2, 50, 0.2, 0.7, 0.45], [1420, 1490, 1.6, 20, 80, 0.25, 1.2], [1420, 1490, -2, -14, 30, 0.2, 0.7],
  [1748, 1774, -12, 14, 22, 0.12, 0.45], [2000, 2290, -12, 12, 40, 0.15, 0.7], [2830, 3060, -8, 8, 24, 0.15, 0.6], [3060, 3500, -12, 12, 40, 0.15, 0.7], [3500, 3600, -12, 14, 80, 0.2, 1], [3600, 3655, -14, 10, 30, 0.2, 0.8], [3655, 3725, -12, 6, 80, 0.2, 0.9], [3725, 4080, -12, 6, 60, 0.15, 0.6],
  [4085, 4128, -5, 5, 60, 0.12, 0.45], [4128, 4270, -14, 6, 70, 0.15, 0.8], [4440, 4480, -6, 6, 24, 0.15, 0.5], [4600, 4700, -12, 9, 120, 0.15, 0.8, 0.5], [4786, 4830, -22, -1, 170, 0.25, 1, 0.55], [4786, 4830, 1, 18, 80, 0.2, 0.8, 0.5], [4830, 4900, -14, -1, 130, 0.25, 1.2], [4830, 4900, 1, 12, 60, 0.2, 0.9], [4895, 5030, 1, 14, 110, 0.2, 0.9], [4895, 5030, -1, -14, 100, 0.2, 1],
]);

/** smirdar, afin și ienupăr: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([
  [600, 760, 1.6, 10, 50, 0.4, 0.9, 0.55], [600, 760, -1.6, -9, 30, 0.4, 0.8, 0.5], [760, 1180, 1.8, 11, 130, 0.4, 1, 0.5], [760, 1180, -1.8, -10, 70, 0.4, 0.8, 0.5], [1240, 1480, -14, 14, 34, 0.35, 0.7, 0.6], [1490, 1740, 1.4, 13, 240, 0.4, 1, 0.55], [1490, 1740, -4, -12, 60, 0.4, 0.8, 0.5], [1790, 2280, 2, 13, 160, 0.4, 0.9, 0.45], [2330, 2640, 1.8, 8, 80, 0.4, 0.8, 0.4],
  [3500, 3600, -10, -2, 40, 0.5, 1, 0.7], [3520, 3600, 3, 12, 20, 0.5, 1, 0.7], [3640, 3730, -1.8, -13, 70, 0.4, 1, 0.65], [3740, 3920, -5, -13, 50, 0.4, 1, 0.6], [3940, 4270, -2, -12, 90, 0.4, 0.8, 0.5],
  [4770, 4800, -2, -10, 16, 0.5, 1, 0.6], [4822, 4900, -1.6, -11, 110, 0.5, 1.3, 0.8], [4830, 4900, 1.6, 9, 50, 0.5, 1, 0.6], [4900, 5030, -5, -14, 60, 0.5, 1.2, 0.8], [4945, 5030, 2, 10, 40, 0.4, 0.9, 0.6],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1); return [s, pe(s, intre(d0, d1)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

const FETE: Reteta["fete"] = ([
  [44, 80, -7, 3, "grohotis", 0.85], [330, 380, -9, -2, "pamant", 0.35], [385, 500, -5, 4, "grohotis", 0.45], [500, 640, -8, 5, "grohotis", 0.35], [1228, 1330, -30, 30, "grohotis", 0.95], [1330, 1424, 1, 30, "grohotis", 0.95], [1330, 1424, -30, -2, "grohotis", 0.8], [1424, 1484, 3, 24, "grohotis", 0.5],
  [1748, 1772, -24, 14, "grohotis", 0.35], [1836, 1852, 0.5, 5, "pamant", 0.9], [1926, 1944, 0.4, 2.6, "pamant", 0.8], [2284, 2312, -3, 3, "pamant", 0.4], [3655, 3725, -4, 3, "grohotis", 0.4], [4044, 4090, 5, 40, "grohotis", 0.8], [4084, 4128, -8, 16, "grohotis", 0.8], [4176, 4216, -22, -9, "grohotis", 0.6], [4606, 4690, -12, 7, "grohotis", 0.45],
  [4786, 4832, -40, 34, "grohotis", 0.95], [4832, 4896, -14, -1, "grohotis", 0.7], [4832, 4896, 1, 12, "grohotis", 0.45], [4895, 5038, -9, 14, "grohotis", 0.75], [4950, 5038, 8, 40, "grohotis", 0.8],
] as const).map(([a, b, d0, d1, fel, tare]) => { const m = (a + b) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

/** elipsele din date/tds-16.py, cu nivelul apei: [x, z, raza, raza, cota apei] */
const LACURI: Reteta["lacuri"] = [[980, -781, 33, 25, 293.48], [971, -753, 35, 28, 293.48], [965, -726, 31, 31, 293.48], [1163, -837, 8, 17, 344.58], [1271, -677, 8, 18, 416.5], [1576, -763, 5, 6, 466.96], [1582, -737, 4, 9, 468.0], [-482, -262, 25, 23, 248.24], [-665, -188, 6, 5, 261.38], [-653, -196, 8, 7, 261.38], [-642, -203, 8, 7, 261.38], [-630, -211, 8, 7, 261.38], [-619, -218, 6, 5, 261.38]];

/** la capăt poteca taie un versant de vreo 40°, cu grohotiș și valea în stânga */
const PERICULOASE: Reteta["periculoase"] = [[4784, 4984]];

const sectiunea: Reteta = {
  id: "tds-16", nume: "TDS 16: Col de la Gittaz – Pas d'Outray", descriere: "Traseul cursei TDS, secțiunea 16",
  sensuri: [
    { nume: "Spre Pas d'Outray", verb: "Spre Pas d'Outray", bucata: "De la Col de la Gittaz la Pas d'Outray", capat: "Ai ajuns la Pas d'Outray", rest: "Aici se termină secțiunea 16." },
    { nume: "Spre Col de la Gittaz", verb: "Spre Col de la Gittaz", bucata: "De la Pas d'Outray la Col de la Gittaz", capat: "Ai ajuns la Col de la Gittaz", rest: "Aici începe secțiunea 16." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 4982, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, sist: true, lespezi: 0.7, inierbat: 0.75,
  vreme: { toamna: 0, nori: 0, senin: 1 }, zapadaCurata: true,
  // lângă bălțile de sus, pe malul de sud-est al lui Lac Noir și mai sus de el
  peticeZapada: [[1552, -786, 15, 5, -15], [1530, -812, 8, 3, -10], [1064, -741, 34, 9, -17], [1012, -664, 16, 6, 40], [1085, -625, 14, 4, 60], [1000, -560, 12, 4, 80]],
  lumina: { piatra: 1.2, straturi: 0.6, pietris: 0.8, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, pamantTon: [0.86, 0.68, 0.5],
  ancore: ANCORE, bucati: BUCATI, drumuri: [], locuri: LOCURI, sus: SUS, lacuri: LACURI,
  // construcțiile mici de pe hartă, lângă metrii 4400–4500, nu se văd în film
  caseAltfel: [[0, { fel: -1 }], [1, { fel: -1 }]],
  lanturi: [], periculoase: PERICULOASE, hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, tufeVerzi: true, marcaje: [],
  stalpi: [[2296, pe(2296, 2.4), [["Lac du Bout de Crêt", "", 0], ["Lac Noir", "", 3.14]]]],
  pereti: [], arbori: ([[4842, 9, 4], [4852, 13, 5], [4866, 6, 3.6], [4874, 11, 5], [4886, 14, 4.5], [4910, 9, 3.4], [4936, 7, 4], [4838, -9, 3], [4900, -12, 3.4]] as const).map(([s, d, h]) => [s, pe(s, d), h]), codru: [], scari: [], cioturi: [], radacini: [], busteni: [], fiare: [],
  plante: [[1420, 1490, "brusture", 0.8, -7, 7]],
  fete: FETE,
  iarba: [[-40, 390, 0.32, 0.5, 0.05], [390, 640, 0.35, 0.35, 0], [640, 1220, 0.45, 0.45, 0.05], [1220, 1420, 0.35, 0.2, 0], [1420, 1500, 0.6, 0.4, 0.2], [1500, 1740, 0.5, 0.5, 0.15], [1740, 1920, 0.75, 0.5, 0.35], [1920, 2300, 0.5, 0.5, 0.1], [2300, 2640, 0.45, 0.5, 0.05], [2640, 3500, 0.35, 0.3, 0], [3500, 3740, 0.42, 0.3, 0], [3740, 4270, 0.5, 0.3, 0], [4270, 4450, 0.45, 0.9, 0], [4450, 4780, 0.4, 0.35, 0], [4780, 5040, 0.4, 0.25, 0]],
};
export default sectiunea;
