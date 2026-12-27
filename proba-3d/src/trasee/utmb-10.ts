// UTMB, secțiunea 10: Les Chapieux – Les Mottets. Metrii sunt de la Les Chapieux (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
// Linia e trasă după film (date/utmb-10.py): șoseaua până la metrul 1637, apoi poteca, puntea peste Torrent des Glaciers și malul de est.
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[22425, 0], [22433, 90], [22445, 160], [22470, 232], [22520, 377], [22600, 593], [22700, 834], [22800, 1076], [22900, 1304], [22980, 1487], [23045, 1636], [23100, 1749], [23170, 1894], [23240, 2044], [23291, 2155], [23300, 2176], [23360, 2317], [23440, 2504], [23520, 2666], [23575, 2755], [23660, 2888], [23740, 3008], [23820, 3127], [23900, 3245], [23980, 3364], [24060, 3483], [24140, 3590], [24220, 3698], [24300, 3806], [24380, 3924], [24440, 4028], [24493, 4127], [24560, 4234], [24640, 4379], [24720, 4582], [24760, 4688], [24800, 4796], [24900, 5001], [25000, 5206], [25100, 5410], [25200, 5614], [25300, 5817], [25378, 5976], [25412, 6056], [25490, 6221], [25560, 6369]];
const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 40, lat: 3.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 1637, lat: 0.7, pietris: 0.12, bolovani: 0.05, stanca: 0, mal: 0.2 }, // fir prin fâneață, printre bolovani
  { de: 1858, lat: 0.9, pietris: 0.3, bolovani: 0.2, stanca: 0, mal: 0.3 },
  { de: 1948, lat: 0.75, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.2 },
  { de: 2174, lat: 0.8, pietris: 0.35, bolovani: 0.2, stanca: 0, mal: 0.2 }, // malul de est
  { de: 2233, lat: 0.6, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 2546, lat: 2.6, pietris: 0.7, bolovani: 0.3, stanca: 0, mal: 0.4 }, // drumul de pietriș de pe con
  { de: 2736, lat: 0.8, pietris: 0.35, bolovani: 0.25, stanca: 0, mal: 0.5 }, // pe buza malului
  { de: 2886, lat: 1.1, pietris: 0.4, bolovani: 0.15, stanca: 0, mal: 0.3 },
  { de: 3041, lat: 0.7, pietris: 0.12, bolovani: 0.05, stanca: 0, mal: 0.25 },
  { de: 3211, lat: 1.1, pietris: 0.12, bolovani: 0.05, stanca: 0, mal: 0.4 },
  { de: 3381, lat: 0.9, pietris: 0.25, bolovani: 0.1, stanca: 0, mal: 0.4 },
  { de: 3491, lat: 1.5, pietris: 0.6, bolovani: 0.3, stanca: 0, mal: 0.5 },
  { de: 3561, lat: 1, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.3 },
  { de: 3696, lat: 1.2, pietris: 0.45, bolovani: 0.2, stanca: 0, mal: 0.5 },
  { de: 3881, lat: 0.9, pietris: 0.25, bolovani: 0.1, stanca: 0, mal: 0.4 },
  { de: 4081, lat: 1.5, pietris: 0.65, bolovani: 0.4, stanca: 0, mal: 0.5 }, // ravena cu punte
  { de: 4241, lat: 0.95, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.5 },
  { de: 4581, lat: 2.2, pietris: 0.4, bolovani: 0.1, stanca: 0, mal: 0.3, verde: 0.45 }, // drum de căruțe, cu două făgașe
  { de: 4776, lat: 3.4, pietris: 0.75, bolovani: 0.15, stanca: 0, mal: 0.3 },
  { de: 5601, lat: 2.8, pietris: 0.65, bolovani: 0.15, stanca: 0, mal: 0.3 },
  { de: 5801, lat: 2.6, pietris: 0.5, bolovani: 0.1, stanca: 0, mal: 0.3, verde: 0.3 },
  { de: 5991, lat: 1.2, pietris: 0.35, bolovani: 0.25, stanca: 0.1, mal: 0.4 },
  { de: 6091, lat: 0.8, pietris: 0.12, bolovani: 0.05, stanca: 0, mal: 0.4 },
  { de: 6291, lat: 2.6, pietris: 0.6, bolovani: 0.1, stanca: 0, mal: 0.2 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, 40, 5, "asfalt"], [38, 154, 3.8, "asfalt"], [166, 1637, 3.8, "asfalt"]];
const PUNTI: Reteta["punti"] = [[154, 166, 4.4, 0, "lemn"], [2154, 2175, 1.1, 0, "lemn"], [4123, 4132, 1.2, 0, "scandura"], [6055.5, 6062.5, 0.9, 0, "scandura"]];
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Les Chapieux" }, { s: 90, nume: "Capela din Les Chapieux" }, { s: 160, nume: "Podul de lemn" }, { s: 605, nume: "Pe sub stânci" }, { s: 1638, nume: "Poteca lasă șoseaua" }, { s: 2164, nume: "Puntea peste Torrent des Glaciers" }, { s: 2318, nume: "Lunca" }, { s: 2768, nume: "Malul surpat" }, { s: 2913, nume: "Terasa de deasupra apei" }, { s: 4126, nume: "Pârâul cu punte" }, { s: 4784, nume: "La Ville des Glaciers" }, { s: 5958, nume: "Casa de piatră" }, { s: 6059, nume: "Puntea peste Grand Praz" }, { s: 6104, nume: "Răscrucea de deasupra refugiului Les Mottets" }];

/** Tufișurile de anin și salcie de pe marginea drumului: [de la, până la, partea, din câți în câți metri, înălțimea] */
const DESIS: [number, number, 1 | -1, number, number][] = [
  [587, 1317, -1, 7, 2.2], [774, 845, 1, 6, 2.4], [917, 997, 1, 6, 2.4], [1246, 1308, 1, 5, 2.6], [1522, 1636, -1, 5, 2.4], [1522, 1620, 1, 9, 1.7],
  [2893, 2988, -1, 4, 1.8], [3068, 3118, -1, 7, 1.6], [3148, 3258, -1, 4, 2.2], [3158, 3238, 1, 6, 2], [3288, 3318, 1, 4, 2], [3378, 3508, 1, 4, 2.3], [3438, 3508, -1, 6, 1.8],
  [3608, 3708, -1, 5, 1.8], [3658, 3678, 1, 4, 2.4], [3703, 3768, 1, 4, 2.4], [3768, 3878, -1, 5, 1.8], [3948, 3978, 1, 4, 2.4], [4058, 4098, 1, 3, 2.6], [4408, 4458, 1, 5, 2], [4818, 4878, 1, 4, 2.6], [5498, 5578, 1, 4, 1.6], [5738, 5778, -1, 5, 1.8], [5818, 5908, 1, 5, 1.4],
];
const PLANTE: Reteta["plante"] = [
  [587, 1637, "brusture", 0.5, -7, -2.6], [1522, 1637, "brusture", 1.5, 2.6, 7], [3118, 3298, "brusture", 1.2, -6, 6],
  [3378, 3718, "zburatoare", 0.6, -6, 6], [3388, 3518, "brusture", 1.6, 0.9, 6], [3698, 4098, "brusture", 0.9, 0.9, 6], [4248, 4578, "brusture", 0.6, 0.9, 6], [4788, 4948, "brusture", 1.2, -6, -2], [5518, 5948, "brusture", 1, 1.8, 7], [6108, 6238, "brusture", 3.4, -8, 8],
];
const zar = (n: number) => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1;
const TUFE: Reteta["tufe"] = DESIS.flatMap(([a, b, parte, pas, h]) => Array.from({ length: Math.floor((b - a) / pas) }, (_, i): [number, number, number, number] => { const q = zar(a + i), r = 0.7 + 0.6 * zar(a + i + 0.5), H = h * (0.6 + 0.6 * q); return [a + i * pas + pas * q, parte * (3 + r + (a < 1637 ? 0.6 : -1.1) + 2.6 * zar(a + 3 * i)), r * 1.3, H]; }));

/** Bolovanii de lângă drum: [s, lateral, lat, înalt, lung, cât intră în pământ] */
const STANCI: Reteta["stanci"] = [
  [653, -5.2, 5.4, 10, 6.6, 0.8], [420, -8, 3.2, 2.6, 4, 0.5], [436, -13, 2.4, 1.6, 3, 0.4], [473, 4.5, 1.6, 0.9, 1.8, 0.3], [485, 9, 1.4, 1, 1.6, 0.3], [498, 12, 1.8, 1.1, 2, 0.4], [1326, 5, 1.4, 0.8, 1.8, 0.3], [1353, 6.5, 1.8, 1, 2, 0.4], [1478, -5, 2, 1.3, 2.4, 0.5], [1629, 5, 2.4, 1.1, 3.2, 0.4],
  [1654, 4, 1, 0.6, 1.4, 0.3], [1698, 7, 1.2, 0.7, 1.4, 0.3], [1714, -5, 1.1, 0.6, 1.4, 0.3], [1739, 3.6, 2.6, 1.6, 2.8, 0.4], [1745, 7.5, 1.8, 1.1, 2, 0.3], [1750, -4.4, 2, 1.7, 2.2, 0.4], [1773, 6.4, 2.4, 1.8, 2.6, 0.4], [1778, -3.6, 1.6, 0.8, 1.8, 0.3], [1782, 9.5, 1.6, 0.9, 1.8, 0.3], [1804, 4.6, 1.9, 1.4, 1.9, 0.3], [1808, -3.8, 1.3, 1, 1.5, 0.3], [1830, 5, 1.4, 0.8, 1.6, 0.3], [1835, -2.9, 2.6, 1.9, 4.2, 0.4], [1848, 7, 1.6, 0.9, 2, 0.3],
  [1882, 4.6, 1.5, 1.2, 1.7, 0.3], [1886, 7, 1.9, 1.5, 1.9, 0.3], [1891, 5.2, 1.4, 1, 1.6, 0.3], [1896, 8, 1.7, 1.3, 2, 0.3], [1899, -3.4, 2.4, 1.9, 2.6, 0.4], [1905, -5, 1.7, 1.2, 1.9, 0.3], [1922, 4.8, 1.9, 1.5, 2.2, 0.3], [1927, 6.6, 1.6, 1.2, 1.8, 0.3], [1932, 4, 1.2, 0.8, 1.4, 0.3], [1960, -2.9, 2.8, 2.1, 4.6, 0.4], [1964, 3.6, 1.5, 1.4, 1.6, 0.3], [1972, 9, 1.5, 1, 1.8, 0.3], [1996, 4.2, 1.3, 0.8, 1.6, 0.3], [2023, 5, 1, 0.6, 1.4, 0.3], [2110, 4.4, 1.6, 0.9, 2.4, 0.4], [2136, 6, 1.8, 1.3, 2.4, 0.4],
  [2473, 5, 1.8, 1, 2, 0.3], [2758, 3.2, 1.1, 0.8, 1.3, 0.3], [2764, 4.6, 1.4, 1, 1.6, 0.3], [2796, 2.6, 0.9, 0.6, 1.1, 0.3], [3808, 3, 1.6, 2.2, 2.6, 0.6], [3814, 6.5, 2, 1.8, 2.2, 0.5], [3822, 4.8, 1.2, 1, 1.4, 0.3],
  [4100, 3.6, 1.3, 1, 1.5, 0.3], [4106, -3.4, 1.6, 1.2, 1.9, 0.3], [4112, 4, 1.7, 1.2, 1.8, 0.3], [4117, -4.6, 1.9, 1.5, 2.2, 0.3], [4121, 5, 1.4, 1.1, 1.6, 0.3], [4134, 3.2, 1.8, 1.6, 1.8, 0.3], [4140, 5, 2.2, 1.8, 2.4, 0.4], [4145, 3.4, 1.4, 1, 1.6, 0.3], [4158, 6, 1.7, 1.2, 2, 0.4],
  [4202, 2.4, 1.6, 1.3, 2, 0.4], [4258, 2.4, 1, 0.7, 1.2, 0.3], [4529, 2, 1.3, 1.9, 1.8, 0.5], [5268, 5.4, 3, 1.7, 3.4, 0.5], [5323, -6.4, 2.2, 1.3, 2.4, 0.4], [5330, -4.4, 1.4, 0.6, 2.2, 0.3], [5608, 6, 2.2, 1.2, 2.6, 0.5], [5996, -3.2, 1.6, 1.3, 1.8, 0.4], [6002, 3, 1.7, 0.9, 2.4, 0.4], [6024, 2.8, 1.5, 1.9, 2.2, 0.5],
  [6040, -3, 1.3, 0.9, 1.5, 0.3], [6047, 3.6, 1.6, 1, 1.9, 0.3], [6051, -4.6, 1.8, 1, 2, 0.3], [6067, 3.4, 1.7, 1.1, 1.9, 0.3], [6071, 5.4, 1.4, 0.9, 1.6, 0.3], [6068, -4, 1.4, 0.8, 1.6, 0.3],
];
/** pietriș și pământ gol: conuri de grohotiș deasupra drumului, albia, ravenele */
const FETE: Reteta["fete"] = [
  [587, 641, -6, -1.9, "grohotis", 0.8], [1340, 1371, 5, 16, "grohotis", 0.9], [1371, 1442, 7, 23, "grohotis", 1], [1442, 1510, 6, 18, "grohotis", 0.8], [1880, 1930, 1.5, 10, "grohotis", 0.7], [1888, 1918, -8, -1, "grohotis", 0.6], [2128, 2154, -10, -4, "grohotis", 0.9],
  [2174, 2186, -9, 3, "grohotis", 0.8], [2186, 2258, -23, -4, "grohotis", 0.8], [2530, 2578, -6, 6, "grohotis", 0.6], [2578, 2736, 1.2, 4, "pamant", 0.55], [2578, 2736, -4, -1.2, "grohotis", 0.7], [2736, 2763, -4, 6, "grohotis", 0.6],
  [2763, 2830, -11, -0.7, "pamant", 0.7], [2783, 2810, 0.6, 6, "grohotis", 0.6], [2823, 2878, 0.7, 2.6, "pamant", 0.5], [3473, 3553, 0.8, 4, "pamant", 0.6], [3804, 3822, 1, 11, "grohotis", 0.65], [3778, 3808, -2, 5, "grohotis", 0.6],
  [4080, 4110, -14, -1.4, "grohotis", 0.7], [4106, 4144, -23, 23, "grohotis", 0.8], [4144, 4163, 1, 9, "grohotis", 0.6], [4238, 4288, 0.6, 3, "pamant", 0.5], [5286, 5302, 1.5, 12, "grohotis", 0.8], [5718, 5738, 1.8, 10, "grohotis", 1], [5993, 6018, -4, 4, "pamant", 0.6], [6032, 6054, -23, -1, "grohotis", 0.95], [6046, 6076, -23, 23, "grohotis", 0.8],
];
/** stâncile de calcar de lângă șosea */
const ZIDURI: Reteta["ziduri"] = [
  { fel: "calcar", puncte: [[612, 7, 1.4], [621, 5, 3.6, 0.2], [634, 4, 6, 0.4], [648, 3.8, 7.6, 0.5], [662, 4, 8, 0.5], [675, 4.4, 5.6, 0.3], [683, 6.5, 2]] },
  { fel: "calcar", puncte: [[862, 7, 1.6], [870, 4.8, 5, 0.2], [883, 4.2, 8, 0.3], [899, 4.4, 8.6, 0.3], [911, 4.6, 6, 0.2], [927, 4.8, 5.4, 0.2], [942, 5, 4.6, 0.2], [952, 7, 1.6]] },
];

const sectiunea: Reteta = {
  id: "utmb-10", nume: "UTMB 10: Les Chapieux – Les Mottets", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 10",
  sensuri: [
    { nume: "Spre Les Mottets", verb: "Spre Les Mottets", bucata: "De la Les Chapieux la Les Mottets", capat: "Ai ajuns deasupra refugiului Les Mottets", rest: "Aici se termină secțiunea 10." },
    { nume: "Spre Les Chapieux", verb: "Spre Les Chapieux", bucata: "De la Les Mottets la Les Chapieux", capat: "Ai ajuns la Les Chapieux", rest: "Aici începe secțiunea 10." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 6104, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  inierbat: 0.4, lumina: { piatra: 1.38, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, punti: PUNTI,
  // muntele e pe stânga până la puntea peste Torrent des Glaciers, apoi pe dreapta
  sus: [[-60, 2165, 1], [2165, 6440, -1]],
  rauLat: 2.2, prundis: -152, zareStanca: [-640, 260, 720], iarbaNuPiatra: [[790, -1180, 190], [830, -990, 130], [620, -740, 90]], balti: [[2908, -62, 84, 42], [4127, 0, 4.6, 3.6], [6059, 0, 6.4, 4.6]], pamantTon: [0.86, 0.94, 1.06], foioase: 330, tufe: TUFE, tufeVerzi: true,
  lanturi: [], periculoase: [[2763, 2830]], hauri: [[2763, 2830, 0.7, 10, 1.5, 0.1, "brau"]], stanci: STANCI, ziduri: ZIDURI, marcaje: [], pereti: [],
  stalpi: [[1641, 1.6, [["Les Mottets", "", 0], ["Les Chapieux", "", 180]]]],
  arbori: [], codru: [],
  curti: [[-40, 36, 2.3, 10, "asfalt"], [-40, 30, -7, -2.3, "asfalt"], [294, 374, -6, -1.9, "pietris"], [1433, 1465, 1.9, 8, "pietris"], [176, 187, -9, -1.9, "pietris"]],
  felinare: [[60, 231, 45, 4.2]], imprejmuiri: [[-30, 30, -7.6, 0.9, "lemn"], [167, 180, -3, 1, "lemn"], [231, 311, -4, 1, "sarma"]],
  // satul, după film
  caseAltfel: [
    [15, { etaje: 2, pereti: "crem", acoperis: "maro" }], [14, { etaje: 1, pereti: "crem", acoperis: "ardezie" }], [17, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [23, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }],
    [13, { etaje: 2, pereti: "crem", acoperis: "ardezie" }], [8, { etaje: 2, pereti: "piatra", acoperis: "ardezie" }], [0, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [4, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [5, { etaje: 1, pereti: "crem", acoperis: "ardezie", fel: 0 }],
    [1, { etaje: 1, pereti: "piatra", acoperis: "ardezie", fel: 0 }], [9, { etaje: 1, pereti: "piatra", acoperis: "ardezie", fel: 0 }], [24, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [25, { etaje: 1, pereti: "piatra", acoperis: "ardezie", fel: 0 }], [21, { fel: 6, acoperis: "ardezie" }], [2, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [12, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }],
    [26, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [27, { etaje: 1, pereti: "crem", acoperis: "ardezie" }], [28, { fel: -1 }],
    ...[29, 30, 31, 32, 33, 35, 36, 37, 38].map((k): [number, { etaje: number; pereti: "piatra"; acoperis: "tabla" }] => [k, { etaje: 1, pereti: "piatra", acoperis: "tabla" }]),
  ],
  casePuse: [
    [5960, 5.6, 7.5, 5.4, 1, "piatra", 0], // casa de piatră de lângă drum
    // La Ville des Glaciers, peste apă
    [4768, -140, 26, 19, 1, "piatra", 0], [4788, -134, 49, 13, 1, "gri", 0], [4752, -158, 9, 7, 1, "piatra", 0], [4702, -150, 11, 9, 1, "piatra", 0], [4800, -169, 38, 25, 1, "piatra", 0], [4798, -121, 14, 10, 1, "alb", 0],
  ],
  fete: FETE, plante: PLANTE, fiare: [], scari: [], busteni: [], cioturi: [], radacini: [],
  iarba: [[-40, 169, 0.35, 0, 0], [169, 587, 0.5, 0.15, 0.05], [587, 1637, 0.6, 0.2, 0.2], [1637, 2154, 0.7, 0.6, 0.05], [2233, 2553, 0.85, 0.6, 0.05], [2743, 2893, 0.7, 0.1, 0.1], [2893, 4588, 0.9, 0.35, 0.25], [4588, 5998, 0.7, 0.25, 0.1], [6098, 6278, 1, 0.15, 0.7], [6278, 6418, 0.4, 0.1, 0]],
};
export default sectiunea;
