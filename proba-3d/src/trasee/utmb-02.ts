// UTMB, secțiunea 02: Les Houches – Col de Voza. Metrii sunt de la biserica din Les Houches (s = 0) până la răscrucea din Col de Voza.
// Linia e refăcută față de schiță (vezi date/utmb-02.py): parcarea, pasajul și serpentinele din pădure, apoi drumul prin Les Chavants. Ancorele sunt repere văzute și în film, și în relief.
// Lateralul e în metri de la mijlocul drumului: + spre munte, − spre vale; care e muntele spune `sus`, după film.
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [
  [2459, -230], [2562, 25], [2634, 253], [2778, 735], [2832, 868], [2908, 1045], [2922, 1073], [2930, 1096], [3020, 1235], [3100, 1325], [3148, 1388], [3228, 1491], [3280, 1542], [3342, 1646],
  [3462, 1830], [3508, 1930], [3522, 1970], [3558, 2070], [3611, 2178], [3650, 2272], [3677, 2300], [3713, 2344], [3766, 2407], [3820, 2510], [3870, 2600], [3898, 2680], [3966, 2790], [4140, 2975],
  [4320, 3175], [4460, 3458], [4680, 3655], [4860, 3835], [5040, 4055], [5262, 4283], [5400, 4535], [5580, 4835], [5760, 5135], [5858, 5330],
];
const asfalt = { pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 }, drum = { pietris: 0.4, bolovani: 0.05, stanca: 0, mal: 0.3 };
const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 6.6, ...asfalt }, // strada mare din Les Houches
  { de: 244, lat: 8.8, ...asfalt }, // podul peste Nant Noir
  { de: 268, lat: 6.6, ...asfalt },
  { de: 726, lat: 8.8, ...asfalt }, // podul cu flori
  { de: 776, lat: 6.6, ...asfalt },
  { de: 812, lat: 6, ...asfalt }, // parcarea
  { de: 864, lat: 2.6, ...drum, mal: 0.2 }, // rampa de pietriș de pe marginea ei
  { de: 925, lat: 5, ...drum, mal: 0.1 },
  { de: 985, lat: 1.2, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.1 },
  { de: 1005, lat: 2.8, ...drum, mal: 0.1 },
  { de: 1040, lat: 3.6, ...asfalt }, // aleea, pasajul
  { de: 1094, lat: 4.5, pietris: 0.5, bolovani: 0.05, stanca: 0, mal: 0.1 },
  { de: 1108, lat: 3.4, ...asfalt, mal: 0.3 }, // drumul îngust prin pădure
  { de: 1355, lat: 2.6, ...drum }, // serpentinele de pietriș
  { de: 1385, lat: 3, ...drum, mal: 0.4 },
  { de: 1648, lat: 1.1, pietris: 0.5, bolovani: 0.1, stanca: 0, mal: 0.1 }, // prin fâneață
  { de: 1700, lat: 2.4, ...drum, mal: 0.1 },
  { de: 1786, lat: 2.6, pietris: 0.5, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.45 },
  { de: 1826, lat: 4.8, ...asfalt }, // drumul spre Les Chavants
  { de: 2272, lat: 0.9, pietris: 0.12, bolovani: 0.1, stanca: 0, mal: 0.2 }, // scurtătura
  { de: 2296, lat: 3, ...asfalt },
  { de: 2316, lat: 2.8, ...drum, mal: 0.2 }, // aleea de sub zid
  { de: 2360, lat: 0.9, pietris: 0.4, bolovani: 0.25, stanca: 0.05, mal: 0.2 }, // pe lângă casă, cu mână curentă
  { de: 2406, lat: 5.4, ...asfalt }, // drumul prin sat
  { de: 2522, lat: 4.5, pietris: 0.45, bolovani: 0.03, stanca: 0, mal: 0.1 },
  { de: 2690, lat: 4, ...drum, mal: 0.2 }, // drumul de pietriș până sus
  { de: 2760, lat: 3.2, ...drum },
  { de: 3330, lat: 3, ...drum, mal: 0.2 },
  { de: 3560, lat: 3.2, ...drum },
  { de: 4200, lat: 3.6, ...drum, bolovani: 0.09 },
  { de: 4430, lat: 4, ...drum, mal: 0.15 },
  { de: 4800, lat: 3.6, ...drum },
  { de: 5105, lat: 2.6, ...drum, mal: 0.15 },
  { de: 5300, lat: 3.2, ...drum, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, 814, 6.6, "asfalt"], [241, 269, 8.8, "asfalt"], [723, 777, 8.8, "asfalt"], [814, 866, 6, "asfalt"], [1044, 1096, 3.6, "asfalt"], [1108, 1357, 3.4, "asfalt"], [1828, 2274, 4.8, "asfalt"], [2296, 2318, 3, "asfalt"], [2406, 2524, 5.4, "asfalt"]];
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Les Houches" }, { s: 735, nume: "Podul de la ieșirea din sat" }, { s: 1071, nume: "Pasajul pe sub șosea" }, { s: 1646, nume: "Fâneața de sus" }, { s: 1930, nume: "Podul peste pârâu" }, { s: 2440, nume: "Les Chavants" }, { s: 2690, nume: "Telescaunul din Les Chavants" }, { s: 3470, nume: "Casele din poiană" }, { s: 4283, nume: "Cabana de pe pârtie" }, { s: 5110, nume: "Ieșirea din pădure" }, { s: 5330, nume: "Col de Voza" }];

const sectiunea: Reteta = {
  id: "utmb-02", nume: "UTMB 2: Les Houches – Col de Voza", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 2",
  sensuri: [
    { nume: "Spre Col de Voza", verb: "Spre Col de Voza", bucata: "De la Les Houches la Col de Voza", capat: "Ai ajuns la Col de Voza", rest: "Aici se termină secțiunea 2." },
    { nume: "Spre Les Houches", verb: "Spre Les Houches", bucata: "De la Col de Voza la Les Houches", capat: "Ai ajuns la Les Houches", rest: "Aici începe secțiunea 2." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 5330, privire: [0, 0, 0], motor: 2, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 0.7, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, inierbat: 0.5, foioase: 160, brauriZare: true,
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  sus: [[-40, 1491, 1], [1491, 1542, -1], [1542, 2178, 1], [2178, 2296, -1], [2296, 2345, 1], [2345, 2600, -1], [2600, 2812, 1], [2812, 3005, -1], [3005, 3085, 1], [3085, 3365, -1], [3365, 3552, 1], [3552, 3640, -1], [3640, 3682, 1], [3682, 5370, -1]],
  pasaje: [[1072, 1091, 4.4, 3]],
  curti: [
    [-40, 238, -6.2, -3.3, "asfalt"], [60, 235, -11, -6.2, "pavaj"], [55, 240, 3.3, 8, "asfalt"], [272, 718, -5.4, -3.3, "asfalt"], [778, 780, -5, -3.3, "asfalt"], [470, 560, -14, -5.4, "asfalt"], [572, 640, 3.3, 7, "asfalt"], [776, 812, 3.3, 6, "asfalt"],
    [774, 812, -6, -3.3, "asfalt"], [812, 864, -24, 7, "asfalt"], [925, 985, -4, 5, "pietris"], [1094, 1108, -7, 4, "pietris"], [1834, 1850, -5, 6, "asfalt"], [2062, 2082, -8, 5, "asfalt"], [2166, 2184, -9, 9, "asfalt"],
    [2292, 2304, -8, 8, "asfalt"], [2306, 2346, -11, -5.5, "asfalt"], [2404, 2412, -4, 1, "asfalt"], [2500, 2524, -7, 7, "asfalt"], [2530, 2560, 2, 9, "pietris"], [2560, 2640, -16, 8, "pietris"], [2640, 2712, -8, 5, "pietris"], [3462, 3486, -9, 3, "pietris"], [4270, 4320, -4, 6, "pietris"], [4440, 4490, -4, 9, "pietris"], [5312, 5334, -8, -1.4, "pietris"],
  ],
  linii: [[-40, 60, 0, true], [240, 725, 0, true], [775, 810, 0, true], [240, 725, -3.15, false], [1950, 1990, 0, false], [2140, 2200, 0, true], [2412, 2490, 0, true]],
  imprejmuiri: [
    [22, 100, -6.4, 1, "metal"], [242, 268, -4.2, 1, "metal"], [270, 330, -5.6, 1, "metal"], [244, 266, 4.2, 1, "metal"], [726, 775, 4.2, 1, "metal"], [726, 775, -4.2, 1, "metal"], [268, 330, 4.2, 0.9, "zid"], [330, 395, 4.3, 1.1, "zid"], [405, 480, 4.2, 0.8, "zid"], [480, 528, 4.3, 1.7, "zid"], [355, 392, -6.4, 2.6, "viu"], [640, 676, 4.1, 2.4, "beton"], [644, 676, 4.6, 3.5, "lemn"], [694, 722, 4.6, 1.6, "zid"],
    [872, 925, 4.5, 1, "lemn"], [1250, 1322, -2.3, 0.75, "lemn"], [1322, 1340, -2.4, 0.9, "lemn"], [1366, 1382, -2.2, 1.4, "viu"],
    [1782, 1802, 2.6, 1.3, "zid"], [1802, 1816, 2.8, 2.2, "viu"], [1780, 1796, -2.8, 1.1, "viu"], [1826, 1846, 3.1, 1, "beton"], [1856, 1888, -3, 0.75, "lemn"], [1890, 1923, -3, 0.75, "glisiera"], [1912, 1946, 3, 1, "lemn"], [1924, 1956, -3.2, 1, "lemn"],
    [1984, 2004, 3.4, 1.1, "zid"], [2006, 2026, 3.6, 1, "lemn"], [2020, 2046, 4.4, 1.5, "viu"], [2084, 2116, -3.6, 1.7, "viu"], [2136, 2166, 3.6, 1.5, "viu"], [2150, 2174, -3.2, 0.8, "lemn"], [2184, 2268, -3.7, 1.7, "viu"], [2206, 2252, -3.2, 1, "lemn"], [2186, 2246, 3.6, 0.6, "zid"], [2200, 2244, 8.5, 1, "lemn"],
    [2312, 2338, 2.1, 1.6, "zid"], [2306, 2352, -2.2, 0.9, "metal"], [2366, 2404, -0.9, 0.95, "metal"], [2534, 2556, -3.6, 1.9, "viu"], [2520, 2532, -3.4, 1, "lemn"], [3492, 3550, -3, 0.9, "sarma"], [3690, 3815, -2.8, 0.9, "sarma"], [3885, 4100, -2.7, 0.9, "sarma"], [4600, 4700, -3, 0.9, "sarma"], [5130, 5290, -2.6, 0.8, "sarma"],
  ],
  // casele din prima linie, după film; restul rămân cum le ghicește harta
  caseAltfel: [
    [0, { pereti: "gri", acoperis: "ardezie" }], [28, { fel: -1 }], [25, { etaje: 3, pereti: "lemn" }], [29, { etaje: 2, pereti: "piatra" }], [8, { etaje: 2, pereti: "lemn" }], [1, { etaje: 4, pereti: "alb", acoperis: "ardezie" }], [147, { etaje: 2, pereti: "gri", acoperis: "tabla" }], [3, { etaje: 2, pereti: "piatra" }], [41, { etaje: 1, pereti: "lemn" }],
    [20, { etaje: 3, pereti: "lemn", acoperis: "maro" }], [2, { etaje: 4, pereti: "roz", acoperis: "maro" }], [15, { etaje: 3, pereti: "crem", acoperis: "maro" }], [16, { etaje: 5, pereti: "alb", acoperis: "ardezie" }], [12, { etaje: 2, pereti: "crem", acoperis: "maro" }], [7, { fel: -1 }], [35, { etaje: 2, pereti: "alb" }], [38, { fel: -1 }], [40, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }],
    [156, { etaje: 3, pereti: "lemn", acoperis: "maro" }], [70, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [72, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [68, { etaje: 5, pereti: "alb", acoperis: "ardezie" }], [61, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [79, { etaje: 2, pereti: "alb", acoperis: "ardezie" }], [66, { etaje: 4, pereti: "piatra", acoperis: "maro" }],
    [73, { fel: -1 }], [45, { fel: -1 }], [65, { etaje: 1, pereti: "lemn", acoperis: "rosu" }], [49, { etaje: 1, pereti: "lemn", acoperis: "rosu" }], [64, { etaje: 3, pereti: "crem", acoperis: "maro" }], [136, { fel: -1 }], [51, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [74, { etaje: 2, pereti: "lemn" }], [85, { etaje: 1, fel: 0, pereti: "alb", acoperis: "maro" }], [58, { fel: -1 }], [142, { fel: -1 }],
    [48, { etaje: 3, pereti: "lemn", acoperis: "maro" }], [77, { etaje: 4, pereti: "lemn", acoperis: "maro" }], [95, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [97, { etaje: 1, pereti: "alb", acoperis: "maro" }], [87, { etaje: 1, fel: 0, pereti: "crem", acoperis: "ardezie" }],
    [109, { etaje: 2, pereti: "alb", acoperis: "maro" }], [116, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [108, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [121, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [160, { fel: -1 }],
    [168, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [172, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [173, { etaje: 1, pereti: "lemn" }], [175, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [174, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [164, { etaje: 1, pereti: "piatra", acoperis: "maro" }], [169, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [166, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [167, { etaje: 4, pereti: "alb", acoperis: "maro" }], [176, { etaje: 1, pereti: "lemn", acoperis: "maro" }],
  ],
  // satul Les Chavants și casa galbenă din pădure nu sunt în datele secțiunii: puse după film, pe platformele care se văd în relief
  casePuse: [
    [1330, -7.8, 15, 9, 3, "crem"], [1368, -11, 9, 8, 2, "lemn"], [2108, 21, 15, 10, 2, "lemn"], [2132, 24, 13, 10, 2, "lemn"], [2080, -17, 11, 9, 2, "lemn"], [2196, 17, 11, 10, 2, "crem"], [2226, 19, 13, 10, 2, "alb"], [2253, 13, 8, 6, 1, "lemn"], [2284, 11, 8, 6, 1, "lemn"], [2372, -7.2, 11, 8, 2, "lemn"],
    [2424, 26, 13, 11, 2, "lemn"], [2450, 25, 12, 10, 2, "lemn"], [2466, -14, 10, 9, 2, "alb"], [2486, 32, 13, 11, 2, "lemn"], [2492, -21, 12, 10, 3, "lemn"], [2512, 16, 20, 11, 3, "alb"], [2688, 19, 15, 7, 1, "gri"], [4296, -10, 11, 7, 1, "lemn"], [4452, 17, 9, 5, 1, "lemn"], [4476, 20, 7, 4, 1, "lemn"],
  ],
  felinare: [[60, 240, 45, -6.4], [300, 700, 50, -5.8], [1846, 1846, 1, -3.4], [2236, 2236, 1, -4.6], [2300, 2300, 1, 5], [2418, 2418, 1, 3.6]],
  // tunurile de zăpadă și stâlpii subțiri de pe pârtie
  jaloane: [[1705, 7, 7], [2650, 5, 5], [3755, -8, 6], [3985, -7, 7], [4098, -5, 7], [4600, 6, 7], [4672, 7, 7], [4918, 5, 7], [5015, 6, 6]],
  lanturi: [], periculoase: [], hauri: [], pereti: [], fiare: [], scari: [], radacini: [], marcaje: [],
  stanci: [[1232, 5, 1.6, 1, 2.2, 0.3, "muschi"], [1246, 5.4, 1.4, 0.9, 1.8, 0.3, "muschi"], [2322, 5, 1.6, 0.9, 1.8, 0.3], [568, 6, 1.2, 0.7, 1.6, 0.2], [4322, 4, 0.8, 0.5, 1, 0.2]],
  stalpi: [[1848, -3.8, [["Col de Voza", "", 0.1]], "lemn"], [2272, 1.6, [["Col de Voza", "", 0.6]], "lemn"], [2690, 3.4, [["Col de Voza", "", 0]], "lemn"], [5326, 2.6, [["Col de Voza", "1653 m", 1.4], ["Le Délevret", "", 0.4], ["Bellevue", "", 3.1]], "lemn"]],
  arbori: [
    [2012, -4.6, 9], [2020, -4.4, 10], [2028, -4.6, 9], [2036, -4.4, 11], [2044, -4.6, 9], [2052, -4.6, 10], [2120, -4.6, 10], [2127, -4.8, 11], [2134, -4.6, 9], [2126, 11, 9], [2280, -3.2, 12], [2286, 3.4, 11], [2290, -3.4, 13], [2330, -4.4, 6], [2392, -3, 11], [2398, -3.2, 12], [2388, 3.4, 9], [2420, -5, 9], [2428, -5.4, 11], [2434, -6, 10],
    [4300, -14, 9], [5146, 24, 9], [5196, -9, 13], [5236, 30, 10], [5262, -19, 14], [5272, -22, 12], [5284, 34, 9],
  ],
  codru: [[1125, 1318, 1.6], [1392, 1640, 1.6], [2800, 3130, 1.8], [3170, 3320, 1.3], [3566, 3672, 1.6], [3832, 3878, 1.6], [4122, 4192, 1.5], [5040, 5098, 1.8]],
  // sub copaci e verde: urzici, ferigi, brusturi până în marginea drumului
  fete: [[1100, 1350, -24, 24, "iarba", 0.95], [1350, 1660, -24, 24, "iarba", 0.95], [1840, 2300, -24, 24, "iarba", 1], [2300, 2450, -24, 24, "iarba", 1], [2780, 3370, -24, 24, "iarba", 0.9], [3540, 3900, -24, 24, "iarba", 0.9], [3900, 4250, -24, 24, "iarba", 1], [4500, 5120, -24, 24, "iarba", 0.95], [265, 560, 3, 24, "iarba", 1], [1868, 1906, 3, 8, "grohotis", 0.7], [4842, 4872, 5, 12, "pamant", 0.7], [4205, 4270, 2.4, 3.4, "pamant", 0.8], [3890, 3930, 2.2, 5, "pamant", 0.7]],
  plante: [
    [1110, 1350, "brusture", 2.5, 2.2, 6], [1110, 1350, "feriga", 1.6, 2.6, 9], [1110, 1350, "feriga", 1.5, -6, -2.1], [1350, 1650, "brusture", 2.4, -6, -1.8], [1350, 1650, "feriga", 2, 1.9, 8], [1350, 1650, "feriga", 1.6, 1.8, 5], [2355, 2404, "zburatoare", 3, -3, -1.1], [2355, 2404, "feriga", 2.5, 0.8, 3], [2275, 2294, "feriga", 2.5, -3, -0.9],
    [2800, 3340, "brusture", 2.6, 2, 6.5], [2800, 3340, "feriga", 2, 2.4, 9], [2800, 3340, "feriga", 1.4, -5, -1.9], [3560, 3680, "brusture", 2.6, 2, 6], [3560, 3680, "feriga", 2, -5, -1.9], [3690, 4260, "feriga", 1, 2.2, 6], [4110, 4200, "brusture", 2.6, 2.1, 7], [4740, 5105, "feriga", 1.6, 2.2, 6], [4740, 5105, "brusture", 1.4, -5, -2.2], [2712, 2790, "zburatoare", 0.4, 2.2, 5],
  ],
  busteni: [[1222, 9, 30, 9, 0.12], [1228, 12, 70, 8, 0.1], [3148, 6, 60, 7, 0.14], [3505, 5, 75, 8, 0.12]], cioturi: [[1165, 4.4, 0.3, 1.6], [2382, 2.6, 0.2, 1.4]],
  iarba: [
    [-40, 262, 0.3, 0, 0], [262, 730, 0.5, 0, 0], [774, 866, 0.35, 0, 0], [866, 1040, 0.9, 0.01, 0.01], [1040, 1110, 0.6, 0, 0], [1110, 1350, 0.8, 0.01, 0.05], [1350, 1650, 0.8, 0.02, 0.03], [1650, 1790, 0.8, 0.02, 0.02], [1790, 2272, 0.55, 0.02, 0.01], [2272, 2404, 0.9, 0.04, 0.03], [2404, 2700, 0.35, 0.02, 0],
    [2700, 2790, 0.6, 0.02, 0.02], [2790, 3340, 0.9, 0.03, 0.05], [3340, 3560, 0.6, 0.03, 0.02], [3560, 3690, 0.9, 0.03, 0.04], [3690, 4270, 0.7, 0.04, 0.03], [4270, 4480, 0.6, 0.05, 0.03], [4480, 5110, 0.75, 0.05, 0.03], [5110, 5370, 0.65, 0.07, 0.07],
  ],
};
export default sectiunea;
