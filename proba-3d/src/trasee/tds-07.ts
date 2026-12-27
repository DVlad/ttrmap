// TDS, secțiunea 7: Cantine Sainte-Barbe – Saint-Germain. Metrii sunt de la Cantine Sainte-Barbe (s = 0). Secunda din film ↔ metrul vine din repere (văioage, răscruci, serpentine, stânci, case); altitudinea scrisă pe film rămâne în urmă cu până la 45 s.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul. Unde se vede `la(…)`, e secunda din film.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[21780, -48], [21800, 4], [21842, 115], [21880, 215], [21890, 245], [21964, 470], [22054, 780], [22198, 1200], [22354, 1640], [22478, 1952], [22510, 1972], [22620, 2270], [22750, 2558], [22766, 2598], [22856, 2795], [22916, 2955], [22940, 3010], [23069, 3372], [23099, 3452], [23114, 3498], [23212, 3768], [23238, 3838], [23328, 4096], [23378, 4218], [23420, 4320], [23506, 4500], [23544, 4572], [23630, 4750], [23652, 4786], [23664, 4792], [23690, 4848], [23712, 4866], [23742, 4905], [23757, 4944], [23765, 4964], [23777, 4982], [23786, 5000], [23794, 5022], [23810, 5058]];
const la = (t: number) => { let i = 1; while (i < ANCORE.length - 1 && t > ANCORE[i]![0]) i++; const [a, b] = [ANCORE[i - 1]!, ANCORE[i]!]; return Math.round(a[1] + ((t - a[0]) * (b[1] - a[1])) / (b[0] - a[0])); };

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 4500, -1], [4500, 4568, 1], [4568, 4760, -1], [4760, 4908, 1], [4908, 5064, -1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)![2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);
/** două laterale după mers, puse în ordinea cerută de motor */
const lat2 = (s: number, a: number, b: number): [number, number] => { const [u, v] = [pe(s, a), pe(s, b)]; return [Math.min(u, v), Math.max(u, v)]; };

// `verde` = iarba dintre cele două făgașe sau iarba călcată
const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 3.3, pietris: 0.85, bolovani: 0.06, stanca: 0, mal: 0.3 }, // drumul de pietriș
  { de: la(21836), lat: 4, pietris: 0.9, bolovani: 0.06, stanca: 0, mal: 0.1 },
  { de: la(21852), lat: 3.2, pietris: 0.85, bolovani: 0.05, stanca: 0, mal: 0.2 },
  { de: la(21872), lat: 5.4, pietris: 0.95, bolovani: 0.08, stanca: 0, mal: 0 }, // conul de pietriș din cot
  { de: la(21889), lat: 3, pietris: 0.8, bolovani: 0.05, stanca: 0, mal: 0.2, verde: 0.15 },
  { de: la(21914), lat: 2.8, pietris: 0.75, bolovani: 0.05, stanca: 0, mal: 0.2, verde: 0.35 },
  { de: la(21954), lat: 3.2, pietris: 0.85, bolovani: 0.05, stanca: 0, mal: 0.2 },
  { de: la(21976), lat: 2.9, pietris: 0.75, bolovani: 0.04, stanca: 0, mal: 0.2, verde: 0.4 },
  { de: la(22024), lat: 3.2, pietris: 0.7, bolovani: 0.03, stanca: 0, mal: 0.3 }, // drumul bătut, deschis la culoare
  { de: la(22054), lat: 3.8, pietris: 0.7, bolovani: 0.03, stanca: 0, mal: 0.1 }, // cotul de sub stâncă
  { de: la(22068), lat: 3.2, pietris: 0.7, bolovani: 0.03, stanca: 0, mal: 0.3 },
  { de: la(22118), lat: 2.8, pietris: 0.85, bolovani: 0.06, stanca: 0, mal: 0.2, verde: 0.2 },
  { de: la(22176), lat: 3.4, pietris: 0.95, bolovani: 0.12, stanca: 0, mal: 0 },
  { de: la(22189), lat: 4.8, pietris: 1, bolovani: 0.2, stanca: 0, mal: 0 }, // peste râpa cu stâncă neagră
  { de: la(22203), lat: 3.2, pietris: 0.8, bolovani: 0.05, stanca: 0, mal: 0.3 },
  { de: la(22222), lat: 2.9, pietris: 0.75, bolovani: 0.05, stanca: 0, mal: 0.2, verde: 0.4 }, // cele două făgașe
  { de: la(22344), lat: 4.6, pietris: 0.9, bolovani: 0.08, stanca: 0, mal: 0 }, // răscrucea
  { de: la(22360), lat: 3.2, pietris: 0.85, bolovani: 0.08, stanca: 0, mal: 0.4 },
  { de: la(22396), lat: 3.1, pietris: 0.95, bolovani: 0.16, stanca: 0, mal: 0.4 },
  { de: 1952, lat: 0.5, pietris: 0.04, bolovani: 0.1, stanca: 0, mal: 0, verde: 0.9 }, // iese din drum, prin iarbă
  { de: la(22518), lat: 0.5, pietris: 0.16, bolovani: 0.35, stanca: 0, mal: 0.05, verde: 0.6 },
  { de: la(22534), lat: 0.7, pietris: 0.06, bolovani: 0.15, stanca: 0, mal: 0.05, verde: 0.75 },
  { de: la(22572), lat: 0.6, pietris: 0.02, bolovani: 0.03, stanca: 0, mal: 0, verde: 0.9 },
  { de: la(22613), lat: 2.4, pietris: 0.95, bolovani: 0.35, stanca: 0.3, mal: 0.1 }, // drumul vechi, pe stâncă
  { de: la(22632), lat: 2.2, pietris: 0.8, bolovani: 0.25, stanca: 0, mal: 0.1, verde: 0.4 },
  { de: la(22654), lat: 2.6, pietris: 1, bolovani: 0.4, stanca: 0.3, mal: 0.1 },
  { de: la(22682), lat: 2.2, pietris: 0.9, bolovani: 0.2, stanca: 0, mal: 0.1, verde: 0.4 },
  { de: la(22695), lat: 1, pietris: 0.8, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.15 },
  { de: la(22706), lat: 0.5, pietris: 0.08, bolovani: 0.05, stanca: 0, mal: 0.05, verde: 0.8 }, // firul din pajiște
  { de: la(22741), lat: 0.7, pietris: 0.12, bolovani: 0.2, stanca: 0.1, mal: 0.05, verde: 0.7 },
  { de: la(22760), lat: 0.6, pietris: 0.24, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.4 },
  { de: la(22767), lat: 0.9, pietris: 0.6, bolovani: 0.4, stanca: 0.1, mal: 0.1 }, // poarta de stânci
  { de: la(22776), lat: 0.9, pietris: 0.7, bolovani: 0.55, stanca: 0, mal: 0.05, verde: 0.2 },
  { de: la(22803), lat: 0.45, pietris: 0.04, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.8 },
  { de: la(22836), lat: 0.6, pietris: 0.2, bolovani: 0.35, stanca: 0, mal: 0.1, verde: 0.45 },
  { de: la(22866), lat: 0.42, pietris: 0.04, bolovani: 0.03, stanca: 0, mal: 0.15, verde: 0.6 },
  { de: la(22936), lat: 0.55, pietris: 0.16, bolovani: 0.15, stanca: 0, mal: 0.1, verde: 0.5 },
  { de: la(22947), lat: 1.6, pietris: 0.95, bolovani: 0.45, stanca: 0, mal: 0.2 },
  { de: la(22962), lat: 0.5, pietris: 0.08, bolovani: 0.04, stanca: 0, mal: 0.05, verde: 0.8 },
  { de: la(22986), lat: 1, pietris: 0.4, bolovani: 0.12, stanca: 0, mal: 0.1, verde: 0.3 },
  { de: la(22996), lat: 1.5, pietris: 0.95, bolovani: 0.4, stanca: 0, mal: 0.1 },
  { de: la(23007), lat: 0.6, pietris: 0.12, bolovani: 0.06, stanca: 0, mal: 0.1, verde: 0.65 },
  { de: la(23016), lat: 1.7, pietris: 0.6, bolovani: 0.15, stanca: 0, mal: 0.1, verde: 0.45 },
  { de: la(23029), lat: 0.5, pietris: 0.02, bolovani: 0.02, stanca: 0, mal: 0, verde: 0.9 },
  { de: la(23050), lat: 0.42, pietris: 0.04, bolovani: 0.03, stanca: 0, mal: 0.05, verde: 0.55 },
  { de: 3368, lat: 1, pietris: 0.85, bolovani: 0.05, stanca: 0, mal: 0 }, // taie drumul de pietriș
  { de: 3380, lat: 0.5, pietris: 0.02, bolovani: 0.03, stanca: 0, mal: 0, verde: 0.9 },
  { de: la(23104), lat: 0.8, pietris: 0.12, bolovani: 0.08, stanca: 0, mal: 0.05, verde: 0.8 },
  { de: 3500, lat: 2.6, pietris: 0.9, bolovani: 0.05, stanca: 0, mal: 0 }, // câțiva pași pe drum
  { de: 3524, lat: 0.5, pietris: 0.02, bolovani: 0.02, stanca: 0, mal: 0, verde: 0.9 },
  { de: la(23156), lat: 0.55, pietris: 0.06, bolovani: 0.06, stanca: 0, mal: 0, verde: 0.75 },
  { de: la(23198), lat: 1.7, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0, verde: 0.75 }, // făgașe în iarbă
  { de: la(23226), lat: 1.8, pietris: 0.45, bolovani: 0.2, stanca: 0, mal: 0.05, verde: 0.5 },
  { de: la(23246), lat: 1.7, pietris: 0.2, bolovani: 0.04, stanca: 0, mal: 0, verde: 0.6 },
  { de: la(23282), lat: 1.6, pietris: 0.05, bolovani: 0.01, stanca: 0, mal: 0, verde: 0.65 }, // pe marginea fânețelor
  { de: la(23318), lat: 2.2, pietris: 0.3, bolovani: 0.04, stanca: 0, mal: 0, verde: 0.45 },
  { de: 4088, lat: 4, pietris: 0.9, bolovani: 0.06, stanca: 0, mal: 0 }, // iar drumul de pietriș
  { de: 4108, lat: 3.1, pietris: 0.75, bolovani: 0.04, stanca: 0, mal: 0.3 },
  { de: la(23350), lat: 3, pietris: 0.7, bolovani: 0.04, stanca: 0, mal: 0.3, verde: 0.2 },
  { de: 4224, lat: 1.1, pietris: 0.95, bolovani: 0.35, stanca: 0, mal: 0.3 }, // vechiul drum, pe sub lizieră
  { de: la(23392), lat: 1.4, pietris: 0.85, bolovani: 0.3, stanca: 0, mal: 0.2 },
  { de: la(23408), lat: 1, pietris: 0.7, bolovani: 0.1, stanca: 0, mal: 0.2, verde: 0.2 },
  { de: 4316, lat: 2, pietris: 0.7, bolovani: 0.03, stanca: 0, mal: 0 },
  { de: 4325, lat: 1.2, pietris: 0.9, bolovani: 0.4, stanca: 0, mal: 0.2 },
  { de: la(23442), lat: 1.8, pietris: 0.9, bolovani: 0.45, stanca: 0, mal: 0.2 },
  { de: la(23460), lat: 1.9, pietris: 0.95, bolovani: 0.45, stanca: 0, mal: 0.3, verde: 0.2 },
  { de: la(23504), lat: 1.9, pietris: 0.7, bolovani: 0.15, stanca: 0, mal: 0.1 }, // prima serpentină
  { de: la(23520), lat: 1.4, pietris: 0.4, bolovani: 0.08, stanca: 0, mal: 0.1, verde: 0.35 },
  { de: la(23532), lat: 0.7, pietris: 0.12, bolovani: 0.05, stanca: 0, mal: 0.05, verde: 0.6 },
  { de: la(23543), lat: 0.55, pietris: 0.18, bolovani: 0.12, stanca: 0, mal: 0.1, verde: 0.45 },
  { de: la(23572), lat: 1.3, pietris: 0.95, bolovani: 0.45, stanca: 0, mal: 0.2 },
  { de: la(23582), lat: 1.4, pietris: 1, bolovani: 0.3, stanca: 0, mal: 0.3 },
  { de: la(23602), lat: 1.1, pietris: 0.95, bolovani: 0.5, stanca: 0, mal: 0.2 },
  { de: la(23622), lat: 2.4, pietris: 0.95, bolovani: 0.2, stanca: 0, mal: 0.1 }, // a doua serpentină
  { de: la(23636), lat: 2.4, pietris: 0.9, bolovani: 0.1, stanca: 0, mal: 0.1 },
  { de: la(23645), lat: 2.2, pietris: 0.6, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.45 },
  { de: la(23684), lat: 2.4, pietris: 0.5, bolovani: 0.06, stanca: 0, mal: 0, verde: 0.15 },
  { de: 4852, lat: 3, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // drumul asfaltat
  { de: 4907, lat: 0.45, pietris: 0.14, bolovani: 0.05, stanca: 0, mal: 0.05, verde: 0.45 }, // firul spre capelă
  { de: 4939, lat: 3, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // ulița
  { de: 5012, lat: 0.7, pietris: 0.04, bolovani: 0.02, stanca: 0, mal: 0, verde: 0.9 },
  { de: 5022, lat: 0.7, pietris: 0.06, bolovani: 0.02, stanca: 0, mal: 0, verde: 0.6 }, // între garduri
];
const latimea = (s: number) => { let l = 0; for (const b of BUCATI) if (b.de <= s) l = b.lat; return l; };
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[4852, 4906, 3, "beton"], [4940, 5012, 3.2, "asfalt"]];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Cantine Sainte-Barbe" }, { s: 60, nume: "Drumul de pietriș" }, { s: 212, nume: "Cotul pârâului" }, { s: 300, nume: "Pe sub pajiști" }, { s: la(21990), nume: "Printre stevii" }, { s: 760, nume: "Pe sub stâncile cenușii" }, { s: la(22120), nume: "Drumul de deasupra râpei" }, { s: 1180, nume: "Râpa cu stâncă neagră" }, { s: 1260, nume: "Cele două făgașe" }, { s: 1640, nume: "Răscrucea de sub grajduri" }, { s: 1700, nume: "Drumul de pe coastă" },
  { s: 1954, nume: "Ieșirea din drum" }, { s: la(22612), nume: "Drumul vechi, pe stâncă" }, { s: la(22705), nume: "Firul din pajiște" }, { s: 2560, nume: "Cotul dintre stânci" }, { s: 2625, nume: "Printre bolovani" }, { s: la(22805), nume: "Traversarea pajiștii" }, { s: 2965, nume: "Deasupra molizilor" }, { s: 3160, nume: "Pe firul vechiului drum" }, { s: 3372, nume: "Peste drumul de pietriș" }, { s: 3448, nume: "Bolovanul mare" },
  { s: 3530, nume: "Pajiștea de sub drum" }, { s: 3745, nume: "Pe lângă ruină" }, { s: 3890, nume: "Făgașele din fâneață" }, { s: 4092, nume: "Cotul drumului" }, { s: 4224, nume: "Pe sub lizieră" }, { s: 4320, nume: "Peste drumul de jos" }, { s: 4480, nume: "Prima serpentină" }, { s: 4570, nume: "Grămezile de piatră" }, { s: 4742, nume: "A doua serpentină" }, { s: 4788, nume: "Adăpătoarea" }, { s: 4856, nume: "Drumul spre sat" }, { s: 4910, nume: "Firul spre capelă" }, { s: 4945, nume: "Saint-Germain" },
];

/** sorți care ies mereu la fel */
let samanta = 7; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.6]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), latimea(s) / 2 + 0.25 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }));

/** Stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, „bloc” = o piatră dintr-o bucată, „plan” = față plecată pe spate, cât de aplecate sunt straturile sau, la „plan”, cât de deschisă e piatra] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // peretele de lângă drum, la început (21786–21822)
  [-18, -5.2, 20, 4, 4.6, "strate", 0.35], [-6, -3.4, 4, 1.8, 1.8, "bloc"], [36, -4, 7, 2, 1.1, "strate", 0.3], [56, -4.2, 10, 3, 2.8, "strate", 0.3], [130, -2.8, 14, 1.2, 0.35, "plan", 0.95],
  [226, -8, 16, 3.4, 1.6, "strate", 0.3], [258, -8.5, 14, 4, 2.6, "strate", 0.3],
  // văioaga de la metrul 470 (21960)
  [476, -4.6, 9, 3, 2, "strate", 0.3],
  // stânca din cotul de la metrul 780 (22040–22070)
  [728, -3.4, 16, 2, 0.8, "plan", 0.95], [752, -4.4, 16, 3.4, 2, "plan", 0.9], [800, -3.8, 26, 7, 8, "plan", 0.8], [820, -3.4, 20, 6, 6.5, "plan", 0.8], [790, -11, 20, 7, 6, "plan", 0.75], [832, -3.6, 10, 3, 2, "strate", 0.35], [793, -2.5, 13, 2.4, 2.6, "plan", 0.8], [806, -2.4, 14, 2.4, 3, "plan", 0.85], [821, -2.4, 15, 2.2, 2.6, "plan", 0.75],
  // lespezile deschise de pe malul drept (22080–22112)
  [862, -3.6, 14, 3, 1.7, "plan", 1], [884, -3.6, 9, 2.2, 1.1, "plan", 0.95], [912, -3.6, 26, 3.4, 2.2, "plan", 1], [938, -3.6, 10, 2.4, 1.3, "plan", 0.95], [1030, -8, 9, 2.4, 0.8, "strate", 0.3],
  // râpa: fața cenușie dinainte și peretele de șist negru de după (22185–22202)
  [1186, -7, 14, 6, 5, "plan", 0.8], [1217, -4.6, 18, 6, 6, "plan", 0.6], [1228, -4.2, 8, 4, 3, "plan", 0.5],
  [1658, -22, 22, 7, 3, "strate", 0.4],
  [1756, -3.6, 9, 2.4, 1.6, "strate", 0.3], [1792, -10, 6, 4, 2, "strate", 0.35], [1834, -7, 14, 4, 2, "plan", 0.9], [1862, -4, 12, 3.2, 2.2, "plan", 0.9], [1884, -3.6, 9, 2.2, 1.4, "strate", 0.3],
  // prin iarbă, până la drumul vechi (22510–22612)
  [1996, 3, 1.6, 1.3, 0.8, "bloc"], [2110, -5, 2.6, 1.8, 1, "bloc"], [2164, -1.9, 1.6, 1.2, 0.7, "bloc"], [2222, -7, 3, 2, 1, "strate", 0.3],
  // stânca de pe drumul vechi (22618–22690)
  [2268, 7, 8, 3, 1.2, "strate", 0.25], [2284, 3, 2.4, 1.9, 1.3, "bloc"], [2286, -4.4, 17, 6, 3.4, "plan", 1], [2304, -3.2, 2.4, 1.6, 1, "bloc"], [2332, -6, 20, 5, 3.2, "plan", 1], [2360, -4.6, 13, 4, 1.8, "strate", 0.3], [2386, -3.8, 22, 4, 2.4, "plan", 0.9], [2418, -4.8, 14, 4, 2, "plan", 0.65],
  // poarta de stânci (22742–22772)
  [2540, -4, 4, 2.6, 1.2, "bloc"], [2538, 5, 5, 2.4, 1, "strate", 0.25], [2570, -5, 9, 3.6, 1.5, "strate", 0.3], [2584, -8, 8, 4, 2.6, "strate", 0.3], [2598, -4.6, 5, 3, 2, "strate", 0.3], [2612, -5.4, 5, 3.4, 2.8, "strate", 0.35], [2618, -5.6, 1.9, 1.7, 1.7, "bloc"], [2609, 3, 5, 2.8, 1.5, "strate", 0.35],
  [2656, -7, 3, 2, 1, "strate", 0.3], [2698, -5, 2, 1.4, 1, "bloc"], [2692, 1.9, 1.7, 1.1, 0.6, "bloc"], [2802, 2.7, 2.8, 1.8, 1.1, "bloc"], [2800, -4, 2.4, 1.8, 1.3, "bloc"], [2810, -2.6, 2, 1.4, 0.8, "bloc"], [2952, -3.1, 3.4, 2.4, 1.7, "strate", 0.3], [2948, 1.6, 1.8, 1, 0.3, "bloc"],
  [3054, -4, 8, 2.4, 0.9, "strate", 0.3], [3158, 2.8, 2.4, 1.7, 1, "bloc"], [3160, -3.6, 2.6, 1.5, 1, "bloc"], [3168, -5.4, 2, 1.6, 0.9, "bloc"], [3186, 2.6, 4, 1.9, 0.4, "plan", 1], [3192, -4.6, 2.6, 1.6, 1.1, "bloc"], [3208, -3.4, 2, 1.4, 0.8, "bloc"],
  [3384, -11, 9, 3, 1.8, "plan", 1],
  // bolovanul mare cu licheni (23098)
  [3453, 3.2, 5.6, 3.4, 2.3, "bloc"],
  [3760, -4, 6, 3, 0.35, "plan", 0.95], [3826, -3.8, 6, 3, 0.8, "plan", 1], [3823, 2.4, 2, 1.2, 0.5, "bloc"], [3846, -4.2, 7, 4, 1.3, "plan", 1], [3852, -7.4, 6, 3, 2, "strate", 0.3], [3876, -4, 2, 1.5, 1, "bloc"],
  [4224, -3, 3, 1.5, 0.7, "strate", 0.3], [4391, 2.7, 1.8, 1.5, 1.2, "bloc"], [4390, -2.4, 1.6, 1.3, 1, "bloc"], [4436, -4, 6, 2.6, 1.6, "strate", 0.3], [4480, 2.6, 4, 2, 0.8, "strate", 0.3],
  // stânca din serpentină (23509), miezul grămezilor de piatră (23576–23646)
  [4507, 3.6, 7.5, 4, 3.2, "strate", 0.25], [4640, 2.9, 15, 2.2, 0.75, "strate", 0.1], [4656, 3.1, 14, 2.4, 0.7, "strate", 0.1], [4672, 3.2, 14, 2.6, 0.6, "strate", 0.1], [4590, -3.6, 18, 2.6, 0.7, "strate", 0.1], [4766, 3.2, 16, 1.9, 0.7, "strate", 0.1], [4546, 9, 4, 2.4, 1.2, "strate", 0.3],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [-30, 70, -2, -7, 40, 0.15, 0.6], [215, 300, -3, -9, 30, 0.2, 0.7], [462, 490, -2, -8, 40, 0.15, 0.6], [700, 950, -2, -6, 60, 0.15, 0.6], [1055, 1075, -2, -8, 30, 0.2, 0.7], [1050, 1075, 2, 7, 24, 0.15, 0.5], [1170, 1232, -2.6, -9, 80, 0.15, 0.7], [1395, 1500, 1.6, 6, 24, 0.2, 0.6], [1740, 1950, -2, -6, 50, 0.15, 0.6],
  [1966, 1990, -2, -6, 16, 0.3, 0.8], [1985, 2012, -2.4, -7, 60, 0.25, 0.8], [1990, 2060, 1, 7, 34, 0.15, 0.6], [2066, 2090, -2.4, -6.5, 90, 0.3, 0.9, 0.7], [2060, 2090, 2, 6, 30, 0.2, 0.7], [2090, 2210, -8, 7, 40, 0.15, 0.6], [2236, 2256, 2, 5.4, 60, 0.25, 0.8, 0.7], [2240, 2300, -2, -7, 60, 0.2, 0.8], [2290, 2430, -2, -7, 110, 0.15, 0.8], [2260, 2420, 1.6, 6, 60, 0.15, 0.5],
  [2525, 2622, -2, -9, 70, 0.2, 0.9], [2525, 2560, 1.4, 8, 26, 0.2, 0.8], [2622, 2676, -1, -14, 130, 0.25, 1.1], [2624, 2660, 1, 4, 24, 0.2, 0.6], [2676, 2790, -1.4, -9, 26, 0.2, 0.7], [2770, 2816, -1, -7, 50, 0.2, 0.9], [2770, 2812, 1, 5, 20, 0.2, 0.6], [2940, 2960, -1, -4, 16, 0.2, 0.7], [3000, 3080, -1.4, -6, 34, 0.2, 0.7], [3030, 3066, 1.4, 6, 16, 0.15, 0.5],
  [3140, 3220, -1.4, -8, 60, 0.2, 0.9], [3140, 3200, 1.4, 6, 34, 0.2, 0.7], [3372, 3392, -8, -14, 24, 0.2, 0.7], [3436, 3470, -5, 7, 18, 0.15, 0.6], [3640, 3710, -7, 5, 40, 0.12, 0.4], [3800, 3880, -2, -8, 70, 0.2, 0.9], [3806, 3850, 1.6, 6, 24, 0.2, 0.7], [4104, 4180, -2, -6, 70, 0.12, 0.45], [4222, 4246, -1, -4, 26, 0.15, 0.6], [4222, 4300, 0.9, 3, 30, 0.12, 0.45],
  [4326, 4500, -1.2, -4, 90, 0.15, 0.6], [4326, 4500, 1.2, 3.4, 50, 0.15, 0.5], [4516, 4532, 2.4, 5, 60, 0.2, 0.6, 0.7],
  // ziduri scunde de lespezi pe marginea vechiului drum
  [4268, 4284, 1, 1.5, 70, 0.25, 0.7, 0.45], [4364, 4386, 1.2, 1.8, 90, 0.25, 0.75, 0.5],
  // grămezile de piatră adunate de pe pajiști
  [4579, 4606, -1.6, -5.4, 260, 0.2, 0.6, 0.8], [4614, 4636, -1.6, -3, 40, 0.2, 0.5, 0.7], [4628, 4708, 1.6, 4.4, 420, 0.2, 0.6, 0.75], [4660, 4730, -1.4, -9, 150, 0.15, 0.55], [4738, 4782, 2.2, 4.6, 240, 0.2, 0.6, 0.75], [4786, 4796, 4, 8, 24, 0.2, 0.5],
]);

/** tufe de foioase, ienuperi și arini pitici: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([
  [136, 178, -2.6, -7, 26, 0.4, 0.8, 0.6], [770, 800, 4, 14, 26, 0.6, 1.3, 0.7], [1284, 1292, -2.6, -4, 4, 0.5, 0.8, 0.9], [2150, 2200, -3, -9, 16, 0.4, 0.8, 0.5], [2576, 2600, 5, 9, 8, 0.7, 1.3, 1], [2596, 2612, -7, -10, 6, 0.6, 1, 0.8], [2622, 2634, -4, -7, 5, 0.6, 1, 0.9], [2704, 2720, -5, -10, 16, 0.6, 1.2, 0.8], [2792, 2806, 2.8, 6, 12, 0.6, 1.1, 1],
  [2940, 2952, 2, 4, 6, 0.6, 1.1, 1.5], [2960, 2990, 5, 9, 8, 0.6, 1.2, 0.9], [3222, 3244, 4, 8, 14, 0.6, 1.2, 0.6], [3238, 3300, -8, -16, 14, 0.6, 1.2, 0.8], [3396, 3404, 3, 5, 5, 0.8, 1.3, 1.2], [3404, 3430, -8, -14, 5, 0.6, 1.1, 0.8], [3462, 3476, 3, 6, 9, 0.7, 1.3, 0.9], [3462, 3490, -4, -7, 8, 0.6, 1.1, 0.6], [3820, 3832, 4, 7, 6, 0.6, 1, 0.8], [3896, 3904, 5, 8, 4, 0.8, 1.3, 0.8], [4060, 4085, 6, 10, 8, 0.7, 1.2, 0.8],
  [4132, 4140, 2.6, 4, 4, 0.8, 1.2, 1], [4180, 4222, 3, 6, 26, 0.8, 1.6, 1.2], [4228, 4236, 2, 4, 6, 0.6, 1, 1.1], [4236, 4300, 1.9, 4.4, 34, 0.7, 1.4, 1.2], [4256, 4312, -1.9, -4.6, 40, 0.7, 1.5, 1.3], [4328, 4366, 1.8, 4, 26, 0.7, 1.4, 1.3], [4328, 4372, -1.8, -4, 28, 0.7, 1.4, 1.4], [4400, 4500, 3, 6, 20, 0.6, 1.2, 1], [4500, 4530, -2.4, -5, 12, 0.7, 1.3, 1], [4600, 4620, 2.4, 5, 5, 0.7, 1.2, 1],
  [4690, 4730, 3, 6, 10, 0.6, 1.2, 1], [4700, 4740, -1.8, -4, 14, 0.6, 1.2, 1.1], [4770, 4846, 4, 9, 34, 0.7, 1.4, 1], [4766, 4850, -3.4, -7, 12, 0.7, 1.3, 1], [4862, 4900, 3.2, 7, 24, 0.7, 1.4, 1.1], [4910, 4936, 2.4, 6, 14, 0.7, 1.3, 1], [4982, 4994, -3.4, -6, 8, 0.6, 1.1, 1], [5040, 5058, 1.8, 3.4, 8, 0.6, 1.1, 1.1],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1), d = intre(d0, d1); return [s, pe(s, Math.sign(d) * Math.max(Math.abs(d), latimea(s) / 2 + 0.3 + r)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

const FETE: Reteta["fete"] = ([
  [-34, 10, -7, -1.6, "grohotis", 0.35], [108, 150, -5, -1.8, "grohotis", 0.4], [208, 262, -9, -2, "grohotis", 0.7], [464, 486, -8, -1.6, "grohotis", 0.7], [566, 640, -5, -1.6, "pamant", 0.25], [676, 720, -5, -1.6, "pamant", 0.35], [720, 770, -5, -1.6, "grohotis", 0.4], [778, 838, -6, -1.8, "grohotis", 0.95], [850, 950, -5, -1.6, "grohotis", 0.4], [1054, 1074, -8, 7, "grohotis", 0.6],
  [1172, 1200, -14, 5, "grohotis", 0.9], [1200, 1230, -5, -1.6, "grohotis", 0.8], [1640, 1660, -4, -1.6, "grohotis", 0.4], [1740, 1900, -5, -1.6, "pamant", 0.35], [2066, 2090, -6, -2, "grohotis", 0.6], [2240, 2262, -7, -1, "pamant", 0.45], [2262, 2300, -8, 2.4, "grohotis", 0.75], [2300, 2348, -8, -1.4, "grohotis", 0.5], [2348, 2410, -9, 2.2, "grohotis", 0.8], [2410, 2436, -8, -1.4, "grohotis", 0.6],
  [2540, 2624, -7, -0.6, "grohotis", 0.25], [2624, 2662, -9, 2, "grohotis", 0.35], [3034, 3066, -5, 0, "grohotis", 0.4], [3172, 3200, -3, 3, "grohotis", 0.55], [3448, 3490, -7, -3, "pamant", 0.45], [3640, 3720, -9, 3, "pamant", 0.25], [3752, 3772, -5, -2, "grohotis", 0.5], [3806, 3866, -8, -1.6, "grohotis", 0.3],
  [4096, 4150, -5, -1.6, "grohotis", 0.6], [4326, 4500, -3, -0.6, "pamant", 0.4], [4578, 4608, -6, -1.4, "grohotis", 0.9], [4628, 4708, 1.2, 5, "grohotis", 0.75], [4676, 4730, -16, -1, "grohotis", 0.75], [4736, 4756, 2, 9, "grohotis", 0.75], [4756, 4780, 1.6, 5, "grohotis", 0.8], [4786, 4793, 2.6, 4, "pamant", 0.7], [4726, 4746, -5, -1.4, "pamant", 0.7],
  [4170, 4224, -14, -1.8, "iarba", 0.9], [4224, 4320, -12, 10, "iarba", 0.6], [4326, 4500, 1, 14, "iarba", 0.8], [4500, 4900, -16, 16, "iarba", 0.9],
] as const).map(([a, b, d0, d1, fel, tare]) => [a, b, ...lat2((a + b) / 2, d0, d1), fel, tare]);

/** zid strâmb, rupt: din 1,5 în 1,5 m altă înălțime */
type Zid = NonNullable<Reteta["imprejmuiri"]>[number];
const surpat = (a: number, b: number, d: number, h: number, rupt: number): Zid[] => Array.from({ length: Math.round((b - a) / 1.5) }, (_, i): Zid => { const s = a + i * 1.5; return [s, s + 1.5, pe(s, d), +(h * (1 - rupt * sort())).toFixed(2), "zid"]; });
const IMPREJMUIRI: Reteta["imprejmuiri"] = [
  // ruina din pajiște: un colț de beton și pereți surpați
  [3764, 3769, pe(3766, 30), 2.4, "beton"], ...surpat(3769, 3778, 31, 1.6, 0.5), ...surpat(3764, 3778, 37, 1.9, 0.5),
  // adăpătoarea de beton
  [4787, 4790, pe(4788, 2.7), 0.62, "beton"],
  // sat: gardul de la fir, zidul de lângă uliță, gardurile și zidul de la capăt
  [4916, 4928, pe(4920, 1.7), 0.9, "lemn"], ...surpat(4928, 4936, 2.2, 0.35, 0.05), ...surpat(4966, 4980, -2.5, 0.8, 0.12),
  [5022, 5062, pe(5040, 1.1), 0.95, "lemn"], [5022, 5033, pe(5028, -1.1), 0.95, "lemn"], [5033, 5062, pe(5045, -1.5), 1.15, "zid"], [5016, 5054, pe(5036, 5), 1, "sarma"],
];

/** drumurile care se despart, care taie poteca sau merg pe lângă ea, din 2 în 2 m: [metrul, din laterala, până în laterala] */
const DE_PIETRIS: [number, number, number][] = [[104, -2.7, 0.3], [106, -5.1, 1], [108, -8, -0.7], [110, -12, -3.2], [112, -25.9, -6.7], [114, -25.8, -11.2], [242, -0.9, 1.6], [244, -1.2, 1.4], [246, -1.6, 1.1], [248, -2.1, 0.7], [250, -2.7, 0.2], [252, -3.4, -0.4], [254, -4.4, -1], [256, -5.6, -1.9], [258, -7, -3.1], [260, -8.6, -4.5], [262, -10.4, -6.1], [264, -12.1, -7.7], [266, -13.7, -9.4], [268, -15.2, -11.1], [270, -16.3, -12.5], [272, -17.5, -13.8], [274, -18.4, -14.9], [276, -19.2, -15.8], [278, -20.1, -16.7], [280, -21.2, -17.7], [282, -22.4, -18.7], [284, -23.9, -19.9], [286, -25.6, -21.4], [288, -26, -23.2], [290, -26, -24.8], [1622, -0.4, 1.1], [1624, -1.5, 3.9], [1626, -2.8, 3.5], [1628, -4.2, 2.3], [1630, -5.8, 1.1], [1632, -7.8, -0.2], [1634, -10.4, -2], [1636, -13.8, -4.1], [1638, -16.2, -6.9], [1640, -15.2, -9.6], [1650, -13.1, -11.6], [1652, -16.3, -11.6], [1654, -16.3, -11.8], [1656, -16.4, -11.8], [1658, -16.5, -11.9], [1660, -16.6, -12], [1662, -16.8, -12.1], [1664, -17, -12.3], [1666, -17.2, -12.5], [1668, -17.6, -12.7], [1670, -18, -13], [1672, -18.4, -13.4], [1674, -18.9, -13.8], [1676, -19.4, -14.4], [1678, -20, -14.9], [1680, -20.5, -15.4], [1682, -21, -15.9], [1684, -21.4, -16.4], [1686, -21.9, -16.9], [1688, -22.3, -17.3], [1690, -22.8, -17.8], [1692, -23.3, -18.2], [1694, -23.8, -18.7], [1696, -24.2, -19.2], [1698, -24.7, -19.7], [1700, -25, -20.1], [1702, -25.4, -20.5], [1704, -25.7, -20.9], [1706, -26, -21.2], [1708, -25.9, -21.5], [1710, -26, -22.1], [1712, -26, -22.9], [1714, -26, -23.7], [1716, -26, -24.5], [3344, 20.9, 22.9], [3346, 19.7, 24.4], [3348, 18.4, 23.6], [3350, 17.2, 22.2], [3352, 16, 21], [3354, 15, 19.9], [3356, 13.8, 18.8], [3358, 12.8, 17.7], [3360, 11.7, 16.7], [3362, 10.7, 15.6], [3364, 9.7, 14.6], [3366, 7.2, 13.5], [3368, 4.9, 12.4], [3370, 2.6, 10.3], [3372, 0.1, 7.7], [3374, -2.2, 5.4], [3376, -4.7, 2.9], [3378, -7, 0.6], [3380, -8.9, -1.9], [3382, -10.5, -4.1], [3384, -12.1, -6.1], [3386, -13.7, -7.8], [3388, -15.3, -9.4], [3390, -17, -11], [3392, -18.7, -12.6], [3394, -20.7, -14.3], [3396, -22.7, -16.2], [3398, -24.8, -18.5], [3400, -26, -20.6], [3402, -26, -22.9], [3426, 24.6, 26], [3428, 24, 26], [3430, 23.5, 26], [3432, 23.1, 26], [3434, 22.9, 26], [3436, 22.6, 26], [3438, 22.3, 26], [3440, 21.9, 25.8], [3442, 21.5, 25.4], [3444, 21, 25.1], [3446, 20.5, 24.6], [3448, 20, 24.1], [3450, 19.5, 23.7], [3452, 19, 23.1], [3454, 18.3, 22.6], [3456, 17.7, 22.1], [3458, 17, 21.4], [3460, 16.2, 20.8], [3462, 15.4, 20], [3464, 14.6, 19.3], [3466, 13.8, 18.4], [3468, 13.2, 17.5], [3470, 12.5, 16.8], [3472, 11.8, 16.2], [3474, 11.1, 15.5], [3476, 10.3, 14.8], [3478, 9.5, 14], [3480, 8.5, 13.3], [3482, 7.7, 12.5], [3484, 6.7, 11.7], [3486, 5.5, 10.9], [3488, 4, 9.9], [3490, 2.1, 8.4], [3492, 0.4, 6.6], [3494, -0.6, 4.6], [3496, -1.2, 3.1], [3498, -1.4, 2.3], [3500, -1.4, 2.1], [3502, -1.4, 2.3], [3504, -1.2, 2.6], [3506, -0.9, 2.9], [3508, -0.6, 3.1], [3510, -0.4, 3.3], [3512, -0.2, 3.4], [3514, -0.1, 3.6], [3516, -0, 3.6], [3518, -0.4, 3.5], [3520, -0.8, 3.1], [3522, -1.3, 2.8], [3524, -1.9, 2.3], [3526, -2.9, 1.7], [3528, -3.8, 0.9], [3530, -5, -0], [3532, -6.2, -1.1], [3534, -7.5, -2.3], [3536, -8.7, -3.5], [3538, -10.4, -4.8], [3540, -11.9, -5.9], [3542, -13, -7.2], [3544, -13.8, -8.6], [3546, -14.4, -9.6], [3548, -14.9, -10.5], [3550, -15.5, -11.1], [3552, -16.1, -11.7], [3554, -16.7, -12.4], [3556, -17.6, -13.1], [3558, -18.4, -13.9], [3560, -19.3, -14.7], [3562, -20.2, -15.6], [3564, -21, -16.5], [3566, -21.9, -17.3], [3568, -22.8, -18.2], [3570, -23.8, -19.1], [3572, -24.4, -20.1], [3574, -25.1, -20.9], [3576, -25.8, -21.5], [3578, -26, -22.2], [3580, -26, -22.9], [3582, -26, -23.6], [3584, -26, -24.3], [3586, -26, -24.9], [4094, -3.2, 0.4], [4096, -12.1, 1], [4098, -25.9, 1.2], [4100, -24.4, -5.7], [4118, -22.3, -21.1], [4120, -25.8, -22], [4122, -26, -23.3], [4124, -26, -24.6], [4218, -1.2, 2.2], [4220, -1.5, 2], [4222, -1.8, 1.8], [4224, -2.2, 1.5], [4226, -2.7, 1.1], [4228, -3.4, 0.6], [4230, -4.4, -0], [4232, -5.6, -0.9], [4234, -7.3, -2], [4236, -8.9, -3.5], [4238, -9.8, -5.4], [4240, -10.7, -6.4], [4242, -11.6, -7.4], [4244, -12.3, -8.2], [4246, -13.1, -8.9], [4248, -13.8, -9.7], [4250, -14.4, -10.4], [4252, -15, -11], [4254, -15.7, -11.7], [4256, -16.3, -12.3], [4258, -16.7, -13], [4260, -17.2, -13.4], [4262, -17.6, -13.9], [4264, -18.2, -14.4], [4266, -18.3, -15], [4306, 24.1, 25.9], [4308, 20.6, 26], [4310, 17.6, 25.7], [4312, 13.7, 22.6], [4314, 7.8, 19.8], [4316, 2, 17.6], [4318, -4.6, 12.1], [4320, -11.2, 6.7], [4322, -13.7, 0.7], [4324, -15.7, -6], [4326, -17.7, -10.8], [4328, -19.8, -12.9], [4330, -20.2, -14.9], [4332, -18.3, -17.1], [4752, -25.9, -0.5], [4754, -25.8, -0.6]];
const DE_BETON: [number, number, number][] = [[4848, 0.8, 2.1], [4850, 0.3, 18], [4852, 0.1, 18.1], [4944, 11.7, 17.5], [4946, 0.5, 17.8], [4948, 0.5, 17.9], [4954, 2.9, 4], [4956, 2.6, 25], [4958, 2.4, 25.4], [4960, 12.9, 17.8], [4992, -1.4, 10.4], [4994, -6.4, 11.7], [4996, -9.4, 11.6], [4998, -12.6, 11.5], [5000, -15.7, 11.3], [5002, -15.3, 11.1], [5004, -13.5, 10.9], [5006, -12, 10.6], [5008, -10.9, 10.1], [5010, -10, 9.6], [5012, -9.4, 8.9], [5014, 3.9, 7.9], [5002, -9.2, -7], [5004, -13.3, -5.3], [5006, -19.1, -4.9], [5008, -23.1, -8.6], [5010, -25.9, -14.7], [5012, -26, -19.8], [5014, -26, -24.1], [5008, -11, -7.9], [5010, -11.9, -7.7], [5012, -13, -8.5], [5014, -14.3, -9.5], [5016, -15.6, -10.7], [5018, -17, -12], [5020, -18.3, -13.3], [5022, -19.6, -14.6], [5024, -21.1, -16], [5026, -23.1, -17.4], [5028, -24.4, -19.2]];
const fasii = (l: [number, number, number][], fel: "pietris" | "beton" | "asfalt") => l.map(([s, a, b]): NonNullable<Reteta["curti"]>[number] => [s, s + 2, ...lat2(s + 1, a, b), fel]);

/** copacii de lângă drum, după film: [metrul, la stânga (+) sau la dreapta (−), înălțimea] */
/** marginea pădurii de molizi din dreapta vechiului drum */
const LIZIERA = Array.from({ length: 84 }, (_, i): [number, number, number] => { const s = Math.round(4238 + i * 3.15); return [s, -+(s > 4312 && s < 4330 ? intre(9, 14) : 2.7 + 11 * sort() ** 1.4).toFixed(1), Math.round(intre(9, 16))]; });
const ARBORI: Reteta["arbori"] = ([...LIZIERA,
  [2624, -7, 7], [2800, 4.6, 5], [2946, 3.4, 4], [2992, 8, 6], [3000, 12, 8], [3022, 8, 13], [3024, 12, 14], [3027, 6.4, 12], [3034, 4.6, 5],
  [4126, 4, 11], [4138, 4.6, 9], [4176, 3.6, 9], [4232, 2.8, 7], [4248, 2.4, 12], [4240, -4, 7], [4262, -3.4, 9], [4278, 3, 13], [4292, -3, 10], [4304, -3.2, 13], [4344, -2.6, 9], [4372, -3, 12], [4386, 4.4, 6], [4398, -3, 13], [4412, -3.2, 12], [4428, 4, 9], [4446, 3.4, 10], [4460, 5, 12], [4466, -3, 13], [4478, 4.6, 8], [4488, -3, 14],
  [4506, -4.4, 7], [4530, 6, 14], [4534, 8, 12], [4568, 4, 9], [4576, 2.6, 11], [4574, -5, 10], [4582, -2.6, 10], [4588, -7, 8], [4604, 4.6, 8], [4620, 4, 11], [4634, 5.6, 12], [4650, 6, 9], [4664, 5.6, 8], [4684, 5.6, 11], [4692, 6, 10], [4704, 4.6, 12], [4710, 5.6, 11], [4720, 5, 10], [4716, -4, 12],
  [4764, -4, 10], [4772, -4.6, 12], [4780, -4, 11], [4812, 4, 10], [4824, -5, 9], [4836, -5, 10], [4842, 4.4, 10], [4870, 4.4, 9], [4884, 5, 8], [4924, 4, 9], [5010, 4.6, 0], [5019, -1.9, 9],
] as [number, number, number][]).filter((q) => q[2] > 0).map(([s, d, h]) => [s, pe(s, d), h]);

/** șanțurile de scurgere de-a curmezișul drumului: o dungă neagră */
const RIGOLE: Reteta["busteni"] = [21800, 22080, 22110, 22180, 22205, 22241, 22303, 22361, 23334, 23357, 23371].map((t) => [la(t), 0, 64, 3.5, 0.045]);

const sectiunea: Reteta = {
  id: "tds-07", nume: "TDS 7: Cantine Sainte-Barbe – Saint-Germain", descriere: "Traseul cursei TDS, secțiunea 7",
  sensuri: [
    { nume: "Spre Saint-Germain", verb: "Spre Saint-Germain", bucata: "De la Cantine Sainte-Barbe la Saint-Germain", capat: "Ai ajuns la Saint-Germain", rest: "Aici se termină secțiunea 7." },
    { nume: "Spre Cantine Sainte-Barbe", verb: "Spre Cantine Sainte-Barbe", bucata: "De la Saint-Germain la Cantine Sainte-Barbe", capat: "Ai ajuns la Cantine Sainte-Barbe", rest: "Aici începe secțiunea 7." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 5022, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, foioase: -35, sist: true, lespezi: 0.4, inierbat: 0.6,
  vreme: { toamna: 0, nori: 0, senin: 1 },
  lumina: { piatra: 1, straturi: 0.6, pietris: 1.1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, pamantTon: [0.68, 0.66, 0.62],
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, sus: SUS,
  curti: [...fasii(DE_PIETRIS, "pietris"), ...fasii(DE_BETON.filter((q) => q[0] < 4930), "beton"), ...fasii(DE_BETON.filter((q) => q[0] > 4930), "asfalt"), [4905, 4907, ...lat2(4906, 0.5, 18), "beton"]], imprejmuiri: IMPREJMUIRI, ziduriInLung: true,
  // casele de lângă uliță, de aproape; grajdurile de deasupra răscrucii; colibele din pajiști
  caseAltfel: [
    [0, { etaje: 2, pereti: "gri", acoperis: "tabla" }], [1, { etaje: 1, pereti: "piatra", acoperis: "maro" }], [2, { etaje: 2, pereti: "crem", acoperis: "ardezie" }], [3, { etaje: 2, pereti: "gri", acoperis: "ardezie" }], [4, { etaje: 1, pereti: "gri", acoperis: "tabla" }], [5, { etaje: 2, pereti: "piatra", acoperis: "ardezie" }], [6, { etaje: 2, pereti: "piatra", acoperis: "ardezie" }], [7, { etaje: 2, pereti: "piatra", acoperis: "ardezie" }],
    [8, { etaje: 2, pereti: "alb", acoperis: "ardezie" }], [9, { etaje: 2, pereti: "piatra", acoperis: "ardezie" }], [10, { etaje: 1, pereti: "alb", acoperis: "tabla" }], [11, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [12, { etaje: 1, pereti: "alb", acoperis: "tabla" }], [13, { etaje: 1, pereti: "alb", acoperis: "maro" }], [14, { fel: -1 }], [15, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }],
    [16, { etaje: 1, pereti: "roz", acoperis: "ardezie" }], [18, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [19, { etaje: 1, pereti: "hambar", acoperis: "ardezie" }], [23, { etaje: 1, pereti: "piatra", acoperis: "tabla" }], [25, { etaje: 1, pereti: "hambar", acoperis: "ardezie" }],
  ],
  // hambarul de piatră de lângă uliță și casa joasă de piatră de dincolo de pajiștea de la capăt
  casePuse: [[4954, pe(4954, 16.6), 17, 6.4, 2, "piatra", 111], [5060, pe(5060, 12), 13, 8, 1, "piatra", 70]],
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, tufeVerzi: true, marcaje: [],
  jaloane: [[3493, pe(3493, -1.3), 1.7], [4086, pe(4086, -2.2), 1.9], [4224, pe(4224, 2.2), 1.2]],
  stalpi: [[4567, pe(4567, 3), [["Saint-Germain", "", 0], ["Sainte-Barbe", "", 3.14]]], [4741, pe(4741, -3), [["Saint-Germain", "", 0], ["Sainte-Barbe", "", 3.14]]]],
  pereti: [], arbori: ARBORI, codru: [], scari: [], cioturi: [], radacini: [], fiare: [],
  busteni: [...RIGOLE, [4470, pe(4470, -2.6), 20, 5, 0.09], [4474, pe(4474, -3), 50, 4, 0.07], [4826, pe(4826, 2.6), 10, 4, 0.12], [4848, pe(4848, 3), 20, 4, 0.12]],
  plante: [[240, 380, "stevie", 0.6, ...lat2(300, 2, 9)], [330, 380, "stevie", 1.2, ...lat2(350, -2, -8)], [480, 560, "brusture", 1.6, ...lat2(500, -2.4, -8)], [545, 660, "stevie", 4, ...lat2(600, -2.4, -9)], [545, 660, "brusture", 6, ...lat2(600, -2.4, -9)], [1052, 1082, "brusture", 5, ...lat2(1066, -2.4, -6)], [1052, 1082, "stevie", 2, ...lat2(1066, -2.4, -6)], [1325, 1385, "stevie", 4, ...lat2(1350, -2.4, -8)], [1325, 1385, "brusture", 6, ...lat2(1350, -2.4, -8)], [1500, 1560, "stevie", 3, ...lat2(1530, -2.4, -7)], [1500, 1560, "brusture", 5, ...lat2(1530, -2.4, -7)], [1420, 1450, "stevie", 1.5, ...lat2(1430, 2.4, 6)],
    [2186, 2232, "brusture", 4, ...lat2(2200, -5, -1.4)], [2430, 2480, "brusture", 2, ...lat2(2450, -5, -1)], [2700, 2740, "brusture", 3, ...lat2(2720, -4, 4)], [4600, 4760, "feriga", 1, ...lat2(4700, -2, -7)], [4786, 4850, "zburatoare", 0.8, ...lat2(4800, 3, 8)], [4910, 4936, "zburatoare", 1.4, ...lat2(4920, 1.4, 5)], [5030, 5046, "zburatoare", 4, ...lat2(5036, -1.8, -3)]],
  fete: FETE,
  iarba: [[-40, 215, 0.5, 0.7, 0.35], [215, 460, 0.6, 0.5, 0.3], [460, 700, 0.75, 0.9, 0.2], [700, 1180, 0.55, 0.5, 0.15], [1180, 1240, 0.35, 0.2, 0], [1240, 1640, 0.65, 0.5, 0.25], [1640, 1952, 0.5, 0.3, 0.1], [1952, 2250, 0.36, 0.3, 0.05], [2250, 2440, 0.3, 0.2, 0], [2440, 2620, 0.36, 0.25, 0.05], [2620, 2960, 0.62, 0.5, 0.3], [2960, 3370, 0.45, 0.4, 0.15], [3370, 3800, 0.42, 0.3, 0.05], [3800, 4090, 0.36, 0.35, 0.05], [4090, 4224, 0.7, 0.5, 0.2], [4224, 4500, 0.7, 0.3, 0.1], [4500, 4640, 0.55, 0.3, 0.05], [4640, 4850, 0.7, 0.3, 0.1], [4850, 4910, 0.45, 0.2, 0.1], [4910, 4942, 0.7, 0.4, 0.2], [4942, 5012, 0.4, 0.2, 0], [5012, 5070, 0.5, 0.3, 0.1]],
};
export default sectiunea;
