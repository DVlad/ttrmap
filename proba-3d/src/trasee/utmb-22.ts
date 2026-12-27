// UTMB, secțiunea 22: La Fouly – Praz-de-Fort. Metrii sunt de la La Fouly (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, adică la stânga mersului (vezi SUS).
// Linia: filmul merge pe malul stâng al râului, nu pe șosea (vezi date/utmb-22.py).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[15508, 53], [15602, 350], [15608, 372], [15652, 486], [15661, 498], [15673, 544], [15712, 678], [15780, 870], [15845, 1060], [15899, 1268], [15904, 1286], [15926, 1330], [15960, 1414], [16020, 1574], [16057, 1690], [16080, 1740], [16140, 1870], [16200, 1998], [16260, 2182], [16320, 2318], [16357, 2392], [16380, 2434], [16420, 2545], [16440, 2590], [16500, 2758], [16560, 2966], [16620, 3146], [16680, 3326], [16740, 3506], [16778, 3625], [16800, 3690], [16870, 3946], [16920, 4090], [16958, 4212], [17040, 4334], [17100, 4422], [17160, 4506], [17220, 4602], [17280, 4740], [17328, 4838], [17346, 4870], [17374, 4938], [17388, 4966], [17401, 4980], [17408, 4996], [17460, 5086], [17520, 5202], [17600, 5464], [17640, 5550], [17700, 5680], [17760, 5814], [17820, 5982], [17880, 6166], [17940, 6342], [18000, 6526], [18060, 6722], [18120, 6890], [18180, 7070], [18234, 7242], [18346, 7549], [18430, 7792], [18487, 7930], [18566, 8250]];

/** sorți care ies mereu la fel */
let samanta = 22; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
type Stanca = Reteta["stanci"][number];
/** Muntele e pe stânga mersului până la capăt, în afară de două bucăți de serpentină. */
const SUS: Reteta["sus"] = [[-60, 4940, 1], [4940, 4967, -1], [4967, 4981, 1], [4981, 4997, -1], [4997, 8400, 1]];
/** laterala după mers (+ la stânga) → „+ spre munte” */
const pe = (s: number, d: number) => +(d * (SUS.find(([a, b]) => s >= a && s < b)?.[2] ?? 1)).toFixed(2);
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, cât de late de la, până la, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.5]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 1.4 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.42]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // strada de sus din La Fouly
  { de: 48, lat: 6.2, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // strada mare
  { de: 357, lat: 1.9, pietris: 0.18, bolovani: 0.05, stanca: 0, mal: 0.4 }, // poteca de pe sub parcare, prin molizi
  { de: 470, lat: 5, pietris: 0.45, bolovani: 0, stanca: 0, mal: 0 }, // locul de parcare de lângă baraj
  { de: 494, lat: 2.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // coronamentul barajului
  { de: 548, lat: 3.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 676, lat: 3, pietris: 0.3, bolovani: 0, stanca: 0, mal: 0.25 }, // drumul de pădure
  { de: 1062, lat: 2.7, pietris: 0.35, bolovani: 0, stanca: 0, mal: 0.05, verde: 0.35 }, // două făgașe prin fâneață
  { de: 1180, lat: 2.8, pietris: 0.35, bolovani: 0.05, stanca: 0, mal: 0.25 },
  { de: 1288, lat: 1.8, pietris: 0.25, bolovani: 0.05, stanca: 0, mal: 0.25 },
  { de: 1318, lat: 2.4, pietris: 0.8, bolovani: 0.2, stanca: 0, mal: 0.1 }, // pietrișul adus de apă
  { de: 1385, lat: 0.9, pietris: 0.3, bolovani: 0.05, stanca: 0, mal: 0.15 }, // firul prin fâneață
  { de: 1490, lat: 1.3, pietris: 0.5, bolovani: 0.2, stanca: 0, mal: 0.2 },
  { de: 1540, lat: 1.2, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0.25 },
  { de: 1625, lat: 1.8, pietris: 0.55, bolovani: 0.25, stanca: 0, mal: 0.3 },
  { de: 1674, lat: 2, pietris: 0.95, bolovani: 0.5, stanca: 0, mal: 0 }, // torentul de bolovani
  { de: 1712, lat: 1.2, pietris: 0.5, bolovani: 0.2, stanca: 0, mal: 0.3 },
  { de: 1900, lat: 0.8, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.25 }, // pe marginea prundișului
  { de: 2060, lat: 1.7, pietris: 0.15, bolovani: 0.08, stanca: 0, mal: 0.6 }, // prin molidiș, cu rădăcini
  { de: 2310, lat: 1.5, pietris: 0.35, bolovani: 0.2, stanca: 0.05, mal: 0.6 },
  { de: 2375, lat: 1.6, pietris: 0.6, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 2450, lat: 1.3, pietris: 0.3, bolovani: 0.08, stanca: 0, mal: 0.3 },
  { de: 2525, lat: 1.6, pietris: 0.9, bolovani: 0.3, stanca: 0, mal: 0.3 }, // conul de grohotiș
  { de: 2580, lat: 1.5, pietris: 0.35, bolovani: 0.08, stanca: 0, mal: 0.35 },
  { de: 2690, lat: 2.4, pietris: 0.4, bolovani: 0.06, stanca: 0, mal: 0.35 }, // începe drumul forestier
  { de: 3270, lat: 2.9, pietris: 0.6, bolovani: 0.08, stanca: 0, mal: 0.5 },
  { de: 3600, lat: 4.6, pietris: 0.6, bolovani: 0.02, stanca: 0, mal: 0.2 }, // lărgirea de lângă râu
  { de: 3652, lat: 3, pietris: 0.42, bolovani: 0, stanca: 0, mal: 0.4 },
  { de: 4190, lat: 5, pietris: 0.45, bolovani: 0, stanca: 0, mal: 0.1 }, // capătul drumului
  { de: 4222, lat: 1.6, pietris: 0.18, bolovani: 0.06, stanca: 0, mal: 0.7 }, // poteca de pe versant
  { de: 4322, lat: 1.1, pietris: 0.12, bolovani: 0.04, stanca: 0, mal: 0.65 },
  { de: 4836, lat: 1, pietris: 0.75, bolovani: 0.1, stanca: 0.1, mal: 0.6 }, // râpa de șist
  { de: 4892, lat: 1.1, pietris: 0.2, bolovani: 0.06, stanca: 0, mal: 0.7 },
  { de: 5200, lat: 1, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.55 },
  { de: 6050, lat: 1.7, pietris: 0.25, bolovani: 0.04, stanca: 0, mal: 0.15 }, // creasta morenei
  { de: 6640, lat: 2.1, pietris: 0.3, bolovani: 0.08, stanca: 0, mal: 0.25 },
  { de: 7074, lat: 3.4, pietris: 0.5, bolovani: 0, stanca: 0, mal: 0.2 }, // drumul de sub morenă
  { de: 7236, lat: 3.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // Saleinaz
  { de: 7786, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, 50, 4, "asfalt"], [48, 357, 6.2, "asfalt"], [546, 676, 3.6, "asfalt"], [7236, 7550, 3.4, "asfalt"], [7568, 7786, 3.4, "asfalt"], [7786, 8296, 4, "asfalt"]];
const PUNTI: Reteta["punti"] = [[496, 546, 2.9, 0, "asfalt"], [1268, 1285, 3, 0, "lemn"], [3947, 3965, 3.4, 0, "lemn"], [7550, 7568, 4, 0, "lemn"]];
const CURTI: Reteta["curti"] = [
  [66, 112, 3.1, 10, "asfalt"], [150, 176, -7.5, -3.1, "asfalt"], [236, 262, 3.1, 7, "asfalt"], [286, 314, 3.1, 8, "asfalt"],
  [470, 494, -9, 8, "pietris"], [552, 640, 1.8, 13, "pietris"], [3600, 3648, -7, -1.4, "pietris"], [4194, 4220, -4, 5, "pietris"], [7070, 7084, -5, 2, "pietris"],
  [7330, 7350, 1.7, 7, "asfalt"], [7768, 7818, -10, -2, "pietris"], [7770, 7812, 2, 8, "asfalt"], [7840, 7884, -6, -2, "asfalt"], [8106, 8128, -7, 6, "asfalt"], [8148, 8162, 2, 7, "asfalt"], [8190, 8216, -5, 7, "asfalt"], [8240, 8296, -4, 4, "asfalt"],
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "La Fouly" }, { s: 357, nume: "Poteca lasă strada" }, { s: 520, nume: "Barajul" }, { s: 678, nume: "Drumul de pădure" }, { s: 1070, nume: "Fâneața" }, { s: 1276, nume: "Podul de la A Neuve" }, { s: 1400, nume: "Fânețele de sub perete" }, { s: 1692, nume: "Torentul de bolovani" },
  { s: 1900, nume: "Marginea prundișului" }, { s: 2100, nume: "Molidișul" }, { s: 2545, nume: "Conul de grohotiș" }, { s: 2700, nume: "Drumul forestier" }, { s: 3610, nume: "Lărgirea de lângă Dranse" }, { s: 3956, nume: "Podul de lemn" }, { s: 4206, nume: "Capătul drumului" }, { s: 4640, nume: "Poteca de pe versant" },
  { s: 4862, nume: "Râpa de șist" }, { s: 4970, nume: "Serpentinele" }, { s: 5464, nume: "Peretele de lângă potecă" }, { s: 6090, nume: "Creasta morenei de la Saleinaz" }, { s: 7070, nume: "Puntea peste Dranse, în dreapta" }, { s: 7250, nume: "Saleinaz" }, { s: 7559, nume: "Podul peste Reuse de Saleinaz" }, { s: 8256, nume: "Praz-de-Fort" },
];

const STANCI: Reteta["stanci"] = [
  ...camp([[1268, 1290, -16, -2.5, 18, 0.4, 1.3], [1268, 1290, 2.5, 16, 18, 0.4, 1.3], [1318, 1345, -9, 9, 26, 0.2, 0.6], [1400, 1500, 3, 14, 6, 0.6, 1.8], [1490, 1545, -9, 9, 26, 0.3, 0.9],
    [1674, 1712, -16, -1.2, 60, 0.3, 1], [1674, 1712, 1.2, 14, 50, 0.3, 1], [1850, 1960, 1.4, 8, 26, 0.3, 1], [1850, 1960, -8, -1.4, 26, 0.3, 0.9], [2300, 2345, 1.6, 6, 8, 0.8, 2.2, 0.7], [2380, 2400, -8, 8, 22, 0.2, 0.7], [2530, 2570, -12, 10, 50, 0.2, 0.7],
    [2900, 3200, 3.4, 14, 16, 0.5, 1.8], [3640, 3690, 3, 9, 12, 0.3, 0.8], [3936, 3976, 2.6, 16, 30, 0.4, 1.2], [3936, 3976, -16, -2.6, 26, 0.4, 1.2], [4040, 4180, -8, -2.6, 8, 0.4, 1.3], [4100, 4180, 2.8, 8, 7, 0.4, 1], [6900, 7060, 1.8, 7, 10, 0.4, 1.3], [6900, 7060, -7, -1.8, 10, 0.4, 1.3]]),
  // pietrele mari care se văd în film
  [3052, 5.6, 4.2, 3, 4.6, 0.6, "muschi"], [3086, 9, 2.6, 2.4, 2.4, 0.5], [2326, 3.2, 2.6, 1.8, 3, 0.5, "muschi"], [6690, -3.6, 3, 2.3, 3.4, 0.5, "muschi"], [7086, 4.4, 4.6, 3.4, 5, 0.6], [7340, 7, 1.2, 1.1, 1.3, 0.3],
];
const FETE: Reteta["fete"] = [
  [1318, 1350, -10, 10, "grohotis", 0.8], [1490, 1545, -6, 6, "grohotis", 0.4], [1672, 1714, -20, 20, "grohotis", 1], [1850, 1960, -8, -0.8, "grohotis", 0.5], [2378, 2402, -12, 12, "grohotis", 0.8], [2525, 2578, -14, 13, "grohotis", 1], [3275, 3312, 1.8, 10, "grohotis", 0.8], [3480, 3500, 1.8, 7, "pamant", 0.7],
  [3936, 3980, 1.8, 20, "grohotis", 0.9], [3936, 3980, -20, -1.8, "grohotis", 0.9], [4240, 4320, 0.8, 4, "pamant", 0.5], [4380, 4830, 0.6, 2.6, "pamant", 0.4], [4832, 4890, 0.6, 26, "grohotis", 0.9], [4836, 4888, -40, -0.6, "grohotis", 0.95], [4898, 4930, 0.6, 3, "pamant", 0.7], [5060, 5200, 0.6, 2.6, "pamant", 0.4], [5472, 5508, 0.8, 9, "grohotis", 0.7],
];
/** tufișurile de anin, mesteacăn și salcie: [de la, până la, laterala de la, până la, câte, raza de la, până la, înălțimea față de rază] */
const TUFE: Reteta["tufe"] = ([
  // foioasele tinere de pe versant
  [4330, 4820, 2, 8, 34, 1, 2, 1.7], [4330, 4820, -7, -2, 26, 1, 1.9, 1.6], [4900, 5220, -7, -2, 16, 1, 1.9, 1.6], [5700, 6040, 1.8, 6, 24, 0.9, 1.7, 1.6], [5700, 6040, -7, -1.8, 24, 0.9, 1.8, 1.6],
  [1545, 1672, 1.8, 7, 34, 0.8, 1.7, 1.8], [1545, 1672, -7, -1.8, 34, 0.8, 1.7, 1.8], [1714, 1870, 1.7, 8, 40, 0.8, 1.6, 1.4], [1714, 1870, -8, -1.7, 40, 0.7, 1.4, 1.2], [1960, 2050, -8, -2.5, 6, 0.6, 1, 0.8],
  [2330, 2374, 1.6, 7, 12, 0.8, 1.6, 1.8], [2330, 2374, -7, -1.6, 12, 0.8, 1.6, 1.8], [2404, 2524, 1.8, 8, 26, 0.9, 1.8, 1.7], [2404, 2524, -10, -1.8, 36, 0.7, 1.5, 1.2], [2580, 2680, -8, -2, 16, 0.6, 1.2, 1], [3180, 3600, -8, -2.4, 50, 0.7, 1.5, 1.2],
  [3660, 3800, -7, -2.4, 24, 0.8, 1.7, 1.6], [3310, 3420, 2.4, 6, 12, 0.8, 1.6, 1.5], [4240, 4330, 1.6, 5, 8, 0.7, 1.3, 1.3], [5230, 5700, 1.6, 6, 44, 0.7, 1.5, 1.4], [5230, 5700, -6, -1.5, 60, 0.7, 1.5, 1.4], [7090, 7230, -7, -2.6, 30, 0.8, 1.5, 1.3], [7570, 7780, -6, -2.8, 16, 0.8, 1.5, 1.3], [7570, 7770, 2.8, 6, 16, 0.8, 1.5, 1.3],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1), d = intre(d0, d1); return [s, pe(s, Math.sign(d) * Math.max(Math.abs(d), 0.9 + r)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));
const IMPREJMUIRI: Reteta["imprejmuiri"] = [
  [200, 226, -4.6, 1.2, "zid"], [318, 354, -4.4, 1.6, "zid"], [300, 330, 3.9, 0.9, "lemn"], [552, 604, -5, 1, "metal"], [3702, 3760, 2, 0.9, "zid"],
  [7634, 7650, -2.8, 0.8, "lemn"], [7668, 7700, -3, 0.9, "lemn"], [7704, 7730, 3, 0.9, "lemn"], [7752, 7768, -3, 0.9, "lemn"], [7848, 7866, 3, 0.8, "lemn"], [7934, 7960, 2.6, 0.7, "zid"], [7950, 7976, -2.6, 0.7, "zid"], [8066, 8084, -3, 0.9, "lemn"], [8104, 8118, -4.4, 0.9, "lemn"],
];
/** casele de lângă drum, după film */
const CASE: Reteta["caseAltfel"] = ([
  // La Fouly
  [46, 1, "lemn"], [32, 2, "lemn"], [0, 2, "lemn"], [2, 2, "crem"], [22, 2, "lemn"], [1, 3, "lemn"], [21, 2, "piatra"], [34, 3, "crem"], [37, 3, "lemn"], [10, 1, "crem"], [29, 1, "crem"], [48, 1, "lemn"], [13, 4, "lemn"], [6, 4, "lemn"], [15, 2, "crem"], [24, 4, "crem"], [18, 1, "lemn"],
  // Saleinaz
  [71, 1, "lemn"], [67, 1, "lemn"], [58, 2, "lemn"], [139, 1, "lemn"], [62, 1, "lemn"], [103, 2, "lemn"], [104, 2, "lemn"], [105, 2, "lemn"], [64, 1, "lemn"], [78, 2, "lemn"], [99, 2, "piatra"], [93, 1, "lemn"], [92, 1, "lemn"], [91, 1, "lemn"], [90, 1, "lemn"], [89, 2, "crem"], [88, 2, "crem"], [87, 1, "lemn"], [84, 3, "lemn"], [85, 2, "crem"], [83, 1, "lemn"], [142, 1, "lemn"],
  // Praz-de-Fort: șuri negre de lemn și case tencuite
  [117, 2, "lemn"], [118, 2, "lemn"], [121, 2, "crem"], [120, 3, "alb"], [150, 2, "lemn"], [123, 2, "lemn"], [122, 1, "lemn"], [128, 2, "lemn"], [129, 2, "crem"], [127, 1, "piatra"], [126, 2, "crem"], [125, 2, "lemn"], [149, 3, "crem"], [148, 2, "lemn"], [159, 3, "alb"], [158, 3, "alb"], [131, 2, "lemn"], [133, 2, "crem"], [164, 2, "crem"], [163, 3, "crem"], [161, 1, "lemn"], [162, 2, "lemn"], [157, 3, "crem"],
] as [number, number, "lemn" | "crem" | "alb" | "piatra"][]).map(([k, etaje, pereti]) => [k, { etaje, pereti, acoperis: "ardezie", ...([122, 128, 131, 161, 118, 162, 125, 148, 67, 91, 90, 83].includes(k) ? { fel: 5 } : {}) }]); // 5 = șură de scânduri, fără ferestre

const sectiunea: Reteta = {
  id: "utmb-22", nume: "UTMB 22: La Fouly – Praz-de-Fort", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 22",
  sensuri: [
    { nume: "Spre Praz-de-Fort", verb: "Spre Praz-de-Fort", bucata: "De la La Fouly la Praz-de-Fort", capat: "Ai ajuns la Praz-de-Fort", rest: "Aici se termină secțiunea 22." },
    { nume: "Spre La Fouly", verb: "Spre La Fouly", bucata: "De la Praz-de-Fort la La Fouly", capat: "Ai ajuns la La Fouly", rest: "Aici începe secțiunea 22." },
  ],
  video: "https://youtu.be/P8sFOSV_bqQ", autor: "Trail With Ben", lungime: 8256, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  inierbat: 0.5, prundis: -200, rauRupt: [4.2, 2.6, 0.8], larice: 0.2, foioase: -300, lespezi: 0.5, ziduriInLung: true, pamantTon: [0.94, 0.96, 0.98],
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1.05, privireHau: 0.7, ceata: 0.00005, deJos: 0x74804e, padure: 1.25 },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, punti: PUNTI, curti: CURTI, imprejmuiri: IMPREJMUIRI, sus: SUS,
  lacuri: [[-1168, 2824, 44, 62, -325.7], [-1130, 2895, 22, 62, -325.7]], tufe: TUFE, tufeVerzi: true, caseAltfel: CASE,
  casePuse: [[553, -5.4, 7, 4.2, 1, "gri", 0]], // casa mecanismelor, la capătul barajului
  // râpa de șist: poteca taie de-a curmezișul o râpă care cade în dreapta până în prundiș; în stânga e perete
  lanturi: [], periculoase: [[4838, 4886]], hauri: [[4838, 4886, 0.9, 26, 1.35, 0.6, "brau"]], stanci: STANCI,
  ziduri: [{ fel: "calcar", puncte: [[4852, 3, 1], [4859, 1.9, 4.5, 0.2], [4866, 1.5, 7.5, 0.4], [4873, 1.5, 8.5, 0.5], [4880, 1.9, 5.5, 0.3], [4887, 3, 1]] }],
  aflorimente: [[5464, 1.5, 11, 3, 3.6, "plan", 0.95], [3302, 5, 14, 3, 1.6]],
  marcaje: [[5976, 1.6, 0.8]], pereti: [], arbori: [],
  codru: [[362, 466, 5], [690, 1040, 4], [2064, 2300, 5], [2830, 3000, 2], [3420, 3590, 3], [4226, 4826, 5], [4900, 5225, 5], [5235, 5460, 3], [5510, 6050, 4], [6060, 6880, 3]],
  stalpi: [[486, -3.4, [["Praz-de-Fort", "", 0]]], [1262, -2.6, [["Praz-de-Fort", "", 0], ["La Fouly", "", 180]]], [4214, -3.6, [["Praz-de-Fort", "", 0], ["La Fouly", "", 180]]], [7076, -3.4, [["Praz-de-Fort", "", 0], ["La Fouly", "", 180]]], [7545, 3, [["Champex", "", 0]]]],
  felinare: [[60, 340, 55, -4.2], [7940, 8240, 60, 2.8]],
  fete: FETE, plante: [[1720, 2050, "feriga", 0.2, 1.5, 6], [2400, 2700, "zburatoare", 0.6, -5, 5], [2580, 2660, "brusture", 0.8, 1, 6], [3180, 3600, "zburatoare", 0.4, -5, -2], [4000, 4180, "zburatoare", 0.4, -6, 6], [5230, 5700, "brusture", 0.5, 0.8, 4], [7090, 7230, "zburatoare", 0.7, -5, -2]],
  fiare: [], scari: [], busteni: [[6950, 4, 20, 6, 0.16]], cioturi: [[4060, 4, 0.25, 0.5]], radacini: [[2070, 2300, 40], [4230, 4320, 14], [4400, 4830, 60], [4900, 5200, 40]],
  iarba: [[-40, 357, 0.4, 0.05, 0], [357, 500, 0.7, 0.05, 0.05], [548, 680, 0.35, 0.05, 0], [680, 1060, 0.6, 0.05, 0.05], [1060, 1180, 0.7, 0.35, 0.1], [1290, 1540, 0.55, 0.35, 0.15], [1540, 2050, 0.5, 0.2, 0.05], [2050, 2330, 0.35, 0, 0], [2330, 2700, 0.85, 0.3, 0.15], [2700, 3640, 0.6, 0.15, 0.05], [3640, 4200, 0.65, 0.2, 0.1], [4222, 6050, 0.7, 0.08, 0.05], [6050, 7070, 0.4, 0, 0], [7070, 7236, 0.8, 0.15, 0.1], [7236, 8296, 0.4, 0.1, 0]],
};
export default sectiunea;
