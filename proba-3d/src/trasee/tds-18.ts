// TDS, secțiunea 18: Plan du Mont – Beaufort. Metrii sunt de la Plan du Mont (s = 0). Secunda din film ↔ metrul vine din repere (cotituri, case, drumuri traversate, poduri, vad); altimetrul filmului arată cu 0–20 m peste relief.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[8340, -208], [8430, 0], [8540, 260], [8630, 500], [8700, 690], [8720, 772], [8780, 930], [8872, 1294], [8930, 1345], [8965, 1410], [9040, 1530], [9076, 1590], [9084, 1612], [9098, 1642], [9137, 1738], [9182, 1838], [9230, 1972], [9320, 2152], [9403, 2370], [9419, 2395], [9459, 2440], [9491, 2518], [9502, 2542], [9531, 2622], [9547, 2656], [9590, 2765], [9620, 2800], [9650, 2850], [9780, 3040], [9900, 3200], [10050, 3406], [10130, 3640], [10192, 3886], [10270, 4070], [10281, 4158], [10298, 4182], [10332, 4256], [10378, 4322], [10392, 4350], [10409, 4398], [10426, 4444], [10434, 4467], [10444, 4492], [10462, 4524], [10500, 4548], [10524, 4562], [10540, 4582], [10551, 4602], [10568, 4660], [10598, 4744], [10622, 4830], [10640, 4900], [10661, 4975], [10668, 5000], [10672, 5012], [10702, 5064], [10774, 5350], [10784, 5386], [10830, 5520], [10844, 5545], [10870, 5640]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1), din relief */
const SUS: Reteta["sus"] = [[-40, 552, 1], [552, 586, -1], [586, 600, 1], [600, 638, -1], [638, 716, 1], [716, 748, -1], [748, 820, 1], [820, 1350, -1], [1350, 1586, 1], [1586, 1616, -1], [1616, 1670, 1], [1670, 1710, -1], [1710, 1770, 1], [1770, 1908, -1], [1908, 1992, 1], [1992, 2124, -1], [2124, 2144, 1], [2144, 2316, -1], [2316, 2358, 1], [2358, 2440, -1], [2440, 2460, 1], [2460, 2498, -1], [2498, 2516, 1], [2516, 2596, -1], [2596, 2650, 1], [2650, 2666, -1], [2666, 2798, 1], [2798, 2822, -1], [2822, 2848, 1], [2848, 2878, -1], [2878, 3844, 1], [3844, 4158, -1], [4158, 4178, 1], [4178, 4256, -1], [4256, 4320, 1], [4320, 4334, -1], [4334, 4378, 1], [4378, 4438, -1], [4438, 4576, 1], [4576, 4616, -1], [4616, 5400, 1], [5400, 5524, -1], [5524, 5680, 1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)![2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);

/** sorți care ies mereu la fel */
let samanta = 18; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.6]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 1 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }));
/** o fâșie de-a lungul drumului, tăiată acolo unde versantul trece pe cealaltă parte: [de la, până la, bucata, semnul] */
const bucati = (a: number, b: number) => SUS.filter(([u, v]) => v > a && u < b).map(([u, v, q]): [number, number, number] => [Math.max(a, u), Math.min(b, v), q]);
type Gard = NonNullable<Reteta["imprejmuiri"]>[number][4];
const garduri = (l: [number, number, number, number, Gard][]): NonNullable<Reteta["imprejmuiri"]> => l.flatMap(([a, b, d, h, fel]) => bucati(a, b).map(([u, v, q]): [number, number, number, number, Gard] => [u, v, +(d * q).toFixed(2), h, fel]));
type Curte = NonNullable<Reteta["curti"]>[number][4];
const curti = (l: [number, number, number, number, Curte][]): NonNullable<Reteta["curti"]> => l.flatMap(([a, b, d0, d1, fel]) => bucati(a, b).map(([u, v, q]): [number, number, number, number, Curte] => [u, v, Math.min(d0 * q, d1 * q), Math.max(d0 * q, d1 * q), fel]));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 2.6, pietris: 0.45, bolovani: 0.1, stanca: 0, mal: 0.3, verde: 0.45 }, // drumul înierbat din pădure
  { de: 40, lat: 1.1, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0.4, verde: 0.35 },
  { de: 170, lat: 1, pietris: 0.2, bolovani: 0.15, stanca: 0, mal: 0.35 }, // poteca maronie printre molizi
  { de: 330, lat: 0.7, pietris: 0.35, bolovani: 0.2, stanca: 0, mal: 0.4 }, // printre ferigi
  { de: 560, lat: 0.9, pietris: 0.2, bolovani: 0.15, stanca: 0, mal: 0.45 }, // coturile scurte
  { de: 655, lat: 0.6, pietris: 0.2, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.3 }, // iese din pădure
  { de: 692, lat: 3.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 }, // drumul îngust, cu asfalt vechi
  { de: 1298, lat: 1, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.6 }, // pe lângă jgheab și casa cu zid de piatră
  { de: 1385, lat: 0.9, pietris: 0.15, bolovani: 0.15, stanca: 0, mal: 0.45 }, // fâșia de pădure
  { de: 1510, lat: 0.45, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.15 }, // firul prin fâneață
  { de: 1568, lat: 1, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.6 }, // malul de pământ de deasupra drumului
  { de: 1594, lat: 3.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 }, // cotitura cu asfalt
  { de: 1632, lat: 0.45, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.4 }, // prin fânețe
  { de: 1736, lat: 3.2, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // peste drum
  { de: 1743, lat: 0.45, pietris: 0.1, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.25 },
  { de: 1800, lat: 1.2, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0.3 }, // pe sub copacul mare
  { de: 1836, lat: 3, pietris: 0.8, bolovani: 0.1, stanca: 0, mal: 0 }, // peste drumul de pietriș
  { de: 1843, lat: 0.45, pietris: 0.2, bolovani: 0.05, stanca: 0, mal: 0.15 },
  { de: 1960, lat: 0.7, pietris: 0.5, bolovani: 0.3, stanca: 0, mal: 0.3 }, // sub casa cu zid
  { de: 1992, lat: 0.5, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.2 },
  { de: 2090, lat: 1.3, pietris: 0.2, bolovani: 0.15, stanca: 0, mal: 0.5 }, // sub copaci bătrâni
  { de: 2135, lat: 0.7, pietris: 0.45, bolovani: 0.25, stanca: 0, mal: 0.3 }, // pe lângă casa de lemn
  { de: 2180, lat: 0.5, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.2, verde: 0.1 },
  { de: 2340, lat: 1.1, pietris: 0.1, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.75 }, // printre case, pe iarbă
  { de: 2434, lat: 4, pietris: 0.3, bolovani: 0, stanca: 0, mal: 0 }, // peste drum
  { de: 2446, lat: 0.6, pietris: 0.3, bolovani: 0.05, stanca: 0, mal: 0.1 },
  { de: 2500, lat: 0.8, pietris: 0.1, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.7 },
  { de: 2538, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // peste drum
  { de: 2546, lat: 0.5, pietris: 0.1, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.35 },
  { de: 2618, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // peste drum
  { de: 2626, lat: 0.6, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.5 },
  { de: 2745, lat: 0.6, pietris: 0.2, bolovani: 0.05, stanca: 0, mal: 0.15 },
  { de: 2832, lat: 1.1, pietris: 0.25, bolovani: 0.25, stanca: 0, mal: 0.5 }, // intră în pădure, printre rădăcini
  { de: 2930, lat: 0.9, pietris: 0.25, bolovani: 0.1, stanca: 0, mal: 0.35 }, // pe marginea pajiștii
  { de: 3010, lat: 1.2, pietris: 0.2, bolovani: 0.2, stanca: 0, mal: 0.45 },
  { de: 3240, lat: 0.8, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0.35, verde: 0.15 }, // sub aluni
  { de: 3380, lat: 1.1, pietris: 0.45, bolovani: 0.3, stanca: 0, mal: 0.4 }, // la pârâu
  { de: 3440, lat: 0.9, pietris: 0.25, bolovani: 0.15, stanca: 0, mal: 0.4 },
  { de: 3790, lat: 1.1, pietris: 0.4, bolovani: 0.25, stanca: 0, mal: 0.45 },
  { de: 3882, lat: 5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 }, // șoseaua
  { de: 4180, lat: 1.3, pietris: 0.3, bolovani: 0.15, stanca: 0, mal: 0.45 }, // poteca cu balustradă
  { de: 4322, lat: 1.8, pietris: 0.6, bolovani: 0.05, stanca: 0, mal: 0, verde: 0.15 }, // pe lângă prima casă
  { de: 4350, lat: 3.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // ulița dintre case
  { de: 4398, lat: 5, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // strada mare
  { de: 4444, lat: 2.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // podul pietonal
  { de: 4476, lat: 3, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 4530, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // pe lângă biserică
  { de: 4584, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // piața bisericii
  { de: 4625, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 4674, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // strada colegiului
  { de: 4902, lat: 3.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // parcarea de lângă hală
  { de: 4982, lat: 3, pietris: 0.8, bolovani: 0.3, stanca: 0, mal: 0 }, // rampa de prundiș
  { de: 5002, lat: 4, pietris: 0.9, bolovani: 0.9, stanca: 0, mal: 0 }, // vadul
  { de: 5014, lat: 2, pietris: 0.7, bolovani: 0.4, stanca: 0, mal: 0 },
  { de: 5024, lat: 0.8, pietris: 0.05, bolovani: 0, stanca: 0, mal: 0, verde: 0.9 }, // peste fâneață
  { de: 5064, lat: 2.8, pietris: 0.75, bolovani: 0.1, stanca: 0, mal: 0.2, verde: 0.15 }, // drumul de pământ de pe malul stâng
  { de: 5352, lat: 5, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // podul de beton
  { de: 5388, lat: 6.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // strada nouă, pe lângă piața mare
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[692, 1300, 3.4, "asfalt"], [1594, 1632, 3.8, "asfalt"], [2536, 2546, 4, "asfalt"], [2617, 2626, 4, "asfalt"], [3882, 4182, 5, "asfalt"], [4348, 4400, 3.4, "asfalt"], [4400, 4444, 6, "asfalt"], [4444, 4500, 2.6, "pavaj"], [4500, 4584, 4, "asfalt"], [4584, 4622, 6, "pavaj"], [4622, 4676, 4, "asfalt"], [4676, 4902, 6, "asfalt"], [4902, 4976, 3.6, "asfalt"], [4976, 4984, 5, "asfalt"], [5350, 5388, 5.5, "asfalt"], [5388, 5690, 6.5, "asfalt"]];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Plan du Mont" }, { s: 60, nume: "Pe marginea pajiștii" }, { s: 200, nume: "Printre molizi" }, { s: 570, nume: "Coturile din pădure" }, { s: 692, nume: "Drumul îngust" }, { s: 900, nume: "Fânețele de deasupra văii" }, { s: 1298, nume: "Jgheabul de la cotitură" }, { s: 1390, nume: "Fâșia de pădure" },
  { s: 1594, nume: "A doua cotitură" }, { s: 1640, nume: "Prin fânețe" }, { s: 1845, nume: "Poteca de pe coastă" }, { s: 2140, nume: "Casa de lemn" }, { s: 2345, nume: "Printre case" }, { s: 2546, nume: "Livada" }, { s: 2626, nume: "Ultimele case de sus" }, { s: 2765, nume: "Răscrucea din pajiște" },
  { s: 2835, nume: "Pădurea de pe muchie" }, { s: 3400, nume: "Pârâul" }, { s: 3882, nume: "Șoseaua" }, { s: 4182, nume: "Poteca cu balustradă" }, { s: 4350, nume: "Primele case din Beaufort" }, { s: 4400, nume: "Strada mare" }, { s: 4446, nume: "Podul peste Doron" }, { s: 4500, nume: "Orașul vechi" },
  { s: 4560, nume: "Biserica" }, { s: 4600, nume: "Piața bisericii" }, { s: 4750, nume: "Strada colegiului" }, { s: 4880, nume: "Hala mare" }, { s: 5000, nume: "Vadul" }, { s: 5064, nume: "Malul stâng al râului" }, { s: 5352, nume: "Podul de beton" }, { s: 5420, nume: "Piața mare" },
  { s: 5546, nume: "Beaufort" },
];

const STANCI: Reteta["stanci"] = camp([
  [170, 330, -4, 4, 10, 0.2, 0.5], [1968, 1990, -2, 4, 12, 0.2, 0.6], [2838, 2925, -4, 4, 16, 0.2, 0.6], [3010, 3230, 1.4, 5, 18, 0.2, 0.7], [3385, 3430, -4, 5, 34, 0.2, 0.8], [3640, 3880, 1.4, 5, 24, 0.2, 0.7],
  // prundișul din vad și pietrele mari de lângă el
  [4992, 5024, -14, 14, 90, 0.2, 0.7], [4998, 5016, -12, -4, 16, 0.6, 1.3], [5000, 5014, 5, 10, 6, 0.8, 1.6], [5150, 5300, -3, -5, 16, 0.2, 0.6],
]);
/** [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, felul] */
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // taluzul de stâncă din dreapta șoselei (10245–10270)
  [3968, -5.4, 14, 3, 2.4, "plan", 1], [4050, -5.2, 16, 3, 3, "plan", 1.05], [4068, -5.4, 12, 3, 2.6, "plan", 1],
  // stânca de la capătul potecii cu balustradă (10378) și cea din stânga drumului de pământ (10758)
  [4312, 4, 10, 3, 3, "plan", 1], [5262, 3.6, 16, 3, 2.6, "plan", 1.15], [5286, 3.6, 10, 2.6, 1.6, "plan", 1.05],
] as [number, number, number, number, number, "plan", number][]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

/** tufișuri: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([
  [0, 170, 2, 8, 30, 0.6, 1.3, 1.1], [60, 170, -2, -7, 18, 0.6, 1.2, 1.1], [1390, 1500, -2, -7, 18, 0.6, 1.2, 1.2], [2860, 2930, 2, 7, 20, 0.7, 1.3, 1.2], [2940, 3010, 1.8, 7, 30, 0.7, 1.4, 1.3], [3200, 3400, 1.8, 7, 60, 0.7, 1.5, 1.3], [3200, 3330, -1.8, -6, 26, 0.6, 1.2, 1.1],
  [3440, 3640, 1.8, 6, 40, 0.6, 1.3, 1.2], [4184, 4250, -2, -7, 30, 0.5, 1.1, 0.9], [4184, 4250, 2.4, 7, 14, 0.6, 1.2, 1.1], [4262, 4320, 2, 7, 30, 0.7, 1.4, 1.3], [4266, 4320, -2.8, -8, 16, 0.6, 1.2, 0.9], [4970, 5000, -6, -11, 10, 0.7, 1.4, 1], [4984, 5002, 4, 9, 10, 0.8, 1.6, 1.2], [5014, 5024, -7, -14, 8, 0.8, 1.6, 1.1], [5080, 5350, 3, 8, 70, 0.6, 1.3, 1], [5080, 5350, -3, -8, 70, 0.6, 1.4, 1.2],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1); return [s, pe(s, Math.sign(d0) * Math.max(Math.abs(intre(d0, d1)), 1.2 + r)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

const FETE: Reteta["fete"] = ([
  [180, 320, -7, 7, "pamant", 0.45], [1300, 1330, -2, 2, "pamant", 0.25], [1400, 1500, -4, 5, "pamant", 0.5], [1570, 1594, 0.5, 5, "pamant", 0.7], [2836, 2930, -3, 5, "pamant", 0.5], [3020, 3200, -2, 4, "pamant", 0.4], [3640, 3860, -2, 4, "pamant", 0.4],
  [3955, 3985, -9, -3, "pamant", 0.7], [4020, 4085, -10, -3, "pamant", 0.7], [4990, 5012, -16, 14, "grohotis", 0.9], [5012, 5020, -3, 3, "grohotis", 0.6], [5090, 5230, 1.6, 6, "pamant", 0.6], [5250, 5300, 1.6, 6, "pamant", 0.8],
] as const).map(([a, b, d0, d1, fel, tare]) => { const m = (a + b) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

const IMPREJMUIRI = garduri([
  // zidul casei de la jgheab, zidul alb din cătun, gardul de lemn de lângă casa cu soclu de piatră
  [1328, 1344, -5.4, 1.5, "zid"], [1972, 1988, 5, 0.8, "zid"], [2380, 2392, 3, 1.7, "zid"], [2448, 2470, 2.2, 0.9, "lemn"], [1316, 1321, -2.6, 0.5, "beton"],
  // parapetul șoselei: glisiera din stânga, buza de beton din cotitură
  [3950, 3990, 3.4, 0.75, "glisiera"], [4128, 4176, -3.2, 0.55, "beton"],
  // balustrada potecii: întâi pe stânga, după vârf pe dreapta, spre oraș
  [4212, 4250, 1.3, 1, "metal"], [4262, 4324, -1.4, 1, "metal"], [4214, 4240, -3, 0.7, "zid"],
  // orașul vechi: zidurile dinspre biserică și balustradele
  [4506, 4546, 2.7, 1.8, "zid"], [4550, 4566, 2.7, 2, "zid"], [4528, 4545, -2.7, 0.95, "metal"], [4636, 4656, 2.6, 2.2, "zid"],
  // gardul de plasă al școlii și al șantierului din stânga
  [4756, 4880, 4.1, 1.5, "metal"], [4690, 4716, 4, 1.1, "viu"],
  // malul râului, podul de beton, parapetul din piața mare
  [5400, 5470, 4.2, 0.6, "lemn"],
]);
const CURTI = curti([
  [745, 790, -9, 4, "pietris"], [1286, 1300, -5, 4, "pietris"], [2430, 2446, -9, 9, "pietris"], [4350, 4396, -4, 4, "asfalt"], [4402, 4444, -6, 5, "asfalt"], [4480, 4502, -3.5, 3, "asfalt"], [4502, 4570, -5, 2.4, "asfalt"], [4570, 4584, -6, 5, "asfalt"], [4584, 4622, -13, 9, "pavaj"], [4622, 4676, -5, 2.4, "asfalt"], [4676, 4750, -9, 8, "asfalt"], [4750, 4870, -8, 4, "asfalt"], [4870, 4902, -9, 4, "asfalt"], [4902, 4976, -18, 1.8, "asfalt"], [4976, 4988, -18, 5, "asfalt"], [4984, 5000, -4, 4, "pietris"],
  [5400, 5516, -24, 5, "asfalt"], [5540, 5690, -7, 9, "asfalt"],
]);

const sectiunea: Reteta = {
  id: "tds-18", nume: "TDS 18: Plan du Mont – Beaufort", descriere: "Traseul cursei TDS, secțiunea 18",
  sensuri: [
    { nume: "Spre Beaufort", verb: "Spre Beaufort", bucata: "De la Plan du Mont la Beaufort", capat: "Ai ajuns la Beaufort", rest: "Aici se termină secțiunea 18." },
    { nume: "Spre Plan du Mont", verb: "Spre Plan du Mont", bucata: "De la Beaufort la Plan du Mont", capat: "Ai ajuns la Plan du Mont", rest: "Aici începe secțiunea 18." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 5546, privire: [0, 0, 0], motor: 3, faraArbori: [[836.9,-524.1,0.4], [873.5,-327.7,0.4], [409.2,-127.4,0.4], [-373.5,614,0.4], [-377.9,620.7,0.4]], semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, foioase: -120, larice: 0.03, tufeVerzi: true, inierbat: 0.6, ziduriInLung: true,
  // Argentine, Doronul și Ruisseau de l'Enfer
  rauRupt: [3.4, 4.6, 0.7],
  vreme: { toamna: 0, nori: 0, senin: 1 }, pamantNegru: [0, -1040], pamantTon: [0.8, 0.72, 0.64],
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 0.92, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e, padure: 1.3 },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, sus: SUS,
  punti: [[4447, 4468, 2.8, 0, "asfalt"], [5356, 5375, 6, 0, "asfalt"], [5518, 5538, 8, 0, "asfalt"]],
  // drumurile care se despart sau trec pe lângă, din harta IGN
  sosele: [[5.5, [-1013, 657], [-1018, 661], [-1023, 666], [-1029, 670], [-1035, 673], [-1041, 676], [-1047, 681], [-1050, 687], [-1050, 694], [-1045, 698], [-1038, 700], [-1031, 698], [-1026, 694], [-1021, 689], [-1017, 683], [-1014, 677], [-1008, 673], [-1002, 674], [-998, 680], [-998, 687], [-1003, 692], [-1008, 697], [-1014, 701], [-1020, 704], [-1027, 706], [-1033, 708], [-1040, 710], [-1047, 712], [-1053, 715], [-1060, 717], [-1066, 720], [-1073, 722], [-1078, 727], [-1082, 732], [-1080, 739], [-1074, 742], [-1067, 741], [-1061, 738], [-1054, 735], [-1048, 731], [-1042, 729], [-1035, 726], [-1028, 725], [-1022, 724], [-1015, 723], [-1010, 722]], [5, [-766, 677], [-766, 670], [-767, 663], [-767, 656], [-767, 649], [-768, 642], [-769, 635], [-770, 628], [-771, 622], [-774, 615], [-776, 608], [-777, 601], [-778, 595], [-779, 588], [-780, 581], [-782, 574], [-785, 568], [-786, 565]], [4, [-917, 682], [-913, 676], [-909, 671], [-905, 665], [-901, 659], [-899, 656]], [5, [-802, 534], [-806, 528], [-809, 522], [-812, 515], [-814, 509]], [5.5, [-1002, 746], [-1007, 750], [-1012, 755], [-1017, 760], [-1018, 762]], [5.5, [-895, 485], [-898, 492], [-897, 499], [-897, 506], [-896, 513], [-897, 518]], [4, [-925, 497], [-919, 495], [-913, 491], [-907, 488], [-900, 485], [-895, 485]], [5.5, [-973, 609], [-969, 604], [-964, 599], [-959, 593], [-955, 588], [-950, 583], [-946, 578], [-941, 572], [-937, 567], [-933, 561], [-929, 555], [-928, 554]], [5.5, [-1034, 781], [-1039, 786], [-1044, 791], [-1049, 796], [-1054, 800], [-1059, 805], [-1064, 810], [-1066, 817], [-1064, 824], [-1063, 825]], [4, [-634, 852], [-637, 846], [-642, 841], [-649, 838], [-655, 836], [-662, 833], [-668, 831], [-675, 828]], [4, [-693, 747], [-690, 740], [-688, 733], [-688, 727], [-689, 720], [-693, 714], [-696, 708], [-699, 701], [-701, 694], [-703, 688], [-706, 681], [-707, 674], [-709, 668], [-709, 661], [-710, 654], [-710, 647], [-710, 640], [-709, 633], [-707, 626], [-705, 619], [-702, 613], [-698, 607], [-695, 601], [-690, 596], [-686, 590], [-681, 585], [-676, 580], [-671, 575], [-666, 570], [-662, 565], [-658, 559], [-657, 558]], [4, [-1068, 454], [-1073, 448], [-1077, 442], [-1080, 436], [-1081, 429], [-1082, 422], [-1081, 418]], [4, [-1034, 781], [-1041, 781], [-1048, 780], [-1055, 780], [-1062, 782], [-1067, 786], [-1072, 791], [-1077, 795], [-1083, 800], [-1088, 805], [-1088, 805]], [5, [-821, 495], [-824, 488], [-827, 482], [-830, 476], [-834, 470], [-838, 464], [-841, 458], [-845, 452], [-848, 447]], [4, [-925, 427], [-931, 431], [-937, 434], [-944, 436], [-951, 437], [-957, 438], [-964, 438], [-971, 437], [-978, 436], [-985, 434], [-992, 431], [-998, 429], [-1004, 425], [-1010, 422], [-1013, 421]], [4, [-899, 656], [-894, 651], [-889, 646], [-883, 642], [-877, 638], [-871, 635], [-864, 632], [-862, 632]], [4, [-925, 427], [-921, 433], [-917, 439], [-912, 444], [-907, 449], [-902, 454], [-897, 459], [-892, 463], [-886, 467], [-880, 471], [-880, 472]], [4, [-1051, 539], [-1055, 533], [-1057, 526], [-1057, 519], [-1057, 512], [-1056, 505], [-1054, 498], [-1052, 492], [-1050, 485], [-1048, 478], [-1046, 472]], [4, [-899, 388], [-893, 383], [-888, 379], [-882, 375], [-877, 370], [-871, 366], [-865, 362], [-862, 356], [-865, 350], [-868, 343], [-869, 341]], [6.5, [-938, 345], [-936, 339], [-939, 333], [-945, 331], [-948, 332]], [4, [-1268, 541], [-1261, 541], [-1254, 543], [-1249, 547], [-1245, 552], [-1243, 559], [-1244, 566], [-1244, 571]], [4, [-1244, 571], [-1246, 578], [-1248, 585], [-1250, 592], [-1251, 598]], [4, [-1251, 598], [-1256, 603], [-1260, 609], [-1264, 615], [-1269, 620], [-1273, 625], [-1278, 630], [-1282, 636], [-1286, 642], [-1290, 648], [-1293, 654], [-1297, 660], [-1302, 665], [-1306, 670], [-1311, 675], [-1316, 680], [-1321, 685], [-1326, 690]], [6.5, [-1004, 273], [-1001, 280], [-998, 286], [-996, 293], [-993, 299], [-989, 305], [-986, 311], [-982, 317], [-977, 322], [-972, 326], [-966, 330], [-960, 335], [-954, 338], [-953, 339]], [4, [-1081, 418], [-1078, 412], [-1074, 406], [-1071, 400], [-1068, 394], [-1064, 387], [-1062, 381], [-1060, 374], [-1059, 367], [-1058, 360], [-1058, 353], [-1057, 346], [-1057, 339], [-1056, 332], [-1056, 325], [-1058, 319], [-1063, 314], [-1069, 311]], [4, [-1046, 472], [-1041, 477], [-1036, 482], [-1030, 486], [-1024, 490], [-1018, 493], [-1011, 495], [-1005, 497], [-998, 498], [-991, 499], [-984, 500], [-977, 500], [-970, 501], [-963, 501], [-956, 501], [-949, 500], [-942, 500], [-935, 499], [-928, 498], [-925, 497]], [5.5, [-1002, 644], [-997, 638], [-993, 633], [-989, 627], [-984, 622], [-980, 617], [-975, 611], [-973, 609]], [4, [-1081, 418], [-1088, 418], [-1095, 419], [-1102, 419], [-1109, 419], [-1116, 419], [-1123, 419], [-1130, 419], [-1137, 419], [-1144, 419], [-1151, 419], [-1158, 419], [-1165, 418], [-1172, 417], [-1179, 416]], [4, [78, 18], [77, 11], [77, 4], [76, -2], [75, -9], [75, -16], [75, -23], [74, -30], [74, -37], [74, -44], [74, -51], [74, -58], [73, -65], [72, -72], [72, -79], [71, -86], [70, -93], [69, -100], [67, -107]], [4, [98, -129], [102, -124], [106, -118], [111, -113], [115, -107], [119, -102], [124, -96], [128, -91], [132, -85], [136, -79], [140, -73], [144, -68], [148, -62], [152, -56], [157, -52], [162, -47], [165, -45]], [4, [4, 18], [7, 25], [9, 32], [12, 38], [16, 44], [21, 49], [25, 54], [30, 59], [35, 65], [39, 70], [44, 75], [48, 81], [53, 86], [57, 92], [61, 98], [64, 104], [67, 110], [71, 116], [75, 121], [81, 125], [88, 126], [95, 125], [100, 120], [103, 114], [103, 107], [102, 100], [101, 93], [99, 87], [97, 80], [95, 73], [93, 66], [91, 60], [89, 53], [87, 46], [85, 40], [82, 33], [80, 27], [78, 20], [78, 18]], [4, [-56, -95], [-51, -89], [-46, -84], [-42, -79], [-38, -73], [-34, -67], [-30, -62], [-27, -55], [-24, -49], [-21, -43], [-17, -37], [-14, -30], [-12, -26]], [5.5, [-548, 917], [-553, 912], [-557, 907], [-562, 901], [-567, 896], [-572, 891], [-576, 886], [-581, 881], [-587, 876], [-592, 872], [-597, 867], [-603, 863], [-609, 860], [-615, 857], [-622, 855], [-629, 853], [-634, 852]], [4, [-528, 523], [-534, 527], [-539, 532], [-544, 537], [-549, 542], [-554, 546], [-559, 552], [-563, 557], [-567, 562], [-572, 568], [-576, 573], [-581, 579], [-585, 584], [-590, 590], [-593, 595], [-595, 602], [-595, 609], [-592, 616], [-589, 622], [-585, 627], [-580, 632], [-574, 636], [-569, 640], [-563, 645], [-559, 650], [-555, 656], [-551, 662], [-547, 668], [-545, 674], [-542, 681], [-540, 687], [-539, 694], [-539, 701], [-540, 708], [-542, 715], [-544, 722], [-547, 728], [-549, 735], [-551, 742], [-552, 748], [-552, 755], [-554, 762], [-557, 769], [-561, 774], [-564, 778]], [4, [-462, 430], [-463, 423], [-465, 416], [-466, 409], [-467, 402], [-468, 396], [-469, 389], [-470, 382], [-471, 375], [-471, 368]], [4, [165, -45], [171, -41], [176, -37], [182, -34], [189, -31], [195, -29], [202, -27], [209, -26], [216, -25], [223, -26], [230, -27], [237, -28], [244, -29], [251, -29], [258, -29], [265, -29], [272, -27], [278, -25], [284, -21], [289, -17], [294, -12], [299, -7], [300, -6]], [4, [-12, -26], [-9, -19], [-6, -13], [-3, -7], [-1, 0], [1, 7], [3, 13], [4, 18]], [4, [-973, 294], [-968, 289], [-963, 284], [-957, 280], [-952, 276], [-951, 275]], [4, [-462, 430], [-461, 437], [-459, 444], [-458, 451], [-458, 458], [-458, 465], [-460, 471]], [5, [-634, 852], [-641, 851], [-648, 850], [-654, 848], [-661, 847]]],
  imprejmuiri: IMPREJMUIRI, curti: CURTI, felinare: [[4356, 4392, 30, pe(4356, -2.4)], [4604, 4604, 9, pe(4604, -6)], [5404, 5510, 35, pe(5404, 4.4)]],
  caseAltfel: [[160, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [176, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [177, { etaje: 2, pereti: "hambar", acoperis: "ardezie" }], [138, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [159, { etaje: 2, pereti: "hambar", acoperis: "ardezie" }], [163, { etaje: 3, pereti: "hambar", acoperis: "maro" }], [253, { etaje: 2, pereti: "crem", acoperis: "ardezie" }], [208, { etaje: 2, pereti: "crem", acoperis: "ardezie" }], [220, { etaje: 2, pereti: "lemn", acoperis: "tabla" }], [157, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [199, { etaje: 1, pereti: "crem", acoperis: "rosu" }], [201, { etaje: 2, pereti: "hambar", acoperis: "ardezie" }], [251, { etaje: 2, pereti: "crem", acoperis: "tabla" }], [204, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [174, { etaje: 1, pereti: "hambar", acoperis: "ardezie" }], [200, { etaje: 1, pereti: "hambar", acoperis: "ardezie" }], [158, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [136, { etaje: 3, pereti: "gri", acoperis: "maro" }], [49, { etaje: 3, pereti: "lemn", acoperis: "ardezie" }], [47, { etaje: 3, pereti: "alb", acoperis: "tabla" }], [77, { etaje: 3, pereti: "crem", acoperis: "maro" }], [75, { etaje: 3, pereti: "crem", acoperis: "maro" }], [245, { etaje: 3, pereti: "gri", acoperis: "tabla" }], [55, { etaje: 2, pereti: "crem", acoperis: "tabla" }], [206, { etaje: 4, pereti: "alb", acoperis: "tabla" }], [205, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [179, { etaje: 4, pereti: "gri", acoperis: "ardezie" }], [36, { etaje: 4, pereti: "alb", acoperis: "ardezie" }], [131, { etaje: 2, pereti: "crem" }], [65, { etaje: 3, pereti: "alb" }], [38, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [35, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [39, { etaje: 4, pereti: "gri", acoperis: "ardezie" }], [59, { etaje: 4, pereti: "crem", acoperis: "ardezie" }], [37, { etaje: 4, pereti: "alb", acoperis: "maro" }], [21, { etaje: 3, pereti: "lemn", acoperis: "ardezie" }], [58, { etaje: 3, pereti: "piatra", acoperis: "ardezie" }], [104, { etaje: 3, pereti: "piatra", acoperis: "ardezie" }], [5, { etaje: 4, pereti: "gri", acoperis: "ardezie" }], [89, { etaje: 4, pereti: "gri", acoperis: "tabla" }], [88, { etaje: 4, pereti: "crem", acoperis: "ardezie" }], [182, { etaje: 3, pereti: "crem", acoperis: "tabla" }], [235, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [211, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [20, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [111, { etaje: 3, pereti: "lemn", acoperis: "ardezie" }], [24, { etaje: 3, pereti: "crem", acoperis: "maro" }], [112, { etaje: 2, pereti: "roz", acoperis: "maro" }], [123, { etaje: 2, pereti: "crem", acoperis: "rosu" }], [165, { etaje: 1, pereti: "lemn" }], [106, { etaje: 4, pereti: "crem", acoperis: "ardezie" }], [215, { etaje: 4, pereti: "crem", acoperis: "ardezie" }], [84, { etaje: 3, pereti: "lemn", acoperis: "ardezie" }], [118, { etaje: 2, pereti: "alb", acoperis: "tabla" }], [181, { etaje: 3, pereti: "lemn", acoperis: "ardezie" }], [168, { etaje: 1, pereti: "hambar", acoperis: "tabla" }], [184, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [9, { etaje: 1, pereti: "hambar", acoperis: "maro" }], [97, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [15, { etaje: 2, pereti: "crem", acoperis: "maro" }], [31, { etaje: 4, pereti: "alb", acoperis: "ardezie" }], [140, { etaje: 4, pereti: "alb", acoperis: "ardezie" }], [110, { etaje: 1, pereti: "hambar", acoperis: "maro" }], [30, { fel: 6 }], [114, { etaje: 2, pereti: "alb" }], [203, { etaje: 3, pereti: "alb", acoperis: "ardezie" }]],
  lanturi: [], periculoase: [[4998, 5016]], hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, marcaje: [],
  stalpi: [[2765, pe(2765, -2.4), [["Beaufort", "", 0], ["Plan du Mont", "", 3.14]]]],
  pereti: [], arbori: [], codru: [[1390, 1500, 3], [2836, 2930, 3], [3030, 3230, 3]],
  fiare: [], scari: [], cioturi: [], radacini: [[200, 320, 14], [2838, 2920, 12], [3030, 3200, 10]],
  busteni: [[3062, pe(3062, 2.6), 25, 7, 0.28], [3140, pe(3140, 3), 60, 5, 0.12]],
  plante: [[330, 560, "feriga", 1.2, -6, 6], [60, 200, "feriga", 0.4, -5, 5], [3100, 3380, "feriga", 0.6, 1, 6], [655, 690, "stevie", 1, -4, 4]],
  fete: FETE,
  iarba: [[-40, 60, 0.6, 0.4, 0.2], [60, 660, 0.5, 0.1, 0.05], [660, 700, 1, 0.5, 0.4], [700, 1296, 0.75, 0.5, 0.3], [1296, 1390, 0.9, 0.5, 0.4], [1390, 1510, 0.4, 0.1, 0], [1510, 1600, 0.7, 0.4, 0.2], [1600, 1960, 0.6, 0.5, 0.2], [1960, 2340, 0.7, 0.5, 0.25], [2340, 2450, 0.7, 0.4, 0.3], [2450, 2740, 0.4, 0.2, 0.05], [2740, 2835, 0.7, 0.5, 0.35], [2835, 3880, 0.45, 0.1, 0.05], [3880, 4180, 0.45, 0.2, 0.1], [4180, 4350, 0.4, 0.1, 0.05], [4350, 4990, 0.3, 0.1, 0], [4990, 5024, 0.3, 0, 0], [5024, 5066, 0.4, 0.1, 0], [5066, 5350, 0.5, 0.2, 0.2], [5350, 5700, 0.25, 0, 0]],
};
export default sectiunea;
