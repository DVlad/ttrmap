// UTMB, secțiunea 01: Chamonix – Les Houches. Metrii sunt de la Chamonix (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă]; repere: sensul giratoriu, blocul alb, hotelul de la Gaillands, lacul, casele, malul tăiat, stânca din dreapta, răscrucea de sus, cătunul, barajul, podul */
const ANCORE: Reteta["ancore"] = [[59, 0], [232, 630], [480, 1480], [631, 1990], [643, 2030], [691, 2205], [763, 2425], [795, 2535], [1039, 3310], [1159, 3685], [1219, 3865], [1500, 4775], [1714, 5240], [1774, 5395], [1900, 5785], [1939, 5895], [2095, 6395], [2119, 6470], [2318, 7085], [2350, 7185], [2385, 7296], [2402, 7345], [2482, 7480], [2500, 7520], [2544, 7660]];
const BUCATI: Reteta["bucati"] = [
  // strada din centru, între trotuare late de dale
  { de: -40, lat: 5.5, pietris: 0, bolovani: 0.0, stanca: 0, mal: 0.1 },
  // sensul giratoriu
  { de: 612, lat: 9, pietris: 0, bolovani: 0.0, stanca: 0, mal: 0.1 },
  // șoseaua spre Les Gaillands
  { de: 660, lat: 6, pietris: 0, bolovani: 0.0, stanca: 0, mal: 0.1 },
  // aleea prin pajiște, pe sub stânca de la Gaillands
  { de: 2030, lat: 1.9, pietris: 0.45, bolovani: 0.02, stanca: 0, mal: 0.2 },
  // pe lângă lac
  { de: 2190, lat: 2.4, pietris: 0.27, bolovani: 0.02, stanca: 0, mal: 0.3 },
  // pământ bătut, pe sub brazii înalți
  { de: 2240, lat: 3.6, pietris: 0.12, bolovani: 0.02, stanca: 0, mal: 0.2 },
  // pe lângă case
  { de: 2330, lat: 2.8, pietris: 0.27, bolovani: 0.02, stanca: 0, mal: 0.3 },
  // drum de pădure, pe malul Arvei
  { de: 2480, lat: 2.6, pietris: 0.48, bolovani: 0.02, stanca: 0, mal: 0.3 },
  // poiana de lângă râu
  { de: 3300, lat: 2.2, pietris: 0.48, bolovani: 0.02, stanca: 0, mal: 0.3 },
  // versantul abrupt, deasupra râului
  { de: 3560, lat: 2.6, pietris: 0.48, bolovani: 0.04, stanca: 0, mal: 0.5 },
  // lunca
  { de: 4260, lat: 2.3, pietris: 0.39, bolovani: 0.02, stanca: 0, mal: 0.3 },
  // drum de pădure, lângă apă
  { de: 4720, lat: 2.6, pietris: 0.36, bolovani: 0.04, stanca: 0, mal: 0.4 },
  // urcarea
  { de: 5010, lat: 3, pietris: 0.51, bolovani: 0.05, stanca: 0, mal: 0.45 },
  // poteca de pe versant
  { de: 5245, lat: 1.7, pietris: 0.33, bolovani: 0.02, stanca: 0, mal: 0.4 },
  // coborârea
  { de: 5885, lat: 2.6, pietris: 0.42, bolovani: 0.04, stanca: 0, mal: 0.4 },
  // asfalt vechi
  { de: 6395, lat: 3, pietris: 0.06, bolovani: 0.01, stanca: 0, mal: 0.2 },
  // locul de parcare din pădure
  { de: 6458, lat: 4.6, pietris: 0.48, bolovani: 0.02, stanca: 0, mal: 0.1 },
  // drum îngust, asfaltat, prin cătun
  { de: 6500, lat: 3.2, pietris: 0, bolovani: 0.0, stanca: 0, mal: 0.2 },
  // șoseaua, între parapete
  { de: 7085, lat: 5.6, pietris: 0, bolovani: 0.0, stanca: 0, mal: 0.1 },
  // barajul și podul
  { de: 7185, lat: 7, pietris: 0, bolovani: 0.0, stanca: 0, mal: 0.1 },
  // șoseaua spre Les Houches
  { de: 7350, lat: 6.4, pietris: 0, bolovani: 0.0, stanca: 0, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, 612, 5.5, "asfalt"], [612, 660, 9, "asfalt"], [660, 2030, 6, "asfalt"], [6396, 6458, 3, "asfalt"], [6500, 7085, 3.2, "asfalt"], [7085, 7185, 5.6, "asfalt"], [7185, 7350, 7, "asfalt"], [7350, 7700, 6.4, "asfalt"]];
/** barajul de la Les Houches, podul de peste șoseaua mare; la Torrent de la Griaz drumul e plin, între parapete, fiindcă podul e mai scurt decât ochiurile reliefului */
const PUNTI: Reteta["punti"] = [[7198, 7258, 8.5, 0, "piatra"], [7300, 7328, 9, 0, "piatra"]];
/** trotuare, piața, parcările */
const CURTI: Reteta["curti"] = [
  [-40, 612, 2.7, 9, "pavaj"], [-40, 612, -9, -2.7, "pavaj"], [55, 140, -34, -9, "pavaj"], [225, 262, -30, -9, "pavaj"],
  [612, 660, 4.5, 6.5, "asfalt"], [660, 1230, 3, 4.4, "asfalt"], [1310, 1480, 3, 3.8, "pavaj"], [1360, 1400, 5, 11, "asfalt"], [1745, 1842, -15, -3, "asfalt"], [1905, 1990, -13, -3, "asfalt"],
  [2036, 2110, -34, -13, "asfalt"], [2512, 2562, -22, -9, "asfalt"], [6458, 6498, 2, 9, "pietris"], [6790, 6812, -6, -0.6, "asfalt"], [6790, 6812, 0.6, 6, "asfalt"],
  [7350, 7505, -4.9, -3.2, "asfalt"], [7462, 7500, -16, -4.9, "asfalt"], [7560, 7700, 3.2, 4.8, "asfalt"], [7600, 7700, -12, -3.2, "asfalt"]];
const LINII: Reteta["linii"] = [[665, 2025, 0, true], [800, 1240, -2.7, false], [1255, 1700, -2.7, false], [7095, 7185, 0, false], [7195, 7345, 0, true], [7195, 7345, 3.2, false], [7195, 7345, -3.2, false], [7350, 7462, 0, true], [7350, 7462, 2.9, false], [7350, 7462, -2.9, false], [7540, 7700, 0, true]];
/** garduri vii, ziduri și parapete, din film: [de la, până la, lateral, înălțime, felul] */
const IMPREJMUIRI: Reteta["imprejmuiri"] = [
  [640, 662, 7, 1.8, "viu"], [713, 738, 5, 0.8, "zid"], [715, 738, 5.4, 1.9, "viu"], [740, 760, 4.8, 1, "zid"], [762, 782, 4.8, 1.4, "zid"], [763, 782, 5.2, 2.4, "viu"], [800, 838, 4.7, 1.9, "zid"], [802, 838, 5.3, 3, "viu"],
  [870, 915, 4.8, 2.4, "viu"], [925, 958, 4.8, 2.1, "viu"], [980, 1004, 4.8, 2, "viu"], [1010, 1030, 5, 1.1, "lemn"], [1042, 1074, 4.8, 1.2, "zid"], [1070, 1094, 4.8, 1, "zid"], [1071, 1094, 5.3, 2.3, "viu"], [1092, 1114, 4.8, 1.6, "zid"],
  [1288, 1326, 4.6, 2.1, "viu"], [1402, 1420, 5.4, 1.1, "lemn"], [1424, 1446, 5, 1.6, "zid"], [1455, 1482, 4.8, 1, "zid"], [1620, 1650, 4.8, 1.3, "viu"], [1658, 1682, 5, 1.8, "beton"], [1659, 1682, 5.5, 2.6, "viu"], [1698, 1722, 5, 1.9, "beton"], [1734, 1776, 4.6, 0.7, "zid"], [1780, 1806, 4.6, 2.5, "viu"], [1820, 1848, 4.6, 1.5, "viu"], [1858, 1896, 4.6, 1.2, "viu"], [1914, 1942, 5, 1.5, "viu"], [1944, 1976, 5, 1.1, "lemn"], [1984, 2016, 4.6, 1.6, "viu"],
  [714, 736, -4.8, 1.1, "viu"], [738, 757, -4.8, 1.2, "viu"], [1000, 1062, -4.8, 1.5, "viu"], [1195, 1240, -4.4, 1, "lemn"], [1256, 1300, -4.6, 1, "lemn"], [1414, 1442, -4.8, 1, "zid"], [1448, 1472, -4.6, 1, "lemn"], [1614, 1632, -4.8, 2.4, "viu"], [1654, 1672, -4.8, 2.2, "viu"], [1698, 1714, -4.6, 1, "lemn"],
  [2034, 2072, 3.4, 0.9, "lemn"], [2194, 2238, 2.1, 1, "lemn"],
  [6402, 6446, -2.5, 1.9, "viu"], [6700, 6712, 2.8, 1.2, "zid"], [6716, 6746, 2.8, 1.5, "zid"], [6752, 6778, 2.7, 1.2, "beton"],
  [7086, 7112, -3.4, 1.1, "metal"], [7112, 7182, -3.4, 0.9, "beton"], [7122, 7184, 3, 1, "zid"], [7186, 7198, -4.6, 1.8, "metal"], [7258, 7299, -4.7, 0.8, "glisiera"], [7258, 7299, 4.6, 0.8, "beton"],
  [7341, 7342.4, 4.9, 13, "beton"], [7346, 7362, -5.2, 0.8, "glisiera"], [7360, 7402, -5.4, 2.3, "zid"], [7346, 7446, 3.7, 0.7, "beton"], [7472, 7490, 5.2, 1.7, "viu"], [7498, 7556, 3.6, 0.9, "beton"], [7504, 7560, -3.9, 0.8, "beton"]];
/** Tufele dese de foioase de pe marginea drumului: [de la, până la, câte la 10 m, lateral de la, până la, înălțimea]; locul fiecăreia iese din numărul ei. */
const DESIS: [number, number, number, number, number, number][] = [
  [745, 2020, 0.7, -14, -6, 2], [2250, 2410, 1, 4, 14, 1.4], [2250, 2410, 1, -14, -4, 1.4], [2475, 3300, 3, 2.6, 11, 2], [2570, 3300, 2.6, -11, -2.6, 1.8], [3300, 3560, 2.5, 2.4, 10, 1.6], [3490, 4250, 2.4, 2.8, 11, 1.7], [3490, 4250, 2.6, -11, -2.6, 1.8],
  [4250, 5240, 2.8, 2.6, 11, 1.6], [4250, 5240, 2.6, -11, -2.6, 1.6], [5250, 6395, 3.2, 2, 11, 1.7], [5250, 6395, 3.4, -11, -2, 2], [6400, 6455, 3, 3, 9, 2], [6500, 6680, 2.6, 2.6, 10, 1.6], [6500, 6680, 2.6, -10, -2.6, 1.7], [6830, 7070, 1.8, 5, 14, 1.8], [6815, 7085, 2.8, -10, -2.8, 1.8]];
const sort = (n: number) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
const TUFE: Reteta["tufe"] = DESIS.flatMap(([de, la, cate, l0, l1, h], k) => Array.from({ length: Math.round(((la - de) / 10) * cate) }, (_, i, n = k * 5000 + i * 4) => {
  const r = 0.7 + 1.1 * sort(n), a = sort(n + 1) ** 1.5; return [de + (la - de) * sort(n + 2), l0 < 0 ? l1 + (l0 - l1) * a : l0 + (l1 - l0) * a, r, h * (0.55 + 0.7 * sort(n + 3))] as [number, number, number, number];
}));
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Chamonix" }, { s: 2050, nume: "Les Gaillands" }, { s: 5245, nume: "Răscrucea de sus" }, { s: 7225, nume: "Barajul de la Les Houches" }, { s: 7660, nume: "Les Houches" }];

const sectiunea: Reteta = {
  id: "utmb-01", nume: "UTMB 1: Chamonix – Les Houches", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 1",
  sensuri: [
    { nume: "Spre Les Houches", verb: "Spre Les Houches", bucata: "De la Chamonix la Les Houches", capat: "Ai ajuns la Les Houches", rest: "Aici se termină secțiunea 1." },
    { nume: "Spre Chamonix", verb: "Spre Chamonix", bucata: "De la Les Houches la Chamonix", capat: "Ai ajuns la Chamonix", rest: "Aici începe secțiunea 1." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 7660, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, inierbat: 0.1, ziduriInLung: true, rauLat: 2.6, tufeVerzi: true, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 0.75, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  curti: CURTI, linii: LINII, imprejmuiri: IMPREJMUIRI, punti: PUNTI, felinare: [[20, 600, 45, 6.4], [670, 1990, 60, -4.4], [7095, 7180, 40, 4.2], [7265, 7295, 30, 4.4], [7360, 7650, 45, 4.4]],
  tufe: TUFE, caseAltfel: [[269, { etaje: 2, pereti: "crem" }], [390, { etaje: 2, pereti: "lemn" }], [277, { etaje: 1, pereti: "crem" }], [480, { etaje: 2, pereti: "lemn" }], [383, { etaje: 3, pereti: "crem", acoperis: "maro" }], [190, { etaje: 2, pereti: "lemn" }], [222, { etaje: 2, pereti: "lemn" }], [368, { etaje: 3, pereti: "crem" }], [341, { etaje: 1, pereti: "piatra" }], [502, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [101, { etaje: 2, pereti: "lemn" }], [460, { etaje: 2, pereti: "crem" }], [447, { etaje: 2, pereti: "alb" }], [157, { etaje: 4, pereti: "roz", acoperis: "maro" }], [46, { etaje: 4, pereti: "roz", acoperis: "ardezie" }], [48, { etaje: 4, pereti: "roz", acoperis: "maro" }], [50, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [53, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [60, { etaje: 4, pereti: "gri", acoperis: "maro" }], [65, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [76, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [103, { etaje: 3, pereti: "crem" }], [104, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [111, { etaje: 3, pereti: "alb", acoperis: "maro" }], [126, { etaje: 4, pereti: "alb", acoperis: "maro" }], [146, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [162, { fel: -1 }], [167, { etaje: 4, pereti: "crem", acoperis: "ardezie" }], [169, { etaje: 4, pereti: "alb", acoperis: "ardezie" }], [181, { etaje: 4, pereti: "alb", acoperis: "ardezie" }], [182, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [188, { etaje: 3, pereti: "roz", acoperis: "ardezie" }], [191, { etaje: 4, pereti: "alb", acoperis: "ardezie" }], [194, { etaje: 1, pereti: "alb", acoperis: "maro" }], [206, { etaje: 4, pereti: "roz", acoperis: "ardezie" }], [207, { fel: -1 }], [209, { etaje: 4, pereti: "alb", acoperis: "ardezie" }], [214, { etaje: 4, pereti: "crem", acoperis: "ardezie" }], [217, { etaje: 4, pereti: "alb", acoperis: "ardezie" }], [231, { etaje: 4, pereti: "gri", acoperis: "maro" }], [236, { fel: -1 }], [241, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [242, { etaje: 4, pereti: "crem", acoperis: "ardezie" }], [250, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [274, { etaje: 3, pereti: "lemn" }], [275, { etaje: 4, pereti: "gri", acoperis: "ardezie" }], [282, { etaje: 3, pereti: "gri", acoperis: "maro" }], [289, { etaje: 4, pereti: "alb", acoperis: "ardezie" }], [290, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [293, { etaje: 4, pereti: "alb", acoperis: "ardezie" }], [294, { etaje: 3, pereti: "roz", acoperis: "maro" }], [298, { etaje: 4, pereti: "roz", acoperis: "ardezie" }], [301, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [306, { etaje: 4, pereti: "alb", acoperis: "maro" }], [309, { etaje: 4, pereti: "alb", acoperis: "maro" }], [315, { etaje: 4, pereti: "alb", acoperis: "maro" }], [324, { etaje: 3, pereti: "gri", acoperis: "maro" }], [325, { etaje: 4, pereti: "gri", acoperis: "ardezie" }], [327, { etaje: 4, pereti: "alb", acoperis: "maro" }], [337, { fel: -1 }], [347, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [349, { fel: -1 }], [351, { etaje: 4, pereti: "alb", acoperis: "maro" }], [365, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [373, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [374, { etaje: 1, pereti: "lemn" }], [385, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [396, { etaje: 4, pereti: "gri", acoperis: "maro" }], [397, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [399, { fel: -1 }], [400, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [408, { etaje: 4, pereti: "roz", acoperis: "maro" }], [416, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [423, { etaje: 3, pereti: "gri", acoperis: "maro" }], [430, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [436, { etaje: 4, pereti: "roz", acoperis: "ardezie" }], [439, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [442, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [499, { fel: -1 }]],
  // blocul alb de lângă șosea; cătunul de pe malul drept, care nu e în datele hărții
  casePuse: [[1498, -13, 30, 14, 5, "alb"], [6690, -9, 8, 6, 1, "lemn"], [6724, -8, 13, 8, 2, "lemn"], [6742, -17, 9, 8, 2, "crem"], [6768, 15, 12, 10, 3, "crem"], [6784, -14, 12, 9, 2, "crem"], [6803, 10, 8, 5, 1, "alb"], [6822, 30, 10, 8, 2, "lemn"]],
  lanturi: [], periculoase: [], hauri: [], marcaje: [], pereti: [],
  stanci: [[2122, -5, 3, 1.5, 4, 0.5, "muschi"], [2128, -6.5, 3.4, 1.9, 4, 0.6, "muschi"], [2134, -5.2, 2.4, 1.2, 3, 0.4, "muschi"], [5672, 1.3, 0.7, 0.45, 0.8, 0.15], [6388, 4.6, 3, 2.4, 3.4, 0.6, "muschi"]],
  stalpi: [[2126, 1.9, [["Les Houches", "", 0]], "lemn"], [4705, 2.2, [["Les Houches", "", 0]]], [5252, 2.6, [["Les Houches", "", 0]]], [7078, 4.2, [["Les Houches", "", 0], ["Chamonix", "", 3.14]]]],
  arbori: [[763, 10.1, 8.8], [779, -9.7, 8.8], [798, -11.4, 9.8], [815, -18.1, 7.8], [828, 17.8, 7.4], [849, 15.9, 11.1], [867, -18.3, 8.4], [885, -11.0, 9.3], [897, 9.1, 8.0], [917, -13.6, 10.2], [936, 10.8, 8.1], [947, -9.5, 10.4], [968, 16.7, 7.0], [984, -13.5, 7.4], [1005, 11.0, 9.1], [1024, 16.0, 7.4], [1037, -18.2, 11.0], [1053, -10.3, 12.5], [1070, 9.3, 8.5], [1084, 17.1, 12.7], [1100, 12.2, 12.8], [1123, -12.2, 7.3], [1141, 10.5, 8.7], [1153, 15.3, 8.5], [1175, -13.0, 11.6], [1189, -13.8, 7.5], [1205, -9.7, 6.4], [1221, -15.7, 9.8], [1245, -12.5, 6.2], [1261, 17.5, 8.9], [1273, 11.2, 9.1], [1294, -11.4, 9.1], [1310, -14.5, 6.2], [1325, 11.7, 7.5], [1341, 18.6, 7.0], [1355, 15.2, 12.9], [1378, -14.4, 6.7], [1392, -12.7, 10.6], [1411, 14.8, 10.6], [1427, 19.2, 12.7], [1441, 19.6, 10.7], [1457, 18.9, 6.9], [1478, -18.6, 10.8], [1498, 17.2, 12.5], [1511, -11.3, 7.1], [1534, 10.3, 11.7], [1548, -15.1, 12.2], [1562, -16.4, 8.3], [1584, 19.1, 9.1], [1594, -16.6, 6.8], [1618, 15.7, 7.0], [1632, -17.4, 9.7], [1644, 18.2, 11.8], [1662, 13.2, 11.5], [1682, 11.6, 9.4], [1701, -9.8, 12.4], [1717, 13.6, 11.0], [1736, -15.9, 12.6], [1750, 13.6, 11.6], [1765, 18.6, 7.2], [1782, 14.4, 8.4], [1805, -16.8, 6.0], [1818, -15.0, 9.4], [1840, 14.8, 9.6], [1854, 12.9, 11.4], [1865, -15.7, 8.2], [1889, 19.3, 9.5], [1906, 13.3, 7.8], [1925, 19.8, 8.4], [1939, -15.7, 10.7], [1959, -12.1, 12.6], [1970, 16.4, 12.2], [1985, 16.1, 12.3], [2006, 12.6, 8.1], [2018, -14.8, 11.3]], sus: [[-60, 7720, -1]],
  codru: [[2232, 2405, 3], [2570, 3290, 2.2], [3440, 5240, 2.6], [5245, 5890, 2.4], [5890, 6390, 2.8], [6505, 6640, 2.4], [6830, 7060, 1.5]],
  fete: [[7118, 7192, 4, 15, "neted", 0.9], [6694, 6716, 2.6, 7, "neted", 0.8], [2232, 6700, 1.4, 34, "iarba", 0.9], [2232, 6700, -34, -1.4, "iarba", 0.9], [6700, 7100, 1.8, 30, "iarba", 1], [5290, 5470, 2.5, 14, "grohotis", 0.6], [3672, 3715, 1.6, 6, "pamant", 0.6], [4150, 4175, 1.6, 6, "pamant", 0.7]],
  plante: [[2235, 2420, "feriga", 0.8, 3, 12], [2475, 5240, "feriga", 2, 1.8, 10], [2570, 5240, "feriga", 1.6, -9, -1.8], [2570, 5240, "brusture", 0.35, 1.6, 6], [2570, 3300, "zburatoare", 0.15, -6, -1.7], [3300, 3480, "zburatoare", 0.3, 1.8, 7], [5245, 6640, "feriga", 2, 1.4, 9], [5245, 6640, "feriga", 1.6, -8, -1.4], [5245, 6640, "brusture", 0.4, -5, -1.4]],
  fiare: [], scari: [], cioturi: [[3462, -3.4, 0.3, 0.8], [3466, -4, 0.28, 0.7]], radacini: [[2262, 2330, 14], [2800, 2830, 8]],
  busteni: [[3440, 4.4, 60, 7, 0.14], [3630, 5, 35, 6, 0.13], [4215, -3.4, 25, 9, 0.12], [4560, 4, 8, 8, 0.16], [5425, 4, 50, 7, 0.1], [5455, -3, 70, 5, 0.1], [6290, 5, 40, 8, 0.2]],
  iarba: [[-40, 640, 0.35, 0, 0], [640, 2030, 0.55, 0.15, 0.1], [2030, 2235, 0.6, 0.15, 0.05], [2235, 2420, 0.5, 0, 0], [2420, 3480, 1.2, 0.25, 0.3], [3480, 5240, 1.05, 0.1, 0.15], [5240, 6390, 1.1, 0.15, 0.2], [6390, 7090, 1, 0.3, 0.15], [7090, 7360, 0.6, 0.1, 0.1], [7360, 7480, 1, 0.3, 0.1], [7480, 7720, 0.4, 0.05, 0]],
};
export default sectiunea;
