// Ce s-a văzut în video, pe metri de la Crucea Eroilor (s = 0) pe brâu, până la Cabana Caraiman. Secunda din video ↔ metrul din potecă
// e potrivită pe cotiturile care se văd și pe hartă: colțul de pe creastă, cele două scobituri de sub pereți, joncțiunea și cabana.
// Lateralul e în metri de la mijlocul potecii: + spre munte (dreapta mersului), − spre vale.
import type { Reteta } from "../reteta";

/** [secunda din video, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[10, 105], [26, 125], [50, 270], [64, 305], [84, 440], [96, 570], [120, 800], [132, 885], [152, 972], [178, 992], [196, 1018], [232, 1086], [254, 1098], [276, 1170], [294, 1268], [318, 1392], [330, 1448], [342, 1478], [391, 1560]];
/** felul potecii pe bucăți */
const BUCATI: Reteta["bucati"] = [
  // creasta: drum lat de pietriș, bătut de turiști
  { de: -20, lat: 4.2, pietris: 0.7, bolovani: 0.12, stanca: 0, mal: 0.1 },
  { de: 40, lat: 3.2, pietris: 0.77, bolovani: 0.2, stanca: 0, mal: 0.7 },
  { de: 150, lat: 2.6, pietris: 0.55, bolovani: 0.2, stanca: 0, mal: 0.5 },
  { de: 230, lat: 2.2, pietris: 0.7, bolovani: 0.35, stanca: 0, mal: 0.6 },
  { de: 320, lat: 1.8, pietris: 0.62, bolovani: 0.3, stanca: 0, mal: 0.9 },
  { de: 380, lat: 1.3, pietris: 0.42, bolovani: 0.3, stanca: 0.05, mal: 0.9 },
  // pe sub pereți
  { de: 432, lat: 1.05, pietris: 0.57, bolovani: 0.3, stanca: 0, mal: 0.5 },
  { de: 500, lat: 1.3, pietris: 0.62, bolovani: 0.35, stanca: 0.05, mal: 0.9 },
  { de: 560, lat: 1.5, pietris: 0.62, bolovani: 0.6, stanca: 0.25, mal: 0.6 },
  { de: 612, lat: 1.2, pietris: 0.35, bolovani: 0.3, stanca: 0.05, mal: 1 },
  { de: 690, lat: 1.1, pietris: 0.55, bolovani: 0.45, stanca: 0.1, mal: 0.7 },
  { de: 742, lat: 1.6, pietris: 0.55, bolovani: 0.9, stanca: 0.45, mal: 0.7 },
  { de: 786, lat: 1.0, pietris: 0.42, bolovani: 0.35, stanca: 0.05, mal: 0.8 },
  { de: 850, lat: 2.0, pietris: 0.46, bolovani: 0.6, stanca: 0.55, mal: 0.6 },
  { de: 880, lat: 1.8, pietris: 0.77, bolovani: 1, stanca: 0.35, mal: 0.5 },
  { de: 930, lat: 1.7, pietris: 0.62, bolovani: 0.9, stanca: 0.5, mal: 0.4 },
  { de: 966, lat: 1.9, pietris: 0.46, bolovani: 0.9, stanca: 0.9, mal: 0.25 },
  // surplomba și lespedea cu cablu: piatră goală, înclinată spre vale
  { de: 988, lat: 1.7, pietris: 0.27, bolovani: 0.5, stanca: 1, mal: 0.2 },
  { de: 1022, lat: 2.3, pietris: 0.35, bolovani: 0.6, stanca: 1, mal: 0.15 },
  { de: 1066, lat: 2.6, pietris: 0.39, bolovani: 0.6, stanca: 1, mal: 0.15 },
  { de: 1092, lat: 1.2, pietris: 0.55, bolovani: 0.4, stanca: 0.1, mal: 0.8 },
  { de: 1150, lat: 1.5, pietris: 0.7, bolovani: 0.35, stanca: 0, mal: 0.3 },
  { de: 1196, lat: 1.0, pietris: 0.35, bolovani: 0.15, stanca: 0, mal: 0.6 },
  { de: 1258, lat: 1.3, pietris: 0.31, bolovani: 0.7, stanca: 0.5, mal: 0.5 },
  { de: 1282, lat: 1.2, pietris: 0.7, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 1330, lat: 1.7, pietris: 0.62, bolovani: 0.7, stanca: 0.1, mal: 1 },
  { de: 1384, lat: 1.8, pietris: 0.31, bolovani: 0.5, stanca: 0.1, mal: 1 },
  { de: 1414, lat: 3.2, pietris: 0.7, bolovani: 0.4, stanca: 0.05, mal: 0.1 },
  // coborârea lată, plină de bolovani, spre cabană
  { de: 1470, lat: 2.2, pietris: 0.62, bolovani: 0.9, stanca: 0.3, mal: 0.8 },
  { de: 1500, lat: 2.6, pietris: 0.77, bolovani: 1, stanca: 0.2, mal: 0.4 },
  { de: 1562, lat: 2.6, pietris: 0.55, bolovani: 0.15, stanca: 0, mal: 0 },
];
/** cablul e tot pe dreapta, spre munte: întâi prins sus, pe buza surplombei, apoi la mână, pe lespezi (178–230) */
const LANTURI: Reteta["lanturi"] = [[976, 991, "dreapta", "cablu", true], [994, 1018, "dreapta", "cablu", 1.72], [1021, 1050, "dreapta", "cablu", 1.05], [1051, 1084, "dreapta", "cablu", 0.95]];
/** ce se marchează ca periculos: cablu sau hău lângă potecă, după video, nu o clasificare oficială. [de la, până la] */
const PERICULOASE: Reteta["periculoase"] = [[432, 512], [786, 850], [974, 1152]];
/** [de la, până la, buza de la marginea potecii (m), cât cade (m), panta la început (m pe m), câtă stâncă la zi, râpă dedesubt] */
const HAURI: Reteta["hauri"] = [ // se suprapun pe vreo 24 m, altfel între ele rămân creste
  [372, 446, 0.8, 34, 1.1, 0.1, "brau"], [422, 526, 0.45, 48, 1.75, 0.3, "brau"], [502, 712, 1.0, 40, 1.15, 0.15, "brau"], [688, 800, 0.8, 44, 1.2, 0.2, "brau"], [776, 866, 0.4, 50, 1.9, 0.35, "brau"],
  [842, 980, 0.8, 46, 1.35, 0.35, "brau"], [956, 1102, 0.35, 55, 3.6, 0.7, "brau"], [1078, 1170, 0.35, 50, 2.3, 0.4, "brau"], [1146, 1268, 0.8, 40, 1.1, 0.1, "brau"], [1244, 1306, 0.6, 34, 1.4, 0.35, "brau"], [1282, 1410, 1.2, 30, 0.9, 0.05, "brau"],
];
/** blocurile și stâncile: [s, lateral (+ munte, − vale), lat, înalt, lung, cât intră în pământ, felul] */
const STANCI: Reteta["stanci"] = [
  // blocurile de conglomerat de la colț (74)
  [386, 2.6, 1.6, 1.5, 2.2, 0.35], [392, 3.4, 2.2, 2.0, 2.8, 0.35], [398, 2.7, 1.5, 1.4, 2.0, 0.35], [404, 3.6, 2.0, 1.9, 2.6, 0.35], [410, 2.5, 1.2, 1.0, 1.6, 0.35],
  [474, 1.6, 1.3, 0.7, 2.0, 0.45], [566, 2.4, 1.8, 1.4, 2.4, 0.4], [578, 3.2, 2.4, 1.8, 3.0, 0.4], [590, 2.2, 1.4, 1.0, 1.8, 0.4],
  [655, 1.5, 1.8, 0.5, 2.4, 0.55], [700, 2.3, 1.4, 1.1, 1.8, 0.4], [748, 2.0, 1.4, 1.1, 1.8, 0.4], [757, 2.7, 1.9, 1.6, 2.4, 0.4], [766, 2.1, 1.3, 1.0, 1.7, 0.4], [838, 2.0, 1.5, 0.9, 1.8, 0.45],
  // spre scobitura dintre pereți (126–150)
  [856, 2.6, 2.0, 1.7, 2.8, 0.4], [866, 3.2, 2.6, 2.4, 3.2, 0.4], [905, 1.7, 1.3, 1.0, 2.2, 0.4], [916, 2.6, 2.4, 2.2, 2.8, 0.4], [922, 1.9, 1.0, 0.8, 1.4, 0.4], [940, 2.2, 1.4, 1.1, 1.8, 0.4],
  [962, 2.4, 1.8, 1.3, 2.4, 0.4], [968, -2.2, 1.6, 1.0, 2.0, 0.45], [972, 2.8, 2.2, 1.8, 2.6, 0.4], [978, 2.5, 2.0, 2.0, 3.4, 0.4], [984.5, 2.5, 2.2, 2.7, 4.2, 0.36], [990, 2.7, 2.2, 3.0, 4.2, 0.36],
  // lespezile de care e prins cablul, după surplombă (196–230)
  [1022, 2.5, 2.2, 2.9, 4.4, 0.38], [1028, 2.6, 2.2, 2.4, 4.6, 0.4], [1034, 2.5, 2.0, 2.2, 4.4, 0.4], [1040, 2.7, 2.4, 2.7, 4.8, 0.4], [1046, 2.5, 2.0, 2.3, 4.2, 0.4], [1052, 2.6, 2.1, 2.2, 4.4, 0.4], [1058, 2.8, 2.3, 2.6, 4.6, 0.4], [1064, 2.7, 2.1, 2.3, 4.4, 0.4], [1070, 2.8, 2.2, 2.5, 4.6, 0.4], [1076, 2.9, 2.4, 3.0, 4.8, 0.38], [1082, 2.9, 2.4, 3.2, 4.6, 0.38], [1088, 2.9, 2.2, 2.8, 4.4, 0.38],
  // malul de conglomerat de după cablu (256–272)
  [1101, 1.8, 1.3, 1.3, 2.8, 0.6], [1108, 1.9, 1.4, 1.5, 3.2, 0.58], [1116, 1.8, 1.3, 1.4, 3.0, 0.58], [1125, 1.9, 1.3, 1.3, 2.8, 0.58], [1134, 1.8, 1.0, 0.8, 1.6, 0.4], [1158, 2.4, 1.8, 1.8, 2.8, 0.4], [1164, 2.9, 2.0, 2.2, 3.0, 0.4],
  // cotul cu pietre albe (292)
  [1260, 2.1, 1.5, 1.4, 2.2, 0.35], [1266, 2.6, 2.0, 1.9, 2.6, 0.35], [1272, 1.9, 1.2, 1.0, 1.6, 0.35], [1264, -1.6, 1.1, 0.7, 1.4, 0.45], [1270, -1.9, 1.4, 0.9, 1.7, 0.45],
  // blocul alb de la joncțiune și bolovanii spre cabană (330–370)
  [1450, 2.9, 2.2, 1.7, 2.8, 0.36], [1453, 3.9, 1.8, 1.2, 2.2, 0.4], [1486, 2.7, 2.6, 1.9, 4.4, 0.4], [1493, 3.2, 2.2, 1.5, 3.0, 0.4], [1500, -2.2, 1.2, 0.7, 1.7, 0.45], [1521, 2.3, 1.1, 0.9, 1.4, 0.35], [1527, 2.7, 1.4, 1.2, 1.6, 0.35], [1531, 2.0, 0.9, 0.7, 1.1, 0.35], [1536, 2.6, 1.3, 1.0, 1.6, 0.35], [1543, -2.1, 1.0, 0.7, 1.3, 0.4],
];
/** marcajele pictate (punct roșu): [s, lateral] pe o piatră de lângă potecă, sau cu înălțimea, pe stâncă */
const MARCAJE: Reteta["marcaje"] = [
  [60, 2.4], [215, 1.9], [330, 1.6], [455, 1.35], [560, 1.6], [700, 1.4], [820, 1.3], [891, -1.5], [979, 2, 1.55], [986, 2, 2.0], [999, 2, 2.6], [1016, 2, 2.5], [1056, 2, 1.5], [1163, 2, 1.3], [1230, 1.3], [1330, 1.5], [1450, 2, 0.9], [1512, 1.9],
];
/** stâlpul cu săgeți de lângă Cruce (12–22) și cel de la cabană */
const STALPI: Reteta["stalpi"] = [
  [118, 4.6, [["Cabana Caraiman", "pe Brâna Mare", 0.2], ["Cabana Babele", "pe creastă", -0.5], ["Crucea Eroilor", "10 minute", 2.9]]],
  [1572, 3.6, [["Bușteni", "pe Jepii Mici", 0.3], ["Crucea Eroilor", "pe Brâna Mare", 3.0]]],
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Crucea Eroilor" }, { s: 40, nume: "Drumul de pe creastă" }, { s: 118, nume: "Stâlpul cu săgeți" }, { s: 160, nume: "Drumul de pe creastă" }, { s: 380, nume: "Colțul spre abrupt" }, { s: 432, nume: "Poteca de deasupra văii" }, { s: 520, nume: "Sub pereții Caraimanului" },
  { s: 612, nume: "Malul scurmat" }, { s: 742, nume: "Pragul de piatră" }, { s: 786, nume: "Al doilea colț" }, { s: 856, nume: "Scobitura dintre pereți" }, { s: 974, nume: "Intrarea la cablu" }, { s: 994, nume: "Surplomba cu cablu" }, { s: 1022, nume: "Lespedea cu cablu" },
  { s: 1092, nume: "Poteca de pe margine" }, { s: 1156, nume: "Versantul cu iarbă" }, { s: 1258, nume: "Cotul cu pietre albe" }, { s: 1282, nume: "Spre Valea Jepilor" }, { s: 1384, nume: "Malul spălat de ape" }, { s: 1414, nume: "Platoul de deasupra cabanei" }, { s: 1470, nume: "Coborârea spre cabană" }, { s: 1564, nume: "Cabana Caraiman" },
];
/** faleza Caraimanului, de la colț până la capătul cablului: [metrul, laterala piciorului, cât de înaltă] */
const FALEZA: Reteta["faleza"] = [[440, 20, 0], [500, 20, 36], [600, 21, 42], [660, 18, 42], [740, 17, 40], [860, 15, 40], [920, 14, 44], [972, 11, 40], [990, 5.6, 32], [1022, 5, 26], [1064, 5.2, 18], [1100, 6, 0]];
const FETE: Reteta["fete"] = [
  [96, 124, 1.5, 7, "pamant", 0.8], [330, 380, -3, -0.8, "pamant", 0.9], [500, 556, -2.6, -0.6, "pamant", 0.8], [612, 690, -3.4, -0.6, "pamant", 0.9], [380, 420, 1, 8, "grohotis", 0.5], [858, 880, 1, 6, "pamant", 0.7], [880, 972, -4, 4, "grohotis", 0.55],
  [1092, 1150, 0.8, 4, "grohotis", 0.4], [1384, 1412, 0.6, 6, "galben", 0.9], [1384, 1412, -2.5, -0.6, "pamant", 0.8], [1416, 1466, -7, 6, "grohotis", 0.45], [1480, 1560, -3.5, 4, "grohotis", 0.4],
];
const PLANTE: Reteta["plante"] = [[500, 700, "stevie", 0.3, 1, 8], [900, 980, "zburatoare", 0.25, 1, 6], [1180, 1380, "stevie", 0.3, 1, 8]];

const branaMare: Reteta = {
  id: "brana-mare", nume: "Brâna Mare a Caraimanului", descriere: "Tot brâul, de la Crucea Eroilor la Cabana Caraiman",
  sensuri: [
    { nume: "Spre cabană", verb: "Spre cabană", inapoi: "Mergi înapoi la cabană", bucata: "De la Crucea Eroilor la Cabana Caraiman", capat: "Ai trecut tot brâul", rest: "Ai ajuns la Cabana Caraiman. De aici coboară Jepii Mici." },
    { nume: "Spre Cruce", verb: "Spre Cruce", inapoi: "Mergi înapoi la Cruce", bucata: "De la Cabana Caraiman la Crucea Eroilor", capat: "Ai trecut tot brâul", rest: "Ai ajuns la Crucea Eroilor." },
  ],
  video: "https://youtu.be/KNq7UUBA6H8", autor: "magia muntelui", lungime: 1576, cabana: [-109.4, 29.7, 127.3, -121.3, 19.8], crucea: [-36, 0], privire: [2.98, 2.98, 0.5], lumina: { piatra: 1.6, straturi: 0.3, pietris: 0.74, privireHau: 0.25, ceata: 0.00028, deJos: 0x8a8576 }, semn: { forma: "punct", culoare: "#c22a23" },
  ancore: ANCORE, bucati: BUCATI, lanturi: LANTURI, periculoase: PERICULOASE, hauri: HAURI, stanci: STANCI.map(([s, l, a, h, b, ing]) => [s, l, a, h, b, ing, "conglomerat"]), marcaje: MARCAJE, stalpi: STALPI, locuri: LOCURI, pereti: [], faleza: FALEZA, arbori: [], codru: [], sus: [[-20, 1620, -1]],
  fete: FETE, plante: PLANTE, fiare: [], scari: [], busteni: [], cioturi: [], radacini: [],
  iarba: [[-20, 380, 0.7, 0, 0], [380, 960, 1.15, 0.012, 0], [960, 1100, 0.75, 0.03, 0], [1100, 1380, 1.1, 0.008, 0], [1380, 1620, 0.75, 0.005, 0]],
  surplombe: [[987, 1027, 1.95, 13]], panouri: [[985.5, 2, 2.35, 968], [1084, 2, 1.75, 1085.5]], jaloane: [[345, 3.2, 3.6], [205, 2.6, 2.6]],
};
export default branaMare;
