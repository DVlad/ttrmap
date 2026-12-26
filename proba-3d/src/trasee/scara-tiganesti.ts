// Ce s-a văzut în video, pe metri de pe Vârful Scara (s = 0) la Refugiul Țigănești, pe banda roșie. Secunda din video ↔ metrul din potecă
// e potrivită pe ce se vede și în poza din satelit și pe relief: gura hornului, umbra peretelui lui, turnurile, crestele de pietriș și refugiul.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale. Pe platou muntele e în dreapta mersului, din horn încolo e în stânga.
import type { Reteta } from "../reteta";

/** [secunda din video, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[60, 0], [105, 8], [160, 62], [226, 122], [286, 168], [316, 204], [344, 217], [365, 232], [394, 268], [417, 302], [435, 335], [444, 352], [467, 382], [486, 402], [511, 420], [530, 432], [543, 442], [559, 456], [604, 474], [634, 484], [680, 497], [706, 511], [733, 524], [760, 530], [787, 536], [806, 546], [832, 556], [866, 573], [888, 589], [910, 606], [922, 622], [946, 660], [1018, 780], [1078, 885], [1150, 1010], [1212, 1115], [1254, 1190], [1306, 1285], [1366, 1385], [1396, 1440], [1441, 1518], [1456, 1540], [1486, 1580], [1501, 1594]];
/** felul potecii pe bucăți */
const BUCATI: Reteta["bucati"] = [
  // platoul de pe vârf: pietriș și iarbă scurtă
  { de: -20, lat: 3.2, pietris: 0.75, bolovani: 0.1, stanca: 0, mal: 0, verde: 0.2 },
  { de: 26, lat: 1.6, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.6 },
  { de: 80, lat: 0.9, pietris: 0.2, bolovani: 0.05, stanca: 0, mal: 0.4, verde: 0.35 },
  { de: 188, lat: 2.4, pietris: 0.7, bolovani: 0.3, stanca: 0, mal: 0.3 },
  // hornul: zăpadă călcată, pietre și praguri de stâncă
  { de: 212, lat: 1.1, pietris: 0.6, bolovani: 0.9, stanca: 0.5, mal: 0.6 },
  { de: 240, lat: 1.3, pietris: 0.4, bolovani: 0.6, stanca: 0.35, mal: 0.3 },
  { de: 330, lat: 1.1, pietris: 0.4, bolovani: 0.6, stanca: 0.7, mal: 0.3 },
  { de: 396, lat: 0.95, pietris: 0.35, bolovani: 0.5, stanca: 0.85, mal: 0.3 },
  { de: 440, lat: 1.0, pietris: 0.6, bolovani: 0.5, stanca: 0.1, mal: 0.8 },
  { de: 462, lat: 0.9, pietris: 0.6, bolovani: 0.5, stanca: 0, mal: 1 },
  // malurile spălate de ape, cu cablurile vechi
  { de: 480, lat: 1.2, pietris: 1, bolovani: 1, stanca: 0.1, mal: 0.8 },
  { de: 493, lat: 1.0, pietris: 0.9, bolovani: 1, stanca: 0.6, mal: 0.4 },
  { de: 501, lat: 1.0, pietris: 1, bolovani: 0.9, stanca: 0.1, mal: 0.6 },
  { de: 528, lat: 0.9, pietris: 0.8, bolovani: 0.4, stanca: 0, mal: 0.5 },
  { de: 552, lat: 0.8, pietris: 0.7, bolovani: 0.3, stanca: 0, mal: 0.6 },
  { de: 574, lat: 1.4, pietris: 1, bolovani: 0.6, stanca: 0.1, mal: 0.3 },
  // pragul dintre turnuri
  { de: 585, lat: 1.5, pietris: 0.5, bolovani: 0.8, stanca: 1, mal: 0.2 },
  { de: 600, lat: 1.2, pietris: 0.9, bolovani: 0.9, stanca: 0.3, mal: 0.4 },
  { de: 618, lat: 0.8, pietris: 0.35, bolovani: 0.3, stanca: 0, mal: 0.8 },
  // creasta
  { de: 655, lat: 1.3, pietris: 0.45, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 720, lat: 1.5, pietris: 0.55, bolovani: 0.4, stanca: 0, mal: 0.2, verde: 0.35 },
  { de: 860, lat: 1.1, pietris: 0.4, bolovani: 0.2, stanca: 0, mal: 0.4, verde: 0.3 },
  { de: 985, lat: 2.8, pietris: 0.85, bolovani: 0.3, stanca: 0, mal: 0, verde: 0.15 },
  { de: 1050, lat: 1.0, pietris: 0.3, bolovani: 0.15, stanca: 0, mal: 0.4, verde: 0.45 },
  { de: 1100, lat: 1.3, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.8 },
  { de: 1165, lat: 0.9, pietris: 0.45, bolovani: 0.25, stanca: 0, mal: 0.6 },
  { de: 1255, lat: 2.2, pietris: 0.9, bolovani: 0.5, stanca: 0, mal: 0.1 },
  { de: 1370, lat: 0.8, pietris: 0.3, bolovani: 0.2, stanca: 0, mal: 0.9 },
  { de: 1408, lat: 1.5, pietris: 0.3, bolovani: 0.2, stanca: 0, mal: 0.1, verde: 0.6 },
  { de: 1434, lat: 0.9, pietris: 0.4, bolovani: 0.6, stanca: 0.25, mal: 0.8 },
  { de: 1470, lat: 1.0, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.8 },
  { de: 1508, lat: 2.2, pietris: 0.9, bolovani: 0.7, stanca: 0, mal: 0.2 },
  { de: 1540, lat: 2.0, pietris: 0.25, bolovani: 0.1, stanca: 0, mal: 0, verde: 0.75 },
];
/** lanțurile din horn sunt tot pe stânga, prinse de perete; cablurile vechi, ruginite, sunt pe malul spălat de dincolo de el */
const LANTURI: Reteta["lanturi"] = [[213.5, 226, "stanga", "lant", 0.95], [228, 262, "stanga", "lant"], [272, 296, "stanga", "lant", 0.9], [300, 330, "stanga", "lant", 0.85], [336, 366, "stanga", "lant", 0.95], [372, 400, "stanga", "lant", 0.95], [404, 438, "stanga", "lant", 1], [495, 509, "stanga", "cablu"], [511, 525, "stanga", "cablu"]];
/** ce se marchează ca periculos: lanț, cablu sau hău lângă potecă, după video, nu o clasificare oficială. [de la, până la] */
const PERICULOASE: Reteta["periculoase"] = [[210, 456], [482, 530]];
/** [de la, până la, buza de la marginea potecii (m), cât cade (m), panta la început (m pe m), câtă stâncă la zi, felul] */
const HAURI: Reteta["hauri"] = [
  [382, 470, 0.35, 36, 2.2, 0.35, "brau"], [446, 612, 0.5, 50, 1.05, 0.08, "brau"], [474, 536, 0.35, 50, 1.15, 0.12, "brau"], [592, 690, 1.0, 34, 0.95, 0.08, "brau"],
];
/** pereții hornului și Turnurile Țigănești: [s, lateral, lung, gros, cât urcă peste potecă, cât de ascuțit, cu zăpadă] */
const TURNURI: Reteta["turnuri"] = [
  // peretele din stânga, de care sunt prinse lanțurile
  [219, 2.9, 9, 3.6, 2.6, 0.2], [230, 4.4, 11, 5.6, 3.6, 0.2, true], [243, 5.2, 14, 7, 6, 0.2, true], [264, 10, 17, 12, 17, 0.12], [256, 5, 12, 6.4, 6, 0.25, true], [270, 5, 13, 6.6, 8, 0.2, true],
  [283, 5.6, 16, 7.8, 10, 0.2, true], [299, 7.2, 15, 11, 15, 0.15, true], [314, 5.8, 15, 8.2, 9, 0.25, true], [331, 6.7, 18, 10, 17, 0.12, true], [345, 7.7, 10, 11.8, 25, 0.1], [354, 8.7, 8, 11.8, 27, 0.1], [366, 7.6, 18, 11.8, 28, 0.1], [384, 7.4, 18, 11.4, 26, 0.12], [401, 7, 15, 10.6, 19, 0.2, true], [418, 6.8, 14, 9.4, 14, 0.3, "perete"], [431, 5.8, 11, 7.4, 5, 0.3, "perete"], [438, 13, 22, 14, 19, 0.15],
  // peretele mare din dreapta, care ține umbra pe tot hornul
  [226, -20, 22, 18, 13, 0.2, "perete"], [244, -22, 26, 20, 26, 0.14, "perete"], [266, -24, 30, 24, 38, 0.1, "perete"], [292, -25, 30, 25, 45, 0.08, "perete"], [318, -26, 30, 25, 50, 0.08, "perete"], [339, -27, 28, 24, 52, 0.08, "perete"], [356, -29, 24, 22, 51, 0.1, "perete"], [368, -28, 28, 21, 50, 0.12, "perete"], [388, -34, 24, 19, 44, 0.2, "perete"], [400, -44, 20, 17, 30, 0.45, "perete"], [372, -52, 44, 30, 47, 0.08, "perete"], [388, -72, 46, 34, 38, 0.1, "perete"], [372, -100, 50, 40, 34, 0.12, "perete"],
  // stâlpul de conglomerat de deasupra cablurilor (708)
  [505, 9, 4, 3.6, 6.5, 0.4, "colt"],
  // colțul de stâncă de sub care iese poteca pe pantă (787–806)
  [533, 5.8, 9, 6.4, 6, 0.4, "colt"], [541, 6.8, 10, 8, 12, 0.35, "colt"], [549, 9, 8, 8, 5, 0.6, "colt"],
  // turnurile: blocul lat din stânga și șirul care coboară spre vale în dreapta (820–890)
  [589, 8.6, 13, 11.5, 8, 0.3, "colt"], [600, 13, 11, 9, 8, 0.7, "colt"],
  [592, -6.4, 8, 6.4, 11, 0.7, "colt"], [587, -11.5, 9, 7.6, 17, 0.75, "colt"], [583, -16.5, 7, 7, 11, 0.9, "colt"], [585, -21, 8, 7.6, 13, 0.85, "colt"], [580, -26.5, 8, 7.6, 9, 0.95, "colt"], [582, -32, 9, 8, 10, 0.8, "colt"], [578, -38, 9, 8, 6, 0.9, "colt"],
  [605, 4.4, 8, 4, 2, 0.4, "colt"], [609, -6.4, 6, 6, 4.5, 0.6, "colt"],
];
/** versantul din stânga: din pragul de iarbă poteca îl taie până la turnuri (560–860) și încă puțin după ele (898–930); la fel la coborârea spre refugiu (1396–1441) */
const COASTA: Reteta["coasta"] = [[438, 1.4, 0.7, 24, 0], [454, 1.3, 0.8, 36, 1], [474, 1.2, 1.0, 42, 1], [512, 1.2, 1.08, 38, 1], [534, 1.2, 1.0, 36, 1], [552, 1.2, 0.72, 20, 1], [570, 1.2, 0.6, 11, 1], [586, 1.4, 0.45, 5, 0.6], [598, 1.4, 0.85, 11, 1], [622, 1.3, 0.75, 15, 1], [645, 1.4, 0.5, 9, 0.8], [664, 1.5, 0.3, 6, 0], [1420, 1.4, 0.4, 8, 0], [1442, 1.4, 0.55, 14, 1], [1512, 1.4, 0.6, 16, 1], [1538, 1.5, 0.4, 10, 0]];
/** stâncile pe lângă care se trece: [s, lateral, lat, înalt, lung, cât intră în pământ, felul] */
const STANCI: Reteta["stanci"] = [
  [40, 6, 1.6, 0.9, 2.2, 0.45], [47, 7.5, 1.2, 0.7, 1.6, 0.45], [196, -4, 1.1, 0.5, 1.4, 0.45], [207, -3.4, 2, 1, 2.6, 0.45],
  // bolovanii din horn
  [222, -2.6, 1.3, 0.9, 1.8, 0.4], [225, -3.6, 1, 0.7, 1.3, 0.4], [236, -3.2, 2.6, 1.7, 3.4, 0.45], [241, -4.6, 3, 2, 3.6, 0.45], [277, -4.4, 1.8, 1.4, 2.2, 0.4], [281, -5.6, 2.4, 2, 2.8, 0.4], [306, 1.9, 1, 0.9, 1.2, 0.4], [324, -3.6, 1, 0.6, 1.4, 0.45], [347, -2.4, 1.2, 0.7, 1.8, 0.45], [356, -3.4, 1.6, 0.9, 2.2, 0.45], [372, -2.2, 1.4, 0.8, 2, 0.45], [414, -1.9, 1.3, 0.8, 2, 0.5],
  // malurile spălate: straturile din stânga și lespezile de lângă marcaj (634–690)
  [476, -1.7, 0.9, 0.7, 1.1, 0.4], [484, -1.8, 1.3, 0.9, 1.6, 0.4], [493, 2.7, 1.5, 1.2, 2.6, 0.45], [496.5, 2.7, 2.2, 2.4, 3.6, 0.4], [495, -1.9, 1.4, 0.9, 2.6, 0.45], [500, -2.1, 1.3, 0.8, 2.4, 0.45], [512, -1.6, 0.8, 0.6, 1.1, 0.4], [523, 2, 1, 0.7, 1.3, 0.4], [526, 1.8, 0.8, 0.5, 1.1, 0.4],
  [596, 1.9, 1.4, 0.9, 1.8, 0.4], [598, -2, 1.3, 0.9, 1.7, 0.4], [612, 2.4, 1.6, 1.1, 2.4, 0.4], [616, -2, 1, 0.6, 1.4, 0.45],
  // pietrele de pe creastă
  [690, 3.4, 1.3, 0.7, 1.8, 0.45], [700, 4.6, 1.7, 1, 2.4, 0.42], [905, -3, 1, 0.5, 1.6, 0.5], [1112, 2.2, 1.6, 1, 2, 0.45], [1296, -5, 2, 0.8, 3, 0.5], [1304, -6.5, 1.6, 0.7, 2.4, 0.5], [1330, 4, 1.4, 0.6, 2.2, 0.5],
  // șaua cu stânci albe (1390–1400)
  [1420, -4.6, 1.6, 0.9, 2.2, 0.4], [1424, -5.8, 1.3, 0.8, 1.8, 0.4], [1428, 3.6, 1.5, 0.9, 2, 0.42], [1436, 5, 2.6, 2.2, 3.6, 0.38], [1441, 4.2, 2.6, 2.4, 4, 0.38], [1446, 4.8, 3, 2.9, 4.4, 0.36], [1451, 5.8, 2.4, 2, 3.4, 0.4], [1444, -1.4, 0.8, 0.5, 1.1, 0.4], [1449, 1.6, 0.8, 0.6, 1.2, 0.4], [1519, 1.9, 0.7, 0.4, 1, 0.42],
];
/** stâlpii vopsiți alb cu negru și roșu, după locul lor din video */
const JALOANE: Reteta["jaloane"] = [[64, -1.8, 2.7], [112, 1.6, 2.6], [124, -1.6, 2.7], [174, 1.4, 2.6], [203, -3.2, 2.7], [640, 2.4, 2.6], [720, 2.2, 2.6], [790, -1.8, 2.6], [888, 1.8, 2.7], [1022, 1.9, 2.7], [1128, 1.5, 2.6], [1186, 2, 2.7], [1310, 1.8, 2.7], [1415, -1.8, 2.7], [1534, 2.6, 2.7]];
/** banda roșie: pictată pe pereți (cu înălțime) sau pe pietre */
const MARCAJE: Reteta["marcaje"] = [[92, 1.4], [218, 2, 1.5], [334, 2, 1.9], [378, 2, 1.7], [383, 2, 1.8], [419, 2, 1.7], [459, 1.4], [491, 2, 1.3], [497, 2, 1.8], [525, 1.6], [562, 1.4], [604, 2, 1.4], [690, 1.6], [860, 1.6], [990, 2], [1080, 1.5], [1240, 1.5], [1345, 1.9], [1425, 1.8], [1500, 1.6]];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Vârful Scara" }, { s: 30, nume: "Platoul de sub vârf" }, { s: 190, nume: "Gura hornului" }, { s: 212, nume: "Primul lanț" }, { s: 240, nume: "Hornul Țigănești" }, { s: 336, nume: "Sub peretele cu marcaje" }, { s: 402, nume: "Brâna cu lanț de la ieșirea din horn" }, { s: 446, nume: "Pragul de iarbă" },
  { s: 464, nume: "Panta de deasupra căldării" }, { s: 482, nume: "Malurile spălate de ape" }, { s: 495, nume: "Cablurile vechi" }, { s: 530, nume: "Sub colțul de stâncă" }, { s: 552, nume: "Spre turnuri" }, { s: 580, nume: "Turnurile Țigănești" }, { s: 602, nume: "Dincolo de turnuri" },
  { s: 655, nume: "Creasta Țigănești" }, { s: 985, nume: "Petecul de pietriș" }, { s: 1100, nume: "Pe sub vârful de iarbă" }, { s: 1255, nume: "Creasta de pietriș" }, { s: 1372, nume: "Poteca de pe marginea crestei" }, { s: 1410, nume: "Șaua cu stânci albe" }, { s: 1470, nume: "Coborârea spre refugiu" }, { s: 1540, nume: "Șaua Țigănești" }, { s: 1585, nume: "Refugiul Țigănești" },
];
const FETE: Reteta["fete"] = [
  // zăpada de început de toamnă din film: petice pe platou, aproape peste tot în umbra hornului
  [30, 206, -14, 14, "zapada", 0.36], [208, 246, -12, 3, "zapada", 0.55], [240, 446, -18, 3, "zapada", 0.7], [446, 462, -4, 1, "zapada", 0.3], [596, 640, -3, 5, "zapada", 0.25], [690, 1010, -6, 8, "zapada", 0.2],
  [186, 212, -7, 5, "pamant", 0.9], [210, 236, -8, 2, "grohotis", 0.6], [446, 480, -0.9, 1.6, "grohotis", 0.7], [474, 532, -1.4, 12, "grohotis", 0.95], [532, 660, -0.8, 0.8, "grohotis", 0.6], [600, 618, -2, 4, "grohotis", 0.6], [985, 1045, -4, 4, "grohotis", 0.35], [1100, 1130, 0.6, 4, "pamant", 0.8], [1255, 1365, -6, 6, "grohotis", 0.4], [1500, 1535, -5, 4, "grohotis", 0.5],
];

const scaraTiganesti: Reteta = {
  id: "scara-tiganesti", nume: "Vârful Scara – Refugiul Țigănești", descriere: "Tot drumul pe banda roșie, prin hornul cu lanțuri și pe la Turnurile Țigănești",
  sensuri: [
    { nume: "Spre refugiu", verb: "Spre refugiu", inapoi: "Mergi înapoi la refugiu", bucata: "De pe Vârful Scara la Refugiul Țigănești", capat: "Ai ajuns la refugiu", rest: "Ești la Refugiul Țigănești." },
    { nume: "Spre vârf", verb: "Spre vârf", inapoi: "Mergi înapoi pe vârf", bucata: "De la Refugiul Țigănești pe Vârful Scara", capat: "Ai ajuns pe vârf", rest: "Ești pe Vârful Scara, la 2.422 m." },
  ],
  video: "https://youtu.be/f7GY5BKNZjI", autor: "magia muntelui", lungime: 1594, privire: [0.35, 0.35, 0], semn: { forma: "banda", culoare: "#c8202a" },
  refugii: [["cupola", -78.9, -35.6, -60, -37, "Țigănești", "2.178 m"]], steag: [4, -1.9, "SCARA", "2.422 m"], vreme: { toamna: 0.55, nori: 0.3, zapada: [1300, 1900, 1500] },
  lumina: { piatra: 1.45, straturi: 0.35, pietris: 0.78, privireHau: 0.35, ceata: 0.00022, deJos: 0x9a9684 },
  ancore: ANCORE, bucati: BUCATI.map((b) => ({ ...b, pietris: Math.min(0.42, b.pietris * 0.72) })), lanturi: LANTURI, periculoase: PERICULOASE, hauri: HAURI, turnuri: TURNURI, coasta: COASTA, stanci: STANCI.map(([s, l, a, h, b, ing]) => [s, l, a, h, b, ing, "conglomerat"]), marcaje: MARCAJE, stalpi: [], locuri: LOCURI, pereti: [], arbori: [], codru: [], sus: [[-20, 204, -1], [204, 1640, 1]],
  fete: FETE, plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [],
  iarba: [[-20, 210, 0.45, 0, 0], [210, 440, 0.18, 0, 0], [440, 660, 1.15, 0, 0], [660, 1100, 0.5, 0, 0], [1100, 1400, 0.45, 0, 0], [1400, 1640, 0.55, 0, 0]],
  jaloane: JALOANE,
};
export default scaraTiganesti;
