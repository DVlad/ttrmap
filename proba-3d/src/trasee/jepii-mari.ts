// Ce s-a văzut în video, pe metri de la Cantonul Jepi (s = 0) în jos, până în Bușteni. Secunda din video ↔ metrul din potecă
// e aliniată pe serpentinele care se văd și pe hartă, pe partea pe care e muntele și pe cele două vâlcele trecute în pădure.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale.
import type { Reteta } from "../reteta";

/** [secunda din video, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[12, -45], [36, -16], [54, 4], [82, 30], [92, 42], [145, 258], [152, 264], [182, 356], [192, 370], [240, 540], [262, 558], [280, 600], [300, 662], [317, 714], [326, 724], [341, 735], [379, 772], [415, 824], [427, 837], [450, 866], [480, 905], [488, 922], [527, 948], [587, 1048], [592, 1060], [700, 1240], [709, 1250], [800, 1456], [842, 1552], [863, 1630], [926, 1816], [961, 1866], [1045, 2030], [1066, 2042], [1220, 2368], [1255, 2438], [1290, 2514], [1311, 2538], [1346, 2654], [1367, 2702], [1416, 2846], [1451, 3010], [1476, 3036], [1500, 3060], [1707, 3582], [1727, 3596], [2030, 4470], [2057, 4630], [2100, 4660], [2202, 4890], [2240, 5060], [2282, 5124]];
/** felul potecii pe bucăți */
const BUCATI: Reteta["bucati"] = [
  { de: -60, lat: 1.6, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0, verde: 0.35 },
  // curtea cantonului: pământ bătut, apoi buza spălată de ape
  { de: -22, lat: 2.8, pietris: 0.3, bolovani: 0.15, stanca: 0, mal: 0 },
  { de: 14, lat: 2.4, pietris: 0.45, bolovani: 0.7, stanca: 0.35, mal: 0.5 },
  { de: 36, lat: 1.2, pietris: 0.8, bolovani: 0.6, stanca: 0.1, mal: 0.6 },
  // prin jnepeniș
  { de: 60, lat: 0.95, pietris: 0.4, bolovani: 0.15, stanca: 0, mal: 0.3 },
  { de: 170, lat: 1.0, pietris: 0.45, bolovani: 0.3, stanca: 0.1, mal: 0.3 },
  { de: 262, lat: 0.85, pietris: 0.35, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 364, lat: 0.9, pietris: 0.35, bolovani: 0.25, stanca: 0.05, mal: 0.3 },
  { de: 520, lat: 1.2, pietris: 0.7, bolovani: 0.5, stanca: 0.3, mal: 0.3 },
  // colțul de calcar de deasupra văii
  { de: 540, lat: 1.7, pietris: 0.8, bolovani: 0.6, stanca: 0.85, mal: 0.3 },
  // versantul abrupt cu iarbă
  { de: 566, lat: 0.42, pietris: 0.35, bolovani: 0.15, stanca: 0.05, mal: 0.3 },
  { de: 604, lat: 0.8, pietris: 0.5, bolovani: 0.6, stanca: 0.9, mal: 0.4 },
  { de: 634, lat: 0.6, pietris: 0.45, bolovani: 0.4, stanca: 0.35, mal: 0.6 },
  { de: 650, lat: 1.0, pietris: 0.8, bolovani: 0.8, stanca: 0.6, mal: 0.5 },
  { de: 680, lat: 0.4, pietris: 0.35, bolovani: 0.15, stanca: 0, mal: 0.3 },
  { de: 712, lat: 1.3, pietris: 0.8, bolovani: 0.2, stanca: 0.15, mal: 0.3 },
  // treptele de stâncă dintre larițe
  { de: 730, lat: 1.0, pietris: 0.5, bolovani: 0.6, stanca: 0.75, mal: 0.4 },
  { de: 752, lat: 1.1, pietris: 0.6, bolovani: 0.8, stanca: 0.45, mal: 0.6 },
  { de: 776, lat: 0.9, pietris: 0.5, bolovani: 0.7, stanca: 0.3, mal: 0.4 },
  { de: 800, lat: 0.9, pietris: 0.4, bolovani: 0.8, stanca: 0.5, mal: 0.4 },
  { de: 814, lat: 0.6, pietris: 0.5, bolovani: 0.3, stanca: 0, mal: 0.7 },
  { de: 832, lat: 1.0, pietris: 0.7, bolovani: 0.4, stanca: 0.2, mal: 0.4 },
  { de: 850, lat: 1.0, pietris: 0.5, bolovani: 0.9, stanca: 0.62, mal: 0.6 },
  { de: 884, lat: 0.85, pietris: 0.5, bolovani: 0.3, stanca: 0.05, mal: 0.8 },
  { de: 898, lat: 1.0, pietris: 0.6, bolovani: 0.7, stanca: 0.4, mal: 0.5 },
  // șaua cu stâlpul și poiana
  { de: 920, lat: 0.9, pietris: 0.5, bolovani: 0.2, stanca: 0, mal: 0.3 },
  { de: 950, lat: 0.6, pietris: 0.3, bolovani: 0.3, stanca: 0, mal: 0.5 },
  { de: 1010, lat: 0.8, pietris: 0.3, bolovani: 0.3, stanca: 0, mal: 0.8 },
  { de: 1060, lat: 0.75, pietris: 0.3, bolovani: 0.35, stanca: 0.05, mal: 0.5 },
  { de: 1186, lat: 1.0, pietris: 0.2, bolovani: 0.15, stanca: 0, mal: 1 },
  { de: 1256, lat: 0.75, pietris: 0.2, bolovani: 0.15, stanca: 0, mal: 0.6 },
  { de: 1456, lat: 0.9, pietris: 0.35, bolovani: 0.25, stanca: 0, mal: 0.8 },
  { de: 1630, lat: 0.75, pietris: 0.25, bolovani: 0.2, stanca: 0, mal: 0.5 },
  { de: 1816, lat: 1.1, pietris: 0.35, bolovani: 0.3, stanca: 0, mal: 0.8 },
  { de: 1866, lat: 0.75, pietris: 0.4, bolovani: 0.3, stanca: 0.05, mal: 0.5 },
  { de: 1966, lat: 1.8, pietris: 0.15, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 1990, lat: 0.8, pietris: 0.35, bolovani: 0.4, stanca: 0.1, mal: 0.6 },
  { de: 2024, lat: 1.3, pietris: 0.45, bolovani: 0.5, stanca: 0.25, mal: 0.8 },
  { de: 2044, lat: 0.8, pietris: 0.35, bolovani: 0.25, stanca: 0, mal: 0.6 },
  { de: 2160, lat: 0.7, pietris: 0.35, bolovani: 0.2, stanca: 0, mal: 0.4 },
  // făgetul: pământ negru și frunze
  { de: 2400, lat: 0.95, pietris: 0.1, bolovani: 0.2, stanca: 0, mal: 1 },
  { de: 2540, lat: 0.85, pietris: 0.12, bolovani: 0.25, stanca: 0.05, mal: 0.7 },
  { de: 2770, lat: 0.95, pietris: 0.12, bolovani: 0.35, stanca: 0.15, mal: 0.8 },
  { de: 2850, lat: 0.95, pietris: 0.1, bolovani: 0.2, stanca: 0, mal: 0.9 },
  // vâlcelul Urlătoarea Mică
  { de: 3016, lat: 1.3, pietris: 1, bolovani: 1, stanca: 0.2, mal: 0.1 },
  { de: 3042, lat: 0.85, pietris: 0.12, bolovani: 0.35, stanca: 0.05, mal: 0.6 },
  { de: 3380, lat: 0.95, pietris: 0.35, bolovani: 0.5, stanca: 0.3, mal: 0.5 },
  { de: 3430, lat: 0.95, pietris: 0.12, bolovani: 0.3, stanca: 0.05, mal: 0.6 },
  // vâlcelul Comorilor
  { de: 3576, lat: 1.2, pietris: 1, bolovani: 1, stanca: 0.1, mal: 0.1 },
  { de: 3596, lat: 1.0, pietris: 0.12, bolovani: 0.3, stanca: 0.05, mal: 0.6 },
  { de: 4200, lat: 1.2, pietris: 0.12, bolovani: 0.25, stanca: 0, mal: 0.5 },
  { de: 4600, lat: 2.4, pietris: 0.3, bolovani: 0.15, stanca: 0, mal: 0.2 },
  { de: 4680, lat: 1.9, pietris: 0.35, bolovani: 0.15, stanca: 0, mal: 0.3 },
  { de: 4776, lat: 2.6, pietris: 0.4, bolovani: 0.4, stanca: 0.05, mal: 0.6 },
  // drumul forestier
  { de: 4892, lat: 4.4, pietris: 0.9, bolovani: 0.12, stanca: 0, mal: 0.6 },
];
const LANTURI: Reteta["lanturi"] = [
  [608, 632, "stanga", "cablu"], [652, 678, "stanga", "cablu"], [686, 722, "stanga", "cablu"], [732, 744, "stanga", "cablu"], [752, 772, "stanga", "cablu"], [838, 846, "stanga", "cablu"], [862, 884, "stanga", "cablu"], [898.5, 916.5, "stanga", "cablu", 1.75],
];
/** ce se marchează ca periculos: cablu sau hău lângă potecă, după video, nu o clasificare oficială. [de la, până la] */
const PERICULOASE: Reteta["periculoase"] = [[556, 726], [731, 774], [836, 920]];
/** versantul de sub potecă, mai abrupt decât îl vede relieful de 30 m */
const HAURI: Reteta["hauri"] = [
  [542, 730, 0.25, 47, 2.0, 0.02, "brau"], [730, 776, 0.35, 24, 1.8, 0.35, false], [834, 938, 0.3, 40, 1.9, 0.1, "brau"],
];

/** blocurile și pereții de stâncă: [s, lateral (+ sus, − jos), lat, înalt, lung, cât intră în pământ, felul] */
const STANCI: Reteta["stanci"] = [
  // buza de la canton
  [24, 3.2, 1.6, 1.0, 2.2, 0.45], [30, -2.6, 1.3, 0.9, 1.8, 0.45], [34, 2.6, 1.2, 0.9, 1.6, 0.4],
  // colțul de calcar (4:02–4:30)
  [543, 3.2, 2.2, 1.6, 3.6, 0.45], [549, 3.4, 2.6, 3.2, 3.6, 0.38], [554, 3.0, 2.4, 4.2, 3.4, 0.35], [559, 2.7, 2.2, 3.6, 3.4, 0.35], [565, 2.4, 1.9, 3.0, 3.4, 0.35],
  // versantul cu iarbă și cablu (4:44–5:19)
  [610, 2.1, 1.6, 1.7, 2.6, 0.4], [616, 2.4, 1.9, 2.4, 3.2, 0.4], [623, 2.3, 1.7, 1.9, 3.0, 0.4], [629, 2.1, 1.5, 1.5, 2.4, 0.4], [657, 2.2, 1.6, 1.4, 2.6, 0.45], [665, 2.1, 1.7, 2.1, 3.2, 0.4], [671, 2.0, 1.6, 1.9, 2.8, 0.4], [717, 2.6, 1.8, 2.2, 3.2, 0.4], [722, 3.0, 1.9, 2.4, 2.8, 0.4],
  // treptele dintre larițe (5:41–6:45)
  [734, 2.1, 1.8, 2.6, 3.4, 0.35], [739, 2.0, 1.7, 2.3, 3.0, 0.38], [745, 2.3, 1.8, 1.5, 2.6, 0.45], [762, 2.2, 1.7, 1.6, 3.0, 0.45], [768, -1.9, 1.5, 0.9, 2.4, 0.5], [779, 1.5, 0.9, 0.6, 1.1, 0.35], [799, 1.7, 1.4, 1.1, 1.8, 0.4], [806, 1.9, 1.7, 1.5, 2.4, 0.4], [808, 1.35, 0.8, 0.7, 1.0, 0.35],
  // sub stânci (7:14–7:42)
  [843, 2.2, 1.4, 1.1, 2.0, 0.4], [852, 2.9, 2.2, 3.4, 3.4, 0.35], [856, 2.8, 2.0, 3.0, 3.0, 0.35], [859, -1.6, 1.4, 1.2, 1.8, 0.45], [865, 2.2, 1.8, 2.2, 3.2, 0.38], [871, 2.1, 1.7, 2.4, 3.2, 0.38], [877, 2.0, 1.6, 2.0, 3.0, 0.4], [882, 2.0, 1.4, 1.5, 2.4, 0.4],
  // peretele mare cu cablu (7:58–8:20)
  [900.5, 2.25, 2.4, 4.4, 4.6, 0.3], [904.5, 2.35, 2.6, 5.6, 5.0, 0.28], [909, 2.3, 2.6, 6.0, 5.2, 0.28], [913.5, 2.25, 2.3, 4.6, 4.6, 0.3], [917, 2.2, 1.6, 2.4, 2.4, 0.35], [919.5, 1.5, 0.9, 0.9, 1.3, 0.35],
  // piatra cu semn de lângă stâlp
  [953, -2.4, 1.3, 0.9, 1.5, 0.35],
  // pereții de deasupra potecii, mai jos (16:15–17:18)
  [1888, 2.6, 2.0, 2.8, 4.0, 0.38, "conglomerat"], [1894, 2.7, 2.0, 2.4, 3.6, 0.38, "conglomerat"], [1932, 2.5, 2.0, 3.0, 4.2, 0.36, "conglomerat"], [1938, 2.6, 2.1, 3.4, 4.2, 0.36, "conglomerat"], [2012, 2.6, 2.0, 3.0, 4.0, 0.36, "conglomerat"], [2018, 2.5, 2.0, 2.6, 3.8, 0.38, "conglomerat"],
  // colțul cu vedere spre Bușteni (17:32)
  [2033, -2.7, 2.2, 1.9, 2.8, 0.4], [2037, 2.6, 1.6, 1.3, 2.2, 0.4],
  [2584, 2.5, 2.0, 2.8, 4.0, 0.36, "conglomerat"], [2590, 2.6, 2.0, 2.4, 3.6, 0.38, "conglomerat"], [2630, 2.5, 1.9, 2.6, 3.8, 0.38, "conglomerat"], [2636, 2.6, 1.9, 2.2, 3.4, 0.38, "conglomerat"],
  [2730, 2.4, 2.0, 3.0, 4.2, 0.35, "conglomerat"], [2736, 2.5, 2.1, 3.3, 4.2, 0.35, "conglomerat"], [2774, 2.5, 2.0, 2.8, 4.0, 0.36, "conglomerat"], [2781, 2.6, 2.0, 2.5, 3.8, 0.38, "conglomerat"],
  // vâlcelul Urlătoarea Mică (24:18–24:55)
  [3018, 2.4, 1.8, 1.4, 2.0, 0.35], [3022, -2.3, 1.7, 1.3, 2.0, 0.35], [3026, 3.4, 2.4, 2.0, 2.8, 0.38], [3030, -3.6, 2.2, 1.7, 2.6, 0.38], [3034, 2.0, 1.2, 1.0, 1.5, 0.35], [3038, -2.0, 1.3, 1.0, 1.6, 0.35],
  // stâncile din făget (27:22, 28:22)
  [3394, 2.6, 2.0, 2.6, 3.8, 0.36, "muschi"], [3400, 2.7, 2.1, 3.0, 4.0, 0.36, "muschi"], [3560, 2.6, 2.2, 2.4, 3.2, 0.38, "muschi"], [3568, 2.5, 1.8, 1.8, 2.6, 0.4, "muschi"],
  // vâlcelul Comorilor (28:27–28:47)
  [3580, 2.2, 1.5, 1.1, 1.8, 0.38, "neted"], [3583, -2.2, 1.6, 1.2, 1.9, 0.38, "neted"], [3586, 3.0, 2.2, 1.6, 2.4, 0.38, "neted"], [3589, -3.0, 1.5, 1.1, 1.8, 0.38, "neted"], [3591, 2.0, 1.1, 0.8, 1.3, 0.38, "neted"], [3582, 5.4, 2.4, 1.9, 2.6, 0.38, "neted"], [3587, 7.2, 2.2, 1.6, 2.6, 0.38, "neted"], [3583, 9.6, 2.6, 2.0, 2.8, 0.38, "neted"], [3588, 12.5, 2.4, 1.8, 2.6, 0.38, "neted"], [3585, -5.4, 2.0, 1.5, 2.2, 0.38, "neted"], [3581, -8.2, 2.3, 1.6, 2.4, 0.38, "neted"], [3588, -9.4, 1.8, 1.3, 2.0, 0.38, "neted"],
];
/** triunghiul albastru: [s, lateral, înălțimea pe stâncă]; pe arbori, lateralul e peste 100 */
const MARCAJE: Reteta["marcaje"] = [
  [40, 1.6], [120, 1.4], [246, 1.5], [420, 1.4], [562, 2.4, 1.6], [735, 2.1, 1.5], [904, 2.3, 1.9], [953, -2.4, 0.4], [1090, 1.3], [1234, 1.4], [1380, 101.6], [1500, 101.5], [1700, 101.5], [1822, 101.6], [1935, 2.5, 1.5], [2060, 101.6], [2190, 101.5], [2330, 101.5], [2450, 101.6], [2560, 101.5], [2733, 2.4, 1.5], [2900, 101.5], [3044, 101.6], [3150, 101.5],
  [3270, 101.5], [3420, 101.6], [3600, 101.6], [3760, 101.6], [3900, 101.5], [4030, 101.6], [4180, 101.7], [4330, 101.7], [4480, 101.8], [4632, 102.4], [4726, -102], [4800, 102.3], [4960, 102.8], [5080, 102.8],
];
const STALPI: Reteta["stalpi"] = [[1978, 1.9, [["Bușteni", "Jepii Mari", 0], ["Cantonul Jepi", "Jepii Mari", 3.1]]], [4658, 2.6, [["Cantonul Jepi", "Jepii Mari", 3.0], ["Cascada", "Urlătoarea", -1.5]]], [5104, 3.4, [["Cantonul Jepi", "Jepii Mari", 3.1], ["Cascada", "Urlătoarea", 3.1]]]];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Cantonul Jepi" }, { s: 42, nume: "Prin jnepeniș" }, { s: 262, nume: "Serpentina din jnepeni" }, { s: 364, nume: "Printre jnepeni, spre nord" }, { s: 540, nume: "Colțul de calcar" }, { s: 566, nume: "Versantul abrupt cu iarbă" }, { s: 608, nume: "Primul cablu" }, { s: 652, nume: "Cablul de pe versant" }, { s: 720, nume: "Colțul cu molizi" },
  { s: 732, nume: "Treptele cu cablu" }, { s: 778, nume: "Serpentina dintre larițe" }, { s: 836, nume: "Sub stânci" }, { s: 862, nume: "Cablul de sub stânci" }, { s: 898, nume: "Peretele mare cu cablu" }, { s: 922, nume: "Șaua cu stâlpul de fier" }, { s: 958, nume: "Poiana cu vedere spre Caraiman" }, { s: 1060, nume: "Prin ierburi înalte" }, { s: 1250, nume: "Coasta cu larițe" }, { s: 1456, nume: "Coborâre în serpentine" }, { s: 1630, nume: "Traversarea lungă" },
  { s: 1880, nume: "Sub pereții de conglomerat" }, { s: 2030, nume: "Colțul cu vedere spre Bușteni" }, { s: 2046, nume: "Coasta cu flori înalte" }, { s: 2370, nume: "Serpentinele din pădure" }, { s: 2540, nume: "Sub pereți, în pădure" }, { s: 2850, nume: "Spre Urlătoarea Mică" }, { s: 3016, nume: "Vâlcelul Urlătoarea Mică" }, { s: 3044, nume: "Făgetul de pe coastă" }, { s: 3576, nume: "Vâlcelul Comorilor" }, { s: 3600, nume: "Prin făget, spre nord" },
  { s: 4200, nume: "Printre brazi bătrâni" }, { s: 4626, nume: "Coliba de la drumul spre cascadă" }, { s: 4680, nume: "Canalul acoperit cu dale" }, { s: 4776, nume: "Poteca lată cu rădăcini" }, { s: 4892, nume: "Drumul forestier" }, { s: 5100, nume: "Bușteni" },
];
/** pereții pe care relieful de 30 m îi netezește: [s de la, până la, laterala piciorului, cât de înalt] */
const PERETI: Reteta["pereti"] = [
  [540, 572, 3.0, 6], [604, 634, 2.4, 4], [660, 677, 2.3, 4], [712, 727, 2.8, 5], [730, 746, 2.3, 6], [846, 886, 2.6, 8], [896, 920, 2.3, 15], [1880, 1902, 3, 7], [1924, 1946, 2.8, 9], [2004, 2026, 2.8, 8], [2576, 2598, 2.8, 8], [2622, 2644, 2.8, 7], [2722, 2744, 2.7, 9], [2766, 2790, 2.8, 8], [3386, 3408, 3, 7],
];
/** arborii de lângă potecă pe care harta coroanelor nu îi prinde: [s, lateral, înălțime] */
const ARBORI: Reteta["arbori"] = [
  [578, -7, 5], [603, -5, 6], [611, -4.2, 6], [621, -5, 7], [634, -9, 8], [712, -3.8, 7], [718, 5, 9], [722, -3.2, 10], [728, -4, 9], [733, -5, 11], [741, -4, 9], [748, -6, 10], [756, -5, 12], [764, -4, 9], [772, 4, 8], [738, -6, 9], [752, -8, 11], [760, -7, 12], [768, -6, 8], [774, 6, 10], [779, -4, 10], [784, 5, 9], [788, 4, 11], [790, -4, 11], [795, 5, 12], [797, -5, 9], [800, -3, 12], [806, -2.2, 14], [810, 5, 11], [813, -4, 12], [818, 4, 10], [821, 6, 12], [824, -5, 9], [828, 3.6, 11], [838, 4, 11], [844, -4, 10], [850, -5, 12], [858, -4, 13], [866, -3.4, 14], [872, -5, 13], [879, -3.6, 15], [886, -5, 14], [892, -3.4, 13], [898, -4.4, 14], [905, -5, 11], [926, 7, 12], [932, 6, 11], [940, 7, 12], [941, -4.2, 11], [964, 5, 7], [968, -4, 8], [975, 4, 9], [982, -5, 10],
];
const CODRU: Reteta["codru"] = [[62, 256, 5], [268, 356, 5], [368, 536, 5], [966, 1056, 2.5], [1062, 1246, 5], [1254, 1450, 4], [1456, 1626, 5], [1632, 1962, 5], [1990, 2022, 4], [2046, 2366, 5], [2370, 2536, 5], [2540, 3012, 6], [3046, 3574, 6], [3598, 4200, 6], [4200, 4884, 6], [4890, 5128, 3]];
const FETE: Reteta["fete"] = [
  [12, 38, -4, 4, "pamant", 0.7], [540, 566, -3, 4, "neted", 0.35], [604, 632, -2, 4, "grohotis", 0.35], [650, 680, -3, 3, "grohotis", 0.5], [898, 918, -3, 3, "grohotis", 0.4], [2782, 2806, 0, 8, "pamant", 0.9], [3016, 3036, -7, 9, "grohotis", 0.45], [3579, 3592, -20, 22, "grohotis", 1], [4776, 4884, -3, 5, "pamant", 0.6],
];
const PLANTE: Reteta["plante"] = [
  [60, 540, "feriga", 0.9, -5, 5], [90, 160, "zburatoare", 1.5, -5, 4], [180, 260, "zburatoare", 1.2, -6, 0], [264, 520, "brusture", 0.8, -4, 5], [740, 830, "feriga", 0.8, -5, 5], [776, 830, "zburatoare", 1.2, -4, 6], [850, 940, "brusture", 0.8, -4, 4],
  // ierburile înalte, dese, de pe toată coasta
  [955, 1060, "zburatoare", 1.4, -7, 7], [990, 1060, "brusture", 3, -6, 6], [1060, 1250, "brusture", 7, -6, 7], [1250, 1460, "brusture", 8, -5, 7], [1460, 1870, "brusture", 6.5, -6, 7], [1870, 2030, "brusture", 6, -5, 6], [2046, 2380, "brusture", 8, -6, 7],
  [1060, 2380, "feriga", 2.2, -8, 8], [1060, 1460, "zburatoare", 1, -8, 8], [2046, 2300, "zburatoare", 1.2, -8, 8], [2380, 2700, "feriga", 1.4, -7, 7], [2400, 2700, "brusture", 1.8, -7, 6], [2700, 3012, "brusture", 1.8, -7, 6], [2700, 3012, "feriga", 1.4, -8, 8], [3000, 3050, "brusture", 9, -8, 8], [3000, 3050, "zburatoare", 2, -8, 8],
  [3050, 3570, "feriga", 1.4, -8, 8], [3050, 3570, "brusture", 1.2, -8, 4], [3570, 3604, "brusture", 5, -8, 8], [3600, 4600, "feriga", 2.4, -8, 8], [3600, 4600, "brusture", 4.5, -8, 6], [4600, 4890, "brusture", 4.5, -7, 7], [4600, 4890, "feriga", 0.8, -9, 9], [4890, 5128, "brusture", 1.6, -9, 9],
];
const FIARE: Reteta["fiare"] = [];
const BUSTENI: Reteta["busteni"] = [
  [2990, 2.6, 30, 8, 0.2], [3180, 5, 80, 9, 0.2], [3320, -4.5, 60, 9, 0.2], [3700, 4.5, 100, 9, 0.22], [3850, -5, 70, 8, 0.2], [4060, 4.6, 40, 10, 0.24], [4180, 4, 25, 9, 0.26], [4430, 3.6, 75, 10, 0.26], [4452, -4, 60, 9, 0.24], [4598, 4.4, 80, 7, 0.34], [4706, 3.4, 8, 8, 0.36], [4742, 3.6, 20, 5, 0.45], [4752, -2.6, 12, 11, 0.2],
];
const CIOTURI: Reteta["cioturi"] = [[3260, 2.2, 0.28, 0.5], [3660, 1.8, 0.3, 0.55], [4010, -2.2, 0.32, 0.5], [4300, 2.4, 0.34, 0.6], [4560, 2.8, 0.34, 0.5]];
const RADACINI: Reteta["radacini"] = [[2700, 2840, 24], [3050, 3380, 60], [3440, 3560, 24], [3610, 4190, 100], [4200, 4590, 70], [4780, 4884, 70]];

const jepiiMari: Reteta = {
  faraArbori: [[193.4, 16.8, 0.6]], // crengile lor acopereau tot ecranul
  id: "jepii-mari", nume: "Jepii Mari", descriere: "Drumul Urlătorilor, de la Cantonul Jepi până în Bușteni",
  sensuri: [
    { nume: "Coborâre", verb: "Coboară", bucata: "De la Cantonul Jepi la Bușteni", capat: "Ai coborât tot traseul", rest: "Ai ajuns în Bușteni." },
    { nume: "Urcare", verb: "Urcă", bucata: "De la Bușteni la Cantonul Jepi", capat: "Ai urcat tot traseul", rest: "De la canton, triunghiul albastru duce mai departe pe platou." },
  ],
  video: "https://youtu.be/Ea_O0rPXWYs", autor: "magia muntelui", lungime: 5124, privire: [0.05, 0.12, 0.03], semn: { forma: "triunghi", culoare: "#1c66b8" }, rugina: true, jnepeni: -28, jnepenis: { inalt: 1.5, liber: 1.7 }, zareStanca: [-500, -1900, 1500], inierbat: 0.45, pamantNegru: [-160, -836],
  peste: [[2850, 58, 1.0, 11, 0.24, 2.2, "bustean"], [3262, 50, 1.7, 13, 0.2, 5, "bustean"], [4796, 82, 2.5, 16, 0.34, -0.6, "bustean"], [4836, 84, 3.1, 26, 0.36, 0.5, "teava"]],
  lumina: { piatra: 1, straturi: 0.4, pietris: 0.88, privireHau: 0.45, ceata: 0.00017, deJos: 0x74804e },
  refugii: [["canton", -465, 781, -564, 795], ["coliba", 1068, -1010, 1090, -1000]], piloni: [[950, -6.5, 17, 70]], dale: [[4690, 4764, 1.5]],
  avize: [[4640, 2.7, 1.9, ["Traseul Jepii Mari", "e închis iarna, cât e zăpadă:", "1 noiembrie – 30 aprilie", "ATENȚIE, AVALANȘE!"]]],
  iarba: [[-99, 20, 0.7, 0.01, 0], [30, 540, 1.1, 0.02, 0.05], [560, 730, 1.25, 0.015, 0], [920, 934, 0.7, 0.02, 0], [934, 1060, 1.5, 0.05, 0.02], [1060, 2370, 1.4, 0.04, 0.02]],
  ancore: ANCORE, bucati: BUCATI, lanturi: LANTURI, periculoase: PERICULOASE, hauri: HAURI, stanci: STANCI, marcaje: MARCAJE, stalpi: STALPI, locuri: LOCURI, pereti: PERETI, arbori: ARBORI, codru: CODRU,
  sus: [[-60, 256, 1], [264, 356, -1], [364, 772, 1], [778, 828, -1], [833, 958, 1], [1060, 1240, 1], [1254, 1452, -1], [1458, 1548, 1], [1632, 1812, -1], [1868, 2028, -1], [2044, 2366, 1], [2540, 2652, -1], [2708, 2846, -1], [2852, 3012, 1], [3046, 3574, 1], [3600, 5128, 1]],
  fete: FETE, plante: PLANTE, fiare: FIARE, scari: [], busteni: BUSTENI, cioturi: CIOTURI, radacini: RADACINI,
};
export default jepiiMari;
