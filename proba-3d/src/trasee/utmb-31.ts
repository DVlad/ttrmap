// UTMB, secțiunea 31: La Flégère – Chamonix. Metrii sunt de la La Flégère (s = 0). Secunda din film ↔ metrul vine din altitudinile scrise pe imagine și din repere (răscruci, ceainăria, centrala, pasarela, străzile).
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale; de la 5765 încolo, prin oraș, + = la stânga mersului, − = la dreapta (`sus`).
import { mutat } from "../mutat";
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă]; filmul nu trece pe primii 95 m (drum lateral până la punctul comun cu secțiunea 30) și se oprește la 7046, la linia de sosire */
const ANCORE: Reteta["ancore"] = [[19896, 100], [19944, 172], [19962, 196], [20010, 284], [20070, 436], [20160, 710], [20205, 849], [20220, 870], [20265, 975], [20310, 1088], [20355, 1227], [20400, 1317], [20445, 1412], [20490, 1511], [20535, 1596], [20580, 1717], [20625, 1829], [20670, 1913], [20715, 2006], [20745, 2084], [20760, 2132], [20805, 2217], [20850, 2323], [20895, 2410], [20940, 2515], [20985, 2610], [21030, 2752], [21075, 2886], [21120, 3015], [21165, 3108], [21210, 3252], [21255, 3358], [21300, 3510], [21345, 3620], [21375, 3712], [21390, 3770], [21405, 3788], [21435, 3870], [21480, 4011], [21525, 4165], [21570, 4324], [21615, 4460], [21756, 4924], [21804, 5031], [21840, 5169], [21900, 5389], [21970, 5610], [22000, 5707], [22020, 5789], [22040, 5813], [22060, 5852], [22070, 5883], [22080, 5921], [22110, 6012], [22120, 6050], [22170, 6222], [22200, 6322], [22246, 6478], [22260, 6532], [22280, 6600], [22300, 6668], [22340, 6803], [22360, 6865], [22370, 6890], [22380, 6922], [22390, 6956], [22404, 7012], [22412, 7046]];
const BUCATI: Reteta["bucati"] = [
  // drumul de mașini de sub gara telecabinei
  { de: -40, lat: 4.6, pietris: 0.8, bolovani: 0.03, stanca: 0, mal: 0.3 },
  // terasa din fața clădirii mari
  { de: 95, lat: 6.5, pietris: 0.75, bolovani: 0.02, stanca: 0, mal: 0.1 },
  // urma largă de pe pârtie
  { de: 204, lat: 3, pietris: 0.55, bolovani: 0.05, stanca: 0, mal: 0.15 },
  // drumul pietruit
  { de: 312, lat: 5, pietris: 0.8, bolovani: 0.03, stanca: 0, mal: 0.4 },
  // poteca prin pădure, peste drumul cu serpentine
  { de: 846, lat: 1.25, pietris: 0.3, bolovani: 0.12, stanca: 0.05, mal: 0.5 },
  { de: 1700, lat: 1.2, pietris: 0.4, bolovani: 0.2, stanca: 0.08, mal: 0.5 },
  // traversează drumul
  { de: 2083, lat: 1.5, pietris: 0.7, bolovani: 0.03, stanca: 0, mal: 0.2 },
  // serpentinele scurte
  { de: 2095, lat: 1.2, pietris: 0.3, bolovani: 0.14, stanca: 0.05, mal: 0.5 },
  { de: 2620, lat: 1.15, pietris: 0.25, bolovani: 0.1, stanca: 0.04, mal: 0.45 },
  // culoarul deschis
  { de: 2985, lat: 0.95, pietris: 0.4, bolovani: 0.08, stanca: 0, mal: 0.2 },
  { de: 3100, lat: 1.3, pietris: 0.25, bolovani: 0.08, stanca: 0.03, mal: 0.45 },
  // ceainăria La Floria
  { de: 3700, lat: 2.3, pietris: 0.3, bolovani: 0.01, stanca: 0, mal: 0.3 },
  { de: 3752, lat: 1.8, pietris: 0.35, bolovani: 0.05, stanca: 0, mal: 0.4 },
  // drumeagul de sub ceainărie
  { de: 3788, lat: 2.3, pietris: 0.5, bolovani: 0.04, stanca: 0, mal: 0.45 },
  // drumul forestier
  { de: 4490, lat: 3, pietris: 0.65, bolovani: 0.03, stanca: 0, mal: 0.35 },
  // aleea asfaltată de sus
  { de: 5662, lat: 3.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 5712, lat: 1.6, pietris: 0.5, bolovani: 0.02, stanca: 0, mal: 0.2 },
  // peste Route des Nants, apoi printre tufe și copaci
  { de: 5764, lat: 2, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 5777, lat: 1.4, pietris: 0.5, bolovani: 0.02, stanca: 0, mal: 0.2 },
  { de: 5792, lat: 1, pietris: 0.15, bolovani: 0.03, stanca: 0, mal: 0.2 },
  { de: 5848, lat: 3.6, pietris: 0.7, bolovani: 0.01, stanca: 0, mal: 0.1 },
  { de: 5872, lat: 2.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // poteca dintre parcare și râu
  { de: 5893, lat: 1.2, pietris: 0.3, bolovani: 0.02, stanca: 0, mal: 0.15 },
  // pasarela, apoi aleea de pe malul stâng
  { de: 5996, lat: 2, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 6026, lat: 2.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // promenada de dale
  { de: 6236, lat: 3.2, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 },
  // urma prin iarbă, pe lângă zid
  { de: 6470, lat: 0.9, pietris: 0.2, bolovani: 0, stanca: 0, mal: 0.05 },
  // piața, bulevardul, strada pietonală
  { de: 6524, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 },
  { de: 6556, lat: 2.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 },
  { de: 6654, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 },
  // în jurul primăriei
  { de: 7012, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 },
  // la capăt, ca la începutul secțiunii 01
  { de: 7078, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[5662, 5712, 3.4, "asfalt"], [5764, 5777, 2, "asfalt"], [5874, 5893, 2.4, "asfalt"], [6024, 6236, 2.8, "asfalt"], [6236, 6470, 3.2, "pavaj"], [6524, 6556, 4, "asfalt"], [6556, 6654, 2.6, "asfalt"], [6654, 7012, 6, "pavaj"], [7012, 7078, 4, "asfalt"], [7078, 7143, 5.5, "asfalt"]];
/** pasarela verde de peste Arve */
const PUNTI: Reteta["punti"] = [[5999, 6025, 2.3, 0, "metal"]];
/** drumul traversat, străzile de lângă potecă, parcarea, trotuarele, piețele */
const CURTI: Reteta["curti"] = [
  [100, 196, -9, -3.2, "pietris"], [2084, 2092, -2.4, 2.4, "pietris"], [4588, 4604, 1.4, 7, "pietris"],
  [5766, 5775, -10, 10, "asfalt"], [5876, 5889, -9, 9, "asfalt"], [5893, 5945, -6.6, -1.6, "asfalt"], [5945, 5992, -22, -1.8, "asfalt"],
  [6223, 6235, -8, 10, "asfalt"], [6238, 6470, 3.4, 8, "asfalt"], [6522, 6554, 2, 14, "asfalt"], [6554, 6654, -11, -1.6, "asfalt"],
  [6654, 6800, 3, 5.2, "pavaj"], [6654, 6800, -7, -3, "pavaj"], [6654, 6680, 5, 14, "pavaj"], [6796, 6890, -7, -3, "pavaj"], [6800, 6826, 3, 6, "pavaj"], [6830, 6886, 3, 6, "pavaj"], [6890, 6945, 3, 4.5, "pavaj"], [6960, 7012, -10, -3, "pavaj"], [6964, 7012, 3, 9, "pavaj"],
  [7012, 7062, -6, -2, "pavaj"], [7012, 7062, 2, 6, "pavaj"], [7078, 7143, -9, -2.7, "pavaj"], [7078, 7143, 2.7, 9, "pavaj"]];
const LINII: Reteta["linii"] = [[6556, 6640, -5.8, false], [6556, 6640, -2.2, false], [6240, 6466, 5.7, true]];
/** garduri, balustrade și ziduri: [de la, până la, lateral, înălțime, felul] */
const IMPREJMUIRI: Reteta["imprejmuiri"] = [
  [172, 190, -4.2, 1.5, "lemn"], [2478, 2496, -1.3, 0.9, "lemn"], [3700, 3750, -1.9, 1, "lemn"], [3786, 3808, 1.9, 1.4, "zid"],
  [5128, 5142, -3.4, 1, "sarma"], [5218, 5236, -2.6, 1.7, "metal"], [5236, 5262, -2.8, 1.5, "sarma"], [5736, 5752, 1.6, 1, "zid"],
  [5894, 5948, -1.3, 0.5, "lemn"], [5950, 5990, -1.5, 0.5, "lemn"], [6048, 6086, 5.4, 1.6, "viu"], [6120, 6150, 6.5, 1.1, "lemn"], [6196, 6220, 5, 1.2, "viu"],
  [6236, 6336, -1.55, 1.1, "metal"], [6336, 6472, -1.6, 0.85, "zid"], [6472, 6546, -1.5, 0.95, "zid"], [6572, 6594, 1.8, 1.1, "zid"], [6594, 6632, 1.8, 1.3, "metal"], [6894, 6944, -3.4, 1.1, "metal"]];
/** Tufele dese de foioase de pe margini: [de la, până la, câte la 10 m, lateral de la, până la, înălțimea]; locul fiecăreia iese din numărul ei. */
const DESIS: [number, number, number, number, number, number][] = [
  [330, 840, 0.7, 5, 14, 0.9], [330, 840, 0.9, -9, -3.4, 0.9], [2985, 3110, 4, 1.6, 14, 1.1], [2985, 3110, 5, -16, -1.6, 1.4], [3110, 3700, 1.4, -7, -1.6, 1.3], [3170, 3340, 1.6, 1.8, 7, 1.3], [3760, 4490, 1.6, -9, -2.2, 1.4], [3820, 4490, 1.1, 2.4, 8, 1.2],
  [4490, 5660, 2.2, -10, -2.6, 1.7], [4490, 5660, 2, 2.6, 10, 1.6], [5662, 5764, 2.6, 2.6, 9, 1.8], [5662, 5764, 2.2, -9, -2.6, 1.8], [5778, 5846, 6, 1.1, 8, 1.5], [5778, 5846, 6, -8, -1.1, 1.5], [5894, 5992, 3.5, 1.3, 6, 1.6], [6040, 6215, 2.6, -8, -2.6, 1.6]];
const sort = (n: number) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
const TUFE: Reteta["tufe"] = DESIS.flatMap(([de, la, cate, l0, l1, h], k) => Array.from({ length: Math.round(((la - de) / 10) * cate) }, (_, i, n = k * 5000 + i * 4) => {
  const r = 0.6 + 1 * sort(n), a = sort(n + 1) ** 1.5, d = l0 < 0 ? l1 + (l0 - l1) * a : l0 + (l1 - l0) * a; return [de + (la - de) * sort(n + 2), Math.sign(d) * Math.max(Math.abs(d), r + 0.8), r, h * (0.55 + 0.7 * sort(n + 3))] as [number, number, number, number];
}));
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "La Flégère" }, { s: 846, nume: "Intrarea în pădure" }, { s: 2088, nume: "Drumul forestier" }, { s: 3728, nume: "Ceainăria La Floria" }, { s: 5158, nume: "Centrala des Nants" }, { s: 6012, nume: "Pasarela peste Arve" }, { s: 6740, nume: "Strada pietonală" }, { s: 6975, nume: "Place Balmat" }, { s: 7100, nume: "Chamonix" }];

/** arbori scoși: crengile lor atârnau drept în ochi pe potecă: [x, z, raza], în metrii scenei */
const GOALE: [number, number, number][] = [[538.4, -1177.4, 0.6], [334, -1589.1, 0.6], [399.3, -1551.7, 0.6], [459.4, -1549, 0.6], [488.9, -1552.7, 0.6], [621, -1607, 0.6], [630.7, -1612.5, 0.6], [635.6, -1592.5, 0.6], [601.3, -1528.3, 0.6], [557.2, -1427.2, 0.6], [515.2, -1288.3, 0.6], [507.4, -1266, 0.6], [504.6, -1256.5, 0.6], [542.4, -1226.7, 0.6], [535.4, -1158.3, 0.6], [547.2, -1159.4, 0.6], [413.2, -1050.3, 0.6], [245.7, -830.7, 0.6], [215.8, -709.4, 0.6]];

const sectiunea: Reteta = {
  faraArbori: GOALE,
  id: "utmb-31", nume: "UTMB 31: La Flégère – Chamonix", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 31",
  sensuri: [
    { nume: "Spre Chamonix", verb: "Spre Chamonix", bucata: "De la La Flégère la Chamonix", capat: "Ai ajuns la Chamonix", rest: "Aici se închide Tura Mont Blanc." },
    { nume: "Spre La Flégère", verb: "Spre La Flégère", bucata: "De la Chamonix la La Flégère", capat: "Ai ajuns la La Flégère", rest: "Aici începe secțiunea 31." },
  ],
  video: "https://youtu.be/9klxOKLcuQw", autor: "Trail With Ben", lungime: 7012, /* după mutarea începutului */ privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, inierbat: 0.1, zareDinPoza: 0.9, jnepeni: 130, apaLaptoasa: true, rauRupt: [6.8, 6.3, 6.6, 3.2, 6], foioase: -230, pamantNegru: [-146, -700], tufeVerzi: true, ziduriInLung: true,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e, padure: 1.25 },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, curti: CURTI, linii: LINII, imprejmuiri: IMPREJMUIRI, punti: PUNTI, tufe: TUFE,
  felinare: [[6030, 6215, 45, -2.2], [6250, 6470, 36, 3], [6560, 6650, 30, 1.4], [6690, 6790, 40, 3.4], [6900, 6940, 20, -3], [7090, 7140, 40, 3.2]],
  telescaune: [{ stalpi: [[387, -1490], [391, -1567], [397, -1656], [404, -1760], [412, -1880]], h: 10 }, { stalpi: [[622, -2012], [560, -2085], [490, -2165], [410, -2255]], h: 9 }],
  caseAltfel: [
    [0, { etaje: 1, pereti: "lemn", acoperis: "tabla" }], [35, { etaje: 2, pereti: "crem", acoperis: "tabla" }], [161, { etaje: 5, pereti: "lemn", acoperis: "tabla" }], [162, { etaje: 2, pereti: "lemn", acoperis: "tabla" }], [163, { etaje: 2, pereti: "lemn", acoperis: "tabla" }], [164, { etaje: 2, pereti: "lemn", acoperis: "tabla" }], [262, { fel: -1 }],
    [20, { etaje: 4, pereti: "crem", acoperis: "maro" }], [201, { etaje: 2, pereti: "crem", acoperis: "maro" }], [232, { etaje: 3, pereti: "alb", acoperis: "tabla" }], [254, { fel: -1 }], [250, { etaje: 8, pereti: "crem", acoperis: "ardezie" }], [189, { fel: -1 }],
    [249, { etaje: 4, pereti: "lemn", acoperis: "maro" }], [191, { etaje: 5, pereti: "lemn", acoperis: "maro" }], [195, { etaje: 2, pereti: "crem", acoperis: "maro" }], [228, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [120, { etaje: 3, pereti: "lemn", acoperis: "maro" }],
    [110, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [104, { etaje: 4, pereti: "crem", acoperis: "ardezie" }], [82, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [123, { etaje: 4, pereti: "alb", acoperis: "ardezie" }], [157, { etaje: 4, pereti: "crem", acoperis: "ardezie" }], [158, { etaje: 4, pereti: "roz", acoperis: "ardezie" }], [152, { etaje: 3, pereti: "alb", acoperis: "maro" }], [59, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [101, { etaje: 3, pereti: "crem", acoperis: "maro" }], [84, { etaje: 4, pereti: "alb", acoperis: "ardezie" }], [85, { etaje: 3, pereti: "piatra", acoperis: "maro" }], [65, { etaje: 4, pereti: "roz", acoperis: "ardezie" }], [134, { etaje: 4, pereti: "crem", acoperis: "ardezie" }], [225, { fel: -1 }], [226, { fel: -1 }], [187, { fel: -1 }], [175, { fel: -1 }],
    [56, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [96, { etaje: 2, pereti: "alb", acoperis: "ardezie" }], [140, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [116, { etaje: 5, pereti: "alb", acoperis: "maro" }], [73, { etaje: 4, pereti: "alb", acoperis: "ardezie" }], [153, { etaje: 3, pereti: "roz", acoperis: "ardezie" }], [93, { etaje: 3, pereti: "lemn", acoperis: "maro" }], [221, { etaje: 2, pereti: "crem", acoperis: "maro" }], [219, { etaje: 4, pereti: "crem", acoperis: "ardezie" }], [177, { etaje: 1, pereti: "lemn", acoperis: "maro" }],
    [105, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [58, { etaje: 4, pereti: "gri", acoperis: "maro" }], [115, { etaje: 4, pereti: "alb", acoperis: "maro" }], [114, { etaje: 4, pereti: "alb", acoperis: "ardezie" }], [94, { etaje: 4, pereti: "alb", acoperis: "ardezie" }], [109, { etaje: 4, pereti: "gri", acoperis: "ardezie" }], [146, { etaje: 4, pereti: "roz", acoperis: "ardezie" }], [83, { etaje: 4, pereti: "crem", acoperis: "ardezie" }], [87, { etaje: 4, pereti: "alb", acoperis: "ardezie" }], [67, { etaje: 3, pereti: "gri", acoperis: "ardezie" }]],
  lanturi: [], periculoase: [], hauri: [], marcaje: [], pereti: [],
  aflorimente: [[1720, 6, 10, 3, 1.2, "bloc"]],
  ziduri: [{ fel: "calcar", puncte: [[334, 5.4, 0.3], [345, 5.6, 1.6], [362, 6, 1.9], [376, 5.7, 2.2], [388, 5.4, 0.3]] }, { fel: "calcar", puncte: [[3244, 1.5, 0.3], [3250, 1.6, 1.8], [3256, 1.6, 2], [3262, 1.5, 0.3]] }, { fel: "calcar", puncte: [[784, 4.4, 0.4], [792, 4.6, 2.6], [806, 4.8, 3.4], [818, 4.6, 2], [826, 4.4, 0.4]] }, { fel: "calcar", puncte: [[3394, 1.5, 0.3], [3400, 1.6, 2.6], [3408, 1.7, 2.9], [3414, 1.6, 0.4]] }, { fel: "calcar", puncte: [[3438, 1.5, 0.4], [3446, 1.7, 3], [3460, 1.8, 3.6], [3470, 1.6, 0.6]] }, { fel: "calcar", puncte: [[4150, 1.8, 0.4], [4158, 2, 2.6], [4170, 2.1, 3.2], [4180, 1.9, 0.4]] }],
  stanci: [[3010, 2.6, 1.6, 1, 2, 0.4], [3013, 4.4, 1.8, 1.1, 1.8, 0.4], [3018, 2.4, 1, 0.7, 1.3, 0.3], [3828, 2.6, 1.6, 3, 3, 0.5, "muschi"], [1317, 2.4, 2, 1.8, 3, 0.4, "muschi"], [1322, 2.8, 2.2, 2.4, 2.6, 0.4, "muschi"], [1138, -0.4, 0.5, 0.2, 0.7, 0.12]],
  stalpi: [[2080, 1.7, [["La Floria", "", 0], ["La Flégère", "", 3.14]], "lemn"], [2611, 1.5, [["La Floria", "", 0], ["Les Praz", "", 1.2]]], [3295, 1.7, [["La Floria", "", 0]]], [5714, 2, [["Chamonix", "", 0]]]],
  tabara: [["masa", 3716, -4.2, 0.1], ["masa", 3724, -4.4, 0], ["masa", 3734, -4.2, -0.1]],
  arbori: [[6032, -4.5, 9], [6058, -4, 11], [6076, -5, 9], [6092, 4.6, 10], [6104, -4.4, 10], [6118, -5, 9], [6138, -4.6, 12], [6160, -5, 10], [6184, -5.4, 9], [6352, 2.6, 7], [6372, 2.7, 8], [6392, 2.6, 7], [6412, 2.7, 8], [6432, 2.6, 7.5], [6452, 2.7, 8], [6482, 4, 10], [6494, 7, 9], [6508, 4.4, 9], [6950, 5, 6]], codru: [[880, 1700, 3.4], [1745, 1850, 2.6], [1890, 2080, 3], [2096, 2380, 3.4], [2425, 2975, 3.4], [3130, 3690, 3.4], [3760, 4480, 3], [4500, 5640, 1.6], [5778, 5846, 1.2]],
  sus: [[-60, 92, 1], [92, 228, -1], [228, 310, 1], [310, 866, -1], [2588, 5765, -1], [5765, 7200, 1]],
  fete: [[2083, 2093, -8, 8, "pamant", 0.7], [880, 3700, 1.2, 9, "iarba", 0.25], [3700, 5640, 1.2, 9, "iarba", 0.5], [3700, 5640, -7, -1.2, "iarba", 0.4], [1708, 1732, 1.2, 14, "grohotis", 0.9], [1862, 1884, 1.2, 14, "grohotis", 0.9], [1918, 1940, 1.2, 12, "grohotis", 0.9], [3326, 3346, 1, 6, "pamant", 0.8], [3445, 3466, 1, 5, "grohotis", 0.6], [4196, 4216, 1.4, 6, "grohotis", 0.7], [5662, 6240, -14, 14, "iarba", 1]],
  plante: [[880, 2080, "feriga", 0.6, 1.2, 7], [2100, 2980, "feriga", 0.7, 1.2, 7], [3110, 5640, "feriga", 0.9, 1.6, 8], [3760, 5640, "brusture", 0.2, 1.8, 6], [5780, 5846, "brusture", 0.8, 1, 5]],
  fiare: [], scari: [], cioturi: [[5852, 2.6, 0.35, 0.9], [1062, 2.4, 0.3, 0.7], [2300, 2, 0.25, 0.5]], radacini: [[1060, 1130, 14], [1240, 1290, 10], [2390, 2480, 14], [2840, 2900, 10]],
  busteni: [[892, 3, 10, 3, 0.18], [2360, 4, 60, 6, 0.13], [5570, 5, 55, 9, 0.12], [1480, -4, 20, 8, 0.15]],
  iarba: [[-40, 300, 0.6, 0.3, 0.1], [300, 850, 0.7, 0.3, 0.15], [850, 2980, 0.45, 0.03, 0.03], [2980, 3110, 1.2, 0.3, 0.3], [3110, 4490, 0.55, 0.08, 0.08], [4490, 5765, 0.9, 0.15, 0.25], [5765, 5870, 1, 0.1, 0.3], [5870, 6030, 0.7, 0.1, 0.1], [6030, 6240, 0.45, 0.05, 0], [6240, 6520, 0.35, 0, 0], [6520, 7200, 0.2, 0, 0]],
};
/** metrii de mai sus sunt numărați din capătul drumului lateral de la La Flégère; secțiunea începe după el, unde vine cea dinainte */
export default mutat(sectiunea, 88);
