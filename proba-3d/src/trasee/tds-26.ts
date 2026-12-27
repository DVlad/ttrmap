// TDS, secțiunea 26: Bellevue – Les Houches. Metrii sunt de la Bellevue (s = 0). Secunda din film ↔ metrul vine din repere (răscruci, luminișuri, serpentine, case); altitudinea scrisă pe imagine e aici cu 10–40 m sub cea adevărată.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[34870, -50], [34915, 0], [34948, 76], [34966, 118], [34975, 138], [35090, 420], [35110, 455], [35185, 585], [35220, 680], [35260, 795], [35280, 850], [35380, 1005], [35440, 1130], [35475, 1195], [35550, 1285], [35600, 1450], [35640, 1560], [35700, 1655], [35740, 1775], [35800, 1935], [35880, 2080], [35940, 2200], [35988, 2285], [36060, 2400], [36120, 2640], [36160, 2720], [36220, 2868], [36240, 2908], [36270, 2985], [36280, 3016], [36310, 3098], [36380, 3245], [36440, 3478], [36480, 3588], [36520, 3700], [36580, 3835], [36620, 3955], [36660, 4100], [36680, 4180], [36700, 4250], [36730, 4345], [36780, 4470], [36790, 4503], [36795, 4525]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 10, -1], [10, 70, 1], [70, 108, -1], [108, 550, 1], [550, 670, -1], [670, 802, 1], [802, 834, -1], [834, 848, 1], [848, 1024, -1], [1024, 1050, 1], [1050, 1172, -1], [1172, 1380, 1], [1380, 1556, -1], [1556, 1664, 1], [1664, 1786, -1], [1786, 1892, 1], [1892, 1906, -1], [1906, 1934, 1], [1934, 1964, -1], [1964, 2008, 1], [2008, 2064, -1], [2064, 2142, 1], [2142, 2766, -1], [2766, 2794, 1], [2794, 2914, -1], [2914, 3010, 1], [3010, 3028, -1], [3028, 3104, 1], [3104, 3286, -1], [3286, 3322, 1], [3322, 3478, -1], [3478, 3684, 1], [3684, 3726, -1], [3726, 3834, 1], [3834, 3890, -1], [3890, 3938, 1], [3938, 4202, -1], [4202, 4504, 1], [4504, 4580, -1]];
const semn = (s: number) => (SUS.find(([a, b]) => s >= a && s <= b) ?? SUS[SUS.length - 1]!)[2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);
/** împarte o fâșie [de la, până la, de la laterala, până la laterala] acolo unde muntele trece pe partea cealaltă */
const taiat = (a: number, b: number, d0: number, d1: number) => SUS.flatMap(([u, v, k]) => { const x = Math.max(a, u), y = Math.min(b, v); return y - x < 1 ? [] : [[x, y, Math.min(d0 * k, d1 * k), Math.max(d0 * k, d1 * k)] as [number, number, number, number]]; });
/** sorți care ies mereu la fel */
let samanta = 26; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();

const asfalt = { pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 };
const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 2, pietris: 0.35, bolovani: 0.08, stanca: 0, mal: 0.1, verde: 0.2 }, // cele două făgașe până la terasă
  { de: -6, lat: 5, pietris: 0.9, bolovani: 0.05, stanca: 0, mal: 0 }, // piațeta de pietriș
  { de: 14, lat: 4.2, pietris: 0.9, bolovani: 0.05, stanca: 0, mal: 0.05 }, // drumul alb de pe coamă
  { de: 74, lat: 2.6, pietris: 0.55, bolovani: 0.15, stanca: 0, mal: 0.1 }, // la dreapta, în jos
  { de: 100, lat: 4, pietris: 0.85, bolovani: 0.15, stanca: 0, mal: 0.05 }, // cotul de sub telescaun
  { de: 130, lat: 0.8, pietris: 0.25, bolovani: 0.1, stanca: 0, mal: 0.2 }, // poteca prin fâneață
  { de: 170, lat: 0.6, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.25 },
  { de: 432, lat: 0.6, pietris: 0.2, bolovani: 0.08, stanca: 0, mal: 0.15 }, // printre tufe și mesteceni
  { de: 585, lat: 0.8, pietris: 0.25, bolovani: 0.08, stanca: 0, mal: 0.2 }, // iar în fâneață
  { de: 655, lat: 1.7, pietris: 0.25, bolovani: 0.04, stanca: 0, mal: 0.05, verde: 0.45 }, // două fire
  { de: 720, lat: 0.6, pietris: 0.15, bolovani: 0.04, stanca: 0, mal: 0.08 },
  { de: 842, lat: 1.1, pietris: 0.3, bolovani: 0.15, stanca: 0, mal: 0.5 }, // intrarea în pădure
  { de: 930, lat: 0.9, pietris: 0.45, bolovani: 0.15, stanca: 0, mal: 0.45 }, // serpentinele de sus
  { de: 1120, lat: 0.9, pietris: 0.5, bolovani: 0.35, stanca: 0.05, mal: 0.45 },
  { de: 1200, lat: 0.9, pietris: 0.5, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 1284, lat: 2.8, pietris: 0.75, bolovani: 0.2, stanca: 0, mal: 0.4 }, // drumul de pădure, cu pietriș
  { de: 1390, lat: 2.6, pietris: 0.6, bolovani: 0.15, stanca: 0, mal: 0.45 },
  { de: 1590, lat: 1.8, pietris: 0.35, bolovani: 0.08, stanca: 0, mal: 0.4 },
  { de: 1645, lat: 1.1, pietris: 0.15, bolovani: 0.08, stanca: 0, mal: 0.35 }, // pe sub molizii mari
  { de: 1755, lat: 0.6, pietris: 0.05, bolovani: 0.03, stanca: 0, mal: 0.05, verde: 0.15 }, // luminișul
  { de: 1812, lat: 1.7, pietris: 0.35, bolovani: 0.12, stanca: 0, mal: 0.25 },
  { de: 1872, lat: 0.7, pietris: 0.2, bolovani: 0.08, stanca: 0, mal: 0.1, verde: 0.15 },
  { de: 1928, lat: 1.1, pietris: 0.3, bolovani: 0.2, stanca: 0, mal: 0.4 }, // coborârea în umbră
  { de: 1975, lat: 1.7, pietris: 0.4, bolovani: 0.15, stanca: 0, mal: 0.35 },
  { de: 2072, lat: 1.4, pietris: 0.45, bolovani: 0.1, stanca: 0, mal: 0.15, verde: 0.3 }, // culoarul defrișat
  { de: 2120, lat: 2, pietris: 0.3, bolovani: 0.08, stanca: 0, mal: 0.35 },
  { de: 2266, lat: 0.9, pietris: 0.7, bolovani: 0.45, stanca: 0, mal: 0.2 }, // prin torentul sec
  { de: 2302, lat: 2.2, pietris: 0.45, bolovani: 0.15, stanca: 0, mal: 0.35 },
  { de: 2375, lat: 3, pietris: 0.8, bolovani: 0.1, stanca: 0, mal: 0.55 }, // drumul lat, cu șist mărunt
  { de: 2650, lat: 3.4, pietris: 0.9, bolovani: 0.05, stanca: 0, mal: 0.05 }, // pietrișul de la Les Lavouets
  { de: 2704, lat: 2.6, pietris: 0.85, bolovani: 0.04, stanca: 0, mal: 0.1, verde: 0.3 }, // două făgașe prin fâneață
  { de: 2860, lat: 3, pietris: 0.85, bolovani: 0.05, stanca: 0, mal: 0.35 }, // iar prin pădure
  { de: 3016, lat: 3.4, ...asfalt }, // drumul vechi, asfaltat
  { de: 3586, lat: 4, ...asfalt },
  { de: 4300, lat: 4.6, ...asfalt }, // strada de pe malul pârâului
  { de: 4506, lat: 6.6, ...asfalt }, // strada mare
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[3016, 3588, 3.4, "asfalt"], [3586, 4302, 4, "asfalt"], [4300, 4507, 4.6, "asfalt"], [4505, 4545, 6.6, "asfalt"]];
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Bellevue" }, { s: 76, nume: "Răscrucea de pe coamă" }, { s: 135, nume: "Traversarea fâneței" }, { s: 440, nume: "Printre mesteceni" }, { s: 590, nume: "Fâneața de jos" }, { s: 845, nume: "Intrarea în pădure" }, { s: 1285, nume: "Drumul de pădure" }, { s: 1755, nume: "Luminișul din Les Grands Bois" }, { s: 2075, nume: "Culoarul defrișat" }, { s: 2270, nume: "Torentul sec" }, { s: 2375, nume: "Drumul lat" }, { s: 2650, nume: "Les Lavouets" }, { s: 3016, nume: "Bellevarde" }, { s: 3478, nume: "Cotul mare" }, { s: 3590, nume: "Drumul spre sat" }, { s: 3930, nume: "La Tuilette" }, { s: 4180, nume: "Printre case" }, { s: 4300, nume: "Pe malul pârâului Nant Noir" }, { s: 4500, nume: "Les Houches" }];

/** loc fără iarbă: [de la, până la, de la laterala, până la laterala, felul] */
const CURTI = ([
  [-6, 14, -30, 3, "pietris"], [98, 126, -5, 3, "pietris"], [2650, 2676, -2, 6, "pietris"], [3084, 3108, 1.4, 6, "asfalt"], [3266, 3290, -14, -1.6, "asfalt"], [3884, 3900, -9, -2, "asfalt"], [3936, 3966, 2, 9, "pietris"], [3966, 3996, -4.5, -1.8, "pietris"],
  [4170, 4196, 1.8, 5, "asfalt"], [4226, 4240, 2, 9, "asfalt"], [4318, 4334, 2.2, 14, "asfalt"], [4338, 4378, 2.6, 13, "pietris"], [4408, 4430, -4.4, -2, "pietris"], [4440, 4500, 2.2, 5.4, "asfalt"], [4504, 4545, -5.2, -3.2, "asfalt"],
] as const).flatMap(([a, b, d0, d1, f]) => taiat(a, b, d0, d1).map(([x, y, l, m]) => [x, y, l, m, f])) as NonNullable<Reteta["curti"]>;

/** garduri, parapete și garduri vii: [de la, până la, laterala, înălțimea, felul] */
const IMPREJMUIRI = ([
  [1985, 2070, 2.2, 1, "sarma"], [2600, 2640, -3, 1, "sarma"], [2662, 2700, -3.4, 1, "sarma"], [3190, 3235, 2.6, 0.9, "sarma"], [3240, 3275, 2.8, 0.9, "sarma"],
  [3588, 3655, -2.7, 0.9, "lemn"], [4034, 4128, 2.6, 0.9, "lemn"], [4082, 4126, 4.4, 1.4, "viu"], [4182, 4194, -3.4, 1.3, "lemn"], [4236, 4276, -2.8, 0.8, "lemn"], [4238, 4252, 3.2, 2.4, "viu"], [4340, 4376, 3, 0.8, "beton"], [4412, 4500, -3.1, 0.9, "lemn"],
  [4512, 4545, -5.4, 1, "metal"], [4508, 4545, 3.6, 1, "metal"],
] as const).flatMap(([a, b, d, h, f]) => taiat(a, b, d, d).map(([x, y, l]) => [x, y, l, h, f])) as NonNullable<Reteta["imprejmuiri"]>;

/** tufe de foioase, zmeuriș, lăstăriș: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([
  [150, 300, 2, 12, 26, 0.4, 1, 0.8], [240, 430, 1.6, 9, 26, 0.5, 1.2, 0.9], [240, 420, -9, -2, 8, 0.4, 0.8, 0.8], [430, 585, 1.7, 9, 44, 0.8, 1.7, 1.25], [430, 585, -9, -1.8, 40, 0.8, 1.6, 1.2], [585, 640, 1.8, 10, 14, 0.6, 1.3, 1], [640, 780, 6, 16, 14, 0.6, 1.4, 0.9],
  [845, 1280, 2, 10, 70, 0.8, 1.7, 1.15], [845, 1280, -10, -2, 70, 0.8, 1.7, 1.15], [1284, 1640, 2.8, 11, 44, 0.7, 1.5, 1], [1284, 1640, -11, -2.8, 44, 0.7, 1.5, 1], [1820, 2070, 2.2, 10, 40, 0.7, 1.5, 1.1], [1820, 2070, -10, -2.2, 40, 0.7, 1.5, 1.1], [2070, 2120, -10, -2, 14, 0.8, 1.6, 1.1],
  [2125, 2640, 2.8, 11, 60, 0.7, 1.6, 1.1], [2125, 2640, -11, -2.8, 60, 0.7, 1.6, 1.1], [2870, 3012, 3, 10, 22, 0.8, 1.6, 1.1], [2870, 3012, -10, -3, 22, 0.8, 1.6, 1.1], [3420, 3480, 3, 9, 12, 0.8, 1.6, 1.2], [3500, 3585, 3, 9, 10, 0.7, 1.4, 1], [3500, 3585, -8, -2.8, 20, 0.8, 1.6, 1.2],
  [3650, 3720, -8, -2.8, 18, 0.8, 1.7, 1.2], [3730, 3760, 3, 7, 8, 0.8, 1.6, 1.1], [3775, 3830, 3, 7, 18, 0.9, 1.7, 1.2], [3845, 3880, -8, -2.8, 10, 0.8, 1.4, 1], [4000, 4060, -8, -2.8, 12, 0.7, 1.4, 1], [4200, 4330, -9, -3.4, 46, 0.9, 1.9, 1.3], [4250, 4310, 3.2, 8, 20, 0.9, 1.8, 1.2], [4330, 4412, -9, -3.4, 30, 0.9, 1.8, 1.3], [4430, 4500, -8, -4, 12, 0.6, 1.2, 0.9],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1), d = intre(d0, d1); return [s, pe(s, Math.sign(d) * Math.max(Math.abs(d), 1.1 + r)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

/** petice de teren: [de la, până la, de la laterala, până la laterala, felul, cât de tare] */
const FETE = ([
  [845, 1755, -26, 26, "iarba", 0.85], [1755, 1812, -26, 26, "iarba", 1], [1812, 2650, -26, 26, "iarba", 0.9], [2860, 3016, -24, 24, "iarba", 0.85], [4200, 4420, -20, -2.6, "iarba", 0.9], [3016, 4200, -18, 18, "iarba", 0.5],
  [862, 905, -3.4, -0.6, "pamant", 0.9], [1022, 1050, -3.6, -0.6, "pamant", 0.8], [1375, 1392, -4, -1.4, "pamant", 0.7], [2274, 2292, -14, 10, "grohotis", 0.85], [2322, 2350, -8, -1.6, "pamant", 0.9], [2385, 2420, -4.6, -1.5, "grohotis", 0.6], [2952, 2990, 1.6, 6, "pamant", 0.8],
] as const).flatMap(([a, b, d0, d1, f, t]) => taiat(a, b, d0, d1).map(([x, y, l, m]) => [x, y, l, m, f, t])) as Reteta["fete"];

/** plante cu frunza mare sub copaci: [de la, până la, felul, câte la metru, de la laterala, până la laterala] */
const PLANTE = ([
  [20, 130, "brusture", 0.4, 3, 10], [140, 430, "stevie", 0.5, 1, 8], [140, 430, "zburatoare", 0.25, 1, 7], [432, 585, "brusture", 1.6, -6, -0.7], [432, 585, "brusture", 1.6, 0.7, 6], [432, 585, "zburatoare", 0.5, -5, 5], [585, 660, "stevie", 0.5, 0.8, 6],
  [905, 1280, "brusture", 4, 0.8, 6], [905, 1280, "brusture", 4, -6, -0.8], [905, 1280, "feriga", 1, 1, 7], [905, 1280, "feriga", 1, -7, -1], [1284, 1640, "brusture", 2.4, 1.8, 7], [1284, 1640, "brusture", 2.4, -7, -1.8], [1284, 1640, "feriga", 0.8, -8, -1.9],
  [1640, 1755, "brusture", 1, 1.4, 7], [1820, 2070, "brusture", 2, 1.2, 7], [1820, 2070, "brusture", 2, -7, -1.2], [1820, 2070, "feriga", 0.8, -7, -1.4], [2125, 2640, "brusture", 1.4, -7, -1.9], [2125, 2640, "brusture", 1.2, 1.9, 6], [2125, 2640, "feriga", 1, -7, -2], [2860, 3010, "feriga", 0.8, -7, -2], [2760, 2860, "stevie", 0.6, -9, -2],
  [3820, 3850, "zburatoare", 3, 2.2, 5], [4200, 4420, "brusture", 1, -6, -2.6], [4430, 4500, "stevie", 0.5, -6, -3.4],
] as const).flatMap(([a, b, f, n, d0, d1]) => taiat(a, b, d0, d1).map(([x, y, l, m]) => [x, y, f, n, l, m])) as Reteta["plante"];

const sectiunea: Reteta = {
  id: "tds-26", nume: "TDS 26: Bellevue – Les Houches", descriere: "Traseul cursei TDS, secțiunea 26",
  sensuri: [
    { nume: "Spre Les Houches", verb: "Spre Les Houches", bucata: "De la Bellevue la Les Houches", capat: "Ai ajuns la Les Houches", rest: "Aici se termină secțiunea 26." },
    { nume: "Spre Bellevue", verb: "Spre Bellevue", bucata: "De la Les Houches la Bellevue", capat: "Ai ajuns la Bellevue", rest: "Aici începe secțiunea 26." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 4504, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 400, foioase: 190, inierbat: 0.7, vreme: { toamna: 0, nori: 0, senin: 0.6 },
  lumina: { piatra: 1.05, straturi: 0.6, pietris: 0.85, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, sus: SUS,
  curti: CURTI, imprejmuiri: IMPREJMUIRI, tufe: TUFE, tufeVerzi: true,
  linii: [[4508, 4545, 0, true]],
  // telescaunul care coboară din stație pe lângă fâneață și tramvaiul de munte de pe coamă, după poza aeriană
  telescaune: [{ stalpi: [[-535, 823], [-582, 776], [-597, 734], [-632, 635], [-666, 537], [-701, 439], [-733, 350]], h: 8 }],
  sine: [[-903, 851], [-886, 854], [-824, 864], [-741, 881], [-678, 893], [-626, 905], [-550, 930], [-437, 951], [-371, 942], [-321, 934]],
  // casele din prima linie, după film; restul rămân cum le ghicește harta
  caseAltfel: [
    [42, { etaje: 3, pereti: "alb", acoperis: "maro" }], [3, { etaje: 2, pereti: "gri", acoperis: "tabla" }], [28, { etaje: 2, pereti: "gri", acoperis: "tabla" }], [32, { etaje: 1, pereti: "gri", acoperis: "tabla" }], [53, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [58, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [47, { etaje: 1, pereti: "lemn", acoperis: "maro" }],
    [39, { etaje: 1, pereti: "lemn", acoperis: "tabla" }], [44, { etaje: 1, pereti: "lemn", acoperis: "tabla" }], [45, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [9, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [48, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [14, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [8, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [46, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [10, { etaje: 2, pereti: "lemn", acoperis: "rosu" }],
    [13, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [15, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [27, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [54, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [6, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [52, { etaje: 1, pereti: "lemn", acoperis: "maro" }],
    [11, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [31, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [33, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [34, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [19, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [18, { etaje: 2, pereti: "crem", acoperis: "ardezie" }], [22, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [40, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [41, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [17, { etaje: 2, pereti: "alb", acoperis: "ardezie" }],
    [29, { etaje: 2, pereti: "alb", acoperis: "ardezie" }], [2, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [0, { etaje: 4, pereti: "lemn", acoperis: "ardezie" }], [1, { etaje: 4, pereti: "crem", acoperis: "maro" }], [21, { etaje: 1, pereti: "alb", acoperis: "maro" }],
  ],
  casePuse: [[4174, pe(4174, 8.5), 8, 6, 1, "lemn"], [4358, pe(4358, 20), 20, 12, 2, "gri"]],
  felinare: [[4395, 4395, 1, pe(4395, 3.6)], [4460, 4460, 1, pe(4460, 3.4)]],
  lanturi: [], periculoase: [], hauri: [], marcaje: [], pereti: [], fiare: [], scari: [],
  // stâlpii de lemn ai liniei electrice
  jaloane: [[3128, pe(3128, 3.6), 8], [3262, pe(3262, -4), 8], [2742, pe(2742, -14), 8]],
  stanci: ([[2276, 1.8, 0.8, 0.5], [2280, -2.2, 1, 0.6], [2284, -1.7, 0.7, 0.4], [2286, 2.6, 0.9, 0.5], [2279, -4.6, 1.2, 0.7], [2289, -3.4, 0.6, 0.4], [2283, 4.6, 1, 0.6], [2288, 1.6, 0.6, 0.35], [2277, -6.8, 1, 0.6], [1152, 1.4, 0.7, 0.45], [2412, -2.8, 0.8, 0.5], [4506, 3.2, 1, 0.6]] as const).map(([s, d, l, h]) => [s, pe(s, d), l, h, +(l * 1.3).toFixed(2), 0.4]),
  stalpi: [[4, pe(4, 3.6), [["Les Houches", "", 0], ["Col de Voza", "", 0.2], ["Col de Tricot", "", 3.14]], "lemn"], [76, pe(76, 2.6), [["Les Houches", "", -0.9], ["Col de Voza", "", 0]], "lemn"], [2646, pe(2646, -2.6), [["Les Houches", "", 0], ["Bellevue", "", 3.14]]]],
  arbori: ([[104, 6, 12], [112, 5, 13], [3222, -5, 14], [3230, -4.4, 12], [3420, 5, 9], [3428, 5.4, 10], [3436, 4.6, 9], [4452, -7, 9], [4468, -8, 10], [4484, -8, 9]] as const).map(([s, d, h]) => [s, pe(s, d), h]),
  codru: [[848, 1280, 1.8], [1284, 1750, 2], [1814, 2070, 1.8], [2122, 2262, 2], [2305, 2640, 2], [2872, 3010, 1.8], [4210, 4420, 1.2]],
  fete: FETE, plante: PLANTE, radacini: [[868, 900, 10], [1650, 1740, 16], [1930, 1970, 8]],
  busteni: [[872, pe(872, 2.6), 14, 7, 0.14], [1700, pe(1700, 4), 70, 6, 0.14], [2268, pe(2268, 5), 80, 9, 0.16], [2294, pe(2294, 4), 20, 7, 0.12], [2300, pe(2300, -6), 70, 9, 0.16], [2306, pe(2306, 4.4), 75, 6, 0.2], [2330, pe(2330, 2.6), 6, 5, 0.14], [2972, pe(2972, 4), 30, 8, 0.12], [2990, pe(2990, -3), 40, 6, 0.1]], cioturi: [[1668, pe(1668, 3), 0.3, 0.5]],
  iarba: [
    [-40, 130, 0.45, 0.4, 0.15], [130, 430, 0.85, 0.5, 0.25], [430, 585, 0.95, 0.35, 0.3], [585, 845, 0.6, 0.45, 0.15], [845, 1284, 0.8, 0.05, 0.05], [1284, 1755, 0.6, 0.03, 0.03], [1755, 1812, 0.25, 0.02, 0], [1812, 2070, 0.7, 0.05, 0.05], [2070, 2125, 0.5, 0.1, 0.05], [2125, 2645, 0.6, 0.05, 0.05],
    [2645, 2860, 0.5, 0.25, 0.08], [2860, 3016, 0.6, 0.05, 0.05], [3016, 3300, 0.45, 0.2, 0.08], [3300, 3480, 0.5, 0.2, 0.1], [3480, 3720, 0.85, 0.2, 0.15], [3720, 3980, 0.5, 0.15, 0.08], [3980, 4130, 0.8, 0.25, 0.12], [4130, 4310, 0.5, 0.1, 0.05], [4310, 4550, 0.45, 0.05, 0.05],
  ],
};
export default sectiunea;
