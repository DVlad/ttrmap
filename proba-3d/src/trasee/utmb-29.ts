// UTMB, secțiunea 29: Vallorcine – Col des Montets. Metrii sunt de la Vallorcine (s = 0). Secunda din film ↔ metrul: din podurile, casele și răscrucile văzute în film și din altitudinea scrisă pe imagine.
// Lateralul e în metri de la mijlocul potecii: + la stânga mersului (versantul de răsărit), − la dreapta (calea ferată, șoseaua).
// Linia: filmul merge tot timpul la răsărit de calea ferată și de șosea, nu prin Le Buet (vezi date/utmb-29.py).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[13464, 0], [13471, 50], [13485, 105], [13492, 136], [13499, 171], [13513, 218], [13527, 261], [13541, 311], [13562, 351], [13574, 391], [13592, 443], [13598, 456], [13628, 541], [13670, 666], [13700, 761], [13745, 899], [13775, 981], [13805, 1050], [13835, 1116], [13850, 1136], [13865, 1153], [13895, 1188], [13910, 1211], [13955, 1336], [14000, 1476], [14030, 1566], [14060, 1656], [14082, 1716], [14100, 1766], [14112, 1788], [14154, 1888], [14195, 1981], [14250, 2106], [14264, 2146], [14292, 2220], [14306, 2264], [14320, 2296], [14341, 2356], [14355, 2380], [14408, 2506], [14438, 2574], [14525, 2801], [14570, 2921], [14600, 2991], [14660, 3131], [14720, 3271], [14780, 3431], [14825, 3546], [14900, 3706], [14950, 3818], [14990, 3891], [15020, 3944], [15050, 4016], [15095, 4116], [15125, 4191], [15155, 4251]];

/** sorți care ies mereu la fel */
let samanta = 29; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
type Stanca = Reteta["stanci"][number];
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, cât de late de la, până la, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.55]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), +(Math.sign(d) * Math.max(Math.abs(d), 1.5 + w * 0.65)).toFixed(2), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.6)).toFixed(2), 0.42]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 3.6, pietris: 0.35, bolovani: 0, stanca: 0, mal: 0 },
  { de: 14, lat: 5, pietris: 0.45, bolovani: 0, stanca: 0, mal: 0 }, // drumul de pe malul râului
  { de: 78, lat: 2, pietris: 0.55, bolovani: 0, stanca: 0, mal: 0.05 }, // aleea spre podul acoperit
  { de: 136, lat: 2.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 152, lat: 1.9, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // trotuarul de lângă școală
  { de: 200, lat: 4.4, pietris: 0.45, bolovani: 0, stanca: 0, mal: 0 },
  { de: 254, lat: 5, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // aleea asfaltată de pe malul stâng
  { de: 324, lat: 5.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 446, lat: 2.2, pietris: 0.35, bolovani: 0, stanca: 0, mal: 0 },
  { de: 462, lat: 1.7, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0.05, verde: 0.65 }, // poteca de iarbă de lângă calea ferată
  { de: 534, lat: 1.3, pietris: 0.15, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.2 },
  { de: 626, lat: 2, pietris: 0.08, bolovani: 0, stanca: 0, mal: 0.05, verde: 0.75 },
  { de: 801, lat: 1.1, pietris: 0.15, bolovani: 0.03, stanca: 0, mal: 0.2 }, // prin tufișuri
  { de: 916, lat: 1.5, pietris: 0.12, bolovani: 0.04, stanca: 0, mal: 0.45 }, // sub molizi, pe malul râului
  { de: 1064, lat: 1.8, pietris: 0.45, bolovani: 0.03, stanca: 0, mal: 0.1, verde: 0.3 },
  { de: 1106, lat: 2, pietris: 0.7, bolovani: 0.1, stanca: 0, mal: 0 }, // pasajul
  { de: 1128, lat: 1.9, pietris: 0.85, bolovani: 0.35, stanca: 0, mal: 0.6 }, // urcușul pietros
  { de: 1176, lat: 1, pietris: 0.05, bolovani: 0, stanca: 0, mal: 0.05, verde: 0.8 }, // poiana
  { de: 1376, lat: 1.5, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.25 },
  { de: 1586, lat: 2, pietris: 0.75, bolovani: 0.2, stanca: 0, mal: 0.2 },
  { de: 1670, lat: 1.1, pietris: 0.15, bolovani: 0.02, stanca: 0, mal: 0.1, verde: 0.15 }, // pe lângă tabără
  { de: 1770, lat: 2.2, pietris: 0.5, bolovani: 0, stanca: 0, mal: 0 },
  { de: 1796, lat: 2.5, pietris: 0.55, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.3 }, // drumul de sub terasament
  { de: 2102, lat: 3.2, pietris: 0.6, bolovani: 0, stanca: 0, mal: 0.05 }, // drumul din Les Mayens
  { de: 2368, lat: 1.5, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0 },
  { de: 2390, lat: 2, pietris: 0.2, bolovani: 0.08, stanca: 0, mal: 0.4 }, // prin molidiș
  { de: 2516, lat: 1.8, pietris: 0.22, bolovani: 0.1, stanca: 0, mal: 0.45 },
  { de: 2626, lat: 1.8, pietris: 0.25, bolovani: 0.2, stanca: 0.05, mal: 0.4 },
  { de: 2896, lat: 1.5, pietris: 0.6, bolovani: 0.06, stanca: 0, mal: 0.35 },
  { de: 3118, lat: 2.6, pietris: 0.8, bolovani: 0.12, stanca: 0, mal: 0.25 }, // drumul vechi
  { de: 3246, lat: 2.6, pietris: 0.55, bolovani: 0.22, stanca: 0, mal: 0.2, verde: 0.35 },
  { de: 3626, lat: 2.6, pietris: 0.65, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.25 },
  { de: 3818, lat: 1.5, pietris: 0.55, bolovani: 0.25, stanca: 0.05, mal: 0.3 },
  { de: 3910, lat: 2.2, pietris: 0.6, bolovani: 0, stanca: 0, mal: 0.05 },
  { de: 3940, lat: 7, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // șoseaua veche, azi parcare
  { de: 4218, lat: 5, pietris: 0.7, bolovani: 0, stanca: 0, mal: 0 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[152, 202, 1.9, "pavaj"], [252, 332, 5, "asfalt"], [330, 360, 5.6, "asfalt"], [360, 448, 5.6, "asfalt"], [3938, 4220, 7, "asfalt"]];
const PUNTI: Reteta["punti"] = [[136, 152, 2.4, 0, "lemn"], [332, 359, 6.4, 0, "asfalt"], [1772, 1790, 2.6, 0, "scandura"], [2376, 2388, 1.5, 0, "scandura"]];
const CURTI: Reteta["curti"] = [
  [60, 126, -20, -3.5, "pietris"], [156, 194, -24, -9, "asfalt"], [261, 324, -5.6, -4, "asfalt"], [366, 442, -26, -2.6, "asfalt"], [368, 390, 2.6, 9, "asfalt"], [392, 438, 2.6, 8, "asfalt"], [458, 506, -16, -5, "pietris"],
  [2242, 2268, -7, -1.5, "pietris"], [2348, 2368, -9, -1.5, "pietris"], [3906, 3942, -5.5, -1, "asfalt"], [3996, 4196, -6.6, -3.2, "pietris"], [4202, 4268, -12, -3.4, "asfalt"],
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Vallorcine" }, { s: 142, nume: "Podul acoperit de lemn" }, { s: 346, nume: "Podul peste Eau Noire" }, { s: 400, nume: "Gara din Vallorcine" }, { s: 456, nume: "Poteca de lângă calea ferată" }, { s: 900, nume: "Zidul căii ferate" }, { s: 1050, nume: "Puntea peste Eau Noire, în dreapta" }, { s: 1118, nume: "Pasajul pe sub calea ferată" },
  { s: 1216, nume: "Poiana" }, { s: 1776, nume: "Podul de cale ferată" }, { s: 2116, nume: "Les Mayens" }, { s: 2382, nume: "Puntea peste pârâu" }, { s: 2506, nume: "Hambarul de piatră din molidiș" }, { s: 2926, nume: "Ieșirea din pădure" }, { s: 3266, nume: "Fânețele de sub Aiguilles Rouges" }, { s: 3944, nume: "Șoseaua veche" }, { s: 4234, nume: "Col des Montets" },
];
const STANCI: Reteta["stanci"] = [
  ...camp([[60, 128, 4, 9, 8, 0.4, 1.1], [211, 252, -4.4, -3, 5, 0.6, 1.1], [1126, 1176, -4, 4, 26, 0.2, 0.6], [1226, 1686, -40, -6, 16, 0.8, 2.6], [1226, 1686, 5, 40, 14, 0.8, 2.4], [1796, 2096, 2, 9, 10, 0.4, 1.1], [2396, 2886, 1.6, 9, 40, 0.5, 1.9, 0.65], [2396, 2886, -9, -1.6, 30, 0.4, 1.6, 0.65],
    [2926, 3116, 1.5, 5, 20, 0.4, 1.2], [2956, 3116, -6, -1.8, 26, 0.3, 1], [3246, 3806, -40, -4, 34, 0.5, 2.2], [3246, 3806, 4, 40, 30, 0.5, 2.2], [3826, 3936, 2, 14, 12, 0.5, 2.2], [3946, 4216, 5, 22, 14, 0.8, 2.6]]),
  // pietrele mari care se văd în film
  [1302, -13, 3.4, 2, 3.6, 0.5], [1476, -8.5, 4.4, 3.6, 4.6, 0.6], [1740, 6, 3.4, 1.9, 4, 0.6, "muschi"], [2530, -2.9, 1.8, 1.2, 3, 0.5, "muschi"], [2612, 3, 2.2, 2.7, 2.6, 0.5, "muschi"], [2638, 3.4, 2.2, 1.6, 2.4, 0.5], [2806, -4.4, 4, 2.8, 4.4, 0.7, "muschi"], [3436, -9, 5, 1.8, 6, 0.6], [3542, 3.8, 2.6, 2.4, 3, 0.5], [3894, -3.4, 2.4, 1.7, 2.8, 0.5], [3882, 1.6, 3.4, 0.7, 4, 0.5],
];
/** tufișurile de anin, mesteacăn, scoruș și salcie: [de la, până la, laterala de la, până la, câte, raza de la, până la, înălțimea față de rază] */
const TUFE: Reteta["tufe"] = ([
  [64, 126, 3.5, 7, 20, 1, 1.8, 1.7], [152, 202, 2.6, 6, 18, 0.9, 1.5, 1.4], [206, 326, 5, 8, 14, 0.8, 1.4, 1.2], [462, 526, 3.4, 5, 10, 0.6, 1, 1], [696, 911, 2.4, 6, 50, 0.9, 1.7, 1.5], [786, 911, -7, -2, 44, 1, 2, 1.8], [1066, 1110, -7, -2.6, 18, 1, 2, 1.8], [1126, 1174, 2, 6, 14, 0.9, 1.7, 1.6], [1132, 1174, -6, -2, 14, 0.9, 1.7, 1.6],
  [1806, 1906, -8, -3, 26, 0.9, 1.9, 1.7], [2066, 2226, -7, -3, 28, 0.8, 1.5, 1.3], [2066, 2236, 3, 7, 24, 0.8, 1.5, 1.3], [2276, 2366, 2.6, 5, 22, 0.5, 1, 1], [2392, 2506, -7, -2, 20, 0.7, 1.4, 1.2], [2906, 3116, 2, 7, 60, 0.9, 1.8, 1.6], [2906, 2976, -9, -3, 18, 0.9, 1.7, 1.4], [2976, 3116, -10, -4.6, 40, 1.1, 2.2, 2],
  [3116, 3426, 2.6, 9, 44, 0.8, 1.6, 1.4], [3116, 3426, -12, -3, 60, 0.9, 1.9, 1.5], [3446, 3806, 6, 26, 16, 0.8, 1.6, 1.3], [3446, 3806, -26, -6, 24, 0.8, 1.7, 1.4], [3821, 3938, 2, 9, 44, 0.8, 1.7, 1.4], [3821, 3896, -8, -2, 22, 0.7, 1.4, 1.2], [3946, 4211, 4.6, 10, 80, 1, 2.1, 1.7], [3946, 4196, -12, -7.4, 66, 1, 2, 1.6],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1), d = intre(d0, d1); return [s, +(Math.sign(d) * Math.max(Math.abs(d), 1.1 + r)).toFixed(2), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));
const IMPREJMUIRI: Reteta["imprejmuiri"] = [
  [158, 204, 1.7, 1.2, "metal"], [160, 202, -8.4, 1.3, "metal"], [392, 442, 8.4, 1, "lemn"], [458, 476, 2.4, 1.2, "metal"], [518, 728, 2.6, 1.3, "metal"], [728, 796, 3.4, 1, "sarma"],
  [882, 928, 2.3, 3.2, "zid"], [1066, 1112, 2.6, 3.4, "zid"], // zidul de sprijin al căii ferate
  [1156, 1176, 1.8, 0.9, "sarma"], [1202, 1209, 1.4, 1.1, "lemn"], [1202, 1209, -1.4, 1.1, "lemn"], [1718, 1770, 2.2, 1.1, "sarma"], [1718, 1762, 13, 1, "lemn"],
  [1770, 1794, 1.7, 0.45, "beton"], [1776, 1785, -3.4, 3.4, "zid"], [2294, 2310, -2.6, 0.6, "zid"],
  [3902, 3938, -5.8, 0.75, "beton"], [4222, 4268, -2.9, 0.7, "glisiera"],
];
/** casele de lângă drum, după film: numărul din `case`, etajele, pereții, acoperișul */
const CASE: Reteta["caseAltfel"] = ([
  // Vallorcine: blocurile mari de lemn, școala, hotelurile de pe malul stâng, gara
  [4, 2, "lemn"], [44, 1, "gri"], [45, 1, "lemn"], [18, 1, "lemn"], [103, 4, "lemn"], [104, 4, "lemn"], [38, 4, "lemn"], [15, 2, "crem"], [31, 3, "crem"], [106, 3, "alb"], [107, 1, "lemn"], [37, 4, "crem"], [105, 4, "alb"], [27, 3, "alb"], [25, 3, "crem"], [17, 2, "crem"], [2, 3, "gri"], [24, 3, "roz", "ardezie"], [12, 2, "crem"], [1, 1, "lemn"], [5, 1, "crem"], [21, 2, "alb", "maro"], [35, 2, "alb"], [30, 2, "alb"], [7, 2, "crem"],
  // Les Mayens: case de piatră și de lemn, hambarele din capăt
  [52, 2, "lemn"], [49, 1, "piatra"], [69, 2, "alb"], [71, 1, "lemn"], [93, 2, "lemn"], [102, 1, "lemn"], [78, 2, "lemn"], [96, 2, "lemn"], [95, 2, "lemn"], [92, 2, "lemn"], [77, 1, "lemn"], [67, 1, "lemn"], [74, 2, "lemn"],
  // în molidiș și la Col des Montets
  [108, 1, "lemn"], [109, 2, "piatra"], [110, 1, "gri"], [101, 1, "lemn"],
] as [number, number, "lemn" | "crem" | "alb" | "piatra" | "gri" | "roz", ("ardezie" | "maro")?][]).map(([k, etaje, pereti, ac]) => [k, { etaje, pereti, acoperis: ac ?? "ardezie", ...([18, 45, 102, 71, 108].includes(k) ? { fel: 5 } : {}) }]); // 5 = șură de scânduri, fără ferestre

/** arbori scoși: crengile lor atârnau drept în ochi pe potecă: [x, z, raza], în metrii scenei */
const GOALE: [number, number, number][] = [[194, -1135.3, 0.6], [168.1, -1099.7, 0.6], [-372.1, 61, 0.6]];

const sectiunea: Reteta = {
  faraArbori: GOALE,
  id: "utmb-29", nume: "UTMB 29: Vallorcine – Col des Montets", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 29",
  sensuri: [
    { nume: "Spre Col des Montets", verb: "Spre Col des Montets", bucata: "De la Vallorcine la Col des Montets", capat: "Ai ajuns la Col des Montets", rest: "Aici se termină secțiunea 29." },
    { nume: "Spre Vallorcine", verb: "Spre Vallorcine", bucata: "De la Col des Montets la Vallorcine", capat: "Ai ajuns la Vallorcine", rest: "Aici începe secțiunea 29." },
  ],
  video: "https://youtu.be/9klxOKLcuQw", autor: "Trail With Ben", lungime: 4234, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  inierbat: 1, zarePadure: [900, -500, 1300], zareStanca: [-2300, 2300, 2000], pamantNegru: [-531, -558], prundis: -500, rauRupt: [3.6, 0.95], larice: 0.15, foioase: -260, ziduriInLung: true, tufeVerzi: true, pamantTon: [0.97, 0.97, 0.97],
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 0.92, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e, padure: 1.25 },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, punti: PUNTI, curti: CURTI, imprejmuiri: IMPREJMUIRI, tufe: TUFE, caseAltfel: CASE,
  podAcoperit: [[136.5, 151.5, 2.6, 3]], pasaje: [[1114, 1124, 2.4, 2.5]],
  // calea ferată îngustă Saint-Gervais – Vallorcine, după poza IGN
  sine: [[640, -1655], [600, -1604], [540, -1532], [512, -1494], [480, -1450], [442, -1391], [411, -1350], [365, -1300], [322, -1250], [288, -1202], [264, -1176], [228, -1148], [198, -1126], [180, -1100], [166, -1062], [161, -1020], [157, -985], [146, -950], [125, -914], [100, -880], [75, -842], [50, -801], [0, -714], [-50, -640], [-87, -572], [-112, -536], [-150, -471], [-200, -391], [-250, -327], [-300, -265], [-350, -203], [-380, -160], [-395, -110], [-403, -50], [-415, 0], [-425, 60]],
  sus: [[-60, 4300, 1]], lanturi: [], periculoase: [], hauri: [], stanci: STANCI, marcaje: [], pereti: [], arbori: [],
  codru: [[931, 1046, 3], [2396, 2566, 4], [2586, 2886, 4]],
  stalpi: [[455, -1.7, [["Col des Montets", "", 0], ["Vallorcine", "", 180]]], [2372, 2.2, [["Col des Montets", "", 0]]], [3936, 2.4, [["Vallorcine", "", 180]]], [4228, 3.6, [["La Flégère", "", 0], ["Vallorcine", "", 180]]]],
  felinare: [[206, 324, 38, -3.6], [2326, 2328, 9, -3.4]],
  fete: [[1126, 1176, 1, 4, "pamant", 0.45], [1126, 1176, -3, -1, "pamant", 0.4], [921, 1046, -5, 3, "pamant", 0.45], [2606, 2886, -2, 2, "pamant", 0.35], [2976, 3006, 0.8, 5, "grohotis", 0.6], [462, 506, -14, -4, "grohotis", 0.8]],
  plante: [[462, 518, "brusture", 1.1, 1.4, 3], [696, 806, "zburatoare", 1.2, 1.4, 4], [1718, 1776, "brusture", 0.5, -5, -1.2], [1776, 2066, "zburatoare", 1.1, -8, -2], [2270, 2366, "zburatoare", 1, 2.4, 4.5], [2116, 2266, "brusture", 0.5, -4.5, -2.2], [2396, 2706, "brusture", 0.35, 1.4, 5], [2706, 2896, "feriga", 0.8, -6, -1.4], [2906, 3106, "zburatoare", 0.6, 1.2, 4.5], [3118, 3246, "brusture", 0.8, -5, -1.8], [3006, 3116, "feriga", 0.5, -4, -1.2], [3821, 3936, "zburatoare", 1, 1.3, 5]],
  fiare: [], scari: [], busteni: [[2394, 3.5, 25, 5, 0.14]], cioturi: [[1996, 4.5, 0.3, 0.6], [2694, 2.6, 0.35, 0.8]], radacini: [[931, 1046, 22], [2406, 2566, 24], [2606, 2886, 50]],
  iarba: [[-40, 60, 0.35, 0, 0], [60, 134, 0.7, 0.1, 0], [134, 254, 0.35, 0, 0], [254, 446, 0.35, 0.05, 0], [446, 801, 0.7, 0.2, 0.1], [801, 1056, 0.6, 0.05, 0], [1056, 1176, 0.6, 0.1, 0.05], [1176, 1676, 0.5, 0.2, 0.05], [1676, 2096, 0.8, 0.3, 0.1], [2096, 2366, 0.6, 0.15, 0.1], [2366, 2896, 0.5, 0.05, 0], [2896, 3246, 0.7, 0.2, 0.1], [3246, 3816, 0.6, 0.2, 0.05], [3816, 3942, 0.7, 0.2, 0], [3942, 4268, 0.5, 0.05, 0]],
};
export default sectiunea;
