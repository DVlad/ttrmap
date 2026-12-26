// Ce s-a văzut în video, pe metri de la Cabana Caraiman (s = 0) în jos, până în Bușteni. Secunda din video ↔ metrul din potecă
// e aliniată pe repere care se văd și pe hartă: cabana, serpentinele și cele trei treceri peste râul din Valea Jepilor.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale.
import type { Reteta } from "../reteta";

/** [secunda din video, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[18, 0], [215, 262], [268, 350], [352, 436], [368, 452], [456, 505], [516, 552], [569, 612], [618, 662], [637, 690], [707, 769], [735, 808], [882, 1035], [897, 1063], [912, 1100], [980, 1147], [1116, 1273], [1512, 1963], [1650, 2167], [1776, 2471], [1980, 3353], [2004, 3453]];
/** felul potecii pe bucăți */
const BUCATI: Reteta["bucati"] = [
  { de: -60, lat: 2.6, pietris: 0.7, bolovani: 0.15, stanca: 0, mal: 0 },
  { de: 4, lat: 1.5, pietris: 0.35, bolovani: 0.2, stanca: 0.15, mal: 0.3 },
  { de: 22, lat: 1.3, pietris: 0.5, bolovani: 0.8, stanca: 0.5, mal: 0.3 },
  { de: 45, lat: 1.7, pietris: 0.6, bolovani: 0.6, stanca: 0.35, mal: 0.8 },
  { de: 70, lat: 2.0, pietris: 0.8, bolovani: 0.9, stanca: 0.6, mal: 0.5 },
  { de: 92, lat: 1.8, pietris: 1, bolovani: 1, stanca: 0.2, mal: 0.5 },
  { de: 116, lat: 0.8, pietris: 0.8, bolovani: 0.1, stanca: 0, mal: 0.15 },
  { de: 140, lat: 1.2, pietris: 0.4, bolovani: 0.6, stanca: 0.7, mal: 0.4 },
  { de: 154, lat: 0.9, pietris: 0.25, bolovani: 0.15, stanca: 0, mal: 1 },
  { de: 166, lat: 1.15, pietris: 0.5, bolovani: 0.8, stanca: 1, mal: 0.6 },
  { de: 214, lat: 1.0, pietris: 0.2, bolovani: 0.3, stanca: 0.15, mal: 1 },
  { de: 254, lat: 2.4, pietris: 0.2, bolovani: 0.2, stanca: 0.1, mal: 1 },
  { de: 272, lat: 0.8, pietris: 0.5, bolovani: 0.3, stanca: 0.1, mal: 0.2 },
  { de: 298, lat: 1.15, pietris: 0.4, bolovani: 0.6, stanca: 1, mal: 0.4 },
  { de: 346, lat: 1.6, pietris: 0.6, bolovani: 0.7, stanca: 0.4, mal: 0.6 },
  { de: 372, lat: 1.7, pietris: 0.9, bolovani: 1, stanca: 0.1, mal: 0.3 },
  { de: 402, lat: 1.8, pietris: 0.4, bolovani: 0.5, stanca: 0.1, mal: 0.8 },
  // lanțul lung de la larițe: brâu îngust, apoi trepte de stâncă până la serpentină
  { de: 434, lat: 0.95, pietris: 0.45, bolovani: 0.5, stanca: 0.75, mal: 0.4 },
  { de: 456, lat: 1.1, pietris: 0.45, bolovani: 0.6, stanca: 1, mal: 0.35 },
  { de: 504, lat: 1.4, pietris: 0.5, bolovani: 0.5, stanca: 0.4, mal: 0.6 },
  { de: 526, lat: 1.0, pietris: 0.5, bolovani: 0.6, stanca: 0.85, mal: 0.4 },
  { de: 548, lat: 1.2, pietris: 0.4, bolovani: 0.3, stanca: 0.1, mal: 0.8 },
  // iarbă înaltă și potecă spălată de ape
  { de: 562, lat: 0.9, pietris: 0.8, bolovani: 0.35, stanca: 0, mal: 0.3 },
  { de: 592, lat: 1.0, pietris: 0.45, bolovani: 0.5, stanca: 0.2, mal: 0.6 },
  { de: 628, lat: 1.5, pietris: 0.7, bolovani: 0.6, stanca: 0.15, mal: 1 },
  { de: 672, lat: 1.0, pietris: 0.5, bolovani: 0.4, stanca: 0.15, mal: 0.6 },
  { de: 698, lat: 1.3, pietris: 1, bolovani: 1, stanca: 0.3, mal: 0.1 },
  { de: 717, lat: 0.8, pietris: 0.35, bolovani: 0.25, stanca: 0.1, mal: 0.5 },
  // serpentina strânsă cu cablu
  { de: 764, lat: 1.0, pietris: 0.4, bolovani: 0.7, stanca: 1, mal: 0.4 },
  { de: 810, lat: 0.95, pietris: 0.6, bolovani: 0.6, stanca: 0.4, mal: 0.5 },
  { de: 838, lat: 1.1, pietris: 1, bolovani: 0.9, stanca: 0.15, mal: 1 },
  { de: 858, lat: 0.6, pietris: 0.2, bolovani: 0.15, stanca: 0, mal: 0.2 },
  // sub peretele cu cablu
  { de: 898, lat: 1.05, pietris: 0.5, bolovani: 0.6, stanca: 1, mal: 0.4 },
  { de: 976, lat: 1.0, pietris: 0.25, bolovani: 0.4, stanca: 0.1, mal: 0.6 },
  { de: 1066, lat: 1.1, pietris: 0.35, bolovani: 0.6, stanca: 0.3, mal: 0.5 },
  { de: 1130, lat: 1.3, pietris: 0.8, bolovani: 1, stanca: 0.3, mal: 0.2 },
  // cheile: lespezi netede
  { de: 1160, lat: 1.2, pietris: 0.35, bolovani: 0.6, stanca: 1, mal: 0.1 },
  { de: 1216, lat: 1.0, pietris: 0.3, bolovani: 0.4, stanca: 0.9, mal: 0.1 },
  { de: 1240, lat: 0.9, pietris: 0.3, bolovani: 0.4, stanca: 0.1, mal: 0.7 },
  { de: 1262, lat: 1.4, pietris: 0.9, bolovani: 1, stanca: 0.3, mal: 0.2 },
  { de: 1290, lat: 1.0, pietris: 0.5, bolovani: 0.7, stanca: 0.9, mal: 0.3 },
  { de: 1324, lat: 0.8, pietris: 0.3, bolovani: 0.35, stanca: 0.05, mal: 0.6 },
  { de: 1460, lat: 0.95, pietris: 0.25, bolovani: 0.4, stanca: 0.1, mal: 0.7 },
  { de: 1600, lat: 1.0, pietris: 0.25, bolovani: 0.3, stanca: 0.05, mal: 0.6 },
  // brâul de sub peretele de conglomerat
  { de: 1704, lat: 1.0, pietris: 0.6, bolovani: 0.5, stanca: 1, mal: 0.3 },
  // făgetul abrupt
  { de: 1782, lat: 0.7, pietris: 0.2, bolovani: 0.25, stanca: 0.05, mal: 0.5 },
  { de: 1950, lat: 0.9, pietris: 0.2, bolovani: 0.25, stanca: 0, mal: 0.7 },
  { de: 2040, lat: 0.95, pietris: 0.25, bolovani: 0.4, stanca: 0.05, mal: 0.5 },
  { de: 2150, lat: 1.5, pietris: 1, bolovani: 1, stanca: 0.1, mal: 0.1 },
  { de: 2182, lat: 0.9, pietris: 0.35, bolovani: 0.5, stanca: 0.25, mal: 0.6 },
  { de: 2272, lat: 1.2, pietris: 1, bolovani: 1, stanca: 0.1, mal: 0.2 },
  { de: 2292, lat: 0.85, pietris: 0.25, bolovani: 0.35, stanca: 0.05, mal: 0.6 },
  { de: 2376, lat: 1.0, pietris: 0.4, bolovani: 0.7, stanca: 0.7, mal: 0.3 },
  { de: 2420, lat: 0.75, pietris: 0.2, bolovani: 0.25, stanca: 0.05, mal: 0.6 },
  { de: 2760, lat: 0.9, pietris: 0.3, bolovani: 0.4, stanca: 0.2, mal: 0.6 },
  { de: 2872, lat: 1.0, pietris: 0.3, bolovani: 0.4, stanca: 0.6, mal: 0.3 },
  { de: 2920, lat: 1.1, pietris: 0.45, bolovani: 0.6, stanca: 0.4, mal: 0.5 },
  { de: 2990, lat: 1.4, pietris: 0.3, bolovani: 0.35, stanca: 0.05, mal: 0.6 },
  { de: 3180, lat: 1.8, pietris: 0.4, bolovani: 0.3, stanca: 0, mal: 0.5 },
  // drumul forestier
  { de: 3356, lat: 3.8, pietris: 0.9, bolovani: 0.12, stanca: 0, mal: 0.7 },
];
const LANTURI: Reteta["lanturi"] = [
  [164, 212, "stanga", "lant"], [299, 344, "dreapta", "lant"], [434, 450, "dreapta", "lant"], [456, 504, "stanga", "lant"], [526, 543, "dreapta", "cablu"], [553, 560, "stanga", "cablu"],
  [776, 790, "dreapta", "cablu"], [794, 802, "stanga", "cablu"], [900, 974, "stanga", "cablu"], [1188.5, 1207.5, "stanga", "lant", true], [1216.5, 1231, "dreapta", "cablu", true], [1296, 1321, "stanga", "lant"], [1709, 1779, "stanga", "lant"], [2878, 2913, "dreapta", "cablu"],
];
/** ce se marchează ca periculos: lanț sau hău lângă potecă, după video, nu o clasificare oficială. [de la, până la] */
const PERICULOASE: Reteta["periculoase"] = [[146, 230], [286, 346], [434, 546], [766, 808], [898, 975], [1162, 1238], [1294, 1322], [1706, 1781], [2876, 2915]];

/**
 * zonele expuse, unde sub potecă e hău: relieful de 30 m le netezește la vreo 33°, în video cad mult mai abrupt.
 * [de la, până la, buza de la marginea potecii (m), cât cade (m), panta la început (m pe m), câtă stâncă la zi,
 * dacă dedesubt e o râpă (poteca o ocolește pe la capăt) sau poteca de mai jos]
 */
const HAURI: Reteta["hauri"] = [
  [143, 254, 0.3, 36, 2.3, 0.45, false], [284, 348, 0.3, 32, 2.6, 0.62, true], [434, 503, 0.3, 34, 2.7, 0.85, false], [508, 550, 0.35, 28, 2.4, 0.7, false],
  [806, 866, 0.6, 14, 1.5, 0.3, false], [896, 978, 0.25, 40, 3.3, 0.72, false], [1166, 1186, 0.35, 13, 2.4, 0.9, false], [1186, 1209, 2.4, 13, 2.4, 0.9, false], [1209, 1240, 0.35, 13, 2.4, 0.9, false],
  [1290, 1326, 0.35, 16, 1.9, 0.6, false], [1702, 1784, 0.3, 42, 3.0, 0.78, false], [1800, 1946, 0.5, 30, 1.15, 0.12, false], [2408, 2466, 0.5, 20, 1.05, 0.1, false],
  [2540, 2764, 0.6, 24, 1.0, 0.1, false], [2864, 2926, 0.4, 26, 1.7, 0.35, false],
];

/** blocurile și pereții de stâncă: [s, lateral (+ sus, − jos), lat, înalt, lung, cât intră în pământ, felul] */
const STANCI: Reteta["stanci"] = [
  // peretele de sub care trece poteca (secundele 48–140)
  [112, 25, 5, 6, 7, 0.45], [128, 26, 4, 5, 6, 0.45], [150, 25, 5, 7, 8, 0.45], [171, 24, 3, 3.5, 4, 0.4], [188, 26, 5, 6, 8, 0.45], [208, 25, 4, 5, 6, 0.45],
  // stânca de peste vale, aproape de potecă (72–80)
  [58, -24, 8, 9, 10, 0.45], [74, -27, 9, 10, 10, 0.45],
  // lespezile cu lanț
  [170, 2.6, 1.9, 1.7, 3.2, 0.4], [178, 3.0, 2.2, 2.3, 3.4, 0.4], [187, 2.7, 1.8, 1.8, 3.4, 0.4], [197, 3.0, 2.1, 2.1, 3.6, 0.4], [207, 2.6, 1.7, 1.5, 3.0, 0.4],
  [303, 2.8, 2.1, 2.2, 3.8, 0.4], [312, 3.2, 2.6, 3.0, 4.0, 0.4], [322, 2.9, 2.2, 2.5, 3.6, 0.4], [333, 2.9, 2.2, 2.3, 3.4, 0.4], [341, 3.3, 2.0, 2.4, 3.0, 0.4],
  // larițele, brâul cu lanț și peretele de deasupra (352–500)
  [428, 14, 4, 5, 6, 0.45], [439, 2.4, 1.8, 2.1, 3.2, 0.4], [447, 2.5, 1.9, 2.4, 3.2, 0.4], [462, 2.6, 2.0, 2.4, 3.4, 0.4], [471, 2.8, 2.2, 2.8, 3.8, 0.4], [480, 2.7, 2.0, 2.4, 3.4, 0.4], [490, 2.8, 2.1, 2.6, 3.6, 0.4], [499, 2.6, 1.8, 2.0, 3.0, 0.4],
  [530, 2.5, 1.8, 2.0, 3.2, 0.4], [539, 2.6, 1.9, 2.2, 3.2, 0.4],
  // câmpul de bolovani din viroagă (640–650)
  [598, 1.5, 1.1, 0.9, 1.4, 0.35], [640, 1.7, 1.0, 0.8, 1.3, 0.35], [700, 2.2, 1.6, 1.3, 1.9, 0.35], [704, -2.0, 1.4, 1.1, 1.6, 0.35], [708, 3.4, 2.2, 1.8, 2.6, 0.4], [711, -3.4, 1.9, 1.5, 2.2, 0.4], [714, 1.8, 1.2, 0.9, 1.4, 0.35],
  // serpentina strânsă (705–735)
  [768, 1.9, 1.5, 1.6, 2.4, 0.4], [777, -2.0, 1.4, 1.2, 2.0, 0.4], [784, 2.2, 1.6, 1.9, 2.8, 0.4], [792, 2.3, 1.7, 2.0, 2.8, 0.4], [800, 2.2, 1.6, 1.7, 2.6, 0.4], [816, 2.6, 2.0, 2.4, 3.4, 0.4], [826, 2.8, 2.2, 2.7, 3.6, 0.4],
  // peretele cu cablu (780–850)
  [904, 2.4, 1.7, 2.2, 3.4, 0.4], [914, 2.6, 2.0, 2.6, 3.6, 0.4], [932, 2.5, 1.8, 2.3, 3.4, 0.4], [944, 2.7, 2.1, 2.9, 3.8, 0.4], [956, 2.5, 1.9, 2.4, 3.4, 0.4], [966, 2.4, 1.7, 2.0, 3.0, 0.4],
  // pădurea de molizi și coborârea la râu
  [1071, 2.6, 2.4, 2.3, 3.0, 0.4, "muschi"], [1129, 1.7, 1.1, 0.9, 1.4, 0.35], [1139, 2.4, 1.7, 1.4, 2.0, 0.35], [1143, -2.2, 1.5, 1.2, 1.8, 0.35], [1156, 2.2, 1.6, 1.3, 2.0, 0.35],
  // cheile: lespezi mari, netede, de amândouă părțile (1000–1075)
  [1172, 2.6, 2.4, 2.2, 4.2, 0.4, "neted"], [1183, 3.0, 2.8, 3.2, 5.0, 0.4, "neted"], [1194, 3.2, 3.0, 3.8, 5.4, 0.4, "neted"], [1205, 2.9, 2.6, 3.0, 4.8, 0.4, "neted"], 
  // hornul dintre lespezi (1022–1046): lanțul e prins de lespedea din stânga, spre râu; mai jos, cablul e pe blocul din dreapta (1054–1066)
  [1190, -1.65, 1.6, 2.4, 4.8, 0.42, "neted"], [1194.2, -1.75, 1.7, 2.7, 4.8, 0.42, "neted"], [1198.4, -1.65, 1.6, 2.4, 4.6, 0.42, "neted"], [1202.6, -1.7, 1.6, 2.2, 4.4, 0.42, "neted"], [1206.4, -1.65, 1.5, 2.0, 4.0, 0.42, "neted"],
  [1218.5, 1.95, 2.2, 3.0, 5.0, 0.4], [1223.8, 2.0, 2.2, 3.3, 5.2, 0.4], [1229, 1.95, 2.0, 2.7, 4.6, 0.4],
  [1186, -24, 8, 11, 12, 0.4, "neted"], [1202, -25, 9, 12, 12, 0.4, "neted"], [1218, -23, 7, 9, 11, 0.4, "neted"],
  [1168, -2.4, 1.9, 1.5, 3.0, 0.4, "neted"], [1176, -2.6, 1.8, 1.3, 2.8, 0.45, "neted"], [1178, 2.1, 1.7, 1.9, 3.2, 0.4, "neted"], [1183, -2.3, 1.7, 1.6, 3.2, 0.45, "neted"], [1189, 2.0, 1.6, 2.0, 3.4, 0.4, "neted"], [1200, 2.1, 1.7, 2.2, 3.6, 0.4, "neted"], [1209, -2.3, 1.7, 1.4, 3.0, 0.45, "neted"], [1211, 2.0, 1.5, 1.7, 3.0, 0.4, "neted"], [1223, -2.2, 1.5, 1.0, 2.6, 0.5, "neted"], [1234, 2.0, 1.4, 1.3, 2.4, 0.4, "neted"],
  // a doua trecere și lespedea de conglomerat (1110–1165)
  [1264, 2.0, 1.4, 1.1, 1.8, 0.35], [1280, -2.2, 1.6, 1.3, 2.0, 0.35], [1284, 2.3, 1.7, 1.5, 2.2, 0.35], [1299, 2.5, 2.0, 2.2, 3.6, 0.4], [1308, 2.7, 2.2, 2.6, 4.0, 0.4], [1317, 2.5, 1.9, 2.1, 3.4, 0.4],
  // pădurea cu flori și blocurile din ea
  [1495, 2.8, 2.6, 2.4, 3.2, 0.4, "muschi"], [1561, 3.0, 2.8, 2.6, 3.4, 0.4, "muschi"], [1610, -3.2, 1.6, 1.2, 2.0, 0.4, "muschi"],
  // peretele de conglomerat (1366–1405)
  [1716, 2.3, 1.6, 2.0, 3.4, 0.4], [1730, 2.4, 1.8, 2.4, 3.8, 0.4], [1745, 2.3, 1.7, 2.2, 3.6, 0.4], [1760, 2.4, 1.8, 2.5, 3.8, 0.4], [1773, 2.3, 1.6, 2.0, 3.4, 0.4],
  // făgetul: stânca aplecată peste potecă și blocurile cu mușchi
  [1873, 2.8, 2.6, 3.4, 4.6, 0.3, "muschi"], [1990, 2.6, 1.6, 1.3, 2.0, 0.4, "muschi"], [2113, 2.0, 1.7, 1.4, 2.1, 0.35, "muschi"], [2140, 2.4, 1.5, 1.2, 1.9, 0.35, "muschi"],
  // ultima trecere peste râu, stânca de deasupra ei și albia de mai jos (1650–1750)
  [2160, 2.6, 1.8, 1.4, 2.2, 0.35], [2164, -2.8, 2.0, 1.6, 2.4, 0.35], [2172, 2.4, 1.6, 1.3, 2.0, 0.35], [2176, -2.6, 1.7, 1.3, 2.2, 0.35], [2206, 2.9, 2.8, 3.6, 5.2, 0.3, "muschi"], [2214, 3.1, 2.6, 3.2, 4.4, 0.3, "muschi"],
  [2280, 2.2, 1.5, 1.2, 1.8, 0.35], [2285, -2.3, 1.7, 1.3, 2.0, 0.35], [2386, 2.4, 1.8, 2.0, 3.0, 0.4, "muschi"], [2398, 2.6, 2.0, 2.4, 3.4, 0.4, "muschi"],
  [2560, 2.6, 1.6, 1.4, 2.2, 0.4, "muschi"], [2655, 2.4, 1.5, 1.3, 2.0, 0.4, "muschi"], [2773, 2.8, 3.0, 2.8, 3.8, 0.35, "muschi"],
  // scara culcată sub perete și peretele ud (1868–1890)
  [2882, 2.4, 1.8, 2.6, 3.8, 0.4, "muschi"], [2893, 2.6, 2.0, 3.0, 4.2, 0.4, "muschi"], [2905, 2.5, 1.9, 2.7, 3.8, 0.4, "muschi"], [2945, 2.5, 1.8, 2.4, 3.6, 0.4, "muschi"], [2958, 2.7, 2.1, 3.0, 4.2, 0.4, "muschi"], [2972, 2.5, 1.9, 2.4, 3.6, 0.4, "muschi"],
  [3090, 2.9, 1.8, 1.4, 2.2, 0.4, "muschi"], [3210, 3.2, 1.6, 1.2, 2.0, 0.4, "muschi"],
  // bolovanii de la cabană
  [-22, 7, 1.5, 1.3, 1.8, 0.35], [-9, 6, 1.1, 0.9, 1.3, 0.35], [246, -2.1, 0.8, 0.6, 1.0, 0.3], [296, -1.6, 0.6, 0.5, 0.7, 0.3],
];

/** marcajele pictate pe piatră (cruce albastră): [s, lateral]. Cele de pe arbori sunt cu lateralul peste 100: [s, 100 + lateral]. */
const MARCAJE: Reteta["marcaje"] = [
  [13, 1.5], [150, 1.5], [246, 1.6], [362, 1.7], [598, 1.35], [640, 1.5], [657, 1.4], [674, 1.3], [692, 1.3], [706, 1.5], [769, 1.3], [949, 1.45], [1022, 101.6], [1130, 1.5], [1174, 1.45], [1184, 1.6], [1211, 1.5], [1221, 1.4], [1466, 101.5],
  [1640, 101.6], [1833, 101.4], [1935, 101.5], [2060, 101.6], [2152, 1.7], [2240, 101.5], [2330, 101.5], [2520, 101.4], [2640, 101.5], [2790, 101.6], [3010, 101.8], [3140, 101.9], [3280, 102.1], [3440, 102.9],
];
/** stâlpii cu săgeți de la cabană */
const STALPI: Reteta["stalpi"] = [[-14, 4.2, [["Bușteni", "Valea Jepilor", -0.25], ["Crucea Caraiman", "peste brâu", 0.7]]], [-1, -3.4, [["Bușteni", "Valea Jepilor", -0.25]]]];

const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Cabana Caraiman" }, { s: 100, nume: "Sub perete" }, { s: 166, nume: "Lanțul de sus" }, { s: 256, nume: "Serpentina" }, { s: 299, nume: "Lespedea cu lanț" },
  { s: 434, nume: "Lanțul de la larițe" }, { s: 526, nume: "Cablul de sub serpentină" }, { s: 562, nume: "Versantul cu iarbă înaltă" }, { s: 700, nume: "Viroaga cu bolovani" }, { s: 768, nume: "Serpentina strânsă, cu cablu" }, { s: 838, nume: "Grohotișul" },
  { s: 900, nume: "Peretele cu cablu" }, { s: 980, nume: "Pădurea de molizi și larițe" }, { s: 1140, nume: "Trecerea de sus peste râu" }, { s: 1165, nume: "Lespezile din chei" }, { s: 1240, nume: "Malul drept" }, { s: 1266, nume: "Trecerea din mijloc peste râu" },
  { s: 1296, nume: "Lespedea de conglomerat" }, { s: 1325, nume: "Poiana cu flori" }, { s: 1470, nume: "Pădurea de foioase" }, { s: 1706, nume: "Brâul cu lanț de sub perete" }, { s: 1786, nume: "Făgetul abrupt" }, { s: 1955, nume: "Făgetul de lângă râu" },
  { s: 2160, nume: "Trecerea de jos peste râu" }, { s: 2190, nume: "Pe malul drept" }, { s: 2408, nume: "Poteca îngustă din făget" }, { s: 2876, nume: "Treptele cu cablu" }, { s: 2930, nume: "Peretele ud" }, { s: 3000, nume: "Pădurea de deasupra Buștenilor" }, { s: 3356, nume: "Drumul forestier" },
];

/** pereții pe care relieful de 30 m îi netezește: [s de la, până la, laterala piciorului, cât de înalt] */
const PERETI: Reteta["pereti"] = [
  [98, 226, 27, 24], [455, 503, 2, 14], [434, 453, 2, 10], [524, 546, 2.2, 8], [806, 838, 3, 12], [894, 980, 2, 22], [1164, 1236, 3.4, 14], [1290, 1328, 2.4, 12], [1700, 1784, 1.9, 26], [1860, 1888, 5, 8], [2198, 2224, 5, 9], [2380, 2404, 5, 8], [2868, 2922, 2.4, 15], [2932, 2990, 3.6, 14],
];
/** arborii de lângă potecă pe care harta coroanelor nu îi prinde: [s, lateral, înălțime] */
const ARBORI: Reteta["arbori"] = [
  [100, -9, 6], [112, -8, 5], [119, -7, 8], [123, -9, 9], [121, 12, 9], [128, 16, 7], [140, 15, 6], [416, -8, 9], [432, -7, 11], [441, -9, 13], [452, -6, 9], [462, -5, 14], [470, -6, 12], [479, -7, 13], [486, -5, 10], [497, -8, 12], [505, -6, 9], [476, 9, 8], [462, 10, 7],
  [720, -6, 9], [729, -7, 11], [738, -5, 8], [746, -8, 13], [755, -6, 10], [733, 9, 8], [822, -6, 10], [832, -8, 12], [846, -6, 14], [852, -9, 11], [862, -6, 13], [870, 7, 9], [874, -7, 12], [884, -5, 10], [890, 6, 8], [912, -7, 9], [930, -8, 11], [952, -7, 12], [968, -6, 10],
  [985, 4, 14], [992, -5, 16], [1000, 5, 15], [1008, -4, 17], [1016, 3.6, 16], [1026, -5, 15], [1034, 4, 14], [1044, -4, 16], [1054, 5, 13], [1062, -5, 15], [1084, 5, 14], [1096, -4, 13], [1108, 5, 12], [1118, -5, 14], [1463, 3, 5],
];
const CODRU: Reteta["codru"] = [[980, 1135, 3], [1466, 1700, 4], [1786, 2150, 6], [2180, 2270, 4], [2294, 2872, 6], [2922, 3352, 7], [3360, 3620, 4]];
const FETE: Reteta["fete"] = [
  [566, 590, -5, 6, "grohotis", 0.7], [628, 672, -1.5, 5, "pamant", 0.8], [698, 716, -14, 16, "grohotis", 1], [838, 858, -9, 14, "grohotis", 0.8], [840, 856, 1, 9, "pamant", 0.9], [924, 992, -26, -2.5, "galben", 0.95], [958, 970, -2, 3, "neted", 0.9],
  [1160, 1242, -26, 14, "neted", 1], [1292, 1324, -4, 7, "neted", 0.35], [1702, 1784, -1.2, 5, "neted", 0.25], [2272, 2292, -10, 14, "grohotis", 1], [2376, 2404, -8, 3, "grohotis", 0.6],
];
const PLANTE: Reteta["plante"] = [
  [546, 562, "brusture", 5, -5, 5], [578, 592, "brusture", 3, -4, 5], [570, 640, "stevie", 1.6, -6, 6], [640, 700, "stevie", 0.8, -5, 6], [858, 896, "feriga", 1.4, -6, 6], [980, 1130, "feriga", 1.6, -8, 8], [1070, 1100, "brusture", 1.5, -6, 5], [1240, 1262, "brusture", 2.5, -5, 6],
  [1324, 1460, "brusture", 2.4, -7, 7], [1360, 1406, "zburatoare", 9, -6, 7], [1330, 1470, "zburatoare", 1.4, -8, 8], [1330, 1500, "feriga", 1.6, -8, 8], [1500, 1700, "feriga", 1.8, -9, 9], [1470, 1640, "brusture", 0.7, -5, 5], [2020, 2066, "brusture", 5, -7, 4], [2180, 2240, "brusture", 1.4, -6, 3], [1800, 2150, "feriga", 0.35, -8, 8],
  [2300, 2860, "feriga", 0.5, -8, 8], [2920, 2995, "feriga", 2, -5, 6], [2990, 3350, "feriga", 0.9, -9, 9], [3356, 3600, "brusture", 0.9, -7, 7], [3356, 3600, "feriga", 0.8, -10, 10],
];
const FIARE: Reteta["fiare"] = [[782, -0.75, 1.1, false], [906, -0.7, 1.0, false], [930, -0.72, 1.05, false], [934.5, -0.75, 1.1, false], [939, -0.72, 1.0, false], [943.5, -0.75, 1.05, false], [2843, -0.7, 1.1, true]];
const SCARI: Reteta["scari"] = [[2879, 2912]];
const BUSTENI: Reteta["busteni"] = [
  [1663, 1.7, 8, 7, 0.19], [1845, 1.6, 20, 5, 0.17], [2070, -4, 60, 8, 0.2], [2095, 5, 110, 9, 0.22], [2126, 3.5, 35, 6, 0.14], [2312, -5, 75, 9, 0.2], [2440, 5, 100, 10, 0.24], [2590, -4.5, 80, 9, 0.2], [2700, 5, 70, 8, 0.2],
  [3010, 2.6, 12, 9, 0.26], [3017, 4.5, 40, 10, 0.24], [3024, -3.4, 25, 8, 0.2], [3105, 5, 95, 10, 0.24], [3190, -4.5, 30, 9, 0.2], [3300, 4.5, 55, 8, 0.2],
];
const CIOTURI: Reteta["cioturi"] = [[1707, -1.0, 0.16, 0.35], [1846, 1.5, 0.3, 0.55], [2030, 2.4, 0.28, 0.5], [2365, 1.8, 0.26, 0.45], [2610, 1.9, 0.3, 0.5], [3040, 2.5, 0.34, 0.5], [3230, -2.6, 0.32, 0.45]];
const RADACINI: Reteta["radacini"] = [[985, 1062, 30], [1500, 1640, 26], [1786, 1946, 60], [1970, 2140, 36], [2300, 2372, 18], [2406, 2480, 44], [2500, 2760, 60], [2790, 2870, 20], [3000, 3340, 60]];

const jepiiMici: Reteta = {
  id: "jepii-mici", nume: "Jepii Mici", descriere: "Tot traseul, de la Cabana Caraiman până deasupra Buștenilor",
  sensuri: [
    { nume: "Coborâre", verb: "Coboară", bucata: "De la Cabana Caraiman la Bușteni", capat: "Ai coborât tot traseul", rest: "Drumul forestier duce mai departe, în Bușteni." },
    { nume: "Urcare", verb: "Urcă", bucata: "De la Bușteni la Cabana Caraiman", capat: "Ai urcat tot traseul", rest: "Ai ajuns la Cabana Caraiman." },
  ],
  video: "https://youtu.be/TWVETXPuM9A", autor: "magia muntelui", lungime: 3548, cabana: [-109.4, 29.7, 127.3, -121.3, 19.8], privire: [-1.9, -2.2, 0.08], semn: { forma: "cruce", culoare: "#1c66b8" },
  iarba: [[-99, 0, 0.55, 0, 0], [-99, 14, 1, 0, 0.11], [556, 1470, 1.25, 0, 0], [1290, 1480, 1, 0.03, 0]],
  ancore: ANCORE, bucati: BUCATI, lanturi: LANTURI, periculoase: PERICULOASE, hauri: HAURI, stanci: STANCI, marcaje: MARCAJE, stalpi: STALPI, locuri: LOCURI, pereti: PERETI, arbori: ARBORI, codru: CODRU,
  sus: [[434, 453, -1], [455, 503, 1], [506, 549, -1], [776, 807, -1], [810, 1030, 1], [1160, 1262, -1], [1290, 1330, 1], [1700, 1935, 1], [2180, 2460, -1], [2864, 2950, -1]],
  fete: FETE, plante: PLANTE, fiare: FIARE, scari: SCARI, busteni: BUSTENI, cioturi: CIOTURI, radacini: RADACINI,
};
export default jepiiMici;
