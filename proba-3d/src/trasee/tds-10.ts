// TDS, secțiunea 10: Bourg-Saint-Maurice – Fort de la Platte. Metrii sunt de la capătul de est al străzii Grande Rue (s = 0). Secunda din film ↔ metrul: în oraș și în La Rosière după repere, mai sus după altitudinea scrisă pe imagine.
// Aici toate lateralele se scriu cu + la stânga mersului (spre fort) și − la dreapta; `pe` le trece în „+ spre munte, − spre vale”, cum le vrea motorul.
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [
  [25995, -12], [26002, 0], [26072, 235], [26085, 262], [26107, 302], [26123, 328], [26150, 362], [26180, 440], [26200, 475], [26214, 500], [26235, 540], [26296, 640], [26340, 703], [26366, 745], [26378, 770], [26402, 803], [26450, 848], [26486, 885], [26508, 935], [26531, 970], [26546, 1000], [26574, 1020], [26584, 1042], [26600, 1075], [26656, 1148], [26701, 1160], [26750, 1212], [26800, 1256],
  [26860, 1322], [26890, 1344], [26920, 1379], [26965, 1440], [27010, 1502], [27040, 1525], [27100, 1608], [27160, 1674], [27214, 1720], [27280, 1780], [27340, 1885], [27356, 1916], [27400, 1948], [27460, 2003], [27520, 2081], [27580, 2166], [27640, 2225], [27700, 2289], [27760, 2336], [27820, 2374], [27880, 2415], [27940, 2490], [28000, 2570], [28060, 2637], [28120, 2688], [28180, 2734], [28240, 2784], [28300, 2826], [28360, 2878], [28420, 2933], [28480, 3005], [28540, 3055], [28594, 3112],
  [28660, 3213], [28720, 3267], [28780, 3324], [28840, 3377], [28900, 3433], [28960, 3485], [29020, 3525], [29034, 3548], [29080, 3619], [29140, 3671], [29200, 3737], [29260, 3800], [29320, 3871], [29380, 3929], [29440, 4016], [29500, 4062], [29560, 4113], [29620, 4201], [29680, 4250], [29740, 4320], [29800, 4393], [29860, 4445], [29920, 4517], [29980, 4582], [30040, 4641], [30100, 4694], [30160, 4745], [30220, 4789], [30280, 4835], [30340, 4885], [30400, 4946], [30460, 4992], [30520, 5037], [30580, 5102], [30640, 5149], [30672, 5172], [30700, 5205],
];
/** unde e muntele: +1 = la stânga mersului */
const SUS: Reteta["sus"] = [[-60, 744, 1], [744, 1080, -1], [1080, 1162, 1], [1162, 1280, -1], [1280, 1444, 1], [1444, 1608, -1], [1608, 1716, 1], [1716, 1788, -1], [1788, 2134, 1], [2134, 2198, -1], [2198, 2228, 1], [2228, 2472, -1], [2472, 2636, 1], [2636, 2734, -1], [2734, 3202, 1], [3202, 3304, -1], [3304, 3502, 1], [3502, 3560, -1], [3560, 3648, 1], [3648, 3786, -1], [3786, 3946, 1], [3946, 4092, -1], [4092, 4250, 1], [4250, 4318, -1], [4318, 4450, 1], [4450, 4528, -1], [4528, 4574, 1], [4574, 4638, -1], [4638, 4666, 1], [4666, 4842, -1], [4842, 4916, 1], [4916, 5260, -1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s < b)?.[2] ?? 1;
/** din „la stânga (+) sau la dreapta (−) mersului” în „spre munte sau spre vale” */
const pe = (s: number, d: number) => d * semn(s);
const lat2 = (s: number, a: number, b: number): [number, number] => { const [u, v] = [pe(s, a), pe(s, b)]; return [Math.min(u, v), Math.max(u, v)]; };
/** O fâșie care trece prin locuri unde muntele schimbă partea: o taie la fiecare schimbare. */
const taie = (a: number, b: number): [number, number][] => SUS.filter(([u, v]) => v > a && u < b).map(([u, v]) => [Math.max(a, u), Math.min(b, v)]);
/** sorți care ies mereu la fel */
let samanta = 10; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 5, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // piața, apoi strada pietonală
  { de: 234, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // piațeta bisericii
  { de: 322, lat: 4.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // drumul dintre ziduri
  { de: 446, lat: 1.8, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0 },
  { de: 476, lat: 3, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // platforma asfaltată
  { de: 506, lat: 1.2, pietris: 0.75, bolovani: 0.05, stanca: 0, mal: 0.05 }, // poteca de pietriș de lângă sală
  { de: 600, lat: 1.9, pietris: 0.7, bolovani: 0.08, stanca: 0, mal: 0.05, verde: 0.3 },
  { de: 630, lat: 2.2, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // trecerea peste stradă și aleea dintre garduri vii
  { de: 702, lat: 1.2, pietris: 0.3, bolovani: 0.05, stanca: 0, mal: 0, verde: 0.45 }, // pe lângă pajiște
  { de: 764, lat: 1.2, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // treptele
  { de: 794, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 806, lat: 1.9, pietris: 0.2, bolovani: 0.05, stanca: 0, mal: 0, verde: 0.7 }, // două făgașe în iarbă
  { de: 846, lat: 0.9, pietris: 0.15, bolovani: 0.1, stanca: 0, mal: 0.1 },
  { de: 892, lat: 3.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // drumul de lângă hambar
  { de: 937, lat: 0.8, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0, verde: 0.35 }, // pe lângă zid
  { de: 972, lat: 1, pietris: 0.1, bolovani: 0.05, stanca: 0, mal: 0, verde: 0.6 },
  { de: 991, lat: 1.8, pietris: 0.3, bolovani: 0, stanca: 0, mal: 0 }, // pasajul
  { de: 1006, lat: 2.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // aleea din La Rosière
  { de: 1048, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 1070, lat: 0.9, pietris: 0.1, bolovani: 0.05, stanca: 0, mal: 0.05, verde: 0.55 }, // malul de vest al pârâului
  { de: 1106, lat: 1.1, pietris: 0.15, bolovani: 0.08, stanca: 0, mal: 0.1 }, // pământ gol, pe sub copaci
  { de: 1152, lat: 0.6, pietris: 0.3, bolovani: 0.5, stanca: 0, mal: 0 }, // vadul
  { de: 1167, lat: 2, pietris: 0.7, bolovani: 0.12, stanca: 0, mal: 0.1, verde: 0.3 }, // drumeagul de pe malul celălalt
  { de: 1194, lat: 0.9, pietris: 0.45, bolovani: 0.08, stanca: 0, mal: 0.1 },
  { de: 1236, lat: 0.9, pietris: 0.3, bolovani: 0.35, stanca: 0, mal: 0.6 }, // malul spălat de ape
  { de: 1258, lat: 0.9, pietris: 0.4, bolovani: 0.7, stanca: 0.05, mal: 0.4 }, // coturile pietroase
  { de: 1316, lat: 0.7, pietris: 0.3, bolovani: 0.4, stanca: 0, mal: 0.3 }, // coasta de iarbă
  { de: 1444, lat: 0.65, pietris: 0.2, bolovani: 0.2, stanca: 0, mal: 0.3 }, // balconul
  { de: 1606, lat: 0.8, pietris: 0.3, bolovani: 0.5, stanca: 0.12, mal: 0.4 }, // pădurea de foioase
  { de: 1664, lat: 0.8, pietris: 0.25, bolovani: 0.4, stanca: 0, mal: 0.4 },
  { de: 1790, lat: 0.9, pietris: 0.4, bolovani: 0.55, stanca: 0, mal: 0.3 },
  { de: 1862, lat: 1.8, pietris: 0.2, bolovani: 0.05, stanca: 0, mal: 0, verde: 0.4 },
  { de: 1880, lat: 2.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // drumul din Le Replatet
  { de: 1915, lat: 0.7, pietris: 0.2, bolovani: 0.3, stanca: 0, mal: 0.25 },
  { de: 2126, lat: 0.6, pietris: 0.3, bolovani: 0.35, stanca: 0, mal: 0.35 }, // coturile strânse din coasta uscată
  { de: 2310, lat: 0.75, pietris: 0.2, bolovani: 0.25, stanca: 0, mal: 0.35 },
  { de: 2480, lat: 0.8, pietris: 0.12, bolovani: 0.25, stanca: 0, mal: 0.45 }, // pe sub molizi
  { de: 2636, lat: 0.8, pietris: 0.2, bolovani: 0.4, stanca: 0.12, mal: 0.4 },
  { de: 2740, lat: 0.8, pietris: 0.25, bolovani: 0.45, stanca: 0.18, mal: 0.3 }, // printre lespezi
  { de: 2866, lat: 0.65, pietris: 0.15, bolovani: 0.2, stanca: 0, mal: 0.25 },
  { de: 3006, lat: 0.7, pietris: 0.2, bolovani: 0.3, stanca: 0.18, mal: 0.25 },
  { de: 3046, lat: 0.6, pietris: 0.12, bolovani: 0.15, stanca: 0, mal: 0.25 },
  { de: 3112, lat: 1.2, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // peste drum
  { de: 3118, lat: 0.6, pietris: 0.15, bolovani: 0.2, stanca: 0, mal: 0.3 },
  { de: 3382, lat: 0.6, pietris: 0.12, bolovani: 0.15, stanca: 0, mal: 0.25 },
  { de: 3484, lat: 0.8, pietris: 0.3, bolovani: 0.4, stanca: 0.35, mal: 0.1 }, // pragurile de stâncă
  { de: 3516, lat: 0.7, pietris: 0.25, bolovani: 0.15, stanca: 0, mal: 0.05 }, // pe marginea șanțului
  { de: 3558, lat: 0.5, pietris: 0.1, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 3700, lat: 0.5, pietris: 0.08, bolovani: 0.08, stanca: 0, mal: 0.35 }, // pajiștile
  { de: 4110, lat: 0.5, pietris: 0.08, bolovani: 0.05, stanca: 0, mal: 0.35 },
  { de: 4650, lat: 0.55, pietris: 0.1, bolovani: 0.06, stanca: 0, mal: 0.3 }, // creasta înierbată
  { de: 5164, lat: 0.4, pietris: 0.05, bolovani: 0.05, stanca: 0, mal: 0.15, verde: 0.3 }, // pe sub zidul fortului
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-60, 236, 5, "pavaj"], [236, 272, 4, "pavaj"], [272, 446, 4.4, "asfalt"], [446, 476, 1.8, "pavaj"], [476, 505, 3, "asfalt"], [630, 700, 2.2, "asfalt"], [764, 794, 1.2, "beton"], [794, 805, 4, "asfalt"], [892, 936, 3.4, "asfalt"], [1006, 1048, 2.6, "asfalt"], [1048, 1069, 4, "asfalt"], [1880, 1914, 2.8, "asfalt"], [3109, 3116, 4, "asfalt"]];
/** piața, marginile străzii, parcări */
const CURTI: Reteta["curti"] = ([
  [-60, 4, -8, 22, "pavaj"], [4, 236, -5, -2.4, "pavaj"], [4, 236, 2.4, 5.4, "pavaj"], [236, 268, -11, -1.9, "pavaj"], [236, 272, 1.9, 9, "pavaj"],
  [272, 322, -3.8, -2.1, "asfalt"], [272, 322, 2.1, 9, "asfalt"], [478, 506, 1.4, 9, "asfalt"], [478, 506, -12, -1.4, "asfalt"], [510, 566, -16, -6, "pavaj"], [1048, 1069, 1.9, 9, "asfalt"], [1048, 1066, -5, -1.9, "asfalt"], [1862, 1882, 0.8, 4.4, "pietris"], [892, 906, -7, -1.6, "asfalt"], [3514, 3528, 0.35, 2.35, "pietris"], [3527, 3553, 0.35, 2.35, "beton"],
] as const).map(([a, b, d0, d1, fel]) => [a, b, ...lat2((a + b) / 2, d0, d1), fel]);
/** garduri și ziduri: [de la, până la, la stânga (+) sau la dreapta (−) mersului, înălțimea, felul] */
const IMPREJMUIRI: Reteta["imprejmuiri"] = ([
  // de la piațeta bisericii la sala de sport
  [240, 262, -10.5, 0.7, "zid"], [272, 318, 9.4, 1.1, "zid"], [272, 318, 9.6, 2.1, "metal"], [264, 292, -4.4, 1.6, "viu"], [320, 440, -3, 1, "zid"], [320, 354, 3, 0.9, "zid"], [324, 354, 3.7, 1.5, "sarma"], [356, 436, 3, 1.3, "zid"],
  [446, 476, 1.6, 1, "lemn"], [446, 474, 2.2, 0.8, "zid"], [448, 474, -1.7, 1.1, "viu"],
  [536, 600, 1.7, 2.2, "zid"], [540, 598, 2.6, 3.4, "viu"], [600, 630, 1.9, 1.2, "zid"], [604, 630, 2.7, 1.9, "viu"], [602, 630, -2, 1.7, "viu"], [626, 632, -1.8, 1, "metal"],
  [640, 698, 1.9, 1.5, "viu"], [640, 672, -1.8, 0.7, "zid"], [642, 698, -2.4, 1.7, "viu"], [704, 758, -1.9, 2.6, "viu"], [766, 794, 1.3, 1.3, "viu"], [768, 792, -1.3, 1, "metal"],
  // de la a doua stradă la La Rosière
  [808, 845, 1.9, 1.5, "sarma"], [808, 845, -1.9, 1.3, "zid"], [872, 890, -1.3, 1.1, "lemn"], [904, 934, -2.4, 0.9, "zid"], [938, 966, -1, 1.1, "zid"], [970, 988, -1.4, 0.9, "zid"],
  [1012, 1036, -1.9, 1, "lemn"], [1026, 1036, -2.3, 1.7, "viu"], [1036, 1048, 1.9, 0.9, "metal"], [1050, 1066, -5.2, 1, "zid"], [1078, 1140, -5.5, 1.1, "lemn"], [1172, 1232, 2.2, 0.9, "sarma"],
  // ziduri vechi, fără mortar
  [1796, 1852, 1.8, 0.7, "zid"], [1988, 2012, 1.4, 0.8, "zid"],
  // marginea zidită a șanțului bateriei: coboară 6 m chiar de lângă potecă, fără balustradă
  [3518, 3552, 2.5, 5.2, "zid"],
  // plasa albă a pășunii
  [4422, 4442, 1.6, 0.9, "sarma"],
  // zidul fortului
  [5180, 5246, -4.6, 6, "zid"],
] as const).map(([a, b, d, h, fel]) => [a, b, pe((a + b) / 2, d), h, fel]);

const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Bourg-Saint-Maurice" }, { s: 60, nume: "Grande Rue" }, { s: 246, nume: "Piațeta bisericii" }, { s: 330, nume: "Drumul dintre ziduri" }, { s: 510, nume: "Poteca de lângă sala de sport" }, { s: 640, nume: "Aleea dintre garduri vii" }, { s: 706, nume: "Pajiștea" }, { s: 766, nume: "Treptele" }, { s: 896, nume: "Hambarul de piatră" }, { s: 940, nume: "Pe lângă zidul vechi" }, { s: 1006, nume: "La Rosière" }, { s: 1072, nume: "Pârâul Nantet" }, { s: 1158, nume: "Vadul" },
  { s: 1260, nume: "Coturile pietroase" }, { s: 1330, nume: "Coasta de deasupra orașului" }, { s: 1450, nume: "Balconul de iarbă" }, { s: 1610, nume: "Pădurea de foioase" }, { s: 1788, nume: "Indicatorul din pădure" }, { s: 1868, nume: "Le Replatet" }, { s: 1916, nume: "Poteca de după hambar" }, { s: 2130, nume: "Coturile din coasta uscată" }, { s: 2490, nume: "Pe sub molizi" }, { s: 2745, nume: "Printre lespezi" }, { s: 2870, nume: "Poienile cu mesteceni" },
  { s: 3112, nume: "Trecerea peste drum" }, { s: 3130, nume: "Coasta verde" }, { s: 3390, nume: "Mestecenii subțiri" }, { s: 3486, nume: "Pragurile de stâncă" }, { s: 3516, nume: "Șanțul bateriei" }, { s: 3570, nume: "Pajiștile de sub fort" }, { s: 4110, nume: "Coasta cu flori" }, { s: 4655, nume: "Creasta înierbată" }, { s: 5170, nume: "Fort de la Platte" },
];

/** casele de pe hartă, după film: [numărul, ce se schimbă] */
const CASE: Reteta["caseAltfel"] = [
  // piața și Grande Rue
  [19, { etaje: 4, pereti: "roz", acoperis: "maro" }], [16, { etaje: 4, pereti: "crem", acoperis: "ardezie" }], [133, { etaje: 4, pereti: "roz", acoperis: "ardezie" }], [115, { etaje: 4, pereti: "crem" }], [193, { etaje: 2, pereti: "crem", acoperis: "ardezie" }],
  ...([[71, 4, "crem"], [219, 3, "roz"], [118, 3, "crem"], [18, 4, "roz"], [106, 3, "crem"], [64, 4, "gri"], [221, 3, "roz"], [82, 4, "crem"], [50, 3, "roz"], [268, 3, "crem"], [92, 4, "crem"], [74, 3, "piatra"], [29, 4, "roz"], [200, 3, "crem"], [167, 3, "gri"], [189, 3, "roz"], [77, 3, "crem"], [49, 4, "alb"], [65, 3, "crem"], [278, 2, "piatra"], [55, 3, "roz"], [87, 3, "crem"],
    [32, 4, "crem"], [188, 3, "roz"], [57, 4, "alb"], [45, 3, "crem"], [84, 4, "roz"], [157, 3, "piatra"], [214, 3, "crem"], [182, 3, "gri"], [116, 4, "crem"], [26, 4, "roz"], [41, 3, "crem"], [69, 4, "alb"], [35, 3, "roz"], [58, 4, "crem"], [78, 3, "piatra"], [191, 3, "crem"], [159, 3, "roz"], [123, 4, "crem"], [163, 3, "gri"], [164, 3, "roz"], [240, 2, "piatra"], [72, 3, "crem"], [73, 3, "roz"], [166, 3, "crem"],
  ] as const).map(([n, etaje, pereti], i): [number, { etaje: number; pereti: typeof pereti; acoperis: "ardezie" | "maro" }] => [n, { etaje, pereti, acoperis: i % 3 ? "ardezie" : "maro" }]),
  // biserica, clădirea de sticlă, clădirea roz cu balcon
  [229, { fel: 4, etaje: 3, pereti: "piatra", acoperis: "ardezie" }], [177, { etaje: 2, pereti: "piatra", acoperis: "ardezie" }], [7, { etaje: 2, pereti: "crem", acoperis: "ardezie" }], [39, { etaje: 2, pereti: "gri", acoperis: "tabla" }], [80, { etaje: 3, pereti: "roz", acoperis: "ardezie" }], [217, { etaje: 2, pereti: "crem", acoperis: "ardezie" }], [15, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [236, { etaje: 1, pereti: "alb", acoperis: "tabla" }], [44, { etaje: 2, pereti: "alb", acoperis: "maro" }],
  [108, { etaje: 2, pereti: "piatra", acoperis: "ardezie" }], [1, { etaje: 2, pereti: "hambar", acoperis: "tabla" }], [9, { fel: -1 }], [38, { etaje: 2, pereti: "alb", acoperis: "maro" }], [70, { etaje: 2, pereti: "crem", acoperis: "maro" }], [27, { etaje: 2, pereti: "alb", acoperis: "ardezie" }],
  [126, { etaje: 2, pereti: "crem", acoperis: "ardezie" }], [113, { etaje: 2, pereti: "alb", acoperis: "maro" }], [251, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [172, { etaje: 2, pereti: "alb", acoperis: "ardezie" }], [180, { etaje: 2, pereti: "crem", acoperis: "maro" }], [98, { etaje: 2, pereti: "alb", acoperis: "maro" }], [145, { etaje: 2, pereti: "crem", acoperis: "ardezie" }], [137, { etaje: 2, pereti: "alb", acoperis: "maro" }],
  // urcușul și La Rosière
  [234, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [224, { etaje: 1, pereti: "crem", acoperis: "ardezie" }], [244, { etaje: 1, pereti: "alb", acoperis: "ardezie" }], [93, { etaje: 2, pereti: "alb", acoperis: "ardezie" }], [105, { etaje: 2, pereti: "piatra", acoperis: "tabla" }], [266, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [165, { etaje: 2, pereti: "crem", acoperis: "ardezie" }],
  [246, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [110, { etaje: 3, pereti: "roz", acoperis: "ardezie" }], [202, { etaje: 2, pereti: "crem", acoperis: "ardezie" }], [124, { etaje: 3, pereti: "piatra", acoperis: "ardezie" }], [135, { etaje: 2, pereti: "piatra", acoperis: "tabla" }], [161, { etaje: 2, pereti: "piatra", acoperis: "ardezie" }], [238, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }],
  [249, { etaje: 1, pereti: "crem", acoperis: "ardezie" }], [263, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [245, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [206, { etaje: 2, pereti: "alb", acoperis: "ardezie" }], [114, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }],
  // Le Replatet, Le Grand Replat, bateria (pe hartă e o clădire, dar e un loc împrejmuit de ziduri) și cazarma din fort
  [59, { etaje: 3, pereti: "piatra", acoperis: "ardezie" }], [281, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [160, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [192, { etaje: 2, pereti: "piatra", acoperis: "tabla" }], [81, { etaje: 2, pereti: "piatra", acoperis: "tabla" }], [99, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [100, { etaje: 1, pereti: "piatra", acoperis: "tabla" }], [3, { fel: -1 }], [36, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }],
];

/** în coturi, din 6 în 6 m: [metrul, câți metri sunt liberi la stânga și la dreapta mersului până la cealaltă trecere a potecii] */
const LIBER: [number, number, number][] = [[1296,10,12],[1302,7.5,12],[1308,5.5,12],[1314,5.5,12],[1434,8.5,12],[1440,8.5,12],[1446,8,12],[1452,9.5,12],[1596,12,1.5],[1602,12,1],[1608,12,1],[1614,12,4.5],[1758,12,9.5],[1764,12,6.5],[1770,12,4.5],[1776,12,3],[1782,12,1.5],[1788,12,1.5],[1794,12,1.5],[1800,12,3],[1806,12,5],[1812,12,7.5],[1818,12,11],[1902,3.5,12],[1908,1,12],[1914,1,12],[1920,1.5,12],[1926,4.5,12],[2106,8,12],[2112,7.5,12],[2118,7.5,12],[2124,8,12],[2130,8,12],[2136,7.5,1],[2142,5,1],[2148,1.5,1],[2154,1.5,3.5],[2160,12,1],[2166,6.5,1],[2172,6.5,12],[2208,4.5,12],[2214,2,12],[2220,1,12],[2226,1,12],[2232,1.5,1],[2238,3.5,1],[2244,1,1.5],[2250,1,12],[2256,1,7.5],[2262,12,7.5],[2268,1.5,8.5],[2274,1,8.5],[2280,1,12],[2286,2.5,12],[2616,11,12],[2622,5.5,12],[2628,1.5,12],[2634,1,12],[2640,1,12],[2646,3.5,8.5],[2652,8.5,1.5],[2658,12,1.5],[2664,11,3.5],[2670,4,10],[2676,1,12],[2682,1,12],[2688,3,10.5],[2694,10,3],[2700,12,1],[2706,12,1],[2712,5,4],[2718,2.5,12],[2724,2.5,12],[2730,8.5,12],[2754,4.5,12],[2760,3.5,12],[2766,3.5,12],[2772,4,12],[3228,11,12],[3234,1.5,12],[3240,1,12],[3246,1,12],[3252,1.5,12],[3288,12,10.5],[3294,12,4.5],[3300,12,1],[3306,12,1],[3312,12,3],[3318,12,8],[3492,1,12],[3498,1,12],[3504,1,12],[3636,7.5,12],[3642,3,12],[3648,2,12],[3654,3.5,12],[3660,10.5,12],[3774,12,11],[3780,12,11],[3786,12,10.5],[3792,12,10.5],[4092,12,2],[4098,12,1.5],[4104,12,1.5],[4110,12,10]];
/** încape o tufă sau o piatră de raza r la d metri de potecă, fără să cadă pe trecerea de mai sus ori de mai jos? */
const incape = (s: number, d: number, r: number) => LIBER.every(([m, st, dr]) => Math.abs(m - s) > 5 || Math.abs(d) + r * 0.6 <= (d > 0 ? st : dr) || (d > 0 ? st : dr) >= 12);

/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.6]) => Array.from({ length: n }, (_, i): Reteta["stanci"][number] => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 0.8 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; })).filter(([s, l, lat]) => incape(s, l * semn(s), lat));
const STANCI: Reteta["stanci"] = camp([
  [1153, 1167, -5, 5, 34, 0.15, 0.6], [1236, 1314, -5, 5, 46, 0.15, 0.6], [1262, 1300, 1, 4, 18, 0.3, 0.8], [1330, 1440, -4, 5, 22, 0.15, 0.5], [1610, 1716, -6, 6, 34, 0.2, 0.9], [1790, 1860, -3, 3, 40, 0.15, 0.5], [1960, 2110, -5, 5, 28, 0.2, 0.8],
  [2130, 2310, -5, 6, 40, 0.15, 0.6], [2410, 2460, -8, 8, 12, 0.4, 1.2], [2636, 2660, -4, 4, 10, 0.3, 0.8], [2740, 2866, -6, 6, 40, 0.2, 0.9], [3006, 3044, -4, 4, 14, 0.2, 0.7], [3170, 3182, 1, 5, 7, 0.4, 1.1], [3484, 3514, -4, -1, 14, 0.3, 0.9],
]);
/** stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, felul] */
const AFLORIMENTE: Reteta["aflorimente"] = ([
  [1648, 3.4, 5, 2.4, 1.1], [1658, -3.2, 4, 2, 0.6], [2428, 5, 5, 3, 1.8], [2440, -5, 4, 2.4, 1.2], [2646, 3, 3, 1.8, 0.8], [2750, 3.2, 5, 2.4, 1], [2772, -3.4, 5, 2.4, 0.8], [2794, 4, 6, 3, 1.3], [2818, 3.2, 4, 2.2, 0.8], [2838, -3, 4, 2, 0.6], [3022, 2.8, 4, 2, 0.6], [3176, 3.6, 5, 2.4, 1.2], [3320, 3, 6, 2, 1.9], [3492, -3, 5, 2.4, 0.8], [3504, -2.8, 5, 2.2, 0.7],
] as const).map(([s, d, lung, lat, h]) => [s, pe(s, d), lung, lat, h]);
/** Tufe de foioase: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const tufe = (l: readonly (readonly [number, number, number, number, number, number, number, number])[]) => l.flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1), d = intre(d0, d1); return [s, pe(s, Math.sign(d) * Math.max(Math.abs(d), 0.7 + r)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; })).filter(([s, l, r]) => incape(s, l * semn(s), r));
/** Cât de crescută e coasta, după film: [de la, până la, tufe la 10 m spre vale și spre munte, copaci la 10 m spre vale și spre munte]. Spre vale stau tufe și copaci lipiți de potecă, spre munte e mai mult iarbă. */
const DESIS: [number, number, number, number, number, number][] = [
  [1106, 1152, 2, 3, 1, 4], [1240, 1320, 8, 7, 4, 2.5], [1320, 1402, 7, 6, 3.5, 0.6], [1402, 1444, 4, 2, 0.6, 0], [1444, 1530, 2.4, 1.2, 0.5, 0.2], [1530, 1606, 6, 7, 1.4, 0.6], [1606, 1790, 8, 7, 4.5, 3], [1790, 1860, 9, 8, 4, 2.4],
  [1920, 2130, 5, 3, 4, 2.4], [2130, 2180, 6, 1, 3, 0.3], [2180, 2300, 5, 0.7, 2.4, 0.2], [2300, 2340, 6, 3, 3, 1.6], [2340, 2480, 8, 4, 4, 2.2], [2480, 2640, 5, 3, 3, 2], [2640, 2740, 7, 3, 4, 2], [2740, 2866, 7, 1.6, 2.6, 0.5], [2866, 3106, 6.5, 1.2, 2, 0.3],
];
const TUFE: Reteta["tufe"] = [
  ...tufe([[474, 480, -2.4, -5, 5, 0.6, 1, 1.2], [1074, 1106, 3, 8, 8, 0.7, 1.4, 1.2], [1194, 1236, -1.8, -6, 26, 0.7, 1.4, 1.2], [1168, 1194, -3, -8, 8, 0.7, 1.4, 1.2],
    [3130, 3380, -2, -10, 26, 0.5, 1.2, 0.9], [3130, 3380, 2, 10, 26, 0.5, 1.2, 0.9], [3560, 4100, -1.6, -11, 150, 0.4, 1, 0.7], [3560, 4100, 1.6, 11, 150, 0.4, 1, 0.7], [4110, 4420, -2, -12, 30, 0.35, 0.8, 0.6], [4110, 4420, 2, 12, 30, 0.35, 0.8, 0.6]]),
  ...DESIS.flatMap(([a, b, v, m]) => ([[v, -1], [m, 1]] as const).flatMap(([n, parte]) => Array.from({ length: Math.round((n * (b - a)) / 10) }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(0.8, 1.7), d = 0.7 + r * 0.85 + 8 * sort() ** 1.6; return [s, +(parte * d).toFixed(2), +r.toFixed(2), +(r * intre(1.1, 1.8)).toFixed(2)]; }))).filter(([s, l, r]) => incape(s, l * semn(s), r)),
];
/** copaci văzuți în film lângă potecă: șiruri [de la, până la, laterala de la, până la, câți, înălțimea de la, până la], apoi câte unul */
const ARBORI: Reteta["arbori"] = [
  ...DESIS.flatMap(([a, b, , , v, m]) => ([[v, -1], [m, 1]] as const).flatMap(([n, parte]) => Array.from({ length: Math.round((n * (b - a)) / 10) }, (): [number, number, number] => [Math.round(intre(a, b)), +(parte * (2 + 11 * sort() ** 1.3)).toFixed(1), +(b > 2740 ? intre(4, 8) : intre(6, 12)).toFixed(1)]))),
  ...([[1170, 1240, -4, -11, 16, 7, 13], [1076, 1150, 5, 12, 10, 7, 12], [848, 868, -3, -6, 5, 9, 14], [3384, 3480, -2, -8, 34, 4, 7]] as const).flatMap(([a, b, d0, d1, n, h0, h1]) => Array.from({ length: n }, (_, i): [number, number, number] => { const s = Math.round(a + ((i + sort()) * (b - a)) / n); return [s, pe(s, intre(d0, d1)), +intre(h0, h1).toFixed(1)]; })),
  ...([[435, 7, 17], [728, 5, 6], [-14, 6, 4], [-24, 7, 4], [250, -9, 6], [4745, 5, 5]] as const).map(([s, d, h]): [number, number, number] => [s, pe(s, d), h]),
];
/** fețe de teren: [de la, până la, laterala de la, până la, felul, cât de tare] */
const FETE: Reteta["fete"] = ([
  [1236, 1258, 0.4, 4, "pamant", 0.8], [1236, 1258, -4, -0.4, "pamant", 0.6], [1280, 1312, 0.5, 5, "grohotis", 0.3], [1060, 1236, -8, 8, "iarba", 0.8], [1640, 1662, -3, 3, "neted", 0.3], [2126, 2310, -6, 6, "pamant", 0.25], [2744, 2832, 0.4, 3, "neted", 0.3], [2744, 2832, -3, -0.4, "neted", 0.25], [2830, 3104, -12, 12, "iarba", 0.7], [3380, 3482, -12, 12, "iarba", 0.9], [3486, 3514, -3.4, 1.2, "neted", 0.6],
  [3570, 4100, -1.5, 1.5, "pamant", 0.12],
] as const).flatMap(([a, b, d0, d1, fel, tare]) => taie(a, b).map(([u, v]): Reteta["fete"][number] => [u, v, ...lat2((u + v) / 2, d0, d1), fel, tare]));
/** făgașele bătătorite de lângă potecă, pe pajiști și pe creastă */
const SANTURI: Reteta["santuri"] = [[3600, 3760, 1.1, 0.4, 0.07], [3820, 4060, -1.1, 0.4, 0.07], [4130, 4240, 1.1, 0.4, 0.07], [4460, 4620, -1.1, 0.4, 0.07], [4660, 5160, -1.15, 0.45, 0.09], [4990, 5160, 1.1, 0.45, 0.08], [4820, 5120, -2.3, 0.4, 0.08]];

const sectiunea: Reteta = {
  id: "tds-10", nume: "TDS 10: Bourg-Saint-Maurice – Fort de la Platte", descriere: "Traseul cursei TDS, secțiunea 10",
  sensuri: [
    { nume: "Spre Fort de la Platte", verb: "Spre Fort de la Platte", bucata: "De la Bourg-Saint-Maurice la Fort de la Platte", capat: "Ai ajuns la Fort de la Platte", rest: "Aici se termină secțiunea 10." },
    { nume: "Spre Bourg-Saint-Maurice", verb: "Spre Bourg-Saint-Maurice", bucata: "De la Fort de la Platte la Bourg-Saint-Maurice", capat: "Ai ajuns la Bourg-Saint-Maurice", rest: "Aici începe secțiunea 10." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 5204, privire: [0, 0, 0], motor: 3, faraArbori: [[155.8,723.7,0.4], [140.1,626.9,0.4], [180.7,589,0.4], [185.5,572.3,0.4], [147,569,0.4], [132.7,561.3,0.4], [173.4,470,0.4], [181.9,438.8,0.4], [222,355.4,0.4], [231.3,341.5,0.4], [242.8,292.2,0.4], [231.7,278.3,0.4], [228,273.6,0.4], [210.3,258.4,0.4], [154.7,104.2,0.4], [151.6,65.1,0.4], [150.8,70.5,0.4]], semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, foioase: 150, inierbat: 0.4, rauRupt: [0.6], pamantNegru: [-150, -1100],
  vreme: { toamna: 0, nori: 0, senin: 1 }, lumina: { piatra: 1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, pamantTon: [0.82, 0.83, 0.8],
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, curti: CURTI, locuri: LOCURI, sus: SUS, imprejmuiri: IMPREJMUIRI, ziduriInLung: true, caseAltfel: CASE,
  trepte: [[766, 792, 1.4], [872, 890, 1.3]], scari: [[1238, 1250]],
  // strada de la trecerea de pietoni, drumul cu ziduri, strada de lângă sală, a doua stradă și drumul de la metrul 3112, după poza aeriană
  sosele: [
    [6, [690, 894.5], [634, 936], [601.5, 964], [586, 976.5], [561, 995], [547, 1008], [525, 1025], [500, 1033], [465.6, 1042], [458, 1036], [456, 1014], [453, 980], [451.5, 950], [447, 933], [431, 937.5], [412.5, 956], [400, 967]],
    [5, [446, 931], [454, 917], [464, 903], [475, 887.5], [497, 872], [514, 862], [531, 856]],
    [6.5, [689, 1019], [666, 1064], [650, 1076.5], [619, 1082], [597, 1100]],
    [4, [420, 844.6], [393.6, 852], [375.7, 855], [358, 864], [345, 875], [340, 891], [333, 910]],
    [3, [248, 893], [234, 880], [224, 870], [204, 853.6], [190, 841]],
    [4, [-20, -120.5], [3.8, -138.6], [39.5, -155], [75, -169.5], [99, -181.4], [113, -203], [127.6, -224], [146.7, -250.5], [163, -269.5], [182, -278], [208.6, -289.8], [220.5, -300.5], [230, -327]],
  ],
  casePuse: [[552, pe(552, 24), 17, 12, 2, "alb"], [574, pe(574, 21), 14, 10, 1, "crem", 40]],
  // pajiștile de deasupra bateriei: iarbă curată, fără bolovani
  iarbaNuPiatra: [[-9, -581, 52], [-39, -562, 52], [-74, -509, 52], [-102, -511, 52], [-120, -572, 52], [-166, -612, 52], [-228, -618, 52], [-291, -615, 52], [-306, -657, 52], [-315, -719, 52], [-359, -729, 52], [-413, -736, 52], [-442, -787, 52], [-490, -826, 52], [-549, -802, 52], [-586, -816, 52], [-627, -814, 52], [-675, -857, 52], [-731, -888, 52], [-774, -927, 52], [-795, -979, 52], [-861, -984, 52], [-914, -1007, 52], [-947, -1063, 52], [-983, -1116, 52]],
  lanturi: [], periculoase: [[3515, 3552]], hauri: [[3511, 3561, 0.6, 6, 12, 0.1, "brau"]], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, tufeVerzi: true, arbori: ARBORI, codru: [[1606, 1786, 2.4], [1920, 2110, 1.8], [2350, 2480, 2], [2480, 2640, 3.2], [2640, 2740, 2.2]],
  // tamburul de piatră al bateriei, cu iarbă deasupra, și turnul de colț al fortului
  colibe: [...[146, 169, 191, 214].map((rot): [number, number, number, number, number, number] => [3544, pe(3544, 12.3), 9.6, 9.6, 6.2, rot]), [5174, pe(5174, -6.4), 5, 5, 6, 0]],
  marcaje: [], stalpi: [[1174, pe(1174, 2), [["Le Replatet", "", 0], ["La Rosière", "", 3.14]]], [1788, pe(1788, 1.3), [["Fort de la Platte", "", 0], ["Bourg-Saint-Maurice", "", 3.14]]], [1910, pe(1910, -2), [["Fort de la Platte", "", 0.6]], "lemn"], [3122, pe(3122, 1.6), [["Fort de la Platte", "", 0], ["Le Replatet", "", 3.14]], "lemn"]],
  felinare: [[20, 230, 42, pe(100, 2.9)], [650, 696, 22, pe(670, 1.5)]],
  // stâlpul mare de înaltă tensiune de deasupra balconului de iarbă
  piloni: [[1718, pe(1718, -57), 34, -54]],
  busteni: [[2215, pe(2215, 1.2), 70, 2, 0.11], [2560, pe(2560, 4), 40, 6, 0.16], [2604, pe(2604, -4.6), 70, 7, 0.15]],
  // întâi stâlpii de lemn ai liniilor din sat, apoi două cioturi
  cioturi: [[965, pe(965, -1.8), 0.11, 7], [1056, pe(1056, -4.4), 0.13, 7.5], [1172, pe(1172, 2.6), 0.11, 7], [1848, pe(1848, 3), 0.11, 7], [1860, pe(1860, -3.4), 0.11, 7], [2530, pe(2530, 3), 0.24, 0.4], [2590, pe(2590, -2.6), 0.22, 0.35]], radacini: [[1262, 1312, 8], [1612, 1716, 10], [1960, 2110, 12], [2490, 2640, 18], [2640, 2700, 9]],
  pereti: [], fiare: [], fete: FETE, santuri: SANTURI,
  plante: [[712, 760, "brusture", 0.4, ...lat2(730, 1.4, 6)], [908, 934, "zburatoare", 0.6, ...lat2(920, -5, -2.8)], [1072, 1150, "brusture", 1.2, ...lat2(1110, -3, 5)], [1170, 1236, "brusture", 0.8, ...lat2(1200, -5, -1.6)], [1606, 1786, "feriga", 0.5, -6, 6], [2350, 2480, "feriga", 0.4, -6, 6]],
  iarba: [[-60, 505, 0.25, 0.02, 0], [505, 700, 0.5, 0.08, 0.05], [700, 764, 0.95, 0.2, 0.3], [764, 890, 0.6, 0.15, 0.1], [890, 1000, 1.25, 0.25, 0.35], [1000, 1070, 0.5, 0.1, 0.05], [1070, 1240, 0.85, 0.15, 0.2], [1240, 1320, 0.5, 0.1, 0.05], [1320, 1606, 0.8, 0.25, 0.15], [1606, 1862, 0.45, 0.05, 0.05], [1862, 1960, 0.8, 0.2, 0.2], [1960, 2126, 0.5, 0.06, 0.05], [2126, 2340, 0.6, 0.15, 0.06], [2340, 2700, 0.35, 0.03, 0.02], [2700, 2866, 0.55, 0.12, 0.08], [2866, 3110, 0.75, 0.25, 0.12], [3110, 3480, 0.8, 0.35, 0.15], [3480, 3560, 0.45, 0.2, 0.05], [3560, 4110, 0.6, 0.35, 0.08], [4110, 4430, 0.65, 0.4, 0.08], [4430, 4660, 0.65, 0.75, 0.06], [4660, 5160, 0.5, 0.6, 0.05], [5160, 5300, 0.8, 0.3, 0.06]],
};
export default sectiunea;
