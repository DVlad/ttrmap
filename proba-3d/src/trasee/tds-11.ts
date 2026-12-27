// TDS, secțiunea 11: Fort de la Platte – Passeur de Pralognan. Metrii sunt de la Fort de la Platte (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul (+ spre munte, − spre vale).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[30600, -100], [30690, -6], [30700, 0], [30730, 60], [30770, 150], [30810, 270], [30850, 340], [30890, 400], [30930, 450], [30970, 480], [31010, 498], [31050, 535], [31090, 590], [31170, 655], [31210, 735], [31250, 770], [31290, 808], [31330, 830], [31450, 1040], [31490, 1110], [31560, 1204], [31680, 1395], [31800, 1658], [31840, 1700], [31890, 1750], [31990, 1950], [32090, 2180], [32190, 2320], [32290, 2480], [32390, 2620], [32440, 2700], [32490, 2770], [32540, 2895], [32590, 2970], [32640, 3010], [32690, 3080], [32740, 3110], [32790, 3250], [32840, 3335], [32890, 3400], [32940, 3480], [32990, 3560], [33040, 3615], [33090, 3690], [33140, 3755], [33190, 3845], [33240, 3935], [33262, 3985], [33290, 4060], [33340, 4120], [33390, 4150], [33440, 4225], [33480, 4275], [33525, 4340], [33570, 4390], [33615, 4460], [33660, 4590], [33705, 4690], [33750, 4730], [33795, 4766], [33840, 4800], [33885, 4840], [33930, 4900], [33975, 4945], [34020, 4988], [34065, 5035], [34110, 5088], [34155, 5120], [34200, 5168], [34245, 5225], [34290, 5255], [34335, 5275], [34372, 5300], [34405, 5340], [34438, 5360], [34470, 5390], [34515, 5445], [34548, 5495], [34605, 5555], [34650, 5595], [34695, 5632], [34740, 5680], [34785, 5730], [34830, 5795], [34875, 5842], [34920, 5893], [34965, 5940], [35010, 5988], [35055, 6050], [35100, 6105], [35145, 6136], [35168, 6158], [35190, 6166], [35235, 6182]];
/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 110, -1], [110, 138, 1], [138, 230, -1], [230, 254, 1], [254, 704, -1], [704, 816, 1], [816, 850, -1], [850, 998, 1], [998, 1018, -1], [1018, 1102, 1], [1102, 1232, -1], [1232, 1292, 1], [1292, 1336, -1], [1336, 2472, 1], [2472, 2624, -1], [2624, 2674, 1], [2674, 2958, -1], [2958, 3036, 1], [3036, 3104, -1], [3104, 3230, 1], [3230, 3252, -1], [3252, 3266, 1], [3266, 3606, -1], [3606, 3688, 1], [3688, 3842, -1], [3842, 3872, 1], [3872, 4044, -1], [4044, 4272, 1], [4272, 4322, -1], [4322, 4812, 1], [4812, 4832, -1], [4832, 4862, 1], [4862, 4972, -1], [4972, 5116, 1], [5116, 5130, -1], [5130, 5238, 1], [5238, 5258, -1], [5258, 5552, 1], [5552, 5570, -1], [5570, 5728, 1], [5728, 5798, -1], [5798, 6122, 1], [6122, 6194, -1], [6194, 6209, 1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s < b)?.[2] ?? 1, pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 0.4, pietris: 0.05, bolovani: 0.05, stanca: 0, mal: 0.15, verde: 0.3 }, // pe sub zidul fortului
  { de: 40, lat: 1.4, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.05, verde: 0.4 }, // două fire prin iarbă
  { de: 110, lat: 2.7, pietris: 0.75, bolovani: 0.06, stanca: 0, mal: 0.15 }, // drumul de pietriș de la fort
  { de: 388, lat: 0.9, pietris: 0.6, bolovani: 0.35, stanca: 0.35, mal: 0.4 }, // colții de șist
  { de: 440, lat: 0.65, pietris: 0.1, bolovani: 0.08, stanca: 0, mal: 0.3 }, // firul de pământ de lângă ravena cu pietriș
  { de: 484, lat: 1.6, pietris: 0.4, bolovani: 0.2, stanca: 0, mal: 0.3, verde: 0.15 }, // două făgașe
  { de: 560, lat: 1.1, pietris: 0.12, bolovani: 0.06, stanca: 0, mal: 0.35, verde: 0.15 }, // firul bătătorit de pe coastă
  { de: 635, lat: 2.2, pietris: 0.25, bolovani: 0.12, stanca: 0, mal: 0.6 }, // locul spălat de ape
  { de: 675, lat: 0.6, pietris: 0.12, bolovani: 0.08, stanca: 0, mal: 0.25 }, // poteca prin iarbă
  { de: 806, lat: 2.7, pietris: 0.85, bolovani: 0.2, stanca: 0, mal: 0.5 }, // drumul de șist mărunt
  { de: 1015, lat: 3.6, pietris: 0.9, bolovani: 0.1, stanca: 0, mal: 0.2 }, // cotul lat
  { de: 1075, lat: 2.7, pietris: 0.85, bolovani: 0.25, stanca: 0, mal: 0.35 }, // drumul printre lespezi
  { de: 1760, lat: 2.2, pietris: 0.4, bolovani: 0.12, stanca: 0, mal: 0.2, verde: 0.45 }, // două făgașe în pajiște
  { de: 2045, lat: 2.8, pietris: 0.4, bolovani: 0.25, stanca: 0, mal: 0.5 }, // movila de pământ
  { de: 2100, lat: 1.1, pietris: 0.2, bolovani: 0.12, stanca: 0, mal: 0.35, verde: 0.1 }, // fire paralele
  { de: 2400, lat: 2, pietris: 0.25, bolovani: 0.15, stanca: 0, mal: 0.25, verde: 0.4 }, // făgașele dintre pietre albe
  { de: 2465, lat: 0.6, pietris: 0.1, bolovani: 0.1, stanca: 0, mal: 0.3 }, // un singur fir
  { de: 2540, lat: 0.7, pietris: 0.1, bolovani: 0.2, stanca: 0, mal: 0.15, verde: 0.6 }, // abia se vede prin iarbă
  { de: 2590, lat: 0.6, pietris: 0.15, bolovani: 0.08, stanca: 0, mal: 0.3 }, // poteca
  { de: 2670, lat: 1.2, pietris: 0.5, bolovani: 0.6, stanca: 0, mal: 0.5 }, // prag de pietre
  { de: 2715, lat: 1.5, pietris: 0.1, bolovani: 0.04, stanca: 0, mal: 0.15, verde: 0.4 }, // pe marginea bălților
  { de: 2860, lat: 0.6, pietris: 0.12, bolovani: 0.06, stanca: 0, mal: 0.3 }, // poteca
  { de: 2945, lat: 1.6, pietris: 0.6, bolovani: 0.8, stanca: 0.1, mal: 0.5 }, // ravena cu pietre și apă
  { de: 3000, lat: 0.9, pietris: 0.4, bolovani: 0.55, stanca: 0.1, mal: 0.35 }, // pietroasă
  { de: 3066, lat: 1.4, pietris: 0.4, bolovani: 0.15, stanca: 0.35, mal: 0.2 }, // pe lângă stânci
  { de: 3098, lat: 2.2, pietris: 0.35, bolovani: 0.1, stanca: 0.8, mal: 0 }, // lespedea netedă
  { de: 3130, lat: 1, pietris: 0.4, bolovani: 0.2, stanca: 0.15, mal: 0.3 }, // printre lespezi
  { de: 3235, lat: 1.8, pietris: 0.35, bolovani: 0.06, stanca: 0, mal: 0.4 }, // cotul de pământ
  { de: 3300, lat: 2.2, pietris: 0.9, bolovani: 0.25, stanca: 0, mal: 0.2 }, // fâșia de șist mărunt
  { de: 3375, lat: 1.2, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.4 }, // locul mocirlos de la pârâu
  { de: 3420, lat: 0.7, pietris: 0.1, bolovani: 0.06, stanca: 0, mal: 0.4 }, // poteca
  { de: 3600, lat: 0.9, pietris: 0.12, bolovani: 0.3, stanca: 0.1, mal: 0.4 }, // două fire
  { de: 3650, lat: 0.45, pietris: 0.05, bolovani: 0.03, stanca: 0, mal: 0.05, verde: 0.6 }, // abia se vede prin pajiște
  { de: 3780, lat: 0.6, pietris: 0.1, bolovani: 0.1, stanca: 0, mal: 0.3 }, // poteca spre lac
  { de: 3951, lat: 0.7, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // pe zidul lacului
  { de: 3964, lat: 0.55, pietris: 0.08, bolovani: 0.05, stanca: 0, mal: 0.25 }, // poteca de după lac
  { de: 4100, lat: 0.6, pietris: 0.35, bolovani: 0.45, stanca: 0.2, mal: 0.4 }, // pe sub stâncă
  { de: 4180, lat: 0.7, pietris: 0.4, bolovani: 0.45, stanca: 0.1, mal: 0.4 }, // printre pietre
  { de: 4300, lat: 0.6, pietris: 0.2, bolovani: 0.15, stanca: 0, mal: 0.45 }, // firul adâncit
  { de: 4375, lat: 0.6, pietris: 0.35, bolovani: 0.5, stanca: 0.05, mal: 0.35 }, // praguri de piatră
  { de: 4420, lat: 0.65, pietris: 0.1, bolovani: 0.08, stanca: 0, mal: 0.35 }, // poteca de pământ
  { de: 4540, lat: 0.8, pietris: 0.6, bolovani: 0.5, stanca: 0.1, mal: 0.4 }, // printre bolovani, spre pârâu
  { de: 4625, lat: 0.6, pietris: 0.12, bolovani: 0.15, stanca: 0, mal: 0.45 }, // printre ștevii
  { de: 4715, lat: 1.5, pietris: 0.2, bolovani: 0.15, stanca: 0, mal: 0.5 }, // pământ gol
  { de: 4780, lat: 0.9, pietris: 0.3, bolovani: 0.25, stanca: 0, mal: 0.35 }, // lângă pârâu
  { de: 4860, lat: 0.55, pietris: 0.12, bolovani: 0.12, stanca: 0, mal: 0.35 }, // poteca
  { de: 4965, lat: 0.7, pietris: 0.15, bolovani: 0.15, stanca: 0, mal: 0.6 }, // firul adâncit în pământ
  { de: 5070, lat: 0.9, pietris: 0.5, bolovani: 0.8, stanca: 0.05, mal: 0.4 }, // printre blocuri, lângă zăpadă
  { de: 5130, lat: 0.6, pietris: 0.2, bolovani: 0.3, stanca: 0, mal: 0.4 }, // poteca
  { de: 5205, lat: 0.7, pietris: 0.7, bolovani: 0.7, stanca: 0.05, mal: 0.35 }, // șist sfărâmat
  { de: 5283, lat: 0.55, pietris: 0.9, bolovani: 0.9, stanca: 0, mal: 0.1 }, // grohotișul
  { de: 5352, lat: 0.5, pietris: 0.7, bolovani: 0.5, stanca: 0.6, mal: 0.1 }, // jgheabul negru
  { de: 5368, lat: 0.45, pietris: 0.4, bolovani: 0.3, stanca: 0.2, mal: 0.2 }, // brâul înierbat
  { de: 5430, lat: 0.5, pietris: 0.6, bolovani: 0.35, stanca: 0.35, mal: 0.15 }, // pe sub pereții de șist
  { de: 5492, lat: 0.5, pietris: 0.15, bolovani: 0.12, stanca: 0, mal: 0.35 }, // poteca prin iarbă
  { de: 5665, lat: 1.4, pietris: 0.2, bolovani: 0.12, stanca: 0, mal: 0.6 }, // pământ spălat
  { de: 5700, lat: 0.7, pietris: 0.15, bolovani: 0.1, stanca: 0, mal: 0.45 }, // poteca
  { de: 5880, lat: 0.6, pietris: 0.4, bolovani: 0.4, stanca: 0.15, mal: 0.35 }, // printre stânci
  { de: 5915, lat: 0.9, pietris: 0.35, bolovani: 0.3, stanca: 0.2, mal: 0.4 }, // muchia de șist
  { de: 5960, lat: 0.7, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0.4 }, // poteca
  { de: 6035, lat: 1.3, pietris: 0.25, bolovani: 0.12, stanca: 0, mal: 0.7 }, // fire adâncite
  { de: 6090, lat: 0.9, pietris: 0.4, bolovani: 0.3, stanca: 0.2, mal: 0.4 }, // colții de șist
  { de: 6116, lat: 0.65, pietris: 0.1, bolovani: 0.05, stanca: 0, mal: 0.35 }, // pajiștea cu flori galbene
  { de: 6150, lat: 1.8, pietris: 0.5, bolovani: 0.3, stanca: 0.3, mal: 0.1 }, // șaua
  { de: 6163, lat: 0.6, pietris: 0.7, bolovani: 0.6, stanca: 0.6, mal: 0.2 }, // coborârea stâncoasă
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[3951, 3963, 0.7, "pavaj"]]; // coronamentul zidului de piatră al lacului
// poduri pe hartă: 3940–3960  
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Fort de la Platte" }, { s: 110, nume: "Drumul de la fort" }, { s: 390, nume: "Colții de șist" }, { s: 445, nume: "Pe spinarea înierbată" }, { s: 808, nume: "Drumul de șist" }, { s: 1020, nume: "Cotul lat" }, { s: 1085, nume: "Printre lespezi" }, { s: 1770, nume: "Pajiștea cu două făgașe" }, { s: 1935, nume: "Stâncile albe" }, { s: 2470, nume: "Ruisseau des Vieilles" }, { s: 2715, nume: "Bălțile" }, { s: 2950, nume: "Ravena cu pietre" }, { s: 3100, nume: "Lespedea" }, { s: 3240, nume: "Col de Forclaz" }, { s: 3390, nume: "Ruisseau de Forclaz" }, { s: 3660, nume: "Pajiștea cu indicator" }, { s: 3850, nume: "Lac Esola" }, { s: 3951, nume: "Zidul lacului" }, { s: 4100, nume: "Pe sub stâncă" }, { s: 4275, nume: "Cotiturile spre pârâu" }, { s: 4560, nume: "Le Charbonnet" }, { s: 4690, nume: "Urcușul din fundul văii" }, { s: 5075, nume: "Blocurile de lângă zăpadă" }, { s: 5165, nume: "Piatra în picioare" }, { s: 5283, nume: "Traversarea grohotișului" }, { s: 5352, nume: "Jgheabul negru" }, { s: 5375, nume: "Pe sub pereții de șist" }, { s: 5495, nume: "Pajiștile de sub șa" }, { s: 5930, nume: "Muchia de șist" }, { s: 6110, nume: "Pajiștea cu flori galbene" }, { s: 6158, nume: "Passeur de Pralognan" },
];

/** sorți care ies mereu la fel */
let samanta = 11; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const STANCI: Reteta["stanci"] = ([
  [386, 440, -4, 5, 30, 0.2, 0.8], [484, 540, -5, -1.4, 14, 0.2, 0.7], [820, 1000, -5, -1.8, 30, 0.2, 0.6], [1080, 1150, -7, 7, 60, 0.2, 0.9], [1330, 1420, 2, 7, 16, 0.2, 0.7], [1660, 1690, -4, -2, 6, 0.3, 0.7], [1920, 1985, 3, 16, 40, 0.3, 1.3], [2300, 2350, -12, -3, 24, 0.3, 1], [2395, 2470, 2, 14, 30, 0.3, 1.1], [2480, 2530, -10, -2, 16, 0.4, 1.6], [2535, 2600, -8, 8, 24, 0.2, 0.7], [2670, 2715, -5, 5, 40, 0.2, 0.6],
  [2940, 3000, -4, 4, 60, 0.2, 0.8], [3000, 3080, -6, 6, 34, 0.2, 0.8], [3130, 3230, -7, 6, 30, 0.2, 0.9], [4110, 4240, -4, 4, 50, 0.2, 0.7], [4370, 4420, -4, 5, 24, 0.2, 0.7], [4540, 4625, -7, 6, 60, 0.2, 0.9], [4640, 4720, 1.5, 6, 10, 0.3, 0.8], [4760, 4850, -9, -3, 50, 0.2, 0.8], [5020, 5070, -8, 6, 16, 0.3, 1], [5070, 5110, -9, -1, 50, 0.3, 1.4], [5070, 5110, 1.2, 5, 26, 0.25, 0.9], [5205, 5283, -4, 5, 50, 0.2, 0.7],
  [5283, 5352, 0.9, 12, 120, 0.2, 0.9, 0.5], [5283, 5352, -9, -0.9, 80, 0.2, 0.8, 0.5], [5425, 5490, -5, -0.9, 24, 0.2, 0.6], [5500, 5550, -5, 6, 14, 0.3, 1], [5880, 5915, -3, 4, 16, 0.3, 0.8], [6150, 6166, -5, 6, 30, 0.2, 0.8],
] as [number, number, number, number, number, number, number, number?][]).flatMap(([a, b, d0, d1, n, m0, m1, h = 0.55]) => Array.from({ length: n }, (_, i): Reteta["stanci"][number] => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.8, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 1 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }));
/** stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, felul, înclinarea sau culoarea] */
const AFLORIMENTE: Reteta["aflorimente"] = ([
  [398, 4.5, 9, 3, 1.6, "strate"], [412, -3, 7, 2.4, 0.9, "strate"], [424, 4, 8, 3, 1.4, "strate"], [845, 4, 14, 2.4, 1.3, "strate"], [1052, 9, 14, 5, 2.6, "strate"], [1096, 6, 10, 4, 2, "strate"], [1118, -5, 7, 3, 0.8, "strate"], [1330, 12, 22, 6, 3.4, "strate"], [1948, 8, 8, 5, 2.2, "strate"], [1964, 12, 6, 4, 1.8, "strate"], [2492, -7, 3.6, 2.6, 1.3, "bloc"],
  [3074, 6, 6, 3.4, 2.4, "strate"], [3104, 3.4, 8, 3, 0.8, "strate"], [3116, -4, 9, 3.6, 0.7, "strate"], [3170, 5, 9, 3, 1.4, "strate"], [3345, -6, 9, 3.4, 1, "strate"], [3392, -12, 18, 7, 3, "strate"], [3622, -5, 5, 2.4, 1.3, "strate"],
  [4108, -4.2, 9, 3.4, 3.2, "strate"], [4122, -4.6, 9, 3.6, 3.8, "strate"], [4146, 4, 8, 3, 2.2, "strate"], [4160, 3.6, 7, 2.6, 1.6, "strate"], [5040, -7, 5, 3, 1.1, "strate"], [5167, 2, 1.3, 0.7, 1.5, "bloc"], [5212, 3.4, 6, 2.4, 1.6, "strate"],
  // jgheabul negru, ud: peretele de la stânga și de peste el
  [5355, 4.4, 9, 4.5, 4, "plan", 0.6], [5362, 4.6, 10, 5, 5, "plan", 0.6],
  // pereții de șist drepți, chiar de lângă potecă
  [5384, 2, 6, 3, 3, "plan", 0.9], [5391, 1.8, 7, 3, 3.6, "plan", 0.95], [5400, 1.9, 7, 3, 3.2, "plan", 0.85], [5408, 2, 6, 3, 2.8, "plan", 0.9], [5434, 2, 6, 3, 3, "plan", 0.95], [5444, 1.8, 7, 3.2, 4, "plan", 1.05], [5452, 1.8, 7, 3.2, 4.2, "plan", 1], [5460, 1.8, 7, 3.2, 4, "plan", 1], [5468, 1.9, 7, 3, 3.6, "plan", 0.95], [5477, 2, 7, 3, 3.2, "plan", 0.95], [5485, 2.2, 5, 2.6, 2.4, "plan", 0.95],
  [5508, 4, 6, 2.6, 0.9, "strate"], [5736, 6, 7, 3, 0.5, "strate"], [5792, -2.6, 4, 1, 1.3, "strate"], [5890, 3.6, 8, 3, 1.8, "strate"], [5936, -2.4, 9, 1.6, 0.9, "strate"], [5984, 5, 5, 1.6, 1.5, "strate"], [5996, 4.6, 4, 1.4, 1.2, "strate"], [6100, 1.8, 6, 1.2, 0.7, "strate"], [6134, -4, 5, 2.4, 0.8, "strate"],
  // colții din șa
  [6156, -5, 5, 2.6, 1.8, "strate"], [6166, -3.4, 6, 2.4, 2.6, "strate"], [6166, 4, 5, 2.4, 1.4, "strate"],
] as [number, number, number, number, number, "strate" | "bloc" | "plan", number?][]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);
const TUFE: Reteta["tufe"] = ([[3850, 3950, -12, -2.5, 40, 0.4, 0.9, 0.5], [3985, 4110, -14, -2, 90, 0.4, 1, 0.6], [4275, 4320, -8, -1.4, 30, 0.4, 0.9, 0.6], [4370, 4410, -7, -1.5, 16, 0.4, 0.9, 0.7], [5130, 5210, -8, 8, 30, 0.35, 0.8, 0.5], [5215, 5350, 1.5, 9, 26, 0.3, 0.7, 0.6]] as const)
  .flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1), d = intre(d0, d1); return [s, pe(s, Math.sign(d) * Math.max(Math.abs(d), 0.8 + r)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));
/** fețe de teren, tăiate unde muntele trece pe cealaltă parte: [de la, până la, laterala de la, până la, felul, cât de tare] */
const FETE: Reteta["fete"] = ([
  [386, 440, -4, 9, "grohotis", 0.6], [444, 540, 1.2, 4.6, "grohotis", 0.7], [484, 560, -4, -1.2, "grohotis", 0.4], [635, 675, -7, 2, "pamant", 0.7], [815, 900, 1, 5, "pamant", 0.7], [820, 1000, -5, -1, "grohotis", 0.6], [880, 960, 3, 20, "grohotis", 0.55], [1015, 1075, -4, 4, "grohotis", 0.9], [1080, 1150, -6, 6, "grohotis", 0.5], [1690, 1720, -4, -1, "pamant", 0.7], [2045, 2100, -2, 4, "pamant", 0.7], [2670, 2715, -4, 4, "pamant", 0.6],
  [2945, 3000, -3, 3, "grohotis", 0.7], [3098, 3128, -5, 5, "neted", 0.9], [3235, 3300, -9, -1, "grohotis", 0.6], [3300, 3360, -4, 3, "grohotis", 0.8], [3375, 3420, -4, 4, "pamant", 0.6], [3930, 3951, -8, -1, "pamant", 0.4], [4540, 4600, -4, 4, "grohotis", 0.6], [4715, 4780, -3, 3, "pamant", 0.6], [4760, 4960, -7, -2.6, "grohotis", 0.8],
  [5070, 5112, -8, 3, "grohotis", 0.7], [5205, 5283, -3, 4, "grohotis", 0.6], [5283, 5352, -34, 40, "grohotis", 1], [5352, 5368, -24, 5, "grohotis", 0.8], [5430, 5490, -6, -0.4, "grohotis", 0.7], [5376, 5490, 0.5, 9, "grohotis", 0.5], [5665, 5700, -3, 3, "pamant", 0.8], [5915, 5960, -3, 2, "grohotis", 0.5], [6040, 6090, -2, 2, "pamant", 0.7], [6150, 6200, -8, 8, "grohotis", 0.7],
] as [number, number, number, number, Reteta["fete"][number][4], number][]).flatMap(([a, b, d0, d1, fel, tare]) => SUS.filter(([u, v]) => v > a && u < b).map(([u, v, k]): Reteta["fete"][number] => [Math.max(a, u), Math.min(b, v), Math.min(d0 * k, d1 * k), Math.max(d0 * k, d1 * k), fel, tare]));

const sectiunea: Reteta = {
  id: "tds-11", nume: "TDS 11: Fort de la Platte – Passeur de Pralognan", descriere: "Traseul cursei TDS, secțiunea 11",
  sensuri: [
    { nume: "Spre Passeur de Pralognan", verb: "Spre Passeur de Pralognan", bucata: "De la Fort de la Platte la Passeur de Pralognan", capat: "Ai ajuns la Passeur de Pralognan", rest: "Aici se termină secțiunea 11." },
    { nume: "Spre Fort de la Platte", verb: "Spre Fort de la Platte", bucata: "De la Passeur de Pralognan la Fort de la Platte", capat: "Ai ajuns la Fort de la Platte", rest: "Aici începe secțiunea 11." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 6160, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, sist: true, lespezi: 0.6, inierbat: 0.45, zapadaCurata: true, peticeZapada: [[-1467, -1094, 20, 11, -73]], ziduriInLung: true,
  vreme: { toamna: 0, nori: 0, senin: 1 }, pamantTon: [0.68, 0.6, 0.5],
  // zidul fortului și cazarma, ca la capătul secțiunii 10
  imprejmuiri: [[-28, 40, pe(20, -4.6), 6, "zid"]],
  caseAltfel: [[0, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], ...[1, 2, 3, 4, 5, 6, 7, 8].map((n): [number, { etaje: 1; pereti: "piatra"; acoperis: "ardezie" }] => [n, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }]), [9, { fel: -1 }]],
  // Lac Esola și bălțile dinainte de Col de Forclaz, după poza aeriană
  lacuri: [[-1128, -378, 48, 30, 418.35], [-1088, -402, 40, 22, 418.35], [-1060, -416, 22, 11, 418.35], [-558, 207, 17, 11, 428.2], [-491, 213, 12, 9, 425.8]],
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 0.6, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], aflorimente: AFLORIMENTE, periculoase: [[5283, 5494]], hauri: [], stanci: STANCI, tufe: TUFE, tufeVerzi: true, marcaje: [], stalpi: [[3692, pe(3692, 9), [["Passeur de Pralognan", "", 0], ["Fort de la Platte", "", 3.14]]], [6157, pe(6157, -2.6), [["Passeur de Pralognan", "2567 m", 0], ["Cormet de Roselend", "", 0.3], ["Fort de la Platte", "", 3.14]]]],
  momai: [[6157, pe(6157, 4), 0.6, 1.3]], pereti: [], arbori: [], codru: [], sus: SUS,
  fete: FETE, plante: [[4625, 4715, "brusture", 3, -5, 6], [4755, 4800, "brusture", 2.5, 1, 7], [5205, 5300, "brusture", 1, 1, 6]], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [[-40, 1000, 0.7, 0.5, 0.2], [1000, 3300, 0.5, 0.5, 0.15], [3300, 4800, 0.45, 0.5, 0.1], [4800, 6300, 0.35, 0.4, 0.05]],
};
export default sectiunea;
