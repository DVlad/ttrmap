// Ce s-a văzut în video, pe metri de la Vârful Omu (s = 0) la Telecabina Peștera, pe Culmea Doamnele. Secunda din video ↔ metrul din potecă e
// potrivită pe ce se vede și pe hartă: Bucura Dumbravă, Găvanele, Vârful Doamnele, hornurile din stânga, puntea, cele două bălți.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale; pe unde e creastă, partea „muntelui” e cea scrisă în `sus`.
import type { Reteta } from "../reteta";

/** [secunda din video, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [
  [9, 0], [34, 12], [112, 150], [160, 215], [262, 262], [282, 280], [392, 440], [425, 520], [470, 590], [512, 600], [602, 690], [662, 750], [712, 800], [744, 830], [864, 960], [960, 1060], [1008, 1130], [1130, 1290], [1290, 1540], [1325, 1585], [1345, 1596], [1424, 1652], [1476, 1690], [1540, 1790], [1590, 1890],
  [1640, 2000], [1704, 2130], [1990, 2760], [2045, 2868], [2110, 3000], [2192, 3160], [2257, 3300], [2377, 3556], [2440, 3672], [2490, 3784], [2533, 3900], [2600, 3980], [2752, 4180], [2805, 4262], [2902, 4350], [2945, 4405], [2972, 4440], [3040, 4474], [3072, 4500], [3155, 4571], [3185, 4598], [3262, 4664], [3352, 4742], [3392, 4790],
  [3462, 4838], [3552, 4917], [3672, 5022], [3722, 5066], [3772, 5108], [3790, 5130], [3908, 5330], [3935, 5408], [4069, 5620], [4170, 5740], [4240, 5830], [4298, 5880], [4335, 5906], [4350, 5925], [4392, 5990], [4422, 6068], [4467, 6130], [4542, 6250], [4662, 6492], [4692, 6590], [4752, 6660], [4882, 6860], [4963, 6960], [5010, 7028], [5024, 7100],
];
/** felul potecii pe bucăți */
const BUCATI: Reteta["bucati"] = [
  // pământul bătut și pietrele din jurul cabanei
  { de: -20, lat: 4.5, pietris: 0.45, bolovani: 0.35, stanca: 0.05, mal: 0, verde: 0.15 },
  { de: 45, lat: 1.7, pietris: 0.3, bolovani: 0.6, stanca: 0.05, mal: 0.3, verde: 0.1 },
  // muchia spre Bucura Dumbravă: pietriș și iarbă rară (3:00–5:00)
  { de: 215, lat: 2.6, pietris: 0.7, bolovani: 0.6, stanca: 0.1, mal: 0, verde: 0.35 },
  { de: 300, lat: 1.3, pietris: 0.33, bolovani: 0.9, stanca: 0.05, mal: 0.3, verde: 0.35 },
  // banda roșie, lată, cu pietriș (6:30–7:10)
  { de: 420, lat: 1.8, pietris: 0.7, bolovani: 0.7, stanca: 0, mal: 0.3, verde: 0 },
  // pe Găvanele și pe creastă, fără potecă bătută (7:40–12:00)
  { de: 545, lat: 1.2, pietris: 0.28, bolovani: 0.8, stanca: 0.15, mal: 0.1, verde: 0.6 },
  { de: 610, lat: 1.6, pietris: 0.25, bolovani: 0.7, stanca: 0, mal: 0, verde: 0.8 },
  { de: 680, lat: 1.1, pietris: 0.19, bolovani: 0.5, stanca: 0.3, mal: 0.4, verde: 0 },
  { de: 702, lat: 1.4, pietris: 0.19, bolovani: 0.5, stanca: 0, mal: 0, verde: 0.85 },
  // firul de pământ de pe versant (12:10–16:10)
  { de: 815, lat: 0.9, pietris: 0.17, bolovani: 0.3, stanca: 0, mal: 0.4, verde: 0.15 },
  { de: 965, lat: 0.9, pietris: 0.25, bolovani: 0.7, stanca: 0.05, mal: 0.4, verde: 0.1 },
  // brâul cu pietriș, îngust, tăiat în versant (16:40–21:10)
  { de: 1085, lat: 1.0, pietris: 0.85, bolovani: 0.5, stanca: 0, mal: 0.7, verde: 0 },
  { de: 1165, lat: 0.95, pietris: 0.17, bolovani: 0.35, stanca: 0, mal: 0.6, verde: 0 },
  { de: 1290, lat: 0.9, pietris: 0.33, bolovani: 0.6, stanca: 0, mal: 0.6, verde: 0 },
  { de: 1522, lat: 0.9, pietris: 0.1, bolovani: 0.03, stanca: 0, mal: 0.2, verde: 0 },
  { de: 1582, lat: 1.5, pietris: 0.41, bolovani: 0.7, stanca: 0, mal: 0.1, verde: 0.3 },
  // muchia de la sud de Vârful Doamnele: pajiște cu pietriș, fără potecă (24:30–33:00)
  { de: 1690, lat: 1.3, pietris: 0.15, bolovani: 0.5, stanca: 0, mal: 0, verde: 0.9 },
  { de: 2060, lat: 1.2, pietris: 0.1, bolovani: 0.45, stanca: 0, mal: 0, verde: 0.97 },
  { de: 2700, lat: 1.2, pietris: 0.15, bolovani: 0.7, stanca: 0.05, mal: 0, verde: 0.9 },
  // punctul roșu: fir de pământ prin iarbă
  { de: 2870, lat: 1.2, pietris: 0.19, bolovani: 0.3, stanca: 0, mal: 0.3, verde: 0.35 },
  { de: 3420, lat: 1.0, pietris: 0.22, bolovani: 0.4, stanca: 0, mal: 0.4, verde: 0.2 },
  { de: 4010, lat: 1.0, pietris: 0.14, bolovani: 0.3, stanca: 0, mal: 0.4, verde: 0.35 },
  { de: 4270, lat: 1.1, pietris: 0.28, bolovani: 0.9, stanca: 0.2, mal: 0.4, verde: 0.1 },
  // colțul cu perete și iarba abruptă de sub el (50:00–54:00)
  { de: 4440, lat: 0.75, pietris: 0.19, bolovani: 0.4, stanca: 0.1, mal: 0.6, verde: 0.1 },
  { de: 4520, lat: 0.8, pietris: 0.17, bolovani: 0.6, stanca: 0.1, mal: 0.5, verde: 0.35 },
  { de: 4620, lat: 1.0, pietris: 0.17, bolovani: 0.4, stanca: 0, mal: 0.4, verde: 0.4 },
  { de: 4710, lat: 0.9, pietris: 0.25, bolovani: 0.7, stanca: 0.1, mal: 0.5, verde: 0.1 },
  // treptele de stâncă de pe picior, coborâte cu mâna (59:00–61:30)
  { de: 4845, lat: 1.0, pietris: 0.28, bolovani: 0.9, stanca: 0.35, mal: 0.4, verde: 0.1 },
  { de: 4925, lat: 0.95, pietris: 0.28, bolovani: 1, stanca: 0.5, mal: 0.4, verde: 0 },
  { de: 5032, lat: 1.0, pietris: 0.85, bolovani: 0.8, stanca: 0.1, mal: 0.6, verde: 0 },
  // înapoi pe versant, prin iarba verde (63:00–68:00)
  { de: 5095, lat: 0.9, pietris: 0.14, bolovani: 0.3, stanca: 0, mal: 0.5, verde: 0.25 },
  { de: 5420, lat: 0.9, pietris: 0.11, bolovani: 0.2, stanca: 0, mal: 0.6, verde: 0.2 },
  { de: 5630, lat: 1.3, pietris: 0.08, bolovani: 0.2, stanca: 0, mal: 0.2, verde: 0.5 },
  { de: 5830, lat: 1.5, pietris: 0.19, bolovani: 0.6, stanca: 0.05, mal: 0.3, verde: 0.15 },
  // drumul de piatră de după punte
  { de: 5920, lat: 3.4, pietris: 1.0, bolovani: 0.35, stanca: 0, mal: 0.3, verde: 0 },
  { de: 5990, lat: 1.2, pietris: 0.14, bolovani: 0.3, stanca: 0, mal: 0.2, verde: 0.4 },
  { de: 6215, lat: 1.6, pietris: 0.11, bolovani: 0.2, stanca: 0, mal: 0.7, verde: 0 },
  { de: 6275, lat: 1.7, pietris: 0.08, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.75 },
  { de: 6540, lat: 1.3, pietris: 0.19, bolovani: 0.6, stanca: 0.05, mal: 0.3, verde: 0.35 },
  { de: 6660, lat: 1.0, pietris: 0.11, bolovani: 0.3, stanca: 0, mal: 0.3, verde: 0.2 },
  // drumul de care de la marginea pădurii, până la telecabină
  { de: 6935, lat: 2.8, pietris: 0.19, bolovani: 0.2, stanca: 0, mal: 0.1, verde: 0.5 },
  { de: 7040, lat: 1.3, pietris: 0.06, bolovani: 0.1, stanca: 0, mal: 0, verde: 0.85 },
];
/** stâncile pe lângă care se trece: [s, lateral, lat, înalt, lung, cât intră în pământ] */
const STANCI: Reteta["stanci"] = [
  // bolovanii mari, rotunjiți, din fața cabanei (0:09–0:20)
  [-9, 3.6, 2.2, 1.9, 2.4, 0.3], [-12.5, 5.2, 1.7, 1.3, 2, 0.35], [-15, 3.4, 2, 1.6, 2.4, 0.32], [-17, 6.5, 1.8, 1.3, 2, 0.35], [-11, -3.4, 1.8, 1.3, 2.2, 0.35], [-18, -3, 2, 1.5, 2.4, 0.35], [-6, 5.8, 0.9, 0.6, 1.2, 0.38], [16, 9, 1.4, 1, 1.8, 0.38], [-2, -5, 1.4, 0.9, 1.8, 0.4], [18, -4.5, 1.6, 1, 2, 0.4], [30, 5, 1.3, 0.8, 1.6, 0.4], [44, -3.2, 1.1, 0.7, 1.4, 0.4],
  [96, 2.4, 1, 0.6, 1.4, 0.42], [128, -2.6, 1.3, 0.8, 1.6, 0.42], [174, 4, 1.8, 1.1, 2.4, 0.4], [226, 5.5, 2, 1.4, 3, 0.4], [234, 7, 2.6, 1.9, 3.4, 0.4], [298, 3.4, 1.4, 0.9, 2, 0.42], [318, 2.6, 1.2, 0.8, 1.6, 0.42], [345, 2.8, 1.6, 1, 2, 0.42], [352, 4, 1.4, 0.8, 1.8, 0.42], [392, -2.6, 1.2, 0.7, 1.6, 0.42],
  // masa de stâncă a Găvanelelor, în stânga și în dreapta potecii (7:05–7:50), și colțul întunecat de pe creastă (11:48)
  [549, -14, 11, 9, 10, 0.52], [553, -22, 12, 10, 11, 0.52], [557, -9, 8, 6.5, 9, 0.54], [566, -18, 13, 8, 14, 0.54], [578, 10, 8, 6, 10, 0.52], [586, 15, 9, 7, 11, 0.52],
  [862, 25, 9, 7, 12, 0.62], [853, 30, 10, 8, 11, 0.6], [871, 31, 11, 9, 13, 0.48], [881, 27, 8, 6, 9, 0.5], [860, 35, 12, 11, 13, 0.46], [874, 40, 12, 10, 12, 0.48], [848, 23, 5, 4, 6.5, 0.85],
  // creasta: pietre în stânga și în dreapta, pământul roșcat dintre ele (10:02)
  [566, 3.4, 2, 1.4, 3, 0.4], [574, 4.4, 2.6, 1.8, 4, 0.4], [650, 3, 1.4, 0.8, 2.4, 0.42], [662, 4.4, 1.8, 1.1, 3, 0.42], [684, 1.5, 1.2, 0.8, 2.4, 0.42], [688, -1.6, 1.4, 1, 2.8, 0.42], [692, 1.6, 1.5, 0.9, 3, 0.42], [696, -1.5, 1.1, 0.7, 2, 0.42], [700, 1.7, 1, 0.6, 1.6, 0.42], [724, -4, 1.6, 0.9, 3, 0.42], [742, 3.6, 1.6, 1, 2.6, 0.42],
  // lespezile și stâncile albe de deasupra potecii (13:00–15:30)
  [884, 6, 1.4, 0.7, 2.8, 0.42], [902, 9, 1.8, 0.9, 5, 0.42], [921, 4.5, 1.2, 0.6, 2, 0.42], [940, 11, 2.2, 1.2, 6, 0.42], [958, 7.5, 1.6, 0.8, 4, 0.42], [983, 4.4, 1.6, 1.3, 2.2, 0.4], [988, 6.5, 2, 1.7, 2.6, 0.4], [992, 9.5, 2.6, 2.4, 3.4, 0.38], [997, 4.8, 1, 0.6, 1.4, 0.42], [1003, 12, 3.2, 3, 4.4, 0.38], [1012, 8, 1.4, 0.8, 2, 0.42], [1030, 6, 1.2, 0.6, 3, 0.42], [1078, 5.4, 1.5, 1, 2.2, 0.4], [1090, 7.4, 1.4, 0.9, 2, 0.4],
  [1138, 5, 1, 0.6, 1.4, 0.42], [1208, 2.4, 0.9, 0.5, 1.2, 0.42], [1300, 2.6, 1, 0.6, 1.4, 0.42], [1410, 2.4, 1.1, 0.7, 1.6, 0.42], [1498, 2.8, 1.2, 0.8, 1.8, 0.42], [1604, 3, 1.4, 0.8, 2, 0.42], [1640, 3.4, 1.3, 0.8, 1.8, 0.42],
  // pe muchie
  [2026, -2.4, 1.6, 1.1, 2.6, 0.4], [2031, -3.4, 2, 1.4, 3, 0.4], [2036, -2.2, 1.2, 0.8, 1.8, 0.42], [2752, 1.6, 1.2, 0.3, 2.2, 0.5], [2759, -1.8, 1.5, 0.35, 2.4, 0.5], [2766, 1.7, 1.4, 0.35, 2, 0.5],
  // pietrele de pe buza hornurilor (40:46)
  [3673, -3.4, 1.2, 0.7, 1.6, 0.42], [3680, -3.8, 0.8, 0.5, 1, 0.42], [3786, -4, 1, 0.6, 1.4, 0.42],
  // stâncile dintre jnepeni (48:00–49:00)
  [4322, 4.5, 2.8, 2.4, 3.4, 0.38], [4331, 2.8, 2, 1.7, 2.8, 0.38], [4345, 2.6, 2.2, 2.4, 3, 0.36], [4351, 3.2, 2.8, 3, 3.4, 0.34], [4350, -2.4, 1.9, 1.3, 2.6, 0.4], [4356, -4.6, 2.4, 1.9, 3, 0.38], [4358, 2.5, 2.1, 2, 2.8, 0.36], [4364, -2.3, 1.6, 1.2, 2.2, 0.4], [4374, 3.4, 3.2, 3.2, 3.6, 0.34], [4380, 2.5, 1.7, 1.2, 2.3, 0.4], [4388, -2.4, 1.5, 1.1, 2, 0.4],
  // stâncile mari de conglomerat de sub colț, în stânga (52:30–53:10)
  [4471, 4.6, 4.2, 6, 6, 0.36, "conglomerat"], [4479, 5, 5, 7.4, 8, 0.34, "conglomerat"], [4488, 4.6, 4.4, 6.6, 7, 0.36, "conglomerat"], [4497, 4.2, 4, 5.6, 7, 0.36, "conglomerat"],
  [4561, 4.4, 4, 5.5, 5, 0.36, "conglomerat"], [4568, 5.4, 5.4, 8.5, 6, 0.32, "conglomerat"], [4576, 5, 4.6, 7, 5.4, 0.34, "conglomerat"], [4588, 5.6, 5, 7, 6, 0.34, "conglomerat"], [4598, 5.4, 5, 8, 5.4, 0.32, "conglomerat"], [4606, 4, 2.4, 3, 3, 0.4, "conglomerat"], [4666, 2.8, 2.6, 1.9, 3.4, 0.36, "conglomerat"], [4670, 3.4, 1.4, 1, 1.8, 0.4, "conglomerat"],
  [4722, 1.9, 1.1, 0.7, 1.6, 0.42], [4735, 2.2, 1.3, 0.9, 1.9, 0.42], [4751, 2, 1, 0.6, 1.5, 0.42], [4764, 2.4, 1.4, 1, 2, 0.42],
  // piciorul cu stânci: treptele (57:50–61:20)
  [4846, 2.2, 1.7, 1.3, 2.6, 0.4], [4853, -2, 1.5, 1, 2.2, 0.4], [4862, 2.4, 1.9, 1.5, 3, 0.4], [4880, -2.2, 1.6, 1.1, 2.6, 0.4], [4897, 2, 1.4, 1, 2, 0.4], [4916, 2, 1.7, 1.5, 2.4, 0.38], [4924, -1.9, 1.5, 1.1, 2.2, 0.4], [4934, 1.9, 1.7, 1.6, 2.4, 0.38], [4944, 2.2, 1.9, 1.7, 2.8, 0.38], [4955, -1.9, 1.5, 1.2, 2.2, 0.4], [4967, 1.9, 1.7, 1.4, 2.4, 0.38], [4980, 2.1, 1.8, 1.5, 2.6, 0.38], [4990, -1.9, 1.4, 1, 2, 0.4], [5003, 2, 1.8, 1.6, 2.4, 0.38], [5016, 2, 1.5, 1.2, 2.2, 0.4], [5025, -1.8, 1.2, 0.9, 1.8, 0.4],
  [5052, 1.9, 1.1, 0.7, 1.5, 0.42], [5088, 2.2, 1.2, 0.8, 1.7, 0.42],
  // bolovanii de la punte (71:10–72:14)
  [5852, -2.4, 1.6, 1.1, 2.2, 0.4, "conglomerat"], [5862, 2.6, 2, 1.5, 2.6, 0.38, "conglomerat"], [5872, -2.6, 1.5, 1, 2, 0.4, "conglomerat"], [5884, 3, 1.8, 1.2, 2.4, 0.4, "conglomerat"], [5893, 2.5, 2.1, 1.9, 2.4, 0.36, "conglomerat"], [5916, 2.7, 2, 1.6, 2.6, 0.38, "conglomerat"], [5921, 4.6, 1.6, 1.1, 2, 0.4, "conglomerat"],
  // colțul ascuțit (74:27) și pietrele de la a doua baltă și de deasupra pădurii (77:30–78:40)
  [6128, -4.6, 1.8, 2.1, 2.2, 0.34], [6133, -5.6, 1.2, 0.9, 1.6, 0.4], [6040, 6, 1.4, 0.8, 2, 0.42], [6466, -5, 1.2, 0.7, 1.6, 0.42], [6474, -8, 1.8, 0.9, 2.4, 0.42], [6440, 4.5, 1.4, 0.7, 1.8, 0.42], [6582, 2.6, 1.6, 1.1, 2.2, 0.4], [6592, 3.4, 2, 1.5, 2.6, 0.4], [6603, -2.4, 1.3, 0.8, 1.8, 0.4], [6616, 2.4, 1.4, 0.9, 1.8, 0.4], [7034, -5, 0.5, 0.25, 0.7, 0.45],
];
/** stânci înalte: zidurile albe de deasupra potecii și turnurile lor */
const TURNURI: Reteta["turnuri"] = [
  [1000, 46, 12, 8, 7, 0.3, "colt"], [1014, 56, 16, 10, 10, 0.2, "colt"], [1031, 60, 24, 12, 14, 0.12, "colt"], [1054, 60, 16, 10, 10, 0.2, "colt"], [1072, 44, 8, 7, 12, 0.16, "colt"], [1081, 45, 7, 7, 13, 0.14, "colt"], [1112, 66, 26, 10, 11, 0.2, "colt"],
];
/** hăurile: [de la, până la, cât de aproape de potecă e buza, cât cade, cât de drept, câtă stâncă] */
const HAURI: Reteta["hauri"] = [
  // versantul de zăpadă de sub Doamnele și muchia de la sud de vârf
  [1505, 1590, 0.7, 42, 0.95, 0.03, "brau"],
  [1735, 1985, 2.4, 46, 1.2, 0.05, "brau"], [1985, 2070, 2.4, 30, 1.0, 0.03, "brau"],
  // colțul: poteca pe un prag de iarbă, cu peretele în stânga și hăul în dreapta (50:22–51:05)
  [4456, 4484, 0.6, 13, 1.9, 0.2, "brau"], [4474, 4508, 0.5, 18, 2.0, 0.22, "brau"], [4498, 4536, 0.6, 21, 1.7, 0.12, "brau"], [4526, 4582, 1.0, 25, 1.25, 0.06, "brau"], [4574, 4606, 1.4, 30, 1.0, 0.05, "brau"],
  // piciorul cu trepte și panta de grohotiș
  [4668, 4860, 1.6, 40, 0.95, 0.06, "brau"], [4945, 5072, 1.5, 38, 1.05, 0.2, "brau"],
];
/** cele cinci hornuri din stânga (39:35–43:20): cap de iarbă și grohotiș, apoi văi în V între pereți de calcar; [t, w] = metri în josul hornului și la dreapta axei lui */
const HORNURI: Reteta["hornuri"] = [
  // 39:42: dâmb de stâncă în stânga, perete înalt în dreapta, zăpadă în gâtul dintre ele
  { s: 3557, lateral: -2.6, spre: -0.12, expus: [3548, 3566], fund: [[-1.4, 0], [0, -0.9], [3, -2.9], [6, -5.2], [10, -8.4], [14, -10.7], [18, -12.2], [22, -13.5], [26, -15], [32, -26], [42, -39], [55, -50], [75, -64], [100, -87]],
    stanga: [[4, -10.7, 0], [9, -8.4, 1], [14, -7.6, 2], [20, -6.2, 2.6, 0.3], [26, -5.8, 2.4, 0.5], [31, -7.2, 1.6, 0.4], [34.5, -11.7, 0.7], [37.5, -18.2, -2.5], [39.5, -26.2, -6.5], [41, -35.2, -11]],
    dreapta: [[6, 10.7, 1], [10, 8.6, 2.6], [15, 7.6, 4.4, 0.3], [20, 6.4, 5.6, 0.6], [26, 6, 6, 0.8], [32, 7, 5, 0.6], [35.5, 11.5, 2.5], [38.5, 18, -2.5], [40.5, 26, -6.5], [42, 35, -11]],
    zapada: [[12, 27, -2.2, 1.8, 0.5]], jnepeni: [[12, -11, 1], [20, -9, 1.2], [23, -11, 1.1], [7, -5, 0.8]] },
  // 40:36–40:56: turnul cu buza ieșită în stânga, peretele zgrunțuros în dreapta
  { s: 3672, lateral: -2.4, spre: 0.05, expus: [3664, 3682], fund: [[-1.4, 0], [0, -0.9], [3, -2.9], [6, -5.2], [10, -8.4], [14, -10.7], [18, -12.2], [22, -13.5], [26, -15], [32, -26], [42, -39], [55, -50], [75, -64], [100, -87]],
    stanga: [[4, -11.2, 0], [9, -9.2, 0.8], [14, -9, 1], [18, -7.8, 2, 0.6], [22, -6.6, 4.4, 1.7], [27, -6.2, 4.8, 1.9], [31, -8, 4.2, 1.7], [34.5, -12.5, 2.1], [37.5, -19, -2.5], [39.5, -27, -6.5], [41, -36, -11]],
    dreapta: [[5, 10.2, 0.4], [9, 8.2, 2], [14, 7.4, 3.2, 0.5], [20, 6.4, 3.8, 0.9], [26, 6.6, 3.4, 0.7], [31, 8.6, 2.4, 0.3], [34.5, 13.1, 1.1], [37.5, 19.6, -2.5], [39.5, 27.6, -6.5], [41, 36.6, -11]],
    jnepeni: [[3.5, 3, 1], [12, 9.5, 1.1], [25, 10, 1.1]] },
  // 41:32: stâlpul de calcar din stânga, cu jneapănul de lângă el; în dreapta coastă cu jnepeni, stâncă doar spre fund
  { s: 3784, lateral: -2.4, spre: 0, expus: [3774, 3794], fund: [[-1.4, 0], [0, -0.9], [3, -2.9], [6, -5.2], [10, -8.4], [14, -10.7], [18, -12.2], [22, -13.5], [26, -15], [32, -26], [42, -39], [55, -50], [75, -64], [100, -87]],
    stanga: [[4, -11.2, 0.4], [9, -8.6, 1.8], [14, -8, 3, 0.3], [19, -6.8, 4, 0.8], [25, -6, 4.4, 1.1], [30, -6.6, 3, 0.7], [33.5, -11.1, 1.5], [36.5, -17.6, -2.5], [38.5, -25.6, -6.5], [40, -34.6, -11]],
    dreapta: [[4.5, 13.5, 0], [9, 11.4, 0.4], [14, 9.8, 1.4], [20, 7.4, 2.2, 0.3], [26, 6.6, 2.4, 0.5], [31, 8, 1.6, 0.3], [34.5, 12.5, 0.7], [37.5, 19, -2.5], [39.5, 27, -6.5], [41, 36, -11]],
    jnepeni: [[9, -9.8, 1.3], [15, 11, 1.1], [19, 10, 1.2], [22, 9, 1.1], [26, 9.5, 1.2]] },
  // 42:04–42:22: peretele din dreapta se vede de departe, cu pana de zăpadă la picior
  { s: 3896, lateral: -2.6, spre: 0.1, expus: [3886, 3908], fund: [[-1.4, 0], [0, -0.8], [3, -2.6], [6, -4.6], [10, -7.2], [14, -9.2], [18, -10.8], [22, -12.2], [26, -13.8], [34, -26], [44, -36], [56, -46], [75, -59], [100, -81]],
    stanga: [[6, -11.7, 0], [11, -10.6, 0.4], [16, -8.6, 0.8], [22, -7.4, 0.8, 0.3], [28, -7.4, 0.2, 0.3], [31.5, -11.9, -0.1], [34.5, -18.4, -2.5], [36.5, -26.4, -6.5], [38, -35.4, -11]],
    dreapta: [[4, 9.8, 0.6], [8, 8.4, 1.6], [13, 8.6, 2.2, 0.4], [19, 7.6, 2.4, 0.7], [25, 7.2, 2.2, 0.8], [30, 8.4, 1.4, 0.5], [33.5, 12.9, 0.6], [36.5, 19.4, -2.5], [38.5, 27.4, -6.5], [40, 36.4, -11]],
    zapada: [[4.5, 27, -1.4, 7, 0.7]], jnepeni: [[5, 11, 0.9], [14, -11, 1], [24, 9.5, 1.1]] },
  // 43:10–43:20: limba mare de zăpadă care umple capul hornului
  { s: 3978, lateral: -2.6, spre: 0, expus: [3966, 3992], fund: [[-1.4, 0], [0, -0.8], [3, -2.6], [6, -4.6], [10, -7.2], [14, -9.2], [18, -10.8], [22, -12.2], [26, -13.8], [34, -26], [44, -36], [56, -46], [75, -59], [100, -81]],
    stanga: [[4, -11.7, 0.4], [8, -9.8, 1.6], [13, -9.6, 2.8, 0.4], [19, -8.2, 3.2, 0.8], [25, -7.2, 2.8, 0.9], [30, -8.2, 1.6, 0.5], [33.5, -12.7, 0.7], [36.5, -19.2, -2.5], [38.5, -27.2, -6.5], [40, -36.2, -11]],
    dreapta: [[3, 13, 0], [6, 10.8, 0.4], [9.5, 9.4, 1.4], [14, 9.2, 2, 0.4], [20, 8, 2, 0.6], [26, 7.4, 1.6, 0.6], [31, 9, 0.8, 0.3], [34.5, 13.5, 0.2], [37.5, 20, -2.5], [39.5, 28, -6.5], [41, 37, -11]],
    zapada: [[2.6, 26, -6.8, 5, 0.9]], jnepeni: [[4, 10.5, 1], [16, 11, 1.2], [15, -11, 1]] },
];
/** peretele de conglomerat din stânga, pe lângă care se trece cu mâna pe el (51:02–51:20) */
const ZIDURI: Reteta["ziduri"] = [{ fel: "conglomerat", puncte: [[4500, 3.4, 1.6], [4505, 1.9, 2.8], [4511, 1.45, 3.4, 0.25], [4518, 1.4, 3.7, 0.35], [4525, 1.45, 3.2, 0.2], [4530, 1.9, 2.2], [4535, 3.4, 0.9]] }];
const FETE: Reteta["fete"] = [
  // zăpada din video: petice, limbi și cornișe
  [58, 84, -12, -3, "zapada", 1], [140, 205, -24, -2.4, "zapada", 1], [184, 212, -8, 4, "zapada", 1], [205, 262, -24, -3, "zapada", 1], [486, 536, -18, -5, "zapada", 1], [735, 762, -22, -9, "zapada", 1], [772, 824, -17, -3.5, "zapada", 1], [844, 884, 15, 24, "zapada", 1], [1062, 1090, 7, 21, "zapada", 1], [1050, 1064, 14, 22, "zapada", 0.8],
  [1128, 1147, -19, -14, "zapada", 0.75], [1143, 1166, -16, -12, "zapada", 0.75], [1330, 1370, -22, -13, "zapada", 0.8], [1530, 1577, -22, 7, "zapada", 1], [1758, 1782, -14, -2.6, "zapada", 1], [1884, 1962, -16, -2.4, "zapada", 1], [2200, 2222, 5, 14, "zapada", 0.8],
  // pietriș, pământ gol
  [-20, 60, -10, 16, "pamant", 0.55], [215, 300, -4, 5, "grohotis", 0.45], [590, 612, -6, 6, "grohotis", 0.4], [680, 702, -1.4, 1.4, "pamant", 0.8], [1064, 1130, 2, 14, "grohotis", 0.4], [1604, 1700, -7, 7, "grohotis", 0.45], [1745, 1890, 0.5, 9, "grohotis", 0.4], [2060, 2700, -9, 9, "grohotis", 0.42], [2740, 2780, -3, 3, "grohotis", 0.5], [5036, 5076, -5, 4, "grohotis", 0.6], [5590, 5624, 0.6, 3.4, "pamant", 0.4], [5665, 5700, -4, 4, "pamant", 0.55], [5908, 5934, -5, 5, "grohotis", 0.5], [5880, 5899, -12, 9, "grohotis", 0.35], [6235, 6275, -4, 3, "pamant", 0.7],
];
/** stâlpii vopsiți alb cu negru, după locul lor din video */
const JALOANE: Reteta["jaloane"] = [
  [163, 2.2, 2.6], [440, -2.4, 2.6], [540, 5, 2.6], [830, -1.8, 2.6], [960, -1.7, 2.6], [1000, -1.8, 2.6], [1160, -1.6, 2.7], [1194, -1.5, 2.8], [1305, -1.6, 2.6], [1361, -1.6, 2.6], [1455, -1.6, 2.6], [1598, 2.2, 2.6], [3003, 1.8, 2.6], [3160, -1.8, 2.6], [3300, 1.8, 2.6], [3620, 2, 2.6], [3928, 2, 2.6], [4008, 1.8, 2.6], [4180, 1.8, 2.6], [4249, -1.8, 2.6],
  [4441, 2.2, 2.6], [4790, -1.6, 2.6], [4838, 1.8, 2.6], [5108, -2, 2.6], [5136, 1.8, 2.6], [5268, 1.7, 2.6], [5330, 1.8, 2.6], [5512, -1.8, 2.6], [5829, -2, 2.6],
];
/** semnul pictat pe pietre: banda roșie până la Doamnele, apoi punctul roșu */
const MARCAJE: Reteta["marcaje"] = [[120, 1.6], [470, 1.9], [905, 1.6], [1035, 1.5], [1240, 1.4], [1420, 1.5], [2960, 1.6], [3230, 1.5], [3480, 1.5], [3730, 1.6], [4090, 1.5], [4300, 1.6], [4937, 1.35], [4700, 1.5], [5240, 1.5], [5520, 1.4], [5780, 1.8]];
const STALPI: Reteta["stalpi"] = [
  [9, -4.2, [["Șaua Bătrâna", "bandă roșie", 0.1], ["Bușteni", "Valea Cerbului", 2.6], ["Babele", "bandă galbenă", 1.8]]],
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Cabana de la Vârful Omu" }, { s: 45, nume: "Pe muchie, spre Bucura Dumbravă" }, { s: 176, nume: "Peticul de zăpadă" }, { s: 230, nume: "Vârful Bucura Dumbravă" }, { s: 300, nume: "Coborârea spre șa" }, { s: 440, nume: "Șaua dinaintea Găvanelelor" }, { s: 550, nume: "Vârful Găvanele" }, { s: 610, nume: "Pe creastă, spre vest" },
  { s: 680, nume: "Pietrele cu pământ roșcat" }, { s: 815, nume: "Înapoi pe banda roșie" }, { s: 960, nume: "Pe sub stâncile albe" }, { s: 1090, nume: "Brâul cu pietriș" }, { s: 1290, nume: "Poteca de pe versant" }, { s: 1528, nume: "Zăpada de pe potecă" }, { s: 1590, nume: "Sub Vârful Doamnele" }, { s: 1645, nume: "Vârful Doamnele" },
  { s: 1690, nume: "Muchia de la sud de vârf" }, { s: 1985, nume: "Coborârea pe muchie" }, { s: 2130, nume: "Culmea Doamnele, platoul de sus" }, { s: 2700, nume: "Lespezile" }, { s: 2868, nume: "Punctul roșu" }, { s: 3420, nume: "Spre hornuri" }, { s: 3545, nume: "Hornurile din stânga" }, { s: 4000, nume: "Coborârea prin iarbă" },
  { s: 4262, nume: "Primii jnepeni" }, { s: 4340, nume: "Printre stânci" }, { s: 4440, nume: "Colțul cu perete" }, { s: 4516, nume: "Iarba abruptă" }, { s: 4560, nume: "Stâncile de conglomerat" }, { s: 4620, nume: "Piciorul de iarbă" }, { s: 4845, nume: "Creasta cu stânci" }, { s: 4917, nume: "Treptele de stâncă" }, { s: 5032, nume: "Panta cu grohotiș" }, { s: 5100, nume: "Capătul piciorului" },
  { s: 5130, nume: "Traversarea spre nord" }, { s: 5400, nume: "Pajiștea cu ștevii" }, { s: 5630, nume: "Pajiștea de pe vale" }, { s: 5830, nume: "Spre punte" }, { s: 5890, nume: "Puntea peste Ialomița" }, { s: 5920, nume: "Drumul de piatră" }, { s: 5990, nume: "Prima baltă" }, { s: 6110, nume: "Pajiștea" }, { s: 6440, nume: "A doua baltă" },
  { s: 6560, nume: "Primii molizi" }, { s: 6660, nume: "Prin pădurea tânără" }, { s: 6935, nume: "Drumul de la marginea pădurii" }, { s: 7060, nume: "Telecabina Peștera" },
];

/** tufele de jneapăn de lângă potecă, după video: [s, lateral, înălțime] */
const ARBORI: Reteta["arbori"] = [
  [3549, -3.4, 0.8], [3684, -4.2, 1.2], [3770, -9, 1], [3799, -5, 1.1], [3878, -7, 1], [4177, -8, 1.1], [4172, -11, 1.2], [4222, -5, 1.6], [4218, -7, 1.7], [4240, -8, 1.1], [4262, 5, 1], [4272, -4, 1], [4284, -8, 1.2], [4296, -7, 1.4], [4304, -4.2, 1.7], [4308, -6, 1.8], [4313, -4.6, 1.7], [4317, -7, 1.6], [4311, 7, 1.5], [4330, -5, 1.3],
  [4338, -5, 1.6], [4344, -6, 1.7], [4349, -7, 1.6], [4356, -8, 1.6], [4362, 6, 1.4], [4368, -5, 1.5], [4374, -4.4, 1.6], [4381, -4, 1.6], [4387, -5, 1.7], [4393, -3.6, 1.7], [4397, 3.2, 2.2], [4401, 4, 2.4], [4400, -3, 1.8], [4406, -3.4, 1.8], [4409, 3, 2], [4416, -3, 1.6], [4420, 3.4, 1.7], [4424, -4, 1.6], [4430, 4, 1.6], [4434, -4, 1.5],
  [4552, 4, 1.4], [4556, -4, 1.1], [4611, -4, 1.1], [4630, 5, 1.2], [4700, 5, 1.3], [4712, -5, 1.2], [4780, 6, 1.2], [4830, 5, 1.3], [4850, -4, 1.3], [4871, 4, 1.4], [4890, -3.4, 1.3], [4906, 3.4, 1.4], [4921, 3.6, 1.6], [4929, -3.4, 1.4], [4941, 4, 1.6], [4950, -3.4, 1.4], [4961, 3.2, 1.5], [4975, -3.6, 1.4], [4986, 3.4, 1.5], [4998, -3.4, 1.4], [5010, 3.6, 1.4], [5021, -3.6, 1.3], [5034, 4, 1.3], [5062, 5, 1.2],
  // molizii de la marginea pădurii (78:20) și cei din dreapta drumului de care (82:58–83:15)
  [6604, 4.6, 15], [6611, 7, 11], [6630, -7, 12], [6637, -5, 7], [6644, 6, 13], [6648, -8, 15], [6972, 9, 16], [6977, 6.5, 8], [6982, 10, 18], [6987, 7, 11], [6990, 14, 20], [6994, 9, 17], [6999, 7, 7], [7003, 11, 18], [7004, 16, 20], [7008, 8, 13], [7013, 11, 16], [6980, 16, 19],
];

const omuPestera: Reteta = {
  id: "omu-pestera", nume: "Vârful Omu – Telecabina Peștera", descriere: "Peste Bucura Dumbravă, Găvanele și Vârful Doamnele, apoi pe Culmea Doamnele, pe punct roșu, și peste punte la telecabină",
  sensuri: [
    { nume: "Coborâre", verb: "Coboară", bucata: "De la Vârful Omu la Telecabina Peștera", capat: "Ai ajuns la telecabină", rest: "Ești la Telecabina Peștera." },
    { nume: "Urcare", verb: "Urcă", bucata: "De la Telecabina Peștera la Vârful Omu", capat: "Ai ajuns la Omu", rest: "Ești la cabana de la Vârful Omu." },
  ],
  video: "https://youtu.be/edH7Xf5qO2U", autor: "magia muntelui", lungime: 7100, privire: [-2.05, -1.95, 0.1], motor: 2,
  semn: { forma: "banda", culoare: "#c8202a" }, semne: [[2700, { forma: "punct", culoare: "#c8202a" }]],
  jnepeni: -165, molizi: true, vreme: { toamna: 0.85, stins: 0.92, nori: 0.12, zapada: [0, 9000, 1], verde: [200, -40], limbi: [190, 0.55] },
  lumina: { piatra: 1.7, straturi: 0.6, pietris: 0.9, privireHau: 0.45, ceata: 0.00011, deJos: 0xa89f7e },
  refugii: [["omu", 800, -3051, 806.5, -3043.4], ["baraca", -251.5, 1019, -262, 1026], ["schelet", -343, 2247, -300, 2247], ["alba", -363, 2293, -300, 2262], ["telecabina", -289, 2327, -195, 2294.6]],
  ancore: ANCORE, bucati: BUCATI, lanturi: [], hauri: HAURI, hornuri: HORNURI, ziduri: ZIDURI, brauriZare: true, stanci: STANCI, turnuri: TURNURI, marcaje: MARCAJE, stalpi: STALPI, locuri: LOCURI, pereti: [], arbori: ARBORI, codru: [[6655, 6790, 7], [6790, 6885, 4]], fete: FETE,
  periculoase: [[1528, 1588], [1735, 2125], [3545, 3995], [4446, 4650], [4917, 5072]],
  sus: [[-20, 590, -1], [590, 806, 1], [806, 4412, -1], [4412, 4868, 1], [4868, 4942, -1], [4942, 5400, 1], [5400, 5914, -1], [5914, 6508, 1], [6508, 7140, -1]],
  plante: [[5430, 5660, "brusture", 0.55, -8, 6], [5660, 5800, "brusture", 0.3, -9, 9]], fiare: [], scari: [], busteni: [[6889, -3.6, 14, 9, 0.17], [6891, -4.1, 10, 6, 0.13]], cioturi: [], radacini: [[6700, 6900, 24]],
  iarba: [[-20, 60, 0.45, 0, 0], [60, 860, 0.5, 0, 0], [860, 1580, 0.8, 0, 0], [1580, 2860, 0.5, 0, 0], [2860, 3500, 0.6, 0, 0], [3500, 4300, 0.75, 0, 0], [4300, 5100, 0.95, 0.05, 0], [5100, 5640, 1.05, 0.25, 0], [5640, 6200, 0.6, 0.3, 0], [6200, 6600, 0.55, 0.35, 0], [6600, 7140, 0.85, 0.3, 0.05]],
  jaloane: JALOANE, punti: [[5898, 5912.6, 1.2, 0.35]], balti: [[6074, 12.5, 14, 10], [6496, -12.5, 10, 8]], cercuri: [[592, 4.5, 2.2], [599, -4, 1.7], [605, 5.5, 1.5]], tablite: [[1652, 2.4, "DOAMNELE", "2402 m", true]], cruci: [[272, 3.4, 2.7]], garduri: [[6938, 6972, -7]],
};
export default omuPestera;
