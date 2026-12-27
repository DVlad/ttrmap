// UTMB, secțiunea 24: Champex-Lac – Plan de l'Au. Metrii sunt de la parcarea nepavată de la Champex-Lac (s = 0). Secunda din film ↔ metrul: repere (răscruci, case, poduri, serpentine) și altitudinea scrisă pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale. Până la metrul 1800 muntele e la dreapta mersului (lacul e la stânga, adică −); de acolo încolo muntele e la stânga (`sus`).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[82, 40], [95, 75], [117, 122], [132, 165], [147, 205], [159, 236], [171, 270], [180, 300], [198, 400], [210, 440], [225, 480], [246, 540], [258, 575], [270, 610], [282, 650], [300, 705], [312, 745], [324, 780], [339, 832], [354, 878], [378, 945], [390, 975], [402, 1003], [414, 1030], [438, 1095], [462, 1165], [486, 1230], [510, 1305], [534, 1368], [542, 1390], [578, 1470], [582, 1480], [594, 1503], [618, 1573], [642, 1641], [666, 1714], [680, 1750], [690, 1795], [714, 1895], [732, 1970], [738, 1997], [766, 2105], [810, 2277], [816, 2295], [842, 2375], [858, 2415], [881, 2493], [906, 2577], [930, 2667], [966, 2807], [990, 2893], [1014, 2985], [1050, 3115], [1086, 3230], [1122, 3367], [1146, 3470], [1182, 3595], [1206, 3695], [1224, 3780], [1242, 3820], [1266, 3890], [1290, 3965], [1314, 4060], [1338, 4155], [1362, 4210], [1374, 4240], [1398, 4290], [1422, 4350], [1434, 4415], [1446, 4443], [1470, 4495], [1494, 4545], [1518, 4590], [1530, 4615], [1546, 4667], [1554, 4700], [1586, 4785], [1602, 4837], [1610, 4865], [1618, 4893]];
const BUCATI: Reteta["bucati"] = [
  // drumul îngust de asfalt de la parcare
  { de: -40, lat: 3.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.15 },
  { de: 205, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  // aleea de pe malul lacului
  { de: 236, lat: 2.3, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 412, lat: 1.9, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  // trotuarul străzii mari
  { de: 612, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 1180, lat: 1.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // poteca de lângă parapet
  { de: 1386, lat: 0.9, pietris: 0.12, bolovani: 0.02, stanca: 0, mal: 0.2 },
  { de: 1474, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 1785, lat: 5.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // drumul forestier, cu pietriș cenușiu
  { de: 1991, lat: 2.9, pietris: 0.55, bolovani: 0, stanca: 0, mal: 0.25 },
  { de: 3035, lat: 2.8, pietris: 0.45, bolovani: 0, stanca: 0, mal: 0.25, verde: 0.2 },
  { de: 3165, lat: 2.6, pietris: 0.4, bolovani: 0, stanca: 0, mal: 0.25, verde: 0.45 },
  { de: 3455, lat: 2.5, pietris: 0.2, bolovani: 0.02, stanca: 0, mal: 0.25, verde: 0.65 },
  { de: 3580, lat: 2.6, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0.3, verde: 0.15 },
  // ridicătura, cu pietre bătute în drum
  { de: 3675, lat: 2.8, pietris: 0.35, bolovani: 0.22, stanca: 0.05, mal: 0.4, verde: 0.1 },
  { de: 3845, lat: 2.9, pietris: 0.45, bolovani: 0.16, stanca: 0.03, mal: 0.4 },
  { de: 4035, lat: 2.8, pietris: 0.6, bolovani: 0.02, stanca: 0, mal: 0.3 },
  // scurtătura prin pădure
  { de: 4157, lat: 0.9, pietris: 0.15, bolovani: 0.2, stanca: 0.05, mal: 0.6 },
  { de: 4225, lat: 0.9, pietris: 0.1, bolovani: 0.07, stanca: 0, mal: 0.6 },
  { de: 4345, lat: 0.8, pietris: 0.3, bolovani: 0.3, stanca: 0.05, mal: 0.4 },
  { de: 4403, lat: 1.1, pietris: 0.7, bolovani: 0.7, stanca: 0.1, mal: 0.4 },
  { de: 4463, lat: 0.9, pietris: 0.15, bolovani: 0.12, stanca: 0, mal: 0.5 },
  { de: 4583, lat: 1, pietris: 0.4, bolovani: 0.4, stanca: 0, mal: 0.3 },
  { de: 4627, lat: 0.9, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.3 },
  { de: 4667, lat: 1.8, pietris: 0.2, bolovani: 0.04, stanca: 0, mal: 0.3, verde: 0.4 },
  // drumul de la Plan de l'Au
  { de: 4707, lat: 3, pietris: 0, bolovani: 0, stanca: 0, mal: 0.15 },
  { de: 4865, lat: 4.4, pietris: 0.5, bolovani: 0, stanca: 0, mal: 0.05 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul, laterala] */
const DRUMURI: Reteta["drumuri"] = [[-40, 236, 4, "asfalt"], [236, 412, 2.3, "beton"], [412, 706, 1.9, "pavaj"], [706, 1190, 1.8, "asfalt"], [1190, 1386, 2.2, "asfalt"], [1474, 1785, 5.8, "asfalt"], [1785, 1991, 5.6, "asfalt"], [4707, 4867, 3, "asfalt"]];
/** șoseaua de lângă trotuar, parcările, marginile de pietriș */
const CURTI: Reteta["curti"] = [
  // parcarea nepavată de la început
  [-60, 34, -56, -2.2, "pietris"], [132, 186, -9, -2, "asfalt"],
  // răscrucea de la lac, apoi șoseaua, la dreapta aleii
  [188, 238, -13, -2, "asfalt"], [212, 240, 2, 9, "asfalt"],
  [236, 412, -2.6, -1.1, "pietris"], [240, 248, 2.6, 9, "asfalt"], [248, 254, 2.6, 9, "asfalt"], [254, 330, 2.6, 9, "asfalt"], [330, 592, 4.6, 10.2, "asfalt"], [592, 598, 3.6, 9.8, "asfalt"], [598, 604, 2.5, 8.6, "asfalt"], [604, 610, 1.4, 7.4, "asfalt"], [610, 646, 0.7, 6.8, "asfalt"], [646, 706, 0.7, 8, "asfalt"], [706, 962, 0.4, 7.8, "asfalt"], [962, 1188, 0.4, 6.8, "asfalt"], [1188, 1376, 0.4, 4.4, "asfalt"], [1376, 1388, 0.4, 6, "asfalt"], [1388, 1474, 1.7, 7.8, "asfalt"],
  // fața hotelului, piețele și parcările de pe strada mare
  [240, 330, 9, 13, "asfalt"], [560, 600, 10.2, 14, "asfalt"], [690, 830, -5, -0.4, "pavaj"], [700, 840, 7.8, 11, "asfalt"], [838, 868, -16, -0.4, "asfalt"], [892, 935, 7.8, 10.5, "pavaj"], [936, 962, -14, -0.4, "asfalt"], [968, 1004, 6.8, 11, "asfalt"], [1004, 1026, -9, -0.4, "asfalt"], [1084, 1106, -4, -0.4, "asfalt"], [1172, 1190, 6.8, 9, "asfalt"], [1190, 1220, 4.4, 7, "asfalt"], [1240, 1262, 4.4, 6.5, "asfalt"], [1256, 1272, -7, -0.4, "asfalt"], [1366, 1392, 6.4, 13, "asfalt"], [1366, 1386, -7, -0.4, "asfalt"],
  // Champex d'en Haut: garajele, apoi parcarea mare
  [1474, 1485, -9, -2.6, "asfalt"], [1497, 1553, -5, -2.6, "asfalt"], [1565, 1629, -6.5, -2.6, "asfalt"], [1629, 1761, -20, -2.6, "asfalt"], [1583, 1679, 2.6, 6, "asfalt"], [1761, 1791, -12, -2.6, "pietris"],
  [1969, 1991, -6, -2.6, "asfalt"], [2262, 2280, -6, -1.4, "pietris"], [2989, 3025, -4.5, -1.4, "pietris"],
  // curtea stânei
  [4703, 4723, -5, -1.3, "asfalt"], [4823, 4865, -4, -1.4, "pietris"], [4861, 4945, -13, -2, "pietris"],
];
const LINII: Reteta["linii"] = [[242, 330, 5.8, true], [330, 606, 7.4, true], [612, 962, 4.4, true], [962, 1190, 3.8, true], [1200, 1366, 1.6, true], [1210, 1366, -0.9, false], [1480, 1785, 1.6, true], [1493, 1775, -1.8, true], [1791, 1969, 0, true]];
const IMPREJMUIRI: Reteta["imprejmuiri"] = [
  [107, 140, 2.8, 1.7, "zid"], [140, 150, 3.4, 1, "zid"], [180, 199, 2.9, 1.5, "viu"], [201, 214, 3, 1.6, "viu"],
  // zidurile de peste șosea
  [288, 346, 10.2, 1.4, "zid"], [395, 440, 11.4, 2.2, "zid"], [440, 558, 11.2, 1.8, "zid"], [440, 558, 11.5, 2.6, "lemn"], [598, 642, 9.2, 2.8, "zid"],
  [826, 846, 8.6, 1.2, "viu"], [868, 934, -1.6, 1.1, "lemn"], [964, 1002, -1.5, 1.1, "lemn"], [1024, 1030, -1.5, 1.1, "lemn"], [1040, 1064, 8, 2.4, "zid"], [1060, 1080, -1.6, 1.1, "metal"], [1078, 1152, 9.4, 1, "lemn"], [1126, 1140, -1.6, 1, "zid"], [1152, 1176, 8.2, 1.2, "zid"], [1272, 1312, 5.4, 0.9, "lemn"],
  // poteca de lângă parapet
  [1390, 1470, 1.15, 0.8, "glisiera"], [1428, 1452, 9.4, 1, "zid"], [1484, 1493, 8, 1.6, "viu"], [1499, 1525, 6.6, 0.9, "lemn"],
  [4717, 4847, 2.9, 0.9, "sarma"], [4769, 4833, -2.9, 1, "lemn"], [4869, 4891, 3.4, 0.8, "sarma"],
];
const CASE: Reteta["caseAltfel"] = [
  [149, { fel: -1 }], [160, { fel: -1 }], [147, { fel: -1 }], 
  // spre lac
  [88, { etaje: 3, pereti: "lemn", acoperis: "maro" }], [84, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [73, { etaje: 2, pereti: "alb", acoperis: "tabla" }], [142, { etaje: 1, pereti: "alb", acoperis: "ardezie" }], [70, { etaje: 4, pereti: "alb", acoperis: "maro" }], [66, { etaje: 3, pereti: "lemn", acoperis: "maro" }], [77, { etaje: 4, pereti: "crem", acoperis: "ardezie" }], [79, { etaje: 4, pereti: "crem", acoperis: "ardezie" }],
  [72, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [75, { etaje: 4, pereti: "lemn", acoperis: "ardezie" }], [71, { etaje: 3, pereti: "lemn", acoperis: "ardezie" }], [162, { etaje: 1, pereti: "gri", acoperis: "tabla" }], [74, { etaje: 4, pereti: "gri", acoperis: "tabla" }], [68, { etaje: 5, pereti: "alb", acoperis: "ardezie" }], [76, { etaje: 2, pereti: "lemn" }], [83, { etaje: 4, pereti: "alb", acoperis: "maro" }],
  // strada mare
  [85, { etaje: 1, pereti: "lemn" }], [100, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [1, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [96, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [2, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [55, { etaje: 2, pereti: "alb", acoperis: "ardezie" }], [90, { etaje: 5, pereti: "lemn", acoperis: "ardezie" }], [48, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [0, { etaje: 2, pereti: "gri", acoperis: "tabla" }], [47, { etaje: 4, pereti: "alb", acoperis: "maro" }], [146, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [17, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [24, { etaje: 7, pereti: "gri", acoperis: "tabla" }], [31, { etaje: 3, pereti: "lemn", acoperis: "maro" }],
  // urcușul
  [30, { etaje: 3, pereti: "lemn", acoperis: "ardezie" }], [157, { etaje: 1, pereti: "lemn" }], [32, { etaje: 3, pereti: "lemn", acoperis: "ardezie" }], [141, { etaje: 1, pereti: "alb" }], [44, { etaje: 4, pereti: "alb", acoperis: "maro" }], [33, { etaje: 2, pereti: "lemn" }], [122, { etaje: 3, pereti: "lemn", acoperis: "maro" }], [118, { etaje: 1, pereti: "lemn" }], [114, { etaje: 2, pereti: "lemn" }], [121, { etaje: 2, pereti: "lemn" }], [125, { etaje: 3, pereti: "lemn", acoperis: "maro" }],
  [109, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [116, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [115, { etaje: 1, pereti: "lemn" }], [127, { etaje: 3, pereti: "crem", acoperis: "maro" }], [111, { etaje: 3, pereti: "crem", acoperis: "maro" }], [119, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [124, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [123, { etaje: 1, pereti: "lemn" }],
  [15, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [13, { etaje: 1, pereti: "lemn" }], [164, { etaje: 1, pereti: "lemn" }], [173, { etaje: 1, pereti: "lemn" }],
];
/** case care nu sunt pe hartă, puse din ochi după film: [s, lateral, lungime, lățime, etaje, pereți, rotire] */
const CASE_PUSE: Reteta["casePuse"] = [
  [116, -20, 13, 12, 2, "crem"],
  // casa albă și prăvăliile de lângă trotuar
  [748, -9.5, 14, 11, 3, "alb", 90], [764, -9, 12, 10, 2, "lemn"],
  // hotelul galben, garajele de sub pajiște
  [932, 18, 36, 13, 4, "crem"], [984, 14, 20, 6, 1, "gri"], [1192, 11, 24, 6, 1, "crem"], [1217, 12, 12, 10, 2, "lemn", 90], [1250, 9.6, 18, 6, 1, "crem"], [1264, -9, 8, 4, 1, "lemn"],
  [1525, -8.4, 24, 5.5, 1, "lemn"],
  // stâna de la Plan de l'Au: casa cu pridvor (grajdul lung vine din date/utmb-24.py)
  [4841, -9.5, 11, 10, 1, "lemn", 90],
];
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Champex-Lac, parcarea" }, { s: 236, nume: "Malul lacului" }, { s: 480, nume: "Aleea de pe mal" }, { s: 612, nume: "Fântâna de la lac" }, { s: 740, nume: "Strada mare" }, { s: 1010, nume: "Urcușul din stațiune" }, { s: 1390, nume: "Poteca de lângă parapet" }, { s: 1553, nume: "Champex d'en Haut" }, { s: 1993, nume: "Drumul forestier" }, { s: 2291, nume: "Podul peste Durnand d'Arpette" }, { s: 3780, nume: "Ridicătura din pădure" }, { s: 4157, nume: "Scurtătura prin pădure" }, { s: 4419, nume: "Pârâul din pădure" }, { s: 4625, nume: "Pajiștea de sub versant" }, { s: 4876, nume: "Plan de l'Au" }];
const PUNTI: Reteta["punti"] = [[2284, 2298, 3.6, 0, "scandura"]];
/** stâncile de lângă drum, mai mari decât pietrele răzlețe */
const STANCI: Reteta["stanci"] = [
  [44, 4.2, 2.2, 2.6, 5, 0.6], [51, 4.4, 2, 2.2, 4, 0.6], [2097, -6, 3.2, 2.4, 4, 0.6, "muschi"], [2329, 3, 1, 0.7, 1.2, 0.3], [2483, 4.6, 2.2, 1.6, 2.4, 0.4], [2497, 3, 1, 1.5, 1.4, 0.3], [2525, 6, 3, 2.6, 5, 0.8, "muschi"], [2675, 4.6, 1.5, 1.1, 1.7, 0.3], [2682, 6, 1.3, 1.2, 1.5, 0.3], [2719, -4.6, 3, 2.2, 3.6, 0.5, "muschi"], [2727, 5, 1.8, 1.3, 2.2, 0.4],
  [3275, 5, 2.4, 1.5, 3, 0.5, "muschi"], [3380, 5.4, 2.6, 2, 3.4, 0.6, "muschi"],
  // grămada de blocuri din dreapta ridicăturii
  ...([[3749, -4.4, 1.6], [3754, -5.6, 2], [3758, -4.2, 1.3], [3763, -5.4, 1.9], [3768, -4.4, 1.5], [3773, -6, 1.8], [3760, -7.4, 1.7], [3779, -4.8, 1.2]] as const).map(([s, l, a]): [number, number, number, number, number, number] => [s, l, a, a * 0.7, a * 1.2, 0.3]),
  [3915, 4.6, 0.9, 0.6, 1.1, 0.2], [3970, 4.2, 2.6, 2.4, 3, 0.4, "muschi"], [4185, 2.6, 1.2, 0.8, 1.5, 0.3, "muschi"], [4407, 2.4, 1.4, 0.9, 1.8, 0.3], [4411, -2, 0.9, 0.5, 1.2, 0.2], [4425, 2, 1, 0.5, 1.4, 0.2], [4431, -1.8, 0.8, 0.4, 1, 0.2], [4471, 2.6, 1.8, 1.1, 2.2, 0.3, "muschi"], [4477, 2.2, 1.2, 0.7, 1.6, 0.3], [4509, 1.6, 0.6, 0.4, 0.8, 0.1], [4619, 5.4, 1.5, 1, 1.9, 0.3], [4737, 8, 1.4, 1, 1.7, 0.3],
];
const STALPI: Reteta["stalpi"] = [[1471, -0.9, [["Champex d'en Haut", "", 0.1], ["Plan de l'Au", "", 0.1], ["Champex-Lac", "", 3.1]]], [4701, 1.9, [["Plan de l'Au", "", 0.1], ["Champex-Lac", "", 3.1]]]];
/** copaci văzuți în film, pe care harta coroanelor nu îi are lângă drum: [metrul, lateral, înălțime] */
const ARBORI: Reteta["arbori"] = [
  // pădurea de pe versantul de deasupra pajiștii și cea de după curtea stânei
  ...Array.from({ length: 90 }, (_, i): [number, number, number] => [4640 + ((i * 37) % 285), 44 + ((i * 53) % 61), 12 + ((i * 7) % 8)]),
  ...Array.from({ length: 34 }, (_, i): [number, number, number] => [4908 + ((i * 11) % 13), ((i & 1) === 1 ? -1 : 1) * (5 + ((i * 17) % 26)), 12 + ((i * 5) % 7)]),
  [62, 6, 10], [70, 8, 13], [78, 6, 9], [90, 7, 12], [97, 6, 10],
  [38, -4.4, 15], [46, -5, 13], [52, -4.6, 13], [84, 3.6, 13], [109, 4.6, 12], [226, -15, 15], [230, -20, 16],
  // malul lacului
  [303, -3.4, 6], [338, -3.2, 6], [398, 3.2, 13], [416, 3, 11], [452, -3.2, 13], [460, -3, 9], [466, 3, 5], [494, 3, 13], [500, 3.4, 12], [516, 2.9, 14], [534, -3.2, 8], [540, -3.4, 9], [546, -3, 7], [558, -3.2, 8], [642, -4, 6],
  [972, -7, 9], [978, -8, 13], [986, -6, 8], [1112, -6, 14], [1118, -7, 13], [1134, -5, 15], [1142, -6, 14], [1160, -7, 14],
  ...[1204, 1212, 1220, 1229, 1237, 1246, 1254, 1276, 1284, 1293, 1301, 1310, 1319, 1328].flatMap((s, i): [number, number, number][] => [[s, -6 - (i % 3), 13 + (i % 4) * 1.5], [s + 4, -8 - (i % 4), 15 + (i % 3)]]),
  [1398, -4, 15], [1406, -5, 13], [1424, -4, 9], [1432, -4.6, 8], [1446, -4, 9], [1456, -4, 12], [1464, -4.4, 12],
];
const CODRU: Reteta["codru"] = [[2005, 2275, 1.6], [2305, 2485, 1.8], [2545, 2885, 2.4], [2905, 2985, 1.6], [3030, 3455, 2.4], [3485, 3585, 1.4], [3665, 4155, 2], [4157, 4385, 5], [4463, 4589, 5]];
const PLANTE: Reteta["plante"] = ([[1995, 2275], [2301, 2645], [2655, 2975], [3030, 3455], [3575, 3685], [3785, 4025], [4350, 4455]] as const).flatMap(([a, b]): [number, number, "brusture" | "feriga", number, number, number][] => { const d = a > 4285 ? 0.8 : 1.7; return [[a, b, "brusture", 1.1, d, 5.5], [a, b, "brusture", 0.8, -4.6, -d], [a, b, "feriga", 0.6, d + 0.6, 7], [a, b, "feriga", 0.4, -6, -d - 0.4]]; }).concat([[4025, 4155, "feriga", 1.6, 2, 7], [3685, 3785, "feriga", 0.8, 2, 6]]);
const zar = (n: number) => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1;
/** Tufișurile de foioase de pe marginea drumului: [de la, până la, partea, din câți în câți metri, înălțimea] */
const TUFE: Reteta["tufe"] = ([[20, 60, 1, 4, 1.6], [84, 106, 1, 6, 2.2], [1408, 1452, -1, 5, 3], [1997, 2045, -1, 8, 2.2], [2315, 2365, -1, 7, 2.4], [2485, 2545, -1, 7, 2.6], [3115, 3155, 1, 9, 2.4], [3365, 3465, 1, 9, 2.4], [3575, 3745, 1, 8, 1.8], [3575, 3745, -1, 7, 2], [3785, 3845, -1, 8, 2], [4385, 4463, 1, 6, 2], [4390, 4465, -1, 5, 1.6]] as [number, number, 1 | -1, number, number][]).flatMap(([a, b, parte, pas, h]) => Array.from({ length: Math.floor((b - a) / pas) }, (_, i): [number, number, number, number] => { const q = zar(a + i), r = 0.7 + 0.6 * zar(a + i + 0.5); return [a + i * pas + pas * q, parte * ((a > 4285 ? 1.4 : 2.6) + r + 2.4 * zar(a + 3 * i)), r * 1.3, h * (0.6 + 0.6 * q)]; }));
/** fața lacului: cercuri care îl acoperă, date de relief: [x, z, raza]; malul le taie, iar cota apei e 1466,8 m */
const LAC: [number, number, number][] = [[1220, 1102, 133], [1344, 1142, 70], [1446, 1164, 65], [1232, 972, 52], [1090, 1106, 43], [1174, 980, 41], [1110, 1030, 28], [1198, 1230, 27], [1078, 1016, 26], [1040, 976, 26], [1046, 1040, 25], [1060, 988, 23], [1390, 1192, 23], [1096, 1146, 23], [1508, 1158, 22], [1132, 890, 22], [1146, 934, 21], [1022, 960, 21], [1174, 1224, 21], [1406, 1114, 20], [1506, 1180, 20], [1498, 1198, 20], [1146, 908, 20], [1306, 1200, 20], [1348, 1074, 19], [1502, 1136, 19], [1250, 924, 17], [1112, 884, 16], [1140, 998, 16], [1130, 1008, 16], [1156, 1216, 15], [1060, 1080, 15], [1262, 932, 14], [1162, 942, 14], [1080, 992, 14], [1492, 1122, 14], [1072, 1142, 14], [1308, 1006, 13], [1316, 1014, 13], [1342, 1056, 13], [1010, 944, 13], [1012, 976, 12], [1058, 1060, 12], [1422, 1106, 12], [1322, 1206, 12], [1402, 1208, 12], [1290, 1212, 12], [1486, 1212, 12], [1324, 1024, 12], [1336, 1042, 12], [1142, 1206, 12]];

const sectiunea: Reteta = {
  id: "utmb-24", nume: "UTMB 24: Champex-Lac – Plan de l'Au", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 24",
  sensuri: [
    { nume: "Spre Plan de l'Au", verb: "Spre Plan de l'Au", bucata: "De la Champex-Lac la Plan de l'Au", capat: "Ai ajuns la Plan de l'Au", rest: "Aici se termină secțiunea 24." },
    { nume: "Spre Champex-Lac", verb: "Spre Champex-Lac", bucata: "De la Plan de l'Au la Champex-Lac", capat: "Ai ajuns la Champex-Lac", rest: "Aici începe secțiunea 24." },
  ],
  video: "https://youtu.be/9klxOKLcuQw", autor: "Trail With Ben", lungime: 4882, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  vreme: { toamna: 0, nori: 0, senin: 1 }, larice: 0.08, foioase: -150, pamantNegru: [-536, -572], zarePadure: [150, 1500, 1150], inierbat: 0.4, ziduriInLung: true, tufeVerzi: true, pamantTon: [0.83, 0.92, 1.05], rauLat: 0.5,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 0.72, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e, padure: 1.25 },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, curti: CURTI, linii: LINII, imprejmuiri: IMPREJMUIRI, caseAltfel: CASE, casePuse: CASE_PUSE, locuri: LOCURI, punti: PUNTI,
  lacuri: LAC.map(([x, z, r]): [number, number, number, number, number] => [x, z, r, r, -433.18]), felinare: [[240, 612, 62, -1.7], [628, 700, 34, -1.3], [860, 980, 60, -1.4]],
  sus: [[-60, 1785, -1], [1785, 4955, 1]],
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, marcaje: [], stalpi: STALPI, harti: [[2001, -4.6, 1989]], pereti: [], arbori: ARBORI, codru: CODRU, tufe: TUFE,
  fete: [[1995, 4155, 1.5, 12, "iarba", 1], [1995, 4155, -12, -1.5, "iarba", 1], [4345, 4463, -10, 10, "iarba", 1], [4591, 4715, -14, 14, "iarba", 1], [4161, 4385, -8, 8, "pamant", 0.35], [4485, 4585, -8, 8, "pamant", 0.35], [4403, 4427, -3, 3, "grohotis", 0.6], [3675, 3785, -3, 2.4, "pamant", 0.3], [236, 412, -5, -1.2, "grohotis", 0.4]],
  plante: PLANTE, fiare: [], scari: [], busteni: [[4323, 5, 40, 6, 0.1], [4555, 4, 70, 5, 0.13], [4560, 6, 30, 6, 0.1], [4567, 3.4, 110, 4, 0.1]], cioturi: [], radacini: [[4175, 4335, 14], [4530, 4589, 12]],
  iarba: [[-60, 236, 0.35, 0.1, 0.05], [236, 470, 0.18, 0.02, 0], [470, 494, 0.5, 1, 0.1], [494, 706, 0.18, 0.02, 0], [706, 1000, 0.2, 0.02, 0], [1000, 1480, 0.45, 0.08, 0.05], [1480, 1785, 0.3, 0.05, 0.05], [1785, 1991, 0.7, 0.1, 0.25], [1991, 2305, 0.8, 0.08, 0.35], [2305, 3455, 0.7, 0.08, 0.1], [3455, 3585, 1.3, 0.05, 0.2], [3585, 4157, 0.7, 0.06, 0.08], [4157, 4385, 0.3, 0, 0], [4385, 4465, 0.8, 0.02, 0.05], [4465, 4589, 0.25, 0, 0], [4589, 4707, 0.6, 0.15, 0.08], [4707, 4945, 0.4, 0.08, 0.05]],
};
export default sectiunea;
