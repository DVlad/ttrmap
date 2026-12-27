// Ce s-a văzut în video, pe metri de la stâlpul de pe crucea roșie, de sub Șaua Polițe (s = 0), pe Muchia Noaghia, până la șaua cu drum de deasupra Șimonului.
// Linia vine din date/noaghia-simon.py: până la 2.123 e trasată de mine, bună la câteva zeci de metri, de acolo în jos e cea de pe hartă. Secunda din video ↔ metrul din potecă
// e potrivită pe ce se vede și în harta coroanelor. Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale; care parte e muntele e scris în SUS, după video.
import type { Reteta } from "../reteta";

/** [secunda din video, metrul din potecă]; între 24:40 și 26:40 omul s-a rătăcit și s-a întors */
const ANCORE: Reteta["ancore"] = [
  [45, 0], [900, 430], [955, 470], [980, 482], [1130, 560], [1210, 600], [1430, 694], [1610, 726], [1810, 924], [1900, 1012], [2010, 1122], [2110, 1200], [2200, 1274], [2350, 1354], [2460, 1410], [2720, 1533], [2870, 1619],
  [3000, 1767], [3180, 1888], [3300, 1977], [3485, 2145], [3700, 2407], [3990, 2760], [4370, 3223], [4650, 3558], [4850, 3779], [4970, 3927], [4995, 3952],
];
/** pe ce parte e muntele, după video: +1 = la stânga mersului */
const SUS: Reteta["sus"] = [[-70, 560, 1], [560, 3563, -1], [3563, 3770, 1], [3770, 3992, -1]];
const BUCATI: Reteta["bucati"] = [
  { de: -60, lat: 0.9, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.3, verde: 0.3 },
  { de: 12, lat: 0.8, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.28 },
  { de: 28, lat: 0.8, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.25, verde: 0.35 },
  { de: 100, lat: 0.8, pietris: 0, bolovani: 0.12, stanca: 0.05, mal: 0.28 },
  { de: 150, lat: 0.9, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.25, verde: 0.2 },
  { de: 300, lat: 0.8, pietris: 0, bolovani: 0.08, stanca: 0.05, mal: 0.28 },
  // pe lângă stânca mare cu mușchi (900–955)
  { de: 428, lat: 0.7, pietris: 0, bolovani: 0.25, stanca: 0.1, mal: 0.28 },
  { de: 476, lat: 0.9, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.1 },
  // doborâtura (990–1130)
  { de: 487, lat: 0.8, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.15, verde: 0.65 },
  { de: 562, lat: 0.9, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.1 },
  { de: 598, lat: 0.65, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.4 },
  { de: 690, lat: 0.7, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.2, verde: 0.8 },
  { de: 741, lat: 1, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.1 },
  { de: 916, lat: 0.8, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.1, verde: 0.75 },
  { de: 990, lat: 0.9, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.15 },
  { de: 1060, lat: 0.7, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.4 },
  { de: 1118, lat: 1, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.05, verde: 0.25 },
  { de: 1204, lat: 0.7, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.5 },
  { de: 1270, lat: 0.9, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.1 },
  { de: 1408, lat: 0.6, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.4, verde: 0.6 },
  { de: 1529, lat: 0.9, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0, verde: 0.85 },
  // drumul vechi, apoi cel forestier, spălat de ape (2880–3440)
  { de: 1626, lat: 2.2, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.4, verde: 0.35 },
  { de: 1764, lat: 3.4, pietris: 0.38, bolovani: 0.5, stanca: 0, mal: 0.9 },
  { de: 2106, lat: 3.6, pietris: 0.25, bolovani: 0.3, stanca: 0, mal: 0.3, verde: 0.3 },
  { de: 2160, lat: 2.4, pietris: 0.06, bolovani: 0.02, stanca: 0, mal: 0.2, verde: 0.8 },
  { de: 2226, lat: 2, pietris: 0.06, bolovani: 0.02, stanca: 0, mal: 0.25, verde: 0.45 },
  { de: 2402, lat: 1.4, pietris: 0.06, bolovani: 0.4, stanca: 0.05, mal: 0.4 },
  { de: 2430, lat: 1.1, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.25, verde: 0.3 },
  { de: 2574, lat: 1, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.45 },
  { de: 2756, lat: 0.9, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.4 },
  { de: 3558, lat: 0.9, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.45 },
  { de: 3802, lat: 0.9, pietris: 0, bolovani: 0.02, stanca: 0, mal: 0.3, verde: 0.3 },
  { de: 3938, lat: 5.5, pietris: 0.2, bolovani: 0.05, stanca: 0, mal: 0.3 },
];
/** blocurile și stâncile: [s, lateral (+ munte, − vale), lat, înalt, lung, cât intră în pământ, felul] */
const STANCI: Reteta["stanci"] = [
  [104, 3.4, 2, 1.4, 2.8, 0.4, "muschi"], [111, 5, 2.6, 2, 3.4, 0.4, "muschi"], [118, 2.4, 1.3, 0.8, 1.8, 0.45, "muschi"], [126, 4.2, 2.2, 1.6, 3, 0.4, "muschi"], [135, 2.8, 1.5, 1, 2, 0.42, "muschi"], [143, 4.8, 2.2, 1.7, 2.6, 0.4, "muschi"],
  [308, 2.4, 1.4, 0.9, 1.8, 0.42, "muschi"], [322, 4, 2, 1.5, 2.6, 0.4, "muschi"], [338, -2.2, 1.2, 0.7, 1.6, 0.45, "muschi"], [352, 3, 1.8, 1.2, 2.4, 0.4, "muschi"], [371, 4.6, 2.4, 1.9, 3, 0.4, "muschi"], [388, 2.6, 1.4, 0.9, 2, 0.42, "muschi"], [408, 4, 2.4, 2, 3, 0.4, "muschi"], [418, -2.6, 1.4, 0.8, 1.8, 0.45, "muschi"],
  // la poalele stâncii mari de calcar (900–955); peretele e în PERETI
  [434, 3.6, 2, 1.6, 2.6, 0.4, "muschi"], [439, 2.2, 1.2, 0.8, 1.8, 0.42, "muschi"], [444, 3.2, 1.8, 1.7, 2.2, 0.38, "muschi"], [450, 2.3, 1.1, 0.7, 1.5, 0.42, "muschi"], [455, 3.4, 2.2, 2.2, 2.8, 0.36, "muschi"], [461, 2.6, 1.5, 1.1, 2, 0.4, "muschi"], [467, 3.8, 2.4, 1.9, 3, 0.4, "muschi"], [473, 2.4, 1.3, 0.8, 1.8, 0.45, "muschi"], [448, -1.8, 1, 0.6, 1.4, 0.45, "muschi"], [463, -2.2, 1.2, 0.7, 1.6, 0.45, "muschi"],
  [854, 3, 1.2, 0.7, 1.6, 0.45, "muschi"], [860, -2.8, 1, 0.6, 1.4, 0.45, "muschi"],
  // la poalele peretelui de calcar de lângă drumul înierbat (3700–3710)
  [2402, 3, 1.4, 1, 1.9, 0.42, "muschi"], [2407, 2.4, 1, 0.7, 1.5, 0.42, "muschi"], [2411, 3.4, 1.8, 1.6, 2.2, 0.38, "muschi"], [2416, 2.8, 1.3, 1, 1.8, 0.42, "muschi"], [2421, 3.4, 1.7, 1.3, 2.2, 0.4, "muschi"], [2426, 2.6, 1, 0.7, 1.4, 0.45, "muschi"],
];
/** crucea albastră, mai toate pe trunchiuri: lateral peste 100 */
const MARCAJE: Reteta["marcaje"] = [
  [13, 101.6], [48, 101.6], [229, 98.4], [269, 101.6], [289, 98.5], [445, 2, 1.7], [477, 101.6], [604, 101.6], [629, 98.6], [973, 98.4], [1285, 101.7], [1301, 98.4], [1311, 101.6], [1333, 98.5], [1354, 101.6], [1500, 101.6], [1654, 102.4], [2212, 102.6], [2383, 102.2], [2663, 98.4],
  [2821, 101.6], [2894, 98.4], [2943, 101.6], [3138, 98.5], [3162, 101.6], [3223, 101.5], [3367, 98.5], [3602, 101.6],
];
const ROSIE = { forma: "cruce", culoare: "#c8202a" } as const;
/** stâlpul de la început: scrisul e cel din video (45) */
const STALPI: Reteta["stalpi"] = [[1.5, 1.7, [["Vf. Omu", "4 h · Șaua Polițe 10 min", 2.9, [ROSIE]], ["Bran", "3 h 30 min", -0.15, [ROSIE]], ["Șimon", "2 h 30 min", -0.25]]]];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Stâlpul de sub Șaua Polițe" }, { s: 10, nume: "Pe sub Pântecele, prin molidiș" }, { s: 100, nume: "Bolovanii cu mușchi" }, { s: 150, nume: "Culoarul printre molizi tineri" }, { s: 232, nume: "Pe sub Pântecele, prin molidiș" }, { s: 430, nume: "Stânca mare cu mușchi" }, { s: 476, nume: "Creasta de lângă Pântecele" },
  { s: 487, nume: "Doborâtura" }, { s: 562, nume: "Creasta prin molidiș" }, { s: 598, nume: "Pe flancul muchiei" }, { s: 692, nume: "Poienița cu trunchiuri frânte" }, { s: 741, nume: "Prin molidișul des" }, { s: 918, nume: "Șaua cu iarbă și cioturi" }, { s: 992, nume: "Muchia Noaghia" }, { s: 1120, nume: "Platoul de sub Gogu Noaghiei" },
  { s: 1204, nume: "Pe flancul muchiei" }, { s: 1270, nume: "Muchia Noaghia" }, { s: 1408, nume: "Coasta cu molizi bătrâni" }, { s: 1531, nume: "Poiana de pe Noaghia" }, { s: 1628, nume: "Drumul vechi" }, { s: 1767, nume: "Drumul forestier spălat de ape" }, { s: 2112, nume: "Șaua cu drum" }, { s: 2162, nume: "Drumul înierbat" },
  { s: 2404, nume: "Peretele cu mușchi" }, { s: 2430, nume: "Molidișul cu iarbă crudă" }, { s: 2576, nume: "Poteca de pe versant" }, { s: 2758, nume: "Prin făgetul fără frunze" }, { s: 3558, nume: "Cotitura din făget" }, { s: 3782, nume: "Molidișul de deasupra drumului" }, { s: 3936, nume: "Șaua cu drum de deasupra Șimonului" },
];
/** molizii tineri de lângă potecă: [s, lateral, înălțime] */
const ARBORI: Reteta["arbori"] = [
  [-12, 3, 4], [-6, -2.6, 5], [-3, 4, 6], [4, -2.8, 4.4], [7, 3.2, 5],
  ...Array.from({ length: 30 }, (_, i): [number, number, number] => [150 + i * 2.7, (i % 2 ? 1 : -1) * (1.9 + ((i * 7) % 5) * 0.35), 3.8 + ((i * 11) % 7) * 0.5]),
  ...Array.from({ length: 24 }, (_, i): [number, number, number] => [30 + i * 2.9, (i % 2 ? 1 : -1) * (2.4 + ((i * 7) % 6) * 0.6), 3.8 + ((i * 11) % 7) * 0.6]),
  [956, 2.4, 5], [961, 3, 4.4], [967, 2.2, 5.6], [990, 1.9, 5], [993, -1.9, 4.6], [996, 2, 5.4], [999, -2.1, 5], [1002, 1.9, 6], [1005, -2, 5.4],
  [1481, -3.2, 5], [1484, 3.2, 4.6], [1487, -3.2, 5.4], [1491, 3.2, 5], [1494, -3.2, 6], [1497, 3.2, 5],
  ...Array.from({ length: 40 }, (_, i): [number, number, number] => [1632 + i * 3.3, (i % 2 ? 1 : -1) * (2.5 + ((i * 7) % 5) * 0.4), 4 + ((i * 11) % 8) * 0.7]),
  ...Array.from({ length: 44 }, (_, i): [number, number, number] => [2162 + i * 1.5, (i % 2 ? 1 : -1) * (2.4 + ((i * 7) % 5) * 0.35), 7 + ((i * 11) % 8) * 0.9]),
];
const CODRU: Reteta["codru"] = [[8, 28, 4], [84, 150, 3], [232, 430, 3], [562, 692, 3], [741, 916, 4], [992, 1120, 4], [1120, 1408, 3], [2226, 2402, 3], [2430, 2574, 1.5], [2574, 2758, 2.5], [2758, 3802, 2], [3802, 3922, 2]];
/** petice de zăpadă: aproape neîntreruptă până la stânca mare, apoi rare */
const FETE: Reteta["fete"] = [
  [-60, 14, -5, 6, "zapada", 0.6], [14, 28, -4, 4, "zapada", 0.35], [28, 100, -6, 5, "zapada", 0.42], [100, 150, -7, 2, "zapada", 0.45], [150, 232, -3.5, 3.5, "zapada", 0.85], [232, 300, -6, 5, "zapada", 0.42], [300, 428, -5, 4, "zapada", 0.72], [428, 474, -3.4, 2.4, "zapada", 0.55],
  [574, 588, -4, 3, "zapada", 0.6], [694, 717, -5, 5, "zapada", 0.3], [1642, 1764, -1.4, 1.6, "zapada", 0.45], [1772, 1796, -1.6, 2, "zapada", 0.6], [1852, 1882, -1.7, 1.8, "zapada", 0.6],
];
/** buștenii căzuți: [s, lateral, unghiul față de potecă (grade), lungime, rază] */
const BUSTENI: Reteta["busteni"] = [
  [400, -1.4, 70, 7, 0.16],
  // doborâtura (990–1130)
  [490, 1.8, 35, 9, 0.17], [494, -2.4, 100, 8, 0.14], [499, 2.6, 150, 10, 0.18], [504, -1.8, 20, 9, 0.12], [509, 1.4, 70, 8, 0.15], [514, -3.4, 60, 10, 0.2], [519, 2.8, 15, 9, 0.14], [525, -1.6, 125, 7, 0.12], [531, 3, 55, 10, 0.17], [537, -2.6, 35, 9, 0.15], [543, 1.8, 105, 8, 0.13], [549, -2, 15, 10, 0.18], [555, 2.8, 140, 8, 0.12],
  // pe flanc (1250–1360)
  [616, 1.6, 40, 8, 0.15], [620, 0, 82, 10, 0.27], [625, -1.8, 30, 8, 0.14], [637, 2.4, 60, 9, 0.2], [650, -1.6, 110, 8, 0.13], [655, 1.9, 35, 7, 0.15], [663, -2, 65, 9, 0.17],
  [698, 2.4, 40, 7, 0.16], [707, -2.6, 80, 6, 0.14], [715, 3, 120, 7, 0.17],
  [1222, 3.6, 40, 9, 0.15], [1230, 4.4, 100, 8, 0.18], [1240, 3, 65, 9, 0.14], [1250, 4, 20, 10, 0.16], [1266, 2.2, 50, 11, 0.2],
  [1433, 3.2, 60, 8, 0.15], [1466, -2.4, 25, 9, 0.14], [1592, 3.4, 70, 3, 0.16], [1597, 4.2, 100, 2.6, 0.17], [1602, 2.8, 30, 2.8, 0.15],
  [2310, 2.6, 25, 12, 0.17], [2492, -1.8, 60, 8, 0.18], [2541, 2.2, 35, 9, 0.17], [2551, 3, 100, 6, 0.14], [2554, 3.4, 40, 7, 0.16], [2557, 2.6, 150, 6, 0.12], [2663, -1.8, 20, 7, 0.17], [2845, 1.9, 50, 8, 0.17], [3016, 5.5, 24, 12, 0.18],
];
/** un număr între 0 și 1, mereu același pentru aceleași trei */
const sorti = (i: number, k: number, q: number) => (Math.abs(Math.sin((i + 1) * 12.9898 + k * 78.233 + q * 37.719)) * 43758.5453) % 1;
/** Ce e risipit pe jos sau stă în picioare printr-un loc, după cum arată în video; locul fiecăruia e pus din ochi: [de la, până la, câte], de la câți metri de potecă până la câți. */
const risipa = <T>(unde: [number, number, number][], l0: number, l1: number, f: (s: number, lat: number, r: (q: number) => number) => T): T[] => unde.flatMap(([a, b, n], k) => Array.from({ length: n }, (_, i) => { const r = (q: number) => sorti(i, k + l1, q); return f(Math.round(a + ((b - a) * (i + r(0))) / n), +((r(1) < 0.5 ? 1 : -1) * (l0 + (l1 - l0) * r(2) ** 1.6)).toFixed(1), r); }));
const rot = (v: number, n = 1) => +v.toFixed(n);
/** crengi și vergi uscate, prin toată pădurea */
const CRENGI = risipa([[238, 296, 14], [486, 562, 46], [562, 692, 40], [696, 742, 14], [746, 914, 30], [920, 1120, 34], [1120, 1408, 44], [1410, 1630, 26], [2165, 2400, 70], [2430, 2760, 50], [2760, 3560, 90], [3560, 3920, 34]], 1, 8, (s, l, r): Reteta["busteni"][number] => [s, l, Math.round(180 * r(3)), rot(1 + 3.2 * r(4) ** 1.5), rot(0.016 + 0.034 * r(5) ** 2, 3)]);
/** trunchiuri căzute mai departe de potecă: doborâtura, poienița, coasta de deasupra platoului, molidișul de jos */
const CAZUTI = risipa([[486, 564, 34], [606, 690, 16], [694, 742, 9], [920, 990, 10], [1206, 1268, 14], [1414, 1630, 18], [2170, 2400, 16], [2440, 2760, 16], [2760, 3540, 26]], 5, 22, (s, l, r): Reteta["busteni"][number] => [s, l, Math.round(180 * r(3)), rot(6 + 8 * r(4)), rot(0.09 + 0.12 * r(5), 2)]);
/** trunchiuri uscate, rămase în picioare, fără vârf */
const USCATI = risipa([[486, 566, 30], [608, 692, 8], [694, 742, 14], [920, 990, 6], [1410, 1540, 16], [1540, 1630, 5]], 3.4, 24, (s, l, r): Reteta["cioturi"][number] => [s, l, rot(0.1 + 0.08 * r(3), 2), rot(2.5 + 9 * r(4))]);
const CIOTURI: Reteta["cioturi"] = [
  [492, -3, 0.2, 2.6], [506, 3.6, 0.18, 4.4], [521, -4, 0.2, 5.5], [533, 4.6, 0.17, 3.2], [546, -3.4, 0.2, 1.4], [696, 3.2, 0.2, 5.5], [701, -3.4, 0.22, 3.4], [708, 4.4, 0.18, 6.5], [714, -4.2, 0.2, 4.6], [721, 3, 0.24, 1.2], [730, -5, 0.18, 5],
  [930, 2, 0.24, 0.4], [938, -1.8, 0.26, 0.45], [946, 2.6, 0.22, 0.35], [964, -2.2, 0.25, 0.4], [1425, 4, 0.18, 6], [1450, -4.6, 0.2, 5], [1475, 4.4, 0.17, 7], [1600, -2.4, 0.26, 0.4], [1611, 2.6, 0.24, 0.35], [2498, 2, 0.26, 0.4], [2722, 1.8, 0.24, 0.45],
];
const RADACINI: Reteta["radacini"] = [[232, 300, 8], [562, 598, 8], [992, 1062, 10], [1274, 1408, 16], [1494, 1513, 6], [2922, 3122, 12]];

const noaghiaSimon: Reteta = {
  id: "noaghia-simon", nume: "La Polițe – Muchia Noaghia – Șimon", descriere: "Pe crucea albastră, primăvara devreme, până la drumul de deasupra Șimonului; prima jumătate a liniei e aproximativă",
  sensuri: [
    { nume: "Spre Șimon", verb: "Spre Șimon", inapoi: "Mergi înapoi spre Șimon", bucata: "De sub Șaua Polițe la drumul de deasupra Șimonului", capat: "Ai ajuns la drum", rest: "De aici marcajul coboară mai departe în Șimon, pe Culmea Bălăban; bucata aceea nu e făcută." },
    { nume: "Spre Polițe", verb: "Spre Polițe", inapoi: "Mergi înapoi spre Polițe", bucata: "De la drumul de deasupra Șimonului la crucea roșie de sub Șaua Polițe", capat: "Ai ajuns la crucea roșie", rest: "Șaua Polițe e la 10 minute, pe crucea roșie." },
  ],
  video: "https://youtu.be/P5dWqiid6rU", autor: "magia muntelui", lungime: 3952, privire: [0.1, 0.1, 0], motor: 2, semn: { forma: "cruce", culoare: "#1c66b8" }, molidis: true,
  // zăpada e doar în petice, pe potecă; „muntele nins” e pus într-un loc unde nu e nimic
  vreme: { toamna: 1, nori: 0.6, zapada: [9000, 9000, 1] }, pamantGalben: [[-312, -482], [-881, -960]],
  primavara: { fagi: [[-440, 0], [-480, 0.16], [-535, 0.14], [-575, 0.75], [-835, 0.75], [-862, 0.24]], crud: [-476, -484] },
  lumina: { piatra: 1.35, straturi: 0.6, pietris: 0.95, privireHau: 0.4, ceata: 0.00022, deJos: 0xa89a78 },
  ancore: ANCORE, bucati: BUCATI, lanturi: [], periculoase: [], hauri: [], stanci: STANCI, marcaje: MARCAJE, stalpi: STALPI, locuri: LOCURI, pereti: [[430, 476, 4.4, 8], [2398, 2428, 3.9, 5.5]], arbori: ARBORI, codru: CODRU, sus: SUS,
  // șanțul spălat de ape, mai mult pe partea dinspre vale (3000–3410)
  santuri: [[1768, 1850, 0.9, 1, 0.55], [1800, 1826, -0.4, 1.3, 0.8], [1846, 1894, -0.9, 0.9, 0.5], [1890, 1940, 0.3, 1.2, 0.5], [1936, 2100, 1.35, 0.9, 0.75]],
  fete: FETE, plante: [], fiare: [], scari: [], busteni: [...BUSTENI, ...CAZUTI, ...CRENGI], cioturi: [...CIOTURI, ...USCATI], radacini: RADACINI,
  peste: [[953, 70, 1.75, 11, 0.16, 0.8, "bustean"], [2784, 75, 1.8, 12, 0.17, 1.6, "bustean"]],
  coasta: [[1767, 1.8, 1.1, 3, 0], [1787, 1.8, 1.1, 2.5, 1], [1960, 1.8, 1, 1.9, 1], [2072, 1.8, 0.9, 1.4, 1], [2107, 2, 1, 2, 0]],
  iarba: [[-60, 480, 0.55, 0, 0], [480, 562, 0.9, 0, 0], [562, 690, 0.45, 0, 0], [690, 741, 0.9, 0, 0], [741, 916, 0.4, 0, 0], [916, 992, 0.85, 0, 0], [992, 1408, 0.4, 0, 0], [1408, 1529, 1.1, 0, 0], [1529, 1628, 0.95, 0, 0], [1628, 2112, 0.8, 0, 0], [2112, 2232, 0.5, 0, 0], [2232, 2574, 0.45, 0, 0], [2574, 3992, 0.35, 0, 0]],
};
export default noaghiaSimon;
