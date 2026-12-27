// TDS, secțiunea 15: La Gittaz – Col de la Gittaz. Metrii sunt de deasupra caselor de la La Gittaz (s = 0). Secunda din film ↔ metrul vine din altitudinea scrisă pe imagine și din repere: case, drum, coturi, șopron, ruină, firul de apă, poteca lată.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[44, -30], [72, 8], [180, 178], [300, 320], [420, 413], [540, 521], [660, 620], [780, 792], [900, 872], [1020, 1076], [1140, 1179], [1260, 1351], [1380, 1465], [1428, 1556], [1500, 1680], [1620, 1890], [1680, 2025], [1740, 2130], [1860, 2321], [1980, 2513], [2070, 2675], [2130, 2745], [2220, 2900], [2250, 2965], [2348, 3132], [2460, 3279], [2532, 3348], [2580, 3392], [2700, 3496], [2774, 3558], [2820, 3600], [2940, 3795], [3060, 3903], [3105, 3974], [3164, 4040], [3270, 4270], [3315, 4350], [3420, 4590], [3540, 4775], [3660, 4926], [3780, 5095], [3825, 5165], [3870, 5235], [3925, 5337]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 168, 1], [168, 222, -1], [222, 242, 1], [242, 274, -1], [274, 286, 1], [286, 296, -1], [296, 334, 1], [334, 398, -1], [398, 414, 1], [414, 492, -1], [492, 744, 1], [744, 780, -1], [780, 796, 1], [796, 848, -1], [848, 884, 1], [884, 1038, -1], [1038, 1054, 1], [1054, 1162, -1], [1162, 1190, 1], [1190, 1270, -1], [1270, 1300, 1], [1300, 1570, -1], [1570, 1764, 1], [1764, 2024, -1], [2024, 2540, 1], [2540, 2790, -1], [2790, 2854, 1], [2854, 2972, -1], [2972, 3058, 1], [3058, 3226, -1], [3226, 3252, 1], [3252, 3298, -1], [3298, 3458, 1], [3458, 3594, -1], [3594, 3640, 1], [3640, 3666, -1], [3666, 3686, 1], [3686, 3738, -1], [3738, 3764, 1], [3764, 3802, -1], [3802, 3812, 1], [3812, 3846, -1], [3846, 3880, 1], [3880, 3932, -1], [3932, 3952, 1], [3952, 3966, -1], [3966, 4016, 1], [4016, 4044, -1], [4044, 4430, 1], [4430, 4450, -1], [4450, 4472, 1], [4472, 4492, -1], [4492, 4548, 1], [4548, 4834, -1], [4834, 4866, 1], [4866, 5378, -1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)?.[2] ?? -1, pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);

/** sorți care ies mereu la fel */
let samanta = 15; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** pietre împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime, cât rămâne liber de la mijlocul potecii] */
const camp = (l: [number, number, number, number, number, number, number, number?, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.55, liber = 0.9]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), liber + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }));
/** o fâșie de-a lungul potecii, tăiată unde se schimbă partea dinspre munte */
const fasie = <T,>(l: [number, number, number, number, T][]) => l.flatMap(([a, b, d0, d1, r]) => SUS.filter(([p, q]) => q > a && p < b).map(([p, q, e]): [number, number, number, number, T] => [Math.max(a, p), Math.min(b, q), Math.min(d0 * e, d1 * e), Math.max(d0 * e, d1 * e), r]));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 0.7, pietris: 0.05, bolovani: 0.03, stanca: 0, mal: 0, verde: 0.75 }, // iarbă călcată, printre case și pajiște
  { de: 110, lat: 1.9, pietris: 0.12, bolovani: 0.04, stanca: 0, mal: 0.05, verde: 0.6 }, // două făgașe prin iarbă
  { de: 325, lat: 0.5, pietris: 0.25, bolovani: 0.06, stanca: 0, mal: 0.2 }, // firul de pământ
  { de: 580, lat: 0.65, pietris: 0.75, bolovani: 0.2, stanca: 0, mal: 0.2 }, // bucata cu pietriș
  { de: 640, lat: 0.45, pietris: 0.2, bolovani: 0.08, stanca: 0, mal: 0.2 },
  { de: 780, lat: 0.36, pietris: 0.1, bolovani: 0.03, stanca: 0, mal: 0.15, verde: 0.4 }, // prin iarba înaltă
  { de: 866, lat: 0.45, pietris: 0.2, bolovani: 0.06, stanca: 0, mal: 0.25 },
  { de: 1052, lat: 0.95, pietris: 0.2, bolovani: 0.04, stanca: 0, mal: 0.2, verde: 0.35 }, // făgașe
  { de: 1120, lat: 0.42, pietris: 0.15, bolovani: 0.04, stanca: 0, mal: 0.25 },
  { de: 1400, lat: 0.5, pietris: 0.4, bolovani: 0.3, stanca: 0, mal: 0.25 }, // pietrele de sub drum
  { de: 1470, lat: 0.5, pietris: 0.2, bolovani: 0.06, stanca: 0, mal: 0.25 },
  { de: 1552, lat: 3.6, pietris: 0.95, bolovani: 0.03, stanca: 0, mal: 0.1 }, // drumul de pietriș cenușiu
  { de: 1715, lat: 2.9, pietris: 0.95, bolovani: 0.03, stanca: 0, mal: 0.1, verde: 0.22 }, // două făgașe, cu iarbă pe mijloc
  { de: 2000, lat: 3.4, pietris: 0.95, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.08 }, // cotul de la firul de apă
  { de: 2050, lat: 2.7, pietris: 0.95, bolovani: 0.03, stanca: 0, mal: 0.1, verde: 0.08 },
  { de: 2074, lat: 2.7, pietris: 0.95, bolovani: 0.03, stanca: 0, mal: 0.1, verde: 0.24 },
  { de: 2300, lat: 2.9, pietris: 0.9, bolovani: 0.06, stanca: 0, mal: 0.1, verde: 0.15 },
  { de: 2440, lat: 2.6, pietris: 0.95, bolovani: 0.03, stanca: 0, mal: 0.1, verde: 0.24 },
  { de: 2525, lat: 3.4, pietris: 0.95, bolovani: 0.04, stanca: 0, mal: 0.1 }, // serpentină
  { de: 2580, lat: 2.7, pietris: 0.95, bolovani: 0.03, stanca: 0, mal: 0.1, verde: 0.22 },
  { de: 2660, lat: 3.4, pietris: 0.95, bolovani: 0.04, stanca: 0, mal: 0.1 },
  { de: 2705, lat: 2.7, pietris: 0.95, bolovani: 0.03, stanca: 0, mal: 0.1, verde: 0.22 },
  { de: 2780, lat: 3.2, pietris: 0.95, bolovani: 0.04, stanca: 0, mal: 0.1, verde: 0.08 }, // două coturi strânse
  { de: 2850, lat: 2.7, pietris: 0.9, bolovani: 0.03, stanca: 0, mal: 0.1, verde: 0.2 },
  { de: 2945, lat: 3.6, pietris: 0.95, bolovani: 0.05, stanca: 0, mal: 0.1 }, // cotul de deasupra ravenei
  { de: 2990, lat: 2.4, pietris: 0.6, bolovani: 0.04, stanca: 0, mal: 0.1, verde: 0.4 },
  { de: 3102, lat: 1.8, pietris: 0.08, bolovani: 0.02, stanca: 0, mal: 0, verde: 0.9 }, // pajiștea ruinei, abia se vede drumul
  { de: 3146, lat: 2.2, pietris: 0.65, bolovani: 0.08, stanca: 0, mal: 0.15, verde: 0.4 }, // făgașe spălate de ape
  { de: 3250, lat: 0.8, pietris: 0.3, bolovani: 0.04, stanca: 0, mal: 0.15, verde: 0.1 }, // un singur fir
  { de: 3288, lat: 2.1, pietris: 0.8, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.4 },
  { de: 3322, lat: 2, pietris: 0.45, bolovani: 0.12, stanca: 0, mal: 0.2, verde: 0.15 }, // spre firul de apă
  { de: 3342, lat: 2.8, pietris: 0.8, bolovani: 0.35, stanca: 0, mal: 0.1 }, // trecerea peste firul de apă
  { de: 3392, lat: 2, pietris: 0.5, bolovani: 0.15, stanca: 0, mal: 0.35, verde: 0.3 }, // mai multe fire în mal
  { de: 3424, lat: 0.8, pietris: 0.35, bolovani: 0.06, stanca: 0, mal: 0.25 },
  { de: 3500, lat: 0.7, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 3546, lat: 0.9, pietris: 0.6, bolovani: 0.3, stanca: 0, mal: 0.15 }, // văiuga
  { de: 3572, lat: 0.6, pietris: 0.3, bolovani: 0.06, stanca: 0, mal: 0.25 },
  { de: 3604, lat: 0.5, pietris: 0.12, bolovani: 0.02, stanca: 0, mal: 0.05, verde: 0.55 },
  { de: 3680, lat: 0.6, pietris: 0.25, bolovani: 0.03, stanca: 0, mal: 0.1, verde: 0.2 },
  { de: 3780, lat: 1.2, pietris: 0.35, bolovani: 0.03, stanca: 0, mal: 0.05, verde: 0.4 }, // două fire alăturate
  { de: 3888, lat: 0.7, pietris: 0.3, bolovani: 0.02, stanca: 0, mal: 0.05 },
  { de: 3974, lat: 0.4, pietris: 0.03, bolovani: 0.02, stanca: 0, mal: 0, verde: 0.97 }, // peste pajiște, fără potecă
  { de: 4040, lat: 0.42, pietris: 0.12, bolovani: 0.04, stanca: 0, mal: 0.05, verde: 0.45 },
  { de: 4170, lat: 0.45, pietris: 0.25, bolovani: 0.1, stanca: 0, mal: 0.15, verde: 0.2 },
  { de: 4262, lat: 0.7, pietris: 0.65, bolovani: 0.2, stanca: 0, mal: 0.3 }, // ruptura cu pământ gol
  { de: 4300, lat: 0.5, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0.25 },
  { de: 4345, lat: 0.75, pietris: 0.75, bolovani: 0.15, stanca: 0, mal: 0.25 }, // pietrișul alb
  { de: 4425, lat: 0.45, pietris: 0.2, bolovani: 0.03, stanca: 0, mal: 0.05, verde: 0.3 }, // șaua de iarbă
  { de: 4585, lat: 1, pietris: 0.25, bolovani: 0.05, stanca: 0, mal: 0.2 }, // scurmătura de pe coamă
  { de: 4604, lat: 0.5, pietris: 0.2, bolovani: 0.04, stanca: 0, mal: 0.25 }, // firul de pe coastă
  { de: 4680, lat: 0.5, pietris: 0.35, bolovani: 0.25, stanca: 0, mal: 0.25 },
  { de: 4712, lat: 0.48, pietris: 0.2, bolovani: 0.04, stanca: 0, mal: 0.25 },
  { de: 4790, lat: 0.42, pietris: 0.05, bolovani: 0.02, stanca: 0, mal: 0.05, verde: 0.7 }, // prin iarbă
  { de: 4926, lat: 1.5, pietris: 0.4, bolovani: 0.12, stanca: 0, mal: 0.4 }, // poteca lată de pământ gălbui
  { de: 4950, lat: 2.3, pietris: 0.45, bolovani: 0.2, stanca: 0, mal: 0.5 },
  { de: 5085, lat: 1.2, pietris: 0.25, bolovani: 0.08, stanca: 0, mal: 0.2, verde: 0.3 },
  { de: 5104, lat: 0.6, pietris: 0.05, bolovani: 0.03, stanca: 0, mal: 0, verde: 0.8 }, // șaua mică
  { de: 5150, lat: 0.8, pietris: 0.35, bolovani: 0.15, stanca: 0, mal: 0.1, verde: 0.5 }, // pe sub grohotiș
  { de: 5205, lat: 0.45, pietris: 0.06, bolovani: 0.05, stanca: 0, mal: 0, verde: 0.8 }, // printre lespezi
  { de: 5290, lat: 0.42, pietris: 0.1, bolovani: 0.15, stanca: 0, mal: 0.05, verde: 0.55 },
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "La Gittaz" }, { s: 110, nume: "Făgașele prin iarbă" }, { s: 325, nume: "Spinarea cu măcriș" }, { s: 866, nume: "Coasta de deasupra văii" }, { s: 1554, nume: "Drumul de pietriș" }, { s: 2025, nume: "Cotul de la firul de apă" }, { s: 2086, nume: "Șopronul de lemn" }, { s: 2540, nume: "Serpentinele" }, { s: 3130, nume: "Ruina de piatră" }, { s: 3348, nume: "Firul de apă de deasupra ravenei" },
  { s: 3500, nume: "Coasta de iarbă" }, { s: 3700, nume: "Pajiștile de sus" }, { s: 3974, nume: "Peste pajiște, fără potecă" }, { s: 4265, nume: "Ruptura cu pământ gol" }, { s: 4440, nume: "Șaua de iarbă" }, { s: 4604, nume: "Pe sub coamă" }, { s: 4930, nume: "Poteca lată de pământ" }, { s: 5110, nume: "Șaua mică" }, { s: 5210, nume: "Printre lespezi" }, { s: 5330, nume: "Col de la Gittaz" },
];

const STANCI: Reteta["stanci"] = camp([
  [-30, 230, -12, 12, 22, 0.2, 0.6], [150, 420, -12, 10, 40, 0.2, 0.9], [420, 860, -10, 10, 24, 0.15, 0.6], [1380, 1475, -5, 8, 26, 0.2, 0.9], [3334, 3372, 1.8, 7, 26, 0.12, 0.5, 0.5, 1.7], [3334, 3400, -8, -1.8, 26, 0.12, 0.5, 0.5, 1.7],
  [3470, 3600, -12, 12, 44, 0.2, 1], [3962, 4010, -9, 9, 90, 0.1, 0.45, 0.5, 0.4], [4040, 4180, 3, 14, 20, 0.2, 0.8], [4200, 4262, -9, -1, 30, 0.12, 0.5], [4262, 4430, -8, 9, 130, 0.08, 0.4], [4640, 4712, -12, -1.5, 60, 0.2, 0.9], [4950, 5085, -4, -1.3, 40, 0.08, 0.3, 0.5, 1.3],
  [5150, 5204, -9, -1.2, 110, 0.15, 0.7], [5195, 5380, -14, 14, 150, 0.2, 1.1, 0.35], [5195, 5380, -34, -10, 110, 0.4, 1.8, 0.35], [5195, 5380, 10, 34, 110, 0.4, 1.8, 0.35],
]);
/** Stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, felul] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan"];
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // blocul de lângă fir (22:00), pietrele de pe coasta de după firul de apă (43:30–45:30)
  [1392, 7, 3.4, 2.2, 0.9, "bloc"], [3412, -7, 2, 1.6, 1.1, "bloc"], [3478, 6, 3.4, 1.6, 0.7], [3492, 8, 4, 2, 0.8], [3530, -6, 2.4, 1.6, 0.8, "bloc"], [3540, -9, 2, 1.4, 0.8, "bloc"],
  // coasta de sub coamă (58:00) și lespezile de deasupra potecii late (61:45, 62:30)
  [4668, -7, 7, 3, 1.4], [4684, -10, 8, 4, 1.6], [4962, -9, 6, 2.6, 1.1], [4976, -14, 6, 3, 1.3], [5040, -10, 6, 3, 1.3],
  // stânca de sub vârf (64:15) și lespezile din șa (64:30–65:30)
  [5204, -5.5, 5, 2.6, 1], [5211, -9.5, 6, 3.4, 1.1], [5212, 6, 3, 1.8, 0.6, "bloc"], [5232, 4.4, 2, 1.4, 0.45, "bloc"], [5238, 6.4, 2.6, 1.6, 0.5, "bloc"], [5244, -8, 3, 2, 0.5, "bloc"], [5262, -11, 3.4, 2, 0.5], [5278, 4, 2.4, 1.6, 0.45, "bloc"], [5286, -6, 2.8, 2, 0.5, "bloc"], [5298, -9, 6, 3.4, 0.8], [5304, 7, 4, 2.4, 0.6], [5310, -5.4, 3.4, 2.4, 0.6, "bloc"], [5324, 11, 5, 3, 0.7], [5332, -13, 6, 3, 0.9], [5250, 14, 7, 3, 1], [5290, 18, 8, 3.4, 1.1], [5270, -20, 8, 3.4, 1.1],
] as Colt[]).map(([s, d, lung, lat, h, fel]) => [s, pe(s, d), lung, lat, h, fel]);

/** malurile tăiate de drum, de pietriș cenușiu, și pământul gol de sus: [de la, până la, laterala de la, până la, [felul, cât de tare]] */
type Fel = [NonNullable<Reteta["fete"]>[number][4], number];
const FETE: Reteta["fete"] = fasie<Fel>([
  [1890, 2010, -9, -2, ["grohotis", 0.6]], [2034, 2068, 2, 9, ["grohotis", 0.6]], [2120, 2168, 2, 8, ["grohotis", 0.6]], [2320, 2425, 2, 8, ["grohotis", 0.6]], [2735, 2785, -8, -2, ["grohotis", 0.75]], [2866, 2930, -8, -2, ["grohotis", 0.6]], [2972, 3010, 2, 7, ["grohotis", 0.5]], [2690, 2730, -7, -2, ["pamant", 0.4]],
  [3338, 3380, -9, 5, ["grohotis", 0.55]], [3385, 3412, 0.5, 8, ["pamant", 0.65]], [3548, 3568, -3, 5, ["grohotis", 0.5]], [3976, 4006, -8, 8, ["grohotis", 0.4]],
  [4262, 4290, -5, 6, ["pamant", 0.5]], [4292, 4350, -10, -1, ["grohotis", 0.35]], [4338, 4362, 1, 9, ["grohotis", 0.6]], [4362, 4420, -5, 6, ["grohotis", 0.35]], [4584, 4600, -2, 1.4, ["pamant", 0.6]], [4640, 4705, -9, -1.5, ["grohotis", 0.35]],
  [4945, 5084, -4.2, -0.8, ["galben", 0.9]], [5150, 5203, -8, -1, ["grohotis", 0.75]],
]).map(([a, z, l0, l1, [fel, tare]]) => [a, z, l0, l1, fel, tare]);
/** măcriș roșcat și brusturi, pe marginea potecii și în jurul ruinei */
const PLANTE: Reteta["plante"] = fasie<["stevie" | "brusture", number]>([
  [-30, 110, 1, 9, ["brusture", 1.6]], [110, 325, -7, -1.4, ["brusture", 2.2]], [325, 480, -7, -1, ["brusture", 1.4]], [480, 760, -6, -0.7, ["stevie", 0.4]], [620, 760, 0.7, 6, ["stevie", 0.45]], [780, 900, -6, 6, ["stevie", 0.4]], [900, 1040, -5, 5, ["brusture", 0.7]], [1330, 1440, -5, -0.7, ["stevie", 1]], [1570, 1690, -5, -2.4, ["stevie", 0.35]], [2140, 2260, -6, -2, ["stevie", 0.6]],
  [3060, 3240, -9, -1.6, ["stevie", 0.8]], [3060, 3240, 1.6, 9, ["stevie", 0.8]], [3080, 3240, -8, -1.5, ["brusture", 1.2]], [3080, 3240, 1.5, 8, ["brusture", 1.2]], [3240, 3330, -7, -1.2, ["stevie", 0.8]], [3240, 3330, 1.4, 7, ["stevie", 0.6]],
]).map(([a, z, l0, l1, [fel, des]]) => [a, z, fel, des, l0, l1]);

const sectiunea: Reteta = {
  id: "tds-15", nume: "TDS 15: La Gittaz – Col de la Gittaz", descriere: "Traseul cursei TDS, secțiunea 15",
  sensuri: [
    { nume: "Spre Col de la Gittaz", verb: "Spre Col de la Gittaz", bucata: "De la La Gittaz la Col de la Gittaz", capat: "Ai ajuns la Col de la Gittaz", rest: "Aici se termină secțiunea 15." },
    { nume: "Spre La Gittaz", verb: "Spre La Gittaz", bucata: "De la Col de la Gittaz la La Gittaz", capat: "Ai ajuns la La Gittaz", rest: "Aici începe secțiunea 15." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 5337, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, inierbat: 0.75, rauLat: 0.3,
  vreme: { toamna: 0, nori: 0, senin: 1, limbi: [430, 0.3] }, zapadaCurata: true,
  // două petice pe versantul din dreapta, sub șaua de iarbă (54:15–55:15)
  peticeZapada: [[-30, -902, 11, 4, 20], [-86, -962, 7, 2.5, 30]],
  lumina: { piatra: 1.35, straturi: 0.6, pietris: 1.05, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, pamantTon: [0.8, 0.75, 0.67],
  ancore: ANCORE, bucati: BUCATI, locuri: LOCURI, sus: SUS,
  // casele din La Gittaz, în spate, la plecare; șopronul de lemn de la 2086; ruina de la 3130 are doar două ziduri
  caseAltfel: [[0, { fel: -1 }], [1, { fel: -1 }], [2, { etaje: 1, pereti: "hambar", acoperis: "tabla" }], [3, { fel: -1 }], [4, { etaje: 2, pereti: "piatra", acoperis: "tabla" }], [5, { etaje: 1, pereti: "piatra", acoperis: "tabla" }], [6, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [7, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }]],
  imprejmuiri: [[1572, 1690, pe(1600, 3.4), 1, "sarma"], [3127, 3130, pe(3128, 4.5), 1.2, "zid"], [3134, 3137, pe(3135, 4.5), 1.1, "zid"]], ziduriInLung: true,
  stalpi: [[1556, pe(1556, 5.2), [["Col de la Gittaz", "", -1.2], ["La Gittaz", "", 2.6]]]],
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, marcaje: [], pereti: [], arbori: [[4, pe(4, 12), 4]], codru: [], scari: [], busteni: [], cioturi: [], radacini: [], fiare: [],
  fete: FETE, plante: PLANTE,
  iarba: [[-40, 325, 0.45, 0.5, 0.15], [325, 620, 0.5, 0.5, 0.2], [620, 1400, 0.75, 0.5, 0.5], [1400, 1552, 0.6, 0.4, 0.3], [1552, 2600, 0.55, 0.5, 0.25], [2600, 3060, 0.45, 0.4, 0.1], [3060, 3340, 0.5, 0.3, 0.1], [3340, 3600, 0.5, 0.4, 0.15], [3600, 3966, 0.32, 0.4, 0.05], [3966, 4040, 0.28, 0.4, 0], [4040, 4260, 0.35, 0.4, 0.05], [4260, 4430, 0.25, 0.25, 0], [4430, 4600, 0.38, 0.5, 0.05], [4600, 4930, 0.48, 0.5, 0.1], [4930, 5100, 0.45, 0.6, 0.1], [5100, 5400, 0.35, 0.5, 0.05]],
};
export default sectiunea;
