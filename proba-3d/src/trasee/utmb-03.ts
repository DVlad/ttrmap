// UTMB, secțiunea 03: Col de Voza – Saint-Gervais. Metrii sunt de la răscrucea din Col de Voza, unde se termină secțiunea 02 (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

// Linia diferă de cea comună în cinci locuri (vezi date/utmb-03.py), deci metrii sunt ai liniei de aici: 8324 m.

/** [secunda din film, metrul din potecă], prinse de repere: curbe, case, indicatoare, stâlpii telescaunelor, calea ferată, serpentinele */
const ANCORE: Reteta["ancore"] = [[5838, -40], [5858, 0], [6043, 218], [6103, 338], [6163, 428], [6223, 523], [6271, 566], [6403, 808], [6463, 963], [6600, 1373], [6655, 1518], [6703, 1656], [6718, 1720], [6799, 1908], [6871, 2198], [6900, 2290], [6922, 2362], [7000, 2558], [7130, 2793], [7219, 3048], [7303, 3263], [7351, 3388], [7390, 3473], [7413, 3543], [7450, 3640], [7483, 3703], [7495, 3748], [7528, 3823], [7580, 3938], [7606, 3988], [7621, 4023], [7660, 4103], [7693, 4218], [7745, 4328], [7759, 4373], [7783, 4438], [7796, 4510], [7867, 4738], [7957, 5018], [8011, 5128], [8095, 5463], [8143, 5578], [8233, 5883], [8287, 5983], [8329, 6198], [8407, 6383], [8498, 6573], [8574, 6778], [8636, 6970], [8712, 7233], [8765, 7398], [8772, 7448], [8793, 7523], [8811, 7628], [8835, 7674], [8845, 7713], [8902, 7893], [8938, 8028], [8955, 8138], [8966, 8178], [9008, 8288], [9021, 8324]];
const BUCATI: Reteta["bucati"] = [
  // drumul larg de la Col de Voza, pietriș cenușiu mărunt
  { de: -40, lat: 3.7, pietris: 0.28, bolovani: 0, stanca: 0, mal: 0.35 },
  { de: 453, lat: 3.6, pietris: 0.24, bolovani: 0, stanca: 0, mal: 0.45 },
  // prin molidiș, cu taluz spre munte
  { de: 658, lat: 3.6, pietris: 0.19, bolovani: 0, stanca: 0, mal: 0.75 },
  // lărgirea
  { de: 1353, lat: 5.6, pietris: 0.24, bolovani: 0, stanca: 0, mal: 0.4 },
  { de: 1398, lat: 3.4, pietris: 0.17, bolovani: 0, stanca: 0, mal: 0.4 },
  // La Charme: două făgașe cu iarbă la mijloc
  { de: 1738, lat: 3, pietris: 0.16, bolovani: 0, stanca: 0, mal: 0.6, verde: 0.3 },
  { de: 2208, lat: 3, pietris: 0.24, bolovani: 0, stanca: 0, mal: 0.4 },
  // pârtia: două făgașe prin iarbă
  { de: 2292, lat: 2.3, pietris: 0.05, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.65 },
  { de: 2778, lat: 2.4, pietris: 0.14, bolovani: 0, stanca: 0, mal: 0.15, verde: 0.45 },
  { de: 2858, lat: 2.3, pietris: 0.04, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.7 },
  { de: 3233, lat: 2.4, pietris: 0.16, bolovani: 0, stanca: 0, mal: 0.15, verde: 0.4 },
  { de: 3318, lat: 2.2, pietris: 0.04, bolovani: 0, stanca: 0, mal: 0.15, verde: 0.7 },
  // drumul de pe versant, spre casele de sus
  { de: 3398, lat: 2.4, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0.3, verde: 0.5 },
  { de: 3633, lat: 1, pietris: 0.05, bolovani: 0, stanca: 0, mal: 0.2, verde: 0.3 },
  { de: 3670, lat: 2.6, pietris: 0.19, bolovani: 0, stanca: 0, mal: 0.2 },
  { de: 3724, lat: 1.8, pietris: 0.02, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.9 },
  // firul de pământ prin fâneață
  { de: 3766, lat: 0.6, pietris: 0.03, bolovani: 0, stanca: 0, mal: 0.15, verde: 0.15 },
  { de: 3983, lat: 1.5, pietris: 0.07, bolovani: 0, stanca: 0, mal: 0.2, verde: 0.35 },
  { de: 4083, lat: 1.7, pietris: 0.05, bolovani: 0, stanca: 0, mal: 0.5 },
  // trecerea la nivel peste calea ferată: fără taluz
  { de: 4202, lat: 1.6, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0 },
  { de: 4223, lat: 0.8, pietris: 0.03, bolovani: 0, stanca: 0, mal: 0.4 },
  // Montivon
  { de: 4398, lat: 1.2, pietris: 0.05, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.5 },
  { de: 4454, lat: 2.8, pietris: 0.17, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.15 },
  { de: 4513, lat: 2.4, pietris: 0.09, bolovani: 0, stanca: 0, mal: 0.25, verde: 0.5 },
  // Chemin de Montivon, prin pădurea de foioase
  { de: 4748, lat: 2.9, pietris: 0.45, bolovani: 0, stanca: 0, mal: 0.8 },
  { de: 5398, lat: 2.9, pietris: 0.35, bolovani: 0, stanca: 0, mal: 0.7 },
  // Chemin du Chouet: poteca abruptă, cu rădăcini
  { de: 6223, lat: 1.7, pietris: 0.15, bolovani: 0.12, stanca: 0.05, mal: 0.75 },
  { de: 6378, lat: 1.3, pietris: 0.15, bolovani: 0.14, stanca: 0.05, mal: 0.7 },
  // Route de la Mollaz
  { de: 6570, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // aleea de lângă școală, parcarea, bulevardul
  { de: 7626, lat: 1.9, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 },
  { de: 7672, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 7713, lat: 6.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 7893, lat: 5.2, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 8160, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[6570, 7626, 4, "asfalt"], [7626, 7672, 1.9, "asfalt"], [7672, 7713, 4.4, "asfalt"], [7713, 7893, 6.4, "asfalt"], [7893, 8160, 5.2, "asfalt"], [8160, 8364, 6, "asfalt"]];
/** trotuarele de piatră, piața și curțile */
const CURTI: Reteta["curti"] = [
  [7398, 7446, 2, 9, "asfalt"], [7486, 7502, 2, 8, "asfalt"], [7674, 7710, -8, -2, "asfalt"],
  [7713, 7883, 3.2, 5.2, "pavaj"], [7713, 7883, -3.8, -3.2, "pavaj"],
  [7898, 8123, 2.6, 5, "pavaj"], [7898, 8123, -3.6, -2.6, "pavaj"],
  [8124, 8160, 2.6, 12, "pavaj"], [8124, 8160, -18, -2.6, "pavaj"], [8160, 8293, 3, 11, "pavaj"], [8160, 8293, -7.5, -3, "pavaj"], [8293, 8364, 3, 4.6, "pavaj"], [8293, 8364, -6, -3, "pavaj"],
];
const LINII: Reteta["linii"] = [[7713, 7888, 0, true]];
/** garduri, ziduri, garduri vii */
const IMPREJMUIRI: Reteta["imprejmuiri"] = [
  // zidul de bolovani de sub stația de sus
  [473, 523, 3.6, 1.2, "zid"],
  // pășunile
  [1928, 2188, -3.4, 0.9, "sarma"], [4233, 4293, 2, 0.95, "sarma"], [4243, 4298, -2.2, 0.95, "sarma"], [4316, 4350, -1.3, 0.85, "lemn"], [4354, 4396, 2.2, 0.95, "sarma"], [4410, 4430, 3, 1, "metal"],
  // Mollaz
  [6574, 6598, -2.6, 1, "metal"], [6610, 6634, 2.8, 1.8, "zid"], [6674, 6698, -2.6, 0.9, "metal"], [6698, 6736, -2.6, 0.8, "lemn"], [6640, 6670, -3, 1, "viu"],
  [6798, 6828, -2.8, 1.5, "viu"], [6843, 6888, -2.7, 1.7, "viu"], [6848, 6862, 3, 1.2, "viu"], [6898, 6938, 4.2, 1.9, "viu"], [6908, 6934, -2.8, 1.2, "viu"],
  [6983, 7016, 2.6, 0.9, "lemn"], [6983, 7010, -2.8, 1.4, "viu"], [7048, 7078, -2.8, 0.85, "lemn"], [7088, 7220, -2.7, 0.75, "glisiera"],
  [7243, 7273, -3, 0.7, "lemn"], [7243, 7298, 3.2, 3.4, "beton"], [7338, 7378, -3, 1.2, "viu"],
  [7458, 7498, -3, 1.3, "viu"], [7502, 7516, 2.8, 1.4, "viu"], [7502, 7548, -3, 1.4, "viu"], [7548, 7570, 3, 1.6, "viu"],
  [7628, 7670, 1.7, 1.5, "metal"], [7628, 7670, -1.8, 2.2, "viu"], [7720, 7744, -5.8, 2.6, "zid"],
  [7983, 8028, 5.2, 1, "metal"],
];
const CASE: Reteta["caseAltfel"] = [
  // Col de Voza: aceleași case ca la capătul secțiunii 02
  [3, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [1, { etaje: 4, pereti: "alb", acoperis: "maro" }],
  [11, { etaje: 1, pereti: "lemn", acoperis: "maro" }],
  // grajdul de la La Charme și magazia lui
  [4, { fel: 0, etaje: 1, pereti: "crem", acoperis: "tabla" }], [10, { fel: -1 }], [7, { fel: 5, acoperis: "tabla" }],
  // Montivon
  [69, { etaje: 1, pereti: "alb", acoperis: "ardezie" }], [199, { etaje: 2, pereti: "alb", acoperis: "ardezie" }], [154, { etaje: 2, pereti: "alb", acoperis: "ardezie" }], [194, { fel: 4 }], [43, { etaje: 4, pereti: "lemn" }], [113, { etaje: 1, pereti: "crem", acoperis: "ardezie" }], [17, { etaje: 1, pereti: "crem", acoperis: "ardezie" }],
];
/** case care nu sunt pe hartă, puse din ochi după film: [s, lateral, lungime, lățime, etaje, pereți, rotire] */
const CASE_PUSE: Reteta["casePuse"] = [
  [3398, -52, 9, 5, 1, "lemn"], [3410, -40, 5, 4, 1, "lemn"], [3473, -5.5, 5, 2.5, 1, "lemn"], [3546, 14, 11, 8, 2, "lemn"],
  [3700, -7.5, 6, 4, 1, "lemn"], [3750, 6.5, 17, 7, 1, "lemn"],
  [3982, -7, 8, 6, 1, "lemn"], [4002, 6.5, 9, 7, 1, "lemn"], [4026, 7, 12, 8, 2, "lemn"], [4044, -14, 6, 4, 1, "lemn"],
  [4372, -7, 8, 7, 1, "lemn"],
  // centrul din Saint-Gervais: strada de sus, apoi strada principală (în harta de aici lipsesc)
  [8032, -13, 28, 12, 5, "lemn"], [8064, -12, 20, 12, 4, "crem"], [8086, -11, 15, 11, 3, "roz"], [8106, -11, 14, 10, 3, "lemn"], [8066, 11, 15, 11, 3, "roz"], [8092, 9, 14, 9, 2, "crem"],
  [8154, -26, 26, 11, 1, "gri"], [8201, -14, 16, 12, 4, "crem"], [8218, -14, 14, 12, 4, "roz"], [8233, -14, 14, 12, 4, "alb"], [8248, -14, 14, 12, 3, "piatra"], [8264, -14, 15, 12, 4, "crem"], [8256, 17, 20, 12, 3, "lemn"],
];
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Col de Voza" }, { s: 1728, nume: "La Charme" }, { s: 2292, nume: "Pârtia" }, { s: 4443, nume: "Montivon" }, { s: 6570, nume: "La Mollaz" }, { s: 8324, nume: "Saint-Gervais" }];
/** unde e muntele: +1 = la stânga mersului */
const SUS: Reteta["sus"] = [[-40, 423, 1], [423, 2383, -1], [2383, 2796, 1], [2796, 3640, -1], [3640, 4443, 1], [4443, 4986, -1], [4986, 5083, 1], [5083, 5843, -1], [5843, 5928, 1], [5928, 6148, -1], [6148, 6228, 1], [6228, 6373, -1], [6373, 6428, 1], [6428, 6970, -1], [6970, 7233, 1], [7233, 7448, -1], [7448, 7628, 1], [7628, 8364, 1]];
const FETE: Reteta["fete"] = [
  // malurile goale de lângă drum
  [228, 293, 2.2, 4.5, "pamant", 0.5], [323, 388, 2.2, 6, "pamant", 0.8],
  [673, 698, 2.4, 6, "pamant", 0.7], [713, 748, 2.4, 6, "pamant", 0.7], [793, 833, 2.2, 6.5, "pamant", 0.75], [858, 1188, 2.6, 6, "pamant", 0.55], [928, 958, 2.6, 6.5, "pamant", 0.7], [1118, 1153, 2.6, 6.5, "pamant", 0.7],
  [1368, 1398, 3, 7, "pamant", 0.5], [1588, 1663, 2.2, 5, "pamant", 0.75], [1760, 1823, 2, 5.5, "pamant", 0.8], [1948, 2198, 2, 4.8, "pamant", 0.7],
  [3068, 3123, 3, 8, "pamant", 0.3], [4093, 4123, 1, 4, "pamant", 0.7],
  // iarbă, nu ace, pe sub copacii rari
  [3828, 3933, -12, 14, "iarba", 0.9], [3983, 4093, -10, 12, "iarba", 0.9], [4233, 4398, -12, 16, "iarba", 0.9], [4538, 4748, -12, 14, "iarba", 0.9], [7088, 7238, 2, 14, "iarba", 0.7],
  // terasamentul căii ferate
  [4214, 4220, -14, 14, "grohotis", 0.6],
  // taluzurile din pădure
  [4798, 4983, 1.8, 6, "pamant", 0.5], [5088, 5378, 1.8, 7, "pamant", 0.5], [5128, 5168, 1.8, 6, "pamant", 0.5], [5468, 5508, 1.8, 6, "pamant", 0.5], [5553, 5618, 1.8, 7, "pamant", 0.5], [6228, 6458, 1.2, 6, "pamant", 0.5],
];
/** șistul care iese din taluz */
const AFLORIMENTE: Reteta["aflorimente"] = [
  [803, 5.2, 7, 3, 1.8], [940, 5.2, 8, 3, 1.7], [1134, 5.2, 9, 3, 1.8], [1798, 4, 6, 2.2, 1], [2168, 4.2, 4, 2, 0.8],
  [4828, 3.6, 8, 2.6, 2], [4878, 3.6, 7, 2.6, 1.9], [4938, 3.6, 6, 2.4, 1.6], [5123, 3.8, 6, 2.6, 1.8], [5486, 3.6, 7, 2.6, 2], [6224, 3.8, 6, 2.4, 1.8], [6386, 2.8, 3, 1.8, 1.4],
];
const STANCI: Reteta["stanci"] = [[3258, 9, 1.4, 0.7, 1.8, 0.3]];
const STALPI: Reteta["stalpi"] = [
  [-4, -2.6, [["Col de Voza", "1653 m", 1.4], ["Le Délevret", "", 0.4], ["Bellevue", "", 3.1]], "lemn"],
  [570, 5, [["Col de Voza", "", 3.1], ["Saint-Gervais", "", 0.2]]],
  [1658, 3.4, [["Le Prarion", "", 1.5], ["Saint-Gervais", "", 0.1], ["Col de Voza", "", 3.1]]],
  [3740, 2.2, [["Saint-Gervais", "", 0.1]]], [4224, 1.6, [["Montivon", "", 0.1]]], [4760, 2.4, [["Saint-Gervais", "", 0.1], ["Montivon", "", 3.1]]],
];
const IARBA: Reteta["iarba"] = [
  [-40, 658, 0.95, 0.05, 0.12], [658, 1498, 0.7, 0.01, 0.03], [1498, 2208, 0.9, 0.05, 0.05], [2208, 2292, 0.7, 0.01, 0.05], [2292, 2798, 0.85, 0.04, 0.3], [2798, 3318, 0.85, 0.02, 0.4], [3318, 3638, 1.05, 0.06, 0.12],
  [3638, 3768, 0.8, 0.02, 0.1], [3768, 3988, 1.25, 0.04, 0.06], [3988, 4218, 0.85, 0.02, 0.05], [4218, 4448, 0.8, 0.02, 0.08], [4448, 4758, 0.8, 0.01, 0.05], [4758, 6570, 1, 0.01, 0.03],
  [6570, 7238, 0.4, 0.01, 0], [7238, 7628, 0.35, 0.02, 0], [7628, 8364, 0.15, 0, 0],
];
const PLANTE: Reteta["plante"] = [
  [2798, 2833, "brusture", 0.5, -9, -2], [3238, 3298, "brusture", 0.25, 2, 7], [3833, 3933, "feriga", 0.3, 1, 8], [3998, 4218, "brusture", 0.3, -7, -1.4], [4088, 4218, "feriga", 0.4, 1.4, 7], [4238, 4398, "brusture", 0.25, 1.2, 7], [4768, 5088, "feriga", 0.45, -8, -2], [4768, 5088, "brusture", 0.3, 1.8, 6], [5148, 6218, "brusture", 0.35, -8, -2], [5618, 6218, "feriga", 0.3, -8, -2], [4538, 4758, "brusture", 0.3, 1.8, 6], [5148, 5458, "feriga", 0.3, 2, 6], [5618, 5878, "brusture", 0.35, 1.8, 6], [5933, 6138, "brusture", 0.5, 1.8, 6], [6228, 6378, "feriga", 0.2, 2.6, 6],
];
const CODRU: Reteta["codru"] = [[858, 1338, 2.2], [1418, 1508, 1.4], [2223, 2278, 1.6], [3410, 3428, 2], [3833, 3928, 1.2], [4084, 4198, 1.6], [4768, 6508, 1.4]];
const BUSTENI: Reteta["busteni"] = [[1433, -6, 12, 6, 0.14], [5148, 5, 50, 5, 0.16], [5458, -3.6, 6, 7, 0.14], [5466, -4.2, 2, 6, 0.12], [5823, -3.2, 8, 7, 0.14], [6376, 3.2, 60, 4, 0.13]];
const RADACINI: Reteta["radacini"] = [[6243, 6373, 24], [6383, 6538, 26]];

const sectiunea: Reteta = {
  id: "utmb-03", nume: "UTMB 3: Col de Voza – Saint-Gervais", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 3",
  sensuri: [
    { nume: "Spre Saint-Gervais", verb: "Spre Saint-Gervais", bucata: "De la Col de Voza la Saint-Gervais", capat: "Ai ajuns la Saint-Gervais", rest: "Aici se termină secțiunea 3." },
    { nume: "Spre Col de Voza", verb: "Spre Col de Voza", bucata: "De la Saint-Gervais la Col de Voza", capat: "Ai ajuns la Col de Voza", rest: "Aici începe secțiunea 3." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 8324, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 1200, ziduriInLung: true, pamantNegru: [-480, -950], pamantTon: [0.84, 1.01, 1.2],
  lumina: { piatra: 0.95, straturi: 0.6, pietris: 0.62, privireHau: 0, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, curti: CURTI, linii: LINII, imprejmuiri: IMPREJMUIRI, caseAltfel: CASE, casePuse: CASE_PUSE,
  felinare: [[6598, 7378, 60, -3], [7718, 7888, 24, -4.6], [7903, 8123, 28, 4.4], [8163, 8293, 24, -4.6]],
  cruci: [[2198, 7, 4.2]],
  telescaune: [
    { h: 11, stalpi: [[1947, 624], [1845, 607], [1737, 589], [1610, 568], [1480, 547], [1350, 525], [1227, 505]] },
    { h: 11, stalpi: [[640, 392], [520, 395], [392, 399], [309, 401], [212, 402], [110, 403], [5, 404], [-103, 406], [-203, 411], [-250, 412]] },
  ],
  sine: [[-653, 496], [-583, 541], [-532, 636], [-493, 676], [-463, 741], [-403, 791], [-333, 851]],
  iarbaNuPiatra: [[1600, 550, 650], [1950, 1150, 700], [220, 1240, 260]], aflorimente: AFLORIMENTE,
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, marcaje: [], stalpi: STALPI, pereti: [], arbori: [[8130, 7, 9], [8144, 6, 11], [8166, 8, 7], [8178, 8, 7], [8190, 8, 7], [8202, 8, 7], [8214, 8, 7], [8226, 8, 7]], codru: CODRU, sus: SUS,
  fete: FETE, plante: PLANTE, fiare: [], scari: [], busteni: BUSTENI, cioturi: [], radacini: RADACINI, iarba: IARBA,
};
export default sectiunea;
