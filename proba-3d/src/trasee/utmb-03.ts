// UTMB, secțiunea 03: Col de Voza – Saint-Gervais. Metrii sunt de la Col de Voza (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

// Linia diferă de cea comună în patru locuri (vezi date/utmb-03.py), deci metrii sunt ai liniei de aici: 8426 m.

/** [secunda din film, metrul din potecă], prinse de repere: curbe, case, indicatoare, stâlpii telescaunelor, calea ferată, serpentinele */
const ANCORE: Reteta["ancore"] = [[5797, -40], [5853, 20], [5935, 150], [6043, 320], [6103, 440], [6163, 530], [6223, 625], [6271, 668], [6403, 910], [6463, 1065], [6600, 1475], [6655, 1620], [6703, 1758], [6718, 1822], [6799, 2010], [6871, 2300], [6900, 2392], [6922, 2464], [7000, 2660], [7130, 2895], [7219, 3150], [7303, 3365], [7351, 3490], [7390, 3575], [7413, 3645], [7450, 3742], [7483, 3805], [7495, 3850], [7528, 3925], [7580, 4040], [7606, 4090], [7621, 4125], [7660, 4205], [7693, 4320], [7745, 4430], [7759, 4475], [7783, 4540], [7796, 4612], [7867, 4840], [7957, 5120], [8011, 5230], [8095, 5565], [8143, 5680], [8233, 5985], [8287, 6085], [8329, 6300], [8407, 6485], [8498, 6675], [8574, 6880], [8636, 7072], [8712, 7335], [8765, 7500], [8772, 7550], [8793, 7625], [8811, 7730], [8835, 7776], [8845, 7815], [8902, 7995], [8938, 8130], [8955, 8240], [8966, 8280], [9008, 8390], [9021, 8426]];
const BUCATI: Reteta["bucati"] = [
  // drumul larg de la Col de Voza, pietriș cenușiu mărunt
  { de: -40, lat: 3.7, pietris: 0.28, bolovani: 0, stanca: 0, mal: 0.35 },
  { de: 555, lat: 3.6, pietris: 0.24, bolovani: 0, stanca: 0, mal: 0.45 },
  // prin molidiș, cu taluz spre munte
  { de: 760, lat: 3.6, pietris: 0.19, bolovani: 0, stanca: 0, mal: 0.75 },
  // lărgirea
  { de: 1455, lat: 5.6, pietris: 0.24, bolovani: 0, stanca: 0, mal: 0.4 },
  { de: 1500, lat: 3.4, pietris: 0.17, bolovani: 0, stanca: 0, mal: 0.4 },
  // La Charme: două făgașe cu iarbă la mijloc
  { de: 1840, lat: 3, pietris: 0.16, bolovani: 0, stanca: 0, mal: 0.6, verde: 0.3 },
  { de: 2310, lat: 3, pietris: 0.24, bolovani: 0, stanca: 0, mal: 0.4 },
  // pârtia: două făgașe prin iarbă
  { de: 2394, lat: 2.3, pietris: 0.05, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.65 },
  { de: 2880, lat: 2.4, pietris: 0.14, bolovani: 0, stanca: 0, mal: 0.15, verde: 0.45 },
  { de: 2960, lat: 2.3, pietris: 0.04, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.7 },
  { de: 3335, lat: 2.4, pietris: 0.16, bolovani: 0, stanca: 0, mal: 0.15, verde: 0.4 },
  { de: 3420, lat: 2.2, pietris: 0.04, bolovani: 0, stanca: 0, mal: 0.15, verde: 0.7 },
  // drumul de pe versant, spre casele de sus
  { de: 3500, lat: 2.4, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0.3, verde: 0.5 },
  { de: 3735, lat: 1, pietris: 0.05, bolovani: 0, stanca: 0, mal: 0.2, verde: 0.3 },
  { de: 3772, lat: 2.6, pietris: 0.19, bolovani: 0, stanca: 0, mal: 0.2 },
  { de: 3826, lat: 1.8, pietris: 0.02, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.9 },
  // firul de pământ prin fâneață
  { de: 3868, lat: 0.6, pietris: 0.03, bolovani: 0, stanca: 0, mal: 0.15, verde: 0.15 },
  { de: 4085, lat: 1.5, pietris: 0.07, bolovani: 0, stanca: 0, mal: 0.2, verde: 0.35 },
  { de: 4185, lat: 1.7, pietris: 0.05, bolovani: 0, stanca: 0, mal: 0.5 },
  // trecerea la nivel peste calea ferată: fără taluz
  { de: 4304, lat: 1.6, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0 },
  { de: 4325, lat: 0.8, pietris: 0.03, bolovani: 0, stanca: 0, mal: 0.4 },
  // Montivon
  { de: 4500, lat: 1.2, pietris: 0.05, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.5 },
  { de: 4556, lat: 2.8, pietris: 0.17, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.15 },
  { de: 4615, lat: 2.4, pietris: 0.09, bolovani: 0, stanca: 0, mal: 0.25, verde: 0.5 },
  // Chemin de Montivon, prin pădurea de foioase
  { de: 4850, lat: 2.9, pietris: 0.45, bolovani: 0, stanca: 0, mal: 0.8 },
  { de: 5500, lat: 2.9, pietris: 0.35, bolovani: 0, stanca: 0, mal: 0.7 },
  // Chemin du Chouet: poteca abruptă, cu rădăcini
  { de: 6325, lat: 1.7, pietris: 0.15, bolovani: 0.12, stanca: 0.05, mal: 0.75 },
  { de: 6480, lat: 1.3, pietris: 0.15, bolovani: 0.14, stanca: 0.05, mal: 0.7 },
  // Route de la Mollaz
  { de: 6672, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // aleea de lângă școală, parcarea, bulevardul
  { de: 7728, lat: 1.9, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 },
  { de: 7774, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 7815, lat: 6.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 7995, lat: 5.2, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 8262, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[6672, 7728, 4, "asfalt"], [7728, 7774, 1.9, "asfalt"], [7774, 7815, 4.4, "asfalt"], [7815, 7995, 6.4, "asfalt"], [7995, 8262, 5.2, "asfalt"], [8262, 8466, 6, "asfalt"]];
/** trotuarele de piatră, piața și curțile */
const CURTI: Reteta["curti"] = [
  [7500, 7548, 2, 9, "asfalt"], [7588, 7604, 2, 8, "asfalt"], [7776, 7812, -8, -2, "asfalt"],
  [7815, 7985, 3.2, 5.2, "pavaj"], [7815, 7985, -5.6, -3.2, "pavaj"],
  [8000, 8225, 2.6, 5, "pavaj"], [8000, 8225, -5.4, -2.6, "pavaj"],
  [8226, 8262, 2.6, 12, "pavaj"], [8226, 8262, -18, -2.6, "pavaj"], [8262, 8395, 3, 11, "pavaj"], [8262, 8395, -7.5, -3, "pavaj"], [8395, 8466, 3, 4.6, "pavaj"], [8395, 8466, -6, -3, "pavaj"],
];
const LINII: Reteta["linii"] = [[7815, 7990, 0, true]];
/** garduri, ziduri, garduri vii */
const IMPREJMUIRI: Reteta["imprejmuiri"] = [
  // zidul de bolovani de sub stația de sus
  [575, 625, 3.6, 1.2, "zid"],
  // pășunile
  [2030, 2290, -3.4, 0.9, "sarma"], [4335, 4395, 2, 0.95, "sarma"], [4345, 4400, -2.2, 0.95, "sarma"], [4418, 4452, -1.3, 0.85, "lemn"], [4456, 4498, 2.2, 0.95, "sarma"], [4512, 4532, 3, 1, "metal"],
  // Mollaz
  [6676, 6700, -2.6, 1, "metal"], [6712, 6736, 2.8, 1.8, "zid"], [6776, 6800, -2.6, 0.9, "metal"], [6800, 6838, -2.6, 0.8, "lemn"], [6742, 6772, -3, 1, "viu"],
  [6900, 6930, -2.8, 1.5, "viu"], [6945, 6990, -2.7, 1.7, "viu"], [6950, 6964, 3, 1.2, "viu"], [7000, 7040, 4.2, 1.9, "viu"], [7010, 7036, -2.8, 1.2, "viu"],
  [7085, 7118, 2.6, 0.9, "lemn"], [7085, 7112, -2.8, 1.4, "viu"], [7150, 7180, -2.8, 0.85, "lemn"], [7190, 7322, -2.7, 0.75, "glisiera"],
  [7345, 7375, -3, 0.7, "lemn"], [7345, 7400, 3.2, 3.4, "beton"], [7440, 7480, -3, 1.2, "viu"],
  [7560, 7600, -3, 1.3, "viu"], [7604, 7618, 2.8, 1.4, "viu"], [7604, 7650, -3, 1.4, "viu"], [7650, 7672, 3, 1.6, "viu"],
  [7730, 7772, 1.7, 1.5, "metal"], [7730, 7772, -1.8, 2.2, "viu"], [7822, 7846, -5.8, 2.6, "zid"],
  [8085, 8130, 5.2, 1, "metal"],
];
const CASE: Reteta["caseAltfel"] = [
  // grajdul de la La Charme și magazia lui
  [11, { fel: -1 }],
  [4, { fel: 0, etaje: 1, pereti: "crem", acoperis: "tabla" }], [10, { fel: -1 }], [7, { fel: 5, acoperis: "tabla" }],
  // Montivon
  [69, { etaje: 1, pereti: "alb", acoperis: "ardezie" }], [199, { etaje: 2, pereti: "alb", acoperis: "ardezie" }], [154, { etaje: 2, pereti: "alb", acoperis: "ardezie" }], [194, { fel: 4 }], [43, { etaje: 4, pereti: "lemn" }], [113, { etaje: 1, pereti: "crem", acoperis: "ardezie" }], [17, { etaje: 1, pereti: "crem", acoperis: "ardezie" }],
];
/** case care nu sunt pe hartă, puse din ochi după film: [s, lateral, lungime, lățime, etaje, pereți, rotire] */
const CASE_PUSE: Reteta["casePuse"] = [
  [3500, -52, 9, 5, 1, "lemn"], [3512, -40, 5, 4, 1, "lemn"], [3575, -5.5, 5, 2.5, 1, "lemn"], [3648, 14, 11, 8, 2, "lemn"],
  [3802, -7.5, 6, 4, 1, "lemn"], [3852, 6.5, 17, 7, 1, "lemn"],
  [4084, -7, 8, 6, 1, "lemn"], [4104, 6.5, 9, 7, 1, "lemn"], [4128, 7, 12, 8, 2, "lemn"], [4146, -14, 6, 4, 1, "lemn"],
  [4474, -7, 8, 7, 1, "lemn"],
  // centrul din Saint-Gervais: strada de sus, apoi strada principală (în harta de aici lipsesc)
  [8134, -13, 28, 12, 5, "lemn"], [8166, -12, 20, 12, 4, "crem"], [8188, -11, 15, 11, 3, "roz"], [8208, -11, 14, 10, 3, "lemn"], [8168, 11, 15, 11, 3, "roz"], [8194, 9, 14, 9, 2, "crem"],
  [8256, -26, 26, 11, 1, "gri"], [8303, -14, 16, 12, 4, "crem"], [8320, -14, 14, 12, 4, "roz"], [8335, -14, 14, 12, 4, "alb"], [8350, -14, 14, 12, 3, "piatra"], [8366, -14, 15, 12, 4, "crem"], [8358, 17, 20, 12, 3, "lemn"],
];
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Col de Voza" }, { s: 1830, nume: "La Charme" }, { s: 2394, nume: "Pârtia" }, { s: 4545, nume: "Montivon" }, { s: 6672, nume: "La Mollaz" }, { s: 8426, nume: "Saint-Gervais" }];
/** unde e muntele: +1 = la stânga mersului */
const SUS: Reteta["sus"] = [[-40, 525, 1], [525, 2485, -1], [2485, 2898, 1], [2898, 3742, -1], [3742, 4545, 1], [4545, 5088, -1], [5088, 5185, 1], [5185, 5945, -1], [5945, 6030, 1], [6030, 6250, -1], [6250, 6330, 1], [6330, 6475, -1], [6475, 6530, 1], [6530, 7072, -1], [7072, 7335, 1], [7335, 7550, -1], [7550, 7730, 1], [7730, 8466, 1]];
const FETE: Reteta["fete"] = [
  // malurile goale de lângă drum
  [330, 395, 2.2, 4.5, "pamant", 0.5], [425, 490, 2.2, 6, "pamant", 0.8],
  [775, 800, 2.4, 6, "pamant", 0.7], [815, 850, 2.4, 6, "pamant", 0.7], [895, 935, 2.2, 6.5, "pamant", 0.75], [960, 1290, 2.6, 6, "pamant", 0.55], [1030, 1060, 2.6, 6.5, "pamant", 0.7], [1220, 1255, 2.6, 6.5, "pamant", 0.7],
  [1470, 1500, 3, 7, "pamant", 0.5], [1690, 1765, 2.2, 5, "pamant", 0.75], [1862, 1925, 2, 5.5, "pamant", 0.8], [2050, 2300, 2, 4.8, "pamant", 0.7],
  [3170, 3225, 3, 8, "pamant", 0.3], [4195, 4225, 1, 4, "pamant", 0.7],
  // iarbă, nu ace, pe sub copacii rari
  [3930, 4035, -12, 14, "iarba", 0.9], [4085, 4195, -10, 12, "iarba", 0.9], [4335, 4500, -12, 16, "iarba", 0.9], [4640, 4850, -12, 14, "iarba", 0.9], [7190, 7340, 2, 14, "iarba", 0.7],
  // terasamentul căii ferate
  [4316, 4322, -14, 14, "grohotis", 0.6],
  // taluzurile din pădure
  [4900, 5085, 1.8, 6, "pamant", 0.5], [5190, 5480, 1.8, 7, "pamant", 0.5], [5230, 5270, 1.8, 6, "pamant", 0.5], [5570, 5610, 1.8, 6, "pamant", 0.5], [5655, 5720, 1.8, 7, "pamant", 0.5], [6330, 6560, 1.2, 6, "pamant", 0.5],
];
/** șistul care iese din taluz */
const AFLORIMENTE: Reteta["aflorimente"] = [
  [905, 5.2, 7, 3, 1.8], [1042, 5.2, 8, 3, 1.7], [1236, 5.2, 9, 3, 1.8], [1900, 4, 6, 2.2, 1], [2270, 4.2, 4, 2, 0.8],
  [4930, 3.6, 8, 2.6, 2], [4980, 3.6, 7, 2.6, 1.9], [5040, 3.6, 6, 2.4, 1.6], [5225, 3.8, 6, 2.6, 1.8], [5588, 3.6, 7, 2.6, 2], [6326, 3.8, 6, 2.4, 1.8], [6488, 2.8, 3, 1.8, 1.4],
];
const STANCI: Reteta["stanci"] = [[3360, 9, 1.4, 0.7, 1.8, 0.3]];
const STALPI: Reteta["stalpi"] = [
  [672, 5, [["Col de Voza", "", 3.1], ["Saint-Gervais", "", 0.2]]],
  [1760, 3.4, [["Le Prarion", "", 1.5], ["Saint-Gervais", "", 0.1], ["Col de Voza", "", 3.1]]],
  [3842, 2.2, [["Saint-Gervais", "", 0.1]]], [4326, 1.6, [["Montivon", "", 0.1]]], [4862, 2.4, [["Saint-Gervais", "", 0.1], ["Montivon", "", 3.1]]],
];
const IARBA: Reteta["iarba"] = [
  [-40, 760, 0.95, 0.05, 0.12], [760, 1600, 0.7, 0.01, 0.03], [1600, 2310, 0.9, 0.05, 0.05], [2310, 2394, 0.7, 0.01, 0.05], [2394, 2900, 0.85, 0.04, 0.3], [2900, 3420, 0.85, 0.02, 0.4], [3420, 3740, 1.05, 0.06, 0.12],
  [3740, 3870, 0.8, 0.02, 0.1], [3870, 4090, 1.25, 0.04, 0.06], [4090, 4320, 0.85, 0.02, 0.05], [4320, 4550, 0.8, 0.02, 0.08], [4550, 4860, 0.8, 0.01, 0.05], [4860, 6672, 1, 0.01, 0.03],
  [6672, 7340, 0.4, 0.01, 0], [7340, 7730, 0.35, 0.02, 0], [7730, 8466, 0.15, 0, 0],
];
const PLANTE: Reteta["plante"] = [
  [2900, 2935, "brusture", 0.5, -9, -2], [3340, 3400, "brusture", 0.25, 2, 7], [3935, 4035, "feriga", 0.3, 1, 8], [4100, 4320, "brusture", 0.3, -7, -1.4], [4190, 4320, "feriga", 0.4, 1.4, 7], [4340, 4500, "brusture", 0.25, 1.2, 7], [4870, 5190, "feriga", 0.45, -8, -2], [4870, 5190, "brusture", 0.3, 1.8, 6], [5250, 6320, "brusture", 0.35, -8, -2], [5720, 6320, "feriga", 0.3, -8, -2], [4640, 4860, "brusture", 0.3, 1.8, 6], [5250, 5560, "feriga", 0.3, 2, 6], [5720, 5980, "brusture", 0.35, 1.8, 6], [6035, 6240, "brusture", 0.5, 1.8, 6], [6330, 6480, "feriga", 0.2, 2.6, 6],
];
const CODRU: Reteta["codru"] = [[960, 1440, 2.2], [1520, 1610, 1.4], [2325, 2380, 1.6], [3512, 3530, 2], [3935, 4030, 1.2], [4186, 4300, 1.6], [4870, 6660, 1.4]];
const BUSTENI: Reteta["busteni"] = [[1535, -6, 12, 6, 0.14], [5250, 5, 50, 5, 0.16], [5560, -3.6, 6, 7, 0.14], [5568, -4.2, 2, 6, 0.12], [5925, -3.2, 8, 7, 0.14], [6478, 3.2, 60, 4, 0.13]];
const RADACINI: Reteta["radacini"] = [[6345, 6475, 24], [6485, 6640, 26]];

const sectiunea: Reteta = {
  id: "utmb-03", nume: "UTMB 3: Col de Voza – Saint-Gervais", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 3",
  sensuri: [
    { nume: "Spre Saint-Gervais", verb: "Spre Saint-Gervais", bucata: "De la Col de Voza la Saint-Gervais", capat: "Ai ajuns la Saint-Gervais", rest: "Aici se termină secțiunea 3." },
    { nume: "Spre Col de Voza", verb: "Spre Col de Voza", bucata: "De la Saint-Gervais la Col de Voza", capat: "Ai ajuns la Col de Voza", rest: "Aici începe secțiunea 3." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 8426, privire: [0, 0, 0], motor: 2, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 1200, pamantNegru: [-480, -950], pamantTon: [0.84, 1.01, 1.2],
  lumina: { piatra: 0.95, straturi: 0.6, pietris: 0.62, privireHau: 0, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, curti: CURTI, linii: LINII, imprejmuiri: IMPREJMUIRI, caseAltfel: CASE, casePuse: CASE_PUSE,
  felinare: [[6700, 7480, 60, -3], [7820, 7990, 24, -4.6], [8005, 8225, 28, 4.4], [8265, 8395, 24, -4.6]],
  cruci: [[2300, 7, 4.2]],
  telescaune: [
    { h: 11, stalpi: [[1947, 624], [1845, 607], [1737, 589], [1610, 568], [1480, 547], [1350, 525], [1227, 505]] },
    { h: 11, stalpi: [[640, 392], [520, 395], [392, 399], [309, 401], [212, 402], [110, 403], [5, 404], [-103, 406], [-203, 411], [-250, 412]] },
  ],
  sine: [[-653, 496], [-583, 541], [-532, 636], [-493, 676], [-463, 741], [-403, 791], [-333, 851]],
  iarbaNuPiatra: [[1600, 550, 650], [1950, 1150, 700], [220, 1240, 260]], aflorimente: AFLORIMENTE,
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, marcaje: [], stalpi: STALPI, pereti: [], arbori: [[8232, 7, 9], [8246, 6, 11], [8268, 8, 7], [8280, 8, 7], [8292, 8, 7], [8304, 8, 7], [8316, 8, 7], [8328, 8, 7]], codru: CODRU, sus: SUS,
  fete: FETE, plante: PLANTE, fiare: [], scari: [], busteni: BUSTENI, cioturi: [], radacini: RADACINI, iarba: IARBA,
};
export default sectiunea;
