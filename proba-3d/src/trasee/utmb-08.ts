// UTMB, secțiunea 08: La Balme – Croix du Bonhomme. Metrii sunt de la La Balme (s = 0). Secunda din film ↔ metrul: din altitudinea scrisă pe imagine, potrivită cu relieful din 50 în 100 m.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[16622, 0], [16656, 50], [16700, 100], [16734, 140], [16762, 165], [16795, 205], [16822, 250], [16852, 300], [16870, 325], [16898, 385], [17010, 487], [17066, 577], [17130, 630], [17190, 678], [17265, 725], [17335, 777], [17385, 817], [17415, 868], [17430, 922], [17490, 1125], [17604, 1442], [17644, 1498], [17700, 1560], [17745, 1595], [17783, 1680], [17835, 1777], [17865, 1820], [17910, 1877], [18050, 1985], [18120, 2080], [18162, 2140], [18232, 2270], [18275, 2370], [18325, 2470], [18362, 2560], [18422, 2680], [18465, 2750], [18512, 2790], [18540, 2830], [18587, 2880], [18675, 2980], [18750, 3050], [18785, 3080], [18840, 3115], [18908, 3185], [18967, 3280], [19060, 3395], [19125, 3470], [19200, 3540], [19252, 3585], [19290, 3640], [19325, 3680], [19360, 3780], [19404, 3840], [19437, 3882], [19480, 3934], [19524, 3995], [19584, 4097], [19620, 4142], [19640, 4180], [19712, 4280], [19752, 4370], [19812, 4480], [19848, 4542], [19872, 4580], [19908, 4677], [19966, 4777], [20016, 4877], [20052, 4975], [20112, 5030], [20148, 5060], [20208, 5095], [20244, 5130], [20284, 5178], [20312, 5205], [20345, 5230], [20385, 5290], [20440, 5375], [20472, 5425], [20504, 5470], [20536, 5540], [20556, 5625], [20563, 5656]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-60, 1822, -1], [1822, 2745, 1], [2745, 3190, -1], [3190, 3285, 1], [3285, 3645, -1], [3645, 5720, 1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)![2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);
/** sorți care ies mereu la fel */
let samanta = 11; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.55]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 1 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.8)).toFixed(2), 0.42]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 2.8, pietris: 0.75, bolovani: 0.35, stanca: 0, mal: 0.3 },
  { de: 55, lat: 2.4, pietris: 0.7, bolovani: 0.8, stanca: 0, mal: 0.8 }, // drum vechi, spălat, pe muchia morenei
  { de: 200, lat: 1.3, pietris: 0.7, bolovani: 0.3, stanca: 0, mal: 0.3 },
  { de: 380, lat: 0.9, pietris: 0.35, bolovani: 0.6, stanca: 0, mal: 0.7 }, // urcușul de pământ cu pietre
  { de: 600, lat: 1.5, pietris: 0.7, bolovani: 0.75, stanca: 0, mal: 0.4 },
  { de: 720, lat: 1.9, pietris: 0.8, bolovani: 0.8, stanca: 0, mal: 0.6 },
  { de: 812, lat: 1.1, pietris: 0.55, bolovani: 0.8, stanca: 0, mal: 0.4 },
  { de: 885, lat: 3, pietris: 0.7, bolovani: 0.15, stanca: 0, mal: 0.3 }, // drumul lat, pe lângă apă
  { de: 1440, lat: 3.4, pietris: 0.9, bolovani: 0.5, stanca: 0, mal: 0 },
  { de: 1507, lat: 1.1, pietris: 0.45, bolovani: 0.7, stanca: 0, mal: 0.6 },
  { de: 1700, lat: 1.2, pietris: 0.6, bolovani: 0.65, stanca: 0, mal: 0.4 },
  { de: 1930, lat: 1.7, pietris: 0.7, bolovani: 0.9, stanca: 0, mal: 0.6 }, // printre lespezi de șist
  { de: 2070, lat: 1.7, pietris: 0.75, bolovani: 0.7, stanca: 0, mal: 0.4 },
  { de: 2290, lat: 1.2, pietris: 0.55, bolovani: 0.35, stanca: 0, mal: 0.4 },
  { de: 2540, lat: 1.5, pietris: 0.65, bolovani: 0.8, stanca: 0, mal: 0.6 },
  { de: 2700, lat: 1, pietris: 0.8, bolovani: 1, stanca: 0, mal: 0 }, // peste grohotișul pârâului
  { de: 2815, lat: 1.2, pietris: 0.4, bolovani: 0.6, stanca: 0, mal: 0.5 },
  { de: 3030, lat: 1.5, pietris: 0.3, bolovani: 0.5, stanca: 0, mal: 0.9 }, // pământul ocru, surpat
  { de: 3195, lat: 1.2, pietris: 0.2, bolovani: 0.3, stanca: 0, mal: 0.7 },
  { de: 3440, lat: 1.7, pietris: 0.65, bolovani: 0.9, stanca: 0, mal: 0.6 },
  { de: 3590, lat: 2.2, pietris: 0.75, bolovani: 0.4, stanca: 0, mal: 0.2 }, // Col du Bonhomme
  { de: 3670, lat: 0.9, pietris: 0.35, bolovani: 0.2, stanca: 0, mal: 0.3 },
  { de: 3850, lat: 0.8, pietris: 0.6, bolovani: 1, stanca: 0, mal: 0.2 }, // traversarea, prin stâncă și grohotiș
  { de: 4090, lat: 0.9, pietris: 0.55, bolovani: 0.7, stanca: 0, mal: 0.3 },
  { de: 4205, lat: 0.9, pietris: 0.6, bolovani: 0.9, stanca: 0, mal: 0.2 },
  { de: 4550, lat: 0.7, pietris: 0.35, bolovani: 0.4, stanca: 0, mal: 0.4 },
  { de: 4660, lat: 0.9, pietris: 0.6, bolovani: 1, stanca: 0, mal: 0.2 },
  { de: 4840, lat: 0.7, pietris: 0.35, bolovani: 0.6, stanca: 0, mal: 0.4 },
  { de: 5085, lat: 0.9, pietris: 0.45, bolovani: 0.4, stanca: 0, mal: 0.5 },
  { de: 5160, lat: 0.8, pietris: 0.7, bolovani: 0.9, stanca: 0, mal: 0.2 }, // râpa neagră
  { de: 5240, lat: 1.7, pietris: 0.7, bolovani: 0.3, stanca: 0, mal: 0.2 },
  { de: 5400, lat: 1.4, pietris: 0.5, bolovani: 0.35, stanca: 0, mal: 0.4 },
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "La Balme" }, { s: 60, nume: "Pe muchia morenei" }, { s: 390, nume: "Urcușul prin pajiște" }, { s: 770, nume: "Colina cu stâlpul de curent" }, { s: 900, nume: "Drumul de pe lângă apă" }, { s: 1440, nume: "Conul de pietriș" }, { s: 1493, nume: "Puntea peste Bon Nant" }, { s: 1540, nume: "Prin arini" }, { s: 1820, nume: "Cotul de la capătul platoului" }, { s: 1940, nume: "Lespezile de șist" },
  { s: 2080, nume: "Pajiștile de sus" }, { s: 2700, nume: "Grohotișul pârâului" }, { s: 2830, nume: "Versantul de iarbă" }, { s: 3040, nume: "Pământul ocru" }, { s: 3200, nume: "Culmea cu făgașe" }, { s: 3450, nume: "Ultimul urcuș spre șa" }, { s: 3625, nume: "Col du Bonhomme" }, { s: 3680, nume: "Pe sub Rocher du Bonhomme" }, { s: 3850, nume: "Traversarea prin stâncă" }, { s: 3985, nume: "Petecul de zăpadă" }, { s: 4090, nume: "Polița cu iarbă" },
  { s: 4200, nume: "Printre stânci" }, { s: 4560, nume: "Peretele de lespezi" }, { s: 4660, nume: "Traversarea de sus" }, { s: 4980, nume: "Lespezile înclinate" }, { s: 5095, nume: "Pajiștea dinaintea râpei" }, { s: 5170, nume: "Râpa neagră" }, { s: 5250, nume: "Ultimul urcuș" }, { s: 5370, nume: "Col de la Croix du Bonhomme" }, { s: 5430, nume: "Coborârea spre refugiu" }, { s: 5610, nume: "Croix du Bonhomme" },
];

/** Stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, „bloc” = o piatră dintr-o bucată, „plan” = față plecată pe spate, spartă în lespezi, cât de aplecate sunt straturile în plus sau, la „plan”, cât de deschisă e piatra] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
/** colți mai mici, risipiți între cei văzuți în film: [de la, până la, laterala de la, până la, câți, cât de lungi, până la cât, cât ies față de lungime] */
const risipiti = (l: [number, number, number, number, number, number, number, number][], fel?: "bloc") => l.flatMap(([a, b, d0, d1, n, m0, m1, h]) => Array.from({ length: n }, (_, i): Colt => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.5, lat = w * (fel ? intre(0.6, 0.85) : intre(0.3, 0.45)), d = intre(d0, d1); return [Math.round(s), Math.sign(d) * Math.max(Math.abs(d), 1.4 + lat * 0.7), +w.toFixed(1), +lat.toFixed(1), +(w * h * intre(0.7, 1.3)).toFixed(1), fel]; }));
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // moreana, pajiștea și colina cu stâlpul (4:37–4:50)
  [90, -4, 2.2, 1.6, 1.2, "bloc"], [167, -3.6, 1.8, 1.4, 1.5, "bloc"], [328, 5, 2.4, 1.6, 1, "bloc"], [387, -4.4, 3.4, 2.6, 2, "bloc"], [381, 5, 1.8, 1.4, 1, "bloc"], [425, -4.6, 3, 1.8, 1, "bloc"], [470, -5.5, 2.6, 1.6, 0.9, "bloc"], [488, 4, 1.8, 1.4, 1, "bloc"], [495, -4, 3.4, 2.4, 1.6, "bloc"], [596, 6, 2.2, 1.8, 1.5, "bloc"], [600, 8.5, 1.6, 1.4, 1, "bloc"], [607, 4, 2.4, 1.5, 0.8, "bloc"], [622, -5, 6, 3, 1.1],
  [640, 3, 4, 1.6, 0.5], [672, 3.4, 5, 2, 0.8], [690, 3.6, 6, 2.4, 1.1], [782, 3.6, 3.2, 2.2, 2.6, "bloc"], [778, 9, 12, 5, 3], [790, 3.4, 2.2, 1.6, 1.3, "bloc"], [806, 4, 3.6, 2.6, 2.6, "bloc"], [812, 8, 9, 4, 2.2],
  // blocurile de lângă apă, la începutul drumului (17430–17470)
  ...risipiti([[925, 1010, 6, 16, 14, 1.2, 3.6, 0.55], [960, 1040, -6, -14, 6, 1, 2.6, 0.55]], "bloc"), [1022, -7, 2.6, 2, 1.7, "bloc"],
  [1500, -7, 5, 3, 2.6, "bloc"],
  // lespezile de șist, aplecate (18000–18100)
  [1940, 3, 4, 1.6, 0.6], [1965, 2.6, 7, 2.4, 0.7, "strate", 0.35], [1990, -3, 4, 1.8, 0.8], [2022, 3.4, 11, 3.6, 1.2, "strate", 0.35], [2032, -3, 8, 2.6, 0.9, "strate", 0.35], [2044, 3, 7, 2.6, 0.8, "strate", 0.3], [2052, -4, 6, 2.6, 0.8],
  ...risipiti([[2190, 2560, -14, 12, 14, 0.8, 2, 0.45]], "bloc"), [2562, -5.5, 4, 2.6, 1.2, "bloc"], [2592, -4, 2.2, 1.6, 0.8, "bloc"],
  // grohotișul pârâului (18435–18530)
  ...risipiti([[2690, 2810, -14, 14, 24, 1, 2.6, 0.5]], "bloc"), [2752, -4.4, 4, 3, 2, "bloc"], [2786, 5, 5, 3.4, 3, "bloc"], [2792, 9, 7, 4, 3.4, "bloc"], [2778, -4.4, 8, 3.4, 1.2], [2796, -4, 10, 4, 1.6], [2806, 3.2, 6, 2.2, 0.6], [2812, -4.6, 7, 3, 1.4], [2832, -5, 3.8, 2.4, 2, "bloc"], [2846, -3, 5, 2, 0.4],
  // versantul de iarbă (18600–18710)
  [2918, -6, 3, 1.4, 0.5], [2942, 2.6, 3, 1.2, 0.3], [2952, -3, 3.4, 1.6, 0.7, "bloc"], [2966, -6, 7, 3, 1], [2995, -9, 2, 1.4, 0.7, "bloc"], [3018, 3, 4, 1.4, 0.4],
  // colții bruni de peste pârâu și capul de stâncă de deasupra pământului ocru (18705–18780)
  [3006, 34, 18, 9, 8], [3022, 40, 20, 9, 9], [3040, 36, 14, 7, 6], [3085, -13, 13, 6, 5], [3095, -19, 12, 6, 5], [3060, -6, 6, 2.6, 1.4], [3072, -5, 6, 2.4, 1.6], [3112, 4, 5, 2, 0.9],
  // spre șa: lespezi și blocuri în malul din stânga (19050–19245)
  [3398, 3, 6, 2, 0.7], [3425, 3.4, 5, 2.2, 0.8], [3448, 3, 7, 2.4, 0.9], [3478, 3.2, 8, 2.8, 1.2], [3498, 3.4, 10, 3.6, 2], [3506, -3, 5, 2, 0.4], [3518, 4.4, 8, 3.4, 1.5], [3546, 3.4, 5, 2.2, 0.8], [3574, 4, 4, 2, 1.1],
  // de la șa, prin iarbă, până la bolovanul alb și colțul din dreapta (19320–19410)
  [3812, 3.7, 3.6, 2.6, 2.7, "bloc"], [3817, 3, 1.6, 1.2, 0.7, "bloc"], [3824, -3, 6, 2.6, 1.5], [3830, -5, 5, 2.4, 1.6], [3842, 9, 6, 3, 2],
  // traversarea prin stâncă (19416–19570)
  [3869, 2.6, 15, 4, 5, "plan"], [3868, 13, 14, 5, 4], [3879, 3, 1.8, 1.4, 1.2, "bloc"], [3887, 4, 3.8, 2.8, 3.2, "bloc"], [3883, 5.6, 2.4, 2, 2, "bloc"], [3890, -2.8, 3.4, 1.6, 0.8, "bloc"], [3896, 9, 12, 5, 3], [3904, 3, 2.6, 2, 1.5, "bloc"], [3908, 5.4, 2.2, 1.8, 1.2, "bloc"], [3937, 2.7, 19, 6, 4.4, "plan", 0.92], [3928, 10, 15, 6, 4], [3944, -3, 7, 2.6, 0.9], [3952, 7, 16, 6, 4], [3962, 2.6, 8, 2.4, 1.4], [3966, 9, 14, 5, 4], [3978, 4, 2.4, 1.8, 1.2, "bloc"], [3980, 8, 12, 5, 3.4],
  [3997, 8.4, 16, 6, 7], [4004, 13, 16, 6, 6], [4002, -2.9, 3, 2, 1.4, "bloc"], [4008, -3.4, 5, 2.4, 1.3], [4016, 5, 12, 5, 3.6], [4034, 5, 14, 5.4, 4], [4028, 11, 15, 6, 5], [4040, -3, 6, 2.2, 0.9], [4054, 4, 9, 3.6, 2], [4062, -3, 8, 2.8, 1.3], [4070, 7, 12, 5, 3],
  [4098, -3.6, 9, 3, 0.9], [4105, 8, 5, 2.4, 1.2, "bloc"], [4118, 8, 16, 6, 4], [4128, 4.4, 10, 4, 2.4],
  [4142, 2.6, 20, 5, 5, "plan", 0.95], [4138, 11, 18, 6, 6], [4146, -3, 7, 2.4, 0.9], [4160, 5, 15, 6, 4.4], [4166, 11, 16, 6, 5], [4163, -3.2, 9, 3, 1.4], [4186, 10, 18, 7, 6], [4178, 4, 5, 2.4, 1.4],
  [4212, 4, 14, 5, 3.4], [4222, 7, 16, 6, 4.4], [4217, -3.2, 9, 3.4, 1.8], [4234, 4, 3, 2.4, 2, "bloc"], [4246, 6, 14, 5, 3], [4258, 4.4, 12, 4.6, 2.4], [4252, -3, 7, 2.6, 1], [4270, 5, 13, 5, 2.8], [4274, 2.8, 1.8, 1.4, 1.2, "bloc"], [4286, -3.4, 6, 2.6, 0.9], [4292, 3.6, 5, 2.4, 1.3],
  [4309, 2.8, 21, 6, 5.4, "plan", 1.1], [4304, 12, 17, 6, 5], [4328, 5, 14, 5, 4], [4341, 4.4, 13, 5, 4], [4351, -3, 3.2, 2.2, 1.5, "bloc"], [4356, -4, 8, 3, 1.4], [4386, 5, 2.8, 2, 1.5, "bloc"], [4392, 3.4, 2, 1.5, 1, "bloc"],
  [4414, 4, 9, 4, 2.4], [4419, 3, 2.4, 1.8, 1.6, "bloc"], [4430, -3.4, 7, 2.8, 1.2], [4438, 5, 15, 5.4, 3], [4452, 7, 6, 4, 3.4, "bloc"], [4461, -3, 4, 2.8, 2.4, "bloc"], [4466, 4, 2.6, 2, 1.4, "bloc"], [4476, -9, 12, 6, 4], [4492, 9, 14, 6, 3.4], [4510, 4, 3.4, 2.4, 1.6, "bloc"], [4522, 3, 3.4, 2.6, 1.9, "bloc"], [4526, -3.4, 5, 2.6, 1.4], [4544, 3.8, 11, 4.4, 3], [4540, 9, 13, 5, 3],
  // peretele de lespezi (19872)
  [4579, 2, 52, 8.5, 9.5, "plan", 1.05],
  // traversarea de sus (19884–20030)
  [4642, 2.6, 15, 5, 2.4, "plan"], [4650, 9, 16, 6, 2.4], [4664, 3, 2.2, 1.6, 1.3, "bloc"], [4672, 5, 11, 4.4, 2], [4690, 4, 9, 3.4, 1.4], [4700, 3.4, 2.6, 1.8, 1, "bloc"], [4708, 5.4, 8, 4, 1.6], [4715, -2.9, 4.4, 2, 2, "bloc"], [4721, -3.6, 7, 2.8, 1.8], [4742, 5.6, 14, 5, 3], [4746, -3.4, 9, 3.2, 1.4], [4758, 4, 2, 1.6, 1.4, "bloc"], [4768, 9, 13, 5, 3],
  [4783, 2.1, 17, 4, 5, "plan"], [4780, 13, 15, 5, 3], [4787, -3, 7, 2.6, 1], [4800, 5, 12, 4.4, 3], [4812, 4, 13, 4.6, 2.8], [4818, -4, 9, 3.4, 1.3], [4832, 10, 14, 5, 2.4], [4852, 5, 3.4, 1.8, 0.8, "bloc"], [4877, 3.6, 5, 3, 1.8], [4882, 8, 12, 5, 2], [4905, 4, 9, 3.4, 1],
  // lespezile înclinate, dincoace și dincolo de potecă (20040–20190)
  [4930, 9, 20, 6, 1.8, "strate", 0.2], [4948, -7, 13, 4.4, 2.6], [4960, 5, 16, 5, 1.6, "strate", 0.2], [4978, 9, 22, 7, 2.2, "strate", 0.2], [4988, 2.6, 20, 7, 3, "plan", 1.05], [4996, -7, 18, 5.4, 3.6], [5008, 8, 18, 6, 2], [5022, 3.6, 9, 3.4, 1.8], [5028, -4.4, 12, 5, 3], [5033, -7.5, 9, 6, 5], [5044, 5, 16, 5, 1.8, "strate", 0.2], [5058, 2.6, 26, 11, 5, "plan", 1.05], [5066, 13, 20, 7, 2.6, "strate", 0.2], [5070, -4, 7, 2.8, 1], [5080, 4, 12, 5, 2.6], [5086, 9, 13, 5, 2.4], [5083, -4.4, 10, 4, 1.8], [5096, -4, 5, 2.6, 0.8],
  // râpa: lespezile albe de o parte, șistul negru de cealaltă (20250–20350)
  [5142, 5, 9, 3.6, 1.4], [5152, 4, 12, 4.4, 1.6], [5178, 2.6, 40, 15, 9, "plan", 1.1], [5200, 14, 20, 8, 4, "strate", 0.2], [5205, -4.6, 5, 3, 1.6, "bloc"], [5226, 3.4, 16, 6, 6, "plan", 0.42], [5236, 6, 14, 6, 6, "plan", 0.45],
  // coborârea spre refugiu (20490–20552)
  [5468, 3.4, 7, 2.6, 1], [5478, 4, 5, 3, 1.4], [5552, 3.4, 58, 10, 5, "plan", 0.8], [5592, 3, 5, 2, 0.4], [5618, 6, 6, 3, 1.6],
  // Rocher du Bonhomme și zimții de pe muchiile din jur
  [3930, 291.6, 13, 11, 13, "bloc"], [3929, 283, 9, 7, 7, "bloc"], [3910, 193, 24, 9, 8], [3916, 274, 24, 9, 8], [3534, 420, 24, 9, 8], [4042, 372, 26, 10, 9], [4234, 406, 24, 9, 8], [3824, 75, 20, 8, 7], [3850, 56, 18, 7, 6], [3842, 96, 20, 8, 7], [3588, 261, 22, 8, 7], [3160, 128, 24, 9, 9], [3352, 274, 24, 9, 9], [3200, 181, 24, 9, 9], [3458, 193, 24, 9, 9], [3380, 365, 26, 9, 9], [3180, 335, 26, 9, 9], [3362, 442, 26, 9, 9], [3488, 423, 26, 9, 9],
  // colții de pe versantul de deasupra, pe toată traversarea
  ...risipiti([[3860, 4080, 14, 46, 16, 8, 18, 0.3], [4100, 4360, 14, 46, 18, 8, 18, 0.28], [4400, 4560, 14, 40, 9, 7, 15, 0.26], [4660, 4840, 14, 42, 11, 7, 16, 0.24], [3870, 4260, -6, -34, 14, 5, 13, 0.24], [4660, 5080, -6, -30, 12, 5, 12, 0.22]]),
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [60, 200, -2, -7, 14, 0.3, 1], [390, 560, -6, 6, 30, 0.3, 1.2], [560, 720, -5, 5, 22, 0.3, 1.1], [720, 880, -6, 6, 40, 0.3, 1.4], [930, 1060, 3, 14, 34, 0.5, 1.8], [1446, 1500, -15, 6, 24, 0.2, 0.6], [1508, 1560, -5, 6, 22, 0.3, 1], [1930, 2060, -5, 5, 36, 0.3, 1.1, 0.35],
  [2070, 2560, -9, 9, 40, 0.3, 1.1], [2560, 2700, -8, 8, 26, 0.3, 1.2], [2700, 2812, -13, 13, 110, 0.4, 1.8], [2815, 3020, -7, 5, 20, 0.3, 1.1], [3030, 3190, -4, 4, 30, 0.2, 0.8], [3440, 3590, 1.4, 7, 34, 0.3, 1.2, 0.4],
  [3855, 3925, -9, 9, 70, 0.4, 1.7], [3925, 4085, -9, 9, 80, 0.3, 1.4], [4130, 4360, -9, 9, 80, 0.3, 1.4], [4400, 4560, -9, 9, 74, 0.4, 1.7], [4640, 4840, -9, 9, 80, 0.3, 1.5, 0.45], [4840, 5090, -9, 9, 80, 0.3, 1.5, 0.35], [5140, 5232, -6, 8, 40, 0.3, 1.2, 0.35], [5400, 5600, -6, 8, 20, 0.3, 1],
]);

/** arini verzi, smirdar și afin: tufele de pe platou și de pe versant: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([[100, 330, 3, 14, 40, 0.8, 1.7, 0.8], [360, 620, 5, 14, 16, 0.5, 1.2, 0.7], [600, 760, 2.5, 9, 44, 0.6, 1.4, 0.8], [600, 900, -2.6, -9, 60, 0.6, 1.5, 0.9], [1445, 1500, 3, 14, 26, 0.7, 1.5, 0.7], [1512, 1860, 1.6, 20, 300, 0.7, 1.7, 0.75], [1540, 1860, -1.6, -18, 210, 0.7, 1.7, 0.75], [1860, 2070, 2, 16, 120, 0.6, 1.6, 0.7], [1860, 2070, -1.8, -14, 100, 0.6, 1.4, 0.6], [2070, 2400, -5, -14, 26, 0.6, 1.3, 0.5], [2200, 2420, 4, 14, 14, 0.5, 1.1, 0.5], [2850, 3010, -2, -9, 26, 0.4, 0.9, 0.4]] as const)
  .flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1); return [s, pe(s, intre(d0, d1)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

const FETE: Reteta["fete"] = ([
  [60, 200, -3.4, -1, "pamant", 0.7], [390, 520, 0.6, 3.4, "grohotis", 0.6], [390, 580, -3, -0.8, "pamant", 0.6], [725, 815, -5, 4, "grohotis", 0.6], [1510, 1530, -5, 5, "grohotis", 0.5], [1935, 2055, -3, 4, "grohotis", 0.7], [2540, 2580, 0.8, 7, "pamant", 0.7], [2690, 2812, -14, 14, "grohotis", 1],
  [3035, 3190, -4.4, 3.6, "pamant", 1], [3046, 3062, -9, 2, "grohotis", 0.9], [3170, 3200, -3, 7, "grohotis", 0.7], [3440, 3590, 0.8, 4.4, "grohotis", 0.8],
  [3855, 4085, -6, 9, "grohotis", 0.75], [4400, 4555, -6, 9, "grohotis", 0.6], [4566, 4600, 0.8, 5, "grohotis", 0.6], [4660, 4720, -5, 6, "grohotis", 0.6], [5160, 5240, -14, 9, "grohotis", 0.7], [5250, 5300, 1, 12, "grohotis", 0.6], [5535, 5600, 1, 5, "grohotis", 0.5],
] as const).map(([a, b, d0, d1, fel, tare]) => { const [u, v] = [pe((a + b) / 2, d0), pe((a + b) / 2, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

/** Zăpada din iulie: văgăuna de sub Rocher du Bonhomme, petecul de lângă potecă, cele de pe traversare și limba mare din râpa Lotharets. */
const ZAPADA: Reteta["peticeZapada"] = [
  [-90, 228, 40, 11, 20], [-48, 300, 12, 52, 5], [12, 215, 46, 14, 10], [45, 330, 16, 60, -10], [130, 330, 14, 46, 10], [-138, 425, 20, 9, 60], [-60, 560, 9, 34, 0], [-151, 181, 13, 4, 15], [-172, 200, 7, 3, 20],
  [-260, 677, 11, 3, 20], [-243, 722, 9, 3, 10], [-307.6, 805.5, 3.4, 1.8, 80], [-262, 981, 11, 3.4, 30], [-128, 1226, 17, 6, 40], [-198, 1306, 13, 5, 60], [-77, 1418, 3.2, 1.6, 30],
  [214, 1668, 34, 9, -42], [256, 1634, 9, 3.2, -35], [318, 1822, 9, 4, 80], [305, 1848, 14, 5, 60],
];

const PERICULOASE: Reteta["periculoase"] = [
  // versant de stâncă și grohotiș, căzut la dreapta la 35–40°, cu zăpadă până târziu chiar pe marginea potecii
  [3925, 4025],
  // sub peretele de lespezi: poteca îngustă, 30 m de pantă abruptă în dreapta
  [4560, 4615],
  // râpa Lotharets: șist sfărâmat, cu limba de zăpadă dedesubt
  [5165, 5235],
];

const sectiunea: Reteta = {
  id: "utmb-08", nume: "UTMB 8: La Balme – Croix du Bonhomme", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 8",
  sensuri: [
    { nume: "Spre Croix du Bonhomme", verb: "Spre Croix du Bonhomme", bucata: "De la La Balme la Croix du Bonhomme", capat: "Ai ajuns la Croix du Bonhomme", rest: "Aici se termină secțiunea 8." },
    { nume: "Spre La Balme", verb: "Spre La Balme", bucata: "De la Croix du Bonhomme la La Balme", capat: "Ai ajuns la La Balme", rest: "Aici începe secțiunea 8." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 5654, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  sist: true, inierbat: 0.35, tufeVerzi: true, vreme: { toamna: 0, nori: 0, senin: 1, limbi: [660, 0.3] }, peticeZapada: ZAPADA,
  lumina: { piatra: 1.5, straturi: 0.7, pietris: 0.6, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, pamantGalben: [[345, 236], [422, 390]], galbenTon: [1.12, 1.36, 1.75], pamantTon: [0.74, 0.68, 0.6],
  ancore: ANCORE, bucati: BUCATI, drumuri: [], locuri: LOCURI, sus: SUS,
  punti: [[1494.5, 1501.5, 1.1, 0, "scandura"]],
  // conul de pietriș de lângă punte și șaua: pietriș mărunt, fără iarbă
  curti: [[1446, 1491, -2.6, 15, "pietris"], [3602, 3664, -5, 2.4, "pietris"]],
  imprejmuiri: [[1130, 1440, pe(1200, -3), 0.9, "sarma"]],
  santuri: [[3205, 3292, pe(3240, 1.2), 0.8, 0.4], [3215, 3280, pe(3240, -1.3), 0.7, 0.35], [2440, 2540, pe(2500, -1.2), 0.5, 0.2]],
  caseAltfel: [[1, { etaje: 1, pereti: "piatra", acoperis: "tabla" }], [5, { etaje: 1, pereti: "lemn", acoperis: "tabla" }], [3, { fel: -1 }], [7, { fel: -1 }], [8, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [9, { fel: -1 }], [10, { fel: -1 }]],
  // în film refugiul e la dreapta mersului; linia de pe hartă îl ocolește pe cealaltă parte, așa că stă mutat dincolo de potecă
  casePuse: [[44, pe(44, -11), 4, 3.6, 1, "piatra", 0], [5634, pe(5634, -15), 17, 10, 2, "piatra", 0], [5620, pe(5620, -17), 9, 8, 2, "lemn", 90]],
  piloni: [[800, pe(800, 14), 20, 260], [1105, pe(1105, -95), 22, 320]],
  lanturi: [], periculoase: PERICULOASE, hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE,
  marcaje: ([[806, 2.4, 1.2], [4144, 2.4, 1.1], [4345, 2.6, 0.9], [4781, 2.4, 1.3]] as const).map(([s, d, h]) => [s, pe(s, d), h]),
  stalpi: [[62, pe(62, -2.8), [["Col du Bonhomme", "", 0], ["Les Contamines", "", 180]]], [752, pe(752, 2.4), [["Col du Bonhomme", "", 0]]], [868, pe(868, -2), [["Col du Bonhomme", "", 0], ["La Balme", "", 180]]], [3634, pe(3634, 2.6), [["Croix du Bonhomme", "", 0], ["La Balme", "", 180]]], [5372, pe(5372, 2.6), [["Refuge", "", 0], ["Col du Bonhomme", "", 180]]]],
  momai: [[1845, pe(1845, 5), 0.8, 0.7], [5118, pe(5118, 9), 0.8, 1.3], [5272, pe(5272, 5), 0.6, 1.1], [5377, pe(5377, -5), 0.9, 1.9]],
  fiare: [],
  pereti: [], arbori: ([[78, 9, 7], [96, -9, 9], [112, 8, 6], [120, -11, 7], [128, 9, 8], [150, 10, 6], [160, 8, 5], [172, -10, 8], [186, 11, 6]] as const).map(([s, d, h]) => [s, pe(s, d), h]), codru: [],
  plante: [[380, 720, "brusture", 1.2, -5, 5], [600, 720, "stevie", 0.3, -5, 5]], scari: [], busteni: [], cioturi: [], radacini: [],
  fete: FETE,
  iarba: [[-40, 60, 0.95, 0.5, 0.5], [60, 380, 0.6, 0.3, 0.2], [380, 900, 0.7, 0.4, 0.2], [900, 1440, 0.65, 0.2, 0.1], [1440, 2070, 0.6, 0.3, 0.1], [2070, 2700, 0.5, 0.2, 0.1], [2700, 3200, 0.55, 0.3, 0.1], [3200, 3680, 0.4, 0.2, 0], [3680, 3850, 0.45, 0.4, 0], [3850, 5090, 0.38, 0.2, 0], [5090, 5700, 0.35, 0.2, 0]],
};
export default sectiunea;
