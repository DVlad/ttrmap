// UTMB, secțiunea 14: Arête du Mont Favre – Maison Vieille. Metrii sunt de la Arête du Mont Favre (s = 0). Secunda din film ↔ metrul: din altitudinea scrisă pe imagine, potrivită cu relieful din 20 în 20 de secunde.
// Aici laterala se scrie după mers: + la dreapta, − la stânga; `pe` o întoarce cum o cere motorul. Masivul Mont Blanc stă în stânga, dincolo de Val Veny.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[34880, -18], [34900, 2], [34920, 26], [34940, 42], [34960, 62], [34980, 92], [35000, 122], [35020, 156], [35040, 186], [35060, 226], [35080, 264], [35100, 300], [35120, 362], [35140, 408], [35160, 460], [35180, 494], [35200, 530], [35220, 586], [35240, 640], [35260, 688], [35280, 725], [35300, 754], [35320, 776], [35340, 798], [35360, 820], [35380, 842], [35400, 872], [35420, 894], [35440, 906], [35460, 932], [35480, 980], [35500, 1040], [35520, 1088], [35540, 1136], [35560, 1186], [35580, 1250], [35600, 1310], [35620, 1366], [35640, 1416], [35660, 1460], [35680, 1500], [35700, 1532], [35720, 1572], [35740, 1612], [35760, 1658], [35780, 1722], [35800, 1776], [35820, 1822], [35840, 1876], [35860, 1932], [35880, 1984], [35900, 2032], [35920, 2080], [35940, 2132], [35960, 2188], [35980, 2238], [36000, 2288], [36020, 2336], [36040, 2380], [36060, 2416], [36080, 2450], [36100, 2498], [36120, 2550], [36140, 2616], [36160, 2682], [36180, 2744], [36200, 2800], [36220, 2848], [36240, 2894], [36260, 2940], [36280, 2990], [36300, 3040], [36320, 3092], [36340, 3148], [36360, 3196], [36380, 3240], [36400, 3296], [36420, 3354], [36440, 3400], [36460, 3444], [36480, 3490], [36500, 3548], [36520, 3594], [36540, 3632], [36560, 3672], [36580, 3716], [36600, 3754], [36620, 3790], [36640, 3834], [36660, 3894], [36680, 3962], [36700, 4030], [36720, 4100], [36740, 4172], [36760, 4244], [36780, 4316], [36800, 4384], [36820, 4446], [36830, 4478], [36840, 4506], [36860, 4552]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1): între primele două coturi, la stânga */
const SUS: Reteta["sus"] = [[-60, 22, -1], [22, 88, 1], [88, 4600, -1]];
const pe = (s: number, d: number) => +(s >= 22 && s <= 88 ? -d : d).toFixed(2);
/** sorți care ies mereu la fel */
let samanta = 23; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.5]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 1.2 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.8)).toFixed(2), 0.42]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 1.5, pietris: 0.75, bolovani: 0.3, stanca: 0, mal: 0.6 }, // pietriș cenușiu, pe muchia muntelui
  { de: 100, lat: 1.3, pietris: 0.65, bolovani: 0.25, stanca: 0, mal: 0.5 },
  { de: 390, lat: 1.6, pietris: 0.85, bolovani: 0.4, stanca: 0, mal: 0.4 }, // peste grohotiș
  { de: 475, lat: 1.5, pietris: 0.7, bolovani: 0.35, stanca: 0, mal: 0.6 },
  { de: 700, lat: 1.4, pietris: 0.45, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 755, lat: 1.7, pietris: 0.3, bolovani: 0.25, stanca: 0, mal: 0.6 }, // pământ ocru, cu făgașe
  { de: 895, lat: 1.3, pietris: 0.45, bolovani: 0.3, stanca: 0, mal: 0.6 },
  { de: 975, lat: 1.5, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 1320, lat: 1.5, pietris: 0.55, bolovani: 0.15, stanca: 0, mal: 0.3 },
  { de: 1470, lat: 1.3, pietris: 0.9, bolovani: 0.7, stanca: 0, mal: 0.1 }, // râpa Torrent du Blessu
  { de: 1582, lat: 1.4, pietris: 0.7, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 1925, lat: 2.1, pietris: 0.75, bolovani: 0.15, stanca: 0, mal: 0.5 }, // drum vechi, cenușiu
  { de: 2290, lat: 1.6, pietris: 0.55, bolovani: 0.35, stanca: 0, mal: 0.4 },
  { de: 2350, lat: 1.2, pietris: 0.25, bolovani: 0.15, stanca: 0, mal: 0.5 }, // pământ bătut, spre zadă
  { de: 2630, lat: 1.3, pietris: 0.45, bolovani: 0.45, stanca: 0, mal: 0.5 },
  { de: 3030, lat: 1.2, pietris: 0.3, bolovani: 0.2, stanca: 0, mal: 0.3 },
  { de: 3120, lat: 1.7, pietris: 0.55, bolovani: 0.45, stanca: 0, mal: 0.4 },
  { de: 3190, lat: 1.3, pietris: 0.35, bolovani: 0.2, stanca: 0, mal: 0.3 },
  { de: 3306, lat: 1.5, pietris: 0.9, bolovani: 0.1, stanca: 0, mal: 0 }, // peste pârtie
  { de: 3338, lat: 1.2, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 3435, lat: 2.6, pietris: 0.45, bolovani: 0.3, stanca: 0, mal: 0.2 },
  { de: 3508, lat: 1.4, pietris: 0.35, bolovani: 0.3, stanca: 0, mal: 0.5 }, // prin pădure
  { de: 4070, lat: 1.5, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 4120, lat: 3, pietris: 0.8, bolovani: 0.05, stanca: 0, mal: 0.1 }, // drumul pârtiei
  { de: 4192, lat: 1.6, pietris: 0.3, bolovani: 0.05, stanca: 0, mal: 0, verde: 0.45 }, // cărare prin fâneață
  { de: 4412, lat: 4, pietris: 0.8, bolovani: 0.05, stanca: 0, mal: 0 }, // curtea de la Maison Vieille
  { de: 4500, lat: 1.5, pietris: 0.3, bolovani: 0.05, stanca: 0, mal: 0.1 },
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Arête du Mont Favre" }, { s: 88, nume: "Cotul de sub muchie" }, { s: 130, nume: "Traversarea pajiștii" }, { s: 400, nume: "Grohotișul de sub Mont Favre" }, { s: 660, nume: "Stânca albă" }, { s: 735, nume: "Balta secată" }, { s: 770, nume: "Făgașele prin iarbă" }, { s: 900, nume: "Smirdarul" },
  { s: 1090, nume: "Printre bolovani" }, { s: 1200, nume: "Lago di Vesses" }, { s: 1470, nume: "Râpa cu zăpadă (Torrent du Blessu)" }, { s: 1585, nume: "Balconul spre ghețarul Miage" }, { s: 1876, nume: "Stâlpul din pajiște" }, { s: 1930, nume: "Drumul cel vechi" }, { s: 2390, nume: "Primele zade" }, { s: 2640, nume: "Printre zade și pietre" }, { s: 2925, nume: "Stâlpul de curent" },
  { s: 3010, nume: "Răscrucea din pajiște" }, { s: 3145, nume: "Lac Chécrouit" }, { s: 3310, nume: "Peste pârtie" }, { s: 3460, nume: "Drumul lat" }, { s: 3510, nume: "Intrarea în pădure" }, { s: 3632, nume: "Pe sub telescaun" }, { s: 4080, nume: "Ieșirea din pădure" }, { s: 4200, nume: "Fâneața" }, { s: 4440, nume: "Maison Vieille" },
];

/** Stânca la zi: [metrul, la dreapta (+) sau la stânga (−) mersului, lungime, lățime, cât iese, „bloc” = o piatră, „plan” = față plecată pe spate; la „plan”, ultimul număr e cât de deschisă e] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // muchia Mont Favre (34890–34980)
  [-12, 4, 8, 3, 1.2], [3, 4.5, 6, 2.4, 1], [48, -4, 5, 2, 0.9], [60, -5, 7, 2.6, 1], [96, 4, 6, 2.4, 1],
  // bolovani din pajiște (35100, 35210, 35256)
  [312, 8, 2.8, 2, 1.7, "bloc"], [556, 7, 3, 2.2, 1.5, "bloc"], [672, 4.5, 1.8, 1.5, 1.1, "bloc"], [679, -3, 1.6, 1.2, 0.8, "bloc"], [735, 9, 2.4, 1.6, 0.8, "bloc"],
  // stânca albă din stânga, cu iarbă deasupra (35210–35270)
  [632, -17, 26, 6, 3, "plan", 1.25], [660, -11, 28, 6, 3.6, "plan", 1.25], [684, -6, 22, 5, 3.4, "plan", 1.2], [702, -3.4, 15, 4.4, 3, "plan", 1.1],
  // blocurile de la balta secată (35286–35295)
  [742, -8, 7, 3, 1.6, "plan", 1.2], [737, -3, 1.8, 1.3, 0.8, "bloc"], [745, 2.6, 2, 1.5, 1, "bloc"], [748, 4.6, 1.6, 1.2, 0.7, "bloc"],
  [845, 2.6, 2.2, 1.4, 0.8, "bloc"], [901, 3, 8, 2, 0.8], [912, 3.4, 6, 2, 0.8],
  // printre bolovani (35520–35570)
  [1086, -5, 2.6, 1.8, 0.9, "bloc"], [1092, -8, 2.4, 1.6, 0.7, "bloc"], [1118, 6.5, 4.4, 2.6, 2.1, "bloc"], [1123, 10, 2.8, 2, 1.2, "bloc"], [1142, 7.5, 3.8, 2.4, 1.7, "bloc"], [1150, -9, 8, 3, 1.4], [1172, -7, 9, 3.4, 2], [1180, -5, 3, 2, 1.5, "bloc"], [1186, -9, 9, 3.6, 2.2], [1194, -4.6, 2, 1.5, 1.1, "bloc"], [1198, 3.6, 2.8, 1.8, 1.4, "bloc"], [1202, 5.6, 4.4, 2.6, 1.3, "bloc"], [1212, 9, 3, 2, 1, "bloc"],
  // râpa: capul de stâncă din dreapta și blocurile albe din stânga (35710–35716)
  [1546, 5.2, 13, 5, 4.6], [1556, 8, 9, 4, 3], [1548, -2.8, 2.2, 1.5, 1, "bloc"], [1551, -3.4, 1.6, 1.2, 0.8, "bloc"], [1566, 4.4, 2.6, 1.8, 1.4, "bloc"],
  [1788, 5, 5, 2, 0.8],
  // printre zade și pietre (36150–36285)
  [2392, 5, 4, 2, 1.2], [2652, 7, 3.4, 2.4, 1.9, "bloc"], [2662, 5, 2.4, 1.8, 1.2, "bloc"], [2668, 9, 3, 2, 1.4, "bloc"], [2770, 5, 1.8, 1.3, 0.9, "bloc"], [2828, 5, 2.4, 1.6, 0.9, "bloc"], [2898, 6, 2, 1.5, 1, "bloc"], [2914, 5, 2.6, 2, 1.4, "bloc"], [2920, 7, 2.4, 1.7, 1.2, "bloc"],
  [2944, 3.8, 2.6, 2, 1.7, "bloc"], [2948, 7, 9, 3, 1.4], [2956, 10, 10, 3.4, 1.8], [2950, -5, 3, 1.6, 0.6, "bloc"], [2962, -7, 6, 2.6, 0.8], [2982, -5.5, 3.2, 2.2, 1.5, "bloc"], [2990, -8, 3, 2, 1.1, "bloc"], [2996, -5, 2.4, 1.6, 0.8, "bloc"], [3108, -3.4, 1.8, 1.4, 1, "bloc"], [3080, 14, 9, 3, 1.4],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [-20, 20, 1, 6, 18, 0.2, 0.7], [40, 100, -7, 6, 26, 0.2, 0.7], [250, 390, 2, 10, 22, 0.25, 0.9], [398, 472, -14, 14, 70, 0.2, 0.75], [475, 640, -9, 12, 70, 0.2, 0.9], [600, 720, 2, 14, 60, 0.25, 0.9], [725, 756, -6, 9, 40, 0.3, 1.1],
  [760, 900, -9, 9, 24, 0.2, 0.7], [1080, 1215, -13, 13, 80, 0.3, 1.5], [1474, 1580, -13, -1, 34, 0.2, 0.8], [1518, 1580, 1, 13, 30, 0.2, 0.8], [1590, 1800, 2, 9, 30, 0.2, 0.9], [2280, 2330, -5, 5, 14, 0.2, 0.7], [2636, 2720, -8, 10, 40, 0.3, 1.2], [2740, 2930, -8, 10, 60, 0.3, 1.2], [2930, 3006, -11, 11, 70, 0.4, 1.7], [3040, 3180, -6, 8, 30, 0.2, 0.8],
]);

/** smirdar, afin și ienupăr, apoi arini, spre pădure: [de la, până la, laterala de la, până la, câte, raza de la, până la, înălțimea față de rază] */
const TUFE: Reteta["tufe"] = ([[230, 390, 2.6, 14, 60, 0.4, 1, 0.55], [890, 985, 5, 20, 90, 0.5, 1.2, 0.6], [1100, 1210, 5, 16, 16, 0.4, 0.9, 0.5], [1305, 1345, 3, 12, 24, 0.5, 1, 0.55], [1440, 1480, 1.8, 12, 40, 0.6, 1.2, 0.75], [1520, 1560, 1.8, 14, 34, 0.5, 1.1, 0.7], [1526, 1545, -1.6, -8, 14, 0.5, 1, 0.7], [1630, 1820, 3, 14, 60, 0.4, 1.1, 0.55], [2370, 2480, 2, 14, 90, 0.4, 1.1, 0.6], [2490, 2600, 2, 14, 80, 0.5, 1.2, 0.65], [2640, 2930, 3, 14, 50, 0.4, 1, 0.55], [3150, 3300, 2.4, 14, 60, 0.4, 0.9, 0.5],
  [3500, 3700, 2.4, 9, 190, 1, 2.3, 1.1], [3500, 3700, -1.6, -8, 90, 0.6, 1.3, 0.9], [3700, 3900, 1.7, 7, 130, 0.7, 1.5, 0.95], [3700, 3860, -1.6, -8, 70, 0.6, 1.3, 0.9], [3900, 4070, 2, 7, 60, 0.5, 1.2, 0.8]] as const)
  .flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1); return [s, pe(s, intre(d0, d1)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

const FETE: Reteta["fete"] = ([
  [-40, 20, 0.7, 4, "grohotis", 0.6], [40, 92, -4, -0.7, "grohotis", 0.6], [92, 112, -3, 4, "grohotis", 0.6], [398, 472, -26, 26, "grohotis", 0.95], [575, 600, -6, 8, "grohotis", 0.8], [655, 712, -24, -2.6, "neted", 1],
  [727, 756, 1, 26, "grohotis", 0.85], [828, 850, -0.7, 0.7, "neted", 0.8], 
  [1476, 1578, -30, 1.5, "grohotis", 1], [1486, 1512, 1.2, 34, "pamant", 1], [1516, 1578, 1.5, 34, "grohotis", 1], [1476, 1486, 1.5, 34, "grohotis", 0.8], [2288, 2325, 0.8, 5, "pamant", 0.7], [2992, 3012, -3, 9, "grohotis", 0.5], [3128, 3178, 0.8, 5, "pamant", 0.35], [3440, 3500, 1, 4, "pamant", 0.35], [3306, 3340, -60, 80, "pamant", 1], [3306, 3340, -60, 80, "grohotis", 0.25],
] as const).map(([a, b, d0, d1, fel, tare]) => { const [u, v] = [pe((a + b) / 2, d0), pe((a + b) / 2, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

/** Zăpada din iulie: limba din râpă, tăiată de potecă, petecele de deasupra ei și cel de la obârșia văii din dreapta. */
const ZAPADA: Reteta["peticeZapada"] = [[-534, 640, 23, 12, 50], [-505, 672, 12, 5, 40], [-478, 696, 13, 4, 42], [-566, 606, 5, 17, 35], [-86, 212, 9, 15, 20], [-900, 1185, 30, 8, 30], [-790, 1250, 34, 8, 20], [-1010, 1240, 24, 6, 60]];

const PERICULOASE: Reteta["periculoase"] = [
  // râpa Torrent du Blessu: grohotiș care fuge, cu limba de zăpadă până la marginea potecii și panta care cade în stânga
  [1476, 1562],
];

const sectiunea: Reteta = {
  id: "utmb-14", nume: "UTMB 14: Arête du Mont Favre – Maison Vieille", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 14",
  sensuri: [
    { nume: "Spre Maison Vieille", verb: "Spre Maison Vieille", bucata: "De la Arête du Mont Favre la Maison Vieille", capat: "Ai ajuns la Maison Vieille", rest: "Aici se termină secțiunea 14." },
    { nume: "Spre Arête du Mont Favre", verb: "Spre Arête du Mont Favre", bucata: "De la Maison Vieille la Arête du Mont Favre", capat: "Ai ajuns la Arête du Mont Favre", rest: "Aici începe secțiunea 14." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 4536, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, granit: [-1100, -1300, 326, 800], neaPoza: [650, 0.36, 1.3], zareDinPoza: 0.9, zarePadure: [2950, -2050, 850], jnepeni: 345, sist: true, lespezi: 0.42, inierbat: 0.35, tufeVerzi: true, coroane: 0.2, vreme: { toamna: 0, nori: 0, senin: 1 }, peticeZapada: ZAPADA,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 0.75, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, pamantGalben: [[465, 425], [313, 256], [241, 30]], galbenTon: [1.12, 1.3, 1.6], pamantTon: [0.82, 0.78, 0.72],
  ancore: ANCORE, bucati: BUCATI, drumuri: [], locuri: LOCURI, sus: SUS,
  // curtea de pietriș de la Maison Vieille
  curti: [[4412, 4498, -10, 10, "pietris"]],
  // jgheabul de tablă de pe marginea potecii, la telescaun
  imprejmuiri: [[3628, 3668, 1.9, 0.3, "glisiera"]],
  lacuri: [[-640, 865, 20, 13], [622, -326, 31, 43]],
  santuri: [[765, 890, 1, 0.5, 0.25], [1012, 1040, 1.1, 0.4, 0.2], [1655, 1780, -1, 0.5, 0.18], [1985, 2070, -1.4, 0.7, 0.3]],
  telescaune: [{ stalpi: [[885, -749], [914, -661], [940, -583]], h: 11 }],
  
  caseAltfel: [[0, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [1, { fel: -1 }], [2, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }]],
  casePuse: [[4446, 13, 11, 8, 1, "piatra", 0], [4462, 14, 11, 9, 2, "roz", 0]],
  lanturi: [], periculoase: PERICULOASE, hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE,
  marcaje: [], stalpi: [[1876, -2.2, [["Maison Vieille", "", 0], ["Rifugio Elisabetta", "", 180]]], [3014, 2.6, [["Maison Vieille", "", 0]]], [4504, 2.6, [["Courmayeur", "", 0], ["Lac Chécrouit", "", 180]]]],
  pereti: [], arbori: [[1722, 15, 5], [1708, -14, 3], [2433, -3.2, 9], [2660, 3, 9], [2742, 3.4, 10], [2801, 3, 9]], codru: [[3505, 3625, 6], [3660, 4085, 11]],
  plante: [[3505, 4090, "brusture", 1.4, -6, 6], [3505, 4090, "zburatoare", 0.6, -7, 7], [3700, 4080, "feriga", 0.8, 1.5, 7]], fiare: [[2925, 11, 9, false], [3352, 14, 8, false]], scari: [], busteni: [], cioturi: [], radacini: [],
  fete: FETE,
  iarba: [[-40, 400, 0.45, 0.9, 0.1], [400, 760, 0.32, 0.4, 0], [760, 1300, 0.42, 0.6, 0.1], [1300, 1590, 0.45, 0.5, 0.1], [1590, 1880, 0.5, 1, 0.1], [1880, 2300, 0.45, 0.9, 0.1], [2300, 2640, 0.5, 0.4, 0.1], [2640, 3180, 0.42, 0.4, 0.1], [3180, 3500, 0.5, 0.5, 0.1], [3500, 4085, 0.9, 0.4, 0.5], [4085, 4190, 0.5, 0.4, 0.1], [4190, 4400, 0.6, 0.9, 0.3], [4400, 4600, 0.38, 0.8, 0.1]],
};
export default sectiunea;
