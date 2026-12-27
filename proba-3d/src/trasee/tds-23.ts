// TDS, secțiunea 23: Les Contamines – Chalets du Truc. Metrii sunt de la Les Contamines (s = 0). Secunda din film ↔ metrul e după răscruci, case, coturi și ieșirea din pădure.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul (+ spre munte).
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă]; între 26640 și 26744 filmul face un ocol până în parcarea de la nord de biserică și înapoi */
const ANCORE: Reteta["ancore"] = [[26450, 20], [26465, 60], [26480, 105], [26495, 150], [26510, 195], [26525, 235], [26540, 285], [26555, 322], [26570, 375], [26585, 418], [26592, 445], [26610, 490], [26638, 550], [26745, 556], [26752, 575], [26775, 612], [26788, 627], [26797, 632], [26812, 652], [26835, 682], [26846, 702], [26854, 715], [26862, 730], [26885, 770], [26900, 798], [26925, 838], [26942, 862], [26965, 890], [26995, 930], [27040, 1000], [27055, 1028], [27070, 1045], [27085, 1084], [27115, 1112], [27145, 1155], [27190, 1225], [27205, 1242], [27250, 1262], [27265, 1285], [27295, 1332], [27325, 1368], [27360, 1402], [27400, 1450], [27540, 1592], [27635, 1688], [27950, 2075], [28150, 2345], [28170, 2366], [28350, 2568], [28390, 2612], [28590, 2834], [28690, 2945], [28735, 3010], [29110, 3500], [29270, 3892], [29325, 3965], [29340, 3987]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 2344, -1], [2344, 2384, 1], [2384, 2980, -1], [2980, 3034, 1], [3034, 4040, -1]];
const semn = (s: number) => (SUS.find(([a, b]) => s >= a && s <= b) ?? SUS[SUS.length - 1]!)[2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);
/** bucățile dintre a și b pe care versantul e de aceeași parte */
const parti = (a: number, b: number) => SUS.filter(([x, y]) => x < b && y > a).map(([x, y]) => [Math.max(x, a), Math.min(y, b)] as const).filter(([x, y]) => y - x > 1);

/** sorți care ies mereu la fel */
let samanta = 23; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.6]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, d), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }));
type Gard = NonNullable<Reteta["imprejmuiri"]>[number]; type Curte = NonNullable<Reteta["curti"]>[number]; type Casa = NonNullable<Reteta["caseAltfel"]>[number];
const gard = (a: number, b: number, d: number, h: number, fel: Gard[4]) => parti(a, b).map(([x, y]): Gard => [x, y, pe((x + y) / 2, d), h, fel]);
const curte = (a: number, b: number, d0: number, d1: number, fel: Curte[4]) => parti(a, b).map(([x, y]): Curte => { const m = (x + y) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [x, y, Math.min(u, v), Math.max(u, v), fel]; });
/** strada mare e cea din utmb-06, mersă invers: metrul de aici e 530 minus cel de acolo, laterala e aceeași (+ spre munte) */
const mare = <T extends unknown[]>(l: [number, number, ...T][]) => l.map(([a, b, ...r]): [number, number, ...T] => [Math.max(-40, 530 - b), Math.min(546, 530 - a), ...r]);

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 7, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 }, // strada mare din Les Contamines
  { de: 550, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 }, // ulița de pe lângă biserică
  { de: 700, lat: 3.2, pietris: 0.05, bolovani: 0, stanca: 0, mal: 0.05 }, // printre case
  { de: 765, lat: 3.4, pietris: 0.3, bolovani: 0, stanca: 0, mal: 0.05 },
  { de: 830, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 }, // peste Route de la Frasse
  { de: 844, lat: 3.4, pietris: 0.55, bolovani: 0.02, stanca: 0, mal: 0.05 }, // drumul de pietriș care taie serpentina
  { de: 905, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 },
  { de: 950, lat: 2.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 }, // ulița îngustă
  { de: 1036, lat: 1.5, pietris: 0.25, bolovani: 0, stanca: 0, mal: 0.1 }, // aleea dintre garduri
  { de: 1078, lat: 3.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 },
  { de: 1104, lat: 3, pietris: 0.6, bolovani: 0.02, stanca: 0, mal: 0.05 }, // pe lângă hambare
  { de: 1172, lat: 4.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.05 }, // La Frasse
  { de: 1322, lat: 4.4, pietris: 0.7, bolovani: 0.06, stanca: 0, mal: 0.1 }, // parcarea de unde pleacă drumul forestier
  { de: 1356, lat: 2.9, pietris: 0.8, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 1585, lat: 3.4, pietris: 0.85, bolovani: 0.12, stanca: 0, mal: 0.3 }, // drumul forestier, cu bolovani scoși de ape
  { de: 1935, lat: 3.2, pietris: 0.8, bolovani: 0.08, stanca: 0, mal: 0.3 },
  { de: 2345, lat: 1.5, pietris: 0.2, bolovani: 0.08, stanca: 0, mal: 0.5 }, // poteca prin molidiș, cu rădăcini
  { de: 2535, lat: 1.3, pietris: 0.35, bolovani: 0.45, stanca: 0.45, mal: 0.55 }, // porțiunea cu lespezi
  { de: 2602, lat: 1.2, pietris: 0.35, bolovani: 0.4, stanca: 0.1, mal: 0.35 },
  { de: 2690, lat: 1.3, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0.45 },
  { de: 2800, lat: 1.1, pietris: 0.3, bolovani: 0.45, stanca: 0.1, mal: 0.45 },
  { de: 2932, lat: 1.6, pietris: 0.5, bolovani: 0.2, stanca: 0, mal: 0.3 },
  { de: 2950, lat: 3.4, pietris: 0.8, bolovani: 0.08, stanca: 0, mal: 0.3 }, // iar drumul forestier
  { de: 3350, lat: 3, pietris: 0.75, bolovani: 0.14, stanca: 0, mal: 0.35 },
  { de: 3880, lat: 2.8, pietris: 0.8, bolovani: 0.1, stanca: 0, mal: 0.15 }, // drumul prin pășune
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, 548, 7.2, "asfalt"], [546, 702, 4, "asfalt"], [700, 768, 3.2, "asfalt"], [826, 845, 4.4, "asfalt"], [905, 952, 4, "asfalt"], [950, 1038, 2.8, "asfalt"], [1078, 1106, 3.6, "asfalt"], [1172, 1324, 4.4, "asfalt"]];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Les Contamines" }, { s: 290, nume: "Deasupra parcului" }, { s: 556, nume: "Biserica" }, { s: 632, nume: "Ulița de deasupra bisericii" }, { s: 838, nume: "Route de la Frasse" }, { s: 1000, nume: "Ulița îngustă" }, { s: 1172, nume: "La Frasse" }, { s: 1340, nume: "Parcarea de la marginea pădurii" }, { s: 1592, nume: "Drumul forestier" }, { s: 1680, nume: "Pajiștea cu case" },
  { s: 2075, nume: "Cotul drumului" }, { s: 2345, nume: "Începutul potecii" }, { s: 2490, nume: "Rădăcinile" }, { s: 2568, nume: "Lespezile" }, { s: 2834, nume: "Tăietura de pădure" }, { s: 2945, nume: "Iar pe drumul forestier" }, { s: 3892, nume: "Marginea pășunii" }, { s: 3987, nume: "Chalets du Truc" },
];

const STANCI: Reteta["stanci"] = [
  ...camp([[1370, 1580, 1.6, 2.6, 26, 0.15, 0.45], [1585, 1950, 1.8, 2.8, 40, 0.15, 0.5], [1780, 1810, -3.4, -2, 16, 0.25, 0.7], [2000, 2030, 3, 6, 8, 0.6, 1.8, 0.7], [2380, 2540, -3, 3, 24, 0.12, 0.4], [2540, 2600, 0.8, 3, 24, 0.2, 0.6], [2602, 2670, -3, 3, 60, 0.2, 0.7], [2800, 2830, -3, -0.9, 26, 0.35, 1.1], [2800, 2830, 0.9, 2.6, 16, 0.3, 0.8], [2895, 2912, -3.4, -0.8, 34, 0.3, 0.9], [2912, 2945, -2.6, 2.6, 24, 0.2, 0.6], [3150, 3880, 1.8, 2.8, 50, 0.12, 0.4], [3270, 3460, -4, -2.4, 24, 0.3, 0.9], [3900, 3990, -6, 6, 16, 0.15, 0.4]]),
  // stânca mare cu mușchi din dreapta, la capătul lespezilor
  [2590, pe(2590, -2.9), 2.8, 3, 4.6, 0.5, "muschi"], [2596, pe(2596, -3.4), 2.4, 2, 2.8, 0.5, "muschi"], [2818, pe(2818, -3.2), 1.6, 1, 1.9, 0.4, "muschi"], [2823, pe(2823, -3.7), 1.7, 1.1, 2.1, 0.4, "muschi"],
  [1266, pe(1266, -3), 0.5, 1.1, 0.6, 0.3], // lespedea în picioare de lângă stâlpul din La Frasse
];

/** tufe de foioase: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([
  [285, 410, 5.5, 9, 40, 0.7, 1.5, 1.2], [604, 626, -5, -3, 8, 0.6, 1, 1], [876, 903, 2.6, 5, 16, 0.6, 1.1, 1.1], [955, 995, 2.4, 5, 24, 0.8, 1.6, 1.4], [955, 1000, -5, -2.4, 24, 0.7, 1.4, 1.3], [1040, 1072, 1.6, 4, 24, 0.7, 1.4, 1.5], [1046, 1076, -4, -2, 18, 0.6, 1.2, 1.2],
  [1425, 1470, 3, 7, 34, 0.8, 1.8, 1.5], [1600, 1650, 3, 7, 14, 0.7, 1.4, 1.2], [1760, 2060, 3.4, 9, 130, 0.8, 2, 1.5], [1760, 2060, -9, -3.6, 130, 0.8, 1.9, 1.4], [2070, 2330, 3.6, 9, 90, 0.8, 1.9, 1.4], [2070, 2100, -9, -5, 16, 0.8, 1.6, 1.2],
  [2602, 2690, 1.8, 6, 50, 0.7, 1.7, 1.4], [2602, 2690, -6, -1.8, 44, 0.7, 1.7, 1.4], [2695, 2740, 1.6, 6, 26, 0.7, 1.5, 1.3], [2835, 2890, -9, -1.8, 60, 0.4, 0.9, 0.7], [2930, 2950, -6, -2.4, 14, 0.6, 1.3, 1.1],
  [3040, 3360, 3, 8, 120, 0.8, 1.8, 1.4], [3040, 3880, -7, -3.2, 170, 0.7, 1.7, 1.3], [3440, 3860, 3.2, 8, 80, 0.7, 1.7, 1.3], [3875, 3895, -6, -3, 14, 0.8, 1.7, 1.4],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1), d = intre(d0, d1); return [s, pe(s, d), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

const sectiunea: Reteta = {
  id: "tds-23", nume: "TDS 23: Les Contamines – Chalets du Truc", descriere: "Traseul cursei TDS, secțiunea 23",
  sensuri: [
    { nume: "Spre Chalets du Truc", verb: "Spre Chalets du Truc", bucata: "De la Les Contamines la Chalets du Truc", capat: "Ai ajuns la Chalets du Truc", rest: "Aici se termină secțiunea 23." },
    { nume: "Spre Les Contamines", verb: "Spre Les Contamines", bucata: "De la Chalets du Truc la Les Contamines", capat: "Ai ajuns la Les Contamines", rest: "Aici începe secțiunea 23." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 3986, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, coroane: 0.17, inierbat: 0.6, foioase: -60, rauLat: 2, ziduriInLung: true,
  vreme: { toamna: 0, nori: 0, senin: 1 },
  lumina: { piatra: 1.15, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e, padure: 1.35 }, pamantTon: [0.64, 0.67, 0.72], pamantNegru: [-322, -418],
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, sus: SUS,
  linii: [[-40, 540, 0, true], [-40, 540, -3.4, false]],
  curti: [
    ...mare<[number, number, Curte[4]]>([[-10, 570, -6.3, -3.6, "asfalt"], [-10, 40, 3.6, 5, "asfalt"], [55, 130, 3.6, 7, "asfalt"], [270, 345, 3.6, 7, "asfalt"], [262, 300, -9.5, -6.3, "asfalt"], [325, 385, -8, -6.3, "asfalt"], [420, 452, 3.6, 9, "asfalt"], [500, 570, -8.5, -6.3, "asfalt"]]),
    ...curte(552, 575, -6, -2, "asfalt"), ...curte(617, 636, -7, -2, "asfalt"), ...curte(695, 712, -9, 9, "asfalt"), ...curte(765, 800, 1.7, 5, "pietris"), ...curte(826, 845, -12, 12, "asfalt"), ...curte(846, 866, -6, -1.7, "pietris"), ...curte(925, 948, 2, 8, "asfalt"), ...curte(1022, 1036, -9, 9, "asfalt"), ...curte(1078, 1092, -9, 9, "asfalt"), ...curte(1230, 1258, 2.2, 12, "asfalt"), ...curte(1290, 1322, -3.6, -2.2, "pietris"), ...curte(1322, 1352, -6, 9, "pietris"), ...curte(2064, 2092, -3.4, -1.6, "pietris"), ...curte(2336, 2348, -4, -1.5, "pietris"),
  ],
  imprejmuiri: [
    ...mare<[number, number, Gard[4]]>([[132, 262, -6.9, 1.15, "lemn"], [138, 178, 7.4, 1.3, "zid"], [214, 232, 5, 0.8, "zid"], [342, 352, -9, 1.1, "lemn"], [344, 372, 5.4, 1, "zid"], [408, 455, -6.8, 0.8, "zid"], [455, 512, 4.7, 2.4, "zid"], [2, 45, -7.2, 1.3, "viu"]]),
    ...gard(572, 600, -2.5, 1.2, "zid"), ...gard(596, 612, 2.6, 2.3, "viu"), ...gard(612, 626, -2.8, 1.2, "viu"), ...gard(655, 670, 2.7, 2.2, "viu"), ...gard(882, 902, 2.4, 1.6, "viu"), ...gard(905, 945, -3, 2, "viu"), ...gard(1000, 1022, 2, 1.6, "viu"), ...gard(1044, 1076, -1.4, 1.2, "lemn"),
    ...gard(1182, 1196, -3, 1.5, "viu"), ...gard(1268, 1280, -4.2, 1.6, "beton"), ...gard(1358, 1384, 2.4, 1.7, "viu"), ...gard(1396, 1414, 2.3, 1.8, "viu"), ...gard(1515, 1550, 2.6, 0.9, "sarma"), ...gard(3820, 3868, 2.4, 0.9, "sarma"), ...gard(3905, 3986, -2.6, 0.95, "sarma"),
  ],
  felinare: [...mare<[number, number]>([[24, 250, 45, -6.6], [300, 560, 60, -6.6]]), [600, 602, 10, pe(600, 2.8)], [1000, 1002, 10, pe(1000, 2.6)], [1176, 1178, 10, pe(1176, 2.8)]],
  // casele din vale au parter tencuit și caturi de lemn; acoperișuri de ardezie, de tablă sau maro
  caseAltfel: [
    ...Array.from({ length: 306 }, (_, k): Casa => [k, { pereti: (["lemn", "crem", "lemn", "alb", "lemn", "lemn"] as const)[k % 6]!, acoperis: (["ardezie", "tabla", "maro", "ardezie"] as const)[k % 4]! }]),
    // strada mare: blocul cu balcoane din dreapta, vilele din stânga
    [14, { etaje: 5, pereti: "gri", acoperis: "maro" }], [21, { etaje: 4, pereti: "alb", acoperis: "maro" }], [28, { etaje: 4, pereti: "alb", acoperis: "maro" }], [32, { etaje: 4, pereti: "crem", acoperis: "maro" }], [53, { etaje: 3, pereti: "alb", acoperis: "maro" }], [65, { etaje: 3, pereti: "lemn", acoperis: "ardezie" }], [69, { etaje: 3, pereti: "lemn", acoperis: "ardezie" }], [73, { fel: -1 }], [74, { etaje: 5, pereti: "alb", acoperis: "maro" }], [79, { etaje: 3, pereti: "lemn", acoperis: "ardezie" }], [84, { etaje: 3, pereti: "lemn", acoperis: "ardezie" }],
    // biserica și ulița
    [122, { fel: 4, etaje: 2, pereti: "crem", acoperis: "ardezie" }], [133, { etaje: 2, pereti: "hambar", acoperis: "ardezie" }], [140, { etaje: 3, pereti: "alb", acoperis: "maro" }], [147, { etaje: 2, pereti: "alb", acoperis: "maro" }], [154, { etaje: 2, pereti: "alb", acoperis: "maro" }], [157, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [159, { etaje: 1, pereti: "alb", acoperis: "maro" }], [166, { etaje: 2, pereti: "alb", acoperis: "maro" }], [178, { etaje: 2, pereti: "crem", acoperis: "maro" }], [182, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [187, { etaje: 3, pereti: "lemn", acoperis: "maro" }],
    // drumul de pietriș, ulița îngustă
    [198, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [200, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [203, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [206, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [215, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [230, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [227, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [235, { etaje: 3, pereti: "lemn", acoperis: "maro" }], [238, { etaje: 3, pereti: "lemn", acoperis: "maro" }],
    // hambarele și casele din La Frasse
    [245, { etaje: 2, pereti: "hambar", acoperis: "tabla" }], [246, { etaje: 2, pereti: "alb", acoperis: "maro" }], [250, { etaje: 2, pereti: "hambar", acoperis: "ardezie" }], [252, { etaje: 2, pereti: "crem", acoperis: "maro" }], [255, { etaje: 1, pereti: "hambar", acoperis: "maro" }], [259, { etaje: 1, pereti: "hambar", acoperis: "maro" }], [260, { etaje: 2, pereti: "crem", acoperis: "ardezie" }], [267, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [278, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [279, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [293, { etaje: 1, pereti: "crem", acoperis: "tabla" }], [297, { etaje: 2, pereti: "lemn", acoperis: "maro" }],
    // casele din pajiște și cele de la Truc
    [298, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [299, { etaje: 1, pereti: "alb", acoperis: "tabla" }], [300, { etaje: 1, pereti: "hambar", acoperis: "ardezie" }], [301, { etaje: 1, pereti: "hambar", acoperis: "ardezie" }], [302, { etaje: 1, pereti: "hambar", acoperis: "ardezie" }], [303, { etaje: 2, pereti: "hambar", acoperis: "tabla" }], [304, { etaje: 1, pereti: "hambar", acoperis: "ardezie" }], [305, { etaje: 1, pereti: "hambar", acoperis: "tabla" }],
  ],
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, marcaje: [], pereti: [],
  stalpi: [[1308, pe(1308, -3), [["Chalets du Truc", "", 0], ["Les Contamines", "", 3.14]]], [2347, pe(2347, 2.6), [["Chalets du Truc", "", 0], ["La Frasse", "", 3.14]]], [2957, pe(2957, 3), [["Chalets du Truc", "", 0], ["Les Contamines", "", 3.14]]]],
  harti: [[1354, pe(1354, -4), 1342]],
  faraArbori: [[337, -307, 2.8], [299, -233, 2.6], [220, -8, 2.6], [345, -272, 9], [359, -296, 11], [350, -316, 11], [342, -331, 11], [337, -332, 10], [361, -323, 10], [349, -342, 10], [291.1,-199.8,0.4], [297,-222.8,0.4]], // crengi peste potecă, apoi tăietura de pădure din dreapta
  tufe: TUFE, tufeVerzi: true, arbori: [], codru: [[2384, 2600, 2], [2700, 2826, 2]], scari: [], fiare: [],
  cioturi: ([[2838, -3.4, 0.25, 0.5], [2846, -5, 0.3, 0.6], [2856, -4, 0.25, 0.4], [2866, -7, 0.3, 0.5], [2882, -2.7, 0.26, 0.5], [2888, -5, 0.3, 0.5]] as const).map(([s, d, r, h]) => [s, pe(s, d), r, h]),
  radacini: [[2384, 2470, 34], [2470, 2505, 60], [2736, 2760, 40], [2760, 2800, 10], [2840, 2890, 44]],
  busteni: ([[2410, -3.4, 18, 8, 0.14], [2416, -4.6, 30, 7, 0.12], [2790, -1.9, 12, 3.4, 0.22], [2892, -3, 60, 5, 0.08], [2896, -4.4, 20, 5, 0.07], [2901, -4, 100, 4, 0.08], [2905, -5.4, 45, 5, 0.09], [2910, -3.8, 130, 4, 0.07], [3098, -4, 10, 6, 0.12]] as const).map(([s, d, u, l, r]) => [s, pe(s, d), u, l, r]),
  fete: [...parti(1400, 2336), ...parti(2950, 3880)].flatMap(([a, b]): Reteta["fete"] => [[a, b, -7, 7, "iarba", 0.8]]).concat([[2470, 2505, 0.8, 5, "pamant", 0.7], [2872, 2915, 0.8, 9, "pamant", 0.8], [2384, 2400, -3, -0.8, "pamant", 0.6]]),
  plante: [...([[1400, 2336, 2.6, -7, -1.9, "brusture"], [1440, 2336, 1, -8, -2, "feriga"], [1590, 2336, 0.8, 2, 6, "brusture"], [2390, 2470, 0.8, -5, -1, "brusture"], [2695, 2825, 2, -6, -1, "brusture"], [2695, 2825, 0.8, 1, 5, "feriga"], [2952, 2978, 1.6, 2, 6, "brusture"], [3040, 3880, 2.4, -7, -1.9, "brusture"], [3300, 3880, 1.6, -7, -2, "feriga"], [3040, 3880, 0.8, 2, 6, "brusture"]] as const)].map(([a, b, n, d0, d1, fel]) => { const m = (a + b) / 2, u = pe(m, d0), v = pe(m, d1); return [a, b, fel, n, Math.min(u, v), Math.max(u, v)]; }),
  iarba: [[-40, 550, 0.4, 0, 0], [550, 1330, 0.45, 0.2, 0.1], [1330, 1600, 0.75, 0.35, 0.35], [1600, 1720, 0.8, 0.4, 0.4], [1720, 2345, 0.65, 0.2, 0.25], [2345, 2602, 0.5, 0.05, 0.05], [2602, 2700, 0.7, 0.2, 0.2], [2700, 2945, 0.55, 0.1, 0.1], [2945, 3880, 0.7, 0.25, 0.25], [3880, 4030, 0.55, 0.3, 0.1]],
};
export default sectiunea;
