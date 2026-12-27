// Ce s-a văzut în video, pe metri de la ramificația din Șaua Funduri (s = 0), pe la Refugiul Funduri, la răscrucea de lângă Poiana Funduri. Linia e cea
// de pe hartă; secunda din video ↔ metrul din potecă e potrivită pe ce se vede și în poza din satelit: grohotișul alb, poienile, intrarea în pădure, vâlceaua.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale; pe ce parte e muntele scrie în `sus`.
import type { Reteta } from "../reteta";

/** [secunda din video, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[10, 0], [80, 3], [90, 12], [225, 108], [315, 124], [345, 165], [400, 215], [418, 232], [500, 388], [555, 440], [604, 497], [705, 672], [785, 790], [933, 1040], [980, 1122], [1030, 1230], [1085, 1316], [1191, 1512], [1260, 1640], [1345, 1684], [1385, 1711], [1480, 1753], [1562, 1799], [1665, 1994], [1790, 2229], [1860, 2335], [1895, 2362], [1947, 2487], [1985, 2555], [1997, 2578], [2060, 2680], [2147, 2855], [2150, 2859]];
/** felul potecii pe bucăți */
const BUCATI: Reteta["bucati"] = [
  // muchia de calcar, deasupra Văii Urzicii (10–85)
  { de: -24, lat: 1.8, pietris: 0.5, bolovani: 0.7, stanca: 0.02, mal: 0, verde: 0.3 },
  { de: 8, lat: 1.1, pietris: 0.35, bolovani: 0.6, stanca: 0.05, mal: 0.2, verde: 0.45 },
  { de: 40, lat: 0.9, pietris: 0.1, bolovani: 0.25, stanca: 0, mal: 0.2, verde: 0.6 },
  { de: 74, lat: 0.9, pietris: 0.15, bolovani: 0.3, stanca: 0, mal: 0.3 },
  // locul din jurul refugiului (225–315)
  { de: 110, lat: 1.7, pietris: 0.15, bolovani: 0.2, stanca: 0, mal: 0.1, verde: 0.5 },
  { de: 142, lat: 0.8, pietris: 0.1, bolovani: 0.2, stanca: 0, mal: 0.5 },
  { de: 172, lat: 0.8, pietris: 0.1, bolovani: 0.1, stanca: 0, mal: 0.4, verde: 0.45 },
  { de: 218, lat: 0.9, pietris: 0.1, bolovani: 0.15, stanca: 0, mal: 0.4, verde: 0.15 },
  // pe marcajul dublu, prin molidiș (418–500)
  { de: 240, lat: 0.9, pietris: 0.1, bolovani: 0.15, stanca: 0, mal: 0.5 },
  { de: 386, lat: 0.8, pietris: 0.15, bolovani: 0.2, stanca: 0, mal: 0.4, verde: 0.25 },
  { de: 442, lat: 0.8, pietris: 0.1, bolovani: 0.1, stanca: 0, mal: 0.5, verde: 0.5 },
  { de: 560, lat: 0.85, pietris: 0.15, bolovani: 0.15, stanca: 0, mal: 0.5, verde: 0.3 },
  // grohotișul alb (700–715)
  { de: 664, lat: 1.0, pietris: 0.9, bolovani: 1, stanca: 0, mal: 0.1 },
  { de: 681, lat: 0.7, pietris: 0.05, bolovani: 0.05, stanca: 0, mal: 0.5, verde: 0.4 },
  { de: 778, lat: 0.9, pietris: 0.15, bolovani: 0.1, stanca: 0, mal: 0.5, verde: 0.1 },
  { de: 822, lat: 0.8, pietris: 0.1, bolovani: 0.1, stanca: 0, mal: 0.4, verde: 0.45 },
  { de: 985, lat: 1.0, pietris: 0.05, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.75 },
  { de: 1060, lat: 0.8, pietris: 0.1, bolovani: 0.2, stanca: 0, mal: 0.4, verde: 0.45 },
  { de: 1200, lat: 0.9, pietris: 0.05, bolovani: 0.05, stanca: 0, mal: 0.2, verde: 0.7 },
  // poienile largi, unde poteca abia se vede (1035–1240)
  { de: 1255, lat: 1.5, pietris: 0.05, bolovani: 0.05, stanca: 0, mal: 0, verde: 0.85 },
  { de: 1470, lat: 0.9, pietris: 0.1, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.6 },
  { de: 1618, lat: 0.9, pietris: 0.1, bolovani: 0.1, stanca: 0, mal: 0.2, verde: 0.2 },
  // coborârea prin pădure (1260–1562)
  { de: 1640, lat: 1.3, pietris: 0.15, bolovani: 0.2, stanca: 0, mal: 0.3 },
  { de: 1682, lat: 1.1, pietris: 0.6, bolovani: 0.6, stanca: 0.05, mal: 0.5 },
  { de: 1700, lat: 1.1, pietris: 0.45, bolovani: 0.7, stanca: 0.15, mal: 0.8 },
  { de: 1716, lat: 1.3, pietris: 0.25, bolovani: 0.4, stanca: 0.05, mal: 0.4 },
  { de: 1762, lat: 1.6, pietris: 0.55, bolovani: 0.9, stanca: 0.05, mal: 0.3 },
  { de: 1779, lat: 1.2, pietris: 0.25, bolovani: 0.3, stanca: 0, mal: 0.3 },
  // firul dintre verdeață, de după vâlcea (1562–1610)
  { de: 1797, lat: 0.8, pietris: 0.15, bolovani: 0.1, stanca: 0, mal: 0.2 },
  { de: 1884, lat: 1.2, pietris: 0.2, bolovani: 0.2, stanca: 0, mal: 0.2, verde: 0.1 },
  { de: 1984, lat: 1.1, pietris: 0.6, bolovani: 0.4, stanca: 0, mal: 0.3 },
  { de: 2012, lat: 1.4, pietris: 0.2, bolovani: 0.2, stanca: 0, mal: 0.2 },
  { de: 2094, lat: 0.9, pietris: 0.3, bolovani: 0.3, stanca: 0, mal: 0.2, verde: 0.35 },
  { de: 2192, lat: 1.5, pietris: 0.1, bolovani: 0.1, stanca: 0, mal: 0.2 },
  { de: 2230, lat: 1.2, pietris: 0.2, bolovani: 0.2, stanca: 0, mal: 0.1, verde: 0.4 },
  // drumul lat, cu pietre (1800–1850)
  { de: 2248, lat: 2.8, pietris: 0.8, bolovani: 1, stanca: 0, mal: 0.4 },
  { de: 2328, lat: 1.1, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0, verde: 0.8 },
  { de: 2360, lat: 2.7, pietris: 0.35, bolovani: 0.35, stanca: 0, mal: 0.6 },
  { de: 2486, lat: 2.2, pietris: 0.15, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.55 },
  { de: 2574, lat: 2.6, pietris: 0.25, bolovani: 0.2, stanca: 0, mal: 0.5 },
  { de: 2670, lat: 1.8, pietris: 0.1, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.6 },
  { de: 2760, lat: 2.2, pietris: 0.05, bolovani: 0.05, stanca: 0, mal: 0, verde: 0.85 },
];
/** ce se marchează ca periculos: hău chiar lângă potecă, după video, nu o clasificare oficială. [de la, până la] */
const PERICULOASE: Reteta["periculoase"] = [[0, 10]];
/** [de la, până la, buza de la marginea potecii (m), cât cade (m), panta la început (m pe m), câtă stâncă la zi, felul] */
const HAURI: Reteta["hauri"] = [[-24, 10, 1.7, 25, 2.2, 0.9, "brau"], [1660, 1797, 0.8, 16, 0.75, 0, "brau"]];
/** stâncile pe lângă care se trece: [s, lateral, lat, înalt, lung, cât intră în pământ, felul] */
const STANCI: Reteta["stanci"] = [
  // buza de calcar de deasupra Văii Urzicii (18–75)
  [-20, 1.9, 0.5, 0.3, 0.7, 0.45], [-14, 2.2, 0.6, 0.35, 0.8, 0.45], [-8, 2.6, 0.5, 0.3, 0.6, 0.45], [-2, 3.2, 0.5, 0.3, 0.7, 0.45], [4, 3.4, 0.6, 0.35, 0.7, 0.45], [-11, 3.4, 0.7, 0.4, 0.9, 0.45], [1, 2.4, 0.5, 0.3, 0.6, 0.45], [9, 2.2, 0.6, 0.35, 0.8, 0.45], [13, 1.9, 0.6, 0.35, 0.8, 0.45], [11, 3.6, 0.7, 0.4, 0.9, 0.45],
  // pe malul din dreapta, în pădure (1325–1530)
  [1662, 2.2, 1.0, 0.5, 1.3, 0.45, "muschi"], [1672, 2.6, 1.1, 0.6, 1.3, 0.45, "muschi"], [1699.5, 2.9, 1.5, 1.2, 2.0, 0.42, "muschi"], [1702, 3.3, 2.0, 1.7, 2.6, 0.4, "muschi"], [1704.8, 3.1, 1.6, 1.2, 2.2, 0.42, "muschi"], [1707, 3.4, 1.8, 1.4, 2.0, 0.4, "muschi"], [1709.5, 2.7, 1.4, 0.8, 1.9, 0.42, "muschi"], [1713, 3.6, 1.7, 1.1, 2.4, 0.42, "muschi"],
  [1722, 3.2, 1.3, 0.7, 1.9, 0.42, "muschi"], [1730, 2.8, 1.5, 1.0, 2.0, 0.4, "muschi"], [1732.5, 3.6, 1.6, 1.1, 2.2, 0.4, "muschi"], [1738, 2.4, 1.6, 0.8, 2.6, 0.45, "muschi"], [1748, 2.6, 1.8, 0.9, 2.8, 0.45, "muschi"], [1772.5, 2.5, 2.0, 1.2, 2.6, 0.42, "muschi"], [1776, 2.6, 1.6, 0.8, 2.4, 0.42, "muschi"], [1784, 2.8, 1.2, 0.6, 1.8, 0.45, "muschi"],
  [2022, 2.4, 1.3, 0.7, 1.6, 0.42, "muschi"], [2026, -2.2, 1.5, 0.8, 1.8, 0.42, "muschi"], [2030, 1.9, 1.0, 0.6, 1.3, 0.42, "muschi"], [1998, 1.5, 0.8, 0.5, 1.0, 0.4], [2124, 1.7, 0.9, 0.5, 1.4, 0.42],
  // pietrele de pe marginea drumului (1810–1840)
  [2262, -3.4, 1.5, 1.1, 2.2, 0.4], [2266, -3.8, 1.8, 1.4, 2.4, 0.4], [2270, -3.4, 1.3, 0.9, 1.9, 0.4, "muschi"], [2278, 2.9, 1.3, 0.8, 1.8, 0.42, "muschi"], [2282, 3.4, 1.5, 1.0, 2.0, 0.42, "muschi"], [2286, 2.7, 1.1, 0.7, 1.5, 0.42, "muschi"],
];
/** creasta de calcar de la ramificație, după video (18–85), în metrii scenei; ramificația e la (−930, −13), nordul la z mai mic */
const CRESTE: Reteta["creste"] = [
  // vârful ascuțit de la nord, la 300 m (40–58, 75)
  { linie: [[-867, -311, 119, 1], [-862, -345, 112, 2], [-850, -380, 104, 3]], fete: [[178, 1.05, 5], [218, 1.3, 5], [262, 1.3, 5], [300, 1.4, 5], [138, 0.95], [85, 0.8], [30, 0.7]], margine: 118, pas: 1.7, colti: 2.3, praguri: 0.85, inaltPrag: 19, aplecat: 0.8, iarba: 0.3, jnepeni: 0.42, scara: 2.6, bolovani: 0.85, tufis: [[-958, -66, 22, 110], [-985, -110, 26, 90], [-950, -150, 24, 90], [-946, -36, 9, 60]] },
  // umărul de lângă potecă și peretele lui (40–58)
  { linie: [[-933.4, -16.5, 25.3, 0.3], [-931, -21, 25.9, 0.3], [-927.7, -26.6, 26.7, 0.3], [-925.4, -31, 27.9, 0.4], [-926, -35, 29.2, 0.7], [-922, -42, 30.2, 0.9]], fete: [[250, 2.1], [205, 1.7], [300, 2], [20, 1.2], [75, 0.75], [125, 0.8]], margine: 11, pas: 0.25, colti: 0.75, praguri: 0.7, inaltPrag: 2.6, aplecat: 0.8, iarba: 0.8, jnepeni: 0, bolovani: 3, goale: [[-930, 1, 9], [-937, -36, 9]], pietre: [[-931, -11, 6.5, 1700, 0.04, 0.24], [-925, -25, 6, 500, 0.04, 0.26]] },
  { linie: [[-924, -39, 29.6, 0.6], [-916, -52, 31.2, 1.2], [-910, -61, 31.8, 1.5], [-905, -72, 31.4, 2]], fete: [[250, 2.1], [205, 1.7], [300, 2], [20, 1.2], [75, 0.75], [125, 0.8]], margine: 24, pas: 0.5, colti: 1, scara: 1.3, bolovani: 1.5, praguri: 0.8, inaltPrag: 4.5, aplecat: 0.8, iarba: 0.5, jnepeni: 0.12, molizi: [[-913.5, -47, 2.6], [-909, -40, 4.4], [-906, -34, 3.8], [-903, -27, 5], [-899, -33, 5.5], [-901, -20, 4.6]] },
  // pragul de la ramificație, cu buza spre Valea Urzicii (25, 57–68)
  { linie: [[-934, -13, 24.7, 1.6], [-937, -8.5, 23, 1.8], [-936, -3, 22, 1.6], [-932, 1.5, 21.6, 1.2]], fete: [[265, 2.2], [215, 2], [310, 2.2], [165, 1.3], [90, 0.6], [30, 1]], margine: 11, pas: 0.25, colti: 0.6, praguri: 0.45, inaltPrag: 2.2, aplecat: 0.3, iarba: 0.9, jnepeni: 0, bolovani: 3 },
  // colții de dincolo, spre sud (30, 67)
  { linie: [[-936, 12, 18.6, 0.5], [-944, 15, 17, 0.5]], fete: [[200, 2.6], [265, 3], [330, 2], [80, 1], [130, 1.3]], margine: 16, pas: 0.36, colti: 1, praguri: 0.6, inaltPrag: 5, aplecat: 0.5, iarba: 0.5, jnepeni: 0.1 },
  { linie: [[-940, 25, 16, 0.5], [-950, 29, 12, 0.5]], fete: [[200, 2.4], [265, 3], [330, 2.2], [80, 1], [130, 1.2]], margine: 20, pas: 0.45, colti: 1.1, praguri: 0.7, inaltPrag: 5, aplecat: 0.5, iarba: 0.5, jnepeni: 0.25 },
  { linie: [[-942, 42, 12.5, 0.6], [-954, 48, 7, 0.6]], fete: [[200, 2.2], [265, 2.6], [330, 2], [80, 1], [130, 1.2]], margine: 22, pas: 0.55, colti: 1.2, praguri: 0.7, inaltPrag: 5, aplecat: 0.5, iarba: 0.5, jnepeni: 0.3 },
  // creasta care coboară spre sud, la 130–280 m: perete spre apus, pădure spre răsărit (18, 32, 67)
  { linie: [[-950, 112, -6, 2], [-956, 140, -7, 2], [-960, 165, -5, 2], [-964, 190, 2, 1], [-967, 212, 9, 0.6], [-966, 232, -2, 1], [-960, 262, -22, 2], [-954, 292, -30, 2]], fete: [[262, 1.15, 5], [300, 1.2, 5], [225, 1.3, 5], [350, 1.2], [180, 1.2], [85, 0.9], [130, 0.9]], margine: 80, pas: 1.6, colti: 2.2, praguri: 0.85, inaltPrag: 14, aplecat: 0.7, iarba: 0.3, jnepeni: 0.36, scara: 2.2, bolovani: 0.55, doar: [-24, 52], padure: [[-932, 150, 20, 60, 5, 9], [-935, 200, 22, 80, 5, 9], [-926, 95, 22, 50, 5, 9], [-934, 240, 20, 50, 5, 9]] },
];
/** triunghiul albastru și punctul roșu (fiecare al treilea): lateral peste 50 = pe trunchi */
const MARCAJE: Reteta["marcaje"] = [
  [258, 101.5], [306, 102.7], [352, 98.5], [402, 1.6], [530, 1.3], [612, 102.6], [792, -1.5], [1160, 1.4], [1318, 1.8],
  [1662, 98.3], [1674, 98.2], [1681, 98.1], [1702, 98.2], [1744, 101.8], [1789, 101.6], [1838, 102.6], [1912, 98.4], [1960, 101.6], [2042, 101.6], [2076, 98.4], [2134, 101.7], [2212, 102.6], [2290, 102.2], [2394, 102.2], [2446, 97.6], [2530, 102.2], [2580, 102.2], [2636, 97.6],
];
const TRI = { forma: "triunghi", culoare: "#1f57a6" } as const, PUNCT = { forma: "punct", culoare: "#c3352b" } as const, BANDA = { forma: "banda", culoare: "#1f57a6" } as const;
/** scrisul e cel din video (12, 420, 1191 și 2152) */
const STALPI: Reteta["stalpi"] = [
  [1, 1.5, [["Cabana Curmătura", "9–10 h", 2.6, [PUNCT]], ["Spre Refugiul", "Funduri · 5 min", -1.4, [TRI]]], "lemn"],
  [231, 1.8, [["Spre Refugiul Funduri", "potecă marcată", 1.7, [TRI, PUNCT]]], "tabla"],
  [1512, -2.6, [["Funduri ← 1–1 ¼ ore", "Poiana Funduri → 30 min", -1.2, [TRI, PUNCT]]], "tabla"],
  [2850, 2.4, [["Spre Șaua Funduri prin", "Poiana Funduri · 2–2 ½ h", 1.6, [PUNCT, TRI]], ["Spre Poiana Grind", "30 min", -2.1, [BANDA]]], "lemn"],
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Ramificația din Șaua Funduri" }, { s: 12, nume: "Poteca spre refugiu" }, { s: 76, nume: "Printre molizi" }, { s: 108, nume: "Refugiul Funduri" }, { s: 142, nume: "Coborârea pe lângă molizi" }, { s: 226, nume: "Pe marcajul dublu" }, { s: 244, nume: "Prin molidiș" }, { s: 388, nume: "Poiana înclinată" }, { s: 442, nume: "Pe sub creastă" },
  { s: 662, nume: "Grohotișul alb" }, { s: 684, nume: "Poteca prin iarbă" }, { s: 780, nume: "Printre molizi" }, { s: 824, nume: "Poteca prin iarbă" }, { s: 990, nume: "Umărul cu vedere spre Bucegi" }, { s: 1060, nume: "Pe lângă molizi și ienuperi" }, { s: 1250, nume: "Poienile largi" }, { s: 1505, nume: "Săgeata albă" }, { s: 1520, nume: "Poiana de deasupra pădurii" },
  { s: 1636, nume: "Intrarea în pădure" }, { s: 1682, nume: "Coborârea cu pietriș" }, { s: 1698, nume: "Pe sub stânca cu mușchi" }, { s: 1722, nume: "Prin pădurea de molid" }, { s: 1748, nume: "Trunchiul dezrădăcinat" }, { s: 1764, nume: "Prin pădurea de molid" }, { s: 1792, nume: "Vâlceaua cu bușteni" }, { s: 1812, nume: "Firul prin verdeață" }, { s: 1890, nume: "Prin pădurea de molid" }, { s: 2096, nume: "Luminișul cu iarbă" }, { s: 2192, nume: "Prin desiș" }, { s: 2230, nume: "Marginea poienii" },
  { s: 2248, nume: "Drumul cu pietre" }, { s: 2328, nume: "Poiana verde" }, { s: 2360, nume: "Pe drumul de pământ" }, { s: 2486, nume: "Luminișurile de lângă drum" }, { s: 2574, nume: "Pe drumul de pământ" }, { s: 2672, nume: "Poiana cea mare" }, { s: 2846, nume: "Răscrucea spre Poiana Grind" },
];
/** molizii de pe margini, de lângă care se trece în video: [s, lateral, înălțime] */
const sorti = (k: number) => { const v = Math.sin(k * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
/** un pâlc: de la, până la, câți, între ce laterale, între ce înălțimi */
const palc = (de: number, la: number, cati: number, l0: number, l1: number, h0: number, h1: number): Reteta["arbori"] => Array.from({ length: cati }, (_, i) => { const k = de * 3 + i * 7 + l0, h = h0 + (h1 - h0) * sorti(k + 2), semn = l0 + l1 < 0 ? -1 : 1, a = Math.min(Math.abs(l0), Math.abs(l1)), b = Math.max(Math.abs(l0), Math.abs(l1)); return [de + ((la - de) * (i + sorti(k))) / cati, semn * (a + (b - a) * sorti(k + 1) ** 1.4 + 0.25 * h), h]; });
const ARBORI: Reteta["arbori"] = [
  // dincolo de creastă, spre refugiu (86–225)
  ...palc(6, 15, 4, -2.6, -6, 4, 6), ...palc(18, 62, 11, -1.8, -9, 4.5, 8), ...palc(20, 62, 8, 2.4, 10, 3.6, 7), ...palc(30, 72, 8, 1.2, 5, 1.8, 2.6), ...palc(62, 106, 13, -1.4, -8, 5, 9), ...palc(62, 104, 13, 1.4, 8, 5, 9),
  // de la refugiu la marcajul dublu (320–418)
  ...palc(144, 176, 9, -1.4, -7, 5, 9), ...palc(146, 170, 6, 1.8, 8, 6, 9), ...palc(178, 230, 12, -1.6, -7, 5, 10), ...palc(178, 204, 7, 1.2, 4, 1.8, 2.8), ...palc(200, 230, 4, 6, 12, 5, 8),
  // poiana înclinată și poteca de sub creastă (500–700)
  ...palc(390, 440, 13, -1.4, -8, 5, 9), ...palc(392, 438, 10, 1.3, 5, 1.8, 2.8), ...palc(396, 436, 5, 4, 10, 4, 8), ...palc(444, 474, 6, 1.3, 5, 1.8, 2.8), ...palc(446, 474, 6, -1.2, -6, 5, 9), ...palc(462, 474, 3, 1.4, 4, 5, 8), ...palc(486, 512, 6, 2.2, 8, 2, 7),
  ...palc(528, 612, 15, -1.2, -8, 6, 10), ...palc(520, 574, 6, 1.6, 8, 4, 8), ...palc(592, 612, 4, 1.2, 4, 6, 9), ...palc(626, 660, 6, -1.4, -6, 4, 8), ...palc(626, 658, 7, 1.2, 6, 4, 8),
  // dincolo de grohotiș (715–920)
  ...palc(690, 716, 5, -2, -9, 5, 9), ...palc(704, 716, 3, 2, 6, 4, 8), ...palc(752, 822, 14, -1.1, -7, 7, 11), ...palc(776, 822, 8, 1.4, 6, 6, 10), ...palc(828, 846, 3, -1.4, -4, 7, 11), ...palc(846, 866, 6, -1.4, -6, 1.8, 2.8), ...palc(840, 880, 5, 5, 14, 5, 9), ...palc(884, 912, 7, -1.2, -5, 7, 12), ...palc(886, 916, 5, 2, 8, 5, 9), ...palc(922, 946, 7, 1.1, 4, 1.8, 3), ...palc(950, 978, 6, 1.8, 7, 6, 11), ...palc(944, 978, 5, -4, -12, 5, 9),
  // umărul și cotul de dinaintea poienilor (960–1035)
  ...palc(1056, 1102, 10, 1.4, 7, 5, 10), ...palc(1088, 1102, 3, -1.4, -4, 8, 12), ...palc(1136, 1152, 5, 1.6, 6, 4, 8), ...palc(1136, 1152, 4, -1.6, -6, 5, 9), ...palc(1154, 1176, 6, 1.2, 3.5, 2, 3), ...palc(1156, 1222, 11, -1.2, -6, 7, 12), ...palc(1176, 1190, 3, 2.4, 6, 6, 9), ...palc(1232, 1250, 5, 1.6, 6, 7, 12),
  // poienile largi (1050–1250)
  ...palc(1262, 1330, 6, 9, 20, 6, 10), ...palc(1262, 1330, 6, -9, -20, 5, 10), ...palc(1318, 1326, 2, -4, -6, 8, 10), ...palc(1334, 1346, 3, 3, 8, 8, 12), ...palc(1336, 1350, 3, -3, -7, 8, 12), ...palc(1364, 1424, 9, 5, 15, 7, 13), ...palc(1364, 1424, 9, -5, -15, 7, 13), ...palc(1426, 1440, 3, -2, -5, 9, 13), ...palc(1442, 1470, 6, 2.6, 9, 7, 12), ...palc(1442, 1470, 5, -4, -11, 7, 12), ...palc(1472, 1488, 5, -1.3, -5, 9, 13), ...palc(1472, 1488, 5, 1.6, 6, 8, 12), ...palc(1506, 1524, 7, -4, -9, 7, 12), ...palc(1506, 1524, 3, 3, 8, 7, 11), ...palc(1540, 1596, 11, 3.5, 14, 8, 13), ...palc(1540, 1596, 8, -5, -14, 8, 13), ...palc(1596, 1636, 11, 1.4, 9, 9, 14), ...palc(1596, 1636, 11, -1.4, -9, 9, 14),
  // tineri, pe unde se luminează pădurea (1345–1375, 1600–1760, 1945–2000)
  ...palc(1676, 1698, 10, -1.6, -7, 3.6, 6), ...palc(1684, 1698, 6, 1.4, 5, 3.6, 6), ...palc(1798, 1822, 9, 2.6, 9, 3.6, 6), ...palc(1984, 2012, 9, 2, 8, 3.6, 6), ...palc(1986, 2010, 7, -2, -7, 3.6, 6), ...palc(2094, 2130, 5, 2, 8, 4, 8), ...palc(2150, 2190, 6, -3, -10, 4, 8), ...palc(2172, 2182, 3, 2, 5, 16, 19), ...palc(2222, 2246, 5, -4, -9, 4, 7),
  ...palc(2486, 2510, 6, -2, -7, 3.6, 6), ...palc(2540, 2572, 6, -2, -7, 4, 8), ...palc(2540, 2566, 4, 5, 10, 3.6, 6), ...palc(2650, 2690, 8, 2.4, 9, 4, 8), ...palc(2672, 2720, 8, -2.6, -9, 5, 10), ...palc(2720, 2800, 7, 9, 20, 6, 12), ...palc(2720, 2800, 7, -9, -20, 6, 12), ...palc(2684, 2712, 6, 2.2, 8, 3.6, 8), ...palc(2716, 2744, 6, -2.4, -8, 3.6, 7), ...palc(2734, 2776, 9, 2.4, 9, 3.6, 9), ...palc(2752, 2806, 11, -2.2, -9, 3.6, 10), ...palc(2786, 2826, 7, 2.6, 9, 3.6, 8), ...palc(2806, 2836, 5, 5, 12, 3.6, 7), ...palc(2800, 2850, 6, -6, -14, 4, 8),
];
const CODRU: Reteta["codru"] = [[80, 106, 3], [146, 172, 4], [240, 384, 6], [1644, 1792, 6], [1866, 1984, 5], [2014, 2092, 5], [2192, 2218, 7], [2250, 2326, 5], [2364, 2484, 5], [2576, 2664, 5]];
const FETE: Reteta["fete"] = [[663, 681, -26, 26, "grohotis", 1], [-24, 30, -4, 6, "grohotis", 0.3], [-9, 9, -7, 2.6, "grohotis", 0.42], [1264, 1282, -2, 5, "pamant", 0.5], [1296, 1312, -5, 0, "pamant", 0.6], [1700, 1716, 0.6, 3, "pamant", 0.6],
  // iarba de lângă refugiu, apoi verdeața din pădurea de jos (1562–1610, 1720–1760, 1890–2060)
  [98, 150, -14, 14, "iarba", 0.9], [172, 226, -8, 12, "iarba", 0.8], [386, 446, -14, 14, "iarba", 0.9], [1797, 1884, -14, 10, "iarba", 0.85], [1884, 1984, -9, -1, "iarba", 0.5], [1984, 2012, -8, 10, "iarba", 0.7], [2094, 2192, -20, 16, "iarba", 0.85], [2226, 2246, -20, 8, "iarba", 0.8], [2326, 2362, -24, 24, "iarba", 1], [2362, 2486, -9, -1.2, "iarba", 0.7], [2486, 2574, -14, 14, "iarba", 0.85], [2574, 2666, 1.4, 9, "iarba", 0.45], [2666, 2882, -24, 24, "iarba", 1]];
const PLANTE: Reteta["plante"] = [[1800, 1884, "brusture", 0.35, -6, -1], [2360, 2440, "brusture", 0.3, -5, -1.6]];
/** bușteni căzuți: [s, lateral, unghiul față de potecă (grade), lungime, rază] */
const BUSTENI: Reteta["busteni"] = [
  [126, 4.2, 80, 2.4, 0.13], [129, 5.2, 30, 2, 0.12], [161, 3.6, 40, 5, 0.06], [296, 4.5, 60, 7, 0.1], [334, -4, 30, 8, 0.12],
  [1658, 7, 80, 9, 0.12], [1667, 5, 70, 8, 0.12], [1716, -4, 35, 9, 0.08], [1719, -5, 55, 8, 0.07], [1736, -2.4, 30, 3.5, 0.06], [1757, 6.6, 78, 12, 0.25], [1761, -3.4, 25, 6, 0.1], [1767, 2.4, 12, 7, 0.09], [1779, 5.4, 82, 9, 0.24], [1786, 5, 75, 8, 0.12], [1790, -2.6, 50, 4, 0.05],
  [1801, -3, 14, 9, 0.2], [1804, -3.8, 20, 9, 0.16], [1870, 5, 60, 8, 0.14], [1946, 3.4, 112, 9, 0.1], [1950, 4.4, 100, 8, 0.08], [2112, 3.2, 50, 4, 0.1], [2140, -2.6, 40, 5, 0.26], [2160, -3.2, 30, 9, 0.15], [2164, -4, 24, 8, 0.12],
  [2410, -3.2, 12, 10, 0.12], [2470, 3.4, 60, 6, 0.1], [2532, -3.4, 60, 9, 0.2], [2536, -4.2, 75, 8, 0.16], [2585, -3.6, 25, 11, 0.16], [2622, -3.2, 18, 9, 0.17], [2628, 3.6, 30, 6, 0.12], [2662, 5, 75, 8, 0.16], [2846, -6, 80, 1.2, 0.09], [2848, -5.4, 80, 0.8, 0.08],
];
const CIOTURI: Reteta["cioturi"] = [[128, -5.4, 0.14, 1.3], [1666, -1.9, 0.24, 0.4], [1762, 11, 0.7, 1.1], [1960, 2.4, 0.26, 0.4], [2286, -3.2, 0.3, 0.4], [2438, 3, 0.3, 0.4], [2606, 2.9, 0.28, 0.4]];
const RADACINI: Reteta["radacini"] = [[246, 380, 26], [1646, 1792, 50], [1908, 1980, 14], [2016, 2090, 20], [2194, 2226, 8]];
/** stâlpii galben cu negru din poieni */
const JALOANE: Reteta["jaloane"] = [[497, -1.6, 2.6], [705, 1.5, 2.6], [1042, -2, 2.6], [1122, -1.5, 2.6], [1316, -3, 2.6], [1410, 2.4, 2.6], [2343, 5, 2.6]];

const funduriPoiana: Reteta = {
  id: "funduri-poiana", nume: "Refugiul Funduri – Poiana Funduri", descriere: "De pe creasta Pietrei Craiului, pe la refugiu, până în poienile de sub pădure",
  sensuri: [
    { nume: "Coborâre", verb: "Coboară", bucata: "Din Șaua Funduri, pe la refugiu, la Poiana Funduri", capat: "Ai coborât tot traseul", rest: "Ești la răscruce: pe banda albastră se merge mai departe, la Poiana Grind." },
    { nume: "Urcare", verb: "Urcă", bucata: "De la Poiana Funduri, pe la refugiu, în Șaua Funduri", capat: "Ai ajuns în creastă", rest: "Dincolo de buza de calcar e hău, spre Valea Urzicii." },
  ],
  video: "https://youtu.be/W46_kQWTCXE", autor: "magia muntelui", lungime: 2858, privire: [-0.75, -0.6, 0], semn: { forma: "triunghi", culoare: "#1f57a6", aDoua: "#c3352b", aDouaForma: "punct" }, molidis: true, ienuperi: 0.5, coroane: 0.22, motor: 2,
  refugii: [["cupolaRosie", -872.5, 79.5, -884, 86]], tabara: [["vatra", 134, 3.4, 0], ["masa", 143, 3.6, 20]], harti: [[2847, 3.8, 2838, "Parcul Național Piatra Craiului"]],
  vreme: { toamna: 0.74, nori: 0.8, verdeJos: [-400, -480], uscatLa: [[885, -115, 125, 0.42], [730, -5, 42, 0.3], [545, 88, 46, 0.3]] }, zareNinsa: [180, 480], zarePadure: [-1360, 1200, 780],
  lumina: { piatra: 1.7, straturi: 0.6, pietris: 1, privireHau: 0.5, ceata: 0.00011, deJos: 0xa89f7a, padure: 3.2 },
  ancore: ANCORE, bucati: BUCATI, lanturi: [], periculoase: PERICULOASE, hauri: HAURI, creste: CRESTE, iarbaNuPiatra: [[-918, -12, 21]], stanci: STANCI, marcaje: MARCAJE, stalpi: STALPI, locuri: LOCURI, pereti: [], arbori: ARBORI, codru: CODRU,
  sus: [[-24, 16, 1], [16.01, 229, -1], [229.01, 386, 1], [386.01, 439, -1], [439.01, 1118, 1], [1118.01, 1131, -1], [1131.01, 1643, 1], [1643.01, 1656, -1], [1656.01, 1661, 1], [1661.01, 1799, -1], [1799.01, 2900, 1]],
  fete: FETE, plante: PLANTE, fiare: [], scari: [], busteni: BUSTENI, cioturi: CIOTURI, radacini: RADACINI, jaloane: JALOANE,
  peste: [[1803, 62, 2.0, 11, 0.15, 1.4, "bustean"]],
  iarba: [[-24, 40, 0.6, 0, 0], [40, 235, 0.7, 0, 0], [235, 388, 0.4, 0, 0], [388, 1640, 0.8, 0, 0], [1640, 1796, 0.35, 0, 0], [1796, 1886, 0.6, 0, 0], [1886, 2095, 0.42, 0, 0], [2095, 2250, 0.55, 0, 0], [2250, 2328, 0.4, 0, 0], [2328, 2360, 0.5, 0, 0], [2360, 2486, 0.45, 0, 0], [2486, 2575, 0.6, 0, 0], [2575, 2665, 0.42, 0, 0], [2665, 2900, 0.7, 0, 0]],
};
export default funduriPoiana;
