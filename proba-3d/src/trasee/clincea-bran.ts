// Ce s-a văzut în video, pe metri din Șaua Țigănești (s = 0, în dreptul refugiului), pe Culmea Clincea, până la baza pârtiei Bran-Zănoaga.
// Linia e banda roșie de pe hartă, iar pe pârtie drumul de lângă teleschi, din satelit. Secunda din video ↔ metrul din potecă e potrivită pe refugiu, stâncile albe,
// intrarea în pădure, poieni, cele două răscruci cu săgeți, marginea pârtiei și stația de sus a teleschiului; între ele e pusă din ochi, la câteva zeci de metri.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale; pe ce parte e muntele scrie în `sus`, după video.
import type { Reteta } from "../reteta";

/** [secunda din video, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [
  [16, 0], [44, 34], [104, 170], [132, 260], [164, 350], [200, 410], [236, 460], [276, 500], [302, 525], [352, 590], [376, 640], [400, 690], [440, 750], [530, 850], [604, 930], [648, 975], [700, 1050], [790, 1200], [832, 1265], [846, 1300], [868, 1335], [932, 1440], [980, 1530], [1036, 1690], [1052, 1786],
  [1130, 1870], [1224, 1952], [1262, 1995], [1320, 2060], [1366, 2100], [1406, 2135], [1430, 2165], [1500, 2230], [1544, 2262], [1640, 2360], [1720, 2440], [1900, 2625], [2100, 2830], [2300, 3035], [2500, 3240], [2546, 3292],
  [2710, 3740], [2800, 3985], [2930, 4326], [3042, 4560], [3168, 4790], [3240, 4910], [3400, 5230], [3560, 5560], [3745, 5950], [3868, 6200], [3896, 6240], [3925, 6285], [3980, 6330], [4140, 6600], [4218, 6800], [4228, 6830],
];
/** metrul la care e omul din video la minutul și secunda asta */
const la = (min: number, sec: number): number => { const t = min * 60 + sec; let i = 1; while (i < ANCORE.length - 1 && t > ANCORE[i]![0]) i++; const [a, b] = [ANCORE[i - 1]!, ANCORE[i]!]; return Math.round(a[1] + ((t - a[0]) / (b[0] - a[0])) * (b[1] - a[1])); };
/** un număr între 0 și 1, mereu același pentru aceleași trei */
const sorti = (i: number, k: number, q: number) => (Math.abs(Math.sin((i + 1) * 12.9898 + k * 78.233 + q * 37.719)) * 43758.5453) % 1;
const rot = (v: number, n = 1) => +v.toFixed(n);
/** Ce e risipit pe lângă potecă, după cum arată în video; locul fiecăruia e pus din ochi: [de la, până la, câte], de la câți metri de potecă până la câți, pe amândouă părțile sau doar pe una (1 = spre munte, −1 = spre vale). */
const risipa = <T>(unde: [number, number, number, (1 | -1)?][], l0: number, l1: number, f: (s: number, lat: number, r: (q: number) => number) => T): T[] => unde.flatMap(([a, b, n, parte], k) => Array.from({ length: n }, (_, i) => { const r = (q: number) => sorti(i, k + l1 + a * 0.01, q); return f(Math.round(a + ((b - a) * (i + r(0))) / n), rot((parte ?? (r(1) < 0.5 ? 1 : -1)) * (l0 + (l1 - l0) * r(2) ** 1.6)), r); }));

/** pe ce parte e muntele, după video: +1 = la stânga mersului */
const SUS: Reteta["sus"] = [[-36, 2090, -1], [2090.01, 2160, 1], [2160.01, 2328, -1], [2328.01, 2372, 1], [2372.01, 2416, -1], [2416.01, 2640, 1], [2640.01, 2800, -1], [3090, 4346, 1], [4346.01, 6900, -1]];
/** felul potecii pe bucăți */
const BUCATI: Reteta["bucati"] = [
  // șaua largă, cu iarbă scurtă, apoi firul de pământ (0:16–2:20)
  { de: -36, lat: 1.2, pietris: 0.05, bolovani: 0.05, stanca: 0, mal: 0, verde: 0.8 },
  { de: 40, lat: 0.9, pietris: 0.1, bolovani: 0.12, stanca: 0, mal: 0.25, verde: 0.35 },
  { de: 165, lat: 0.9, pietris: 0.12, bolovani: 0.2, stanca: 0, mal: 0.6 },
  { de: 285, lat: 0.95, pietris: 0.5, bolovani: 0.7, stanca: 0.05, mal: 0.6 },
  // traversarea pantei abrupte (2:44–4:20)
  { de: 340, lat: 0.85, pietris: 0.45, bolovani: 0.5, stanca: 0.05, mal: 0.6 },
  { de: 420, lat: 0.85, pietris: 0.35, bolovani: 0.4, stanca: 0, mal: 0.5, verde: 0.1 },
  { de: 484, lat: 1.2, pietris: 0.8, bolovani: 1, stanca: 0.1, mal: 0.4 },
  { de: 532, lat: 0.8, pietris: 0.15, bolovani: 0.2, stanca: 0, mal: 0.4, verde: 0.2 },
  // pe sub stânca de conglomerat (5:50–6:28)
  { de: 582, lat: 1.1, pietris: 0.8, bolovani: 1, stanca: 0.45, mal: 0.3 },
  { de: 676, lat: 0.9, pietris: 0.35, bolovani: 0.35, stanca: 0, mal: 0.5 },
  { de: 742, lat: 1, pietris: 0.75, bolovani: 0.6, stanca: 0.05, mal: 0.4 },
  { de: 790, lat: 0.85, pietris: 0.15, bolovani: 0.2, stanca: 0, mal: 0.45 },
  { de: 838, lat: 1, pietris: 0.8, bolovani: 1, stanca: 0.1, mal: 0.4 },
  { de: 880, lat: 0.85, pietris: 0.2, bolovani: 0.3, stanca: 0, mal: 0.4, verde: 0.1 },
  { de: 968, lat: 1, pietris: 0.7, bolovani: 1, stanca: 0.1, mal: 0.4 },
  // panta de iarbă de dinaintea muchiei (11:00–13:50)
  { de: 990, lat: 0.85, pietris: 0.12, bolovani: 0.12, stanca: 0, mal: 0.4 },
  { de: 1284, lat: 1.5, pietris: 0.95, bolovani: 0.8, stanca: 0.05, mal: 0.2 },
  // muchia (14:30–17:30)
  { de: 1336, lat: 0.8, pietris: 0.15, bolovani: 0.12, stanca: 0, mal: 0.3, verde: 0.15 },
  { de: 1436, lat: 1, pietris: 0.55, bolovani: 0.5, stanca: 0.05, mal: 0.4 },
  { de: 1520, lat: 0.9, pietris: 0.15, bolovani: 0.12, stanca: 0, mal: 0.2, verde: 0.35 },
  // molizii deși de sub muchie (17:30–20:00)
  { de: 1770, lat: 1, pietris: 0.35, bolovani: 0.3, stanca: 0, mal: 0.15 },
  { de: 1850, lat: 0.95, pietris: 0.1, bolovani: 0.12, stanca: 0, mal: 0.5 },
  { de: 1935, lat: 1, pietris: 0.7, bolovani: 0.7, stanca: 0.15, mal: 0.4 },
  { de: 2040, lat: 1.1, pietris: 0.75, bolovani: 0.6, stanca: 0.05, mal: 0.5 },
  // poiana de sub turn (23:30–25:30)
  { de: 2146, lat: 0.9, pietris: 0.5, bolovani: 0.4, stanca: 0, mal: 0.1 },
  { de: 2172, lat: 0.7, pietris: 0.08, bolovani: 0.05, stanca: 0, mal: 0.2, verde: 0.3 },
  { de: 2246, lat: 1.1, pietris: 0.05, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 2344, lat: 1.5, pietris: 0.1, bolovani: 0.3, stanca: 0.05, mal: 0.4 },
  { de: 2374, lat: 1, pietris: 0.2, bolovani: 0.15, stanca: 0, mal: 0.4 },
  // desișul verde (28:15–31:50)
  { de: 2416, lat: 0.8, pietris: 0.12, bolovani: 0.2, stanca: 0, mal: 0.2 },
  { de: 2650, lat: 1.5, pietris: 0.05, bolovani: 0.06, stanca: 0, mal: 0.3 },
  // muchia lată din molidiș (33:50–42:00)
  { de: 2780, lat: 2.2, pietris: 0.05, bolovani: 0.05, stanca: 0, mal: 0.1 },
  { de: 2880, lat: 1.9, pietris: 0.2, bolovani: 0.12, stanca: 0, mal: 0.2 },
  { de: 3090, lat: 1.3, pietris: 0.05, bolovani: 0.05, stanca: 0, mal: 0.4 },
  { de: 3266, lat: 1, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0, verde: 0.8 },
  { de: 3310, lat: 1, pietris: 0.08, bolovani: 0.05, stanca: 0, mal: 0.4, verde: 0.35 },
  { de: 3450, lat: 1.1, pietris: 0.25, bolovani: 0.1, stanca: 0, mal: 0.4 },
  { de: 3750, lat: 1.6, pietris: 0.05, bolovani: 0.05, stanca: 0, mal: 0.3 },
  { de: 4080, lat: 1.2, pietris: 0.12, bolovani: 0.1, stanca: 0, mal: 0.5 },
  { de: 4346, lat: 1.6, pietris: 0.08, bolovani: 0.08, stanca: 0, mal: 0.5 },
  // printre molizi tineri (50:40–54:10)
  { de: 4570, lat: 0.9, pietris: 0.1, bolovani: 0.15, stanca: 0, mal: 0.1, verde: 0.3 },
  { de: 4870, lat: 1.4, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0, verde: 0.85 },
  // drumul de pe versant (54:20–59:00)
  { de: 4966, lat: 2.3, pietris: 0.3, bolovani: 0.15, stanca: 0, mal: 0.2 },
  { de: 5290, lat: 1.4, pietris: 0.15, bolovani: 0.08, stanca: 0, mal: 0.6, verde: 0.35 },
  // drumul forestier spălat de ape (59:30–64:10)
  { de: 5570, lat: 2.8, pietris: 0.45, bolovani: 0.4, stanca: 0, mal: 0.45, verde: 0.1 },
  { de: 5880, lat: 3, pietris: 0.8, bolovani: 0.8, stanca: 0, mal: 0.7 },
  { de: 6165, lat: 1.8, pietris: 0.1, bolovani: 0.05, stanca: 0, mal: 0, verde: 0.8 },
  // pârtia: drum cu două făgașe, pe lângă teleschi (65:00–70:28)
  { de: 6262, lat: 1.8, pietris: 0.3, bolovani: 0.12, stanca: 0, mal: 0.1, verde: 0.45 },
  { de: 6350, lat: 2.8, pietris: 0.45, bolovani: 0.1, stanca: 0, mal: 0, verde: 0.3 },
  { de: 6620, lat: 2.6, pietris: 0.25, bolovani: 0.08, stanca: 0, mal: 0, verde: 0.6 },
];
/** stâncile pe lângă care se trece: [s, lateral, lat, înalt, lung, cât intră în pământ, felul] */
const STANCI: Reteta["stanci"] = [
  // grohotișul și treptele de pe traversare (2:44–5:20)
  ...risipa([[286, 330, 9], [342, 400, 26, 1], [484, 530, 26, 1], [486, 526, 9, -1]], 1.3, 8, (s, l, r): Reteta["stanci"][number] => [s, l, rot(0.5 + 1.3 * r(3) ** 2), rot(0.3 + 0.7 * r(4) ** 2), rot(0.7 + 1.5 * r(5) ** 2), 0.42]),
  // stânca de conglomerat pe care se calcă (5:50–6:20)
  [598, 2.4, 1.8, 0.9, 3.4, 0.42, "conglomerat"], [608, 3, 2.4, 1.5, 4.6, 0.4, "conglomerat"], [617, 3.2, 2.6, 1.7, 4.4, 0.4, "conglomerat"], [628, 2.6, 2, 1, 4, 0.42, "conglomerat"], [640, 2.8, 2.2, 1.2, 4.4, 0.42, "conglomerat"], [651, 2.4, 1.6, 0.8, 3, 0.42, "conglomerat"],
  // jgheaburile cu grohotiș (7:16–7:24, 8:32–9:00, 10:44–10:52)
  ...risipa([[738, 768, 24, 1], [836, 878, 46, 1], [840, 874, 9, -1], [962, 988, 36, 1], [966, 984, 8, -1]], 1.2, 16, (s, l, r): Reteta["stanci"][number] => [s, l, rot(0.45 + 1.4 * r(3) ** 2), rot(0.3 + 0.9 * r(4) ** 2), rot(0.6 + 1.6 * r(5) ** 2), 0.4]),
  // sub stânca mare de pe muchie și pe muchie (14:06–15:45)
  [1289, 3.4, 1.4, 0.9, 1.8, 0.4], [1297, 2.6, 0.9, 0.5, 1.2, 0.42], [1318, 3.2, 1.2, 0.7, 1.7, 0.42], [1443, 2, 1, 0.5, 1.4, 0.42], [1452, -2.2, 1.8, 1.2, 2.6, 0.4], [1457, -3.2, 2.4, 1.6, 3.2, 0.4], [1463, -2.4, 1.6, 0.9, 2.2, 0.42],
  // la marginea pădurii (20:00–23:00)
  [1946, 2.6, 1.6, 1, 2.2, 0.42, "muschi"], [1953, 3.2, 2.4, 1.8, 3, 0.4, "muschi"], [1974, 1.9, 1.2, 0.6, 1.8, 0.42], [1980, 2.2, 1.6, 0.9, 2.2, 0.42], [1986, 1.8, 1.1, 0.6, 1.7, 0.42], [2008, 2.4, 1, 0.5, 1.4, 0.42], [2092, 3.6, 2.2, 2, 2.6, 0.38], [2098, 4.6, 3, 3.2, 3.4, 0.36], [2104, 3.6, 2, 1.6, 2.6, 0.4], [2100, -3, 2, 0.8, 2.6, 0.45], [2142, 2.6, 1.4, 0.7, 1.8, 0.42], [2150, 3.2, 1.2, 0.5, 1.6, 0.42],
  // trecătoarea dintre stânci (27:14–27:30) și bolovanii cu mușchi de pe drum (43:56, 55:50)
  [2346, -2.4, 1.6, 0.9, 2.4, 0.42, "muschi"], [2352, -2.2, 1.8, 1.1, 2.6, 0.42, "muschi"], [2358, -2.5, 2, 1.2, 2.8, 0.42, "muschi"], [2366, -2.6, 1.6, 0.9, 2.2, 0.42, "muschi"], [2393, 2.2, 1.8, 1, 2.2, 0.42, "muschi"],
  [3557, -2.6, 1.8, 1.2, 2.2, 0.42, "muschi"], [3745, -2.8, 1.7, 1.1, 2, 0.42, "muschi"], [4588, -2.2, 1.1, 0.7, 1.5, 0.42, "muschi"], [5135, -3.6, 2.2, 1.5, 2.6, 0.42, "muschi"],
];
/** pereții de lângă potecă: [s, laterala piciorului, cota buzei față de potecă, cât iese buza] */
const ZIDURI: Reteta["ziduri"] = [
  // lespedea de conglomerat de lângă potecă (5:50–6:20)
  { fel: "conglomerat", puncte: [[588, 6, 0.8], [594, 4, 1.8], [602, 3.2, 3], [611, 2.9, 4.2], [620, 3.1, 4.8], [630, 2.8, 3.8], [640, 3.1, 3.2], [650, 3, 2.4], [659, 4, 1.4], [667, 6, 0.7]] },
  // peretele de sub care se iese pe muchie (14:06–14:30)
  { fel: "conglomerat", puncte: [[1282, 9, 2], [1288, 6, 7], [1294, 4.4, 11.5, 0.5], [1302, 3.8, 14, 1], [1309, 4.1, 12.5, 0.8], [1315, 3.7, 13.5, 1], [1322, 4.6, 9.5, 0.5], [1328, 6.6, 5], [1334, 9.5, 2]] },
  // stânca de la ieșirea din molizi (20:36–21:00)
  { fel: "calcar", puncte: [[1962, 5, 1.4], [1968, 3.4, 3.6], [1976, 2.7, 5.6], [1984, 2.8, 6.2], [1991, 3.5, 4.8], [1998, 5.4, 2]] },
  // sub turnul de deasupra poienii (23:20–23:30)
  { fel: "calcar", puncte: [[2122, 6, 1.6], [2128, 4, 4.4], [2135, 3.6, 5.6, 0.3], [2142, 4.6, 3.6], [2148, 7, 1.2]] },
  // trecătoarea (27:18–27:26)
  { fel: "conglomerat", puncte: [[2346, 4, 1.2], [2351, 2.3, 3.6], [2357, 1.9, 4.6, 0.4], [2363, 2.2, 3.6, 0.2], [2369, 4, 1.4]] },
];
/** stâncile mari de pe versant și de pe creasta de deasupra, în metrii scenei, după satelit și video */
const CRESTE: Reteta["creste"] = [
  // coasta albă care coboară din vârf până aproape de potecă (2:44–4:10)
  { linie: [[1892, 958, 313, 2], [1862, 958, 299, 1.5], [1838, 962, 285, 1], [1812, 960, 283, 1.5], [1788, 958, 271, 1.5], [1766, 955, 256, 1.5], [1748, 953, 238, 1.2]], fete: [[180, 2.2, 1], [215, 1.8, 1], [270, 1.5], [0, 1.6, 1], [320, 1.7], [90, 0.7]], margine: 26, pas: 0.8, colti: 2.2, praguri: 0.3, inaltPrag: 9, aplecat: 0.3, iarba: 0.2, jnepeni: 0.05, scara: 1.6 },
  // stânca de sub potecă (4:32–5:10)
  { linie: [[1640, 962, 142, 1], [1622, 960, 139, 1.2], [1608, 957, 134, 1]], fete: [[180, 2.6, 1], [270, 2.6, 1], [225, 2.6, 1], [0, 2, 0], [90, 1.2]], margine: 22, pas: 0.6, colti: 1.2, praguri: 0.6, inaltPrag: 5, aplecat: 0.2, iarba: 0.35, jnepeni: 0.15 },
  // fețele mari de deasupra (5:40–8:50)
  { linie: [[1912, 806, 278, 2], [1886, 820, 268, 1.5], [1862, 838, 254, 1.2], [1838, 850, 238, 1], [1812, 862, 219, 1], [1790, 872, 200, 1]], fete: [[180, 1.7, 1], [225, 1.6, 1], [270, 1.3, 1], [0, 1.6, 1], [315, 1.6, 1], [90, 0.7]], margine: 34, pas: 0.9, colti: 1.8, praguri: 0.4, inaltPrag: 9, aplecat: 0.3, iarba: 0.3, jnepeni: 0.1, scara: 1.6 },
  // colții de pe linia crestei (11:44–12:50)
  { linie: [[1984, 540, 288, 1.5], [1958, 545, 276, 1], [1934, 556, 262, 1], [1908, 560, 243, 1], [1882, 570, 224, 1], [1856, 582, 204, 1], [1828, 600, 182, 1]], fete: [[180, 1.9, 1], [225, 1.7, 1], [270, 1.5], [0, 1.6, 1], [315, 1.6], [90, 0.8]], margine: 40, pas: 1.1, colti: 2.2, praguri: 0.45, inaltPrag: 11, aplecat: 0.4, iarba: 0.3, jnepeni: 0.12, scara: 1.8 },
];
/** stânci înalte: turnul de deasupra poienii, colții din poiană */
const TURNURI: Reteta["turnuri"] = [
  [2130, 13, 12, 10, 19, 0.42, "colt"], [2137, 16, 8, 8, 13, 0.3, "colt"], [2099, 9, 7, 6, 8, 0.3, "colt"], [2228, 15, 5, 4, 4, 0.3, "colt"], [2241, 21, 6, 5, 5, 0.3, "colt"],
];
/** ce se marchează ca periculos: pantă abruptă chiar lângă o potecă îngustă, după video, nu o clasificare oficială. [de la, până la] */
const PERICULOASE: Reteta["periculoase"] = [[340, 530], [582, 676]];
/** tufele de jneapăn și ienupăr, molizii răzleți: [s, lateral, înălțime] */
const tufa = (s: number, l: number): Reteta["arbori"][number] => [s, l, 1.35];
const molid = (h0: number, h1: number) => (s: number, l: number, r: (q: number) => number): Reteta["arbori"][number] => [s, l < 0 ? rot(l - 0.12 * h0) : rot(l + 0.12 * h0), rot(h0 + (h1 - h0) * r(4))];
const ARBORI: Reteta["arbori"] = [
  // pe traversare, rar, apoi des de la stânca de conglomerat încolo (3:40, 5:24, 6:20–7:00)
  ...risipa([[404, 430, 9, 1], [470, 484, 4, 1], [532, 560, 10, -1], [596, 660, 40, -1], [664, 720, 18, 1], [668, 760, 14, -1], [764, 838, 40, 1], [770, 836, 16, -1], [878, 930, 30, 1], [872, 940, 24, -1], [936, 966, 14, 1], [990, 1044, 34, 1], [994, 1040, 16, -1], [1066, 1120, 14, 1], [1150, 1210, 22, 1], [1160, 1200, 9, -1], [1225, 1262, 12, 1]], 2.5, 12, tufa),
  ...risipa([[1286, 1300, 5, -1], [1360, 1400, 7], [1412, 1475, 30, -1], [1400, 1520, 26, 1], [1480, 1540, 22, -1], [1560, 1640, 26, 1], [1700, 1770, 20]], 3.2, 11, tufa),
  // molizi pitici, singuratici (10:08, 13:08, 16:30)
  [922, -4.5, 5], [926, -6, 6.5], [931, -8, 4.6], [1170, -9, 5], [1182, 24, 4.4], [1196, -14, 6], [1226, 28, 5], [1292, -8, 4.6], [1590, 16, 5], [1604, 20, 4.2],
  ...risipa([[1690, 1768, 16, -1]], 9, 26, molid(5, 9)),
  // molizii tineri de la intrarea în pădure și din luminișuri (17:30–23:00)
  ...risipa([[1768, 1850, 64], [1850, 1936, 40], [1940, 1964, 9, -1], [1964, 2030, 26, -1], [2000, 2040, 12, 1], [2040, 2096, 44], [2106, 2126, 16], [2180, 2246, 24]], 1.4, 10, molid(5, 10)),
  // molizii tineri și tufele de foioase (50:40–54:10)
  ...risipa([[4566, 4760, 150], [4760, 4900, 70], [4900, 4970, 40]], 1.5, 9, molid(4, 9)),
  // gardul verde de pe drumul forestier (62:10–64:20)
  ...risipa([[5590, 5700, 40], [5880, 6010, 80], [6010, 6120, 60], [6120, 6200, 30], [6200, 6262, 24]], 2.4, 11, molid(5, 11)),
  // marginea pârtiei (65:10–70:10)
  [6280, -14, 17], [6296, 17, 16], [6299, 21, 13], [6372, 34, 14],
  ...risipa([[6560, 6680, 22, 1]], 24, 40, molid(12, 18)), ...risipa([[6680, 6840, 30, 1]], 26, 44, molid(13, 19)),
];
const CODRU: Reteta["codru"] = [[1790, 1860, 5], [1860, 1945, 6], [2050, 2090, 4], [2262, 2300, 4], [2300, 2416, 5], [2416, 2640, 2], [2640, 2790, 4], [2790, 3264, 5], [3312, 3740, 4], [3740, 4080, 6], [4080, 4570, 5], [4960, 5290, 4], [5290, 5560, 3], [5640, 5860, 4], [6030, 6110, 5]];
/** cum arată jos: pajiștea, verdeața de sub copaci, pământul gol */
const FETE: Reteta["fete"] = [
  // sub molizi e pământ gol, cu ace și crengi (18:50, 36:40)
  [1795, 1940, -16, 16, "pamant", 0.7], [2355, 2412, -14, 14, "pamant", 0.5], [2645, 3252, -18, 18, "pamant", 0.7], [3500, 4300, -18, 18, "pamant", 0.65], [4300, 4556, -16, 16, "pamant", 0.65], [4975, 5285, -14, 14, "pamant", 0.45],
  [340, 400, 0.5, 9, "grohotis", 0.45], [484, 530, -5, 12, "grohotis", 0.7], [738, 768, 0, 22, "grohotis", 0.6], [836, 878, -5, 26, "grohotis", 0.75], [962, 988, -6, 24, "grohotis", 0.75], [1282, 1336, -5, 4, "grohotis", 0.7],
  [588, 666, 0.8, 6, "grohotis", 1], [1960, 2002, 0.5, 4, "neted", 0.6],
  [1935, 1962, 0.6, 9, "iarba", 0.9], [1996, 2050, -8, 10, "iarba", 0.8], [2140, 2262, -26, 26, "iarba", 1], [2262, 2345, 0.8, 12, "iarba", 0.75], [2376, 2640, -9, 9, "iarba", 0.9], [2655, 2690, 1, 6, "iarba", 0.7], [2740, 2790, 1, 7, "iarba", 0.6], [2900, 2945, -7, 8, "iarba", 0.6], [3255, 3450, -10, 10, "iarba", 0.95], [3450, 3740, -8, 8, "iarba", 0.5], [4560, 4970, -12, 12, "iarba", 1], [4970, 5180, 1.6, 8, "iarba", 0.5], [5290, 5600, -9, 9, "iarba", 0.75], [5600, 5880, -8, -1.8, "iarba", 0.8], [5880, 6030, -9, -1.9, "iarba", 0.9], [6120, 6900, -45, 45, "iarba", 1],
  // malurile roase ale drumului (56:40, 58:10, 59:50, 61:00–62:10)
  [5180, 5230, 1.4, 5, "pamant", 0.7], [5360, 5410, 1.2, 5, "pamant", 0.7], [5590, 5660, 1.6, 6, "pamant", 0.85], [5700, 5850, 1.6, 6, "pamant", 0.7], [6340, 6400, -6, 6, "pamant", 0.55],
];
const PLANTE: Reteta["plante"] = [
  [2172, 2262, "brusture", 1.5, -9, 10], [2262, 2345, "brusture", 0.7, 0.8, 7], [2290, 2345, "feriga", 0.35, 0.8, 6], [2416, 2640, "feriga", 0.8, 0.7, 6], [2416, 2640, "feriga", 0.7, -6, -0.7], [2416, 2640, "brusture", 1.3, -6, 6], [2700, 2790, "brusture", 0.25, 1, 6],
  [3262, 3460, "brusture", 0.8, -8, 8], [3320, 3460, "feriga", 0.4, -5, 6], [3460, 3740, "feriga", 0.2, -7, 7], [4560, 4970, "feriga", 0.4, -6, 6], [4640, 4900, "brusture", 0.5, -7, 7], [4980, 5260, "brusture", 0.25, 1.6, 7], [5290, 5580, "feriga", 0.25, -6, 6], [5900, 6150, "brusture", 0.25, -7, -2],
];
/** smocurile ruginii de afin și ienupăr de pe marginea potecii (1:40–2:40, 9:16–12:40) */
const TUFE: Reteta["tufe"] = risipa([[70, 340, 130], [340, 480, 34], [536, 590, 16], [664, 830, 40], [880, 960, 30], [990, 1280, 80], [1336, 1520, 40], [1520, 1760, 40]], 1.9, 11, (s, l, r): [number, number, number, number] => { const a = rot(0.35 + 0.7 * r(3), 2); return [s, rot(l + Math.sign(l) * a * 0.7), a, rot(a * (0.45 + 0.25 * r(4)), 2)]; });
/** crengile și vergile uscate, trunchiurile căzute și cioturile din molidiș */
const BUSTENI: Reteta["busteni"] = [
  [1860, -2, 25, 6, 0.09], [2280, -3, 50, 7, 0.12], [2356, 5, 70, 7, 0.1], [2388, 3.4, 30, 9, 0.16], [2486, 1.9, 60, 5, 0.12], [2512, -2, 25, 6, 0.14], [2598, -2.6, 20, 7, 0.16], [2612, 3, 70, 8, 0.15], [2627, 1.9, 80, 5, 0.2], [2682, -1.9, 65, 2.4, 0.28], [2686, 2.6, 55, 3, 0.3], [2932, 2.4, 20, 9, 0.16], [2948, -3, 40, 9, 0.14],
  // la „două trunchiuri” (38:34) și doborâtura de pe versant (40:26–41:00)
  [3058, 2, 12, 8, 0.17], [3059, 2.6, 15, 8, 0.15], [3166, 2.6, 60, 7, 0.17], [3172, 3.6, 30, 9, 0.15], [3180, 4.4, 75, 10, 0.14], [3186, 3, 45, 9, 0.17], [3192, 5, 90, 8, 0.13], [3196, 3.4, 20, 9, 0.12],
  [4014, 2, 40, 7, 0.14], [4096, 1.6, 55, 9, 0.16], [4112, -1.7, 12, 9, 0.17], [4120, 2.8, 20, 8, 0.15], [4152, -1.9, 15, 11, 0.24], [4236, 2.4, 25, 8, 0.15], [4370, -2, 30, 4, 0.16], [4456, -2.4, 14, 5, 0.18], [4482, 3, 60, 8, 0.14], [4552, 1.6, 40, 3.4, 0.16], [5066, -4, 70, 8, 0.15], [5920, -3, 14, 8, 0.18], [6322, -7, 60, 8, 0.18],
  ...risipa([[1860, 1950, 26], [2262, 2416, 34], [2640, 2790, 36], [2790, 3264, 120], [3450, 3740, 46], [3740, 4330, 130], [4340, 4560, 44], [4980, 5560, 60], [5640, 5870, 24]], 1.2, 9, (s, l, r): Reteta["busteni"][number] => [s, l, Math.round(180 * r(3)), rot(0.8 + 3 * r(4) ** 1.5), rot(0.014 + 0.03 * r(5) ** 2, 3)]),
  ...risipa([[2300, 2416, 7], [2640, 3264, 30], [3310, 4330, 34], [4980, 5560, 10]], 5, 22, (s, l, r): Reteta["busteni"][number] => [s, l, Math.round(180 * r(3)), rot(5 + 7 * r(4)), rot(0.08 + 0.1 * r(5), 2)]),
];
const CIOTURI: Reteta["cioturi"] = [[2468, -2.2, 0.26, 1.5], [2684, 2.4, 0.28, 1.6], [3160, 2, 0.24, 0.7], [3168, 3.2, 0.2, 0.6], [3738, 2.6, 0.32, 0.5], [3746, 3, 0.3, 0.6], [2830, -3, 0.26, 0.5], [2965, 3.4, 0.26, 0.4], [3120, -3.2, 0.24, 0.5], [4220, 3, 0.26, 0.4], [5058, -5, 0.4, 0.8], [5800, 3, 0.4, 0.8]];
const RADACINI: Reteta["radacini"] = [[1850, 1900, 16], [2262, 2300, 14], [2345, 2410, 14], [2660, 2790, 22], [2790, 3264, 60], [3750, 3990, 26], [4090, 4330, 18], [4346, 4540, 16], [4980, 5060, 8]];
/** stâlpii alb cu negru, după locul lor din video */
const JALOANE: Reteta["jaloane"] = [[-6, 14, 2.6], [22, -9, 2.6], [66, 2, 2.6], [150, 1.8, 2.6], [252, 1.8, 2.6], [410, 2, 2.6], [482, 1.8, 2.6], [738, -1.5, 2.6], [908, -1.5, 2.6], [940, 6, 2.6], [1240, 1.8, 2.6], [1322, -2.6, 2.6], [1466, 1.8, 2.6], [1548, -1.8, 2.6], [1706, 1.8, 2.6], [1988, -2.2, 2.6], [2048, 1.8, 2.6], [2196, 1.8, 2.6]];
/** banda roșie: pe pietre, iar cu lateral peste 50 pe trunchi */
const MARCAJE: Reteta["marcaje"] = [
  [358, 1.6], [522, 2], [754, 1.7], [976, 1.6], [2052, 1.6], [2270, 98.3], [2338, 101.7], [2400, 101.8], [2566, 98.2], [2648, 101.9], [2712, 98.1], [2806, 97.6], [2872, 102.4], [2944, 97.7], [3008, 102.2], [3074, 97.8], [3128, 97.9], [3196, 97.8],
  [3322, 97.7], [3396, 101.8], [3486, 98], [3580, 97.8], [3668, 101.9], [3776, 97.9], [3880, 102.2], [3980, 97.9], [4066, 98], [4190, 98], [4278, 101.9], [4376, 102.1], [4470, 97.9], [4552, 102], [5000, 97.4], [5090, 102.6], [5190, 97.4], [5330, 98], [5460, 102.2], [5552, 98], [5690, 97], [5830, 97], [6060, 103],
];
const ROSU = "#c8202a", BANDA = { forma: "banda", culoare: ROSU } as const, PUNCT = { forma: "punct", culoare: "#1f3f7a" } as const;
/** scrisul e cel din video (42:26 și 48:46) */
const STALPI: Reteta["stalpi"] = [
  [3288, -2.6, [["Vf. Omu", "5 h · Țigănești 3 h", 2.9, [BANDA]], ["Bran", "2 h 50 min · Zănoaga 2 h", 0.3, [BANDA]], ["Refugiul Ciubotea", "1 h", 0.15, [PUNCT]]]],
  [4326, -1.9, [["Vf. Omu", "Poiana Clincea 2 h", 2.8, [BANDA]], ["Culmea Clincea", "30 min", 2.6, [PUNCT]], ["Refugiul Ciubotea", "45 min", 1.2, [PUNCT]], ["Bran", "3 h · Zănoaga 1 h 30 min", -0.6, [BANDA]]]],
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Șaua Țigănești" }, { s: 60, nume: "Pe sub creastă, prin iarbă" }, { s: 285, nume: "Spre stâncile albe" }, { s: 340, nume: "Traversarea pantei abrupte" }, { s: 484, nume: "Grohotișul de sub stâncă" }, { s: 532, nume: "Printre jnepeni" }, { s: 582, nume: "Pe sub stânca de conglomerat" }, { s: 676, nume: "Poteca printre jnepeni" }, { s: 836, nume: "Jgheabul cu grohotiș" }, { s: 880, nume: "Printre ienuperi" }, { s: 962, nume: "Al doilea jgheab" },
  { s: 990, nume: "Panta de iarbă" }, { s: 1284, nume: "Peretele de la muchie" }, { s: 1336, nume: "Culmea Clincea" }, { s: 1768, nume: "Intrarea în pădure" }, { s: 1935, nume: "Pe sub malul cu mușchi" }, { s: 1964, nume: "Stânca din luminiș" }, { s: 2040, nume: "Printre molizi tineri" }, { s: 2092, nume: "Colții de stâncă" }, { s: 2146, nume: "Poiana de sub turn" }, { s: 2262, nume: "Prin pădurea de molid" }, { s: 2344, nume: "Trecătoarea dintre stânci" }, { s: 2374, nume: "Prin pădurea de molid" },
  { s: 2416, nume: "Desișul verde" }, { s: 2645, nume: "Muchia din molidiș" }, { s: 3160, nume: "Doborâtura" }, { s: 3205, nume: "Prin molidiș" }, { s: 3264, nume: "Răscrucea din poieniță" }, { s: 3312, nume: "Coasta cu verdeață" }, { s: 3740, nume: "Molidișul bătrân" }, { s: 4310, nume: "Răscrucea spre Refugiul Ciubotea" }, { s: 4346, nume: "Pe celălalt versant" }, { s: 4565, nume: "Printre molizi tineri" }, { s: 4968, nume: "Drumul din pădure" }, { s: 5290, nume: "Poteca pe versant" },
  { s: 5565, nume: "Drumul spălat de ape" }, { s: 6165, nume: "Ultima poiană" }, { s: 6262, nume: "Pârtia Bran-Zănoaga" }, { s: 6330, nume: "Stația de sus a teleschiului" }, { s: 6370, nume: "Pe lângă teleschi" }, { s: 6790, nume: "Baza pârtiei" },
];
/** stâlpii teleschiului, cu cablul între ei; lateralul crește spre bază, unde drumul se depărtează */
const PILONI: Reteta["piloni"] = [[6338, -9, 8, 0], [6420, -7, 8.5, 0], [6500, -6.5, 8.5, 0], [6590, -8, 8.5, 0], [6675, -19, 8.5, 0], [6765, -38, 8.5, 0], [6828, -52, 8, 0]];

const clinceaBran: Reteta = {
  id: "clincea-bran", nume: "Șaua Țigănești – Culmea Clincea – Bran-Zănoaga", descriere: "Pe banda roșie, de la Refugiul Țigănești, pe sub stâncile albe și prin molidiș, până la baza pârtiei de la Bran",
  sensuri: [
    { nume: "Coborâre", verb: "Coboară", bucata: "Din Șaua Țigănești, pe Culmea Clincea, la pârtia Bran-Zănoaga", capat: "Ai ajuns la baza pârtiei", rest: "De aici banda roșie merge mai departe, pe drum, în Bran; bucata aceea nu e făcută." },
    { nume: "Urcare", verb: "Urcă", bucata: "De la pârtia Bran-Zănoaga, pe Culmea Clincea, în Șaua Țigănești", capat: "Ai ajuns în Șaua Țigănești", rest: "Refugiul e chiar lângă potecă. Mai sus, banda roșie urcă spre Vârful Scara." },
  ],
  video: "https://youtu.be/YdPqiwoiWnE", autor: "magia muntelui", lungime: 6830, privire: [0.1, 0.05, 0], motor: 3, semn: { ...BANDA },
  semne: [[3280, { ...BANDA, aDoua: PUNCT.culoare, aDouaForma: "punct" }], [4330, { ...BANDA }]],
  refugii: [["cupola", 1794.5, 1433.5, 1813, 1432, "Țigănești", "2.178 m"]],
  faraArbori: [[1697, 741, 3.2], [1695, 745, 2.6], [1699, 737, 2.6], [1218, 341, 2], [982, 319, 2]], molidis: true, pamantNegru: [-130, -640], iarbaNuPiatra: [[130, -60, 260], [-100, -300, 330], [-180, 0, 420], [-260, 330, 330], [-560, 60, 380], [-850, -200, 330], [-1130, -400, 330], [-1390, -680, 330], [-1600, -1030, 360], [-1760, -1260, 300]], ienuperi: 0.6, coroane: 0.14, jnepeni: 5, jnepenis: { inalt: 1, liber: 0.7 }, inierbat: 0.3,
  vreme: { toamna: 0.8, stins: 0.35, nori: 0.25, senin: 0.8, prafVara: true, verdeJos: [-60, -130], uscatLa: [[-1450, -900, 200, 0.45], [-1650, -1130, 260, 0.5]] },
  lumina: { piatra: 1.6, straturi: 0.5, pietris: 1, privireHau: 0.4, ceata: 0.00011, deJos: 0xa89f7a, padure: 3 },
  pamantGalben: [[-645, -790]], galbenTon: [0.95, 0.95, 1],
  ancore: ANCORE, bucati: BUCATI, lanturi: [], tufe: TUFE, periculoase: PERICULOASE, hauri: [], ziduri: ZIDURI, creste: CRESTE, turnuri: TURNURI, stanci: STANCI, marcaje: MARCAJE, stalpi: STALPI, locuri: LOCURI, pereti: [], arbori: ARBORI, codru: CODRU, sus: SUS,
  santuri: [[5700, 5860, -0.9, 0.8, 0.4], [5890, 6020, -0.6, 0.7, 0.3], [6030, 6120, 0.4, 0.9, 0.4]],
  fete: FETE, plante: PLANTE, fiare: [], scari: [], busteni: BUSTENI, cioturi: CIOTURI, radacini: RADACINI, jaloane: JALOANE, peste: [[la(28, 48), 72, 2.1, 9, 0.12, 1.4, "bustean"]],
  piloni: PILONI, firePiloni: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6]], caseAltfel: [[0, { etaje: 1, pereti: "lemn", acoperis: "rosu" }], [1, { etaje: 1, pereti: "alb", acoperis: "tabla" }], [2, { etaje: 1, pereti: "lemn", acoperis: "maro" }]],
  iarba: [[-36, 330, 0.5, 0, 0], [330, 980, 0.95, 0.05, 0], [980, 1300, 1, 0.05, 0.05], [1300, 1700, 0.95, 0.05, 0], [1700, 1800, 0.9, 0.1, 0.05], [1800, 1935, 0.35, 0, 0], [1935, 2145, 0.7, 0.05, 0], [2145, 2262, 1.1, 0.1, 0.1], [2262, 2416, 0.5, 0, 0], [2416, 2640, 0.8, 0.05, 0.1], [2640, 3255, 0.3, 0, 0], [3255, 3450, 0.6, 0.05, 0], [3450, 4560, 0.35, 0, 0], [4560, 4970, 0.95, 0.05, 0.05], [4970, 5290, 0.45, 0, 0], [5290, 6160, 0.65, 0.05, 0], [6160, 6900, 0.6, 0.1, 0]],
};
export default clinceaBran;
