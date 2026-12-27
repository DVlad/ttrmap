// UTMB, secțiunea 26: La Giète – Trient. Metrii sunt de la La Giète (s = 0). Secunda din film ↔ metrul: din altitudinea scrisă pe imagine (din 12 în 12 s), prinsă de reperele de pe drum (grajdul și prăvălia din șa, pasarela, podul, tunelul).
// Aici laterala se scrie după mers: + la dreapta, − la stânga; `pe` o întoarce cum o cere motorul. Muntele e la stânga până la pasarela de după șa; la coborârea spre Trient e la dreapta.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[5580, -40], [5592, -34], [5604, -16], [5616, 0], [5628, 22], [5640, 50], [5652, 86], [5664, 134], [5676, 176], [5688, 216], [5700, 248], [5712, 280], [5724, 316], [5736, 352], [5748, 386], [5760, 418], [5772, 448], [5784, 484], [5796, 516], [5808, 544], [5820, 570], [5832, 600], [5844, 628], [5856, 660], [5868, 682], [5880, 710], [5892, 732], [5904, 768], [5916, 816], [5928, 858], [5940, 900], [5952, 942], [5964, 984], [5976, 1022], [5988, 1062], [6000, 1102], [6012, 1140], [6024, 1182], [6036, 1220], [6048, 1248], [6060, 1284], [6072, 1322], [6084, 1362], [6096, 1396], [6108, 1426], [6120, 1468], [6132, 1506], [6144, 1534], [6156, 1568], [6168, 1608], [6180, 1634], [6192, 1662], [6204, 1698], [6216, 1736], [6228, 1776], [6240, 1784], [6252, 1804], [6264, 1834], [6276, 1880], [6288, 1922], [6300, 1948], [6312, 1978], [6324, 1992], [6336, 2008], [6348, 2040], [6360, 2074], [6372, 2118], [6384, 2160], [6396, 2200], [6408, 2230], [6420, 2252], [6432, 2288], [6444, 2308], [6456, 2328], [6468, 2358], [6480, 2394], [6492, 2436], [6504, 2468], [6516, 2488], [6528, 2530], [6540, 2566], [6552, 2602], [6564, 2634], [6576, 2660], [6588, 2694], [6600, 2718], [6612, 2754], [6624, 2756], [6636, 2782], [6648, 2818], [6660, 2846], [6672, 2892], [6684, 2928], [6696, 2964], [6708, 3004], [6720, 3046], [6732, 3088], [6744, 3128], [6756, 3176], [6768, 3212], [6780, 3246], [6792, 3294], [6804, 3326], [6816, 3358], [6828, 3388], [6840, 3420], [6852, 3448], [6864, 3470], [6876, 3484], [6888, 3494], [6900, 3526], [6912, 3548], [6924, 3570], [6936, 3600], [6948, 3632], [6960, 3660], [6972, 3698], [6984, 3722], [6996, 3738], [7008, 3764], [7020, 3782], [7032, 3794], [7044, 3804], [7056, 3818], [7068, 3830], [7080, 3844], [7092, 3860], [7104, 3890], [7116, 3908], [7128, 3936], [7140, 3952], [7152, 3974], [7164, 4010], [7176, 4040], [7188, 4082], [7200, 4126], [7212, 4168], [7224, 4204], [7236, 4238], [7248, 4282], [7260, 4316], [7272, 4346], [7284, 4378], [7296, 4406], [7308, 4440], [7320, 4474], [7332, 4506], [7344, 4522], [7356, 4538], [7368, 4552], [7380, 4574], [7392, 4612], [7398, 4648], [7408, 4675], [7424, 4712]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-60, 3450, 1], [3450, 3703, -1], [3703, 3727, 1], [3727, 3748, -1], [3748, 3768, 1], [3768, 4490, -1], [4490, 4596, 1], [4596, 4648, -1], [4648, 4780, 1]];
const pe = (s: number, d: number) => +(SUS.some(([a, b, e]) => e > 0 && s >= a && s < b) ? -d : d).toFixed(2);
/** sorți care ies mereu la fel */
let samanta = 26; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** ce crește pe marginea unui braț al potecii nu are voie peste celălalt: serpentinele de sub canal, scara podului, cotitura dintre drumuri, strada care se întoarce prin Trient */
const STRANS: [number, number, number][] = [[3428, 3590, 2.2], [3590, 3650, 0], [3690, 3775, 2.2], [3775, 3950, 3], [4596, 4740, 0]];
const liber = (s: number, d: number, r: number) => STRANS.every(([a, b, m]) => s < a || s > b || (m > 0 && Math.abs(d) < m + r));
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.5]) => Array.from({ length: n }, (_, i): Stanca | null => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, q = intre(d0, d1), d = Math.sign(q) * Math.max(Math.abs(q), 1.1 + w * 0.65), sir = [+(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.8)).toFixed(2)] as const; return liber(s, d, 1) ? [+s.toFixed(1), pe(s, d), +w.toFixed(2), sir[0], sir[1], 0.42] : null; })).filter((q) => q !== null);

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 1.1, pietris: 0.45, bolovani: 0.5, stanca: 0, mal: 0.08 }, // muchia morenei
  { de: 14, lat: 1.5, pietris: 0.7, bolovani: 0.9, stanca: 0, mal: 0.08 }, // pragul de pietre
  { de: 36, lat: 1.3, pietris: 0.5, bolovani: 0.35, stanca: 0, mal: 0.08 },
  { de: 76, lat: 0.9, pietris: 0.35, bolovani: 0.25, stanca: 0, mal: 0.12 }, // poiana, făgașe în turbă
  { de: 205, lat: 1.6, pietris: 0.45, bolovani: 0.6, stanca: 0, mal: 0.12 },
  { de: 244, lat: 2, pietris: 0.7, bolovani: 1, stanca: 0, mal: 0.04 }, // lespezile de la intrarea în pădure
  { de: 298, lat: 1.2, pietris: 0.55, bolovani: 0.45, stanca: 0, mal: 0.16 },
  { de: 440, lat: 1.5, pietris: 0.6, bolovani: 0.75, stanca: 0, mal: 0.2 },
  { de: 520, lat: 1.1, pietris: 0.45, bolovani: 0.35, stanca: 0, mal: 0.2 }, // coborârea prin zade
  { de: 556, lat: 1.2, pietris: 0.5, bolovani: 0.6, stanca: 0, mal: 0.16 },
  { de: 740, lat: 1.1, pietris: 0.4, bolovani: 0.25, stanca: 0, mal: 0.16 },
  { de: 800, lat: 1.5, pietris: 0.75, bolovani: 0.9, stanca: 0, mal: 0.08 }, // printre arini, pe lespezi
  { de: 878, lat: 1.7, pietris: 0.6, bolovani: 0.35, stanca: 0, mal: 0.24 },
  { de: 966, lat: 1.2, pietris: 0.7, bolovani: 0.6, stanca: 0, mal: 0.08 }, // culoarul cu flori
  { de: 1050, lat: 1.4, pietris: 0.6, bolovani: 0.5, stanca: 0, mal: 0.12 },
  { de: 1130, lat: 1.3, pietris: 0.45, bolovani: 0.2, stanca: 0, mal: 0.16 },
  { de: 1240, lat: 1.2, pietris: 0.6, bolovani: 0.35, stanca: 0, mal: 0.16 },
  { de: 1330, lat: 1.2, pietris: 0.35, bolovani: 0.15, stanca: 0, mal: 0.2 },
  { de: 1400, lat: 1.6, pietris: 0.45, bolovani: 0.35, stanca: 0, mal: 0.2 }, // prin molizi
  { de: 1650, lat: 1.2, pietris: 0.5, bolovani: 0.2, stanca: 0, mal: 0.16 },
  { de: 1780, lat: 1.2, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0.16 },
  { de: 1870, lat: 1.5, pietris: 0.55, bolovani: 0.6, stanca: 0, mal: 0.12 },
  { de: 2010, lat: 1.2, pietris: 0.55, bolovani: 0.3, stanca: 0, mal: 0.12 },
  { de: 2058, lat: 1.8, pietris: 0.7, bolovani: 0.9, stanca: 0, mal: 0.12 },
  { de: 2130, lat: 1.7, pietris: 0.65, bolovani: 0.4, stanca: 0, mal: 0.12 },
  { de: 2222, lat: 2, pietris: 0.7, bolovani: 0.9, stanca: 0, mal: 0.16 }, // molizii deși, pe piatră spartă
  { de: 2300, lat: 1.2, pietris: 0.6, bolovani: 0.45, stanca: 0, mal: 0.12 },
  { de: 2480, lat: 0.9, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.12 }, // cărarea pe coastă
  { de: 2650, lat: 1, pietris: 0.35, bolovani: 0.45, stanca: 0, mal: 0.12 },
  { de: 2744, lat: 2.4, pietris: 0.5, bolovani: 0.1, stanca: 0, mal: 0.04 }, // curtea grajdului
  { de: 2764, lat: 1.1, pietris: 0.45, bolovani: 0.1, stanca: 0, mal: 0.08 },
  { de: 2824, lat: 1.6, pietris: 0.5, bolovani: 0.2, stanca: 0, mal: 0.0 },
  { de: 2838, lat: 3.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.0 }, // trotuarul prăvăliei
  { de: 2886, lat: 2.6, pietris: 0.8, bolovani: 0.12, stanca: 0, mal: 0.04 }, // drumul canalului
  { de: 2975, lat: 1.8, pietris: 0.65, bolovani: 0.08, stanca: 0, mal: 0.04 },
  { de: 3186, lat: 1.8, pietris: 0.75, bolovani: 0.08, stanca: 0, mal: 0.04 },
  { de: 3448, lat: 1, pietris: 0.35, bolovani: 0.5, stanca: 0, mal: 0.5 }, // coborârea repede, cu trepte
  { de: 3576, lat: 1.3, pietris: 0.45, bolovani: 0.15, stanca: 0, mal: 0.2 },
  { de: 3592, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // podul
  { de: 3626, lat: 2.6, pietris: 0.7, bolovani: 0.12, stanca: 0, mal: 0 },
  { de: 3700, lat: 1, pietris: 0.3, bolovani: 0.35, stanca: 0, mal: 0.4 },
  { de: 3746, lat: 2.8, pietris: 0.8, bolovani: 0.2, stanca: 0, mal: 0.2 }, // drumul de pădure
  { de: 3769, lat: 1.1, pietris: 0.25, bolovani: 0.3, stanca: 0, mal: 0.4 }, // scurtătura abruptă, pe rădăcini
  { de: 3940, lat: 2.8, pietris: 0.75, bolovani: 0.12, stanca: 0, mal: 0.2 }, // drumul cu ziduri
  { de: 4246, lat: 2.4, pietris: 0.45, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.55 }, // drumul înierbat
  { de: 4376, lat: 1.8, pietris: 0.1, bolovani: 0, stanca: 0, mal: 0, verde: 0.95 }, // pajiștea
  { de: 4494, lat: 2, pietris: 0.45, bolovani: 0.1, stanca: 0, mal: 0 }, // tunelul
  { de: 4514, lat: 0.9, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.7 },
  { de: 4594, lat: 4.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // strada
  { de: 4652, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "La Giète" }, { s: 90, nume: "Poiana cu făgașe" }, { s: 262, nume: "Lespezile de la marginea pădurii" }, { s: 520, nume: "Coborârea prin zade" }, { s: 816, nume: "Printre arini" }, { s: 984, nume: "Culoarul cu flori" }, { s: 1140, nume: "Prin ferigi" }, { s: 1220, nume: "Trunchiurile tăiate" }, { s: 1410, nume: "Molizii înalți" }, { s: 1706, nume: "Râpa cu bordură de lemn" },
  { s: 1985, nume: "Pârâiașul din râpă" }, { s: 2240, nume: "Pădurea deasă" }, { s: 2360, nume: "Se vede șoseaua" }, { s: 2660, nume: "Pășunea de sub șa" }, { s: 2756, nume: "Grajdul" }, { s: 2860, nume: "Col de la Forclaz" }, { s: 2960, nume: "Canalul Trient" }, { s: 3126, nume: "Pasarela de pe stâncă" }, { s: 3300, nume: "De-a lungul canalului" }, { s: 3450, nume: "Coborârea prin pădure" },
  { s: 3590, nume: "Podul de peste șosea" }, { s: 3640, nume: "Drumul de pietriș" }, { s: 3770, nume: "Scurtătura pe rădăcini" }, { s: 3950, nume: "Drumul cu ziduri de piatră" }, { s: 4380, nume: "Pajiștea de sub pădure" }, { s: 4500, nume: "Tunelul de sub șosea" }, { s: 4560, nume: "Marginea livezii" }, { s: 4655, nume: "Trient" },
];

/** Stânca la zi: [metrul, la dreapta (+) sau la stânga (−) mersului, lungime, lățime, cât iese, felul, cât de deschisă e] */
const AFLORIMENTE: Reteta["aflorimente"] = ([
  [22, 1.7, 2.2, 1.4, 0.7, "bloc"], [26, -1.6, 1.6, 1.1, 0.5, "bloc"], [172, -7, 3, 1.8, 0.7, "bloc"], [252, -3.4, 2.4, 1.6, 0.7, "bloc"], [262, 2, 2.6, 1.4, 0.5, "bloc"], [268, -2.4, 2.2, 1.5, 0.5, "bloc"], [272, 2.6, 1.8, 1.2, 0.6, "bloc"], [482, 1.9, 1.8, 1.2, 0.7, "bloc"], [488, 2.2, 1.5, 1.1, 0.6, "bloc"],
  [824, 1.8, 1.6, 1.1, 0.5, "bloc"], [900, -2.4, 4, 1.6, 0.9], [2066, 2, 1.8, 1.2, 0.6, "bloc"], [1984, 1.8, 1.7, 1, 0.6, "bloc"], [2690, -7, 3, 2, 1.2, "bloc"], [2804, -7, 1.9, 1.6, 1.7, "bloc"],
  // peretele pe lângă care trece pasarela, apoi stâncile de lângă canal
  [3300, -3.4, 7, 2.6, 2.2, "strate"], [3352, -3.4, 13, 5, 4.6, "plan", 0.95], [3362, -3.8, 7, 3, 3, "strate"],
  // blocurile de pe marginea drumului cu ziduri
  [4236, -3.6, 3.4, 2.2, 1.7, "bloc"], [4240, -5, 2.4, 1.8, 1.2, "bloc"],
] as [number, number, number, number, number, ("strate" | "bloc" | "plan")?, number?][]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [10, 40, -3, 3, 50, 0.2, 0.7], [40, 90, -2, 2, 24, 0.15, 0.4], [205, 296, -5, 5, 130, 0.2, 0.85], [296, 520, -2, 2.6, 60, 0.15, 0.55], [440, 500, -1, 2.6, 40, 0.2, 0.7], [556, 740, -1.6, 2.6, 60, 0.15, 0.6], [800, 880, -2, 3, 80, 0.2, 0.7], [966, 1100, -1.6, 2, 50, 0.15, 0.5], [1400, 1660, -1.6, 2, 50, 0.12, 0.4], [1870, 2010, -2, 2.4, 60, 0.15, 0.6], [2050, 2110, -2.4, 3, 60, 0.2, 0.8],
  [2222, 2300, -2, 2.4, 90, 0.15, 0.6], [2300, 2480, -1.6, 2, 40, 0.12, 0.45], [2650, 2740, -2, 2, 30, 0.12, 0.4], [3450, 3580, -1.6, 1.8, 60, 0.15, 0.5], [3770, 3930, -1.8, 1.8, 40, 0.12, 0.4],
]);

/** Tufe: arini, scoruși, smirdar, afin: [de la, până la, laterala de la, până la, câte, raza de la, până la, înălțimea față de rază] */
const TUFE: Reteta["tufe"] = ([
  [-30, 60, 2, 9, 40, 0.3, 0.7, 0.5], [76, 230, 1.6, 12, 170, 0.35, 0.75, 0.4], [76, 230, -9, -3, 40, 0.3, 0.6, 0.4], [230, 300, 2.6, 9, 50, 0.4, 0.8, 0.5], [500, 800, -9, -2.6, 110, 0.9, 1.9, 1.3], [560, 800, 3, 9, 50, 0.6, 1.3, 0.9],
  [796, 850, 2, 9, 60, 0.9, 1.7, 1.2], [796, 850, -8, -2, 40, 0.8, 1.6, 1.1], [850, 940, -8, -2.2, 60, 0.5, 1, 0.8], [966, 1040, -14, -3, 40, 0.5, 1.1, 0.7], [1010, 1070, 1.9, 8, 44, 0.8, 1.7, 1.2], [1010, 1080, -8, -2.4, 30, 0.8, 1.6, 1.1],
  [1236, 1330, -9, -2.4, 90, 0.9, 1.9, 1.35], [1236, 1330, 2.2, 9, 80, 0.8, 1.8, 1.2], [1460, 1520, 2.6, 9, 40, 0.8, 1.7, 1.2], [1650, 1860, -9, -2.6, 170, 0.9, 2, 1.4], [1650, 1880, 2.6, 10, 170, 0.9, 1.9, 1.3], [1920, 1990, -8, -2.6, 40, 0.9, 1.9, 1.3], [1990, 2060, 2.4, 9, 60, 0.9, 1.9, 1.3], [1990, 2130, -8, -2.6, 70, 0.8, 1.8, 1.2], [2160, 2220, 2.8, 8, 40, 0.8, 1.7, 1.2], [2270, 2330, -8, -2.4, 40, 0.8, 1.7, 1.1],
  [2944, 3110, 2.6, 8, 46, 0.5, 1.2, 0.8], [3060, 3112, 3, 9, 34, 0.9, 1.8, 1.2], [3190, 3446, 2.4, 9, 170, 0.8, 1.8, 1.3], [3190, 3446, -8, -3.2, 110, 0.8, 1.7, 1.2], [3452, 3580, -4, 4, 60, 0.7, 1.3, 1], [3650, 3700, 2.4, 7, 30, 0.7, 1.5, 1], [3646, 3700, -8, -2.4, 40, 0.8, 1.6, 1.2],
  [3950, 4240, 4, 10, 130, 0.6, 1.4, 0.9], [3960, 4000, -8, -2.4, 24, 0.8, 1.6, 1.2], [4246, 4370, 2.6, 10, 100, 0.6, 1.5, 1.2], [4256, 4340, -9, -4, 24, 0.5, 1.1, 0.8], [4516, 4552, -7, -1.8, 30, 0.7, 1.5, 1.1],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, () => { const s = Math.round(intre(a, b)), r = intre(r0, r1), q = intre(d0, d1), d = Math.sign(q) * Math.max(Math.abs(q), r + 1.2), k = r * h * intre(0.8, 1.2); return liber(s, d, r) ? ([s, pe(s, d), +r.toFixed(2), +k.toFixed(2)] as [number, number, number, number]) : null; })).filter((q) => q !== null);

/** iarbă sub copaci, peste tot unde în film e verde; pădurile dese de molid (2222–2290, 3770–3936) rămân cu ace pe jos */
const FETE: Reteta["fete"] = ([
  ...([[250, 1150], [1240, 1400], [1440, 1540], [1610, 2215], [2295, 2650], [2880, 3440], [3950, 4500]] as const).flatMap(([a, b]) => [[a, b, -34, -0.6, "iarba", 1], [a, b, 0.6, 30, "iarba", 1]] as const),
  [1150, 1240, -8, -0.6, "iarba", 1], [1540, 1610, -5, -0.6, "iarba", 0.6],
  [84, 92, -2, 2, "pamant", 0.7], [120, 240, 0.4, 2.2, "pamant", 0.55], [130, 230, -2, -0.4, "pamant", 0.45], [240, 284, -2, 3, "grohotis", 0.5], [334, 360, -2, -0.6, "pamant", 0.4], [500, 516, -3, -0.6, "pamant", 0.7], [896, 912, -1.8, -0.7, "pamant", 0.4], [934, 962, -2, -0.7, "pamant", 0.4], [1216, 1228, -1.8, 2.4, "pamant", 0.4], [1500, 1512, -2.6, -0.7, "pamant", 0.6], [1590, 1640, -3, -0.7, "pamant", 0.5],
  [2222, 2290, -12, 12, "pamant", 0.35], [2640, 2664, -8, -1, "pamant", 0.35], [2664, 2690, -3, 2, "pamant", 0.5], [2744, 2766, -9, 2.6, "pamant", 0.9], [2820, 2840, -4, 3, "pamant", 0.6], [3500, 3580, -3, 3, "pamant", 0.4], [3704, 3746, -4, 3, "pamant", 0.5], [3770, 3936, -3, 3, "pamant", 0.6], [3936, 3954, -4, 5, "pamant", 0.5],
] as const).map(([a, b, d0, d1, fel, tare]) => { const m = (a + b) / 2, u = pe(m, d0), v = pe(m, d1); return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

const PERICULOASE: Reteta["periculoase"] = [
  // pasarela de fier, prinsă de stâncă: la dreapta cad vreo 35 m până la șosea. Are balustradă pe ambele părți
  [3122, 3186],
];

/** Șoseaua, cu lățimea ei, și cercuri din 4 în 4 m de-a lungul ei, unde nu stau arbori. */
const SOSELE: NonNullable<Reteta["sosele"]> = [[7.5, [-852, -400], [-875, -380], [-909, -343], [-927, -314], [-941, -284], [-952, -264], [-968, -254], [-986, -250], [-1005, -257], [-1023, -267], [-1050, -283], [-1077, -298], [-1102, -310], [-1118, -309], [-1124, -298], [-1116, -284], [-1102, -268], [-1096, -245], [-1096, -180], [-1093, -80], [-1093, 18], [-1083, 91], [-1091, 175], [-1105, 247], [-1106, 286], [-1104.5, 341], [-1117, 407]], [7.5, [-1533, -340], [-1490, -278], [-1446, -216], [-1413, -177], [-1405, -160], [-1395, -144], [-1388, -131], [-1385, -115], [-1385, -93], [-1387, -62], [-1387, -41], [-1381, -18], [-1371, 31], [-1366, 74], [-1371, 136], [-1380, 198], [-1386, 260]]];
const PE_SOSEA = SOSELE.flatMap(([, ...p]) => (p as [number, number][]).slice(1).flatMap(([x, z], i) => { const [a, b] = p[i] as [number, number], n = Math.ceil(Math.hypot(x - a, z - b) / 4); return Array.from({ length: n }, (_, k): [number, number, number] => [+(a + ((x - a) * k) / n).toFixed(1), +(b + ((z - b) * k) / n).toFixed(1), 5]); }));

/** tufe care ar cădea pe celălalt braț al potecii, la cotituri: [metrul, laterala], scoase */
const PE_POTECA: [number, number][] = [[3453, 2.38], [3547, 2.98], [3552, 2.99], [3551, 2.89]];

/** arbori scoși: crengile lor atârnau drept în ochi pe potecă: [x, z, raza], în metrii scenei */
const GOALE: [number, number, number][] = [[723.7, -34.5, 0.6], [530.7, -97.2, 0.6], [513.7, -112.9, 0.6], [397.8, -155.8, 0.6], [361.9, -194.5, 0.6], [320, -205.4, 0.6], [316.4, -205.7, 0.6], [163.3, -207.2, 0.6], [25.9, -159.5, 0.6], [-404.5, -259.1, 0.6], [-1038.3, 290.8, 0.6], [-1142.7, 261.5, 0.6], [-1171, 277.8, 0.6], [-1181.3, 294.6, 0.6], [-1218.6, 310.3, 0.6], [-1265.5, 313.8, 0.6]];

const sectiunea: Reteta = {
  id: "utmb-26", nume: "UTMB 26: La Giète – Trient", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 26",
  sensuri: [
    { nume: "Spre Trient", verb: "Spre Trient", bucata: "De la La Giète la Trient", capat: "Ai ajuns la Trient", rest: "Aici se termină secțiunea 26." },
    { nume: "Spre La Giète", verb: "Spre La Giète", bucata: "De la Trient la La Giète", capat: "Ai ajuns la La Giète", rest: "Aici începe secțiunea 26." },
  ],
  video: "https://youtu.be/9klxOKLcuQw", autor: "Trail With Ben", lungime: 4674, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, jnepeni: 300, foioase: -90, larice: 0.45, jnepenis: { inalt: 1, liber: 1.2 }, inierbat: 0.6, tufeVerzi: true, ziduriInLung: true, vreme: { toamna: 0, nori: 0, senin: 1 },
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 0.8, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, pamantNegru: [-40, -640], pamantTon: [0.84, 0.91, 0.95],
  ancore: ANCORE, bucati: BUCATI, locuri: LOCURI, sus: SUS,
  drumuri: [[2838, 2886, 3.4, "asfalt"], [4594, 4654, 4.4, "asfalt"], [4652, 4740, 6, "asfalt"]],
  // șoseaua Martigny – Vallorcine: peste șa, pe sub pod și pe deasupra tunelului de la Trient
  sosele: SOSELE,
  faraArbori: [...PE_SOSEA, ...GOALE],
  punti: [[3133, 3177.5, 1.5, 0, "metal"], [3176.5, 3186, 1.5, 0, "lemn"], [3590, 3612.5, 1.9, -0.7, "metal"], [3611.5, 3624, 1.7, 0, "lemn"]],
  pasaje: [[4500, 4511, 2.8, 2.7]],
  // parcările din șa și de sub casa mare, curtea dintre ele și stradă
  curti: ([[2838, 2884, 1.7, 5, "asfalt"], [4558, 4594, -9, -1.8, "asfalt"], [4676, 4716, -8, -3, "asfalt"]] as const).map(([a, b, d0, d1, f]) => { const u = pe((a + b) / 2, d0), v = pe((a + b) / 2, d1); return [a, b, Math.min(u, v), Math.max(u, v), f]; }),
  linii: [[4656, 4716, pe(4660, 0.3), true], [4656, 4716, pe(4660, 2.7), false]],
  // canalul, pe lângă drum: șanț înierbat până la pasarelă
  santuri: [[2936, 3104, 2.3, 1.1, 0.55], [3240, 3440, 2.1, 0.8, 0.35]],
  imprejmuiri: ([[2560, 2690, 3.4, 0.9, "sarma"], [2722, 2745, 3, 1.1, "lemn"], [2792, 2806, 3.2, 1.2, "sarma"], [3096, 3132, 1.5, 1.1, "lemn"], [3188, 3236, -1.5, 0.35, "lemn"], [1698, 1726, 1, 0.22, "lemn"], [3572, 3588, 1.2, 1.1, "lemn"], [3634, 3654, 1.8, 0.8, "glisiera"], [3986, 4120, 2.4, 0.8, "zid"], [4120, 4242, 2.4, 1.1, "zid"], [4218, 4240, -2.6, 1, "zid"], [4536, 4558, 1.6, 0.5, "zid"], [4560, 4592, 1.5, 0.9, "lemn"],
    [4600, 4620, 2.8, 2.2, "zid"], [4620, 4629, 2.7, 0.9, "zid"], [4606, 4640, -2.8, 0.9, "zid"], [4670, 4690, 3.3, 0.8, "glisiera"], [4690, 4716, 3.3, 1.1, "metal"]] as const).map(([a, b, d, h, f]) => [a, b, pe((a + b) / 2, d), h, f]),
  caseAltfel: [[2, { etaje: 1, pereti: "lemn", acoperis: "tabla" }], [6, { etaje: 1, pereti: "gri", acoperis: "tabla" }], [8, { etaje: 1, pereti: "alb", acoperis: "maro" }], [7, { etaje: 1, pereti: "crem", acoperis: "ardezie" }], [9, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [53, { pereti: "piatra", acoperis: "rosu" }], [54, { pereti: "piatra", acoperis: "maro" }], [55, { pereti: "gri", acoperis: "tabla" }], [4, { etaje: 1, pereti: "gri" }], [5, { etaje: 1, pereti: "alb" }], [12, { etaje: 1, pereti: "alb" }],
    // Trient: șirul de pe strada mare, casa mare cu obloane roșii, casa albă, casa de piatră și biserica
    [34, { etaje: 3, pereti: "alb", acoperis: "maro" }], [37, { etaje: 3, pereti: "crem", acoperis: "maro" }], [57, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [56, { etaje: 4, pereti: "piatra", acoperis: "ardezie" }], [49, { etaje: 2, pereti: "piatra", acoperis: "ardezie" }], [20, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [41, { pereti: "bisericaRoz", acoperis: "ardezie" }], [51, { pereti: "crem", acoperis: "maro" }], [52, { pereti: "crem", acoperis: "maro" }], [19, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [47, { etaje: 2, pereti: "gri", acoperis: "ardezie" }]],
  // umbrarul de scânduri de lângă grajd, șopronul de pe livadă; apoi adăpostul mic de piatră din capătul scurtăturii
  casePuse: [[2757, pe(2757, 4.6), 6, 4, 1, "lemn"], [4557, pe(4557, 5.5), 5, 4.4, 1, "lemn"]],
  colibe: [[3957, pe(3957, -5), 3.6, 2.8, 1.5, 0]],
  stalpi: [[2836, pe(2836, -2.2), [["Trient", "", 0], ["La Giète", "", 3.14]]], [2912, pe(2912, 2.6), [["Trient", "", 0]]], [4640, pe(4640, -3.6), [["Trient", "1300 m", 0], ["Col de la Forclaz", "", 3.14]]]],
  harti: [[2896, pe(2896, -2.6), 2880]],
  felinare: [[4672, 4712, 40, pe(4660, 4)]],
  lanturi: [], periculoase: PERICULOASE, hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE.filter(([s, l]) => !PE_POTECA.some(([a, b]) => a === s && b === l)), marcaje: [], pereti: [[3126, 3180, 2.2, 5]],
  arbori: ([[-22, 9, 10], [-14, 12, 12], [190, -6, 8], [214, -9, 14], [226, -11, 13], [236, 9, 14], [244, 11, 16], [262, 2.6, 11], [276, -4, 12], [610, 1.9, 17], [660, 2.4, 15], [700, 3, 14], [1186, 2.2, 20], [1470, 2, 17], [1482, 2.2, 13], [2240, 1.9, 20], [2320, 1.8, 17], [2330, 2.6, 16], [2350, -3, 18], [2380, -3.4, 15], [2532, 1.7, 21], [2612, 3, 15], [2668, 3.2, 14], [2680, -7, 11], [2718, -6, 14], [2724, 3.4, 10], [2900, -4, 12], [2908, 4, 14], [3052, 4, 13], [3060, 5, 16], [3078, 2.8, 15], [3088, -3.4, 14], [3096, 3.4, 16], [3182, 2.6, 15], [3216, 2.4, 19], [3246, 2.6, 18], [3694, 3, 16], [4000, -3, 17], [4156, -7, 15], [4206, -5, 14], [4270, -6, 9], [4420, 5, 13], [4426, 4, 15], [4438, 7, 13], [4522, -2.8, 9], [4530, -2.4, 12], [4540, -2.6, 9], [4624, -5, 8]] as const).map(([s, d, h]) => [s, pe(s, d), h]),
  codru: [[270, 520, 6], [520, 790, 4], [860, 960, 4], [1040, 1130, 3], [1130, 1230, 7], [1380, 1470, 8], [1500, 1650, 9], [1890, 1990, 5], [2080, 2160, 4], [2160, 2220, 6], [2220, 2296, 11], [2330, 2560, 3], [3190, 3300, 5], [3300, 3446, 3], [3456, 3586, 7], [3704, 3742, 6], [3772, 3936, 10], [3990, 4110, 4]],
  plante: ([[300, 560, "brusture", 4, -8, -1.1], [300, 560, "brusture", 1, 1, 6], [560, 960, "brusture", 4, -8, -1.1], [560, 960, "brusture", 1.4, 1, 7], [640, 760, "feriga", 1, -7, 7], [966, 1040, "zburatoare", 3, -12, -1.4], [966, 1040, "brusture", 4, -9, -1], [966, 1040, "brusture", 2, 1, 7], [1040, 1190, "feriga", 4, -8, -1.1], [1040, 1190, "brusture", 3, -7, -1], [1040, 1190, "feriga", 1.6, 1.1, 6], [1236, 1400, "feriga", 3.4, -8, -1.1], [1236, 1400, "brusture", 3, -7, -1], [1400, 1520, "feriga", 1.6, -7, -1.1], [1430, 1520, "brusture", 4, -7, -1], [1430, 1520, "brusture", 1.6, 1, 6], [1520, 1660, "brusture", 2.4, -7, -1.2], [1590, 1660, "feriga", 3, -8, -1.1],
    [1660, 1900, "brusture", 3, -7, -1], [1660, 1900, "feriga", 1.6, -8, 7], [1700, 1760, "zburatoare", 1.6, -9, -2], [1900, 2060, "feriga", 3.4, -8, -1.1], [1900, 2060, "brusture", 2, -7, 6], [2060, 2220, "brusture", 2, -8, -1.2], [2270, 2330, "brusture", 4, -8, -1.2], [2270, 2300, "feriga", 2.6, -8, -1.3], [2330, 2640, "brusture", 4, -8, -1], [2330, 2640, "brusture", 1.8, 1, 6], [2540, 2640, "zburatoare", 1.4, -9, -1.4], [2766, 2790, "brusture", 4, -6, 5], [2940, 3100, "brusture", 1.6, 1.4, 5], [3190, 3446, "brusture", 2, -7, -2.6], [3190, 3446, "feriga", 0.8, -7, 6],
    [3452, 3580, "brusture", 1.4, -2.6, 2.6], [3650, 3700, "brusture", 1.4, 1.8, 6], [3748, 3768, "brusture", 4, -6, -2], [3950, 4240, "brusture", 3, 3, 9], [3950, 4240, "feriga", 1, 3, 9], [4246, 4380, "stevie", 1.4, 2, 9], [4370, 4400, "brusture", 4, 1.6, 7], [4516, 4550, "brusture", 1.6, -5, -1]] as const).map(([a, b, f, n, d0, d1]) => { const m = (a + b) / 2, u = pe(m, d0), v = pe(m, d1); return [a, b, f, n, Math.min(u, v), Math.max(u, v)]; }),
  fiare: [], scari: [[3500, 3520], [3544, 3560]], radacini: [[330, 350, 4], [596, 606, 4], [700, 712, 5], [1400, 1420, 6], [1600, 1612, 5], [1640, 1654, 5], [2316, 2324, 3], [3470, 3500, 6], [3560, 3578, 4], [3712, 3730, 4], [3776, 3830, 16], [3840, 3930, 22]],
  busteni: ([[1222, 3, 8, 2.4, 0.3], [1226, 3.6, 60, 1.6, 0.28], [1900, -3, 40, 4, 0.1], [2236, -4, 30, 6, 0.1], [2246, -5, 60, 5, 0.09], [2262, 3.4, 20, 5, 0.12], [3202, -3, 6, 7, 0.13], [3204, -3.4, 4, 7, 0.13], [3716, 3, 50, 4, 0.1], [3752, 3.4, 20, 4, 0.1], [3800, -3.6, 40, 5, 0.1], [3836, 4, 70, 5, 0.1], [3880, -4, 30, 6, 0.12], [4040, -4, 14, 7, 0.1], [4046, -5, 30, 6, 0.09], [4076, -4.4, 6, 7, 0.1],
    // stivele de lemne de lângă pajiște
    [4346, -16, 80, 6, 0.24], [4348, -16.2, 82, 6, 0.24], [4350, -16, 78, 6, 0.26], [4352, -16.2, 80, 6, 0.22], [4354, -16, 82, 6, 0.24], [4362, -14, 80, 5, 0.22], [4364, -14.2, 78, 5, 0.24], [4366, -14, 82, 5, 0.22]] as const).map(([s, d, u, l, r]) => [s, pe(s, d), u, l, r]),
  cioturi: ([[1218, 2, 0.3, 0.8], [1231, 2.6, 0.32, 0.7], [1541, -3, 0.34, 1.3], [1640, 1.7, 0.3, 0.6], [1696, -3.4, 0.24, 1.6], [2250, 3, 0.24, 0.6], [3566, 1.6, 0.16, 1], [3742, 2, 0.26, 0.8], [3758, 2.6, 0.34, 0.9], [3764, 3.6, 0.3, 0.7], [3939, -2.6, 0.26, 0.9], [3944, 3, 0.36, 0.7], [3966, 3, 0.26, 1], [4024, -2.6, 0.26, 0.9]] as const).map(([s, d, r, h]) => [s, pe(s, d), r, h]),
  fete: FETE,
  iarba: [[-40, 60, 0.4, 0.3, 0.05], [60, 250, 0.28, 0.2, 0.02], [250, 320, 0.45, 0.3, 0.1], [320, 960, 0.75, 0.5, 0.25], [960, 1050, 1.1, 1.6, 0.7], [1050, 1400, 0.85, 0.5, 0.3], [1400, 1650, 0.55, 0.2, 0.15], [1650, 2215, 0.95, 0.6, 0.35], [2215, 2295, 0.2, 0, 0], [2295, 2480, 0.7, 0.5, 0.2], [2480, 2650, 1, 0.8, 0.4], [2650, 2744, 0.45, 0.4, 0.1], [2744, 2766, 0.1, 0, 0], [2766, 2836, 0.8, 0.5, 0.3], [2836, 2890, 0.25, 0.1, 0], [2890, 3112, 0.75, 0.5, 0.3], [3112, 3186, 0.4, 0.1, 0], [3186, 3450, 0.7, 0.3, 0.2], [3450, 3590, 0.3, 0.1, 0.05], [3590, 3626, 0, 0, 0], [3626, 3700, 0.5, 0.2, 0.1], [3700, 3770, 0.35, 0.1, 0], [3770, 3936, 0.06, 0, 0], [3936, 4246, 0.6, 0.3, 0.2], [4246, 4376, 1.3, 0.9, 0.5], [4376, 4494, 0.4, 0.2, 0.05], [4494, 4514, 0, 0, 0], [4514, 4592, 0.6, 0.3, 0.1], [4592, 4780, 0.1, 0, 0]],
};
export default sectiunea;
