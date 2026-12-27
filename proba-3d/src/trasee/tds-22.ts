// TDS, secțiunea 22: Tête de Roselette – Notre-Dame de la Gorge. Metrii sunt de la Tête de Roselette (s = 0). Secunda din film ↔ metrul vine din altitudinea scrisă pe imagine, din cotituri, lac, case și vad.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[22890, 0], [22910, 38], [22960, 165], [22985, 235], [23035, 410], [23060, 510], [23085, 640], [23110, 712], [23135, 795], [23160, 905], [23185, 975], [23210, 1032], [23235, 1090], [23260, 1125], [23285, 1200], [23310, 1275], [23335, 1385], [23384, 1625], [23435, 1820], [23485, 1980], [23535, 2100], [23560, 2150], [23585, 2205], [23610, 2275], [23635, 2365], [23660, 2490], [23710, 2690], [23735, 2745], [23785, 2885], [23820, 3040], [23860, 3110], [23885, 3190], [23940, 3325], [24010, 3425], [24035, 3495], [24060, 3540], [24085, 3590], [24110, 3660], [24135, 3700], [24184, 3770], [24220, 3810], [24256, 3880], [24292, 4020], [24364, 4130], [24400, 4180], [24472, 4305], [24508, 4425], [24544, 4470], [24580, 4500], [24616, 4570], [24652, 4650], [24688, 4745], [24724, 4815], [24760, 4895], [24796, 4970], [24832, 5045], [24864, 5100], [24876, 5120], [24900, 5150], [24936, 5182], [24960, 5206], [24984, 5228], [25008, 5260], [25032, 5288], [25068, 5320], [25092, 5348], [25104, 5370], [25116, 5386], [25140, 5420], [25164, 5455], [25188, 5500], [25212, 5565], [25236, 5680], [25248, 5715], [25272, 5785], [25284, 5815], [25294, 5850], [25298, 5870]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-60, 192, -1], [192, 598, 1], [598, 924, -1], [924, 990, 1], [990, 1034, -1], [1034, 1294, 1], [1294, 1936, -1], [1936, 2034, 1], [2034, 3022, -1], [3022, 3074, 1], [3074, 3196, -1], [3196, 3490, 1], [3490, 3640, -1], [3640, 3678, 1], [3678, 3738, -1], [3738, 3790, 1], [3790, 4132, -1], [4132, 4172, 1], [4172, 4196, -1], [4196, 4814, 1], [4814, 4880, -1], [4880, 4950, 1], [4950, 4982, -1], [4982, 5000, 1], [5000, 5144, -1], [5144, 5250, 1], [5250, 5328, -1], [5328, 5960, 1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)?.[2] ?? 1, pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);
/** o fâșie dintre două laterale, ruptă unde muntele trece pe cealaltă parte: [de la, până la, din lateralul, până în lateralul] */
const fasie = (a: number, b: number, d0: number, d1: number) => SUS.filter(([x, y]) => y > a && x < b).map(([x, y, k]): [number, number, number, number] => [Math.max(a, x), Math.min(b, y), Math.min(d0 * k, d1 * k), Math.max(d0 * k, d1 * k)]);

/** sorți care ies mereu la fel */
let samanta = 22; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();

const BUCATI: Reteta["bucati"] = [
  { de: -60, lat: 3, pietris: 0.45, bolovani: 0.1, stanca: 0, mal: 0.2 }, // șaua, pământ bătătorit
  { de: 14, lat: 3.2, pietris: 0.85, bolovani: 0.12, stanca: 0, mal: 0.5 }, // drumul de pietriș al pârtiilor
  { de: 480, lat: 4, pietris: 0.8, bolovani: 0.05, stanca: 0, mal: 0.4 }, // cotitura cu baltă
  { de: 560, lat: 3.4, pietris: 0.85, bolovani: 0.12, stanca: 0, mal: 0.6 },
  { de: 1262, lat: 4.6, pietris: 0.75, bolovani: 0.05, stanca: 0, mal: 0.4 }, // drumul mare, din cotitură
  { de: 2085, lat: 6, pietris: 0.75, bolovani: 0.08, stanca: 0, mal: 0.1 }, // în fața clădirilor de la Signal
  { de: 2172, lat: 3.6, pietris: 0.7, bolovani: 0.1, stanca: 0, mal: 0.2 },
  { de: 2240, lat: 2.9, pietris: 0.55, bolovani: 0.06, stanca: 0, mal: 0.2, verde: 0.45 }, // două făgașe
  { de: 2350, lat: 3.4, pietris: 0.7, bolovani: 0.06, stanca: 0, mal: 0.2, verde: 0.1 }, // răscrucea
  { de: 2385, lat: 2.6, pietris: 0.4, bolovani: 0.04, stanca: 0, mal: 0.2, verde: 0.6 }, // prin fâneață
  { de: 2985, lat: 2.4, pietris: 0.6, bolovani: 0.15, stanca: 0, mal: 0.4, verde: 0.3 },
  { de: 3035, lat: 2, pietris: 0.75, bolovani: 0.45, stanca: 0, mal: 0.5 }, // coboară pe pietre, printre arini
  { de: 3125, lat: 0.55, pietris: 0.1, bolovani: 0.08, stanca: 0, mal: 0.15, verde: 0.15 }, // firul prin iarba înaltă
  { de: 3225, lat: 0.7, pietris: 0.25, bolovani: 0.25, stanca: 0, mal: 0.45 }, // șănțuit
  { de: 3275, lat: 0.6, pietris: 0.12, bolovani: 0.08, stanca: 0, mal: 0.25, verde: 0.1 },
  { de: 3428, lat: 3.2, pietris: 0.9, bolovani: 0.15, stanca: 0, mal: 0.3 }, // iar drumul de pietriș
  { de: 3570, lat: 3.8, pietris: 0.75, bolovani: 0.06, stanca: 0, mal: 0.15, verde: 0.1 },
  { de: 3672, lat: 1.2, pietris: 0.4, bolovani: 0.1, stanca: 0, mal: 0.2, verde: 0.35 },
  { de: 3712, lat: 1.3, pietris: 0.45, bolovani: 0.4, stanca: 0, mal: 0.5 }, // în pădure, cu rădăcini și pietre
  { de: 3930, lat: 0.9, pietris: 0.2, bolovani: 0.12, stanca: 0, mal: 0.5 }, // balconul din pădure
  { de: 4215, lat: 1, pietris: 0.35, bolovani: 0.25, stanca: 0, mal: 0.5 },
  { de: 4425, lat: 0.8, pietris: 0.2, bolovani: 0.06, stanca: 0, mal: 0.2 }, // prin poiană
  { de: 4488, lat: 1, pietris: 0.25, bolovani: 0.2, stanca: 0, mal: 0.6 },
  { de: 4840, lat: 0.9, pietris: 0.2, bolovani: 0.04, stanca: 0, mal: 0.2 }, // poiana de la Anery
  { de: 4925, lat: 1.2, pietris: 0.35, bolovani: 0.2, stanca: 0, mal: 0.6 },
  { de: 5108, lat: 1.1, pietris: 0.85, bolovani: 0.35, stanca: 0, mal: 0.4 }, // sub grohotiș
  { de: 5172, lat: 1.1, pietris: 0.6, bolovani: 0.35, stanca: 0, mal: 0.7 }, // serpentinele
  { de: 5352, lat: 1.6, pietris: 0.95, bolovani: 0.7, stanca: 0, mal: 0 }, // vadul
  { de: 5386, lat: 1.7, pietris: 0.55, bolovani: 0.35, stanca: 0, mal: 0.4 },
  { de: 5466, lat: 2.6, pietris: 0.75, bolovani: 0.08, stanca: 0, mal: 0.2 }, // drumul de pădure
  { de: 5545, lat: 2.4, pietris: 0.6, bolovani: 0.05, stanca: 0, mal: 0.15, verde: 0.35 },
  { de: 5650, lat: 2.6, pietris: 0.35, bolovani: 0.02, stanca: 0, mal: 0.1, verde: 0.7 },
  { de: 5706, lat: 3, pietris: 0.85, bolovani: 0.04, stanca: 0, mal: 0.1 }, // drumul drept prin pajiște
  { de: 5846, lat: 5.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[5846, 5910, 5.6, "asfalt"]];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Tête de Roselette" }, { s: 200, nume: "Coborârea pe drumul de pietriș" }, { s: 500, nume: "Cotitura largă" }, { s: 700, nume: "Coasta cu afini" }, { s: 1070, nume: "Lac de Roselette" }, { s: 1270, nume: "Cotitura drumului mare" }, { s: 1600, nume: "Stânca de lângă drum" }, { s: 1900, nume: "Drumul de pe coamă" }, { s: 2140, nume: "Le Signal" },
  { s: 2360, nume: "Răscrucea din fâneață" }, { s: 2800, nume: "Pe sub Chalets de Roselette" }, { s: 3035, nume: "Coborârea printre arini" }, { s: 3130, nume: "Firul prin iarba înaltă" }, { s: 3428, nume: "Bûche Croisée" }, { s: 3700, nume: "Intrarea în pădure" }, { s: 3950, nume: "Balconul din pădure" }, { s: 4425, nume: "Poiana de la Chenalettaz" }, { s: 4500, nume: "Prin molidiș" }, { s: 4845, nume: "Poiana de la Anery" },
  { s: 5110, nume: "Sub grohotiș" }, { s: 5180, nume: "Serpentinele" }, { s: 5368, nume: "Vadul Nant de l'Arête" }, { s: 5470, nume: "Drumul de pădure" }, { s: 5706, nume: "Pajiștea" }, { s: 5871, nume: "Notre-Dame de la Gorge" },
];

/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late] */
const STANCI: Reteta["stanci"] = [...([
  [20, 330, -5, -2.4, 34, 0.2, 0.6], [20, 330, 2.4, 4, 14, 0.2, 0.5], [600, 1000, -4.6, -2.4, 26, 0.2, 0.5], [1480, 1740, -5, -3, 24, 0.2, 0.7], [1615, 1650, -7, -3.4, 26, 0.3, 1], [2100, 2125, -9, -5, 14, 0.3, 0.8], [3035, 3125, -3, 3, 26, 0.2, 0.6], [3225, 3275, -2, 2, 10, 0.2, 0.5],
  [3712, 3930, -3, 3, 34, 0.2, 0.7], [4215, 4420, -3, 3, 22, 0.2, 0.7], [4490, 4840, -3, 3, 26, 0.2, 0.7], [5108, 5172, 1.2, 12, 60, 0.15, 0.6], [5172, 5350, -3, 3, 44, 0.2, 0.7], [5350, 5388, -14, 14, 130, 0.15, 0.8], [5386, 5460, -3, 3, 20, 0.2, 0.6],
] as const).flatMap(([a, b, d0, d1, n, m0, m1]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.8, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 0.9 + w * 0.65)), +w.toFixed(2), +(w * 0.6 * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; })),
  // bolovani cu mușchi pe lângă poteca din pădure (24610, 24960, 25164)
  ...([[4556, 2.2, 1.7, 1, 2.2], [4563, 2.8, 1.3, 0.8, 1.7], [4571, -2, 1.2, 0.7, 1.4], [4705, 2.2, 1.4, 0.8, 1.9], [5204, 2.4, 1.6, 1, 2.4], [5452, 2.4, 1.5, 0.9, 1.8], [5458, 3, 1.2, 0.8, 1.5]] as const).map(([s, d, l, h, g]): Stanca => [s, pe(s, d), l, h, g, 0.45, "muschi"]),
];

/** tufe verzi, de afin, smirdar, arin și zmeuriș: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([
  [40, 330, -2.8, -13, 150, 0.4, 1, 0.55], [150, 330, 2.6, 7, 40, 0.4, 0.8, 0.5], [340, 480, 2.8, 12, 60, 0.4, 0.9, 0.5], [560, 660, 3, 14, 90, 0.4, 1, 0.6], [670, 1000, -3, -13, 130, 0.4, 0.9, 0.5], [1010, 1100, 2.8, 7, 24, 0.4, 0.9, 0.5],
  [1130, 1262, 3, 12, 100, 0.4, 1.1, 0.6], [1236, 1268, 3.6, 8, 14, 1, 1.9, 1], [1240, 1262, -9, -4, 6, 0.8, 1.4, 1], [1300, 1480, -3.6, -14, 110, 0.5, 1.4, 0.7], [1480, 1960, -3.8, -15, 220, 0.5, 1.2, 0.6], [1560, 1640, 3.6, 7, 26, 0.6, 1.3, 0.8], [1940, 1990, -4, -9, 20, 0.7, 1.4, 0.8],
  [2560, 2760, -2.6, -12, 40, 0.4, 0.9, 0.7], [2985, 3110, -2, -8, 80, 0.8, 1.9, 1], [3040, 3115, 1.8, 6, 34, 0.7, 1.6, 1], [3190, 3260, 1.4, 6, 16, 0.6, 1.3, 0.8], [3380, 3425, 1.6, 5, 12, 0.8, 1.7, 1], [3500, 3560, 3, 8, 14, 0.7, 1.6, 0.9],
  [3712, 3930, 1.6, 7, 70, 0.4, 1.1, 0.8], [3712, 3930, -1.6, -7, 70, 0.4, 1.1, 0.7], [3930, 4200, 1.6, 6, 80, 0.5, 1.3, 0.9], [4215, 4425, -1.8, -6, 40, 0.5, 1.2, 0.8], [4745, 4790, -1.6, -6, 18, 0.5, 1.2, 0.9], [5374, 5388, 6, 14, 26, 1, 1.9, 1], [5380, 5392, -7, -3, 10, 0.8, 1.5, 1], [5386, 5470, -1.9, -6, 34, 0.4, 1.1, 0.8], [5475, 5640, 3.2, 9, 60, 0.5, 1.4, 0.9], [5560, 5640, -2.8, -7, 30, 0.5, 1.2, 0.9],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1); return [s, pe(s, Math.sign(d0) * Math.max(Math.abs(d0) + r * 0.6, Math.abs(intre(d0, d1)))), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));
/** tufele rotunde, tunse, din fața bisericii */
const RONDE: NonNullable<Reteta["tufe"]> = [[5842, -4.4, 1.1, 2], [5847, -5.2, 1, 1.6], [5838, -9, 1.5, 2.8]].map(([s, d, r, h]) => [s!, pe(s!, d!), r!, h!]);

/** Copaci puși cu mâna: [de la, până la, din câți în câți metri, laterala de la, până la, înălțimea cea mai mică, cea mai mare] */
const PUSI: Reteta["arbori"] = ([[3096, 3112, 7, -5, -3.4, 5, 8], [3690, 3712, 7, 4, 9, 6, 12], [3690, 3712, 7, -10, -4, 9, 16], [5474, 5560, 9, -7, -4, 14, 21]] as const)
  .flatMap(([a, b, pas, d0, d1, h0, h1]) => Array.from({ length: Math.floor((b - a) / pas) + 1 }, (_, i): Reteta["arbori"][number] => { const s = a + i * pas; return [s, pe(s, intre(d0, d1)), +intre(h0, h1).toFixed(1)]; }));

const planta = (a: number, b: number, fel: Reteta["plante"][number][2], cate: number, d0: number, d1: number) => fasie(a, b, d0, d1).map(([x, y, l0, l1]): Reteta["plante"][number] => [x, y, fel, cate, l0, l1]);
const fata = (a: number, b: number, d0: number, d1: number, fel: Reteta["fete"][number][4], tare: number) => fasie(a, b, d0, d1).map(([x, y, l0, l1]): Reteta["fete"][number] => [x, y, l0, l1, fel, tare]);
const curte = (a: number, b: number, d0: number, d1: number, fel: NonNullable<Reteta["curti"]>[number][4]) => fasie(a, b, d0, d1).map(([x, y, l0, l1]): NonNullable<Reteta["curti"]>[number] => [x, y, l0, l1, fel]);

const sectiunea: Reteta = {
  id: "tds-22", nume: "TDS 22: Tête de Roselette – Notre-Dame de la Gorge", descriere: "Traseul cursei TDS, secțiunea 22",
  sensuri: [
    { nume: "Spre Notre-Dame de la Gorge", verb: "Spre Notre-Dame de la Gorge", bucata: "De la Tête de Roselette la Notre-Dame de la Gorge", capat: "Ai ajuns la Notre-Dame de la Gorge", rest: "Aici se termină secțiunea 22." },
    { nume: "Spre Tête de Roselette", verb: "Spre Tête de Roselette", bucata: "De la Notre-Dame de la Gorge la Tête de Roselette", capat: "Ai ajuns la Tête de Roselette", rest: "Aici începe secțiunea 22." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 5870, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, coroane: 0.15, jnepenis: { inalt: 1, liber: 1.5 }, inierbat: 0.6, foioase: -190, rauRupt: [1.3, 3.4],
  vreme: { toamna: 0, nori: 0, senin: 1 },
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e, padure: 1.3 }, pamantTon: [0.74, 0.76, 0.78], pamantNegru: [-215, -640], larice: 0.03,
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, sus: SUS,
  lacuri: [[-928, 250, 38, 30]],
  telescaune: [
    { stalpi: [[-1280, 717], [-1219, 592], [-1139, 412], [-1060, 233], [-981, 54], [-901, -126]], h: 11 }, { stalpi: [[-906, 212], [-819, 122], [-681, -20], [-539, -158], [-402, -298]], h: 9 },
    { stalpi: [[-1247, 858], [-1097, 728], [-947, 597], [-784, 495], [-604, 413], [-422, 333], [-244, 252]], h: 10 }, { stalpi: [[-531, 595], [-364, 485], [-202, 378], [-36, 268], [147, 148]], h: 10 },
  ],
  // piața de pietriș de la Signal, capătul drumului de la Bûche Croisée, curtea bisericii
  curti: [...curte(2095, 2165, 3, 17, "pietris"), ...curte(2130, 2165, -12, -3, "pietris"), ...curte(3600, 3662, -12, -2, "pietris"), ...curte(5848, 5905, 2.7, 6.5, "asfalt"), ...curte(5856, 5905, -15, -2.7, "asfalt")],
  imprejmuiri: [[5690, 5745, pe(5700, 5.5), 0.9, "sarma"], [5852, 5868, pe(5860, 7.2), 0.7, "zid"]], ziduriInLung: true,
  caseAltfel: [
    [0, { etaje: 2, pereti: "gri", acoperis: "tabla" }], [1, { etaje: 1, pereti: "gri", acoperis: "tabla" }], [4, { etaje: 2, pereti: "crem", acoperis: "tabla" }], [9, { etaje: 1, pereti: "gri", acoperis: "tabla" }], [14, { etaje: 1, pereti: "lemn", acoperis: "tabla" }], [15, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [24, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }],
    // chalets de Roselette și cele de pe versant
    [8, { etaje: 1, pereti: "lemn", acoperis: "tabla" }], [19, { etaje: 1, pereti: "lemn", acoperis: "tabla" }], [20, { etaje: 1, pereti: "lemn", acoperis: "tabla" }], [16, { etaje: 1, pereti: "lemn", acoperis: "tabla" }], [21, { etaje: 1, pereti: "lemn", acoperis: "rosu" }],
    // Bûche Croisée: casa mare, cabana de la capătul telescaunului
    [10, { etaje: 2, pereti: "piatra", acoperis: "tabla" }], [7, { etaje: 1, pereti: "lemn", acoperis: "tabla" }], [13, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [22, { etaje: 1, pereti: "lemn", acoperis: "tabla" }],
    [6, { etaje: 1, pereti: "hambar", acoperis: "tabla" }], [11, { etaje: 1, pereti: "hambar", acoperis: "tabla" }], [18, { etaje: 1, pereti: "hambar", acoperis: "tabla" }], [23, { fel: -1 }],
    // biserica, la fel ca în utmb-06, casele din spatele ei și șura de lângă drum
    [2, { fel: 4, pereti: "crem", acoperis: "ardezie" }], [3, { etaje: 2 }], [5, { etaje: 2 }], [17, { etaje: 1, pereti: "lemn", acoperis: "maro" }],
  ],
  oratorii: [[5826, pe(5826, -10.2)], [5852, pe(5852, 8.6)]],
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, marcaje: [],
  // stânca de lângă drum (23384)
  aflorimente: [[1632, pe(1632, -4), 15, 4, 4.6, "plan", 0.75], [1647, pe(1647, -4.2), 9, 3, 2.6, "plan", 0.75]],
  stalpi: [[2168, pe(2168, -3.6), [["Notre-Dame de la Gorge", "", 0]]], [3112, pe(3112, 1.8), [["Notre-Dame de la Gorge", "", 0]]], [3424, pe(3424, 1.8), [["Notre-Dame de la Gorge", "", 0]]], [3698, pe(3698, 2.6), [["Notre-Dame de la Gorge", "", 0]]], [5388, pe(5388, -1.9), [["Notre-Dame de la Gorge", "", 0], ["Tête de Roselette", "", 3.14]]]],
  tufe: [...TUFE, ...RONDE], tufeVerzi: true,
  pereti: [], arbori: PUSI, codru: [[3730, 3920, 1.5], [4215, 4400, 4.2], [4495, 4835, 5], [4930, 5104, 5], [5176, 5346, 5], [5390, 5465, 4.2], [5478, 5630, 1.5]], fiare: [], scari: [], cioturi: [[3800, pe(3800, 2), 0.25, 0.4], [4530, pe(4530, -2.2), 0.3, 0.5], [5190, pe(5190, 2.2), 0.25, 0.4]],
  radacini: [[3712, 3930, 40], [4215, 4400, 24], [4490, 4840, 60], [4925, 5108, 40], [5172, 5350, 34], [5388, 5440, 14]],
  busteni: ([[3745, -3, 40, 5, 0.12], [4366, 3, 70, 5, 0.1], [4640, -3, 30, 7, 0.13], [4812, 3.4, 80, 6, 0.1], [5092, 3, 20, 7, 0.13], [5214, -2, 8, 5, 0.12], [5262, 2.4, 60, 5, 0.12]] as const).map(([s, d, u, l, r]) => [s, pe(s, d), u, l, r]),
  fete: [...fata(5108, 5168, 0.8, 24, "grohotis", 1), ...fata(5356, 5379, -30, 8, "grohotis", 1), ...fata(3712, 3925, -1.6, 1.6, "pamant", 0.5), ...fata(4490, 4838, -2.4, 2.4, "pamant", 0.6), ...fata(4928, 5105, -2.4, 2.4, "pamant", 0.6), ...fata(5174, 5350, -2, 2, "pamant", 0.5), ...fata(20, 330, -4, -1.8, "pamant", 0.55), ...fata(1140, 1262, 1.8, 3.4, "pamant", 0.5), ...fata(5470, 5640, -8, 8, "iarba", 0.8), ...fata(5640, 5690, 4, 12, "grohotis", 0.7), ...fata(3930, 4215, -10, 10, "iarba", 0.7)],
  plante: [
    ...planta(3125, 3225, "stevie", 3, -7, -0.7), ...planta(3125, 3225, "zburatoare", 1.2, -7, -0.8), ...planta(3275, 3425, "stevie", 1.2, -5, 5), ...planta(3040, 3125, "zburatoare", 0.8, 1.6, 5), ...planta(3690, 3715, "brusture", 1.5, 1.5, 7),
    ...planta(3930, 4215, "brusture", 4, -5, -0.8), ...planta(3930, 4215, "feriga", 1.6, 0.8, 6), ...planta(4110, 4260, "feriga", 3, 0.8, 6), ...planta(4215, 4425, "brusture", 1.4, -5, 5), ...planta(4540, 4650, "feriga", 2.2, 0.8, 5), ...planta(4745, 4830, "brusture", 1.5, -5, 5), ...planta(5260, 5350, "feriga", 1.6, -5, 5), ...planta(5386, 5470, "brusture", 1.6, -6, 6), ...planta(5470, 5640, "brusture", 2.6, -7, 7),
  ],
  iarba: [[-60, 480, 0.4, 0.3, 0.05], [480, 1280, 0.5, 0.5, 0.1], [1280, 1960, 0.55, 0.45, 0.15], [1960, 2240, 0.45, 0.4, 0.1], [2240, 3030, 0.75, 0.7, 0.2], [3030, 3130, 0.7, 0.4, 0.2], [3130, 3430, 1.05, 0.6, 0.35], [3430, 3700, 0.6, 0.4, 0.15], [3700, 4425, 0.6, 0.15, 0.15], [4425, 4490, 0.5, 0.25, 0.1], [4490, 4840, 0.5, 0.1, 0.05], [4840, 4925, 0.55, 0.3, 0.1], [4925, 5470, 0.45, 0.1, 0.05], [5470, 5650, 0.6, 0.15, 0.2], [5650, 5715, 0.45, 0.2, 0.05], [5715, 5960, 0.22, 0.08, 0]],
};
export default sectiunea;
