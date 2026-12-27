// TDS, secțiunea 12: Passeur de Pralognan – Cormet de Roselend. Metrii sunt de la Passeur de Pralognan (s = 0). Secunda din film ↔ metrul vine din altitudinea scrisă pe imagine (cu 4–5 m peste relief), din vaduri, coturi și case.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[35172, -8], [35190, 1], [35210, 9], [35225, 14], [35240, 20], [35255, 28], [35270, 36], [35285, 47], [35300, 64], [35315, 78], [35330, 82], [35345, 88], [35360, 94], [35375, 102], [35390, 108], [35405, 123], [35420, 138], [35435, 147], [35450, 157], [35470, 166], [35490, 179], [35510, 190], [35530, 204], [35550, 220], [35570, 247], [35590, 272], [35610, 288], [35630, 314], [35650, 339], [35675, 374], [35700, 401], [35730, 426], [35760, 459], [35790, 492], [35820, 533], [35850, 581], [35880, 625], [35910, 675], [35940, 706], [35970, 728], [36000, 764], [36030, 794], [36060, 854], [36090, 920], [36120, 953], [36150, 1006], [36180, 1051], [36210, 1101], [36240, 1190], [36270, 1290], [36300, 1334], [36330, 1378], [36360, 1465], [36390, 1495], [36420, 1532], [36450, 1594], [36480, 1676], [36510, 1706], [36530, 1727], [36550, 1756], [36570, 1785], [36590, 1809], [36610, 1836], [36638, 1876], [36665, 1905], [36705, 1934], [36725, 1956], [36920, 2500], [37040, 2845], [37121, 3008], [37200, 3234], [37435, 4042], [37484, 4168], [37505, 4192], [37524, 4236], [37600, 4400]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 26, -1], [26, 38, 1], [38, 146, -1], [146, 170, 1], [170, 184, -1], [184, 216, 1], [216, 1200, -1], [1200, 1382, 1], [1382, 1672, -1], [1672, 1772, 1], [1772, 1860, -1], [1860, 1902, 1], [1902, 1914, -1], [1914, 3896, 1], [3896, 4340, -1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)![2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);

/** sorți care ies mereu la fel */
let samanta = 12; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.6]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), (s > 1950 ? 2 : 0.9) + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 0.8, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.2 }, // poteca de pământ de pe partea cealaltă
  { de: -10, lat: 0.9, pietris: 0.5, bolovani: 0.6, stanca: 0.7, mal: 0.3 }, // șaua, printre colți
  { de: 6, lat: 0.6, pietris: 0.7, bolovani: 0.6, stanca: 0.55, mal: 0.3 }, // pe sub peretele cu lanț
  { de: 36, lat: 0.5, pietris: 0.7, bolovani: 0.35, stanca: 0.1, mal: 0.4 }, // firul de șist de pe coasta de iarbă
  { de: 76, lat: 0.6, pietris: 0.8, bolovani: 0.4, stanca: 0.35, mal: 0.4 },
  { de: 118, lat: 0.6, pietris: 0.9, bolovani: 0.7, stanca: 0, mal: 0.1 }, // rostogolișul
  { de: 340, lat: 0.6, pietris: 0.3, bolovani: 0.15, stanca: 0, mal: 0.3 }, // mușuroiul cu iarbă
  { de: 366, lat: 0.7, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // peste zăpadă
  { de: 418, lat: 1.3, pietris: 0.3, bolovani: 0.2, stanca: 0, mal: 0.1 }, // malul de pământ
  { de: 446, lat: 0.6, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0.4 }, // firul de pământ prin iarbă
  { de: 690, lat: 0.9, pietris: 0.7, bolovani: 0.45, stanca: 0.05, mal: 0.5 }, // sub malul abrupt
  { de: 800, lat: 0.6, pietris: 0.3, bolovani: 0.25, stanca: 0, mal: 0.3 },
  { de: 900, lat: 0.6, pietris: 0.15, bolovani: 0.08, stanca: 0, mal: 0.4 },
  { de: 1010, lat: 1, pietris: 0.3, bolovani: 0.35, stanca: 0, mal: 0.6 }, // pământ spălat de ape
  { de: 1060, lat: 0.6, pietris: 0.15, bolovani: 0.08, stanca: 0, mal: 0.4 },
  { de: 1700, lat: 0.55, pietris: 0.35, bolovani: 0.3, stanca: 0, mal: 0.4 }, // printre smirdari
  { de: 1750, lat: 0.8, pietris: 0.7, bolovani: 0.5, stanca: 0.1, mal: 0.4 },
  { de: 1866, lat: 1.4, pietris: 0.8, bolovani: 0.6, stanca: 0.6, mal: 0 }, // primul vad, pe lespede
  { de: 1886, lat: 0.7, pietris: 0.35, bolovani: 0.2, stanca: 0, mal: 0.3 },
  { de: 1926, lat: 1.6, pietris: 0.9, bolovani: 0.9, stanca: 0, mal: 0 }, // vadul mare
  { de: 1942, lat: 3, pietris: 0.85, bolovani: 0.3, stanca: 0, mal: 0.1 }, // capătul drumului
  { de: 1964, lat: 2.9, pietris: 0.8, bolovani: 0.12, stanca: 0, mal: 0.25 }, // drumul de pietriș
  { de: 2380, lat: 2.8, pietris: 0.75, bolovani: 0.12, stanca: 0, mal: 0.2, verde: 0.25 }, // cu iarbă pe mijloc
  { de: 2560, lat: 3, pietris: 0.85, bolovani: 0.12, stanca: 0, mal: 0.25 },
  { de: 2900, lat: 2.9, pietris: 0.75, bolovani: 0.15, stanca: 0, mal: 0.3, verde: 0.15 },
  { de: 3560, lat: 3, pietris: 0.8, bolovani: 0.12, stanca: 0, mal: 0.2 },
  { de: 3830, lat: 3, pietris: 0.95, bolovani: 0.04, stanca: 0, mal: 0.1 }, // pietriș cenușiu, proaspăt
  { de: 4164, lat: 0.6, pietris: 0.25, bolovani: 0.05, stanca: 0, mal: 0.15 }, // poteca spre parcare
  { de: 4190, lat: 5, pietris: 0.85, bolovani: 0.04, stanca: 0, mal: 0 }, // parcarea
  { de: 4246, lat: 1.2, pietris: 0.5, bolovani: 0.08, stanca: 0, mal: 0 },
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Passeur de Pralognan" }, { s: 4, nume: "Lanțul de sub șa" }, { s: 40, nume: "Coasta abruptă de sub șa" }, { s: 122, nume: "Rostogolișul" }, { s: 342, nume: "Mușuroiul cu iarbă" }, { s: 368, nume: "Peticul de zăpadă" }, { s: 448, nume: "Pajiștea de sub șa" }, { s: 692, nume: "Sub malul abrupt" }, { s: 905, nume: "Pajiștile de sus" }, { s: 1090, nume: "Bălțile din pajiște" },
  { s: 1300, nume: "Pajiștea cu măcriș" }, { s: 1480, nume: "Coborârea prin iarbă" }, { s: 1705, nume: "Printre smirdari" }, { s: 1812, nume: "Lespezile mari" }, { s: 1872, nume: "Primul vad" }, { s: 1928, nume: "Vadul de sub stâncă" }, { s: 1960, nume: "Drumul de pietriș" }, { s: 2400, nume: "Drumul de pe malul văii" }, { s: 2830, nume: "Cotul de deasupra văii" }, { s: 3010, nume: "Printre arini" }, { s: 3236, nume: "Cotul mare" },
  { s: 3640, nume: "Drumul prin pajiște" }, { s: 4040, nume: "Căsuța de lângă drum" }, { s: 4166, nume: "Poteca spre parcare" }, { s: 4194, nume: "Parcarea din șa" }, { s: 4268, nume: "Cormet de Roselend" },
];

/** Stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, felul, cât de deschisă e la „plan”] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // colții din șa și peretele de șist de deasupra lanțului (35172–35268)
  [-7, 4.2, 5, 2.6, 2.4], [-9, -4.4, 6, 3, 2.6], [-1, 3.2, 3, 1.8, 1.5], [1, -2.9, 6, 2.8, 2.6], [7, -3, 7, 3, 3], [13, -3.2, 7, 3.2, 3.2], [19, -3, 6, 2.8, 2.6], [9, 2.4, 2.6, 1.4, 0.7], [21, 2.6, 3, 1.6, 0.9], [30, 3, 6, 2.6, 2.4], [35, 3.4, 5, 2.6, 2], [41, -2.8, 5, 2.4, 2], [47, -3.6, 4, 2.4, 1.6], [12, -8, 9, 4, 3.4], [24, -9, 9, 4, 3], [44, -9, 8, 4, 2.6], [2, 8, 6, 3, 2],
  // lespezi ieșite din coasta de iarbă (35285–35395)
  [51, -3, 3, 1.4, 0.7], [58, -5, 3.4, 1.8, 1, "bloc"], [66, -7, 4, 2, 1.1], [80, -2.4, 5, 1.8, 1.2], [84, -4, 4, 2, 1.4], [90, -2.6, 3, 1.6, 1], [95, 1.7, 1.2, 0.8, 0.9, "bloc"], [98, -2.4, 6, 2, 1.4], [106, -2.8, 9, 2.6, 1.6, "plan", 0.75], [113, -3, 5, 2, 1.2],
  // blocurile mari din rostogoliș (35564, 35636)
  [231, -2.8, 4.6, 2.6, 1.3, "bloc"], [318, 3, 4, 2.6, 1.7, "bloc"], [324, 4.6, 3.6, 2.4, 1.4, "bloc"], [196, 3, 2.2, 1.6, 1, "bloc"],
  // malul abrupt din dreapta (35942–36014)
  [710, 3, 3, 2, 1.1, "bloc"], [772, -4.4, 8, 3, 2.2], [782, -5.6, 9, 3.6, 2.8], [792, -5, 7, 3, 2],
  // pietrele din pajiște (36050–36086)
  [842, 7, 2.6, 1.8, 1.3, "bloc"], [846, -4.4, 2.4, 1.7, 1.2, "bloc"], [862, 6, 3, 2.2, 1.9, "bloc"], [858, 9, 2.6, 2, 1.4, "bloc"], [866, -8, 3, 2.2, 1.2, "bloc"], [884, -7, 3, 2.2, 1.2, "bloc"], [1380, -3, 1.8, 1.3, 0.8, "bloc"],
  // lespedea mare și lespezile de la primul vad (36555–36640)
  [1772, 3.6, 8, 3.4, 1.5, "bloc"], [1790, 4, 3, 2, 0.9, "bloc"], [1800, 8, 6, 3, 1.4, "bloc"], [1812, 5, 5, 2.6, 1.1, "bloc"], [1822, 12, 14, 6, 3], [1838, 5, 9, 4, 1.7, "bloc"], [1846, 11, 12, 6, 4], [1856, 5, 7, 4, 1.8, "bloc"], [1868, 4.2, 4, 3, 2.4, "bloc"], [1873, 9, 14, 6, 2],
  // stânca neagră de deasupra vadului mare (36665–36710)
  [1922, 7, 8, 4, 2.8], [1928, 10, 12, 5, 4.2], [1935, 15, 14, 5, 5], [1933, 3.4, 2.4, 1.8, 1.1, "bloc"], [1937, 3, 2, 1.5, 0.9, "bloc"], [1931, -3, 2.6, 1.8, 0.9, "bloc"], [1938, -3.4, 2.2, 1.6, 0.8, "bloc"],
  // bolovanii de pe marginea drumului (36725–37032)
  [1972, 7, 3, 2.2, 1.7, "bloc"], [1978, 8.5, 2, 1.5, 1, "bloc"], [2016, 7, 4, 3, 2.4, "bloc"], [2048, 8, 4, 2.6, 1.8, "bloc"], [2084, 9, 5, 3, 2, "bloc"], [2096, 7, 5, 3, 2.2, "bloc"], [2104, 11, 6, 3.4, 2.4, "bloc"], [2212, 9, 3.4, 2.4, 1.6, "bloc"], [2420, 5, 3, 2, 2, "bloc"], [2536, 6, 4, 2.6, 2, "bloc"], [2542, 8, 4, 3, 2.2, "bloc"], [2582, 6, 3, 2.2, 1.6, "bloc"], [2650, 5, 2.6, 2, 1.7, "bloc"],
  [2700, 8, 8, 3, 1.8], [2712, 7, 6, 2.6, 1.4], [2822, 6, 12, 3.4, 1.8, "plan", 1.25], [2838, 7, 8, 3, 1.6, "plan", 1.2], [2936, 6, 5, 2, 0.8], [3112, 9, 5, 2.4, 1],
  // malul de lângă căsuță (37435)
  [4034, -3.6, 7, 1.6, 0.8],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [-10, 48, -7, 6, 90, 0.15, 0.8, 0.55], [48, 118, -8, 5, 50, 0.15, 0.6, 0.45], [118, 160, -12, 10, 130, 0.2, 0.8, 0.55], [160, 260, -14, 13, 300, 0.2, 0.9, 0.55], [260, 342, -14, 13, 260, 0.2, 1, 0.55], [342, 366, 3, 14, 24, 0.2, 0.7], [430, 470, 3, 14, 40, 0.2, 0.8], [600, 640, 2, 12, 20, 0.2, 0.7],
  [690, 800, -4, 4, 60, 0.15, 0.6], [800, 900, -13, 12, 50, 0.25, 1.1], [1000, 1060, -3, 3, 20, 0.12, 0.4], [1560, 1720, -10, 10, 30, 0.2, 0.8], [1740, 1866, -9, 13, 110, 0.25, 1.1], [1866, 1884, -7, 7, 36, 0.2, 0.8], [1905, 1946, -12, 10, 170, 0.2, 1.1, 0.6], [1946, 2130, 3, 20, 110, 0.25, 1.3], [1946, 2130, -4, -16, 40, 0.25, 0.9],
  [2130, 2460, 4, 22, 90, 0.25, 1.1], [2460, 2620, 4, 16, 80, 0.3, 1.4], [2680, 2730, 4, 13, 80, 0.25, 1, 0.65], [2730, 2960, 4, 14, 40, 0.2, 0.8], [2960, 3150, 4, 14, 24, 0.2, 0.7],
]);

/** smirdar, afin, arini pitici: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([
  [200, 222, -1.8, -7, 26, 0.4, 0.8, 0.5], [222, 246, -4, -9, 16, 0.4, 0.8, 0.5], [366, 386, -2.4, -8, 16, 0.4, 0.8, 0.5], [500, 690, -1.6, -8, 110, 0.4, 0.9, 0.5], [690, 760, -1.8, -9, 90, 0.4, 1, 0.6], [700, 716, 2, 6, 14, 0.5, 1, 0.8], [840, 1000, -1.6, -8, 70, 0.4, 0.8, 0.45], [1070, 1210, -1.6, -9, 130, 0.4, 0.9, 0.55], [1370, 1480, -1.7, -7, 40, 0.5, 1, 0.7],
  [1690, 1760, 1.5, 9, 110, 0.5, 1.1, 0.7], [1690, 1760, -1.8, -8, 40, 0.4, 0.9, 0.6], [1750, 1866, -1.6, -9, 170, 0.5, 1.1, 0.65], [1780, 1850, 2, 8, 24, 0.5, 1, 0.7], [1884, 1922, 1.6, 8, 60, 0.5, 1.1, 0.7], [1884, 1912, -1.8, -7, 34, 0.5, 1, 0.7],
  [2100, 2300, -3.4, -9, 46, 0.7, 1.4, 0.9], [2280, 2330, 4.4, 10, 26, 0.9, 1.7, 1.1], [2330, 2700, -3.6, -10, 80, 0.7, 1.5, 0.95], [2440, 2480, 4.6, 9, 16, 0.9, 1.7, 1.1], [2620, 2660, 4.6, 9, 18, 0.9, 1.7, 1.1], [2740, 3000, -3.6, -9, 100, 0.8, 1.6, 1], [2990, 3040, 4.4, 9, 24, 0.9, 1.6, 1], [3040, 3240, -3.8, -10, 40, 0.6, 1.2, 0.8], [3250, 3420, -3.6, -9, 100, 0.9, 1.7, 1], [3290, 3520, 4.4, 14, 170, 1, 1.9, 1], [3520, 3680, 5, 16, 60, 0.6, 1.2, 0.6], [4020, 4160, -4, -12, 60, 0.4, 0.9, 0.5],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1); return [s, pe(s, intre(d0, d1)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

const FETE: Reteta["fete"] = ([
  [-12, 26, -9, 7, "grohotis", 0.8], [26, 38, -6, 8, "grohotis", 0.75], [38, 50, -8, 2, "grohotis", 0.55], [76, 118, -5, 1.5, "grohotis", 0.5], [118, 146, -20, 24, "grohotis", 0.95], [146, 170, -12, 24, "grohotis", 0.85], [170, 184, -20, 24, "grohotis", 0.95], [184, 216, -9, 28, "grohotis", 0.9], [216, 344, -24, 30, "grohotis", 0.92], [344, 470, 7, 34, "grohotis", 0.8],
  [416, 448, -9, 4, "pamant", 0.95], [604, 634, 1, 12, "grohotis", 0.6], [636, 660, -1, 6, "pamant", 0.7], [704, 730, -2, 2, "grohotis", 0.6], [764, 800, -6, 3, "grohotis", 0.7], [1004, 1064, -2, 2, "pamant", 0.8], [1772, 1862, 1.5, 10, "grohotis", 0.35], [1866, 1884, -6, 9, "grohotis", 0.8], [1916, 1950, -14, 16, "grohotis", 0.95], [1948, 1962, -6, 9, "pamant", 0.8],
  [2690, 2726, 3, 14, "grohotis", 0.85], [2930, 2960, 3, 8, "pamant", 0.7], [3100, 3124, 3, 8, "pamant", 0.6],
] as const).map(([a, b, d0, d1, fel, tare]) => { const m = (a + b) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

const lat2 = (s: number, a: number, b: number): [number, number] => { const [u, v] = [pe(s, a), pe(s, b)]; return [Math.min(u, v), Math.max(u, v)]; };
/** mesteacănul de la primul vad, molizii mici de lângă vaduri și din lungul drumului: [metrul, la stânga (+) sau la dreapta (−), înălțimea] */
const ARBORI: Reteta["arbori"] = ([[1788, -9, 4], [1893, -3.4, 6], [1909, -4, 5], [1905, 8, 4], [1912, 11, 5], [1926, 17, 5], [1934, 21, 6], [2100, -6, 5], [2240, 12, 4], [2306, 6.4, 5], [2532, -5, 5], [2640, 7, 5], [2830, -5, 5], [3014, 8, 5], [3466, 7, 6], [3474, 8, 7]] as const).map(([s, d, h]) => [s, pe(s, d), h]);

/** peretele de sub șa, cu lanț, și coasta foarte înclinată de după el, până în rostogoliș: cine alunecă nu are în ce se opri */
const PERICULOASE: Reteta["periculoase"] = [[-4, 118]];

const sectiunea: Reteta = {
  id: "tds-12", nume: "TDS 12: Passeur de Pralognan – Cormet de Roselend", descriere: "Traseul cursei TDS, secțiunea 12",
  sensuri: [
    { nume: "Spre Cormet de Roselend", verb: "Spre Cormet de Roselend", bucata: "De la Passeur de Pralognan la Cormet de Roselend", capat: "Ai ajuns la Cormet de Roselend", rest: "Aici se termină secțiunea 12." },
    { nume: "Spre Passeur de Pralognan", verb: "Spre Passeur de Pralognan", bucata: "De la Cormet de Roselend la Passeur de Pralognan", capat: "Ai ajuns la Passeur de Pralognan", rest: "Aici începe secțiunea 12." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 4274, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, sist: true, lespezi: 0.5, inierbat: 0.6, rauRupt: [2.2, 1.1],
  vreme: { toamna: 0, nori: 0, senin: 1 }, zapadaCurata: true,
  // zăpada de sub șa, peste care trece poteca, apoi cele rămase mai jos, în vale
  peticeZapada: [[588, 1112, 40, 15, 20], [406, 1040, 14, 7, 30], [289, 1051, 12, 4, 20], [298, 965, 14, 5, 40], [222, 860, 10, 4, 30], [164, 849, 13, 4, 10]],
  lumina: { piatra: 0.95, straturi: 0.6, pietris: 1.15, privireHau: 0.7, ceata: 0.00005, deJos: 0x74804e }, pamantTon: [0.66, 0.62, 0.56],
  ancore: ANCORE, bucati: BUCATI, drumuri: [], locuri: LOCURI, sus: SUS,
  // șoseaua din șa, după poza aeriană
  sosele: [[6.2, [-1027, -1248], [-991, -1254], [-965, -1245], [-943, -1234], [-914, -1241], [-860, -1255], [-818, -1261], [-768, -1276], [-735, -1301], [-720, -1334], [-717, -1380]]],
  curti: [[4192, 4214, ...lat2(4200, -1, 26), "pietris"], [4214, 4240, ...lat2(4226, -1, 16), "pietris"]],
  casePuse: [[4050, pe(4050, 5.4), 3.6, 2.8, 1, "crem"], [4258, pe(4258, 13), 2.6, 2, 1, "piatra"]],
  balti: [[1118, pe(1118, 30), 9, 5], [1196, pe(1196, 34), 12, 6], [1150, pe(1150, 62), 8, 4]],
  // lanțul prins pe stânca de sub șa, la dreapta coborârii
  lanturi: [[2, 14, "dreapta", "lant", 0.9]],
  periculoase: PERICULOASE, hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, tufeVerzi: true, marcaje: [],
  stalpi: [[-13, pe(-13, 2.2), [["Cormet de Roselend", "", 0], ["Fort de la Platte", "", 3.14]]]], momai: [[-14, pe(-14, 5), 0.9, 1.1]],
  pereti: [], arbori: ARBORI, codru: [], scari: [], cioturi: [], radacini: [], busteni: [], fiare: [],
  plante: [[36, 118, "zburatoare", 0.5, 1.2, 5], [446, 690, "brusture", 0.5, -6, 6], [1290, 1480, "stevie", 2.6, -9, 9], [1290, 1480, "brusture", 2, -7, 7], [1880, 1925, "brusture", 1.2, -5, 5], [2500, 2620, "brusture", 1.6, 3, 7], [3660, 3860, "stevie", 1, 3, 8], [4060, 4164, "stevie", 0.8, -9, -3]],
  fete: FETE,
  iarba: [[-40, -12, 0.4, 0.5, 0.05], [-12, 36, 0.3, 0.1, 0], [36, 118, 0.6, 0.25, 0.1], [118, 340, 0.3, 0.15, 0], [340, 366, 0.5, 0.5, 0.05], [366, 420, 0.1, 0, 0], [420, 700, 0.5, 0.5, 0.1], [700, 900, 0.5, 0.35, 0.1], [900, 1290, 0.55, 0.5, 0.1], [1290, 1700, 0.85, 0.5, 0.2], [1700, 1950, 0.6, 0.35, 0.1], [1950, 3240, 0.65, 0.4, 0.2], [3240, 3560, 0.7, 0.4, 0.2], [3560, 4190, 0.7, 0.5, 0.15], [4190, 4250, 0.2, 0.1, 0], [4250, 4340, 0.45, 0.4, 0.1]],
};
export default sectiunea;
