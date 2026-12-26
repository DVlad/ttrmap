// Ce s-a văzut în video, pe metri de la belvederea din Valea Gaura (s = 0) la Șaua Polițe. Poteca nu e pe hartă, are doar marcaj neoficial:
// linia vine din date/belvedere-polite.py, iar secunda din video ↔ metrul din potecă e potrivită pe ce se vede și în harta coroanelor.
// Lateralul e în metri de la mijlocul potecii: + spre munte (dreapta mersului), − spre vale (stânga).
import type { Reteta } from "../reteta";

/** [secunda din video, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[24, 0], [300, 14], [318, 24], [540, 140], [594, 172], [940, 380], [1150, 500], [1200, 530], [1330, 615], [1390, 655], [1480, 705], [1666, 825], [1690, 845], [1722, 872], [1766, 897], [1816, 925], [2060, 1040], [2195, 1100], [2222, 1118], [2244, 1138], [2268, 1158]];
/** felul potecii pe bucăți: mai peste tot o urmă în covorul de ace, tăiată în versant */
const BUCATI: Reteta["bucati"] = [
  { de: -18, lat: 1.5, pietris: 0.1, bolovani: 0.3, stanca: 0.25, mal: 0.1, verde: 0.8 },
  { de: 10, lat: 0.8, pietris: 0.1, bolovani: 0.3, stanca: 0.05, mal: 0.3, verde: 0.45 },
  { de: 26, lat: 0.85, pietris: 0.1, bolovani: 0.05, stanca: 0, mal: 0.7 },
  // pe sub stânca cu mușchi (434–500)
  { de: 76, lat: 0.65, pietris: 0.1, bolovani: 0.2, stanca: 0.05, mal: 0.9 },
  { de: 122, lat: 0.8, pietris: 0.05, bolovani: 0.03, stanca: 0, mal: 0.6 },
  // văiuga cu tufe și malul cu iarbă (540–605)
  { de: 138, lat: 0.6, pietris: 0.1, bolovani: 0.03, stanca: 0, mal: 0.5, verde: 0.2 },
  { de: 180, lat: 0.8, pietris: 0.05, bolovani: 0.03, stanca: 0, mal: 0.6 },
  { de: 366, lat: 1.1, pietris: 0.05, bolovani: 0.3, stanca: 0.05, mal: 0.3 },
  { de: 392, lat: 0.75, pietris: 0.05, bolovani: 0.03, stanca: 0, mal: 0.7 },
  { de: 500, lat: 0.7, pietris: 0.05, bolovani: 0.03, stanca: 0, mal: 0.4, verde: 0.35 },
  { de: 540, lat: 0.85, pietris: 0.05, bolovani: 0.03, stanca: 0, mal: 0.6 },
  // printre blocurile cu mușchi (1390–1475)
  { de: 645, lat: 0.8, pietris: 0.05, bolovani: 0.5, stanca: 0.15, mal: 0.4, verde: 0.15 },
  { de: 712, lat: 0.9, pietris: 0.05, bolovani: 0.05, stanca: 0, mal: 0.6 },
  // valea cu grohotiș (1666–1770)
  { de: 818, lat: 0.6, pietris: 0.15, bolovani: 0.2, stanca: 0, mal: 0.5, verde: 0.25 },
  { de: 850, lat: 0.9, pietris: 0.75, bolovani: 1, stanca: 0.1, mal: 0.3 },
  { de: 880, lat: 0.8, pietris: 0.6, bolovani: 0.9, stanca: 0.3, mal: 0.5 },
  { de: 902, lat: 0.7, pietris: 0.1, bolovani: 0.2, stanca: 0, mal: 0.5, verde: 0.3 },
  // pădurea aproape plată, unde poteca se pierde în covorul verde (1816–2060)
  { de: 928, lat: 0.9, pietris: 0, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.75 },
  { de: 1040, lat: 0.9, pietris: 0.05, bolovani: 0.03, stanca: 0, mal: 0.4 },
  // poiana din șa
  { de: 1106, lat: 0.9, pietris: 0, bolovani: 0.05, stanca: 0, mal: 0, verde: 0.85 },
];
/** ce se marchează ca periculos: hău sau versant abrupt chiar lângă potecă, după video, nu o clasificare oficială. [de la, până la] */
const PERICULOASE: Reteta["periculoase"] = [[0, 24], [76, 122], [852, 894]];
/** [de la, până la, buza de la marginea potecii (m), cât cade (m), panta la început (m pe m), câtă stâncă la zi, felul] */
const HAURI: Reteta["hauri"] = [
  [-18, 24, 1.4, 70, 4.2, 1, "brau"], [10, 78, 0.6, 34, 1.15, 0.05, "brau"], [64, 132, 0.4, 36, 1.5, 0.15, "brau"], [118, 190, 0.5, 30, 1.1, 0.05, "brau"],
  [372, 392, 4.5, 26, 1.8, 0.5, "brau"], [842, 902, 0.6, 22, 1.0, 0.15, "brau"],
];
/** blocurile și stâncile: [s, lateral (+ munte, − vale), lat, înalt, lung, cât intră în pământ, felul] */
const STANCI: Reteta["stanci"] = [
  // stâncile de pe belvedere, de pe marginea hăului (8–214)
  [-12, 2.4, 1.6, 1.2, 2.2, 0.35], [-10, -1.9, 1.5, 0.9, 2.0, 0.34], [-7.4, -2.6, 1.9, 1.3, 2.4, 0.32], [-5, 3.0, 1.9, 1.7, 2.4, 0.35], [-4, -2.3, 2.0, 1.1, 2.6, 0.34], [-1, -2.7, 1.8, 0.9, 2.2, 0.36], [1.8, -2.4, 2.1, 1.2, 2.6, 0.34], [4.8, -2.5, 1.8, 1.0, 2.4, 0.36],
  // țancurile de sub belvedere, în stânga hăului (8–214)
  [-16, -13, 4.4, 15, 5, 0.3, "conglomerat"], [-17, -21, 5, 13, 6, 0.3, "conglomerat"], [-13, -17, 3.4, 7, 4, 0.3, "conglomerat"], [7, 2.2, 1.0, 0.6, 1.4, 0.4],
  // colțul alb de deasupra locului pe unde se iese spre pădure (276–304)
  [13, 4.4, 4.4, 7.5, 6.5, 0.2], [18.5, 5.6, 4.2, 7, 6, 0.2], [22, 4.4, 1.7, 1.2, 2.4, 0.4], [11, -4.2, 2.6, 3.6, 3.4, 0.4],
  // stânca mare cu mușchi și pragul galben de sub ea (488–498)
  [84, 3.6, 2.2, 1.8, 3.0, 0.4, "muschi"], [109, 3.4, 3.2, 3.8, 5.0, 0.34, "muschi"], [115, 3.8, 3.4, 4.4, 5.6, 0.34], [119, 1.7, 1.3, 0.6, 2.4, 0.5, "muschi"], [101, 2.3, 1.4, 0.8, 1.8, 0.45, "muschi"],
  // privirea de pe muchie (936–950)
  [377, -4.6, 1.8, 1.7, 2.6, 0.36], [380, -5.6, 2.2, 2.3, 2.8, 0.36], [384, -4.4, 1.5, 1.1, 2.0, 0.4], [370, 2.2, 1.3, 0.8, 1.8, 0.45, "muschi"],
  [590, 3.0, 2.2, 1.4, 3.0, 0.45, "muschi"], [627, 0.95, 0.7, 0.5, 0.9, 0.4],
  // stânca aplecată, blocurile răsturnate și groapa dintre ele (1390–1475)
  [648, -1.5, 0.9, 0.7, 1.3, 0.4], [652, 2.0, 1.2, 0.8, 1.7, 0.42, "muschi"], [657, 5.0, 4.0, 5.2, 5.8, 0.3], [664, 2.2, 1.4, 0.9, 2.0, 0.42], [668, 3.4, 1.7, 1.3, 2.2, 0.4, "muschi"],
  [679, 2.6, 2.4, 1.7, 3.6, 0.36, "muschi"], [683, 4.2, 2.8, 3.2, 4.0, 0.32], [688, 1.9, 1.6, 1.0, 2.4, 0.4, "muschi"], [692, -1.7, 1.4, 0.9, 1.9, 0.42, "muschi"], [698, 1.7, 1.2, 1.0, 1.5, 0.38, "muschi"], [703, 2.6, 2.0, 1.5, 2.8, 0.4, "muschi"], [706, 1.5, 0.9, 0.6, 1.2, 0.4, "muschi"],
  [776, 1.6, 1.0, 0.7, 1.3, 0.4, "muschi"], [779, 2.2, 1.3, 0.8, 1.6, 0.42, "muschi"],
  // grohotișul și strunga dintre pietre (1712–1766)
  [856, -1.3, 1.2, 0.6, 1.6, 0.42], [859, 1.5, 0.9, 0.5, 1.3, 0.42], [866, -1.6, 1.0, 0.7, 1.3, 0.4], [872, -1.4, 0.8, 0.5, 1.2, 0.4], [886, -1.7, 1.4, 1.1, 1.7, 0.38], [888, 1.9, 1.7, 1.2, 2.4, 0.42], [892, 2.6, 1.7, 1.4, 2.4, 0.4, "muschi"], [896, -1.5, 1.3, 1.0, 1.8, 0.4, "muschi"], [897, 1.5, 1.3, 1.3, 1.9, 0.38, "muschi"], [901, 2.3, 1.7, 1.5, 2.4, 0.4, "muschi"],
  // vatra de foc din poiană (2244)
  [1136, 3.2, 0.7, 0.3, 0.8, 0.4], [1137.2, 3.6, 0.6, 0.3, 0.6, 0.4], [1136.6, 2.6, 0.6, 0.26, 0.6, 0.4],
];
/** bulinele galbene, mai noi, și cele roșii, mai vechi (fiecare a treia), fără contur, mai toate pe trunchiuri: lateral peste 100 */
const MARCAJE: Reteta["marcaje"] = [
  [34, 101.5], [62, 101.4], [96, 101.6], [130, 101.5], [190, 101.4], [226, 101.6], [258, 101.5], [312, 101.6], [350, 101.4], [402, 101.5], [446, 101.6], [492, 101.4], [548, 101.5], [580, 101.6], [636, 101.5], [667, 1.5], [716, 101.5], [758, 101.6], [806, 101.5], [912, 101.6], [1046, 101.5], [1076, 101.6], [1098, 101.4],
];
/** stâlpul din poiană: scrisul e cel din video (2258–2264) */
const STALPI: Reteta["stalpi"] = [[1150, 2.6, [["Poiana Gaura", "30 min · Vf. Omu 4 h", 2.7], ["Bran", "3 h 30 min", -0.35], ["Spre izvor", "", 1.2]]]];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Belvederea din Valea Gaura" }, { s: 12, nume: "Pe sub colțul alb" }, { s: 26, nume: "Intrarea în pădure" }, { s: 78, nume: "Versantul abrupt" }, { s: 104, nume: "Stânca cu mușchi" }, { s: 124, nume: "Prin pădurea de molid" }, { s: 138, nume: "Văiuga cu tufe" }, { s: 182, nume: "Prin pădurea de molid" }, { s: 262, nume: "Buștenii căzuți" }, { s: 332, nume: "Prin pădurea de molid" },
  { s: 372, nume: "Privirea de pe muchie" }, { s: 394, nume: "Prin pădurea de molid" }, { s: 498, nume: "Luminișul cu molizi tineri" }, { s: 540, nume: "Prin pădurea de molid" }, { s: 648, nume: "Printre blocurile de stâncă" }, { s: 714, nume: "Prin pădurea de molid" }, { s: 822, nume: "Marginea văii" }, { s: 850, nume: "Valea cu grohotiș" }, { s: 893, nume: "Strunga dintre pietre" }, { s: 904, nume: "Prin pădurea de molid" },
  { s: 928, nume: "Pădurea rară, fără potecă clară" }, { s: 1042, nume: "Din nou pe poteca marcată" }, { s: 1106, nume: "Poiana din șa" }, { s: 1146, nume: "Șaua Polițe" },
];
/** molizii tineri de pe margini, de lângă care se trece în video: [s, lateral, înălțime] */
const ARBORI: Reteta["arbori"] = [
  [3, 3.4, 3.8], [6, 4.4, 5], [9, 3.2, 4.2], [-15, 3.5, 4.5], [17, -3.6, 4.5], [21, -3, 6], [24, 2.6, 5], [25, -2.4, 7],
  [141, -3.4, 5], [147, -4, 4.4], [152, 3.6, 4], [160, -3.6, 5], [168, 4.4, 4.6], [176, -2.8, 5.6],
  [371, -3.2, 5], [375, -7, 5.4], [383, -7.5, 4.6], [388, -3.4, 5.4], [392, -4.6, 6],
  [499, 2.6, 5], [503, -2.8, 4.4], [506, 2.4, 4], [511, 2.2, 5.4], [516, -2.6, 5], [522, 3.2, 4.6], [528, -3.4, 5], [534, 2.4, 5.6], [611, -3, 5], [622, 2.2, 4.4], [626, 2.6, 5],
  [828, -3, 5], [834, 2.4, 4.2], [837, -1.9, 5], [842, 3, 5], [868, -4, 4.6], [874, 2.4, 5], [877, 3.2, 5.6], [880, -3, 5.4], [899, -3, 5.4], [905, 2.8, 5],
  [1102, -5, 17], [1105, 6, 18], [1109, -7.5, 19], [1112, 8, 20], [1115, -6, 18], [1119, -9, 21], [1123, 7.5, 19], [1125, -11, 19], [1129, -15, 20], [1130, 10, 18], [1133, -19, 18], [1137, -13, 7], [1121, -14, 18], [1116, -17, 19], [1108, -14, 18], [1139, 13, 19], [1146, 15, 18], [1153, 14, 17], [1149, -20, 17], [1156, -17, 16],
  [-12, -7, 6], [-14, -13, 7], [-9, -11, 6], [-17, -8, 7], [-6, -14, 7], [-16, -23, 8], [-11, -21, 8], [-5, -20, 9],
  [1104, -2.4, 6], [1107, 2.6, 5.6], [1111, -3, 7], [1113, 2.9, 6.4], [1118, 3.4, 7], [1121, -3.8, 9], [1126, 4, 8], [1131, 5.5, 9], [1142, 7, 8], [1150, 8, 9], [1156, 9, 7],
];
const CODRU: Reteta["codru"] = [[27, 136, 5], [184, 370, 6], [394, 498, 6], [538, 640, 6], [640, 712, 4], [712, 822, 6], [906, 1042, 4], [1042, 1102, 6]];
const FETE: Reteta["fete"] = [
  [28, 128, 0.4, 3, "pamant", 0.35], [150, 172, 0.5, 5, "pamant", 0.35], [848, 884, -11, 12, "grohotis", 0.85], [884, 900, -4, 3, "grohotis", 0.5],
];
const PLANTE: Reteta["plante"] = [[96, 122, "feriga", 0.6, 0.6, 5], [136, 178, "stevie", 0.35, -5, 6], [136, 182, "feriga", 0.8, -6, 6], [500, 536, "feriga", 1.2, -6, 6], [824, 850, "brusture", 0.8, -5, 5], [824, 850, "feriga", 1.2, -6, 6], [900, 924, "feriga", 0.8, -5, 5]];
/** buștenii căzuți: [s, lateral, unghiul față de potecă (grade), lungime, rază]; peste cei de-a curmezișul se trece, ca în video */
const BUSTENI: Reteta["busteni"] = [
  [47, 4.4, 30, 7, 0.1], [106, 3.0, 35, 9, 0.12], [111, 2.4, 24, 6, 0.24], [128, 2.8, 20, 7, 0.14],
  [176, -1.5, 75, 5, 0.12], [190, -3.2, 15, 8, 0.14], [200, 2.4, 50, 5, 0.17],
  // buștenii din a doua jumătate a pădurii abrupte: unul pe lângă potecă, altul de sărit (747–860)
  [262, -1.5, 12, 14, 0.24], [283, -0.5, 68, 9, 0.27], [287, -2.8, 20, 8, 0.09], [303, 1.5, 105, 11, 0.15], [309, -1.6, 15, 9, 0.15], [314, -1.1, 160, 8, 0.18], [319, 2.8, 60, 6, 0.08], [322, 2.2, 95, 7, 0.07], [329, -2.2, 20, 10, 0.12], [340, 3, 35, 8, 0.08],
  [425, 2.2, 18, 9, 0.18], [428, -2.6, 25, 8, 0.12], [433, 2.6, 40, 8, 0.22], [450, 4.5, 55, 6, 0.1],
  // luminișul: trunchiul gros și cel de peste potecă (1160–1200)
  [507, -1.9, 22, 8, 0.24], [518, 1.7, 155, 7, 0.36], [530, 0.6, 72, 10, 0.17], [546, 2.6, 20, 7, 0.12],
  [614, -1.2, 80, 6, 0.17], [634, 2.2, 28, 10, 0.12], [637, 2.7, 24, 9, 0.1], [643, 3.4, 60, 6, 0.13], [672, 2.2, 45, 5, 0.09], [709, -2.6, 14, 10, 0.14], [728, 3.6, 30, 8, 0.1],
  [747, 0.6, 62, 9, 0.27], [764, 2.6, 160, 7, 0.16], [771, 0.2, 95, 8, 0.11], [775, -2, 12, 9, 0.16], [778, -2.7, 16, 8, 0.13], [802, 1.4, 82, 9, 0.26], [814, 3, 150, 6, 0.2], [832, -4, 25, 7, 0.12], [838, -0.6, 60, 5, 0.1], [853, 2.4, 100, 6, 0.09], [861, 2, 60, 5, 0.12],
  [886, -2.2, 20, 7, 0.12], [889, 1.9, 40, 7, 0.17], [918, 3, 80, 6, 0.14],
  // pădurea rară: trunchiuri vechi, pe jos, peste care se pășește (1856–2038)
  [946, 1.6, 76, 11, 0.17], [953, -0.6, 60, 12, 0.2], [962, 0.4, 100, 8, 0.12], [972, 4, 40, 9, 0.1], [990, -0.8, 70, 13, 0.22], [1012, 5, 35, 8, 0.12], [1030, 2.2, 145, 9, 0.12], [1078, 3.4, 30, 7, 0.09],
  [1133, -4, 50, 2.4, 0.13], [1140, 4.8, 80, 2.2, 0.12], [1153, -3.4, 95, 2, 0.12],
];
const CIOTURI: Reteta["cioturi"] = [[73, 2.2, 0.28, 0.4], [214, 2.0, 0.26, 0.4], [476, 1.7, 0.24, 0.45], [556, 2.4, 0.3, 0.5], [784, 1.6, 0.3, 0.5], [797, -1.6, 0.26, 1.3], [858, -2.2, 0.42, 0.9], [930, 2.2, 0.3, 0.6], [1000, -2.6, 0.28, 0.5], [1066, 2.4, 0.26, 0.4]];
const RADACINI: Reteta["radacini"] = [[30, 130, 26], [186, 366, 40], [396, 496, 22], [540, 642, 24], [714, 818, 24], [1042, 1100, 14]];

const belvederePolite: Reteta = {
  id: "belvedere-polite", nume: "Belvedere Valea Gaura – Șaua Polițe", descriere: "Prin pădurea de sub vârful Lancia, pe marcaj neoficial, cu linia aproximativă",
  sensuri: [
    { nume: "Spre Polițe", verb: "Spre Polițe", inapoi: "Mergi înapoi la Șaua Polițe", bucata: "De la belvederea din Valea Gaura la Șaua Polițe", capat: "Ai ajuns în șa", rest: "Ești în poiana din Șaua Polițe, pe crucea roșie dintre Bran și Poiana Gaura." },
    { nume: "Spre belvedere", verb: "Spre belvedere", inapoi: "Mergi înapoi la belvedere", bucata: "De la Șaua Polițe la belvederea din Valea Gaura", capat: "Ai ajuns la belvedere", rest: "Aici se termină bulinele galbene. Sub stânci e hău, spre Valea Gaura." },
  ],
  video: "https://youtu.be/z3okrjpbpWI", autor: "magia muntelui", lungime: 1158, privire: [2.6, 2.4, 0.02],
  semn: { forma: "punct", culoare: "#e8c21c", faraFond: true, aDoua: "#c8281f" }, semnStalpi: { forma: "cruce", culoare: "#c8202a" }, molidis: true,
  lumina: { piatra: 1.5, straturi: 0.6, pietris: 0.8, privireHau: 0.5, ceata: 0.00022, deJos: 0x7a7a5c },
  ancore: ANCORE, bucati: BUCATI, lanturi: [], periculoase: PERICULOASE, hauri: HAURI, stanci: STANCI, marcaje: MARCAJE, stalpi: STALPI, locuri: LOCURI, pereti: [], arbori: ARBORI, codru: CODRU, sus: [[-18, 1190, -1]],
  fete: FETE, plante: PLANTE, fiare: [], scari: [], busteni: BUSTENI, cioturi: CIOTURI, radacini: RADACINI,
  iarba: [[-18, 28, 0.75, 0, 0], [28, 136, 0.42, 0, 0], [136, 182, 0.7, 0, 0], [182, 498, 0.38, 0, 0], [498, 540, 0.65, 0, 0], [540, 818, 0.42, 0, 0], [818, 905, 0.8, 0, 0], [905, 1042, 0.45, 0, 0], [1042, 1104, 0.36, 0, 0], [1104, 1190, 0.6, 0.008, 0]],
};
export default belvederePolite;
