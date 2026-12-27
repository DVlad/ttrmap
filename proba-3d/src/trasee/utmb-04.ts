// UTMB, secțiunea 04: Saint-Gervais – Bionnay. Metrii sunt de la Saint-Gervais (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă], prinse de repere: primăria, podul, biblioteca, intrarea în pădure, podurile, conducta, șoseaua, serpentina */
const ANCORE: Reteta["ancore"] = [[9005, -40], [9020, -4], [9035, 45], [9060, 150], [9100, 232], [9130, 318], [9160, 415], [9190, 505], [9205, 549], [9258, 731], [9290, 805], [9333, 890], [9378, 1031], [9425, 1180], [9440, 1222], [9480, 1345], [9498, 1387], [9551, 1580], [9612, 1795], [9617, 1810], [9738, 2138], [9784, 2262], [9840, 2375], [9900, 2520], [9928, 2590], [10012, 2712], [10084, 2850], [10103, 2876], [10160, 2925], [10234, 2998], [10350, 3220], [10446, 3405], [10570, 3636], [10620, 3712]];
const BUCATI: Reteta["bucati"] = [
  // strada mare din Saint-Gervais și bulevardul
  { de: -40, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 170, lat: 7, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  // Impasse de la Cascade
  { de: 549, lat: 4.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // prin pădurice, pe lângă torent, apoi printre garduri
  { de: 731, lat: 1.9, pietris: 0.15, bolovani: 0.15, stanca: 0, mal: 0.5 },
  { de: 815, lat: 1.4, pietris: 0.3, bolovani: 0, stanca: 0, mal: 0.2 },
  // Chemin Charles et Marcel Margueron
  { de: 887, lat: 4.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // pajiștea, pe fir de pământ
  { de: 1031, lat: 0.6, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0.15 },
  { de: 1213, lat: 4.4, pietris: 0.5, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 1238, lat: 0.6, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0.15 },
  { de: 1335, lat: 2, pietris: 0.3, bolovani: 0, stanca: 0, mal: 0.15, verde: 0.45 },
  { de: 1358, lat: 3, pietris: 0.3, bolovani: 0.05, stanca: 0, mal: 0.15 },
  // Chemin des Margagnes: coboară la pod, apoi urcă pe cealaltă parte
  { de: 1387, lat: 3.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.3 },
  { de: 1598, lat: 3, pietris: 0, bolovani: 0, stanca: 0, mal: 0.2 },
  // poteca de deasupra râului
  { de: 1795, lat: 1.8, pietris: 0.25, bolovani: 0.12, stanca: 0, mal: 0.4 },
  { de: 1960, lat: 1.3, pietris: 0.25, bolovani: 0.15, stanca: 0, mal: 0.6 },
  // drumul pietruit, cu marginile cosite
  { de: 2130, lat: 2.6, pietris: 0.35, bolovani: 0.04, stanca: 0, mal: 0.15 },
  { de: 2540, lat: 2.8, pietris: 0.35, bolovani: 0.05, stanca: 0, mal: 0.15, verde: 0.35 },
  { de: 2660, lat: 2.8, pietris: 0.6, bolovani: 0.14, stanca: 0, mal: 0.2 },
  // peste Route de Tague
  { de: 2808, lat: 1.6, pietris: 0.35, bolovani: 0.05, stanca: 0, mal: 0.15 }, // drumul se întoarce pe deasupra lui însuși: îngust, ca să rămână loc de taluz
  { de: 2844, lat: 2.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // poteca din pădure
  { de: 2863, lat: 1.3, pietris: 0.3, bolovani: 0.12, stanca: 0, mal: 0.5 },
  { de: 3185, lat: 1, pietris: 0.15, bolovani: 0.03, stanca: 0, mal: 0.2, verde: 0.35 },
  { de: 3262, lat: 1.5, pietris: 0.5, bolovani: 0.12, stanca: 0, mal: 0.4 },
  { de: 3350, lat: 1.2, pietris: 0.3, bolovani: 0.12, stanca: 0, mal: 0.5 },
  // pajiștea de deasupra satului Bionnay
  { de: 3638, lat: 0.55, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0.2 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, 170, 6, "asfalt"], [170, 549, 7, "asfalt"], [549, 731, 4.4, "asfalt"], [887, 1031, 4.6, "asfalt"], [1387, 1577, 3.4, "asfalt"], [1598, 1788, 3, "asfalt"], [2844, 2863, 2.4, "asfalt"]];
/** podul de grinzi de peste Bon Nant și puntea de peste Torrent du Tarchey; la 2325–2332 pârâul trece pe sub drum și în film nu se vede niciun pod */
const PUNTI: Reteta["punti"] = [[1577, 1598, 3.4, 0, "lemn"], [1803, 1817, 1.7, 0, "lemn"]];
const CURTI: Reteta["curti"] = [
  [-40, 34, -9, -3, "pavaj"], [34, 136, -5, -3, "pavaj"], [-40, 136, 3, 5, "pavaj"], [136, 175, -5.4, -3, "pavaj"], [136, 175, 3, 4.6, "pavaj"],
  [170, 470, -5.8, -3.5, "pavaj"], [470, 545, -7, -3.5, "asfalt"], [470, 545, 3.5, 6, "asfalt"],
  [560, 625, -13, -3.4, "asfalt"], [655, 728, -9, -2.2, "asfalt"], [1184, 1213, -15, -0.6, "pietris"],
];
const LINII: Reteta["linii"] = [[175, 545, 0, true], [560, 625, -4, false], [890, 1028, 0, true]];
const IMPREJMUIRI: Reteta["imprejmuiri"] = [
  [138, 176, -4.9, 1.05, "metal"], [140, 170, 4.8, 1.05, "metal"], [196, 232, 5, 2.2, "zid"], [255, 300, 5, 1.7, "zid"], [340, 400, 5, 1.6, "zid"], [440, 535, 6.4, 1.6, "zid"],
  [430, 470, -6.2, 1.1, "viu"], [553, 566, -3.4, 1.2, "viu"], [566, 655, -2.8, 0.55, "lemn"],
  [742, 806, 1.5, 0.95, "lemn"], [812, 850, -1.3, 1.05, "lemn"], [825, 850, 1.3, 0.9, "lemn"], [851, 884, -1.5, 1.15, "viu"],
  [893, 915, 4, 1.7, "viu"], [952, 1012, 4.2, 1.9, "viu"], [965, 1005, -5, 1.4, "viu"], [1012, 1030, -8, 1, "viu"],
  [1192, 1213, -16, 3.6, "viu"], [1338, 1358, 1.9, 2.6, "viu"],
  [1405, 1440, -2.4, 0.9, "lemn"], [1452, 1535, -2.4, 0.9, "lemn"], [1706, 1728, 2.6, 1.3, "zid"],
];
const STALPI: Reteta["stalpi"] = [
  [733, 2.2, [["Les Contamines", "", 0.1], ["Saint-Gervais", "", 3.1]]], [1798, 2.6, [["Bionnay", "", 0.1], ["Saint-Gervais", "", 3.1]]],
  [2862, 3.4, [["Bionnay", "", 0.3], ["Saint-Gervais", "", 2.9]]], [3332, 1.4, [["Bionnay", "", 0.1]]],
];
const STANCI: Reteta["stanci"] = [[2589, 5.6, 5, 6.5, 13, 1.4, "muschi"], [2600, 6.2, 4, 4.5, 8, 1.2, "muschi"], [802, 2.4, 0.9, 0.6, 0.8, 0.2], [1794, 5, 2.2, 1.6, 2.4, 0.4], [2132, -1.7, 0.8, 0.5, 1, 0.15, "muschi"], [3402, 0.1, 0.6, 0.35, 0.8, 0.15, "muschi"], [3035, 2.2, 1.4, 1, 1.8, 0.3, "muschi"], [1905, 1.7, 0.8, 0.5, 1, 0.2, "muschi"]];
const BUSTENI: Reteta["busteni"] = [[2503, -2.6, 2, 7, 0.2], [2516, -2.6, 4, 6, 0.17], [3528, 2.4, 14, 5, 0.34], [1975, 4, 35, 6, 0.13], [2040, 4.5, 55, 6, 0.12], [2060, -3, 20, 4, 0.1]];
const FETE: Reteta["fete"] = [
  [1801, 1812, 1, 7, "grohotis", 0.8], [1598, 1795, -8, 8, "iarba", 0.6],
  [740, 885, -6, 6, "iarba", 0.5], [782, 812, 1.6, 9, "grohotis", 0.9], [1410, 1535, 2, 9, "pamant", 0.55], [2130, 2850, -9, 9, "iarba", 0.7],
  [2060, 2075, 1, 6, "pamant", 0.8], [2866, 2885, 1, 5, "pamant", 0.7],
  // frunze ruginii pe taluz
  [1820, 1900, 1.2, 6, "pamant", 0.35], [1930, 2060, 1.2, 8, "pamant", 0.45], [2925, 2990, 1, 8, "pamant", 0.5], [3020, 3130, 1, 6, "pamant", 0.35], [3270, 3300, 1, 5, "pamant", 0.4], [3360, 3625, 1, 5, "pamant", 0.35],
];
const PLANTE: Reteta["plante"] = [
  [735, 800, "brusture", 1.6, 2.2, 7], [1410, 1575, "brusture", 1.4, 2.4, 7], [1400, 1575, "feriga", 1, -7, -2.6], [1600, 1790, "brusture", 1.6, -6, -2.2], [1735, 1790, "brusture", 1.6, 2, 6],
  [1818, 2130, "feriga", 1.6, -6, -1.4], [1818, 2130, "feriga", 0.8, 1.6, 6], [2140, 2850, "brusture", 1.6, 3, 7], [2300, 2850, "feriga", 0.9, 3.2, 8],
  [2880, 3625, "feriga", 1.6, 1.4, 7], [2880, 3625, "feriga", 1.4, -6, -1.4], [2880, 3625, "brusture", 0.7, 1.6, 8], [3190, 3260, "brusture", 1.5, 1.4, 5],
];
/** primul rând de case, după film */
const CASE_ALTFEL: Reteta["caseAltfel"] = [
  [188, { fel: -1 }], [63, { fel: -1 }], [126, { pereti: "roz", etaje: 5 }], [182, { pereti: "alb", etaje: 4 }], [181, { pereti: "alb", etaje: 4 }], [33, { pereti: "crem", etaje: 3, acoperis: "ardezie" }],
  [14, { pereti: "crem", etaje: 4 }], [156, { pereti: "roz", etaje: 3 }], [49, { pereti: "crem", etaje: 3 }], [77, { pereti: "roz", etaje: 4 }], [84, { pereti: "crem", etaje: 4 }], [98, { pereti: "crem", etaje: 4 }], [105, { pereti: "alb", etaje: 3 }], [110, { pereti: "gri", etaje: 4 }],
  [138, { pereti: "lemn", etaje: 1 }], [155, { pereti: "crem", etaje: 2 }], [104, { pereti: "lemn", etaje: 1 }], [23, { pereti: "roz", etaje: 3, acoperis: "ardezie" }], [127, { fel: -1 }], [18, { pereti: "crem", etaje: 5 }], [4, { pereti: "lemn", etaje: 4, acoperis: "maro" }],
  [122, { pereti: "crem", etaje: 5, acoperis: "ardezie" }], [31, { pereti: "gri", etaje: 4, acoperis: "ardezie" }], [15, { pereti: "alb", etaje: 3 }], [25, { pereti: "piatra", etaje: 2 }], [27, { pereti: "crem", etaje: 3, fel: 0 }], [28, { pereti: "lemn", etaje: 2 }],
  [0, { pereti: "gri", etaje: 2, acoperis: "tabla", fel: 0 }], [120, { pereti: "gri", etaje: 1, acoperis: "tabla" }], [42, { pereti: "gri", etaje: 3 }],
  [186, { pereti: "gri", etaje: 3 }], [36, { pereti: "lemn", etaje: 2 }], [37, { pereti: "lemn", etaje: 2 }], [137, { pereti: "lemn", etaje: 2, acoperis: "maro" }], [142, { pereti: "lemn", etaje: 2 }], [183, { pereti: "alb", etaje: 1 }], [93, { pereti: "lemn", etaje: 2 }], [170, { pereti: "crem", etaje: 1, acoperis: "rosu" }],
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Saint-Gervais" }, { s: 150, nume: "Podul din Saint-Gervais" }, { s: 235, nume: "Bulevardul" }, { s: 549, nume: "Impasse de la Cascade" }, { s: 731, nume: "Păduricea de la marginea orașului" }, { s: 1031, nume: "Pajiștea" }, { s: 1387, nume: "Coborârea la râu" },
  { s: 1577, nume: "Podul de peste Bon Nant" }, { s: 1803, nume: "Puntea de peste Tarchey" }, { s: 1817, nume: "Poteca de deasupra râului" }, { s: 2132, nume: "Pe sub conductă" }, { s: 2240, nume: "Drumul de pe malul râului" }, { s: 2580, nume: "Stânca cu mușchi" },
  { s: 2850, nume: "Route de Tague" }, { s: 2920, nume: "Serpentina din pădure" }, { s: 3200, nume: "Luminișul de sus" }, { s: 3330, nume: "Prin pădure" }, { s: 3520, nume: "Buturuga mare" }, { s: 3608, nume: "Bionnay" },
];

const sectiunea: Reteta = {
  id: "utmb-04", nume: "UTMB 4: Saint-Gervais – Bionnay", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 4",
  sensuri: [
    { nume: "Spre Bionnay", verb: "Spre Bionnay", bucata: "De la Saint-Gervais la Bionnay", capat: "Ai ajuns la Bionnay", rest: "Aici se termină secțiunea 4." },
    { nume: "Spre Saint-Gervais", verb: "Spre Saint-Gervais", bucata: "De la Bionnay la Saint-Gervais", capat: "Ai ajuns la Saint-Gervais", rest: "Aici începe secțiunea 4." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 3612, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.45, straturi: 0.6, pietris: 0.72, privireHau: 0.6, ceata: 0.00005, deJos: 0x8a9460, padure: 1.45 },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, punti: PUNTI, curti: CURTI, linii: LINII, imprejmuiri: IMPREJMUIRI,
  felinare: [[-30, 130, 32, -4.6], [180, 460, 40, -5.4]],
  // conducta trece pe deasupra drumului și îl ține apoi pe dreapta
  conducte: [{ raza: 0.85, puncte: [[2128, -14, 3.6], [2134, -5, 3.4], [2138, 0, 3.3], [2143, 4.2, 3.1], [2152, 6, 2.9], [2175, 6.6, 2.9], [2200, 7, 3.2], [2230, 7.6, 3.4], [2262, 9.5, 3.6], [2290, 13, 3.8]], picioare: [[2141, 2.6], [2152, 6], [2163, 6.3], [2174, 6.6], [2185, 6.8], [2196, 7], [2207, 7.2], [2218, 7.4], [2229, 7.6]] }],
  piloni: [[2735, -9, 26, 70]], peste: [[1992, 50, 3.4, 10, 0.12, 4, "bustean"]],
   caseAltfel: CASE_ALTFEL,
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, marcaje: [], stalpi: STALPI, pereti: [], arbori: [],
  codru: [[738, 845, 3], [1400, 1570, 1.5], [1606, 1690, 1], [1818, 2130, 4], [2140, 2300, 2], [2300, 2850, 2.5], [2872, 3190, 4], [3190, 3262, 1.5], [3262, 3625, 4]], sus: [[-40, 1588, 1], [1588, 2843, -1], [2844, 2875, 1], [2876, 2925, -1], [2926, 3000, 1], [3001, 3650, -1]],
  fete: FETE, plante: PLANTE, fiare: [], scari: [], busteni: BUSTENI, cioturi: [[3325, 1.6, 0.3, 0.7], [3110, 1.6, 0.35, 0.9]], radacini: [[2885, 3010, 10], [3040, 3180, 12], [3350, 3625, 20], [1830, 2120, 10]],
  iarba: [[-40, 549, 0.35, 0, 0], [549, 731, 0.55, 0, 0], [860, 1031, 0.6, 0.004, 0.02], [1031, 1238, 0.4, 0.01, 0.03], [1238, 1345, 0.55, 0.005, 0.02], [1387, 1795, 0.8, 0.005, 0.02], [1818, 2130, 0.5, 0, 0], [2130, 2850, 0.6, 0.004, 0.02], [2866, 3190, 0.6, 0, 0.01], [3262, 3636, 0.6, 0, 0.01], [3636, 3650, 0.7, 0.015, 0.03]],
};
export default sectiunea;
