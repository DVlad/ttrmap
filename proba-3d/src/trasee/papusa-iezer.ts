// Ce s-a văzut în video, pe metri de la Vf. Păpușa (s = 0) la Vf. Iezerul Mare, pe banda roșie. Secunda din video ↔ metrul din potecă e potrivită pe
// relief și pe poza din satelit: șeile, vârfurile, petele de grohotiș, stâlpii. Bucățile „hyperlapse” trec mai repede.
// Creasta n-are o parte a muntelui, așa că aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din video, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[33, 0], [70, 45], [100, 90], [160, 205], [190, 270], [222, 365], [245, 470], [275, 600], [305, 680], [330, 728], [365, 800], [420, 890], [480, 1000], [515, 1050], [550, 1150], [590, 1340], [620, 1520], [656, 1790], [728, 2190], [820, 2540], [860, 2690], [956, 3600], [1040, 3950], [1088, 4250], [1160, 4640], [1200, 4890], [1250, 5190], [1300, 5390], [1364, 5600], [1475, 5880], [1505, 5975], [1592, 6330], [1688, 7090], [1736, 7420], [1830, 8160], [1856, 8400], [1865, 8490], [1940, 8760], [1985, 8930], [2100, 9420], [2132, 9520], [2180, 9700], [2204, 9880], [2240, 9960], [2330, 10240], [2380, 10400], [2432, 10516], [2540, 10680], [2606, 10850], [2650, 10990], [2718, 11290], [2766, 11420], [2790, 11500], [2822, 11570]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-20, 445, -1], [445, 1180, 1], [1180, 1560, -1], [1560, 4150, 1], [4150, 4860, -1], [4860, 6900, 1], [6900, 7820, -1], [7820, 8540, 1], [8540, 8790, -1], [8790, 9050, 1], [9050, 9560, -1], [9560, 10290, 1], [10290, 10900, 1], [10900, 11620, 1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)![2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);
/** sorți care ies mereu la fel */
let samanta = 7; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** o stâncă la stânga (+) sau la dreapta (−) mersului */
const st = (s: number, d: number, lat: number, inalt: number, lung: number, ingropat = 0.4): Stanca => [s, pe(s, d), lat, inalt, lung, ingropat];
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.6]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.6, d = intre(d0, d1); return st(+s.toFixed(1), Math.sign(d) * Math.max(Math.abs(d), 1 + w * 0.65), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.8)).toFixed(2), 0.42); }));

const BUCATI: Reteta["bucati"] = [
  // de pe vârf drept în jos prin pajiștea cu pietre, fără potecă (1:00–2:40)
  { de: -20, lat: 1.4, pietris: 0.3, bolovani: 0.35, stanca: 0, mal: 0, verde: 0.95 },
  { de: 40, lat: 0.9, pietris: 0.15, bolovani: 0.3, stanca: 0, mal: 0, verde: 1 },
  // poteca de praf deschis de pe versant (2:50–3:50)
  { de: 200, lat: 0.6, pietris: 0.55, bolovani: 0.3, stanca: 0, mal: 0.35, verde: 0.1 },
  { de: 320, lat: 1.2, pietris: 0.95, bolovani: 0.9, stanca: 0, mal: 0.5, verde: 0 },
  // peste lespezi, la cotul de sub vârf (4:00–4:20)
  { de: 440, lat: 0.8, pietris: 1, bolovani: 1, stanca: 0, mal: 0.1, verde: 0 },
  // coborârea prin iarbă, pe lângă grohotiș, până în șa (4:20–5:20)
  { de: 512, lat: 0.6, pietris: 0.15, bolovani: 0.35, stanca: 0, mal: 0, verde: 0.85 },
  // creasta cu lespezi de după șa (5:50–8:00)
  { de: 745, lat: 0.7, pietris: 0.25, bolovani: 0.7, stanca: 0, mal: 0.1, verde: 0.75 },
  { de: 1010, lat: 0.6, pietris: 0.1, bolovani: 0.35, stanca: 0, mal: 0.1, verde: 0.9 },
  // firul de pământ de pe versant (9:20–9:55)
  { de: 1200, lat: 0.45, pietris: 0.45, bolovani: 0.4, stanca: 0, mal: 0.5, verde: 0.3 },
  { de: 1480, lat: 0.8, pietris: 0.05, bolovani: 0.15, stanca: 0, mal: 0, verde: 0.92 },
  { de: 2040, lat: 0.6, pietris: 0.4, bolovani: 0.5, stanca: 0, mal: 0.1, verde: 0.6 },
  { de: 2110, lat: 0.6, pietris: 0.1, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.88 },
  { de: 3580, lat: 0.6, pietris: 0.35, bolovani: 0.2, stanca: 0, mal: 0.1, verde: 0.6 },
  { de: 3620, lat: 0.7, pietris: 0.05, bolovani: 0.1, stanca: 0, mal: 0, verde: 0.9 },
  // pe creastă, spre Bătrâna, nu mai e potecă (18:10–22:40)
  { de: 4470, lat: 0.8, pietris: 0.05, bolovani: 0.25, stanca: 0, mal: 0, verde: 1 },
  { de: 5240, lat: 0.7, pietris: 0.15, bolovani: 0.5, stanca: 0, mal: 0, verde: 0.95 },
  { de: 5640, lat: 0.8, pietris: 0.05, bolovani: 0.3, stanca: 0, mal: 0, verde: 0.95 },
  // urma palidă prin iarbă, de la Bătrâna încolo (25:00–30:40)
  { de: 6000, lat: 0.8, pietris: 0.05, bolovani: 0.12, stanca: 0, mal: 0, verde: 0.88 },
  { de: 7070, lat: 0.6, pietris: 0.6, bolovani: 0.7, stanca: 0, mal: 0.1, verde: 0.4 },
  { de: 7130, lat: 0.7, pietris: 0.1, bolovani: 0.1, stanca: 0, mal: 0, verde: 0.85 },
  { de: 8370, lat: 0.6, pietris: 0.9, bolovani: 0.8, stanca: 0, mal: 0, verde: 0.1 },
  // pe sub vârful fără nume, prin iarbă și ienupăr (31:10–32:30)
  { de: 8450, lat: 0.5, pietris: 0.3, bolovani: 0.3, stanca: 0, mal: 0.3, verde: 0.65 },
  { de: 8800, lat: 0.6, pietris: 0.3, bolovani: 0.5, stanca: 0, mal: 0.3, verde: 0.65 },
  { de: 9080, lat: 0.7, pietris: 0.05, bolovani: 0.12, stanca: 0, mal: 0, verde: 0.95 },
  { de: 9660, lat: 0.6, pietris: 0.2, bolovani: 0.5, stanca: 0, mal: 0.1, verde: 0.85 },
  // urcușul pe Vf. Roșu, pe pietriș și printre lespezi (37:00–40:20)
  { de: 9940, lat: 0.6, pietris: 0.35, bolovani: 0.8, stanca: 0, mal: 0.3, verde: 0.35 },
  { de: 10150, lat: 0.9, pietris: 0.95, bolovani: 1, stanca: 0, mal: 0.3, verde: 0.05 },
  { de: 10330, lat: 0.6, pietris: 0.7, bolovani: 0.9, stanca: 0, mal: 0.4, verde: 0.3 },
  { de: 10480, lat: 0.9, pietris: 0.15, bolovani: 0.45, stanca: 0, mal: 0, verde: 0.95 },
  { de: 10820, lat: 0.6, pietris: 0.35, bolovani: 0.7, stanca: 0, mal: 0.1, verde: 0.7 },
  // poteca îngustă de pe versantul abrupt (44:00–46:00)
  { de: 10930, lat: 0.5, pietris: 0.1, bolovani: 0.3, stanca: 0, mal: 0.1, verde: 0.8 },
  { de: 10972, lat: 0.42, pietris: 0.25, bolovani: 0.45, stanca: 0, mal: 0.45, verde: 0.15 },
  // pe cocoașă, prin iarbă, apoi iar pe firul potecii, pe sub muchie (44:38–45:15)
  { de: 11105, lat: 0.5, pietris: 0.15, bolovani: 0.6, stanca: 0, mal: 0.1, verde: 0.8 },
  { de: 11222, lat: 0.45, pietris: 0.3, bolovani: 0.7, stanca: 0, mal: 0.4, verde: 0.4 },
  { de: 11285, lat: 0.5, pietris: 0.15, bolovani: 0.6, stanca: 0, mal: 0.1, verde: 0.85 },
  { de: 11345, lat: 0.55, pietris: 0.2, bolovani: 0.9, stanca: 0, mal: 0.1, verde: 0.85 },
  { de: 11520, lat: 1, pietris: 0.35, bolovani: 0.4, stanca: 0, mal: 0, verde: 0.85 },
];

const STANCI: Reteta["stanci"] = [
  // vârful, apoi șirul de lespezi din stânga (0:30–1:25)
  st(8, 4.5, 1.6, 0.7, 2.4), st(11, 6, 1.4, 0.6, 2), st(15, 3.4, 1, 0.45, 1.5), ...camp([[38, 82, 9, 13, 14, 0.9, 2.4, 0.4]]), st(54, -2.6, 1.3, 0.5, 2.2),
  // malul cu lespezi din dreapta potecii (3:35–3:55)
  ...camp([[225, 330, -1, -9, 16, 0.4, 1.3, 0.5], [330, 440, -1.4, -10, 26, 0.6, 2.2, 0.55], [400, 450, 2, 8, 7, 0.5, 1.4, 0.5]]),
  // grohotișul mare de la cot (4:00–4:50)
  ...camp([[446, 512, 2.4, 13, 13, 1, 3.6, 0.6], [446, 512, -2, -9, 13, 0.8, 2.4, 0.5], [512, 700, 5, 15, 34, 1, 3.4, 0.6], [512, 720, -1.6, -11, 16, 0.4, 1.6, 0.5]]), st(566, -3.6, 1.8, 0.8, 2.4), st(570, -5.4, 2.2, 0.9, 2.8), st(574, -3.2, 1.2, 0.6, 1.6),
  // Spintecătura Păpușii: colțul stâncos de deasupra șeii și creasta (5:20–8:00)
  ...camp([[738, 800, -4, -14, 22, 1.4, 4.4, 0.65], [745, 800, 3, 10, 9, 0.6, 1.8, 0.5], [800, 880, -2.5, -9, 18, 0.8, 2.8, 0.6], [810, 880, 2, 8, 10, 0.6, 2, 0.5], [900, 985, -2.6, -8, 26, 1, 3.4, 0.6], [905, 985, 2, 7, 10, 0.6, 2, 0.5]]),
  st(889, 3.2, 3.2, 1.7, 3.4, 0.25), st(893, 5.4, 2.2, 1.3, 2.6), st(861, -3.4, 2.8, 1.8, 3.4, 0.35),
  ...camp([[988, 1012, -4.5, -10, 14, 2, 4.4, 0.7], [1012, 1060, -3, -10, 14, 0.9, 3, 0.55], [1060, 1140, -3, -9, 9, 0.5, 1.6, 0.5]]),
  st(1147, -3.2, 1.6, 0.6, 2.2), st(1153, 2.4, 1.2, 0.5, 1.8), st(1158, -2.6, 1.8, 0.6, 2.6), st(1289, -4.2, 0.8, 1.7, 1, 0.25), st(1292, -2.8, 0.9, 0.5, 1.2),
  // dunga de lespezi albe (10:00–10:10)
  ...camp([[1396, 1446, 2.6, 7, 18, 0.9, 2.8, 0.45], [1462, 1480, 9, 14, 6, 1, 2.6, 0.6], [1500, 1700, -5, 9, 10, 0.4, 1.2, 0.5], [1724, 1740, 20, 28, 6, 1.4, 3, 0.6]]),
  // grămada de grohotiș cu momâie (10:56), pietrele albe (11:44), lespezile din iarbă (12:08–12:44)
  ...camp([[1800, 1822, -11, -20, 22, 0.9, 2.4, 0.45], [1846, 1862, -3, -8, 6, 0.9, 2.2, 0.4], [1950, 2040, -2, -9, 9, 0.4, 1.4, 0.5], [2062, 2082, -1.4, -5, 9, 0.35, 0.9, 0.7], [2184, 2194, -2.8, -5, 3, 1.4, 2.4, 0.4], [2244, 2262, -4, -9, 8, 1, 2.6, 0.45], [2330, 2350, 16, 26, 8, 1, 3, 0.5]]),
  ...camp([[2540, 2600, -3, -8, 5, 0.4, 1, 0.5], [2610, 2650, -6, -14, 10, 0.5, 1.6, 0.45], [2670, 2720, 3, 9, 7, 0.4, 1.3, 0.45], [2870, 2890, 5, 10, 7, 0.6, 1.8, 0.35], [3000, 3560, -8, 8, 10, 0.4, 1.1, 0.5], [3660, 4150, -9, 9, 9, 0.35, 1.1, 0.5]]),
  // creasta albă din dreapta (18:08), stâncile de deasupra căldării (18:35–20:36)
  ...camp([[4230, 4340, -16, -34, 26, 1.2, 4.2, 0.55], [4360, 4460, -3, -12, 9, 0.5, 1.6, 0.5], [4870, 4930, -3, -16, 16, 0.6, 2, 0.45], [4940, 5000, -7, -16, 10, 0.6, 1.8, 0.5], [5000, 5080, -7, -13, 22, 1.6, 4.6, 0.6]]),
  // creasta dintre pisc și Bătrâna (21:08–22:15)
  ...camp([[5205, 5290, -2.6, -11, 16, 0.7, 2.4, 0.4], [5260, 5380, -2.6, -9, 20, 0.7, 2.6, 0.5], [5290, 5400, 2, 8, 9, 0.5, 1.6, 0.45], [5480, 5560, 2, 9, 6, 0.6, 1.9, 0.4], [5570, 5640, -7, 7, 10, 0.4, 1.1, 0.4]]), st(5340, -5, 3.4, 1.2, 4.4), st(5352, -8, 4, 2.2, 5),
  // culmea de după Bătrâna: petice de lespezi (23:20–28:10)
  ...camp([[5660, 5900, -9, 9, 16, 0.4, 1.4, 0.4], [5950, 6000, -8, 7, 26, 0.6, 2.2, 0.35], [6000, 6600, -8, 8, 12, 0.35, 1.2, 0.45], [6555, 6575, -5, 7, 8, 0.4, 1.4, 0.4], [6800, 7060, -8, 8, 6, 0.3, 1, 0.5], [7072, 7125, -1.6, -8, 16, 0.4, 1.5, 0.45], [7200, 8100, -9, 9, 14, 0.35, 1.1, 0.4]]),
  st(8148, -3.4, 2.6, 0.5, 3.4), st(8151, 3.6, 2.4, 0.5, 3), st(8166, 2.4, 1.6, 0.45, 2.2), st(8174, -3, 1.5, 0.4, 2),
  // panta de grohotiș cu momâie (30:56) și versantul cu ienupăr (31:10–32:50)
  ...camp([[8385, 8445, -9, 9, 26, 0.4, 1.5, 0.4], [8484, 8530, -1.6, -8, 12, 0.4, 1.4, 0.5], [8540, 8790, -1.6, -9, 14, 0.4, 1.3, 0.5], [8600, 8800, 2, 8, 6, 0.3, 1, 0.5], [8800, 8880, -8, 8, 10, 0.4, 1.4, 0.45]]),
  // urcușul spre culmea dinaintea Roșului (33:05–34:10)
  ...camp([[8890, 9040, -1.8, -10, 24, 0.5, 2.4, 0.5], [8890, 9040, 1.8, 8, 12, 0.4, 1.6, 0.5], [9050, 9075, -3, -9, 5, 0.8, 2, 0.5], [9340, 9360, 2, 7, 4, 0.5, 1.4, 0.4]]),
  // colțul stâncos de pe zare (35:00), petele de grohotiș (35:32–36:00)
  ...camp([[9424, 9442, -20, -28, 9, 1.8, 4, 0.75], [9500, 9545, -1.5, -10, 18, 0.4, 1.5, 0.35], [9590, 9640, -3, -10, 8, 0.6, 1.8, 0.4]]),
  // colțurile dinaintea șeii și creasta spre Roșu (36:15–37:35)
  ...camp([[9680, 9730, -4, -11, 16, 1.2, 3.8, 0.6], [9690, 9760, 2, 8, 6, 0.5, 1.6, 0.5], [9760, 9900, -8, 8, 14, 0.5, 1.8, 0.4], [9900, 9990, -2.6, -9, 22, 0.9, 3.6, 0.6]]), st(10003, -2.4, 1.1, 1.5, 1.4, 0.3),
  // versantul Roșului: lespezi peste tot (37:40–40:20)
  ...camp([[10010, 10390, -1.6, -12, 60, 0.4, 1.9, 0.45], [10010, 10390, 1.6, 11, 44, 0.4, 1.7, 0.45], [10385, 10430, -3, -11, 14, 1.4, 4, 0.55], [10420, 10480, -8, 8, 16, 0.6, 2.2, 0.45]]),
  // Vf. Roșu: lespezile de lângă stâlp (40:30–41:40) și creasta spre miazăzi (41:50–43:50)
  ...camp([[10486, 10512, 3, 9, 14, 1.2, 3, 0.35], [10500, 10560, -4, -10, 9, 0.6, 1.8, 0.4], [10560, 10640, -8, 8, 9, 0.4, 1.4, 0.4], [10630, 10665, -2.6, -8, 10, 1, 2.8, 0.45], [10672, 10690, 3, 7, 7, 0.9, 2.2, 0.5]]), st(10702, 3.4, 2.4, 1.2, 3),
];

/** stânca la zi și blocurile mari dintre Vf. Roșu și Iezer (42:40–46:40): [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, „bloc” = o piatră dintr-o bucată, cât de aplecate sunt straturile în plus] */
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // lespezile de pe creastă, după primul stâlp, și colții subțiri, aplecați (42:30–43:20)
  [10684, 7.4, 8, 4, 0.9], [10713, -3.8, 6, 3, 0.7], [10729, -5.6, 9, 4.4, 1], [10743, -4.2, 5, 2.6, 0.7], [10758, 4.6, 6, 2.6, 0.8, "strate", 0.3], [10774, 6.4, 7, 3, 0.9, "strate", 0.35], [10790, -6, 8, 3, 0.7], [10812, 5, 5, 2.4, 0.6],
  // colțul mare de pe creastă și cel cu stâlpul (43:26–43:38)
  [10862, 5.4, 17, 5.6, 2.1], [10860, 11, 15, 4.4, 1.9], [10874, 2.9, 1.7, 1.3, 1.1, "bloc"], [10884, -6.2, 16, 5.6, 1.8], [10878, -11.5, 18, 4.4, 2.4], [10895, 3.6, 6, 2.6, 0.7],
  // șaua cu pietre (43:50–43:55)
  [10930, -9, 6, 3, 0.8], [10948, 6, 4, 2.2, 0.7],
  // brâurile de stâncă de pe cocoașă, văzute din șa (43:55–44:05)
  [11048, 22, 15, 6, 2.6], [11062, 30, 20, 7, 3.4], [11078, 24, 15, 5, 2.6], [11075, 40, 22, 7, 3.4], [11095, 33, 18, 6, 3.2], [11100, 47, 24, 7, 3.2], [11116, 24, 14, 5, 2.4],
  // pe lângă bolovani și lespedea cu semn (44:05–44:16)
  [10972, 3.6, 1.8, 1.3, 0.9, "bloc"], [10978, 6, 2.3, 1.6, 1.2, "bloc"], [10984, 7.4, 9, 3.4, 1.4], [10984, -2.7, 4.6, 1.9, 0.6], [10992, 2.6, 4.4, 2.2, 0.5], [10997, 9, 11, 4, 1.7], [11014, 5, 3.4, 1.6, 0.6],
  // peretele de lespezi, bolovanul și colțul cu ienupăr (44:18–44:32)
  [11033, 4.7, 17, 5.2, 5], [11027, 9.4, 14, 5, 4], [11029, -2.6, 6, 1.8, 0.4], [11038, -3.6, 5, 2, 0.6], [11050, 3.3, 2.6, 1.9, 1.5, "bloc"], [11057, -2.7, 2, 1.3, 0.7, "bloc"], [11064, 4, 9, 3.2, 1.5], [11086, 5, 9, 3, 1.2],
  // urcușul pe cocoașă, printre blocuri, până la stâlp (44:38–44:55)
  [11106, 8.6, 14, 4.4, 1.8], [11116, -6, 12, 4, 1.2], [11128, 4, 3.4, 2.5, 2, "bloc"], [11134.5, 5.8, 3, 2.3, 1.8, "bloc"], [11152, 6.2, 16, 6.6, 3.4], [11160, -5.6, 14, 4.6, 1.6], [11173, 6, 7, 3, 0.9],
  // peretele de sub muchie, spre răsărit, văzut din șa (44:55–45:02)
  [11200, -4.6, 9, 3, 0.6], [11246, 27, 24, 9, 6], [11268, 30, 26, 9, 7], [11290, 26, 24, 9, 6], [11309, 21, 20, 8, 5], [11258, 41, 26, 8, 5], [11284, 40, 26, 8, 5],
  // pe sub muchie, lipit de lespezi (45:05–45:12)
  [11236, 4.8, 16, 5.2, 3], [11227, 3, 4.6, 2.4, 0.9], [11231, -2.7, 6, 1.8, 0.5], [11247, 3.4, 1.9, 1.5, 1.1, "bloc"], [11252, 5.6, 2.4, 1.8, 1.3, "bloc"], [11258, 8.4, 12, 4, 1.5], [11268, 5.6, 16, 3.6, 1.4], [11277, 9.4, 14, 4, 1.6],
  // pe muchie, spre piramidă (45:18–45:37)
  [11300, 7, 10, 4, 1], [11309, -3, 1.5, 1.1, 0.7, "bloc"], [11328, 16, 16, 7, 3], [11338, 23, 18, 7, 3.4], [11336, 5.8, 2.4, 1.7, 1.3, "bloc"], [11341, 3.4, 1.8, 1.4, 0.9, "bloc"],
  // printre blocurile mari (45:40–45:53)
  [11351.5, 4, 3.9, 3, 2.5, "bloc"], [11356, 3.4, 2, 1.7, 1.6, "bloc"], [11349, 9.4, 11, 4.6, 2.2], [11352, -4.4, 11, 3.2, 1.2], [11360, -8, 15, 4.4, 1.7], [11366, 7, 14, 5, 2.4], [11364, -3, 2, 1.5, 1.1, "bloc"], [11368, 3, 5, 2.4, 0.5], [11378, 5.8, 13, 5.4, 3.8], [11376, -2.9, 2.2, 1.5, 0.9, "bloc"], [11385, -6.4, 14, 4.6, 1.8], [11388.5, 3.4, 3.3, 2.4, 2.4, "bloc"],
  // ultimul urcuș, cu brâuri de amândouă părțile (46:00–46:20)
  [11400, 3, 1.3, 1, 0.6, "bloc"], [11403, 9, 16, 5, 2.4], [11412, -8.4, 17, 4.6, 1.8], [11432, 5.6, 18, 5, 3.8], [11438, 10.4, 19, 5, 3.2], [11430, -4.8, 14, 4, 1.2], [11445, -7.4, 16, 5, 1.8], [11449, 3.5, 2.9, 2, 1.2, "bloc"], [11455, 7.8, 12, 5, 2.5], [11448, -2.9, 2.3, 1.5, 0.9, "bloc"], [11466, 3.4, 2.3, 1.8, 1.4, "bloc"], [11464, 6.8, 9, 4, 1.6], [11474, -6.8, 20, 6, 2.6], [11480, -13.5, 22, 6, 3.4],
  // marginea cupolei (46:25–46:40)
  [11492, -8.6, 15, 5, 2.4], [11493, 8, 9, 3.6, 1.1], [11511, 7, 8, 3.4, 1.2], [11516, -9.4, 12, 4, 1.4], [11528, 5.8, 5, 3, 1.3], [11535, -15, 15, 5, 1.6],
  // stâncile de pe muchia dinspre răsărit a Iezerului, care îi rup linia de departe (43:26)
  [11392, 58, 26, 10, 7], [11402, 82, 28, 10, 7], [11398, 112, 30, 10, 7], [11420, 100, 26, 9, 6], [11440, 60, 24, 8, 5],
] as const).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

// pietrele mici dintre ele; sorții lor sunt separați, ca tufele și pietrele de dinainte să rămână pe locul lor
samanta = 77;
STANCI.push(
  ...camp([[10740, 10756, 7, 11, 5, 0.8, 1.8, 0.5], [10760, 10830, -7, 7, 12, 0.5, 1.8, 0.4], [10846, 10900, -3, -13, 18, 0.4, 1.6, 0.5], [10846, 10900, 2, 10, 14, 0.4, 1.4, 0.45], [10905, 10985, -8, 9, 26, 0.3, 1.5, 0.4]]),
  ...camp([[10985, 11110, 2, 16, 70, 0.3, 1.5, 0.5], [11000, 11130, 12, 46, 60, 0.6, 2.2, 0.5], [10985, 11130, -1.4, -14, 40, 0.3, 1.2, 0.45], [11110, 11180, 2, 14, 44, 0.3, 1.7, 0.5], [11110, 11200, -1.6, -10, 22, 0.3, 1.3, 0.45]]),
  ...camp([[11200, 11225, -7, 8, 9, 0.3, 1.1, 0.4], [11225, 11300, 2, 14, 60, 0.3, 1.7, 0.5], [11225, 11330, -1.6, -14, 36, 0.3, 1.2, 0.45], [11300, 11340, 2, 12, 16, 0.4, 1.4, 0.45]]),
  ...camp([[11340, 11490, 2, 12, 70, 0.3, 1.7, 0.5], [11340, 11490, -1.6, -13, 80, 0.3, 1.7, 0.5], [11480, 11520, -4, -12, 9, 0.5, 1.5, 0.45], [11484, 11520, 3.6, 10, 8, 0.5, 1.5, 0.45], [11530, 11572, -9, 9, 9, 0.3, 1, 0.4]]),
);
samanta = 2133522418;

/** ienupăr și afiniș: tufe scunde, în petice, pe unde se văd în video: [de la, până la, laterala de la, până la, câte] */
const TUFE: Reteta["tufe"] = ([[300, 330, -3, -9, 6], [830, 990, 1.6, 9, 26], [850, 980, -2, -9, 16], [1040, 1130, -3, -9, 6], [1325, 1390, -1.4, -10, 26], [1560, 1700, -9, 9, 5], [2110, 2180, -4, -12, 6], [4365, 4460, -2, -12, 14], [5300, 5400, 2, 9, 5], [7075, 7200, -2, -12, 34], [8480, 8780, -1.4, -14, 110], [8540, 8780, 1.5, 9, 36], [8890, 9050, -2, -12, 40], [8900, 9050, 2, 8, 14], [9680, 9760, -3, -9, 14], [10020, 10390, -1.5, -12, 44], [10020, 10390, 1.5, 9, 18], [10440, 10490, -6, 6, 10], [10940, 11100, 1.8, 11, 24], [11056, 11072, 2.6, 6, 8], [11178, 11200, -2, -9, 16], [11360, 11480, 1.8, 9, 14]] as const)
  .flatMap(([a, b, d0, d1, n]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(0.35, 1.25); return [s, pe(s, intre(d0, d1)), +r.toFixed(2), +(0.12 + r * intre(0.12, 0.26)).toFixed(2)]; }));

const FETE: Reteta["fete"] = ([[232, 440, -9, -0.8, "grohotis", 0.55], [446, 512, -8, 22, "grohotis", 1], [508, 610, 4, 24, "grohotis", 1], [606, 704, 7, 26, "grohotis", 0.9], [745, 990, -9, -2, "grohotis", 0.5], [985, 1050, -13, -3, "grohotis", 0.85], [1396, 1446, 2.4, 7.4, "grohotis", 0.8], [1798, 1824, -21, -10, "grohotis", 0.95], [1990, 2030, -12, -3, "grohotis", 0.5], [2064, 2080, -5, 1, "grohotis", 0.5], [2612, 2650, -15, -5, "grohotis", 0.7], [2874, 2888, 4, 10, "grohotis", 0.6],
  [4240, 4335, -23, -14, "grohotis", 0.9], [4626, 4662, -9, 8, "grohotis", 0.9], [4872, 4932, -20, -2, "grohotis", 0.9], [5000, 5080, -20, -9, "grohotis", 0.75], [5262, 5380, -12, -4, "grohotis", 0.5], [5960, 5990, -8, 7, "grohotis", 0.95], [7074, 7124, -9, -0.6, "grohotis", 0.85], [8386, 8444, -13, 11, "grohotis", 1], [8486, 8520, -9, -1.5, "grohotis", 0.5],
  [9502, 9544, -11, -0.5, "grohotis", 0.9], [9592, 9640, -12, -2, "grohotis", 0.6], [10150, 10330, -12, 10, "grohotis", 0.6], [10486, 10512, 3, 8, "grohotis", 0.45], [10830, 10890, -10, -3, "grohotis", 0.5], [11452, 11492, -9, 4, "grohotis", 0.4]] as const)
  .map(([a, b, d0, d1, fel, tare]) => { const k = semn((a + b) / 2), [u, v] = [d0 * k, d1 * k]; return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

/** stâlpii alb cu negru de pe culme, după locul lor din video */
const JALOANE: Reteta["jaloane"] = ([[205, 3, 2.6], [452, -6, 2.6], [1660, -2.5, 2.6], [1955, -4, 2.6], [2692, 5, 2.8], [2850, -3.5, 2.7], [3250, 2.4, 2.6], [3955, 4, 2.6], [4180, 2.6, 2.6], [5880, 3, 3], [5985, -8, 2.6], [6800, -7, 2.6], [7262, -2.4, 2.6], [7650, -1.6, 2.6], [7950, 2.2, 2.6], [8158, 2.2, 2.8], [8490, 1.6, 2.8], [8996, -6, 2.6], [9210, 2.4, 2.6], [9408, -14, 2.8], [10680, 4.6, 2.4], [10884, -6, 3.9], [11150, 27, 3]] as const).map(([s, d, h]) => [s, pe(s, d), h]);
const MARCAJE: Reteta["marcaje"] = ([[262, -1.6], [352, -1.8], [462, -1.7], [560, 1.8], [668, 1.5], [782, -1.5], [955, 1.4], [1142, 1.6], [1352, -1.2], [1590, 1.4], [1850, -1.6], [2188, -1.9], [2470, 1.4], [2760, 1.5], [3110, -1.5], [3420, 1.4], [3760, -1.5], [4080, 1.5], [4420, -1.7], [6150, 1.5], [6560, 1.6], [6930, -1.5], [7230, 1.5], [7560, -1.6], [7900, 1.5], [8240, -1.5], [8560, -1.3], [8720, -1.3], [8940, 1.4], [9300, 1.5], [9700, -1.8], [9950, 1.5], [10120, -1.5], [10290, 1.6], [10440, 1.5], [10620, 1.6], [10815, 1.5], [10975, 1.3], [10994, 1.4], [11095, 1.3]] as const).map(([s, d]) => [s, pe(s, d)]);

/**
 * Unde poteca e o urmă îngustă tăiată în versantul din dreapta crestei (44:13–44:52 și 45:04–45:17). Nu e perete și nu cere mâini, dar iarba cade drept, la vreo 35°,
 * fără nicio treaptă, peste 300 m până în vale: pe uscat te oprești de obicei, pe iarbă udă, înghețată sau pe zăpadă o alunecare duce departe.
 * Între ele e șaua de pe muchie, iar mai sus, spre vârf, sunt blocuri de care te ții și care te opresc: acolo nu e trecut.
 */
const PERICULOASE: Reteta["periculoase"] = [[11085, 11185], [11222, 11300]];
/** versantul drept de iarbă din dreapta potecii: relieful de 30 m îl lasă domol pe primii 30 m, în film cade de la marginea potecii (44:05–44:40, 45:27–45:45) */
const HAURI: Reteta["hauri"] = [[10966, 11030, 0.7, 24, 0.7, 0, "brau"], [11066, 11124, 0.7, 70, 0.74, 0, "brau"], [11318, 11400, 0.9, 70, 0.72, 0, "brau"]];

const papusaIezer: Reteta = {
  id: "papusa-iezer", nume: "Vârful Păpușa – Iezerul Mare", descriere: "Toată culmea Munților Iezer, peste Bătrâna și Vârful Roșu",
  sensuri: [
    { nume: "Spre Iezer", verb: "Spre Iezer", inapoi: "Mergi înapoi la Iezer", bucata: "De pe Vârful Păpușa pe Iezerul Mare", capat: "Ai ajuns pe Iezerul Mare", rest: "Ești pe Vf. Iezerul Mare, la 2.462 m." },
    { nume: "Spre Păpușa", verb: "Spre Păpușa", inapoi: "Mergi înapoi la Păpușa", bucata: "De pe Iezerul Mare pe Vârful Păpușa", capat: "Ai ajuns pe Păpușa", rest: "Ești pe Vf. Păpușa, la 2.391 m." },
  ],
  video: "https://youtu.be/TJRaXK9EiHY", autor: "magia muntelui", lungime: 11570, privire: [0.1, 0.1, 0], semn: { forma: "banda", culoare: "#c8202a" }, motor: 2,
  vreme: { toamna: 0.45, nori: 0, pal: 0.8, senin: 1 }, inierbat: 0.35, sist: true,
  lumina: { piatra: 1.6, straturi: 0.7, pietris: 0.88, privireHau: 0, ceata: 0.00012, deJos: 0xa9a27c },
  ancore: ANCORE, bucati: BUCATI, lanturi: [], periculoase: PERICULOASE, hauri: HAURI, stanci: STANCI, marcaje: MARCAJE, stalpi: [], pereti: [], tufe: TUFE, pajisti: [[-4330, 1790, 210, 0.95], [-4330, 2010, 230, 0.95], [-4300, 2230, 210, 0.9]], aflorimente: AFLORIMENTE, arbori: [], codru: [], sus: SUS,
  fete: FETE, plante: [], fiare: [[2562, pe(2562, -1.7), 0.6, false]], scari: [], busteni: [], cioturi: [], radacini: [], jaloane: JALOANE,
  stalpiVopsiti: [
    { s: 5, lateral: pe(5, 2.4), h: 2.6, culori: "alb", momaie: 0.45, steag: true },
    { s: 730, lateral: pe(730, 2.4), h: 2.9, culori: "rosu", momaie: 1.1 },
    { s: 1001, lateral: pe(1001, -7), h: 2.6, culori: "alb" },
    { s: 1151, lateral: pe(1151, -1.9), h: 2.5, culori: "alb", momaie: 0.6 },
    { s: 3602, lateral: pe(3602, 2.6), h: 2.8, culori: "alb", momaie: 0.5 },
    { s: 5192, lateral: pe(5192, 1.8), h: 2.7, culori: "galben", momaie: 0.55, sageti: [["Vf. Roșu", "3 ore", 0.15], ["Vf. Bătrâna", "15 min", 0.35], ["Cabana Voina", "3 ore", -2.3]] },
    { s: 5601, lateral: pe(5601, 1.8), h: 3, culori: "galben", momaie: 0.7, tablita: ["Vf. Bătrâna", "2.341 m"] },
    { s: 7422, lateral: pe(7422, -3.6), h: 2.8, culori: "galben" },
    { s: 10517, lateral: pe(10517, 2.2), h: 2.7, culori: "galben", momaie: 1.3, steag: true, tablita: ["Vârful Roșu", "2.469 m"], sageti: [["Curm. Brătilei", "7 ore", 2.6], ["Vârful Iezer", "30 de minute", 0.1]] },
    { s: 11566, lateral: pe(11566, 2.2), h: 2.7, culori: "alb", momaie: 0.45, steag: true },
  ],
  momai: ([[1811, -14, 0.9, 0.8], [6332, -6, 0.9, 0.7], [8442, -4, 0.8, 0.7], [10748, 8.5, 0.8, 0.8], [11571, -7, 1.3, 1.1]] as const).map(([s, d, r, h]) => [s, pe(s, d), r, h]),
  harti: [[10528, pe(10528, 6), 10510]],
  locuri: [
    { s: 0, nume: "Vf. Păpușa" }, { s: 40, nume: "Pajiștea de sub vârf" }, { s: 205, nume: "Poteca de pe versant" }, { s: 440, nume: "Grohotișul Păpușii" }, { s: 515, nume: "Coborârea spre șa, pe lângă grohotiș" }, { s: 715, nume: "Spintecătura Păpușii" }, { s: 760, nume: "Creasta cu lespezi" }, { s: 1010, nume: "Culmea de după lespezi" }, { s: 1200, nume: "Pe sub creastă" }, { s: 1480, nume: "Culmea de iarbă" },
    { s: 1790, nume: "Momâia de pe grohotiș" }, { s: 1870, nume: "Culmea de iarbă" }, { s: 3580, nume: "Stâlpul din șaua largă" }, { s: 3760, nume: "Urcușul prin iarbă" }, { s: 4200, nume: "Pe sub creasta albă" }, { s: 4600, nume: "Deasupra căldării" }, { s: 5000, nume: "Stâncile înclinate" }, { s: 5180, nume: "Piscul cu săgeți" }, { s: 5250, nume: "Creasta spre Bătrâna" }, { s: 5585, nume: "Vf. Bătrâna" },
    { s: 5650, nume: "Culmea de după Bătrâna" }, { s: 6320, nume: "Momâia din pajiște" }, { s: 6400, nume: "Coborârea spre șaua joasă" }, { s: 6900, nume: "Șaua joasă" }, { s: 7060, nume: "Pragul cu ienupăr" }, { s: 7140, nume: "Pajiștea mare" }, { s: 8375, nume: "Panta de grohotiș" }, { s: 8540, nume: "Pe versant, prin ienupăr" }, { s: 8880, nume: "Urcușul cu pietre" }, { s: 9090, nume: "Culmea lată" },
    { s: 9670, nume: "Colțurile de sub Roșu" }, { s: 9860, nume: "Șaua de sub Roșu" }, { s: 9950, nume: "Urcușul pe Vf. Roșu" }, { s: 10500, nume: "Vf. Roșu" }, { s: 10560, nume: "Creasta spre Iezer" }, { s: 10845, nume: "Colțul cu stâlp" }, { s: 10900, nume: "Șaua cu pietre" }, { s: 10975, nume: "Versantul abrupt de iarbă" }, { s: 11105, nume: "Urcușul pe cocoașă" }, { s: 11190, nume: "Șaua dintre Roșu și Iezer" }, { s: 11225, nume: "Pe sub muchie" }, { s: 11290, nume: "Muchia Iezerului" }, { s: 11345, nume: "Ultimul urcuș, printre blocuri" }, { s: 11540, nume: "Vf. Iezerul Mare" },
  ],
  iarba: [[-20, 200, 0.5, 0, 0], [200, 640, 0.6, 0, 0], [640, 740, 0.95, 0, 0], [740, 1200, 0.65, 0, 0], [1200, 1500, 0.75, 0, 0], [1500, 4470, 0.65, 0, 0], [4470, 5640, 0.55, 0, 0], [5640, 7000, 0.6, 0, 0], [7000, 8450, 0.7, 0, 0], [8450, 9100, 0.7, 0, 0], [9100, 9700, 0.7, 0, 0], [9700, 10500, 0.6, 0, 0], [10500, 10930, 0.55, 0, 0], [10930, 11500, 0.75, 0, 0], [11500, 11620, 0.5, 0, 0]],
};
export default papusaIezer;
