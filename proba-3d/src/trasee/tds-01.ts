// TDS, secțiunea 1: Rifugio Elisabetta – Col des Chavannes. Metrii sunt de la capătul punții de sub Rifugio Elisabetta (s = 0). Secunda din film ↔ metrul vine din altitudinea scrisă pe imagine (cu 7 m peste relief), din serpentine, pâraie și punte.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[10060, -75], [10076, -40], [10091, -12], [10100, 6], [10125, 55], [10155, 112], [10184, 172], [10200, 204], [10230, 262], [10260, 318], [10285, 364], [10308, 410], [10318, 436], [10330, 458], [10350, 498], [10380, 550], [10402, 592], [10418, 630], [10432, 662], [10446, 694], [10460, 735], [10473, 782], [10488, 806], [10515, 860], [10530, 892], [10560, 952], [10572, 975], [10590, 1012], [10610, 1060], [10625, 1095], [10640, 1120], [10650, 1134], [10670, 1154], [10690, 1176], [10710, 1206], [10730, 1224], [10750, 1248], [10770, 1260], [10790, 1276], [10810, 1292], [10830, 1306], [10855, 1344], [10870, 1352], [10890, 1370], [10910, 1406], [10930, 1420], [10943, 1454], [10990, 1490], [11010, 1518], [11019, 1538], [11030, 1542], [11050, 1562], [11070, 1598], [11090, 1622], [11110, 1642], [11122, 1656], [11130, 1662], [11150, 1690], [11170, 1720], [11183, 1742], [11210, 1758], [11230, 1774], [11250, 1800], [11258, 1808], [11270, 1812], [11290, 1836], [11310, 1858], [11330, 1886], [11350, 1914], [11370, 1934], [11390, 1956], [11410, 1978], [11430, 2012], [11450, 2030], [11468, 2052], [11490, 2068], [11510, 2088], [11530, 2102], [11550, 2126], [11570, 2144], [11590, 2166], [11610, 2186], [11632, 2216], [11650, 2220], [11661, 2238], [11690, 2256], [11710, 2262], [11730, 2286], [11750, 2314], [11770, 2330], [11783, 2356], [11810, 2384], [11830, 2406], [11850, 2440], [11870, 2488], [11890, 2502], [11910, 2510], [11930, 2534], [11950, 2544], [11970, 2586], [11980, 2636], [12010, 2652], [12030, 2676], [12050, 2680], [12070, 2696], [12090, 2734], [12110, 2782], [12130, 2812], [12150, 2832], [12170, 2856], [12190, 2896], [12210, 2908], [12230, 2926], [12250, 2954], [12270, 2984], [12293, 3003], [12330, 3022], [12338, 3044], [12370, 3060], [12390, 3074], [12410, 3096], [12430, 3112], [12440, 3118], [12465, 3155], [12490, 3175], [12510, 3215]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1): se schimbă la fiecare serpentină */
const SUS: Reteta["sus"] = [[-40, 1344, 1], [1344, 1454, -1], [1454, 1538, 1], [1538, 1656, -1], [1656, 1742, 1], [1742, 1808, -1], [1808, 2012, 1], [2012, 2052, -1], [2052, 2216, 1], [2216, 2238, -1], [2238, 2316, 1], [2316, 2640, -1], [2640, 3004, 1], [3004, 3044, -1], [3044, 3158, 1], [3158, 3201, -1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)![2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);

/** sorți care ies mereu la fel */
let samanta = 41; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** Coturile serpentinelor: lângă ele, bucata următoare e la câțiva pași mai sus, iar cea dinainte la fel, mai jos; ce s-ar pune peste ea nu se pune. */
const COTURI = [1344, 1454, 1538, 1656, 1742, 1808, 2012, 2052, 2216, 2238, 2314, 2356, 2640, 3004, 3044, 3158];
const liber = (s: number, d: number, raza: number) => COTURI.every((c) => Math.abs(c - s) > 3 + raza * 6 && ((s < c ? pe(s, d) < 0 : pe(s, d) > 0) || Math.abs(d) + raza + 0.8 < 0.7 * Math.abs(c - s)));
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.6]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 0.9 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }).filter(([s, l, w]) => liber(s, l * semn(s), w / 2)));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 1.2, pietris: 0.7, bolovani: 0.35, stanca: 0, mal: 0.4 }, // pe malul torentului
  { de: -6, lat: 1.3, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.1 },
  { de: 20, lat: 0.9, pietris: 0.45, bolovani: 0.3, stanca: 0, mal: 0.3 },
  { de: 62, lat: 0.55, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.5 }, // firul prin pajiște
  { de: 160, lat: 1, pietris: 0.9, bolovani: 0.5, stanca: 0, mal: 0.1 }, // pârâul lat
  { de: 188, lat: 0.5, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0.5 },
  { de: 335, lat: 0.7, pietris: 0.45, bolovani: 0.15, stanca: 0, mal: 0.7 },
  { de: 384, lat: 0.8, pietris: 0.65, bolovani: 0.35, stanca: 0, mal: 0.1 }, // pământul lăsat de zăpadă
  { de: 426, lat: 0.8, pietris: 0.55, bolovani: 0.3, stanca: 0, mal: 0.4 },
  { de: 466, lat: 0.5, pietris: 0.35, bolovani: 0.15, stanca: 0, mal: 0.4 },
  { de: 540, lat: 0.45, pietris: 0.2, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.35 }, // iarbă călcată
  { de: 612, lat: 0.8, pietris: 0.7, bolovani: 0.3, stanca: 0, mal: 0.1 },
  { de: 632, lat: 1.1, pietris: 0.95, bolovani: 0.4, stanca: 0, mal: 0 }, // peste conul de șist
  { de: 688, lat: 0.75, pietris: 0.75, bolovani: 0.15, stanca: 0, mal: 0.3 },
  { de: 768, lat: 1.2, pietris: 0.9, bolovani: 0.6, stanca: 0, mal: 0.4 }, // pârâul cu cascadă
  { de: 792, lat: 0.7, pietris: 0.65, bolovani: 0.25, stanca: 0, mal: 0.8 }, // buza malului
  { de: 832, lat: 0.75, pietris: 0.6, bolovani: 0.15, stanca: 0, mal: 0.3 },
  { de: 884, lat: 0.6, pietris: 0.3, bolovani: 0.3, stanca: 0, mal: 0.1, verde: 0.35 },
  { de: 902, lat: 0.8, pietris: 0.6, bolovani: 0.12, stanca: 0, mal: 0.3 },
  { de: 1040, lat: 0.7, pietris: 0.4, bolovani: 0.1, stanca: 0, mal: 0.4 },
  { de: 1084, lat: 1.5, pietris: 0.72, bolovani: 0.35, stanca: 0, mal: 0.5 }, // noroiul de sub izvoare
  { de: 1130, lat: 0.9, pietris: 0.72, bolovani: 0.3, stanca: 0, mal: 0.5 },
  { de: 1152, lat: 0.9, pietris: 0.72, bolovani: 0.45, stanca: 0, mal: 0.7 }, // începe urcușul
  { de: 1246, lat: 1.5, pietris: 0.9, bolovani: 0.4, stanca: 0, mal: 0.6 },
  { de: 1264, lat: 0.9, pietris: 0.72, bolovani: 0.4, stanca: 0, mal: 0.6 },
  { de: 1290, lat: 1.4, pietris: 0.8, bolovani: 0.55, stanca: 0.25, mal: 0.7 }, // șist negru la zi
  { de: 1312, lat: 1, pietris: 0.72, bolovani: 0.35, stanca: 0, mal: 0.7 },
  { de: 1450, lat: 1, pietris: 0.72, bolovani: 0.3, stanca: 0, mal: 0.6 },
  { de: 1494, lat: 1.2, pietris: 0.72, bolovani: 0.3, stanca: 0, mal: 0.6 },
  { de: 1540, lat: 0.9, pietris: 0.72, bolovani: 0.35, stanca: 0, mal: 0.6 },
  { de: 1656, lat: 0.9, pietris: 0.72, bolovani: 0.3, stanca: 0, mal: 0.7 },
  { de: 1742, lat: 1.1, pietris: 0.8, bolovani: 0.55, stanca: 0, mal: 0.7 }, // pe sub grohotiș
  { de: 1772, lat: 0.9, pietris: 0.72, bolovani: 0.35, stanca: 0, mal: 0.6 },
  { de: 1874, lat: 1.5, pietris: 0.72, bolovani: 0.4, stanca: 0, mal: 0.7 }, // făgașul
  { de: 1900, lat: 1, pietris: 0.75, bolovani: 0.3, stanca: 0, mal: 0.6 },
  { de: 2100, lat: 0.95, pietris: 0.72, bolovani: 0.35, stanca: 0, mal: 0.6 },
  { de: 2210, lat: 1.2, pietris: 0.72, bolovani: 0.45, stanca: 0, mal: 0.6 },
  { de: 2246, lat: 0.8, pietris: 0.72, bolovani: 0.1, stanca: 0, mal: 0.5 }, // pe lângă izvor
  { de: 2290, lat: 1, pietris: 0.72, bolovani: 0.3, stanca: 0, mal: 0.6 },
  { de: 2304, lat: 1.7, pietris: 0.9, bolovani: 0.5, stanca: 0.15, mal: 0.5 }, // cotul de șist gol
  { de: 2322, lat: 1.1, pietris: 0.72, bolovani: 0.35, stanca: 0, mal: 0.7 },
  { de: 2358, lat: 0.75, pietris: 0.62, bolovani: 0.12, stanca: 0, mal: 0.6 }, // firul de pe muchie
  { de: 2424, lat: 1.9, pietris: 0.8, bolovani: 0.3, stanca: 0, mal: 0.6 },
  { de: 2456, lat: 0.8, pietris: 0.62, bolovani: 0.12, stanca: 0, mal: 0.6 },
  { de: 2536, lat: 1.6, pietris: 0.65, bolovani: 0.12, stanca: 0, mal: 0.4, verde: 0.15 }, // două fire
  { de: 2590, lat: 0.8, pietris: 0.65, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 2648, lat: 0.9, pietris: 0.85, bolovani: 0.35, stanca: 0, mal: 0.2 },
  { de: 2668, lat: 1, pietris: 0.95, bolovani: 0.3, stanca: 0, mal: 0 }, // prin grohotișul de blocuri
  { de: 2796, lat: 0.95, pietris: 0.95, bolovani: 0.3, stanca: 0, mal: 0.2 },
  { de: 2880, lat: 0.85, pietris: 0.98, bolovani: 0.55, stanca: 0, mal: 0 }, // povârnișul de șist mărunt
  { de: 2962, lat: 1, pietris: 0.95, bolovani: 0.35, stanca: 0, mal: 0.3 },
  { de: 3056, lat: 1, pietris: 0.92, bolovani: 0.5, stanca: 0.1, mal: 0.3 },
  { de: 3084, lat: 1.3, pietris: 0.85, bolovani: 0.6, stanca: 0.45, mal: 0.2 }, // pragurile de sub perete
  { de: 3106, lat: 1, pietris: 0.85, bolovani: 0.45, stanca: 0.15, mal: 0.4 },
  { de: 3126, lat: 0.95, pietris: 0.75, bolovani: 0.3, stanca: 0, mal: 0.4 },
  { de: 3146, lat: 3, pietris: 0.85, bolovani: 0.12, stanca: 0, mal: 0 }, // șaua
  { de: 3168, lat: 2.4, pietris: 0.85, bolovani: 0.15, stanca: 0, mal: 0.1 },
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Puntea de sub Rifugio Elisabetta" }, { s: 30, nume: "Pe marginea prundișului" }, { s: 100, nume: "Firul prin pajiște" }, { s: 172, nume: "Pârâul lat" }, { s: 210, nume: "Pajiștea din Vallon de la Lée Blanche" }, { s: 390, nume: "Printre petice de zăpadă" }, { s: 430, nume: "Grămezile de pietre" }, { s: 540, nume: "Iarba deasă" },
  { s: 640, nume: "Conul de șist" }, { s: 695, nume: "Spre malul Dorei" }, { s: 780, nume: "Pârâul cu cascadă" }, { s: 796, nume: "Pe buza malului" }, { s: 900, nume: "Lunca Dorei" }, { s: 955, nume: "Rândul de pietre" }, { s: 1090, nume: "Pământul mustind de apă" }, { s: 1155, nume: "Începe urcușul" }, { s: 1290, nume: "Șistul negru" },
  { s: 1344, nume: "Prima serpentină" }, { s: 1460, nume: "Prin smirdar" }, { s: 1656, nume: "Serpentinele din mijloc" }, { s: 1750, nume: "Pe sub grohotiș" }, { s: 1838, nume: "Momâia de lângă potecă" }, { s: 1880, nume: "Făgașul" }, { s: 2060, nume: "Traversarea lungă" }, { s: 2260, nume: "Izvorul de lângă bloc" }, { s: 2310, nume: "Cotul de șist" },
  { s: 2360, nume: "Muchia cu flori galbene" }, { s: 2540, nume: "Deasupra văii" }, { s: 2660, nume: "Grohotișul de blocuri" }, { s: 2800, nume: "Pe sub creastă" }, { s: 2882, nume: "Povârnișul de șist" }, { s: 3004, nume: "Ultimele două serpentine" }, { s: 3084, nume: "Pe sub perete" }, { s: 3126, nume: "Ultimii pași spre șa" }, { s: 3150, nume: "Col des Chavannes" },
];

/** Stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, „bloc” = o piatră dintr-o bucată, „plan” = față plecată pe spate, cât de aplecate sunt straturile sau, la „plan”, cât de deschisă e piatra] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
/** colți mai mici, risipiți: [de la, până la, laterala de la, până la, câți, cât de lungi, până la cât, cât ies față de lungime] */
const risipiti = (l: [number, number, number, number, number, number, number, number][], fel?: "bloc") => l.flatMap(([a, b, d0, d1, n, m0, m1, h]) => Array.from({ length: n }, (_, i): Colt => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.5, lat = w * (fel ? intre(0.6, 0.85) : intre(0.3, 0.45)), d = intre(d0, d1); return [Math.round(s), Math.sign(d) * Math.max(Math.abs(d), 1.3 + lat * 0.7), +w.toFixed(1), +lat.toFixed(1), +(w * h * intre(0.7, 1.3)).toFixed(1), fel]; }).filter(([s, d, , lat]) => liber(s, d, lat / 2)));
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // blocurile de lângă punte (10078–10110)
  [-33, 5.4, 3.6, 2.6, 2.7, "bloc"], [-26, 3.4, 1.8, 1.4, 1, "bloc"], [-28, -3.2, 3, 1.8, 1.2, "bloc"], [-14, 4.4, 2.6, 1.8, 1.7, "bloc"], [-11, -3.4, 3.4, 1.4, 0.8, "bloc"], [-6, 9, 5, 3, 1.6, "bloc"], [6, 12, 6, 3, 1.8], [2, 5, 2.4, 1.6, 0.7, "bloc"], [16, 7.6, 3.2, 2.2, 1.3, "bloc"], [24, 4.6, 2.2, 1.4, 0.6, "bloc"], [44, 1.6, 1.7, 1.2, 0.8, "bloc"], ...risipiti([[-20, 34, 6, 30, 34, 0.9, 3, 0.45], [34, 130, 4, 26, 18, 0.7, 1.8, 0.45]], "bloc"),
  [122, -4, 1.4, 0.9, 0.4, "bloc"], [150, -5, 1.2, 0.8, 0.4, "bloc"],
  // pietre lăsate de avalanșă (10301–10340)
  [399, 5, 2.2, 1.7, 1.1, "bloc"], [474, 4, 1.7, 1.1, 0.5, "bloc"], [496, 6, 2.8, 2, 1.3, "bloc"], ...risipiti([[386, 480, 3, 22, 16, 0.6, 1.5, 0.4]], "bloc"), [604, -5, 1.8, 1.4, 0.7, "bloc"],
  // pe urcuș: șist la zi (10755, 10815), blocul de la izvor (11700–11715), cotul gol (11747)
  [1252, 3, 7, 2, 0.9, "strate", 0.3], [1296, 2.6, 6, 2.2, 0.8, "strate", 0.3], [1304, 3.4, 4, 1.6, 0.8, "strate", 0.35], [2264, 4.6, 3.4, 2.4, 2.1, "bloc"], [2270, 3, 2.2, 1.5, 0.6, "bloc"], [2259, 3.2, 1.8, 1.3, 0.7, "bloc"], [2162, 3.6, 1.8, 1.2, 0.6, "bloc"],
  // blocurile din grohotiș (11985–12075)
  ...risipiti([[2676, 2800, 3, 28, 44, 0.8, 1.6, 0.45], [2650, 2800, -3, -22, 30, 0.7, 1.4, 0.4]], "bloc"),
  // pereții de șist de deasupra potecii: la stânga pe traversare (12245–12290), la dreapta între ultimele două coturi (12300–12338), iar la stânga până sub șa (12345–12430)
  [2948, 4.4, 9, 3.4, 2.6, "strate", 0.3], [2960, 3.2, 11, 3, 1.8, "strate", 0.3], [2974, 4, 10, 3.6, 3, "strate", 0.3], [2988, 3.4, 10, 3.2, 2.8, "strate", 0.3], 
  [3012, -3.2, 9, 3, 2, "strate", 0.3], [3022, -3.6, 9, 3.2, 2.6, "strate", 0.3], [3033, -3.2, 9, 3, 2.4, "strate", 0.3],
  [3054, 3, 9, 3, 2.2, "strate", 0.3], [3064, 3.4, 9, 3.4, 3, "strate", 0.3], [3074, 3.4, 10, 3.6, 3.6, "strate", 0.25], [3084, 4, 10, 4, 4, "strate", 0.25], [3094, 3.4, 9, 3.6, 4, "strate", 0.25], [3102, 2.8, 8, 3, 3.4, "strate", 0.25], [3111, 2.8, 7, 2.4, 1.8, "strate", 0.25], [3092, -2.6, 3, 1.4, 0.6, "strate", 0.3], [3118, -2.6, 4, 1.6, 0.9, "strate", 0.3],
  // șaua
  [3166, -9, 7, 2.4, 0.4, "strate", 0.2], [3174, -11, 8, 2.6, 0.5, "strate", 0.2],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [-40, -4, -2, -8, 26, 0.3, 1.1], [-40, 40, 1.4, 12, 40, 0.3, 1], [40, 160, 2, 14, 22, 0.2, 0.7], [60, 160, -2, -12, 12, 0.2, 0.6], [160, 188, -14, 10, 60, 0.08, 0.3, 0.4],
  // pământul de sub zăpadă și grămezile
  [382, 432, -12, 14, 120, 0.15, 0.55, 0.5], [426, 446, -2.6, -5.4, 50, 0.25, 0.55, 0.5], [430, 480, 2, 12, 46, 0.2, 0.6, 0.5], [690, 770, -8, -3, 24, 0.2, 0.55, 0.5], [770, 794, 1.5, 9, 50, 0.2, 0.7],
  [886, 898, 1, 26, 80, 0.2, 0.6, 0.5], [954, 1006, 2, 4.2, 210, 0.22, 0.6, 0.6], [1084, 1130, -8, 6, 40, 0.15, 0.5, 0.5],
  [1244, 1264, 1, 6, 60, 0.12, 0.5, 0.45], [1264, 1344, 0.9, 3, 26, 0.15, 0.5], [1764, 1782, -1.4, -14, 90, 0.2, 0.7, 0.5], [2252, 2276, 2, 7, 26, 0.3, 0.9], [2300, 2312, -4, 2.4, 30, 0.15, 0.6, 0.45],
  // grohotișul: blocuri de o palmă până la un metru, apoi șist mărunt
  [2640, 2668, -8, 12, 60, 0.25, 0.8, 0.5], [2668, 2800, 1, 12, 90, 0.35, 0.75, 0.55], [2668, 2800, -1, -11, 60, 0.3, 0.7, 0.55], [2950, 3126, 0.9, 4, 120, 0.12, 0.5, 0.45], [3004, 3044, -0.9, -5, 50, 0.15, 0.55, 0.45],
]);

/** smirdar, afin și sălcii pitice: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([
  [-40, -4, 2, 14, 60, 0.5, 1.2, 0.6], [792, 880, 2, 8, 14, 0.4, 0.8, 0.4],
  [1150, 1246, 1.5, 9, 209, 0.5, 1.15, 0.50], [1264, 1344, 1.5, 9, 209, 0.6, 1.35, 0.60], [1264, 1344, -1.6, -5, 27, 0.5, 0.85, 0.45], [1344, 1454, -1.5, -9, 285, 0.6, 1.35, 0.60], [1350, 1450, 2, 8, 46, 0.5, 0.95, 0.45], [1454, 1538, 1.5, 9, 209, 0.6, 1.25, 0.55], [1538, 1656, -1.5, -9, 285, 0.6, 1.35, 0.60], [1560, 1656, 2, 7, 38, 0.5, 0.95, 0.45],
  [1656, 1742, 1.5, 9, 171, 0.5, 1.15, 0.45], [1742, 1764, -1.6, -9, 46, 0.6, 1.15, 0.55], [1782, 1808, -1.6, -9, 57, 0.6, 1.15, 0.50], [1808, 2012, 1.5, 9, 437, 0.5, 1.25, 0.50], [2012, 2052, -1.5, -9, 87, 0.5, 1.15, 0.45], [2052, 2216, 1.5, 9, 342, 0.5, 1.25, 0.50], [2160, 2290, -1.6, -7, 76, 0.5, 0.95, 0.45], [2216, 2238, -1.6, -9, 46, 0.6, 1.25, 0.55], [2238, 2288, 2.4, 7, 114, 0.5, 1.15, 0.50],
  [2684, 2720, 2, 6, 10, 0.4, 0.8, 0.4], [2786, 2880, 2, 9, 26, 0.4, 0.9, 0.4], [2950, 3000, 2.4, 6, 14, 0.3, 0.6, 0.5], [3050, 3080, 2.4, 6, 8, 0.3, 0.6, 0.5],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1), d = intre(d0, d1); return [s, pe(s, Math.sign(d) * Math.max(Math.abs(d), r + 0.55)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }).filter(([s, l, r]) => liber(s, l * semn(s), r)));

const FETE: Reteta["fete"] = ([
  [-40, -6, -14, -4, "grohotis", 0.6], [160, 187, -22, 18, "grohotis", 0.6],
  [382, 430, -16, 16, "pamant", 0.95], [426, 446, -6, -2.4, "grohotis", 0.7],
  [630, 688, -24, 26, "grohotis", 1], [768, 794, -10, 10, "grohotis", 0.8], [886, 898, 1, 28, "grohotis", 0.8], [1088, 1128, -5, 10, "pamant", 0.65],
  [1245, 1264, 0.6, 7, "grohotis", 0.8], [1288, 1310, 0.6, 5, "grohotis", 0.7], [1764, 1782, -16, -0.6, "grohotis", 0.95], [2302, 2318, -4, 5, "grohotis", 0.8], [2424, 2454, -3, 2, "pamant", 0.8],
  [2636, 2668, -14, 24, "grohotis", 0.6], [2668, 2800, -34, 40, "grohotis", 1], [2800, 2880, -12, 40, "grohotis", 0.8], [2880, 2904, -24, 40, "grohotis", 1], [2904, 2916, 0.6, 30, "grohotis", 0.8], [2916, 2954, -40, 40, "grohotis", 1], [2954, 3004, -40, 9, "grohotis", 0.95], [3004, 3044, -9, 40, "grohotis", 0.85], [3044, 3124, -34, 9, "grohotis", 0.9], [3136, 3201, -16, 6, "grohotis", 0.5],
] as const).map(([a, b, d0, d1, fel, tare]) => { const m = (a + b) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

/** Zăpada din iulie, din ochi, după film, în metrii scenei: la piciorul pantei și lângă potecă (10285–10430), pe versantul de deasupra, în valea adâncă de sub muchie, sub peretele de șist și limbile de sub ultima traversare. */
const ZAPADA: Reteta["peticeZapada"] = [
  [196, -478, 27, 13, 151], [172, -512, 13, 3.2, 152], [25, -312, 15, 7, 119], [-104, -81, 14, 5, 126], [-90, 38, 20, 6, 135], [-159, 371, 15, 4, 101], [11, 798, 8, 2.6, 133], [-69, 537, 8, 3, -40], [-22, 543, 9, 3, -45],
  [-450, 270, 18, 6, 68], [-438, 318, 26, 5, 78], [-426, 368, 26, 6, 80], [-406, 420, 26, 6, 58], [-380, 462, 24, 7, 62], [-365, 510, 26, 7, 86], [-352, 560, 26, 7, 72], [-322, 608, 26, 7, 45], [-280, 645, 30, 8, 28], [-225, 674, 32, 9, 0], [-165, 664, 32, 10, -15], [-108, 640, 34, 11, -22], [-60, 612, 24, 9, -35],
  [-120, 742, 42, 7, 22], [-185, 775, 40, 8, 20], [-245, 730, 34, 8, 18], [-205, 830, 48, 9, 24], [-290, 800, 44, 9, 20], [-270, 880, 50, 10, 26], [-350, 870, 44, 8, 22], [-340, 950, 54, 11, 28], [-430, 930, 44, 8, 24],
];

/** Pyramides Calcaires, zidul care coboară din ele spre refugiu și crestele ghețarilor: aceleași muchii ca la secțiunea utmb-12, mutate în metrii acestei scene. */
const FETE_A: NonNullable<Reteta["creste"]>[number]["fete"] = [[350, 2.2, 3], [30, 2.4, 3], [310, 1.9, 3], [265, 1.8, 3], [220, 1.7, 3], [180, 1.5, 3], [130, 1.7, 3], [80, 2.2, 3]], FETE_B: typeof FETE_A = [[325, 1.7, 2.5], [355, 1.9, 2.5], [290, 1.7, 2.5], [250, 1.7, 2], [150, 1.05], [115, 1.2], [185, 1.2], [65, 1.4]], FETE_G: typeof FETE_A = [[180, 1.1, 6], [140, 1.1, 6], [220, 1.2, 6], [90, 1.2, 6], [270, 1.2, 6], [0, 0.9, 4], [45, 1, 4], [315, 1, 4]];
const pyramida = { colti: 1.6, praguri: 0, aplecat: 0, iarba: 0, jnepeni: 0, lespezi: 15, raza: 2400 }, zid = { ...pyramida, fete: FETE_B, margine: 34, pas: 1.9 }, ghetari = { fete: FETE_G, margine: 130, pas: 8, colti: 1.3, praguri: 0, aplecat: 0, iarba: 0, jnepeni: 0, lespezi: 90, raza: 4200 };
/** pietre risipite pe grohotiș, lângă potecă; creasta de care țin e îngropată */
const pietre = (cate: number, r0: number, r1: number, l: [number, number][]): NonNullable<Reteta["creste"]> => l.map(([x, z]) => ({ linie: [[x, z, -400, 1]], fete: [[0, 1]], margine: 2, pas: 1, colti: 0, praguri: 0, aplecat: 0, iarba: 0, jnepeni: 0, raza: 10, pietre: [[x, z, 11, cate, r0, r1]] }));
const CRESTE: Reteta["creste"] = [
  ...pietre(260, 0.05, 0.22, [[17, -357], [11, -347], [7, -333], [2, -323], [-5, -310], [26, -336], [22, -320], [14, -306]]),
  ...pietre(570, 0.14, 0.62, [[18, 522], [28, 516], [39, 521], [44, 534], [38, 544], [32, 554], [32, 568], [34, 579], [24, 589], [20, 600], [21, 613]]),
  ...pietre(420, 0.1, 0.45, [[20, 625], [17, 639], [15, 651], [12, 665], [11, 676]]),
  ...pietre(420, 0.07, 0.35, [[7, 690], [3, 701], [-2, 715], [-2, 726], [-4, 739], [-4, 746], [-11, 756], [-17, 769]]),
  { ...pyramida, linie: [[-1322, -463, 683.0, 0.8], [-1301, -469, 729.3, 0.8], [-1290, -495, 759.8, 0.8], [-1267, -497, 792.3, 0.8], [-1242, -498, 817.8, 0.8], [-1226, -512, 823.3, 0.8], [-1209, -526, 807.8, 0.8], [-1196, -545, 798.5, 0.8], [-1174, -551, 796.5, 0.8], [-1166, -567, 791.3, 0.8], [-1162, -587, 782.0, 0.8], [-1168, -607, 785.2, 0.8], [-1154, -625, 777.0, 0.8], [-1134, -631, 744.0, 0.8], [-1119, -642, 722.2, 0.8], [-1096, -644, 670.2, 0.8]], fete: FETE_A, margine: 26, pas: 1.7 },
  { ...pyramida, linie: [[-1200, -530, 803.2, 0.8], [-1184, -508, 806.7, 0.8], [-1181, -483, 795.1, 0.8], [-1184, -459, 779.0, 0.8], [-1178, -433, 760.2, 0.8], [-1181, -408, 730.5, 0.8], [-1187, -383, 708.5, 0.8], [-1198, -360, 684.1, 0.8], [-1215, -340, 656.4, 0.8]], fete: FETE_A, margine: 18, pas: 1.7 },
  { ...pyramida, linie: [[-1227, -514, 819.3, 0.8], [-1239, -493, 817.3, 0.8], [-1231, -470, 784.6, 0.8], [-1241, -449, 752.0, 0.8], [-1238, -426, 746.4, 0.8], [-1243, -404, 722.8, 0.8], [-1253, -384, 683.8, 0.8]], fete: FETE_A, margine: 18, pas: 1.7 },
  { ...pyramida, linie: [[-1301, -480, 723.8, 0.8], [-1292, -463, 721.3, 0.8], [-1282, -446, 706.5, 0.8], [-1276, -426, 692.6, 0.8], [-1273, -406, 673.4, 0.8]], fete: FETE_A, margine: 18, pas: 1.7 },
  { ...pyramida, linie: [[-1249, -532, 789.5, 0.8], [-1256, -550, 775.9, 0.8], [-1263, -569, 749.0, 0.8], [-1263, -590, 733.2, 0.8], [-1257, -610, 711.6, 0.8]], fete: FETE_A, margine: 18, pas: 1.7 },
  { ...zid, linie: [[-1125, -245, 642.6, 1], [-1118, -268, 683.2, 1], [-1112, -292, 708.9, 1], [-1102, -313, 730.4, 1], [-1091, -335, 743.4, 1], [-1081, -357, 757.5, 1], [-1076, -377, 787.5, 1], [-1067, -385, 784.4, 1], [-1045, -389, 790.8, 1]], fete: FETE_A, margine: 26 },
  { ...zid, linie: [[-1045, -389, 790.8, 1], [-1026, -409, 785.5, 1], [-1006, -422, 774.3, 1], [-988, -438, 775.3, 1], [-967, -450, 766.3, 1], [-945, -458, 751.5, 1], [-926, -474, 743.1, 1], [-904, -485, 740.1, 1], [-888, -504, 718.9, 1]] },
  { ...zid, linie: [[-888, -504, 718.9, 1], [-870, -519, 715.3, 1], [-853, -537, 709.3, 1], [-834, -552, 703.9, 1], [-816, -567, 699.6, 1], [-798, -583, 697.2, 1], [-780, -598, 694.3, 1], [-763, -616, 697.7, 1], [-740, -622, 686.1, 1]] },
  { ...zid, linie: [[-740, -622, 686.1, 1], [-718, -633, 684.3, 1], [-696, -641, 681.0, 1], [-672, -646, 673.8, 1], [-648, -652, 662.7, 1], [-625, -660, 656.0, 1], [-604, -673, 653.8, 1], [-581, -682, 648.2, 1], [-561, -694, 642.2, 1]] },
  { ...zid, linie: [[-561, -694, 642.2, 1], [-540, -706, 642.1, 1], [-520, -718, 639.7, 1], [-499, -730, 633.7, 1], [-478, -742, 633.6, 1], [-457, -754, 619.9, 1], [-436, -766, 591.1, 1], [-416, -778, 575.2, 1], [-395, -789, 563.8, 1]] },
  { ...zid, linie: [[-395, -789, 563.8, 1], [-374, -798, 556.8, 1], [-352, -808, 545.7, 1], [-330, -818, 535.9, 1], [-308, -828, 515.7, 1], [-286, -837, 491.0, 1], [-272, -864, 486.6, 1], [-248, -870, 475.9, 1], [-228, -883, 467.8, 1]] },
  { ...zid, linie: [[-228, -883, 467.8, 1], [-206, -893, 463.9, 1], [-184, -903, 459.6, 1], [-162, -913, 454.5, 1], [-138, -919, 449.0, 1], [-114, -923, 445.1, 1], [-92, -933, 438.8, 1], [-70, -941, 422.9, 1], [-49, -954, 411.6, 1]] },
  { ...zid, linie: [[-49, -954, 411.6, 1], [-28, -964, 390.0, 1], [-6, -974, 376.3, 1], [15, -983, 361.4, 1], [37, -993, 348.3, 1], [61, -999, 324.3, 1]] },
  { ...ghetari, linie: [[-2434, -1631, 1548.7, 4], [-2433, -1549, 1571.0, 4], [-2376, -1522, 1507.2, 4], [-2342, -1472, 1472.4, 4], [-2295, -1439, 1456.7, 4], [-2258, -1395, 1454.8, 4], [-2248, -1329, 1353.5, 4], [-2210, -1285, 1295.0, 4], [-2158, -1251, 1264.9, 4], [-2116, -1207, 1236.1, 4], [-2091, -1153, 1174.1, 4], [-2020, -1122, 1116.4, 4]] },
  { ...ghetari, linie: [[-2605, -2546, 1846.6, 4], [-2595, -2479, 1888.8, 4], [-2564, -2416, 1908.2, 4], [-2565, -2347, 1928.0, 4], [-2561, -2271, 1870.2, 4], [-2477, -2262, 1781.6, 4], [-2413, -2259, 1751.3, 4], [-2351, -2234, 1708.9, 4], [-2287, -2209, 1621.7, 4], [-2223, -2181, 1558.2, 4], [-2162, -2151, 1526.6, 4], [-2101, -2122, 1501.1, 4], [-2037, -2091, 1474.2, 4], [-1978, -2046, 1409.6, 4], [-1921, -2003, 1340.7, 4], [-1875, -1952, 1250.7, 4]] },
  { ...ghetari, linie: [[-1900, -1970, 1274.3, 4], [-1833, -1932, 1249.5, 4], [-1762, -1943, 1243.8, 4], [-1697, -1890, 1238.4, 4], [-1628, -1870, 1207.8, 4], [-1556, -1876, 1162.4, 4], [-1486, -1854, 1155.3, 4], [-1416, -1882, 1133.5, 4], [-1346, -1890, 1145.6, 4], [-1276, -1886, 1139.5, 4], [-1206, -1884, 1093.0, 4], [-1138, -1863, 1042.8, 4], [-1073, -1824, 1091.8, 4], [-1006, -1791, 1066.4, 4], [-936, -1782, 1003.6, 4], [-872, -1775, 940.5, 4], [-820, -1756, 888.5, 4], [-767, -1721, 862.0, 4], [-700, -1696, 789.3, 4], [-646, -1651, 711.9, 4]] },
];

/** Buza malului, cu râul repede la un metru sub ea; apoi povârnișul de șist de sub șa: potecă de un metru, pe o coastă de 35–42°, fără nimic care să te oprească. */
const PERICULOASE: Reteta["periculoase"] = [[794, 812], [2882, 3122]];

// piramida de piatră din șa, cu placă galbenă, fără textul ei
const PIRAMIDA: Reteta["imprejmuiri"] = ([[0.62, 0.3], [0.56, 0.55], [0.5, 0.8], [0.44, 1.05], [0.38, 1.3], [0.32, 1.52], [0.26, 1.72]] as const).flatMap(([r, h]) => [-(r - 0.2), 0, r - 0.2].map((l): [number, number, number, number, "zid"] => [3170 - r, 3170 + r, +(pe(3170, 3.4) + l).toFixed(2), h, "zid"]));
/** Puntea din dreapta, pe care filmul nu o trece: grinzi de fier de pe un mal pe celălalt și două balustrade. */
const PUNTEA: Reteta["conducte"] = ([[-12.6, -4.93, 0.15, -8.6, -32.05, 0.16, 0.13], [-12.75, -5.09, 0.15, -8.65, -32.1, 0.16, 0.13], [-12.95, -5.24, 0.15, -8.75, -32.16, 0.16, 0.13], [-13.15, -5.4, 0.15, -8.85, -32.22, 0.16, 0.13], [-12.5, -4.86, 1.1, -8.55, -32.02, 1.11, 0.035], [-13.25, -5.48, 1.1, -8.9, -32.25, 1.11, 0.035], [-12.5, -4.86, 0.65, -8.55, -32.02, 0.66, 0.02], [-13.25, -5.48, 0.65, -8.9, -32.25, 0.66, 0.02]] as const).map(([s0, d0, h0, s1, d1, h1, raza]) => ({ puncte: [[s0, pe(s0, d0), h0], [s1, pe(s1, d1), h1]], raza, picioare: [] }));

const sectiunea: Reteta = {
  id: "tds-01", nume: "TDS 1: Rifugio Elisabetta – Col des Chavannes", descriere: "Traseul cursei TDS, secțiunea 1",
  sensuri: [
    { nume: "Spre Col des Chavannes", verb: "Spre Col des Chavannes", bucata: "De la Rifugio Elisabetta la Col des Chavannes", capat: "Ai ajuns la Col des Chavannes", rest: "Aici se termină secțiunea 1." },
    { nume: "Spre Rifugio Elisabetta", verb: "Spre Rifugio Elisabetta", bucata: "De la Col des Chavannes la Rifugio Elisabetta", capat: "Ai ajuns la Rifugio Elisabetta", rest: "Aici începe secțiunea 1." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 3160, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130,
  sist: true, lespezi: 0.4, inierbat: 0.4, prundis: 274, rauRupt: [2, 2.8, 1.1, 6], granit: [-200, -1250, 340, 850], neaPoza: [700, 0.36, 1.2],
  vreme: { toamna: 0, nori: 0, senin: 1, limbi: [560, 0.35] }, peticeZapada: ZAPADA, zapadaCurata: true, creste: CRESTE,
  lumina: { piatra: 1.5, straturi: 0.65, pietris: 0.95, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, pamantTon: [0.47, 0.455, 0.44], tufeVerzi: true,
  ancore: ANCORE, bucati: BUCATI, drumuri: [], locuri: LOCURI, sus: SUS, conducte: PUNTEA,
  // șist mărunt, fără iarbă, în șa
  curti: ([[3146, 3201, -9, 4]] as const).map(([a, b, u, v]) => { const p = pe((a + b) / 2, u), q = pe((a + b) / 2, v); return [a, b, Math.min(p, q), Math.max(p, q), "pietris"]; }),
  imprejmuiri: PIRAMIDA,
  // cele două clădiri din șa sunt pe hartă, dar în film nu mai e decât un zid scund, departe
  caseAltfel: [[0, { fel: -1 }], [1, { fel: -1 }]],
  lanturi: [], periculoase: PERICULOASE, hauri: [[791, 818, 0.3, 1.5, 2, 0.15, "brau"]], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, marcaje: [], stalpi: [],
  // grămezile de pietre din pajiște, momâia de pe urcuș
  momai: ([[416, 4.6, 1.7, 0.95], [431, -4, 1.9, 0.8], [447, 5.4, 1.5, 0.9], [462, 4.4, 1.5, 0.85], [470, 10, 1.5, 0.6], [1838, 1.9, 0.55, 0.7]] as const).map(([s, d, r, h]) => [s, pe(s, d), r, h]),
  fiare: [], pereti: [], arbori: [], codru: [], scari: [], cioturi: [], radacini: [],
  plante: [[2252, 2285, "brusture", 0.9, -6, -1.4]],
  // bușteni puși de-a curmezișul, ca opritori de apă
  busteni: [[1548, 0, 70, 1.6, 0.07], [1612, 0, 62, 1.6, 0.07], [1766, 0, 75, 1.8, 0.07], [2243, 0.2, 66, 1.5, 0.07], [2348, 0.4, 28, 1.8, 0.07]],
  fete: FETE,
  iarba: [[-40, 160, 0.42, 0.3, 0.1], [160, 380, 0.42, 0.55, 0.1], [380, 432, 0.22, 0, 0], [432, 540, 0.42, 0.6, 0.1], [540, 640, 0.6, 0.5, 0.1], [640, 1080, 0.45, 0.5, 0.05], [1080, 1150, 0.35, 0.2, 0], [1150, 2250, 0.62, 0.45, 0.1], [2250, 2320, 0.55, 0.5, 0.1], [2320, 2640, 0.36, 0.7, 0], [2640, 2880, 0.3, 0.2, 0], [2880, 3130, 0.26, 0.15, 0], [3130, 3201, 0.2, 0.15, 0]],
};
export default sectiunea;
