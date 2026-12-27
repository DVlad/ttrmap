// UTMB, secțiunea 07: Notre-Dame de la Gorge – La Balme. Metrii sunt de la Notre-Dame de la Gorge (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă], prinse de repere: poduri, case, pâraie, ieșiri din pădure; între ele, din kilometrii și viteza scrise pe imagine */
const ANCORE: Reteta["ancore"] = [[14280, -120], [14314, 0], [14322, 60], [14326, 76], [14400, 165], [14480, 262], [14568, 370], [14623, 470], [14700, 640], [14772, 765], [14844, 875], [14890, 965], [14945, 1070], [14990, 1165], [15030, 1262], [15073, 1344], [15081, 1363], [15133, 1445], [15172, 1492], [15230, 1578], [15304, 1682], [15346, 1745], [15370, 1788], [15480, 1930], [15664, 2250], [15774, 2552], [15870, 2804], [16000, 3184], [16130, 3464], [16204, 3580], [16290, 3720], [16496, 4038], [16514, 4080], [16568, 4140], [16592, 4188], [16612, 4223]];
const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 2.4, pietris: 0.25, bolovani: 0, stanca: 0, mal: 0.1 }, // aleea din parcul de lângă biserică
  { de: 30, lat: 3.6, pietris: 0.3, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 78, lat: 3.6, pietris: 0.3, bolovani: 0, stanca: 0.1, mal: 0.3 }, // drumul vechi, din lespezi și stâncă lustruită
  { de: 262, lat: 3.4, pietris: 0.12, bolovani: 0, stanca: 0.4, mal: 0.4 },
  { de: 356, lat: 3.3, pietris: 0.42, bolovani: 0, stanca: 0.05, mal: 0.4 },
  { de: 755, lat: 3.5, pietris: 0.12, bolovani: 0, stanca: 0.35, mal: 0.4 },
  { de: 785, lat: 3.4, pietris: 0.35, bolovani: 0, stanca: 0.05, mal: 0.4 },
  { de: 868, lat: 3.4, pietris: 0.08, bolovani: 0, stanca: 0.45, mal: 0.4 },
  { de: 935, lat: 3.3, pietris: 0.45, bolovani: 0.1, stanca: 0.08, mal: 0.4 },
  { de: 1300, lat: 4, pietris: 0.35, bolovani: 0, stanca: 0.1, mal: 0.3 },
  { de: 1369, lat: 3.4, pietris: 0.45, bolovani: 0, stanca: 0, mal: 0.35 },
  { de: 1700, lat: 5, pietris: 0.5, bolovani: 0.1, stanca: 0, mal: 0.1 }, // locul larg de la Nant Borrant
  { de: 1796, lat: 3.3, pietris: 0.45, bolovani: 0.1, stanca: 0, mal: 0.4 },
  { de: 2255, lat: 3.2, pietris: 0.38, bolovani: 0.08, stanca: 0, mal: 0.3 }, // prin fânețe
  { de: 3560, lat: 3.3, pietris: 0.5, bolovani: 0.12, stanca: 0, mal: 0.3 },
  { de: 4055, lat: 3.2, pietris: 0.5, bolovani: 0.1, stanca: 0, mal: 0.3 },
];
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Notre-Dame de la Gorge" }, { s: 262, nume: "Drumul roman" }, { s: 1353, nume: "Podul roman" }, { s: 1745, nume: "Nant Borrant" }, { s: 2255, nume: "Fânețele" }, { s: 4043, nume: "Podul de sus" }, { s: 4223, nume: "La Balme" }];

/** unde drumul trece prin pădure: [de la, până la, câți arbori la 10 m] */
const PADURI: Reteta["codru"] = [[84, 760, 3.5], [760, 1348, 3.5], [1372, 1428, 4], [1800, 1925, 3], [3755, 4025, 3.5]];
const q1 = (x: number) => Math.abs(Math.sin(x * 12.9898) * 43758.5453) % 1;
/** Tufișuri de foioase (arini, aluni, salcie): [de la, până la, din câți în câți metri, din lateralul, până în lateralul, cât de înalte] */
const TUFISURI: [number, number, number, number, number, number][] = [
  [84, 700, 7, -6.5, -3.2, 2], [112, 700, 6, 3.8, 10, 1.7], [760, 1330, 9, 4, 10, 1.4], [820, 1330, 8, -7, -3.4, 1.8], [1376, 1420, 5, 3, 6, 2.2],
  [1500, 1560, 5, -5, -2.9, 1.7], [1536, 1562, 4, 3, 6, 2.4], [1586, 1604, 4, 2.9, 6, 2], [1690, 1760, 5, -8, -4, 2.6], [1752, 1775, 5, 7, 11, 2.4],
  [1805, 1925, 4, 3.4, 10, 2.1], [1925, 2240, 4, -7, -3.2, 2.2], [1925, 2240, 4.5, 3.4, 9, 2.2], [2546, 2562, 3, -6, -3, 1.6], [2546, 2562, 3, 3, 7, 1.7], [2768, 2784, 4, 3.4, 7, 1.2],
  [3700, 4038, 7, -7, -3.2, 2.1], [3760, 4038, 8, 3.2, 7, 1.9], [4056, 4070, 4, 3.4, 7, 2.4], [4058, 4070, 5, -7, -4, 2.4], [4092, 4116, 5, -6, -3.4, 1.8],
];
const TUFE: Reteta["tufe"] = TUFISURI.flatMap(([a, b, pas, l0, l1, h]) => Array.from({ length: Math.floor((b - a) / pas) }, (_, i): [number, number, number, number] => { const s = a + (i + 0.8 * q1(a + i)) * pas, r = h * (0.45 + 0.25 * q1(s + 3)); return [s, l0 < 0 ? Math.min(-2.2 - r, l0 + (l1 - l0) * q1(s)) : Math.max(2.2 + r, l0 + (l1 - l0) * q1(s)), r, h * (0.7 + 0.5 * q1(s + 1))]; }));

/** Molizii și fagii de pe buza cheilor, care ascund hăul (râul e la 50–60 m sub drum între metrii 262 și 450) */
const PE_BUZA: Reteta["arbori"] = [[92, 262, 6], [262, 470, 3.4], [470, 860, 7], [1050, 1160, 4]].flatMap(([a, b, pas]) => Array.from({ length: Math.floor((b! - a!) / pas!) }, (_, i): Reteta["arbori"][number] => { const s = a! + (i + 0.6 * q1(a! + i)) * pas!; const abrupt = s > 262 && s < 470; return [s, -4.4 - (abrupt ? 4.5 : 11) * q1(s + 5), (abrupt ? 20 : 12) + 9 * q1(s + 9)]; }));

const sectiunea: Reteta = {
  id: "utmb-07", nume: "UTMB 7: Notre-Dame de la Gorge – La Balme", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 7",
  sensuri: [
    { nume: "Spre La Balme", verb: "Spre La Balme", bucata: "De la Notre-Dame de la Gorge la La Balme", capat: "Ai ajuns la La Balme", rest: "Aici se termină secțiunea 7." },
    { nume: "Spre Notre-Dame de la Gorge", verb: "Spre Notre-Dame de la Gorge", bucata: "De la La Balme la Notre-Dame de la Gorge", capat: "Ai ajuns la Notre-Dame de la Gorge", rest: "Aici începe secțiunea 7." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 4223, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  inierbat: 1.3, foioase: -190, pamantTon: [0.81, 0.97, 1.17], lumina: { piatra: 1.15, straturi: 0.6, pietris: 0.85, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e, padure: 1.35 },
  ancore: ANCORE, bucati: BUCATI, locuri: LOCURI, codru: PADURI, tufe: TUFE, tufeVerzi: true,
  // muntele e pe stânga până la podul roman, apoi pe dreapta
  zarePadure: [700, 800, 600],
  drumuri: [[1344.5, 1363.5, 3.9, "beton"]], // podul roman are pietriș bătut, cenușiu, nu lespezi goale
  sus: [[-60, 1364, 1], [1364, 4280, -1]],
  punti: [[59, 75, 3.4, 0, "lemn"], [1345.5, 1363, 4, 0, "piatra"], [4037, 4049, 3.4, 0, "metal"]],
  curti: [[1702, 1790, -4.5, 5.5, "pietris"]],
  imprejmuiri: [
    [0, 13, -2.8, 2.1, "viu"], [312, 329, -2.5, 1.15, "lemn"], [1080, 1104, -2.5, 1.1, "lemn"], [1367, 1376, -3.2, 1.1, "lemn"], [1577, 1587, -2.7, 1.3, "zid"],
    [1430, 1488, -3.6, 1, "sarma"], [1560, 1570, -3, 1.1, "zid"], [1604, 1628, -2.8, 1, "lemn"], [1628, 1690, -2.8, 1, "sarma"], [1628, 1690, 3, 1, "sarma"], [1722, 1745, 7, 1, "zid"],
    [2290, 2540, -3.2, 1, "sarma"], [2300, 2540, 3.4, 1, "sarma"], [2570, 3700, -3.4, 1, "sarma"], [2570, 3700, 3.4, 1, "sarma"], [3710, 3760, 3.6, 1, "sarma"], [4196, 4212, -5, 1.1, "lemn"],
  ],
  caseAltfel: [
    [3, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [16, { etaje: 1, pereti: "lemn", acoperis: "maro" }],
    [23, { etaje: 1, fel: 5, acoperis: "maro" }], [11, { etaje: 2, fel: 5, acoperis: "ardezie" }], [19, { etaje: 3, pereti: "alb", acoperis: "maro" }], [20, { etaje: 3, pereti: "alb", acoperis: "maro" }],
    [2, { etaje: 1, pereti: "lemn", acoperis: "rosu" }], [5, { etaje: 2, pereti: "piatra", acoperis: "ardezie" }], [13, { etaje: 2, pereti: "alb", acoperis: "ardezie" }], [10, { fel: 5, etaje: 1, acoperis: "rosu" }], [18, { fel: 5, etaje: 1, acoperis: "rosu" }],
    [15, { fel: 5, etaje: 1, acoperis: "tabla" }], [17, { etaje: 1, pereti: "gri", acoperis: "ardezie" }], [6, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [4, { etaje: 1, pereti: "lemn", acoperis: "tabla" }],
  ],
  casePuse: [[1752, 9, 5, 4, 1, "lemn"]],
  // stânca lustruită din marginea drumului roman și colții din fânețe
  aflorimente: [
    [100, 7, 12, 4.5, 3.2], [140, 4.2, 9, 3, 1.4], [240, 4.4, 9, 3, 1.6], [268, 4.2, 12, 3.6, 2.8], [288, 4.2, 9, 3.2, 2.2], [289, -3.4, 13, 3, 0.7], [330, -3.4, 16, 3, 0.9], [357, 4, 9, 2.6, 0.9], [487, 4.4, 9, 3, 1.8], [704, 3.8, 5, 2.4, 0.8], [724, 4.4, 4, 2.2, 0.8],
    [766, -3.4, 12, 3, 0.8], [900, -3.6, 18, 3, 0.9], [916, 4.2, 10, 3, 1.4], [1186, 4.2, 8, 3, 2], [1258, 4, 8, 2.6, 1.2], [1330, 4.6, 8, 3, 0.7], [1337, 4, 8, 2.8, 1], [1258, -3.6, 9, 2.6, 1], [2052, 3.9, 4, 2.6, 2.6], [2076, 4.6, 5, 2.6, 1.8],
  ],
  lanturi: [], periculoase: [], hauri: [], marcaje: [], pereti: [], fiare: [], scari: [],
  stanci: [
    [100, -3.4, 1.4, 1, 1.8, 0.3], [167, -3.2, 1.5, 1.2, 2, 0.3, "muschi"], [470, -4, 3, 2.8, 5, 0.7], [476, -3.6, 2, 1.3, 3, 0.4], [905, -3.2, 1.2, 0.8, 1.4, 0.2], [1105, 5, 1, 1.9, 1.1, 0.3],
    [1338, -3.4, 1.8, 1.2, 1.8, 0.3], [1341, -3.1, 1.4, 1.2, 1.5, 0.3], [1330, -4.6, 1.6, 1, 2, 0.3], [1772, -4.4, 1.2, 0.9, 1.4, 0.2], [1784, -4.6, 1, 0.7, 1, 0.2], [1792, -4, 0.9, 0.6, 0.9, 0.2], [1792, 4.6, 1, 0.8, 1, 0.2], [1880, -4.2, 2.2, 1.4, 2.6, 0.4], [1896, -4.4, 2.6, 1.8, 3, 0.5],
    [2872, 12, 5, 2.4, 9, 0.8], [2900, 20, 6, 3, 8, 0.8], [3528, 5, 1.6, 0.6, 2, 0.3], [3590, 4.4, 1.4, 0.8, 1.6, 0.3], [3615, 5, 2.6, 0.9, 3.4, 0.4], [3650, -5, 1.6, 1, 1.8, 0.3], [4152, -8, 1.4, 0.8, 1.6, 0.2],
  ],
  turnuri: [[4086, 8.5, 12, 9, 4.5, 0.3, "colt"]],
  stalpi: [[80, 3.4, [["La Balme", "", 0], ["Les Contamines", "", 180]]], [1334, 4, [["La Balme", "", 0], ["Notre-Dame", "", 180]]], [1482, -3.4, [["La Balme", "", 0]]], [1716, -5.4, [["Nant Borrant", "", 0]]], [2254, -4, [["La Balme", "", 0], ["Nant Borrant", "", 180]]]],
  harti: [[92, 3.6, 80], [1757, -5.6, 1740], [3358, -5, 3345]],
  arbori: [...PE_BUZA, [1452, 4.4, 17], [1468, 4.2, 16], [1476, 6, 14], [1502, 3.8, 17], [1508, 4.2, 18], [1514, 4, 16], [1524, 6, 15], [1604, -5, 14], [1640, 4, 6], [1664, 5, 15], [1700, 5.2, 14], [1704, 5.6, 13], [2146, -5.4, 18], [2152, -5.8, 17], [2158, -5.4, 18], [2196, -5, 9], [2214, -4.6, 12], [2262, -7, 17], [2272, -6, 16], [2282, -8, 15], [2294, -7, 13]],
  fete: [...PADURI.map(([a, b]): Reteta["fete"][number] => [a, b, -20, 20, "iarba", 0.8]), [1925, 2250, -20, 20, "iarba", 0.9],
    [78, 262, -1.6, 1.6, "neted", 0.55], [262, 302, -3, 2.4, "neted", 0.95], [302, 350, -2.6, 2, "neted", 0.95], [350, 755, -1.3, 1.3, "neted", 0.5], [755, 785, -4.5, 1.6, "neted", 0.95], [785, 868, -1.3, 1.3, "neted", 0.4], [868, 930, -4.5, 2, "neted", 0.95], [935, 1345, -1.3, 1.3, "neted", 0.45],
    [1770, 1794, -12, 12, "grohotis", 0.9], [1962, 1978, 2, 7, "grohotis", 0.6], [4036, 4056, -14, 14, "grohotis", 0.8], [4078, 4096, 3.4, 13, "neted", 0.9]],
  plante: [...PADURI.flatMap(([a, b]): Reteta["plante"] => [[a, b, "brusture", 1.6, 1.9, 5], [a, b, "brusture", 1.6, -5, -1.9], [a, b, "feriga", 1.2, 2.2, 9], [a, b, "feriga", 0.8, -9, -2.2]]), [1500, 1600, "brusture", 1.5, -5, -1.9], [1925, 2250, "brusture", 1.6, 1.9, 7], [1925, 2250, "feriga", 1.6, 2, 8], [1925, 2250, "brusture", 1, -5, -1.9]],
  busteni: [[694, -3.4, 4, 9, 0.18], [1074, -4.4, 10, 8, 0.13], [1566, 3.6, 10, 4, 0.22]], cioturi: [[1436, 5, 0.4, 0.8]], radacini: [],
  iarba: [[-40, 80, 0.35, 0, 0], [1430, 1700, 0.9, 0.15, 0.15], [1700, 1800, 0.4, 0, 0], [2250, 3720, 0.9, 0.25, 0.35], [4055, 4260, 0.8, 0.15, 0.2]],
};
export default sectiunea;
