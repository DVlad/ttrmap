// TDS, secțiunea 17: Pas d'Outray – Plan du Mont. Metrii sunt de la Pas d'Outray (s = 0). Secunda din film ↔ metrul vine din coturi, răscruci și marginile pădurii; altitudinea scrisă pe film rămâne în urmă cu 30–45 de secunde.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[6765, -40], [6790, 2], [6800, 22], [6845, 92], [6859, 118], [6868, 148], [6912, 206], [6931, 250], [6958, 318], [6971, 352], [6985, 384], [7058, 528], [7134, 660], [7204, 800], [7210, 820], [7232, 862], [7246, 896], [7318, 1060], [7345, 1130], [7374, 1192], [7390, 1228], [7408, 1270], [7450, 1330], [7480, 1395], [7498, 1430], [7516, 1458], [7534, 1500], [7624, 1695], [7642, 1740], [7768, 1985], [7894, 2250], [7966, 2420], [8056, 2640], [8130, 2912], [8182, 3010], [8232, 3115], [8322, 3278], [8338, 3310], [8366, 3380], [8396, 3472]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 92, -1], [92, 138, 1], [138, 256, -1], [256, 342, 1], [342, 364, -1], [364, 662, 1], [662, 678, -1], [678, 810, 1], [810, 866, -1], [866, 916, 1], [916, 932, -1], [932, 1092, 1], [1092, 1184, -1], [1184, 1258, 1], [1258, 1306, -1], [1306, 1324, 1], [1324, 1426, -1], [1426, 1466, 1], [1466, 1674, -1], [1674, 2050, 1], [2050, 2064, -1], [2064, 2904, 1], [2904, 2954, -1], [2954, 2970, 1], [2970, 2996, -1], [2996, 3284, 1], [3284, 3328, -1], [3328, 3414, 1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)![2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);

/** sorți care ies mereu la fel */
let samanta = 17; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.6]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 1.25 + w * 0.95)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.6)).toFixed(2), 0.4]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 1.3, pietris: 0.6, bolovani: 0.35, stanca: 0.1, mal: 0.2 }, // șaua, printre lespezi
  { de: 28, lat: 0.9, pietris: 0.75, bolovani: 0.3, stanca: 0, mal: 0.3 }, // firul de pe grohotiș
  { de: 150, lat: 1, pietris: 0.7, bolovani: 0.45, stanca: 0, mal: 0.3 },
  { de: 244, lat: 1.1, pietris: 0.85, bolovani: 0.55, stanca: 0, mal: 0.1 }, // printre blocuri
  { de: 385, lat: 1, pietris: 0.7, bolovani: 0.3, stanca: 0, mal: 0.4 }, // intră în smirdar
  { de: 470, lat: 0.9, pietris: 0.5, bolovani: 0.2, stanca: 0, mal: 0.5 },
  { de: 650, lat: 1.2, pietris: 0.8, bolovani: 0.6, stanca: 0, mal: 0.1 }, // cotul prin bolovani
  { de: 690, lat: 1, pietris: 0.55, bolovani: 0.25, stanca: 0, mal: 0.4 },
  { de: 850, lat: 1.2, pietris: 0.8, bolovani: 0.6, stanca: 0, mal: 0.1 }, // pe lângă movila de blocuri
  { de: 895, lat: 0.9, pietris: 0.5, bolovani: 0.35, stanca: 0, mal: 0.4 },
  { de: 1020, lat: 0.8, pietris: 0.35, bolovani: 0.12, stanca: 0, mal: 0.35 },
  { de: 1174, lat: 2.2, pietris: 0.75, bolovani: 0.35, stanca: 0.15, mal: 0.4 }, // cotitura spălată de ape
  { de: 1204, lat: 0.8, pietris: 0.35, bolovani: 0.12, stanca: 0, mal: 0.4 },
  { de: 1316, lat: 1.3, pietris: 0.65, bolovani: 0.4, stanca: 0, mal: 0.3 }, // treptele de piatră
  { de: 1342, lat: 0.8, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.4 },
  { de: 1424, lat: 1.2, pietris: 0.7, bolovani: 0.4, stanca: 0, mal: 0.2 }, // cotul dintre anini
  { de: 1470, lat: 0.6, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.15 }, // firul drept din vale
  { de: 1674, lat: 1.1, pietris: 0.45, bolovani: 0.2, stanca: 0, mal: 0.2 }, // răscrucea cu stâlp
  { de: 1712, lat: 0.6, pietris: 0.2, bolovani: 0.06, stanca: 0, mal: 0.25 }, // printre anini
  { de: 1968, lat: 0.9, pietris: 0.4, bolovani: 0.15, stanca: 0, mal: 0.3 },
  { de: 2010, lat: 0.6, pietris: 0.2, bolovani: 0.08, stanca: 0, mal: 0.3 },
  { de: 2340, lat: 0.8, pietris: 0.3, bolovani: 0.12, stanca: 0, mal: 0.3 }, // sub molizi
  { de: 2480, lat: 1.7, pietris: 0.3, bolovani: 0.08, stanca: 0, mal: 0.1, verde: 0.65 }, // drumeagul cu două făgașe
  { de: 2560, lat: 0.8, pietris: 0.12, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.65 },
  { de: 2640, lat: 0.9, pietris: 0.2, bolovani: 0.12, stanca: 0, mal: 0.4 }, // prin pădure
  { de: 2925, lat: 1.2, pietris: 0.35, bolovani: 0.2, stanca: 0, mal: 0.5 },
  { de: 3090, lat: 1, pietris: 0.55, bolovani: 0.2, stanca: 0, mal: 0.5 },
  { de: 3262, lat: 2.4, pietris: 0.75, bolovani: 0.25, stanca: 0, mal: 0.1, verde: 0.15 }, // iese pe drumeagul de pietriș
  { de: 3300, lat: 4, pietris: 0.9, bolovani: 0.08, stanca: 0, mal: 0 }, // drumul forestier
  { de: 3328, lat: 3.4, pietris: 0.85, bolovani: 0.06, stanca: 0, mal: 0.2 },
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Pas d'Outray" }, { s: 32, nume: "Firul de pe grohotiș" }, { s: 92, nume: "Primul cot" }, { s: 250, nume: "Printre blocuri" }, { s: 390, nume: "Coasta cu smirdar" }, { s: 656, nume: "Cotul de lângă câmpul de bolovani" }, { s: 855, nume: "Movila de blocuri" }, { s: 940, nume: "Pajiștea cu afin" }, { s: 1180, nume: "Cotitura spălată de ape" }, { s: 1316, nume: "Printre pietre" },
  { s: 1430, nume: "Primii anini" }, { s: 1475, nume: "Valea verde" }, { s: 1692, nume: "Răscrucea cu stâlp" }, { s: 1730, nume: "Printre anini" }, { s: 1980, nume: "Cotul de pe umăr" }, { s: 2020, nume: "Coasta cu ferigi" }, { s: 2360, nume: "Primii molizi" }, { s: 2480, nume: "Drumeagul înierbat" }, { s: 2650, nume: "Pădurea de molid" }, { s: 2990, nume: "Cotul din pădure" }, { s: 3110, nume: "Malul de pământ" }, { s: 3270, nume: "Ieșirea din pădure" }, { s: 3310, nume: "Drumul forestier" }, { s: 3360, nume: "Plan du Mont" },
];

/** Pietre mari: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, felul] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
const risipiti = (l: [number, number, number, number, number, number, number, number][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h]) => Array.from({ length: n }, (_, i): Colt => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.5, lat = w * intre(0.6, 0.85), d = intre(d0, d1); return [Math.round(s), Math.sign(d) * Math.max(Math.abs(d), 1.7 + lat * 0.9), +w.toFixed(1), +lat.toFixed(1), +(w * h * intre(0.7, 1.2)).toFixed(1), "bloc"]; }));
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // lespezile din șa și de sub ea (6760–6842)
  [-30, -6, 6, 3, 1.3], [-14, -4.6, 4, 2.4, 1.1], [8, -3.4, 2.4, 1.8, 1, "bloc"], [70, -4, 3, 2.2, 0.9, "bloc"], [44, -5, 2.6, 2, 0.8, "bloc"],
  // stâncile de deasupra primului cot (6859)
  [112, 4, 2.6, 1.6, 0.8, "bloc"], [128, 4.4, 3, 1.8, 0.9, "bloc"], [222, -5, 4, 2.6, 1.1],
  ...risipiti([[24, 90, -2, -13, 22, 0.7, 1.6, 0.42], [24, 90, 2.4, 9, 10, 0.6, 1.2, 0.4], [146, 252, -2, -13, 34, 0.7, 1.7, 0.42], [250, 340, 2, 15, 50, 0.7, 1.8, 0.45], [342, 366, -2, -12, 14, 0.7, 1.6, 0.55], [366, 392, 2, 13, 20, 0.7, 1.9, 0.55], [652, 684, -2, -14, 24, 0.7, 2, 0.6], [862, 892, 2.2, 11, 34, 0.7, 1.6, 0.5]]),
  // pietre în smirdar și în pajiște
  [800, 4, 2.6, 1.8, 0.8, "bloc"], [905, 5, 2, 1.4, 0.7, "bloc"], [1052, 3, 1.8, 1.2, 0.5, "bloc"], [1186, 7, 3, 2, 1.5, "bloc"], [1310, -4, 2.2, 1.4, 0.7, "bloc"], [3135, 6, 3, 2, 1.1, "bloc"],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [-30, 95, -7, 7, 90, 0.15, 0.7], [140, 256, -12, 6, 110, 0.15, 0.65], [250, 345, 1.4, 14, 180, 0.2, 0.75], [250, 345, -8, -1.2, 110, 0.2, 0.8], [342, 366, -14, 8, 90, 0.25, 0.9], [366, 394, -6, 13, 70, 0.2, 0.8], [400, 640, -3, 3, 26, 0.15, 0.5], [645, 690, -9, 6, 46, 0.18, 0.7], [850, 895, 1.6, 12, 70, 0.2, 0.8], [900, 1020, -3, 4, 26, 0.15, 0.5], [1174, 1204, 2.6, 6, 12, 0.12, 0.35], [1312, 1345, -3, 4, 26, 0.2, 0.7], [1424, 1465, -3, 4, 18, 0.15, 0.5], [2920, 3130, -3, 4, 24, 0.12, 0.4],
]);

/** smirdar, afin și anini: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([
  // smirdarul de pe coasta dinspre munte și de sub potecă
  [92, 136, 1.6, 8, 26, 0.4, 0.9, 0.7], [150, 250, -2, -9, 26, 0.4, 0.8, 0.6], [386, 655, 1.4, 6, 380, 0.45, 1, 0.75], [386, 655, 6, 20, 420, 0.7, 1.4, 0.55], [470, 655, -3, -9, 40, 0.35, 0.7, 0.55], [690, 812, 1.4, 14, 300, 0.45, 1.1, 0.7], [700, 850, -2.4, -9, 70, 0.35, 0.8, 0.55], [895, 1090, 1.4, 14, 420, 0.4, 0.95, 0.6], [1000, 1180, -1.6, -12, 220, 0.35, 0.8, 0.5], [1092, 1180, 1.4, 12, 160, 0.4, 0.8, 0.5], [1206, 1420, 1.4, 14, 380, 0.4, 0.9, 0.6], [1206, 1420, -1.4, -14, 380, 0.4, 0.9, 0.6], [1480, 1680, 6, 20, 90, 0.5, 1, 0.5], [1480, 1680, -5, -20, 110, 0.5, 1.1, 0.5], [1690, 1990, 2, 9, 90, 0.5, 1, 0.55], [1960, 2060, -1.6, -9, 60, 0.4, 0.8, 0.5],
  // aninii
  [1426, 1460, 3, 9, 14, 1.2, 2, 1.25], [1466, 1530, 4.5, 14, 18, 1.2, 2, 1.1], [1500, 1560, -5, -14, 16, 1.2, 2, 1.1], [1590, 1680, -5, -16, 24, 1.2, 2.2, 1.2], [1600, 1680, 6, 18, 12, 1.2, 2, 1.2], [1712, 1960, 2.6, 13, 130, 1.2, 2.3, 1.45], [1760, 1970, -3, -13, 105, 1.1, 2.1, 1.4], [2040, 2380, 2.6, 13, 190, 1.2, 2.4, 1.5], [2030, 2380, -2.8, -12, 160, 1.1, 2.1, 1.4], [2400, 2640, 2.6, 10, 95, 1.1, 2.1, 1.4], [2440, 2640, -3, -9, 60, 1, 1.9, 1.3], [2900, 2950, -2.6, -8, 12, 0.7, 1.3, 0.9],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1), d = intre(d0, d1); return [s, pe(s, Math.sign(d) * Math.max(Math.abs(d), r + 0.7)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

const FETE: Reteta["fete"] = ([
  [-20, 92, -26, 24, "grohotis", 0.6], [92, 138, -14, 3, "grohotis", 0.35], [146, 252, -20, 14, "grohotis", 0.65], [252, 392, -30, 30, "grohotis", 0.95], [560, 700, -60, -16, "grohotis", 0.9], [650, 688, -20, 5, "grohotis", 0.9], [852, 894, -4, 14, "grohotis", 0.9], [1176, 1204, -3, 6, "grohotis", 0.5], [1316, 1340, -2, 3, "grohotis", 0.4],
  [3000, 3095, 1, 9, "pamant", 0.4], [3098, 3135, 1, 8, "pamant", 0.8],
] as const).map(([a, b, d0, d1, fel, tare]) => { const m = (a + b) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });
const lat2 = (s: number, a: number, b: number): [number, number] => { const [u, v] = [pe(s, a), pe(s, b)]; return [Math.min(u, v), Math.max(u, v)]; };

/** coasta foarte înclinată de grohotiș de sub șa (vreo 40°), traversată pe un fir de un metru, între primele coturi */
const PERICULOASE: Reteta["periculoase"] = [[28, 235]];

const sectiunea: Reteta = {
  id: "tds-17", nume: "TDS 17: Pas d'Outray – Plan du Mont", descriere: "Traseul cursei TDS, secțiunea 17",
  sensuri: [
    { nume: "Spre Plan du Mont", verb: "Spre Plan du Mont", bucata: "De la Pas d'Outray la Plan du Mont", capat: "Ai ajuns la Plan du Mont", rest: "Aici se termină secțiunea 17." },
    { nume: "Spre Pas d'Outray", verb: "Spre Pas d'Outray", bucata: "De la Plan du Mont la Pas d'Outray", capat: "Ai ajuns la Pas d'Outray", rest: "Aici începe secțiunea 17." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 3372, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 260, molidis: true, coroane: 0.11, sist: true, lespezi: 0.95, pamantTon: [0.8, 0.79, 0.77], pamantNegru: [-170, -385], inierbat: 0.55, vreme: { toamna: 0, nori: 0, senin: 0.8 },
  lumina: { piatra: 1.35, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e, padure: 1.5 },
  ancore: ANCORE, bucati: BUCATI, drumuri: [], locuri: LOCURI, sus: SUS,
  // parcarea de pietriș de la ieșirea din pădure și curba drumului
  curti: [[3300, 3322, ...lat2(3310, -16, 2), "pietris"]],
  caseAltfel: [[0, { etaje: 1, pereti: "lemn", acoperis: "rosu" }], [1, { etaje: 2, pereti: "lemn", acoperis: "tabla" }]],
  tabara: [["masa", 3288, pe(3288, 12), 40]],
  lanturi: [], periculoase: PERICULOASE, hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, tufeVerzi: true, marcaje: [],
  stalpi: [[24, pe(24, -1.6), [["Plan du Mont", "", 0], ["Col de la Gittaz", "", 3.14]]], [1702, pe(1702, 3), [["Plan du Mont", "", 0], ["Pas d'Outray", "", 3.14]]]],
  pereti: [], arbori: [[212, pe(212, -3), 4], [1148, pe(1148, 6), 5], [1152, pe(1152, -4), 7], [1278, pe(1278, 7), 5], [1745, pe(1745, -4), 8], [1722, pe(1722, 5), 8]], codru: [[2935, 3000, 2], [3020, 3085, 3]],
  plante: [[1720, 1970, "feriga", 0.9, 1.2, 6], [2020, 2400, "feriga", 2, 1.1, 6], [2020, 2400, "zburatoare", 0.7, 1, 4], [2400, 2640, "feriga", 1.4, 1.2, 6], [2640, 2900, "feriga", 0.7, 1.2, 6], [3130, 3255, "feriga", 1.6, 1.2, 6]],
  fiare: [], scari: [], busteni: [[3015, 6, 20, 5, 0.12], [2700, 4, 60, 4, 0.12]], cioturi: [[2712, pe(2712, 3), 0.25, 0.5], [3040, pe(3040, 4), 0.22, 0.4]], radacini: [[2700, 2760, 6], [2915, 3090, 14]],
  fete: FETE,
  iarba: [[-40, 390, 0.4, 0.4, 0.05], [390, 650, 0.7, 0.6, 0.1], [650, 900, 0.55, 0.5, 0.1], [900, 1470, 0.7, 0.7, 0.15], [1470, 1710, 0.8, 0.8, 0.3], [1710, 2640, 1, 0.5, 0.4], [2640, 3110, 0.5, 0.2, 0.1], [3110, 3270, 0.8, 0.4, 0.3], [3270, 3420, 0.45, 0.5, 0.1]],
};
export default sectiunea;
