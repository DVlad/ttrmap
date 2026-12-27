// UTMB, secțiunea 19: Arnouvaz – Grand Col Ferret. Metrii sunt de la Arnouvaz (s = 0). Secunda din film ↔ metrul vine din altitudinea și kilometrii scriși pe imagine, din serpentine, poduri și vaduri.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[8500, -30], [8520, 0], [8540, 49], [8560, 86], [8580, 122], [8600, 165], [8620, 196], [8640, 201], [8660, 221], [8680, 244], [8700, 269], [8720, 294], [8740, 318], [8760, 341], [8780, 363], [8800, 384], [8820, 404], [8840, 424], [8860, 443], [8880, 462], [8900, 482], [8920, 504], [8940, 528], [8960, 553], [8980, 578], [9000, 602], [9020, 625], [9040, 648], [9060, 672], [9080, 698], [9100, 725], [9120, 750], [9140, 772], [9160, 792], [9180, 814], [9200, 840], [9220, 870], [9240, 904], [9260, 940], [9280, 978], [9300, 1018], [9320, 1060], [9340, 1104], [9360, 1148], [9380, 1190], [9400, 1230], [9420, 1270], [9440, 1310], [9460, 1351], [9480, 1393], [9500, 1436], [9520, 1480], [9540, 1524], [9560, 1568], [9580, 1611], [9600, 1643], [9620, 1664], [9640, 1684], [9660, 1703], [9680, 1721], [9700, 1741], [9720, 1764], [9740, 1790], [9760, 1818], [9780, 1846], [9800, 1873], [9820, 1898], [9840, 1922], [9860, 1947], [9880, 1974], [9900, 2001], [9920, 2027], [9940, 2052], [9960, 2076], [9980, 2100], [10000, 2123], [10020, 2146], [10040, 2173], [10090, 2225], [10110, 2262], [10130, 2286], [10150, 2310], [10170, 2334], [10190, 2358], [10210, 2380], [10230, 2404], [10250, 2424], [10270, 2444], [10290, 2468], [10310, 2484], [10330, 2504], [10350, 2525], [10370, 2548], [10390, 2570], [10410, 2591], [10430, 2613], [10450, 2636], [10470, 2662], [10490, 2692], [10510, 2724], [10530, 2754], [10550, 2768], [10570, 2794], [10590, 2822], [10610, 2850], [10630, 2874], [10650, 2900], [10670, 2924], [10690, 2932], [10710, 2950], [10730, 2992], [10750, 3026], [10770, 3050], [10790, 3074], [10810, 3098], [10830, 3122], [10850, 3146], [10870, 3170], [10890, 3194], [10910, 3218], [10930, 3241], [10950, 3262], [10970, 3282], [10990, 3300], [11010, 3317], [11030, 3336], [11050, 3356], [11070, 3375], [11090, 3392], [11110, 3408], [11130, 3424], [11150, 3442], [11170, 3462], [11190, 3481], [11210, 3498], [11230, 3514], [11250, 3530], [11270, 3546], [11290, 3564], [11310, 3584], [11330, 3604], [11350, 3624], [11370, 3644], [11390, 3664], [11410, 3685], [11430, 3706], [11450, 3726], [11470, 3748], [11490, 3770], [11510, 3792], [11530, 3816], [11550, 3838], [11570, 3859], [11590, 3880], [11610, 3900], [11630, 3922], [11650, 3947], [11670, 3974], [11690, 4004], [11710, 4036], [11730, 4068], [11750, 4100], [11770, 4132], [11790, 4164], [11810, 4196], [11830, 4226], [11850, 4252], [11862, 4270]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 646, -1], [646, 656, 1], [656, 760, -1], [760, 832, 1], [832, 1658, -1], [1658, 1758, 1], [1758, 1792, -1], [1792, 2010, 1], [2010, 2158, -1], [2158, 2358, 1], [2358, 2418, -1], [2418, 2476, 1], [2476, 2636, -1], [2636, 2790, 1], [2790, 2834, -1], [2834, 3316, 1], [3316, 3434, -1], [3434, 3540, 1], [3540, 3776, -1], [3776, 3922, 1], [3922, 4278, -1], [4278, 4321, 1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)![2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);

/** sorți care ies mereu la fel */
let samanta = 19; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.6]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 1.2 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 5, pietris: 0.75, bolovani: 0.1, stanca: 0, mal: 0 }, // parcarea de la Arnouvaz
  { de: 12, lat: 1.6, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0 },
  { de: 24, lat: 0.6, pietris: 0.1, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.1 }, // firul de pe malul râului
  { de: 116, lat: 1.4, pietris: 0.9, bolovani: 0.6, stanca: 0, mal: 0 }, // peste prundiș
  { de: 172, lat: 3, pietris: 0.85, bolovani: 0.1, stanca: 0, mal: 0 }, // capătul drumului de pietriș
  { de: 194, lat: 0.8, pietris: 0.35, bolovani: 0.5, stanca: 0, mal: 0.5 }, // urcă pe bot, printre pietre
  { de: 226, lat: 0.9, pietris: 0.15, bolovani: 0.1, stanca: 0, mal: 0.4 }, // prin iarba înaltă
  { de: 372, lat: 1.2, pietris: 0.4, bolovani: 0.25, stanca: 0, mal: 0.5 },
  { de: 455, lat: 1, pietris: 0.5, bolovani: 0.7, stanca: 0, mal: 0.4 }, // printre blocuri
  { de: 520, lat: 0.9, pietris: 0.2, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 578, lat: 1.1, pietris: 0.35, bolovani: 0.6, stanca: 0, mal: 0.5 }, // praguri de piatră
  { de: 660, lat: 0.9, pietris: 0.25, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 728, lat: 1.7, pietris: 0.6, bolovani: 0.25, stanca: 0, mal: 0.8 }, // sub malul de pământ
  { de: 822, lat: 0.9, pietris: 0.35, bolovani: 0.15, stanca: 0, mal: 0.3 }, // prin măcriș
  { de: 910, lat: 1.2, pietris: 0.5, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 975, lat: 1, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.4 },
  { de: 1140, lat: 1, pietris: 0.7, bolovani: 0.8, stanca: 0.25, mal: 0.6 }, // văioaga cu stânci
  { de: 1198, lat: 0.9, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0.4 },
  { de: 1425, lat: 1, pietris: 0.7, bolovani: 0.6, stanca: 0, mal: 0.3 }, // cele două făgașe cu bolovani
  { de: 1498, lat: 1.1, pietris: 0.45, bolovani: 0.15, stanca: 0, mal: 0.4 },
  { de: 1657, lat: 1.2, pietris: 0.5, bolovani: 0.4, stanca: 0, mal: 0.6 }, // deasupra torentului
  { de: 1740, lat: 1.7, pietris: 0.4, bolovani: 0.35, stanca: 0, mal: 0.6 },
  { de: 1815, lat: 1.1, pietris: 0.3, bolovani: 0.3, stanca: 0, mal: 0.5 },
  { de: 1925, lat: 0.6, pietris: 0.15, bolovani: 0.2, stanca: 0, mal: 0.2, verde: 0.25 }, // firul prin măcriș
  { de: 2050, lat: 0.7, pietris: 0.2, bolovani: 0.15, stanca: 0, mal: 0.3 },
  { de: 2132, lat: 1.7, pietris: 0.55, bolovani: 0.25, stanca: 0, mal: 0.6 }, // drumul care vine de la refugiu
  { de: 2352, lat: 1.5, pietris: 0.6, bolovani: 0.25, stanca: 0, mal: 0.6 },
  { de: 2475, lat: 1.3, pietris: 0.45, bolovani: 0.2, stanca: 0, mal: 0.6 },
  { de: 2760, lat: 1.8, pietris: 0.65, bolovani: 0.4, stanca: 0, mal: 0.5 },
  { de: 2915, lat: 1.5, pietris: 0.6, bolovani: 0.5, stanca: 0.35, mal: 0.5 }, // stâncă udă
  { de: 2972, lat: 1.1, pietris: 0.55, bolovani: 0.2, stanca: 0, mal: 0.6 },
  { de: 3088, lat: 1.8, pietris: 0.7, bolovani: 0.5, stanca: 0.5, mal: 0.4 }, // lespezile de șist, cu apă pe ele
  { de: 3205, lat: 0.9, pietris: 0.55, bolovani: 0.1, stanca: 0, mal: 0.5 },
  { de: 3255, lat: 1.5, pietris: 0.7, bolovani: 0.6, stanca: 0.5, mal: 0.4 },
  { de: 3292, lat: 1.3, pietris: 0.6, bolovani: 0.3, stanca: 0.2, mal: 0.6 },
  { de: 3418, lat: 2, pietris: 0.7, bolovani: 0.5, stanca: 0.6, mal: 0.3 }, // față de șist, de urcat pe ea
  { de: 3456, lat: 1.3, pietris: 0.6, bolovani: 0.35, stanca: 0.1, mal: 0.6 },
  { de: 3560, lat: 2.3, pietris: 0.6, bolovani: 0.2, stanca: 0.15, mal: 0.6 }, // drumul lat, pieptiș
  { de: 3765, lat: 3.4, pietris: 0.75, bolovani: 0.3, stanca: 0, mal: 0.2 }, // cotitura de pe umărul de șist
  { de: 3858, lat: 1.3, pietris: 0.45, bolovani: 0.2, stanca: 0, mal: 0.5 },
  { de: 3990, lat: 1.7, pietris: 0.45, bolovani: 0.15, stanca: 0, mal: 0.6 },
  { de: 4238, lat: 2.6, pietris: 0.65, bolovani: 0.1, stanca: 0, mal: 0.3 }, // șaua
  { de: 4262, lat: 4, pietris: 0.8, bolovani: 0.1, stanca: 0, mal: 0 },
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Arnouvaz" }, { s: 26, nume: "Pe malul râului" }, { s: 120, nume: "Vadul din prundiș" }, { s: 194, nume: "Botul cu iarbă" }, { s: 372, nume: "Prima serpentină" }, { s: 470, nume: "Printre blocurile mari" }, { s: 530, nume: "Urcușul prin iarbă" }, { s: 728, nume: "Sub malul de pământ" }, { s: 830, nume: "Pajiștea cu măcriș" },
  { s: 975, nume: "Balconul de deasupra văii" }, { s: 1145, nume: "Văioaga cu stânci" }, { s: 1200, nume: "Pe coasta înierbată" }, { s: 1430, nume: "Făgașele cu bolovani" }, { s: 1500, nume: "Spre punte" }, { s: 1645, nume: "Puntea de fier" }, { s: 1662, nume: "Pe marginea torentului" }, { s: 1765, nume: "Pajiștea de sub Elena" }, { s: 1960, nume: "Pe lângă Rifugio Elena" },
  { s: 2132, nume: "Drumul spre șa" }, { s: 2350, nume: "Serpentinele de deasupra refugiului" }, { s: 2660, nume: "Traversarea spre canion" }, { s: 2765, nume: "Cotul de deasupra canionului" }, { s: 2920, nume: "Stânca udă" }, { s: 2950, nume: "Jgheabul de beton" }, { s: 2980, nume: "Deasupra canionului de șist" }, { s: 3090, nume: "Lespezile negre" }, { s: 3205, nume: "Firul de pe marginea canionului" }, { s: 3340, nume: "Urcușul spre umăr" },
  { s: 3420, nume: "Fața de șist" }, { s: 3560, nume: "Drumul lat de pe coastă" }, { s: 3770, nume: "Umărul de șist" }, { s: 3870, nume: "Spinarea înierbată" }, { s: 3990, nume: "Ultima traversare" }, { s: 4240, nume: "Grand Col Ferret" },
];

/** Stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, „bloc” = o piatră dintr-o bucată, „plan” = față plecată pe spate, cât de aplecate sunt straturile sau, la „plan”, cât de deschisă e piatra] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
/** colți mai mici, risipiți: [de la, până la, laterala de la, până la, câți, cât de lungi, până la cât, cât ies față de lungime] */
const risipiti = (l: [number, number, number, number, number, number, number, number][], fel?: "bloc") => l.flatMap(([a, b, d0, d1, n, m0, m1, h]) => Array.from({ length: n }, (_, i): Colt => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.5, lat = w * (fel ? intre(0.6, 0.85) : intre(0.3, 0.45)), d = intre(d0, d1); return [Math.round(s), Math.sign(d) * Math.max(Math.abs(d), 1.4 + lat * 0.7), +w.toFixed(1), +lat.toFixed(1), +(w * h * intre(0.7, 1.3)).toFixed(1), fel]; }));
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // pe malul râului și în iarba de deasupra (8534–8810)
  [40, 4.4, 3.4, 2.4, 1.7, "bloc"], [58, -17, 5, 4, 2.6, "bloc"], [300, 9, 4.6, 3, 1.4, "bloc"], [346, 10, 6, 4, 1.2, "bloc"], [366, 7, 3, 2.4, 1.3, "bloc"], [400, -7, 5, 4, 4, "bloc"], [411, -3.8, 3.8, 2.8, 2.7, "bloc"],
  // poarta de blocuri mari (8890–8945)
  [483, -8, 8, 4, 3, "bloc"], [492, -12, 6, 5, 4.4, "bloc"], [497, 3.6, 3.4, 2.4, 1.6, "bloc"], [500, -5, 3.4, 2.6, 2.2, "bloc"], [507, 3.4, 5.4, 3.4, 3.8, "bloc"], [513, -6.4, 6, 5, 4.6, "bloc"], [518, 7, 4, 3, 2, "bloc"], [527, -5, 3, 2.2, 1.3, "bloc"], [541, -14, 8, 4, 1.8, "bloc"], ...risipiti([[474, 530, 2, 9, 12, 0.8, 1.8, 0.6], [474, 536, -2, -14, 22, 0.8, 2, 0.6]], "bloc"),
  // praguri și pietre în iarbă
  [592, 2.4, 2.4, 1.6, 0.6, "bloc"], [606, -2, 2.2, 1.6, 0.6, "bloc"], [737, -2.4, 3, 1.4, 0.5, "bloc"], [796, 6, 3.4, 2, 1.2, "bloc"],
  // văioaga de la metrul 1172: stânci cenușii în strate, lespedea mare din stânga (9360–9385)
  [1148, -5, 6, 3, 2.4], [1158, -4.6, 7, 3.4, 3.4], [1164, 4, 3.4, 2, 1], [1171, -7, 4, 2.6, 1.6, "bloc"], [1178, -5, 6, 3.4, 4.2], [1186, -5.4, 8, 4, 5.4], [1184, 3.8, 5.6, 2.6, 3, "bloc"], [1193, -4, 4, 2.4, 2], [1190, -12, 14, 6, 6], ...risipiti([[1164, 1180, -2, -16, 26, 0.6, 1.9, 0.6], [1166, 1180, 2, 12, 14, 0.6, 1.6, 0.6]], "bloc"),
  // cele două făgașe (9505–9520)
  ...risipiti([[1432, 1456, -2, -26, 26, 0.5, 1.5, 0.55], [1432, 1456, 2, 16, 14, 0.5, 1.3, 0.55], [1470, 1486, -2, -26, 26, 0.5, 1.5, 0.55], [1470, 1486, 2, 14, 12, 0.5, 1.3, 0.55]], "bloc"),
  // la punte și deasupra torentului (9590–9675)
  [1640, 5, 5, 3, 1.6], [1662, 16, 6, 3, 2], [1668, 26, 5, 3, 1.6], [1698, 3.6, 4, 2, 1], [1704, 5.6, 6, 2.6, 1.4], [1712, 3.4, 5, 2, 1.1], [1706, 10, 5, 2.4, 1.2],
  // serpentinele de sus: malul de stâncă (10420) și fețele de șist negru (10670–11160)
  [2601, -2.8, 7, 2.6, 2.2, "plan", 0.6], [2922, 2.2, 7, 2, 0.6, "strate", 0.3], [2942, 3, 12, 3, 1, "plan", 0.5], [3026, 2.8, 9, 2.6, 1.5, "strate", 0.35], [3044, 2.8, 14, 3, 2, "plan", 0.6], [3078, -3, 9, 3, 1.6, "plan", 0.5],
  [3104, 3.4, 12, 4, 1.6, "plan", 0.55], [3122, 3.6, 10, 4, 2, "plan", 0.6], [3148, 3, 14, 3, 1.4, "strate", 0.35], [3168, 4, 12, 5, 2.4, "plan", 0.5], [3188, 4, 16, 6, 3, "plan", 0.42], [3262, 4.4, 9, 3, 1.6, "strate", 0.3], [3276, 3.4, 7, 2.2, 1, "strate", 0.3], [3298, 3, 9, 3, 1.8, "plan", 0.5],
  [3336, -2.6, 12, 3, 1.8, "plan", 0.6], [3352, -2.8, 9, 2.4, 1.2, "strate", 0.35], [3378, -2.8, 10, 3, 2, "plan", 0.55], [3398, -3, 14, 3.4, 1.4, "plan", 0.75], [3412, -3, 9, 3, 1.2, "plan", 0.6], [3428, -3.4, 9, 4, 1, "plan", 0.5], [3440, 3, 10, 3.6, 2, "plan", 0.5], [3458, 3, 9, 3, 1.2, "strate", 0.35],
  // drumul lat (11320–11560)
  [3594, -3, 7, 2, 1, "strate", 0.35], [3640, -2.8, 6, 1.8, 0.8, "strate", 0.35], [3694, -3.4, 9, 2.6, 1.6, "plan", 0.65], [3722, -3.6, 14, 3, 1.8, "plan", 0.5], [3752, -3.4, 8, 2.2, 1, "strate", 0.35], [3842, 4, 13, 4, 1.4, "plan", 0.55],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [118, 172, -9, 9, 60, 0.15, 0.7, 0.6], [196, 226, -3, 3, 26, 0.2, 0.8], [228, 460, -9, 9, 14, 0.3, 0.9], [460, 520, -8, 7, 40, 0.3, 1], [570, 650, -3, 3, 16, 0.3, 0.8], [725, 800, -3, 3, 12, 0.3, 0.7], [1144, 1196, -7, 6, 60, 0.25, 0.9], [1426, 1490, -8, 7, 70, 0.2, 0.8],
  [1658, 1760, -3, 6, 24, 0.25, 0.8], [2170, 2350, -3, 3, 20, 0.2, 0.6], [2760, 2960, -4, 4, 26, 0.2, 0.7], [3080, 3200, -3, 4, 30, 0.2, 0.7], [3330, 3460, -4, 4, 34, 0.2, 0.7], [3560, 3860, -4, 4, 40, 0.2, 0.6],
]);

/** afin, smirdar și ienupăr: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([[1000, 1140, -1.6, -8, 40, 0.5, 1.1, 0.7], [1040, 1140, 1.6, 7, 16, 0.4, 0.9, 0.7], [1500, 1645, -1.6, -9, 50, 0.5, 1.1, 0.6], [2150, 2350, 1.8, 8, 60, 0.4, 0.9, 0.55], [2360, 2470, -1.8, 7, 30, 0.4, 0.9, 0.5], [2478, 2640, -1.8, -9, 60, 0.4, 1, 0.55], [2478, 2640, 1.6, 7, 34, 0.4, 0.9, 0.5], [2640, 2760, 1.6, 8, 34, 0.4, 0.9, 0.5], [2800, 3090, 1.8, 9, 60, 0.4, 0.9, 0.5], [3205, 3330, 1.6, 8, 24, 0.4, 0.8, 0.45], [3340, 3420, -2, -9, 26, 0.4, 0.9, 0.45], [3565, 3770, -2.4, -14, 150, 0.4, 1, 0.42], [4000, 4240, -1.8, -9, 90, 0.35, 0.8, 0.38]] as const)
  .flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1); return [s, pe(s, intre(d0, d1)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }))
  .filter(([s, d]) => Math.abs(d) > 1.2); // niciuna pe potecă

const FETE: Reteta["fete"] = ([
  [200, 270, -34, -1.2, "iarba", 0.9], [200, 270, 1.2, 12, "iarba", 0.9],
  [112, 176, -14, 12, "grohotis", 0.95], [196, 226, -2, 2, "grohotis", 0.4], [728, 800, 0.6, 3.4, "pamant", 0.9], [1144, 1164, -5, 3, "grohotis", 0.5], [1163, 1182, -26, 18, "grohotis", 1], [1182, 1197, -5, 4, "grohotis", 0.6], [1433, 1457, -40, 26, "grohotis", 0.85], [1469, 1487, -40, 24, "grohotis", 0.85],
  [1682, 1690, 0.6, 5, "pamant", 0.9], [1694, 1716, 0.6, 9, "grohotis", 0.5], [1716, 1746, -5, -0.6, "pamant", 0.8], [2125, 2150, -3, 3, "pamant", 0.6],
  [2760, 2800, -4, 4, "grohotis", 0.6], [2915, 2965, -1, 6, "grohotis", 0.8], [3090, 3204, -2, 7, "grohotis", 0.85], [3254, 3290, -1, 5, "grohotis", 0.7], [3330, 3350, -5, 1, "grohotis", 0.8], [3388, 3416, -6, 0, "grohotis", 0.8], [3416, 3452, -2, 8, "grohotis", 0.9], [3560, 3590, -5, 3, "grohotis", 0.5], [3690, 3730, -6, 0, "grohotis", 0.7], [3752, 3860, 1, 9, "grohotis", 0.95], [3752, 3812, -5, 1, "grohotis", 0.8],
] as const).map(([a, b, d0, d1, fel, tare]) => { const m = (a + b) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

/** arinii și mestecenii de pe malul râului, molizii și laricii răzleți: [metrul, la stânga (+) sau la dreapta (−), înălțimea] */
const ARBORI: Reteta["arbori"] = ([[66, -4, 8], [70, 2.6, 7], [73, -2.6, 9], [77, 3, 8], [80, -3.4, 9], [84, 2.4, 9], [86, -5, 8], [95, -3, 8], [99, 2.6, 9], [102, -2.4, 10], [106, -4, 9], [110, 3.4, 8], [186, 14, 10], [192, 20, 12], [1141, -4, 9], [1139, 5, 5], [1376, -4.4, 9], [1352, 4.6, 5]] as const).map(([s, d, h]) => [s, pe(s, d), h]);

/** Coastele de șist negru ale canionului de peste torent (10600–11020): muchiile lor, de sus până la apă, în metrii scenei; urmează relieful, dar cât ies din el e din ochi, după film. */
const COASTE: [number, number, number, number][][] = [[[313, -198, 301.9, 0.5], [313, -212, 300.9, 0.5], [315, -227, 282.7, 0.5], [315, -241, 271.0, 0.5], [319, -256, 269.0, 0.5], [319, -270, 259.8, 0.5]], [[343, -186, 320.7, 0.5], [344, -202, 319.9, 0.5], [344, -217, 316.4, 0.5], [347, -233, 295.7, 0.5], [348, -248, 276.8, 0.5], [352, -264, 259.1, 0.5]], [[369, -177, 334.6, 0.5], [371, -194, 334.6, 0.5], [374, -211, 328.5, 0.5], [375, -227, 318.2, 0.5], [377, -244, 285.7, 0.5], [380, -261, 267.8, 0.5]], [[397, -167, 343.6, 0.5], [396, -183, 343.5, 0.5], [394, -200, 338.8, 0.5], [395, -216, 322.7, 0.5], [394, -233, 301.2, 0.5], [393, -249, 279.2, 0.5]], [[426, -177, 346.4, 0.5], [428, -194, 347.3, 0.5], [427, -212, 338.7, 0.5], [428, -229, 316.9, 0.5], [429, -247, 305.9, 0.5], [428, -264, 285.8, 0.5]], [[447, -180, 351.3, 0.5], [447, -196, 348.9, 0.5], [447, -212, 335.9, 0.5], [445, -228, 324.4, 0.5], [443, -245, 310.8, 0.5], [445, -261, 292.5, 0.5]], [[472, -158, 361.3, 0.5], [470, -174, 360.7, 0.5], [470, -190, 357.2, 0.5], [472, -205, 342.0, 0.5], [470, -221, 316.1, 0.5], [469, -237, 299.8, 0.5]], [[488, -147, 372.9, 0.5], [490, -162, 369.5, 0.5], [489, -178, 353.6, 0.5], [488, -194, 342.7, 0.5], [487, -209, 329.1, 0.5], [487, -225, 304.3, 0.5]], [[506, -144, 378.4, 0.5], [506, -159, 371.9, 0.5], [503, -174, 352.4, 0.5], [501, -189, 337.3, 0.5], [497, -204, 326.4, 0.5], [495, -219, 309.3, 0.5]], [[535, -122, 380.4, 0.5], [532, -138, 375.9, 0.5], [533, -155, 365.8, 0.5], [533, -171, 351.2, 0.5], [533, -188, 330.1, 0.5], [535, -204, 310.0, 0.5]], [[556, -116, 385.5, 0.5], [557, -131, 376.7, 0.5], [556, -146, 352.5, 0.5], [555, -162, 342.5, 0.5], [555, -177, 332.9, 0.5], [554, -192, 313.5, 0.5]], [[575, -116, 387.8, 0.5], [577, -128, 381.9, 0.5], [578, -140, 364.6, 0.5], [577, -153, 344.6, 0.5], [577, -165, 333.4, 0.5], [577, -177, 320.2, 0.5]], [[599, -116, 384.3, 0.5], [601, -128, 380.4, 0.5], [603, -140, 365.7, 0.5], [603, -152, 346.9, 0.5], [602, -165, 333.7, 0.5], [602, -177, 320.9, 0.5]], [[619, -89, 397.7, 0.5], [621, -106, 385.9, 0.5], [623, -124, 379.3, 0.5], [626, -142, 370.8, 0.5], [627, -159, 343.4, 0.5], [629, -177, 324.5, 0.5]], [[639, -73, 410.0, 0.5], [641, -93, 387.5, 0.5], [644, -112, 370.0, 0.5], [642, -132, 360.3, 0.5], [643, -151, 347.4, 0.5], [645, -171, 326.0, 0.5]], [[669, -55, 422.1, 0.5], [673, -75, 408.5, 0.5], [675, -94, 388.7, 0.5], [676, -114, 377.4, 0.5], [678, -133, 350.8, 0.5], [678, -153, 330.7, 0.5]], [[697, -31, 439.6, 0.5], [697, -53, 419.0, 0.5], [697, -75, 407.1, 0.5], [697, -97, 381.8, 0.5], [697, -119, 358.4, 0.5], [696, -141, 336.2, 0.5]], [[719, -40, 425.2, 0.5], [717, -59, 417.3, 0.5], [717, -78, 402.0, 0.5], [713, -97, 377.5, 0.5], [710, -116, 359.4, 0.5], [710, -135, 340.9, 0.5]], [[740, -54, 405.6, 0.5], [742, -69, 399.6, 0.5], [741, -85, 384.7, 0.5], [740, -101, 377.4, 0.5], [741, -116, 364.2, 0.5], [740, -132, 343.7, 0.5]], [[764, -72, 386.5, 0.5], [763, -83, 382.2, 0.5], [764, -93, 377.6, 0.5], [765, -104, 370.3, 0.5], [766, -115, 359.2, 0.5], [768, -126, 345.0, 0.5]]];
const CRESTE: Reteta["creste"] = COASTE.map((linie) => ({ linie, fete: [[90, 1.35, 2], [270, 1.35, 2], [0, 1.3, 1]], margine: 11, pas: 1.3, colti: 0.9, praguri: 0, aplecat: 0, iarba: 0.25, jnepeni: 0, bolovani: 0.15, raza: 900 }));

/** marginea ruptă a malului de deasupra torentului, cu râpa la dreapta; coasta foarte înclinată de deasupra canionului de șist, cu firul de potecă pe ea */
const PERICULOASE: Reteta["periculoase"] = [[1664, 1748], [2975, 3090], [3205, 3330]];

// piramida din șa, cu borna de granit deasupra: aceeași ca la începutul secțiunii 20
const BORNA: [number, number] = [4274, 3.6];
const PIRAMIDA: Reteta["imprejmuiri"] = ([[0.76, 0.25], [0.71, 0.45], [0.66, 0.65], [0.61, 0.85], [0.56, 1.05], [0.51, 1.25], [0.46, 1.42], [0.41, 1.58]] as const).flatMap(([r, h]) => [-(r - 0.22), 0, r - 0.22].map((l): [number, number, number, number, "zid"] => [BORNA[0] - r, BORNA[0] + r, +(pe(BORNA[0], BORNA[1]) + l).toFixed(2), h, "zid"]));

const sectiunea: Reteta = {
  id: "utmb-19", nume: "UTMB 19: Arnouvaz – Grand Col Ferret", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 19",
  sensuri: [
    { nume: "Spre Grand Col Ferret", verb: "Spre Grand Col Ferret", bucata: "De la Arnouvaz la Grand Col Ferret", capat: "Ai ajuns la Grand Col Ferret", rest: "Aici se termină secțiunea 19." },
    { nume: "Spre Arnouvaz", verb: "Spre Arnouvaz", bucata: "De la Grand Col Ferret la Arnouvaz", capat: "Ai ajuns la Arnouvaz", rest: "Aici începe secțiunea 19." },
  ],
  video: "https://youtu.be/P8sFOSV_bqQ", autor: "Trail With Ben", lungime: 4280, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, granit: [-500, -500, 318, 800], neaPoza: [650, 0.36, 1.3], zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, foioase: 380, sist: true, lespezi: 0.42, inierbat: 0.55, rauRupt: [3.2, 1.5], prundis: -110,
  vreme: { toamna: 0, nori: 0, senin: 1 }, creste: CRESTE, peticeZapada: [[-57, -214, 15, 5, -58]], zapadaCurata: true,
  lumina: { piatra: 0.85, straturi: 0.6, pietris: 0.6, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, pamantTon: [0.62, 0.6, 0.56], pamantGalben: [[330, -150], [634, 588]], galbenTon: [0.74, 0.88, 1.12],
  ancore: ANCORE, bucati: BUCATI, drumuri: [], locuri: LOCURI, sus: SUS,
  punti: [[1646, 1656, 1, 0, "metal"]],
  // parcarea de la Arnouvaz, capătul drumului de pietriș, șaua de șist mărunt
  curti: [[-40, 20, -12, 16, "pietris"], [174, 196, -24, -1, "pietris"], [4258, 4284, -7, 9, "pietris"]],
  // jgheabul de beton de lângă potecă și zidurile stânei părăsite
  imprejmuiri: [...PIRAMIDA, [BORNA[0] - 0.13, BORNA[0] + 0.13, pe(4274, BORNA[1]), 2.25, "beton"], [2948, 2960, pe(2950, 5), 0.8, "beton"], [2948, 2960, pe(2950, 6.6), 0.8, "beton"], [848, 866, pe(855, 15), 1.1, "zid"]],
  caseAltfel: [[0, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [1, { fel: -1 }], [2, { fel: -1 }], [3, { etaje: 1, pereti: "piatra", acoperis: "maro" }], [4, { etaje: 1, pereti: "piatra", acoperis: "maro" }], [5, { etaje: 1, pereti: "piatra", acoperis: "maro" }], [6, { fel: -1 }], [7, { fel: -1 }]],
  lanturi: [], periculoase: PERICULOASE, hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, tufeVerzi: true, marcaje: [],
  stalpi: [[1636, pe(1636, -1.8), [["Rifugio Elena", "", 0], ["Arnouvaz", "", 3.14]]], [2140, pe(2140, 2.4), [["Grand Col Ferret", "", 0], ["Rifugio Elena", "", 2.6]]], [4275, pe(4275, 4.6), [["La Peule", "", 0], ["Rifugio Elena", "", 3.14]]]],
  // piramida de piatră din șa, cu săgețile pe ea, și crucea de pe creasta din dreapta
  momai: [], cruci: [[4276, pe(4276, -42), 4]],
  fiare: [], pereti: [], arbori: ARBORI, codru: [], scari: [], cioturi: [], radacini: [],
  plante: [[24, 64, "brusture", 1.6, -8, -0.8], [24, 60, "stevie", 1, 0.8, 4], [226, 372, "stevie", 1.4, -6, 6], [530, 580, "stevie", 1.2, -5, 5], [826, 912, "stevie", 1.8, -10, 10], [826, 912, "brusture", 6, -10, 10], [1200, 1420, "stevie", 0.5, -5, 4], [1798, 1920, "stevie", 1.4, -7, 7], [1920, 2045, "stevie", 2.2, -12, 12], [1920, 2045, "brusture", 9, -11, 11]],
  busteni: [[52, 6, 30, 5, 0.16], [60, 7, 100, 6, 0.14], [132, 4, 60, 4, 0.1], [160, -2.4, 20, 3, 0.08], [476, 0.2, 30, 2, 0.09], [757, 0, 70, 2.4, 0.09], [1668, 0.3, 20, 2.4, 0.1], [2216, 0, 75, 2, 0.1], [2414, 0, 62, 2, 0.09], [2562, -0.6, 70, 1.8, 0.07], [2582, -0.7, 60, 1.8, 0.07], [3496, 0, 80, 1.6, 0.08], [3514, 0, 80, 1.6, 0.08], [3680, 0, 70, 2.8, 0.09], [3752, 0.8, 40, 3, 0.09], [3804, 0.9, 75, 3.6, 0.12], [3818, -1.4, 40, 3, 0.1], [3846, 0.4, 25, 5, 0.12], [3902, 0, 60, 2, 0.1], [3932, 0, 70, 2, 0.1], [3946, 0, 80, 1.8, 0.1], [4150, 0, 60, 2.6, 0.09], [4212, 0, 65, 2.6, 0.09]],
  fete: FETE,
  iarba: [[-40, 24, 0.4, 0.2, 0.1], [24, 120, 0.9, 0.3, 0.4], [120, 196, 0.4, 0.1, 0], [196, 460, 1.15, 1, 0.2], [460, 725, 0.95, 0.8, 0.2], [725, 830, 0.6, 0.4, 0.1], [830, 975, 0.8, 0.4, 0.2], [975, 1430, 0.8, 0.6, 0.35], [1430, 1650, 0.8, 0.5, 0.35], [1650, 1800, 0.7, 0.5, 0.4], [1800, 2050, 0.75, 0.4, 0.5], [2050, 2135, 0.55, 0.3, 0.1], [2135, 2480, 0.6, 0.4, 0.2], [2480, 2800, 0.5, 0.4, 0.15], [2800, 3090, 0.5, 0.4, 0.1], [3090, 3460, 0.45, 0.35, 0], [3460, 3780, 0.36, 0.35, 0], [3780, 4000, 0.34, 0.5, 0], [4000, 4400, 0.3, 0.4, 0]],
};
export default sectiunea;
