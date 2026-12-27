// UTMB, secțiunea 09: Croix du Bonhomme – Les Chapieux. Metrii sunt de la Croix du Bonhomme (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[20420, -255], [20557, 45], [20604, 245], [20669, 390], [20684, 440], [20734, 620], [20768, 695], [20786, 780], [20812, 845], [20838, 935], [20864, 985], [20890, 1060], [20929, 1160], [20955, 1245], [20981, 1338], [21007, 1402], [21033, 1470], [21059, 1548], [21085, 1600], [21111, 1650], [21137, 1696], [21176, 1800], [21202, 1882], [21228, 1945], [21254, 2035], [21267, 2080], [21283, 2115], [21319, 2225], [21345, 2300], [21371, 2395], [21397, 2475], [21423, 2535], [21445, 2585], [21475, 2675], [21501, 2757], [21527, 2826], [21553, 2896], [21579, 2960], [21605, 3027], [21631, 3077], [21657, 3153], [21683, 3242], [21709, 3322], [21735, 3404], [21761, 3474], [21787, 3536], [21811, 3604], [21839, 3695], [21865, 3776], [21888, 3863], [21924, 3975], [21952, 4027], [21969, 4070], [22003, 4175], [22062, 4292], [22112, 4425], [22151, 4510], [22177, 4587], [22203, 4644], [22219, 4695], [22252, 4785], [22281, 4845], [22307, 4900], [22333, 4953], [22354, 4993], [22368, 5017], [22383, 5047], [22389, 5069], [22396, 5099], [22408, 5148], [22420, 5190]];
const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 1.8, pietris: 0.4, bolovani: 0.1, stanca: 0, mal: 0.4 }, // pe lângă refugiu
  { de: 60, lat: 3, pietris: 0.5, bolovani: 0.12, stanca: 0.1, mal: 0.4 },
  { de: 130, lat: 1.9, pietris: 0.45, bolovani: 0.1, stanca: 0, mal: 0.5 },
  { de: 270, lat: 3, pietris: 0.45, bolovani: 0.23, stanca: 0.25, mal: 0.5 }, // lespezi și pietriș spălat de ape
  { de: 375, lat: 1.4, pietris: 0.3, bolovani: 0.07, stanca: 0, mal: 0.4 },
  { de: 425, lat: 2, pietris: 0.4, bolovani: 0.3, stanca: 0.2, mal: 0.6 }, // prima ravenă
  { de: 485, lat: 1.5, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0.5 },
  { de: 660, lat: 2.2, pietris: 0.4, bolovani: 0.15, stanca: 0.3, mal: 0.6 }, // ravena de șist
  { de: 725, lat: 1.5, pietris: 0.35, bolovani: 0.05, stanca: 0, mal: 0.5 },
  { de: 905, lat: 2.4, pietris: 0.45, bolovani: 0.2, stanca: 0.1, mal: 0.5 },
  { de: 1130, lat: 2, pietris: 0.35, bolovani: 0.1, stanca: 0.1, mal: 0.8 },
  { de: 1230, lat: 1.4, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0.4 },
  { de: 1400, lat: 1.8, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0.4 },
  { de: 1590, lat: 2.6, pietris: 0.6, bolovani: 0.28, stanca: 0.15, mal: 0.5 }, // grohotiș
  { de: 1790, lat: 1.7, pietris: 0.45, bolovani: 0.15, stanca: 0, mal: 0.4 },
  { de: 1930, lat: 1.2, pietris: 0.35, bolovani: 0.05, stanca: 0, mal: 0.3 },
  { de: 2098, lat: 2, pietris: 0.6, bolovani: 0.35, stanca: 0, mal: 0.3 }, // albia pârâului
  { de: 2140, lat: 1.3, pietris: 0.5, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 2500, lat: 0.7, pietris: 0.15, bolovani: 0.03, stanca: 0, mal: 0.2 }, // pe lângă stâne
  { de: 2660, lat: 1, pietris: 0.12, bolovani: 0.03, stanca: 0, mal: 0.4 },
  { de: 2920, lat: 1.7, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0.6 },
  { de: 3090, lat: 1, pietris: 0.12, bolovani: 0.03, stanca: 0, mal: 0.4 },
  { de: 3380, lat: 1.8, pietris: 0.25, bolovani: 0.07, stanca: 0, mal: 0.4 },
  { de: 3440, lat: 0.9, pietris: 0.12, bolovani: 0.03, stanca: 0, mal: 0.3 },
  { de: 3590, lat: 4.4, pietris: 0.2, bolovani: 0.03, stanca: 0, mal: 0.2 },
  { de: 3614, lat: 3, pietris: 0.75, bolovani: 0.03, stanca: 0, mal: 0.4 }, // drumul de pietriș
  { de: 3979, lat: 1.1, pietris: 0.15, bolovani: 0.03, stanca: 0, mal: 0.3 },
  { de: 4025, lat: 0.6, pietris: 0.06, bolovani: 0, stanca: 0, mal: 0.2 }, // fir prin pajiște
  { de: 4395, lat: 0.8, pietris: 0.1, bolovani: 0.03, stanca: 0, mal: 0.3 },
  { de: 4685, lat: 1.1, pietris: 0.15, bolovani: 0.03, stanca: 0, mal: 0.3 },
  { de: 4880, lat: 2, pietris: 0.25, bolovani: 0.05, stanca: 0, mal: 0.4 },
  { de: 4925, lat: 0.9, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0.2 },
  { de: 4991, lat: 4.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 }, // asfalt
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[2078, 2090, 1.1, "scandura"], [3596, 3612, 4.4, "beton"], [4991, 5041, 4.6, "asfalt"], [5052, 5088, 4.6, "asfalt"], [5099, 5188, 4.6, "asfalt"]];
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Refugiul Croix du Bonhomme" }, { s: 700, nume: "Ravena de șist" }, { s: 2116, nume: "Albia pârâului" }, { s: 2575, nume: "Stânele din Raja" }, { s: 3605, nume: "Podul de piatră" }, { s: 4070, nume: "Grajdul din pajiște" }, { s: 5148, nume: "Les Chapieux" }];

/** +1 = muntele e la stânga mersului */
const SUS: Reteta["sus"] = [[60, 130, 1], [680, 725, 1], [1600, 1780, -1], [2100, 2135, 1], [2480, 2640, 1], [3614, 3980, -1], [4995, 5075, -1], [5075, 5195, 1]];
const AFLORIMENTE: Reteta["aflorimente"] = [[96, 13, 20, 7, 3.5], [1655, 7, 14, 5, 2.5], [1725, 5.5, 18, 6, 3.5], [3698, 6, 8, 3, 3, "bloc"], [3845, 4.6, 5, 2.4, 2.4, "bloc"]];
/** [s, lateral, lat, înalt, lung, cât intră în pământ] */
const STANCI: Reteta["stanci"] = [[2716, -2.3, 1.8, 0.8, 2.6, 0.3], [2882, 9, 2, 1.1, 2.4, 0.3], [4279, 4, 3.6, 3, 4, 0.7], [2470, -2.8, 1.2, 0.5, 2.4, 0.2], [2476, 3, 1, 0.7, 1.3, 0.2], [430, 3.2, 1.4, 0.8, 1.8, 0.3], [440, -3, 1.2, 0.7, 1.4, 0.2], [2112, 5, 0.9, 0.6, 1, 0.2], [2116, 7, 1.1, 0.7, 1.2, 0.2], [2122, -4, 1, 0.6, 1.1, 0.2]];

const sectiunea: Reteta = {
  id: "utmb-09", nume: "UTMB 9: Croix du Bonhomme – Les Chapieux", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 9",
  sensuri: [
    { nume: "Spre Les Chapieux", verb: "Spre Les Chapieux", bucata: "De la Croix du Bonhomme la Les Chapieux", capat: "Ai ajuns la Les Chapieux", rest: "Aici se termină secțiunea 9." },
    { nume: "Spre Croix du Bonhomme", verb: "Spre Croix du Bonhomme", bucata: "De la Les Chapieux la Croix du Bonhomme", capat: "Ai ajuns la Croix du Bonhomme", rest: "Aici începe secțiunea 9." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 5148, privire: [0, 0, 0], motor: 3, sist: true, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.3, straturi: 0.6, pietris: 0.62, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  foioase: 380, inierbat: 0.08, pamantTon: [0.6, 0.57, 0.52], pamantGalben: [[112, -95], [-157, -345]], sus: SUS,
  punti: [[3598, 3610, 4.4, 0, "piatra"], [5040, 5053, 5.4, 0, "lemn"], [5087, 5100, 4, 0, "scandura"]],
  curti: [[5123, 5145, 0, 4.5, "asfalt"], [5055, 5075, 0, 12, "asfalt"], [4993, 5035, -8, 3, "asfalt"]],
  imprejmuiri: [[2563, 2583, 3, 0.8, "zid"], [5103, 5129, -5, 1, "lemn"], [5031, 5040, 3.6, 1, "lemn"]],
  caseAltfel: [
    [2, { etaje: 2, pereti: "piatra", acoperis: "tabla" }], [3, { etaje: 1, pereti: "piatra", acoperis: "tabla" }],
    [0, { etaje: 1, pereti: "piatra", acoperis: "tabla" }], [1, { etaje: 1, pereti: "piatra", acoperis: "tabla" }], [5, { etaje: 1, pereti: "piatra", acoperis: "tabla" }], [10, { etaje: 1, pereti: "piatra", acoperis: "tabla" }],
    [22, { etaje: 1, fel: 0, pereti: "gri", acoperis: "tabla" }], [23, { fel: -1 }],
    [16, { etaje: 1, pereti: "piatra", acoperis: "tabla" }], [8, { etaje: 1, pereti: "lemn", acoperis: "tabla" }], [12, { etaje: 2, pereti: "crem", acoperis: "ardezie" }], [7, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }],
    [13, { etaje: 2, pereti: "crem", acoperis: "tabla" }], [14, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [15, { etaje: 1, pereti: "crem", acoperis: "maro" }], [17, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [19, { fel: -1 }], [21, { fel: -1 }], [20, { etaje: 1, pereti: "lemn", acoperis: "maro" }],
    [24, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [25, { etaje: 2, pereti: "piatra", acoperis: "ardezie" }], [26, { etaje: 1, pereti: "crem", acoperis: "maro" }], [27, { etaje: 2, pereti: "piatra", acoperis: "ardezie" }], [28, { etaje: 1, pereti: "piatra", acoperis: "tabla" }], [29, { etaje: 1, pereti: "lemn", acoperis: "tabla" }],
  ],
  ziduri: [{ fel: "calcar", puncte: [[683, 2.6, 0], [689, 2.5, 2.6], [697, 2.6, 4], [705, 2.8, 3], [712, 3, 0]] }],
  lanturi: [], periculoase: [], hauri: [],
  stanci: STANCI, aflorimente: AFLORIMENTE, marcaje: [], pereti: [],
  stalpi: [[62, 2.6, [["Les Chapieux", "", 0], ["Col du Bonhomme", "", 180]]], [3969, 3, [["Les Chapieux", "", 0], ["Croix du Bonhomme", "", 180]]]],
  arbori: [], codru: [[4165, 4179, 1], [4283, 4301, 3], [4935, 4987, 2]],
  fete: [[4275, 4307, -23, 23, "iarba", 0.9], [4927, 4995, -23, 23, "iarba", 0.9], [428, 474, -7, 9, "grohotis", 0.9], [688, 716, -12, 9, "grohotis", 1], [1600, 1760, -9, 6, "grohotis", 0.8], [2102, 2134, 1, 26, "grohotis", 1], [2106, 2130, -14, -1, "grohotis", 1]],
  plante: [[2515, 2600, "stevie", 3, 0.8, 9], [2515, 2600, "brusture", 4, 0.8, 9], [2560, 2620, "stevie", 2, -5, -0.7], [3985, 4170, "brusture", 2, 0.7, 8], [4025, 4170, "brusture", 2, -8, -0.7], [4315, 4415, "brusture", 1.6, 0.8, 7], [4935, 4989, "brusture", 1.5, 0.8, 6]],
  fiare: [], scari: [], busteni: [[4161, -4, 30, 7, 0.16]], cioturi: [[4981, -2.4, 0.3, 0.6]], radacini: [],
  iarba: [[-40, 2140, 0.45, 0.35, 0.1], [2140, 2500, 0.7, 0.2, 0.2], [2500, 2660, 1.2, 0.3, 0.2], [2660, 3600, 1, 0.45, 0.25], [3600, 3985, 0.8, 0.4, 0.2], [3985, 4415, 0.75, 0.3, 0.5], [4415, 4895, 0.9, 0.3, 0.5], [4895, 4995, 0.8, 0.1, 0.5], [4995, 5190, 0.35, 0.1, 0.1]],
};
export default sectiunea;
