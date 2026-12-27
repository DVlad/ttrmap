// TDS, secțiunea 13: Cormet de Roselend – Col de la Sauce. Metrii sunt de la Cormet de Roselend (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[37530, 37], [37536, 48], [37545, 66], [37580, 146], [37616, 235], [37740, 485], [37785, 604], [37850, 777], [37900, 910], [37940, 1016], [37970, 1096], [38000, 1141], [38030, 1200], [38060, 1268], [38100, 1341], [38140, 1396], [38160, 1440], [38180, 1474], [38200, 1491], [38220, 1523], [38260, 1551], [38300, 1596], [38330, 1623], [38360, 1651], [38390, 1682], [38420, 1718], [38480, 1771], [38520, 1796], [38560, 1831], [38600, 1866], [38640, 1913], [38680, 1943], [38700, 1959], [38740, 1996], [38760, 2036], [38780, 2056], [38800, 2076], [38840, 2124], [38880, 2182], [38920, 2231], [38960, 2271], [39000, 2294], [39040, 2316], [39080, 2371], [39120, 2402], [39160, 2436], [39200, 2473], [39240, 2504], [39260, 2526], [39280, 2551], [39300, 2581], [39330, 2636], [39350, 2690], [39370, 2728], [39400, 2816], [39420, 2856], [39455, 2907]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 12, -1], [12, 830, 1], [830, 2261, -1], [2261, 2431, 1], [2431, 2996, -1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)![2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);

/** sorți care ies mereu la fel */
let samanta = 13; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.55]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1), l0 = bucataLat(s) / 2; return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), l0 + 0.3 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.45]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 0.8, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.4 }, // pajiștea de sub șosea, ca la capătul secțiunii 12
  { de: 32, lat: 2.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // peste șosea
  { de: 42, lat: 0.8, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0.3 }, // urcușul pe mal
  { de: 60, lat: 0.6, pietris: 0.05, bolovani: 0.02, stanca: 0, mal: 0.1, verde: 0.7 }, // iarbă călcată, deasupra mașinilor
  { de: 218, lat: 0.9, pietris: 0.6, bolovani: 0.15, stanca: 0, mal: 0.3 }, // coborârea în drum
  { de: 232, lat: 4.2, pietris: 0.92, bolovani: 0.06, stanca: 0, mal: 0.1 }, // drumul de pietriș
  { de: 340, lat: 3.6, pietris: 0.85, bolovani: 0.06, stanca: 0, mal: 0.15, verde: 0.18 }, // cu iarbă pe mijloc
  { de: 470, lat: 4.8, pietris: 0.95, bolovani: 0.06, stanca: 0, mal: 0.1 }, // sub malul de stâncă
  { de: 606, lat: 3.6, pietris: 0.88, bolovani: 0.05, stanca: 0, mal: 0.15, verde: 0.1 },
  { de: 890, lat: 3.8, pietris: 0.9, bolovani: 0.08, stanca: 0, mal: 0.15, verde: 0.12 },
  { de: 1096, lat: 1.8, pietris: 0.65, bolovani: 0.45, stanca: 0, mal: 0.4, verde: 0.12 }, // poteca se desparte de drum: făgaș cu pietre
  { de: 1142, lat: 0.5, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.15 }, // firul din pajiște
  { de: 1194, lat: 0.9, pietris: 0.8, bolovani: 0.5, stanca: 0, mal: 0.4 }, // ogașul cu pietre
  { de: 1204, lat: 0.5, pietris: 0.12, bolovani: 0.04, stanca: 0, mal: 0.25 },
  { de: 1396, lat: 0.8, pietris: 0.75, bolovani: 0.35, stanca: 0.5, mal: 0.3 }, // pe șist, pe sub larice
  { de: 1448, lat: 0.5, pietris: 0.35, bolovani: 0.12, stanca: 0, mal: 0.25 },
  { de: 1600, lat: 0.55, pietris: 0.35, bolovani: 0.2, stanca: 0, mal: 0.35 },
  { de: 1648, lat: 0.7, pietris: 0.8, bolovani: 0.35, stanca: 0.1, mal: 0.3 },
  { de: 1676, lat: 1.2, pietris: 0.75, bolovani: 0.6, stanca: 0.55, mal: 0 }, // peste pârâu, pe lespezi
  { de: 1692, lat: 0.8, pietris: 0.8, bolovani: 0.2, stanca: 0, mal: 0.15 }, // mușuroiul albicios
  { de: 1712, lat: 0.5, pietris: 0.2, bolovani: 0.06, stanca: 0, mal: 0.2 },
  { de: 1826, lat: 0.6, pietris: 0.4, bolovani: 0.12, stanca: 0, mal: 0.3 }, // printre smirdari
  { de: 1950, lat: 1.4, pietris: 0.75, bolovani: 0.15, stanca: 0, mal: 0.4 }, // cotul, unde se întâlnesc potecile
  { de: 1966, lat: 0.8, pietris: 0.65, bolovani: 0.15, stanca: 0, mal: 0.3 },
  { de: 1990, lat: 1, pietris: 0.92, bolovani: 0.4, stanca: 0.1, mal: 0.4 }, // șanțul cu pietriș de șist
  { de: 2034, lat: 1.5, pietris: 0.35, bolovani: 0.2, stanca: 0.9, mal: 0 }, // lespedea de șist
  { de: 2050, lat: 0.7, pietris: 0.4, bolovani: 0.08, stanca: 0, mal: 0.3 },
  { de: 2062, lat: 1.2, pietris: 0.45, bolovani: 0.04, stanca: 0, mal: 0.6 }, // pământ galben, rupt
  { de: 2084, lat: 0.6, pietris: 0.12, bolovani: 0.05, stanca: 0, mal: 0.3 },
  { de: 2130, lat: 0.7, pietris: 0.4, bolovani: 0.2, stanca: 0, mal: 0.35 },
  { de: 2162, lat: 0.6, pietris: 0.12, bolovani: 0.03, stanca: 0, mal: 0.15 },
  { de: 2252, lat: 1.3, pietris: 0.8, bolovani: 0.35, stanca: 0.1, mal: 0.4 }, // făgașele spălate de ape
  { de: 2312, lat: 0.6, pietris: 0.2, bolovani: 0.05, stanca: 0, mal: 0.25 },
  { de: 2424, lat: 1.3, pietris: 0.2, bolovani: 0.05, stanca: 0, mal: 0.2, verde: 0.3 }, // două fire, unul lângă altul
  { de: 2516, lat: 0.6, pietris: 0.25, bolovani: 0.06, stanca: 0, mal: 0.3 }, // de-a curmezișul coastei
  { de: 2546, lat: 0.9, pietris: 0.88, bolovani: 0.35, stanca: 0.1, mal: 0.3 }, // sub stânca neagră
  { de: 2572, lat: 0.6, pietris: 0.2, bolovani: 0.05, stanca: 0, mal: 0.3 },
  { de: 2836, lat: 1.4, pietris: 0.9, bolovani: 0.12, stanca: 0, mal: 0.15 }, // pietriș albicios
  { de: 2884, lat: 0.7, pietris: 0.12, bolovani: 0.03, stanca: 0, mal: 0.2 },
  { de: 2900, lat: 2.4, pietris: 0.3, bolovani: 0.04, stanca: 0, mal: 0 }, // locul călcat de la indicator
  { de: 2914, lat: 0.6, pietris: 0.25, bolovani: 0.05, stanca: 0, mal: 0.1 }, // ca la începutul secțiunii 14
];
const bucataLat = (s: number) => [...BUCATI].reverse().find((q) => q.de <= s)?.lat ?? 1;
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Cormet de Roselend" }, { s: 37, nume: "Peste șosea" }, { s: 66, nume: "Pajiștea de deasupra parcării" }, { s: 235, nume: "Drumul de pietriș" }, { s: 485, nume: "Malul de stâncă" }, { s: 700, nume: "Drumul prin pajiște" }, { s: 910, nume: "Sub coasta de șist" }, { s: 1098, nume: "Poteca se desparte de drum" },
  { s: 1200, nume: "Ogașul cu pietre" }, { s: 1400, nume: "Laricele de pe șist" }, { s: 1470, nume: "Lângă râpa albă" }, { s: 1684, nume: "Pârâul Dou" }, { s: 1740, nume: "Pajiștea de peste pârâu" }, { s: 1830, nume: "Printre smirdari" }, { s: 1958, nume: "Cotul potecilor" }, { s: 2036, nume: "Lespedea de șist" }, { s: 2066, nume: "Pământul galben" },
  { s: 2180, nume: "Pajiștea cu măcriș" }, { s: 2256, nume: "Făgașele spălate de ape" }, { s: 2430, nume: "Pajiștea de sus" }, { s: 2550, nume: "Sub stânca neagră" }, { s: 2700, nume: "Coasta de sub șa" }, { s: 2900, nume: "Col de la Sauce" },
];

/** Stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, felul, cât de deschisă e la „plan”] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // pietrele din malul drumului (37640, 37700)
  [282, 5.4, 1.8, 1.3, 0.8, "bloc"], [290, 6.5, 1.5, 1.2, 0.6, "bloc"], [404, 5, 1.7, 1.2, 0.8, "bloc"],
  // malul tăiat în stâncă, la stânga drumului (37735–37785)
  [484, 3.6, 10, 2.2, 1.5, "plan", 1], [499, 3.7, 14, 2.4, 2, "plan", 1.1], [517, 3.8, 14, 2.4, 1.8, "plan", 1.15], [536, 3.8, 12, 2.2, 1.6, "plan", 1.1], [560, 3.6, 16, 2.4, 2.1, "plan", 1.2], [578, 3.6, 14, 2.2, 1.7, "plan", 1.2], [596, 3.6, 8, 1.8, 1, "plan", 1.1],
  // șistul din dreapta drumului (37900, 37940, 37970)
  [906, -4.6, 10, 2.8, 1.4], [916, -5.6, 8, 2.8, 1.5], [1012, -5, 12, 3, 1.9], [1024, -6, 10, 3, 1.8], [1104, -9, 14, 4, 1.4], [1116, -11, 10, 4, 1.3],
  // malul cu larice și lespezile din potecă (38090, 38140)
  [1322, -4, 5, 1.8, 0.9], [1392, -2.9, 7, 2, 1.1], [1401, -3.2, 6, 2, 1.2], [1412, 2, 2.4, 1.2, 0.4],
  // peste pârâu: lespezi albicioase la stânga, peretele negru la dreapta (38384–38396)
  [1676, 4.4, 7, 2.6, 0.7], [1688, 5, 8, 3, 0.8], [1682, -6, 13, 3, 3, "plan", 0.6], [1693, -7.4, 12, 3, 3.2, "plan", 0.6], [1681, -4, 3.4, 1.8, 0.7],
  // șanțul de șist și lespedea (38740–38775)
  [2006, -2.4, 8, 2, 0.9], [2020, -2.6, 12, 2.4, 1.7, "plan", 0.65], [2034, -3, 13, 2.6, 2.1, "plan", 0.65], [2045, -3.4, 9, 2.4, 1.8, "plan", 0.65], [2042, 2.2, 4, 1.4, 0.35],
  // stânca neagră de deasupra coastei (39275–39295)
  [2549, -4.6, 13, 2.8, 2.6, "plan", 0.6], [2562, -5, 13, 3, 3, "plan", 0.6], [2858, -6, 12, 2.6, 0.9],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);
const STANCI: Reteta["stanci"] = camp([[240, 480, 2.6, 9, 30, 0.15, 0.6], [470, 606, 2.8, 4, 40, 0.12, 0.4], [600, 890, -8, 9, 24, 0.12, 0.45], [780, 800, 2.4, 7, 24, 0.12, 0.4], [895, 1096, -2.4, -9, 90, 0.15, 0.7], [1096, 1142, -4, 2, 40, 0.12, 0.5], [1190, 1206, -5, 4, 30, 0.12, 0.45], [1300, 1450, -1, -7, 40, 0.15, 0.6], [1450, 1540, 2, 16, 60, 0.15, 0.7], [1600, 1670, 2, 12, 40, 0.15, 0.7], [1670, 1700, -7, 8, 60, 0.15, 0.8], [1700, 1960, -8, 8, 24, 0.12, 0.45], [1986, 2052, -3, 3, 60, 0.12, 0.5], [2060, 2084, -3, 3, 8, 0.1, 0.3], [2130, 2160, -4, 4, 14, 0.12, 0.4], [2250, 2312, -4, 6, 60, 0.12, 0.55], [2544, 2576, -5, 3, 40, 0.12, 0.5], [2576, 2830, -8, 8, 16, 0.15, 0.5], [2830, 2890, -8, 4, 40, 0.1, 0.4]]);

/** smirdar, afin, anini pitici: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([
  [380, 480, 4.4, 10, 34, 0.5, 1, 0.6], [490, 606, 6.4, 13, 90, 0.5, 1.1, 0.6], [640, 680, 4.4, 11, 34, 0.5, 1.1, 0.6], [470, 640, -3.4, -7, 40, 0.4, 0.9, 0.7], [920, 1096, -4.4, -13, 130, 0.5, 1.2, 0.7], [960, 1080, 3.2, 6, 40, 0.4, 0.9, 0.8], [1100, 1150, -3, -12, 60, 0.5, 1.2, 0.7],
  [1300, 1350, -2.6, -9, 40, 0.5, 1.1, 0.7], [1404, 1462, -1.8, -9, 90, 0.6, 1.3, 0.8], [1424, 1446, 1.5, 4, 14, 0.5, 0.9, 0.7], [1505, 1560, -1.7, -9, 90, 0.5, 1.1, 0.7], [1580, 1680, -2.4, -14, 210, 0.5, 1.2, 0.65], [1610, 1640, -1.4, -3, 20, 0.4, 0.7, 0.6], [1700, 1712, -2, -4, 5, 0.5, 0.8, 0.7],
  [1762, 1800, -1.5, -8, 50, 0.4, 0.9, 0.5], [1764, 1780, 1.5, 6, 18, 0.4, 0.9, 0.5], [1826, 1866, -1.4, -6, 60, 0.4, 0.9, 0.6], [1826, 1858, 1.4, 7, 60, 0.4, 1, 0.6], [1870, 1956, -1.3, -8, 130, 0.4, 0.9, 0.5], [1870, 1956, 1.3, 8, 130, 0.4, 0.9, 0.5], [1990, 2050, -4.5, -10, 60, 0.4, 1, 0.6],
  [2090, 2150, -2, -8, 40, 0.4, 0.8, 0.45], [2270, 2350, -4, -12, 60, 0.4, 0.9, 0.45], [2460, 2516, -1.8, -9, 60, 0.35, 0.7, 0.4], [2520, 2640, -1.7, -13, 210, 0.4, 1, 0.55], [2640, 2720, -3, -12, 60, 0.4, 0.8, 0.45],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1); return [s, pe(s, Math.sign(d0) * Math.max(Math.abs(intre(d0, d1)), bucataLat(s) / 2 + r + 0.15)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

const FETE: Reteta["fete"] = ([
  [478, 606, 2.4, 4.5, "grohotis", 0.6], [780, 802, 2, 8, "grohotis", 0.55], [900, 924, -9, -2, "grohotis", 0.6], [1000, 1040, -8, -2, "grohotis", 0.7], [1100, 1140, -3.4, 1, "grohotis", 0.45], [1194, 1204, -5, 1, "grohotis", 0.5], [1390, 1406, -5, 1, "grohotis", 0.6],
  [1462, 1512, 2.5, 16, "grohotis", 0.6], [1640, 1676, 2, 12, "grohotis", 0.55], [1674, 1694, -7, 9, "grohotis", 0.85], [1694, 1710, -5, 7, "grohotis", 0.5], [1955, 1963, -1.2, 1.6, "pamant", 0.5], [1994, 2052, -4, 1.4, "grohotis", 0.85], [2067, 2080, -1.2, 2.6, "galben", 0.6],
  [2252, 2270, -2, 6, "grohotis", 0.7], [2270, 2314, -2, 4, "pamant", 0.6], [2546, 2572, -5, 1.5, "grohotis", 0.8], [2836, 2884, -3, 3, "grohotis", 0.6], [2850, 2896, 8, 26, "pamant", 0.75], [2896, 2912, -2, 4.5, "pamant", 0.7],
] as const).map(([a, b, d0, d1, fel, tare]) => { const m = (a + b) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

/** țărușii albi cu vârf roșu de lângă potecă: [metrul, la stânga (+) sau la dreapta (−), înălțimea] */
const TARUSI = ([[1410, 1.6, 1.1], [1508, 1, 0.9], [1554, -1.4, 0.9], [1698, -3, 1.8], [1812, 1.3, 0.9], [1964, -2, 0.9], [2152, -2.4, 1], [2258, 2, 1.1], [2362, 0.9, 1], [2420, -1.5, 1.1], [2456, 2.4, 0.9], [2514, -1.3, 1], [2584, -1.2, 1]] as const).map(([s, d, h]) => ({ s, lateral: pe(s, d), h, culori: "rosu" as const }));

const sectiunea: Reteta = {
  id: "tds-13", nume: "TDS 13: Cormet de Roselend – Col de la Sauce", descriere: "Traseul cursei TDS, secțiunea 13",
  sensuri: [
    { nume: "Spre Col de la Sauce", verb: "Spre Col de la Sauce", bucata: "De la Cormet de Roselend la Col de la Sauce", capat: "Ai ajuns la Col de la Sauce", rest: "Aici se termină secțiunea 13." },
    { nume: "Spre Cormet de Roselend", verb: "Spre Cormet de Roselend", bucata: "De la Col de la Sauce la Cormet de Roselend", capat: "Ai ajuns la Cormet de Roselend", rest: "Aici începe secțiunea 13." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 2946, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, inierbat: 0.7, brauriZare: true, rauLat: 0.35, sist: true, lespezi: 0.4, tufeVerzi: true, zapadaCurata: true,
  vreme: { toamna: 0, nori: 0, senin: 1 }, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1.25, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, pamantTon: [0.66, 0.59, 0.51],
  ancore: ANCORE, bucati: BUCATI, drumuri: [], locuri: LOCURI, sus: SUS,
  // șoseaua din șa, după poza aeriană
  sosele: [[6.5, [-365.4, 1123.2], [-340.4, 1123.2], [-302.8, 1116.1], [-261.1, 1105.7], [-223.5, 1095.2], [-181.8, 1080.6], [-152.6, 1059.8], [-140.1, 1034.8], [-135.5, 1001.4], [-134.6, 963.9], [-130.9, 934.7], [-119.2, 909.7], [-98.3, 886.7], [-65.0, 863.8], [-31.6, 843.8], [1.8, 830.4], [43.5, 824.2], [85.3, 824.6], [135.4, 833.3]]],
  // petice de zăpadă rămase deasupra coastei, la dreapta (39340–39370)
  peticeZapada: [[90, -958, 15, 4.5, 25], [62, -985, 6, 2.4, 30]],
  stalpiVopsiti: TARUSI,
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, marcaje: [], stalpi: [[47, pe(47, 3), [["Col de la Sauce", "", 0]]], [2905, pe(2905, -2.6), [["La Gittaz", "", 0], ["Cormet de Roselend", "", 3.14]]]], pereti: [], arbori: [[1326, pe(1326, -7), 4.5], [1434, pe(1434, -2.6), 4.5]], codru: [],
  fete: FETE, plante: [[54, 90, "stevie", 2, -5, 9], [120, 160, "stevie", 0.8, -5, 7], [390, 420, "brusture", 1.2, 3, 7], [880, 910, "brusture", 1.4, 2.6, 6], [2176, 2216, "stevie", 4, -9, -0.8], [2110, 2150, "brusture", 0.5, -5, 5]], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [[-40, 24, 0.45, 0.4, 0.1], [24, 47, 0.01, 0, 0], [47, 232, 0.6, 0.6, 0.15], [232, 480, 0.55, 0.45, 0.2], [480, 890, 0.6, 0.5, 0.2], [890, 1096, 0.6, 0.35, 0.15], [1096, 1396, 0.55, 0.45, 0.12], [1396, 1712, 0.6, 0.45, 0.12], [1712, 1826, 0.6, 0.4, 0.1], [1826, 1960, 0.5, 0.3, 0.05], [1960, 2250, 0.5, 0.4, 0.08], [2250, 2320, 0.3, 0.3, 0], [2320, 2540, 0.4, 0.45, 0.03], [2540, 2830, 0.4, 0.45, 0.05], [2830, 2996, 0.35, 0.35, 0.05]],
};
export default sectiunea;
