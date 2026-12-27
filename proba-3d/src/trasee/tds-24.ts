// TDS, secțiunea 24: Chalets du Truc – Col de Tricot. Metrii sunt de la Chalets du Truc (s = 0). Secunda din film ↔ metrul vine din repere (cabane, poduri, răscruci, cotituri) și, pe urcușul la șa, din altitudinea scrisă pe imagine (cu 3–5 m peste relief).
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[29290, -88], [29306, -55], [29322, -24], [29338, 8], [29354, 40], [29370, 72], [29386, 104], [29402, 138], [29418, 172], [29434, 206], [29450, 238], [29466, 270], [29482, 302], [29498, 336], [29514, 366], [29530, 398], [29546, 432], [29562, 466], [29578, 502], [29594, 538], [29626, 600], [29658, 664], [29690, 732], [29722, 798], [29754, 866], [29786, 934], [29808, 980], [29834, 1030], [29866, 1098], [29898, 1166], [29930, 1230], [29946, 1262], [29978, 1336], [30017, 1428], [30042, 1488], [30066, 1544], [30096, 1600], [30128, 1658], [30170, 1722], [30186, 1750], [30202, 1800], [30266, 1882], [30314, 1943], [30362, 2004], [30410, 2069], [30458, 2123], [30506, 2166], [30554, 2204], [30592, 2232], [30636, 2267], [30680, 2298], [30724, 2341], [30768, 2367], [30812, 2405], [30856, 2437], [30900, 2470], [30944, 2500], [30988, 2532], [31032, 2568], [31076, 2596], [31120, 2631], [31164, 2670], [31208, 2709], [31252, 2745], [31296, 2777], [31340, 2819], [31384, 2857], [31428, 2898], [31472, 2938], [31560, 2976], [31604, 3028], [31648, 3078], [31692, 3133], [31736, 3159], [31780, 3191], [31824, 3225], [31868, 3256], [31912, 3285], [31956, 3313], [32000, 3363], [32044, 3399], [32088, 3440], [32132, 3483], [32176, 3518], [32220, 3554], [32264, 3602], [32308, 3654], [32352, 3705], [32374, 3718], [32396, 3732], [32430, 3775]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1); din relieful fin */
const SUS: Reteta["sus"] = [[-45, -4, -1], [-4, 244, 1], [244, 266, -1], [266, 346, 1], [346, 540, -1], [540, 552, 1], [552, 580, -1], [580, 982, 1], [982, 1078, -1], [1078, 1104, 1], [1104, 1148, -1], [1148, 1184, 1], [1184, 1262, -1], [1262, 1270, 1], [1270, 1290, -1], [1290, 1332, 1], [1332, 1768, -1], [1768, 1780, 1], [1780, 1864, -1], [1864, 1876, 1], [1876, 1908, -1], [1908, 1926, 1], [1926, 1954, -1], [1954, 1968, 1], [1968, 2026, -1], [2026, 2036, 1], [2036, 2062, -1], [2062, 2072, 1], [2072, 2178, -1], [2178, 2190, 1], [2190, 2222, -1], [2222, 2236, 1], [2236, 2344, -1], [2344, 2534, 1], [2534, 2548, -1], [2548, 2562, 1], [2562, 2654, -1], [2654, 2668, 1], [2668, 2680, -1], [2680, 2716, 1], [2716, 2762, -1], [2762, 2784, 1], [2784, 2844, -1], [2844, 2914, 1], [2914, 2958, -1], [2958, 3062, 1], [3062, 3132, -1], [3132, 3170, 1], [3170, 3204, -1], [3204, 3236, 1], [3236, 3256, -1], [3256, 3274, 1], [3274, 3294, -1], [3294, 3304, 1], [3304, 3316, -1], [3316, 3346, 1], [3346, 3374, -1], [3374, 3390, 1], [3390, 3420, -1], [3420, 3484, 1], [3484, 3514, -1], [3514, 3548, 1], [3548, 3594, -1], [3594, 3660, 1], [3660, 3678, -1], [3678, 3692, 1], [3692, 3732, -1], [3732, 3790, 1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)![2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);

/** sorți care ies mereu la fel */
let samanta = 24; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.55]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 1 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.45]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -45, lat: 3.2, pietris: 0.85, bolovani: 0.12, stanca: 0, mal: 0.15 }, // drumul de pietriș de la Truc
  { de: 24, lat: 2.6, pietris: 0.6, bolovani: 0.1, stanca: 0, mal: 0.1 },
  { de: 64, lat: 2.4, pietris: 0.75, bolovani: 0.35, stanca: 0, mal: 0.4 }, // urcă, pietros
  { de: 232, lat: 2.4, pietris: 0.6, bolovani: 0.2, stanca: 0, mal: 0.2 },
  { de: 322, lat: 1.5, pietris: 0.3, bolovani: 0.15, stanca: 0, mal: 0.1, verde: 0.35 }, // cele două făgașe prin pășune
  { de: 392, lat: 1.1, pietris: 0.25, bolovani: 0.05, stanca: 0, mal: 0.15 },
  { de: 424, lat: 1.6, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.25, verde: 0.2 },
  { de: 456, lat: 1.3, pietris: 0.45, bolovani: 0.75, stanca: 0.1, mal: 0.35 }, // praguri de piatră, în tufișuri
  { de: 526, lat: 1.3, pietris: 0.35, bolovani: 0.35, stanca: 0, mal: 0.4 }, // intră în pădure
  { de: 700, lat: 1.3, pietris: 0.7, bolovani: 0.12, stanca: 0, mal: 0.3 }, // potecă netedă, cu pietriș mărunt
  { de: 960, lat: 1.3, pietris: 0.65, bolovani: 0.35, stanca: 0, mal: 0.4 }, // cotitura mare
  { de: 1030, lat: 1.1, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  { de: 1128, lat: 1.1, pietris: 0.65, bolovani: 0.4, stanca: 0, mal: 0.35 }, // serpentinele din pajiște
  { de: 1196, lat: 0.8, pietris: 0.6, bolovani: 0.2, stanca: 0, mal: 0.3 },
  { de: 1242, lat: 3.6, pietris: 0.8, bolovani: 0.08, stanca: 0, mal: 0 }, // drumul din Miage și podul cu parapete
  { de: 1336, lat: 3.2, pietris: 0.8, bolovani: 0.06, stanca: 0, mal: 0.05 },
  { de: 1600, lat: 2.4, pietris: 0.75, bolovani: 0.25, stanca: 0, mal: 0.1 }, // printre case
  { de: 1660, lat: 2.3, pietris: 0.65, bolovani: 0.2, stanca: 0, mal: 0.1 },
  { de: 1752, lat: 2.5, pietris: 0.85, bolovani: 0.35, stanca: 0, mal: 0.15 }, // la dreapta, drept în sus prin pajiște
  { de: 1930, lat: 1.8, pietris: 0.4, bolovani: 0.45, stanca: 0, mal: 0.15, verde: 0.2 }, // mai multe făgașe alături
  { de: 2130, lat: 1.7, pietris: 0.65, bolovani: 0.7, stanca: 0, mal: 0.2 }, // pietrele încep
  { de: 2255, lat: 1.8, pietris: 0.7, bolovani: 0.85, stanca: 0.1, mal: 0.25 },
  { de: 2330, lat: 1.3, pietris: 0.6, bolovani: 0.55, stanca: 0, mal: 0.3 },
  { de: 2416, lat: 1.5, pietris: 0.65, bolovani: 0.75, stanca: 0, mal: 0.3 }, // pe marginea văioagei
  { de: 2545, lat: 1.9, pietris: 0.7, bolovani: 0.85, stanca: 0.1, mal: 0.2 },
  { de: 2690, lat: 1.2, pietris: 0.55, bolovani: 0.6, stanca: 0, mal: 0.35 },
  { de: 2812, lat: 1.3, pietris: 0.75, bolovani: 0.35, stanca: 0, mal: 0.35 }, // prima traversare lungă
  { de: 2866, lat: 1.4, pietris: 0.6, bolovani: 0.75, stanca: 0, mal: 0.4 },
  { de: 2930, lat: 1.3, pietris: 0.4, bolovani: 0.4, stanca: 0, mal: 0.6 }, // pământ galben, săpat
  { de: 3040, lat: 1.2, pietris: 0.65, bolovani: 0.4, stanca: 0, mal: 0.4 },
  { de: 3110, lat: 1.1, pietris: 0.35, bolovani: 0.3, stanca: 0, mal: 0.45 },
  { de: 3215, lat: 1.4, pietris: 0.45, bolovani: 0.65, stanca: 0.1, mal: 0.6 },
  { de: 3280, lat: 1.2, pietris: 0.4, bolovani: 0.4, stanca: 0, mal: 0.5 },
  { de: 3340, lat: 1.5, pietris: 0.7, bolovani: 0.75, stanca: 0.15, mal: 0.45 }, // pe lângă grohotiș
  { de: 3500, lat: 1.3, pietris: 0.7, bolovani: 0.3, stanca: 0, mal: 0.5 },
  { de: 3590, lat: 1.3, pietris: 0.75, bolovani: 0.35, stanca: 0, mal: 0.4 }, // ultima traversare
  { de: 3712, lat: 0.9, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0.2 }, // șaua de iarbă
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Chalets du Truc" }, { s: 70, nume: "Drumul pietros prin pășune" }, { s: 206, nume: "Cotul de la capătul pășunii" }, { s: 334, nume: "Răscrucea spre Mont Truc" }, { s: 460, nume: "Pragurile dintre tufe" }, { s: 536, nume: "Intrarea în pădure" }, { s: 700, nume: "Coborârea prin pădure" }, { s: 975, nume: "Cotitura mare" }, { s: 1130, nume: "Serpentinele din pajiște" },
  { s: 1252, nume: "Podul cu parapete" }, { s: 1330, nume: "Drumul din Miage" }, { s: 1430, nume: "Podul cu balustrade" }, { s: 1545, nume: "Chalets de Miage" }, { s: 1656, nume: "Troița de piatră" }, { s: 1752, nume: "Răscrucea spre Col de Tricot" }, { s: 1920, nume: "Începe urcușul" }, { s: 2140, nume: "Printre pietre" }, { s: 2420, nume: "Lespedea mare" }, { s: 2440, nume: "Pe marginea văioagei" },
  { s: 2670, nume: "Primele serpentine" }, { s: 2846, nume: "Traversarea pantei de iarbă" }, { s: 2958, nume: "Brâul lung" }, { s: 3132, nume: "Serpentinele de sus" }, { s: 3316, nume: "Pe lângă grohotiș" }, { s: 3455, nume: "Marginea grohotișului" }, { s: 3594, nume: "Ultima traversare" }, { s: 3718, nume: "Col de Tricot" },
];

/** Stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, felul, înclinarea] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // în pășunea de la Truc (29434–29450) și la capătul satului (30122–30170)
  [246, 5, 2, 1.6, 1.1, "bloc"], [196, 6, 1.6, 1.2, 0.6, "bloc"], [1652, -5.4, 2.6, 1.8, 1, "bloc"], [1662, -8, 2, 1.5, 0.8, "bloc"], [1655, 7, 3, 2, 0.8, "bloc"], [1706, -9, 2.6, 2, 1.2, "bloc"], [1726, -9, 3.2, 2.2, 1.6, "bloc"], [1734, -13, 4.4, 2.6, 1.8, "bloc"],
  // pe urcușul prin pajiște (30506–30856)
  [2172, -2.4, 1, 0.8, 0.6, "bloc"], [2198, -4.4, 3.4, 1.4, 0.6, "bloc"], [2316, 1.9, 1.8, 1.4, 0.7, "bloc"], [2319, -2.2, 2.4, 1.5, 0.8, "bloc"], [2421, 2.4, 3.2, 2.2, 0.95, "bloc"], [2424, 2.2, 1.8, 1.4, 0.4, "bloc"],
  // serpentinele de jos (31076–31318)
  [2598, 2, 1.4, 1.1, 0.6, "bloc"], [2672, 2.4, 1.3, 1, 0.5, "bloc"], [2690, -1.8, 1.2, 0.9, 0.5, "bloc"], [2778, -3.4, 2.2, 1.7, 1.1, "bloc"], [2799, 2, 1.8, 1.3, 0.9, "bloc"], [3029, 2.2, 1.9, 1.4, 1, "bloc"],
  // pe lângă grohotiș (32066–32154)
  [3421, 2, 1.1, 0.9, 0.9, "bloc"], [3471, -1.8, 2, 1.5, 0.9, "bloc"], [3500, 2.2, 3, 1.8, 1, "bloc"],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [64, 230, -5, 5, 26, 0.15, 0.5], [456, 526, -2.4, 2.4, 26, 0.2, 0.7], [1100, 1230, -6, 6, 26, 0.2, 0.6], [1640, 1900, -9, 9, 26, 0.2, 0.7], [1930, 2130, -4, 4, 40, 0.15, 0.6], [2130, 2330, -5, 5, 80, 0.2, 0.8],
  [2160, 2245, -34, -58, 90, 0.5, 1.6, 0.6], // grohotișul vechi din coasta din dreapta (30506–30592)
  [2330, 2550, -3.4, 4, 50, 0.15, 0.7], [2550, 2700, -7, 6, 70, 0.2, 0.8], [2700, 2960, -3.6, 3.6, 44, 0.15, 0.65], [2990, 3240, -3, 3, 26, 0.15, 0.5], [3240, 3510, -4, 4, 60, 0.15, 0.7], [3510, 3712, -5, 5, 50, 0.15, 0.6],
]);

/** arin verde, măceș și sălcii, iar în pășunea de la Truc smirdar și afin: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([
  [66, 235, 2.4, 9, 60, 0.4, 0.9, 0.7], [66, 235, -3, -9, 24, 0.4, 0.8, 0.6], [440, 540, -2, -8, 26, 0.6, 1.3, 1.1], [440, 540, 2, 9, 26, 0.6, 1.2, 1.1], [540, 700, -2, -6, 40, 0.6, 1.2, 1], [540, 700, 2, 7, 24, 0.5, 1.1, 0.9],
  [1748, 1764, -3, -7, 6, 1.1, 1.7, 1.2], [1800, 1900, -4, -9, 6, 0.8, 1.3, 1], [2080, 2330, 3, 12, 14, 0.6, 1.3, 1], [2080, 2330, -3, -12, 18, 0.6, 1.4, 1], [2330, 2560, 3, 12, 14, 0.5, 1, 0.8], [2560, 2900, -4, 12, 16, 0.4, 0.9, 0.8],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1); return [s, pe(s, intre(d0, d1)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; })).filter(([, d, r]) => Math.abs(d) > 1.4 + r);

const FETE: Reteta["fete"] = ([
  [1930, 2130, -3.4, 3, "pamant", 0.4], [2130, 2330, -3, 3, "grohotis", 0.4], [2416, 2440, -2, 3, "grohotis", 0.4], [2545, 2690, -2.6, 2.4, "grohotis", 0.45], [2866, 2930, -2, 2, "grohotis", 0.4], [2930, 2962, -1.4, 1.4, "pamant", 0.5], [3340, 3500, -2.2, 2.2, "grohotis", 0.5], [3650, 3712, -2, 2, "grohotis", 0.3],
] as const).map(([a, b, d0, d1, fel, tare]) => { const m = (a + b) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });
const lat2 = (s: number, a: number, b: number): [number, number] => { const [u, v] = [pe(s, a), pe(s, b)]; return [Math.min(u, v), Math.max(u, v)]; };

/** Potecă bună și lată, dar pe pantă de iarbă de 27–33°, unde o cădere nu se oprește ușor: marginea grohotișului de la metrul 3455 și ultimele două traversări de sub șa. Mai jos panta e la fel de aspră de urcat, însă fără hău dedesubt. */
const PERICULOASE: Reteta["periculoase"] = [[3455, 3484], [3594, 3660], [3692, 3716]];

const sectiunea: Reteta = {
  id: "tds-24", nume: "TDS 24: Chalets du Truc – Col de Tricot", descriere: "Traseul cursei TDS, secțiunea 24",
  sensuri: [
    { nume: "Spre Col de Tricot", verb: "Spre Col de Tricot", bucata: "De la Chalets du Truc la Col de Tricot", capat: "Ai ajuns la Col de Tricot", rest: "Aici se termină secțiunea 24." },
    { nume: "Spre Chalets du Truc", verb: "Spre Chalets du Truc", bucata: "De la Col de Tricot la Chalets du Truc", capat: "Ai ajuns la Chalets du Truc", rest: "Aici începe secțiunea 24." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 3724, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, foioase: 170, sist: true, lespezi: 0.5, inierbat: 1.1, rauRupt: [2.2, 3, 1.8], prundis: -300,
  vreme: { toamna: 0, nori: 0, senin: 1 },
  lumina: { piatra: 1.05, straturi: 0.6, pietris: 1.05, privireHau: 0.6, ceata: 0.00005, deJos: 0x6c844a }, pamantTon: [0.86, 0.78, 0.68], pamantGalben: [[225, 213], [125, -20], [-157, -165], [-176, -205], [-252, -298]], galbenTon: [0.74, 0.79, 0.86],
  ancore: ANCORE, bucati: BUCATI, drumuri: [], locuri: LOCURI, sus: SUS,
  punti: [[1249, 1262, 4.2, 0, "piatra"], [1423, 1437, 3.6, 0, "lemn"], [1537, 1549, 4, 0, "piatra"]],
  curti: [[-12, 22, ...lat2(8, 0, 7), "pietris"], [1268, 1316, ...lat2(1300, -8, -1.4), "pietris"], [1556, 1584, ...lat2(1570, 0, 6), "pietris"]],
  imprejmuiri: [
    [-45, -14, pe(-30, -4), 1, "sarma"], [70, 200, pe(100, -3.4), 1, "sarma"], [216, 242, pe(230, -3), 1, "sarma"], [270, 326, pe(300, -3), 1, "sarma"], [348, 440, pe(400, -4), 1, "sarma"],
    [1340, 1420, pe(1380, 4.6), 1, "sarma"], [1440, 1530, pe(1480, -4.4), 1, "sarma"], [1552, 1584, pe(1570, 3.2), 0.9, "lemn"], [1588, 1602, pe(1595, -3.4), 0.9, "lemn"], [1629, 1638, pe(1634, 2.8), 1.2, "zid"], [1770, 1900, pe(1830, 5), 1, "sarma"],
  ], ziduriInLung: true,
  oratorii: [[1658, pe(1658, -4.4)]],
  caseAltfel: [
    [2, { etaje: 1, pereti: "lemn", acoperis: "tabla" }], [3, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [4, { etaje: 1, pereti: "piatra", acoperis: "maro" }], [5, { etaje: 1, pereti: "hambar", acoperis: "maro" }], [6, { etaje: 1, pereti: "hambar", acoperis: "ardezie" }],
    [9, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [10, { etaje: 1, pereti: "hambar", acoperis: "ardezie" }], [11, { etaje: 1, pereti: "hambar", acoperis: "ardezie" }], [14, { etaje: 1, pereti: "hambar", acoperis: "maro" }], [15, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [16, { etaje: 1, pereti: "piatra", acoperis: "maro" }],
    [17, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [18, { etaje: 1, pereti: "piatra", acoperis: "maro" }], [21, { etaje: 1, pereti: "hambar", acoperis: "maro" }], [13, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }],
  ],
  lanturi: [], periculoase: PERICULOASE, hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, tufeVerzi: true, marcaje: [],
  stalpi: [[336, pe(336, -2), [["Chalets de Miage", "", 0], ["Chalets du Truc", "", 3.14]]], [1390, pe(1390, -3), [["Chalets de Miage", "", 0]]], [1750, pe(1750, 2.4), [["Col de Tricot", "", -1.2], ["Chalets de Miage", "", 3.14]]], [3722, pe(3722, -2.4), [["Bellevue", "", 0], ["Chalets de Miage", "", 3.14]]]],
  pereti: [], arbori: [], codru: [], scari: [], cioturi: [], radacini: [[536, 556, 6], [664, 690, 8]], busteni: [[140, 0, 62, 3, 0.09]], fiare: [],
  plante: [[540, 700, "brusture", 1.2, 1.6, 5], [540, 700, "feriga", 1, 1.4, 6], [1600, 1650, "brusture", 1.6, -7, -2], [2230, 2420, "brusture", 0.8, 1.6, 7]],
  fete: FETE,
  iarba: [[-45, 60, 0.45, 0.2, 0.1], [60, 440, 0.45, 0.35, 0.1], [440, 700, 0.9, 0.4, 0.3], [700, 1000, 0.8, 0.4, 0.2], [1000, 1250, 0.45, 0.35, 0.1], [1250, 1540, 0.8, 0.45, 0.8], [1540, 1610, 0.4, 0.2, 0.1], [1610, 1760, 0.7, 0.5, 0.5], [1760, 2130, 0.55, 0.65, 0.25], [2130, 2560, 0.65, 0.6, 0.2], [2560, 3000, 0.6, 0.9, 0.12], [3000, 3340, 0.6, 0.9, 0.08], [3340, 3700, 0.5, 0.5, 0], [3700, 3800, 0.4, 0.45, 0]],
};
export default sectiunea;
