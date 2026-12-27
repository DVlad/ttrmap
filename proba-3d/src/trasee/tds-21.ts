// TDS, secțiunea 21: Lacul Girotte – Tête de Roselette. Metrii sunt de la Lacul Girotte (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul (+ spre munte).
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[18742, -60], [18760, 10], [18780, 70], [18795, 115], [18810, 160], [18825, 200], [18840, 240], [18855, 285], [18870, 340], [18880, 370], [18944, 508], [19008, 598], [19072, 708], [19136, 846], [19200, 964], [19264, 1056], [19328, 1156], [19392, 1284], [19456, 1396], [19520, 1538], [19584, 1672], [19648, 1810], [19712, 1926], [19776, 2052], [19840, 2178], [19904, 2290], [19968, 2384], [20032, 2492], [20096, 2606], [20140, 2676], [20170, 2716], [20200, 2750], [20230, 2788], [20260, 2854], [20290, 2924], [20320, 2962], [20350, 2996], [20380, 3052], [20410, 3106], [20440, 3176], [20470, 3252], [20500, 3324], [20530, 3400], [20560, 3470], [20590, 3526], [20620, 3576], [20650, 3628], [20680, 3682], [20710, 3734], [20760, 3828], [20872, 4100], [20984, 4176], [21096, 4226], [21208, 4304], [21320, 4444], [21432, 4628], [21544, 4802], [21656, 4992], [21768, 5168], [21880, 5332], [21992, 5458], [22104, 5550], [22216, 5838], [22328, 6122], [22440, 6232], [22552, 6368], [22664, 6524], [22720, 6565], [22745, 6605], [22800, 6735], [22860, 6880], [22895, 6965], [22945, 7060]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 98, 1], [98, 240, -1], [240, 370, 1], [370, 414, -1], [414, 450, 1], [450, 546, -1], [546, 622, 1], [622, 854, -1], [854, 906, 1], [906, 1078, -1], [1078, 1254, 1], [1254, 1500, -1], [1500, 2038, 1], [2038, 3208, -1], [3208, 3286, 1], [3286, 3390, -1], [3390, 3456, 1], [3456, 4536, -1], [4536, 4594, 1], [4594, 4924, -1], [4924, 5062, 1], [5062, 5140, -1], [5140, 5202, 1], [5202, 5288, -1], [5288, 5316, 1], [5316, 6624, -1], [6624, 6736, 1], [6736, 7060, -1]];
const semn = (s: number) => (SUS.find(([a, b]) => s >= a && s <= b) ?? SUS[SUS.length - 1]!)[2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);
/** bucățile dintre a și b pe care versantul e de aceeași parte */
const parti = (a: number, b: number) => SUS.filter(([x, y]) => x < b && y > a).map(([x, y]) => [Math.max(x, a), Math.min(y, b)] as const).filter(([x, y]) => y - x > 1);

/** sorți care ies mereu la fel */
let samanta = 21; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.6]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 0.9 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }));
const gard = (a: number, b: number, d: number, h: number, fel: "lemn" | "sarma" | "zid" | "beton" | "metal" | "viu" | "glisiera") => parti(a, b).map(([x, y]): NonNullable<Reteta["imprejmuiri"]>[number] => [x, y, pe((x + y) / 2, d), h, fel]);
const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 2.8, pietris: 0.8, bolovani: 0.08, stanca: 0, mal: 0.05, verde: 0.3 }, // la piciorul barajului
  { de: 90, lat: 3, pietris: 0.9, bolovani: 0.08, stanca: 0, mal: 0.05 },
  { de: 300, lat: 3.2, pietris: 0.9, bolovani: 0.15, stanca: 0, mal: 0.3 }, // serpentinele de lângă baraj
  { de: 640, lat: 2.6, pietris: 0.8, bolovani: 0.12, stanca: 0, mal: 0.2, verde: 0.15 }, // pe lângă pășune
  { de: 748, lat: 2.2, pietris: 0.6, bolovani: 0.12, stanca: 0, mal: 0.1, verde: 0.4 }, // drumul casei
  { de: 815, lat: 1.8, pietris: 0.35, bolovani: 0.05, stanca: 0, mal: 0.05, verde: 0.7 }, // printre ștevii
  { de: 880, lat: 2.8, pietris: 0.85, bolovani: 0.2, stanca: 0, mal: 0.4 }, // serpentinele largi
  { de: 1720, lat: 2.6, pietris: 0.75, bolovani: 0.15, stanca: 0, mal: 0.25, verde: 0.3 }, // pe spinare
  { de: 2246, lat: 0.4, pietris: 0.15, bolovani: 0.08, stanca: 0, mal: 0.3, verde: 0.35 }, // firul de pe coastă
  { de: 2480, lat: 0.45, pietris: 0.3, bolovani: 0.3, stanca: 0, mal: 0.4 },
  { de: 2740, lat: 0.5, pietris: 0.3, bolovani: 0.35, stanca: 0.35, mal: 0.4 }, // pe lespezi
  { de: 2775, lat: 0.4, pietris: 0.25, bolovani: 0.25, stanca: 0, mal: 0.35 },
  { de: 2950, lat: 0.4, pietris: 0.2, bolovani: 0.08, stanca: 0, mal: 0.3, verde: 0.2 }, // coasta cu flori
  { de: 3250, lat: 0.4, pietris: 0.25, bolovani: 0.2, stanca: 0, mal: 0.3 }, // printre tufe, la apă
  { de: 3374, lat: 1.2, pietris: 0.8, bolovani: 0.8, stanca: 0, mal: 0.1 }, // albia
  { de: 3397, lat: 0.4, pietris: 0.25, bolovani: 0.2, stanca: 0, mal: 0.3 },
  { de: 3530, lat: 1, pietris: 0.4, bolovani: 0.12, stanca: 0, mal: 0.15, verde: 0.5 }, // vechiul drum de canal, drept
  { de: 3620, lat: 0.6, pietris: 0.25, bolovani: 0.1, stanca: 0, mal: 0.15, verde: 0.55 },
  { de: 3850, lat: 0.5, pietris: 0.45, bolovani: 0.7, stanca: 0, mal: 0.35 }, // sub grohotiș
  { de: 4070, lat: 0.55, pietris: 0.45, bolovani: 0.8, stanca: 0.2, mal: 0.5 }, // urcușul pieptiș, printre pietre
  { de: 4265, lat: 0.45, pietris: 0.4, bolovani: 0.3, stanca: 0, mal: 0.4 }, // printre smirdari
  { de: 4600, lat: 0.45, pietris: 0.45, bolovani: 0.5, stanca: 0, mal: 0.35 },
  { de: 4935, lat: 0.9, pietris: 0.75, bolovani: 0.2, stanca: 0, mal: 0.35 }, // poteca bătută, după răscruce
  { de: 5330, lat: 0.65, pietris: 0.6, bolovani: 0.35, stanca: 0, mal: 0.35 },
  { de: 5500, lat: 0.6, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.6 }, // pajiștea cu lac
  { de: 5555, lat: 1.8, pietris: 0.25, bolovani: 0.08, stanca: 0, mal: 0.35, verde: 0.15 }, // drumul de pământ
  { de: 5730, lat: 2, pietris: 0.3, bolovani: 0.08, stanca: 0, mal: 0.15, verde: 0.7 },
  { de: 6000, lat: 2, pietris: 0.85, bolovani: 0.3, stanca: 0, mal: 0.15, verde: 0.15 }, // pe grohotiș
  { de: 6140, lat: 0.6, pietris: 0.35, bolovani: 0.25, stanca: 0, mal: 0.45 }, // iar potecă
  { de: 6400, lat: 0.5, pietris: 0.6, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 6480, lat: 0.45, pietris: 0.2, bolovani: 0.08, stanca: 0, mal: 0.4 },
  { de: 6578, lat: 3.2, pietris: 0.8, bolovani: 0.05, stanca: 0, mal: 0.05 }, // pe culme
  { de: 6640, lat: 1.1, pietris: 0.3, bolovani: 0.03, stanca: 0, mal: 0.1 },
  { de: 6765, lat: 2.4, pietris: 0.45, bolovani: 0.03, stanca: 0, mal: 0.1 }, // drumul gălbui
  { de: 6955, lat: 2.8, pietris: 0.85, bolovani: 0.08, stanca: 0, mal: 0.1 }, // drumul de pietriș
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Lacul Girotte" }, { s: 324, nume: "Serpentinele de lângă baraj" }, { s: 700, nume: "Răscrucea din pășune" }, { s: 805, nume: "Casa păstorului" }, { s: 900, nume: "Serpentinele largi" }, { s: 1485, nume: "Cotul de sub stâncă" }, { s: 1760, nume: "Spinarea de deasupra lacului" }, { s: 2246, nume: "Poteca de pe coastă" }, { s: 2740, nume: "Lespezile" }, { s: 2960, nume: "Botul de deasupra râpei" }, { s: 3250, nume: "Coborârea la apă" },
  { s: 3400, nume: "Ruisseau d'Entre-Roches" }, { s: 3530, nume: "Vechiul drum de canal" }, { s: 3850, nume: "Sub grohotiș" }, { s: 4070, nume: "Urcușul pieptiș" }, { s: 4270, nume: "Printre smirdari" }, { s: 4450, nume: "Umărul" }, { s: 4640, nume: "Grohotișul mare" }, { s: 4932, nume: "Răscrucea spre Bolchu" }, { s: 5440, nume: "Printre blocuri" }, { s: 5505, nume: "Pajiștea cu lac" }, { s: 5560, nume: "Drumul de pământ" }, { s: 6010, nume: "Drumul de pe grohotiș" },
  { s: 6145, nume: "Traversarea de sub culme" }, { s: 6580, nume: "Culmea" }, { s: 6764, nume: "Stația de telescaun" }, { s: 6964, nume: "Tête de Roselette" },
];

// Lacul și barajul sunt aceleași ca la secțiunea 20, în metrii scenei ei; `mx` și `mz` îi mută în scena de aici
const K20 = Math.cos((45.7578 * Math.PI) / 180), K21 = Math.cos((45.7668 * Math.PI) / 180);
const mx = (x: number) => +((x / (111320 * K20) + 6.6153 - 6.6651) * 111320 * K21).toFixed(1), mz = (z: number) => +(z - (45.7578 - 45.7668) * 111320).toFixed(1);
const APA = -149, CORONAMENT = -145.4;
const LACURI: Reteta["lacuri"] = ([[2538, -394, 306], [2776, 152, 259], [2678, -100, 285], [2538, -702, 152], [2314, -604, 110], [2930, 362, 110], [2678, 404, 67], [2244, -506, 77], [2790, 418, 67], [2384, -702, 77], [2384, -128, 62], [3014, 278, 49], [2692, -660, 52], [2958, -44, 49], [2496, 124, 43], [2846, -338, 42], [2860, 460, 34], [2692, -744, 25], [2328, -170, 33], [2202, -576, 30], [3042, 320, 28], [2622, 362, 32], [2454, 82, 24], [2398, -786, 22], [3028, 222, 28], [2608, -842, 21], [2230, -422, 25], [2888, -296, 23], [2678, -772, 21], [2650, 474, 15], [2748, -618, 18], [2692, -716, 32], [2384, -58, 14], [2986, -2, 23], [2734, 460, 17], [2300, -198, 18], [2426, 54, 12], [2300, -716, 15], [2902, 474, 14], [2426, -814, 12], [2846, -394, 14], [2202, -436, 15], [2524, 222, 14], [2510, 166, 16], [2958, -170, 12], [2398, -44, 18], [2286, -212, 14], [2230, -380, 12], [2426, 40, 15], [2804, -548, 11], [2930, -240, 10], [2202, -618, 10], [2636, 460, 11], [2888, -324, 11], [2776, -590, 9], [2762, -604, 12], [3042, 362, 9], [2930, 474, 9], [2790, -576, 8], [2356, -72, 9], [2370, -786, 7], [2272, -240, 9], [2958, -156, 12], [2230, -394, 15], [2944, 474, 8], [2412, -814, 8], [2216, -660, 7], [2972, -100, 6]] as [number, number, number][]).map(([x, z, r]) => [mx(x), mz(z), r, r, APA]);
/** contraforții barajului, dinspre Hauteluce spre celălalt mal, în metrii scenei (după poza aeriană) */
const CONTRAFORTI = ([[2234.1, -692.4], [2252.9, -704.8], [2269.5, -720.7], [2288.3, -736.1], [2307, -752.8], [2325.8, -769.4], [2344.5, -786.1], [2365.4, -800.7], [2384.1, -813.2], [2405, -826.5], [2427.9, -838.2], [2450.8, -848.6], [2473.7, -856.1], [2497.9, -861.1], [2521.6, -865.2], [2544.6, -870.2], [2568.7, -874.4], [2593.7, -876.9], [2622.9, -875.7]] as [number, number][]).map(([x, z]): [number, number] => [mx(x), mz(z)]);
type Creasta = NonNullable<Reteta["creste"]>[number];
const beton = (linie: Creasta["linie"], panta = 9): Creasta => ({ linie, fete: [0, 45, 90, 135, 180, 225, 270, 315].map((g) => [g, panta] as [number, number]), margine: 5, pas: 0.6, colti: 0, praguri: 0, aplecat: 0, iarba: 0, jnepeni: 0, bolovani: 0, beton: true });
const BARAJ: Creasta[] = [
  { ...beton([[mx(2176), mz(-638), CORONAMENT, 2], [mx(2234.1), mz(-692.4), CORONAMENT, 2]]), goale: [...([[2176, -638], [2190, -651], [2205, -665], [2220, -679]] as const).map(([x, z]) => [mx(x), mz(z), 9] as [number, number, number]), ...CONTRAFORTI.map(([x, z]) => [x, z, 17] as [number, number, number])] },
  ...CONTRAFORTI.slice(1).map(([x1, z1], i): Creasta => { // bolta dintre doi contraforți, bombată spre lac
    const [x0, z0] = CONTRAFORTI[i]!, dx = x1 - x0, dz = z1 - z0, l = Math.hypot(dx, dz), nx = -dz / l, nz = dx / l;
    return beton(Array.from({ length: 11 }, (_, k) => { const a = (k / 10) * Math.PI, u = 0.5 - 0.5 * Math.cos(a), v = 3 + 10 * Math.sin(a); return [+(x0 + dx * u + nx * v).toFixed(1), +(z0 + dz * u + nz * v).toFixed(1), CORONAMENT, 0.6]; }));
  }),
  ...CONTRAFORTI.map(([x, z], i): Creasta => { const a = CONTRAFORTI[Math.max(0, i - 1)]!, b = CONTRAFORTI[Math.min(CONTRAFORTI.length - 1, i + 1)]!, l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l; return beton([[x + nx * -1, z + nz * -1, CORONAMENT, 1.8], [x + nx * 5, z + nz * 5, CORONAMENT, 1.8]]); }),
];


const STANCI: Reteta["stanci"] = camp([
  [890, 1700, -5, -1.8, 60, 0.15, 0.6], [2480, 2740, -3, 2, 30, 0.2, 0.6], [2740, 2775, -6, -0.8, 26, 0.3, 1], [2790, 2850, -9, -3, 14, 0.3, 1.1], [3200, 3250, -4, 5, 12, 0.3, 0.8], [3372, 3400, -7, 7, 90, 0.2, 0.9], [3440, 3480, -9, 10, 20, 0.5, 1.6],
  [3526, 3580, 1.1, 5, 50, 0.4, 1.3, 0.5], [3850, 3985, -9, -0.9, 110, 0.3, 1.3], [3850, 3985, 0.9, 4, 26, 0.2, 0.7], [4070, 4265, -4, 3, 80, 0.3, 1], [4300, 4330, -5, 1, 12, 0.3, 0.9], [4622, 4668, -22, -1.2, 230, 0.5, 1.8], [4622, 4668, 0.9, 9, 60, 0.4, 1.3], [4670, 4930, -8, 6, 60, 0.3, 1.2],
  [5180, 5330, -9, 5, 40, 0.3, 1.3], [5400, 5498, -16, -1, 150, 0.4, 1.7], [5400, 5498, 1, 14, 130, 0.4, 1.6], [5500, 5550, -8, 8, 7, 0.4, 1.2], [5920, 6000, -8, 4, 20, 0.3, 0.9], [6030, 6135, -20, -1.8, 210, 0.4, 1.7], [6030, 6135, 1.8, 10, 110, 0.3, 1.1], [6200, 6235, -9, -1, 16, 0.4, 1.3], [6260, 6350, 0.9, 9, 100, 0.25, 0.9], [6290, 6350, -14, -3, 90, 0.3, 1], [6440, 6480, -9, -1, 40, 0.2, 0.7],
]);
/** Stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, felul, cât de aplecată sau, la „plan”, cât de deschisă la culoare] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
const AFLORIMENTE: Reteta["aflorimente"] = ([
  [975, -5, 9, 3, 1.8, "strate", 0.35], [1010, -5.5, 7, 3, 1.4, "strate", 0.35], [1488, -4.4, 16, 3.4, 3.4, "plan", 0.7], [1420, -6, 12, 3, 2, "strate", 0.35],
  [2742, -3.4, 7, 3, 1.3, "strate", 0.5], [2756, -5, 9, 4, 2, "strate", 0.5], [2768, -9, 8, 4, 2.4, "strate", 0.5], [2822, -7, 3, 2.4, 1.2, "bloc"], [3010, -9, 8, 3, 1.4, "strate", 0.4], [3110, -14, 12, 4, 2.6, "strate", 0.4],
  [3460, 6, 3, 2.4, 1.2, "bloc"], [3472, -6, 3.4, 2.4, 1.2, "bloc"], [3935, -9, 14, 4, 3, "strate", 0.45], [4085, -5, 4, 3, 1.4, "bloc"], [4108, -9, 10, 5, 3, "strate", 0.5], [4122, -2.6, 2.8, 2, 0.9, "bloc"], [4138, -8, 12, 5, 3.2, "strate", 0.5], [4158, 4.4, 4.4, 3, 1.8, "bloc"], [4166, -3.6, 2.8, 2, 1, "bloc"], [4215, 5.4, 6, 3, 2.2, "strate", 0.5], [4238, 3.4, 3, 2.2, 1.2, "bloc"],
  [4330, -9, 16, 5, 3.4, "strate", 0.45], [4660, -12, 4, 3, 1.6, "bloc"], [4840, -7, 5, 3, 1.5, "bloc"], [5290, -6, 5, 3, 1.4, "bloc"], [5440, -6, 3, 2.2, 1.2, "bloc"], [5476, -9, 4, 3, 1.7, "bloc"], [5512, -4, 2.6, 1.8, 0.9, "bloc"], [6118, -8, 7, 5, 2.8, "bloc"], [6100, -13, 5, 4, 2.2, "bloc"], [6216, -8, 4, 3, 1.6, "bloc"],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

/** smirdar, afin și arini: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([
  [900, 1480, -8, -2.4, 90, 0.4, 0.9, 0.6], [1500, 1700, 2.4, 8, 50, 0.4, 0.9, 0.6], [2420, 2705, -9, -0.7, 340, 0.55, 1.15, 0.52], [2420, 2705, 0.7, 7, 187, 0.55, 1.15, 0.47], [2706, 2736, -4.5, -1.5, 22, 0.9, 1.7, 1.4], [2706, 2736, 1.3, 4, 14, 0.7, 1.2, 1], [2780, 2950, -9, -0.7, 187, 0.55, 1.15, 0.47], [2780, 2950, 0.7, 8, 187, 0.55, 1.15, 0.47], [2950, 3180, 1.2, 9, 85, 0.55, 1.15, 0.47],
  [3245, 3275, -4, 5, 24, 0.7, 1.4, 1.1], [3300, 3372, -8, 8, 60, 0.6, 1.3, 0.9], [3400, 3470, -6, 7, 80, 0.7, 1.5, 1.1], [3575, 3680, -5, -1.4, 60, 0.9, 1.7, 1.4], [3590, 3700, 1.6, 6, 50, 0.6, 1.2, 0.9], [3700, 3850, -8, -1.2, 136, 0.55, 1.15, 0.76], [3700, 3850, 1.2, 7, 40, 0.5, 1.1, 0.9], [3985, 4070, -7, 5, 102, 0.55, 1.15, 0.76],
  [4070, 4265, -10, -0.9, 468, 0.55, 1.15, 0.66], [4070, 4265, 0.9, 8, 320, 0.55, 1.15, 0.66], [4265, 4615, -10, -0.7, 813, 0.55, 1.15, 0.62], [4265, 4615, 0.7, 9, 715, 0.55, 1.15, 0.62], [4670, 4935, -10, -0.7, 419, 0.55, 1.15, 0.57], [4670, 4935, 0.7, 9, 419, 0.55, 1.15, 0.57], [4935, 5400, -9, -0.9, 666, 0.55, 1.15, 0.57], [4935, 5400, 0.9, 8, 567, 0.55, 1.15, 0.52], [5400, 5500, -10, 10, 119, 0.55, 1.15, 0.47],
  [5560, 5900, -8, -1.8, 153, 0.55, 1.15, 0.47], [6145, 6290, -8, -1, 136, 0.55, 1.15, 0.47], [6290, 6350, -3.4, -0.9, 34, 0.6, 1.2, 0.9], [6350, 6440, -9, -0.9, 102, 0.55, 1.15, 0.47],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1), d = intre(d0, d1); return [s, pe(s, Math.sign(d) * Math.max(Math.abs(d), 0.3 + r)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));
type Fata = readonly [a: number, b: number, d0: number, d1: number, fel: Reteta["fete"][number][4], tare: number];
const FETE: Reteta["fete"] = ([
  [3373, 3398, -9, 9, "grohotis", 0.6], [3526, 3580, 1, 4, "grohotis", 0.3], [3860, 3980, -12, -0.6, "grohotis", 0.35], [4622, 4668, -30, 10, "grohotis", 0.6], [5408, 5496, -18, -1, "grohotis", 0.55], [5408, 5496, 1, 16, "grohotis", 0.5], [5556, 5600, 0.4, 5, "pamant", 0.7], [5570, 5640, -2.4, -0.8, "pamant", 0.5], [6028, 6138, -30, 14, "grohotis", 0.58], [6262, 6350, 0.6, 12, "grohotis", 0.45], [6290, 6352, -16, -2.5, "grohotis", 0.45], [6405, 6425, -3, 2, "grohotis", 0.45], [6440, 6482, -12, -0.4, "grohotis", 0.4], [6940, 6980, -2.6, 2.6, "pamant", 0.35],
] as Fata[]).flatMap(([a, b, d0, d1, fel, tare]) => parti(a, b).map(([x, y]): Reteta["fete"][number] => { const m = (x + y) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [x, y, Math.min(u, v), Math.max(u, v), fel, tare]; }));
const PLANTE: Reteta["plante"] = ([
  [680, 720, "stevie", 5, -6, -1.8], [790, 880, "stevie", 18, -14, -1.4], [812, 880, "stevie", 16, 1.4, 10], [900, 985, "stevie", 2, 1.8, 5], [1060, 1140, "stevie", 2.4, -5, -1.8], [2040, 2110, "stevie", 2.4, 1.8, 7], [3260, 3390, "brusture", 1.6, -5, 5], [3414, 3520, "brusture", 2, -5, 5], [3680, 3850, "zburatoare", 0.15, -5, 5], [3870, 3990, "feriga", 2.4, 0.8, 5], [3900, 3990, "feriga", 1.6, -5, -0.8], [4075, 4180, "feriga", 2.4, -5, -0.8], [6030, 6140, "brusture", 0.5, 1.8, 6],
] as const).flatMap(([a, b, fel, n, d0, d1]) => parti(a, b).map(([x, y]): Reteta["plante"][number] => { const m = (x + y) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [x, y, fel, n, Math.min(u, v), Math.max(u, v)]; }));

/** betonul de la baraj și pământul gol de pe culme, văzute din satelit, nu sunt stâncă */
const IARBA_LA: Reteta["iarbaNuPiatra"] = [[-1256, 107, 45], [-1233, 93, 45], [-1211, 95, 45], [-1171, 129, 45], [1533, -734, 55], [1506, -783, 55], [1470, -831, 55], [1435, -879, 55], [1410, -932, 55], [1402, -991, 55], [1388, -1049, 55], [1386, -1107, 55]];

const sectiunea: Reteta = {
  id: "tds-21", nume: "TDS 21: Lacul Girotte – Tête de Roselette", descriere: "Traseul cursei TDS, secțiunea 21",
  sensuri: [
    { nume: "Spre Tête de Roselette", verb: "Spre Tête de Roselette", bucata: "De la Lacul Girotte la Tête de Roselette", capat: "Ai ajuns la Tête de Roselette", rest: "Aici se termină secțiunea 21." },
    { nume: "Spre Lacul Girotte", verb: "Spre Lacul Girotte", bucata: "De la Tête de Roselette la Lacul Girotte", capat: "Ai ajuns la Lacul Girotte", rest: "Aici începe secțiunea 21." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 6996, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, coroane: 0.1, inierbat: 0.6, rauLat: 0.7, ziduriInLung: true,
  vreme: { toamna: 0, nori: 0, senin: 1 },
  lumina: { piatra: 0.95, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e, padure: 1.2 }, pamantTon: [0.62, 0.6, 0.57], pamantGalben: [[212, 197]], galbenTon: [0.95, 0.96, 0.95], iarbaNuPiatra: IARBA_LA,
  ancore: ANCORE, bucati: BUCATI, drumuri: [], locuri: LOCURI, sus: SUS, lacuri: LACURI, creste: BARAJ,
  imprejmuiri: [
    ...gard(196, 240, 3.2, 0.9, "beton"), // parapetul drumului de la piciorul barajului
    ...gard(318, 334, 3, 1.3, "beton"), ...gard(396, 411, 3, 1.1, "beton"), ...gard(482, 494, 3, 0.9, "beton"), ...gard(550, 558, 3, 0.9, "beton"), ...gard(590, 600, 3, 1, "zid"), // zidurile din cotituri
    ...gard(640, 696, -3, 1, "sarma"), ...gard(1392, 1462, -1.75, 0.8, "beton"),
  ],
  caseAltfel: [[0, { etaje: 1, pereti: "alb", acoperis: "ardezie" }], [1, { etaje: 1, pereti: "gri", acoperis: "tabla" }], [2, { etaje: 1, pereti: "gri", acoperis: "tabla" }], [3, { fel: -1 }]],
  casePuse: [[834, pe(834, 12), 5, 4, 1, "hambar", 0]],
  conducte: [{ puncte: [[3376, pe(3385, 7), 1.6], [3385, pe(3385, 7), 1.5], [3389, pe(3385, 7), 1.4]], raza: 0.35, picioare: [[3377, pe(3377, 7)], [3388, pe(3388, 7)]] }],
  piloni: [[598, pe(598, 29), 24, 40], [1760, pe(1760, 38.5), 24, 35], [2164, pe(2164, -37.4), 24, 60]], firePiloni: [[0, 1], [1, 2]],
  telescaune: [{ stalpi: [[1462, -927], [1531, -972], [1619, -1028], [1699, -1080], [1775, -1129]], h: 9 }],
  jaloane: [[700, pe(700, -4), 3], [4292, pe(4292, 2.4), 4], [6590, pe(6590, 5), 4], [6770, pe(6770, -4), 4]],
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, marcaje: [],
  stalpi: [[690, pe(690, -3), [["Lac de la Girotte", "", 3.14], ["Col du Joly", "", 0]]], [4934, pe(4934, 2), [["Col du Joly", "", 0]]]],
  tufe: TUFE, tufeVerzi: true, foioase: -190,
  pereti: [], arbori: [[236, pe(236, 9), 11], [2030, pe(2030, -14), 9]], codru: [], scari: [], cioturi: [], radacini: [], fiare: [], busteni: [],
  fete: FETE, plante: PLANTE,
  iarba: [[-40, 300, 0.6, 0.6, 0.2], [300, 640, 0.8, 0.8, 0.4], [640, 880, 0.7, 0.4, 0.2], [880, 1700, 0.7, 0.5, 0.2], [1700, 2250, 0.65, 0.5, 0.2], [2250, 2420, 0.55, 0.4, 0.1], [2420, 2950, 0.4, 0.3, 0.05], [2950, 3250, 0.75, 0.6, 0.35], [3250, 3530, 0.9, 0.3, 0.3], [3530, 3700, 0.7, 0.4, 0.2], [3700, 3860, 1.1, 0.4, 0.6], [3860, 4070, 0.9, 0.3, 0.3], [4070, 5400, 0.35, 0.15, 0.02], [5400, 5500, 0.4, 0.3, 0.05], [5500, 6000, 0.5, 0.5, 0.1], [6000, 6150, 0.5, 0.2, 0.05], [6150, 6590, 0.6, 0.5, 0.15], [6590, 7040, 0.5, 0.4, 0.05]],
};
export default sectiunea;
