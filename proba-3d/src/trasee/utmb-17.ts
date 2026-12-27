// UTMB, secțiunea 17: Rifugio Bertone – Rifugio Bonatti. Metrii sunt de la Rifugio Bertone (s = 0). Secunda din film ↔ metrul: din altitudinea scrisă pe imagine, potrivită cu relieful din 20 în 20 de secunde.
// Aici laterala se scrie după mers: + la dreapta, − la stânga; `pe` o întoarce cum o cere motorul. Valea (Val Ferret) și masivul Mont Blanc sunt la stânga aproape tot drumul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă]; între 3890 și 3900 filmul e tăiat: lipsesc vreo 250 m */
const ANCORE: Reteta["ancore"] = [[3155, 0], [3180, 18], [3200, 32], [3220, 58], [3240, 78], [3260, 104], [3280, 132], [3300, 152], [3320, 172], [3340, 196], [3360, 220], [3380, 292], [3400, 344], [3420, 404], [3440, 476], [3460, 532], [3480, 584], [3500, 656], [3520, 700], [3540, 760], [3560, 828], [3580, 900], [3600, 976], [3620, 1040], [3640, 1108], [3660, 1180], [3680, 1228], [3700, 1300], [3720, 1372], [3740, 1444], [3760, 1520], [3780, 1596], [3800, 1672], [3820, 1748], [3840, 1824], [3860, 1848], [3880, 1872], [3900, 2140], [3920, 2156], [3940, 2188], [3960, 2204], [3980, 2244], [4000, 2316], [4020, 2372], [4040, 2448], [4060, 2508], [4080, 2584], [4100, 2616], [4120, 2644], [4140, 2704], [4160, 2732], [4180, 2756], [4200, 2792], [4220, 2828], [4240, 2856], [4260, 2884], [4280, 2940], [4300, 2976], [4320, 3052], [4340, 3128], [4360, 3180], [4380, 3228], [4400, 3280], [4420, 3344], [4440, 3384], [4460, 3460], [4480, 3504], [4500, 3556], [4520, 3632], [4540, 3676], [4560, 3732], [4580, 3808], [4600, 3828], [4620, 3900], [4640, 3940], [4660, 4008], [4680, 4040], [4700, 4064], [4720, 4080], [4740, 4104], [4760, 4120], [4780, 4196], [4800, 4232], [4820, 4300], [4840, 4372], [4860, 4392], [4880, 4412], [4900, 4455], [4910, 4478], [4920, 4544], [4940, 4608], [4960, 4624], [4980, 4688], [5000, 4720], [5020, 4796], [5040, 4820], [5060, 4840], [5080, 4904], [5100, 4924], [5120, 4996], [5140, 5032], [5160, 5108], [5180, 5144], [5200, 5164], [5220, 5236], [5240, 5262], [5260, 5298], [5280, 5320], [5296, 5340], [5300, 5352], [5320, 5398], [5340, 5440], [5360, 5470], [5380, 5500], [5400, 5520], [5420, 5548], [5440, 5624], [5460, 5680], [5480, 5744], [5500, 5796], [5520, 5844], [5540, 5916], [5560, 5964], [5580, 6036], [5600, 6116], [5620, 6172], [5640, 6244], [5660, 6316], [5680, 6364], [5700, 6428], [5720, 6464], [5740, 6528], [5760, 6548], [5780, 6576], [5800, 6648], [5820, 6668], [5840, 6716], [5860, 6732], [5880, 6804], [5900, 6832], [5920, 6904], [5940, 6948], [5960, 7000], [5980, 7020], [6000, 7060], [6020, 7116], [6040, 7140], [6060, 7160], [6080, 7180], [6100, 7200], [6120, 7216], [6140, 7232], [6160, 7248], [6180, 7268], [6200, 7288], [6220, 7304], [6240, 7324], [6260, 7348], [6280, 7380], [6300, 7388], [6320, 7414], [6328, 7428], [6350, 7460]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1): la stânga pe urcușul de la Bertone, pe treptele din cot și pe urcușul spre Bonatti */
const SUS: Reteta["sus"] = [[-60, 165, 1], [165, 4068, -1], [4068, 4100, 1], [4100, 7146, -1], [7146, 7345, 1], [7345, 7560, -1]];
const pe = (s: number, d: number) => +(SUS.some(([a, b, e]) => e > 0 && s >= a && s < b) ? -d : d).toFixed(2);
/** sorți care ies mereu la fel */
let samanta = 17; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.5]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 1.2 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.8)).toFixed(2), 0.42]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 1.8, pietris: 0.56, bolovani: 0.3, stanca: 0, mal: 0.4 }, // terasa de la Bertone
  { de: 20, lat: 1.7, pietris: 0.52, bolovani: 0.35, stanca: 0, mal: 0.6 }, // urcă prin iarba uscată
  { de: 145, lat: 1.8, pietris: 0.41, bolovani: 0.2, stanca: 0, mal: 0.3 }, // tăpșanul cu săgeți
  { de: 205, lat: 1.2, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.6 }, // de-a coasta, deasupra Courmayeurului
  { de: 425, lat: 1, pietris: 0.1, bolovani: 0.08, stanca: 0, mal: 0.4 }, // prin larice
  { de: 690, lat: 1.5, pietris: 0.34, bolovani: 0.2, stanca: 0, mal: 0.7 },
  { de: 735, lat: 1.1, pietris: 0.12, bolovani: 0.1, stanca: 0, mal: 0.4 },
  { de: 1075, lat: 1.2, pietris: 0.38, bolovani: 0.15, stanca: 0, mal: 0.3 }, // poieni
  { de: 1630, lat: 1.1, pietris: 0.14, bolovani: 0.12, stanca: 0, mal: 0.5 },
  { de: 2130, lat: 1.2, pietris: 0.34, bolovani: 0.12, stanca: 0, mal: 0.25 }, // pajiștea mare
  { de: 2560, lat: 1.7, pietris: 0.52, bolovani: 0.3, stanca: 0, mal: 0.7 }, // pământ ros de ape
  { de: 2650, lat: 1.3, pietris: 0.45, bolovani: 0.25, stanca: 0, mal: 0.4 },
  { de: 3130, lat: 1, pietris: 0.14, bolovani: 0.15, stanca: 0, mal: 0.4 }, // printre arini
  { de: 3362, lat: 1.5, pietris: 0.64, bolovani: 0.6, stanca: 0, mal: 0.3 }, // jgheab cu lespezi
  { de: 3390, lat: 1.2, pietris: 0.38, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 3470, lat: 1.5, pietris: 0.56, bolovani: 0.35, stanca: 0, mal: 0.5 },
  { de: 3530, lat: 1.1, pietris: 0.12, bolovani: 0.12, stanca: 0, mal: 0.5 },
  { de: 3664, lat: 1.7, pietris: 0.3, bolovani: 0.2, stanca: 0.6, mal: 0.6 }, // peste lespedea neagră
  { de: 3690, lat: 1.1, pietris: 0.12, bolovani: 0.12, stanca: 0, mal: 0.5 },
  { de: 3830, lat: 1, pietris: 0.14, bolovani: 0.12, stanca: 0, mal: 0.3 }, // pantă deschisă
  { de: 4064, lat: 1.6, pietris: 0.52, bolovani: 0.4, stanca: 0, mal: 0.6 }, // cotul cu trepte
  { de: 4112, lat: 1.1, pietris: 0.14, bolovani: 0.15, stanca: 0, mal: 0.4 },
  { de: 4440, lat: 1.8, pietris: 0.38, bolovani: 0.35, stanca: 0.8, mal: 0.6 }, // stânca udă și treptele
  { de: 4495, lat: 1, pietris: 0.08, bolovani: 0.08, stanca: 0, mal: 0.5 }, // prin larice
  { de: 4700, lat: 1.5, pietris: 0.14, bolovani: 0.15, stanca: 0.45, mal: 0.6 },
  { de: 4745, lat: 1.1, pietris: 0.08, bolovani: 0.1, stanca: 0, mal: 0.5 },
  { de: 4822, lat: 1.5, pietris: 0.1, bolovani: 0.12, stanca: 0.4, mal: 0.6 },
  { de: 4940, lat: 1.1, pietris: 0.08, bolovani: 0.1, stanca: 0, mal: 0.4 },
  { de: 5262, lat: 1.2, pietris: 0.49, bolovani: 0.3, stanca: 0, mal: 0.8 }, // pe sub malul gol, spre torent
  { de: 5347, lat: 1.5, pietris: 0.38, bolovani: 0.15, stanca: 0, mal: 0.5 },
  { de: 5425, lat: 1.2, pietris: 0.38, bolovani: 0.3, stanca: 0, mal: 0.5 }, // păşunea cu vaci
  { de: 5650, lat: 1.1, pietris: 0.3, bolovani: 0.15, stanca: 0, mal: 0.4 },
  { de: 5950, lat: 1.1, pietris: 0.3, bolovani: 0.3, stanca: 0, mal: 0.4 },
  { de: 6150, lat: 1.4, pietris: 0.34, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 6350, lat: 1.1, pietris: 0.34, bolovani: 0.2, stanca: 0, mal: 0.3 },
  { de: 6560, lat: 1.2, pietris: 0.1, bolovani: 0.1, stanca: 0, mal: 0.4 }, // prin larice
  { de: 6700, lat: 1.6, pietris: 0.6, bolovani: 0.4, stanca: 0, mal: 0.4 }, // peste izvor
  { de: 6735, lat: 1.3, pietris: 0.12, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 6890, lat: 1.3, pietris: 0.41, bolovani: 0.4, stanca: 0, mal: 0.6 },
  { de: 7010, lat: 1.1, pietris: 0.3, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 7150, lat: 1.7, pietris: 0.41, bolovani: 0.35, stanca: 0, mal: 0.7 }, // urcușul ros de ape
  { de: 7245, lat: 1.6, pietris: 0.56, bolovani: 0.55, stanca: 0, mal: 0.8 },
  { de: 7370, lat: 1.7, pietris: 0.45, bolovani: 0.4, stanca: 0, mal: 0.6 },
  { de: 7405, lat: 1.4, pietris: 0.38, bolovani: 0.6, stanca: 0.4, mal: 0.6 }, // lespezile de după refugiu
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Rifugio Bertone" }, { s: 60, nume: "Urcușul prin iarba uscată" }, { s: 180, nume: "Tăpșanul cu săgeți" }, { s: 290, nume: "De-a coasta, deasupra Courmayeurului" }, { s: 440, nume: "Prima pădure de larice" }, { s: 660, nume: "Poiana de pe muchie" }, { s: 745, nume: "Prin larice" }, { s: 1090, nume: "Poienile aurii" }, { s: 1400, nume: "Potecile alăturate" }, { s: 1780, nume: "Pădurea cu frunza mare" },
  { s: 2140, nume: "Pajiștea mare" }, { s: 2590, nume: "Pământul ros de ape" }, { s: 2720, nume: "Smirdarul înflorit" }, { s: 3015, nume: "Muchia cu afin" }, { s: 3130, nume: "Printre arini" }, { s: 3365, nume: "Jgheabul cu lespezi" }, { s: 3545, nume: "Prin larice, iar" }, { s: 3670, nume: "Lespedea neagră" }, { s: 3835, nume: "Panta deschisă" },
  { s: 4040, nume: "Stâna lungă de piatră" }, { s: 4075, nume: "Cotul cu trepte de lemn" }, { s: 4380, nume: "Arinii și brusturii" }, { s: 4460, nume: "Stânca udă și treptele" }, { s: 4550, nume: "Balconul din pădure" }, { s: 4924, nume: "Stânca albă din mal" }, { s: 5270, nume: "Malul gol" }, { s: 5340, nume: "Puntea peste Torrente d'Arminaz" }, { s: 5400, nume: "Stânca neagră" },
  { s: 5450, nume: "Pășunea cu vaci" }, { s: 5800, nume: "Molizii" }, { s: 6090, nume: "Printre bolovani" }, { s: 6200, nume: "Iarăși la soare" }, { s: 6400, nume: "Alpe Sécheron" }, { s: 6600, nume: "Laricele de sub pantă" }, { s: 6716, nume: "Izvorul" }, { s: 6830, nume: "Poiana" }, { s: 6948, nume: "Blocul cel mare" }, { s: 7160, nume: "Urcușul spre Bonatti" }, { s: 7400, nume: "Rifugio Bonatti" },
];

/** Stânca la zi: [metrul, la dreapta (+) sau la stânga (−) mersului, lungime, lățime, cât iese, „bloc” = o piatră, „plan” = față plecată pe spate; la „plan”, ultimul număr e cât de deschisă e] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // colții de deasupra refugiului și din stânga urcușului (3140–3280)
  [-26, -9, 10, 4, 2.4], [-14, -12, 12, 5, 3], [2, -8, 7, 3, 1.4], [4, 3.4, 5, 2, 0.6], [34, -4.4, 6, 2.4, 1.3], [48, -9, 8, 3, 1.6], [62, -4, 4, 1.6, 0.8], [66, 5, 6, 2.6, 1.5], [84, 5.5, 6, 3, 1.8], [96, -7, 7, 2.6, 1.3], [112, -9, 9, 3, 1.4], [122, 4, 5, 2, 0.8], [136, 4.4, 6, 2, 0.8],
  // în mal, pe sub larice (3520)
  [704, 3.6, 6, 2, 0.8],
  // jgheabul cu lespezi și lespedea neagră (4435, 4538)
  [3372, 3.4, 5, 2, 0.7], [3014, 3.2, 3.4, 2, 0.7, "bloc"], [3668, -2.7, 9, 3.4, 1.2, "plan", 0.55], [3676, -4.4, 7, 3, 1], [3678, 2.8, 9, 3, 1.4, "plan", 0.45], [3664, 5, 6, 2.4, 1.2],
  // stânca udă (4900–4914)
  [4470, 2.4, 14, 4, 2.4, "plan", 0.7], [4486, 2.6, 8, 3, 1.8, "plan", 0.8],
  // stâncile din pădure (5003, 5050, 5102)
  [4724, 2.4, 7, 2, 1], [4834, 3, 3, 1.8, 0.9, "bloc"], [4926, 2.1, 11, 3.4, 2.6, "plan", 1.15], [4934, 3.4, 5, 2, 1.4], [5262, 7, 3, 2.2, 1.6, "bloc"], [5266, 9.5, 2.4, 1.8, 1.2, "bloc"],
  // stânca neagră de după punte (5317)
  [5396, 6.2, 14, 6, 4.6, "plan", 0.5], [5406, 8, 9, 5, 3], [5448, 2.6, 2.6, 1.7, 1, "bloc"], [5452, 3.8, 1.6, 1.2, 0.6, "bloc"], [5436, -7, 5, 2, 0.8], [5548, -2.3, 3.4, 1.6, 0.9, "bloc"], [5566, -5, 1.6, 1.1, 0.7, "bloc"],
  // bolovanii din pădure (5590)
  [6072, 3, 3, 2, 1.1, "bloc"], [6078, 4.6, 5, 2.4, 1.3], [6084, 7, 4, 2.4, 1.5, "bloc"], [6078, -3.6, 4, 2, 0.8], [6090, 4, 2.4, 1.6, 0.9, "bloc"], [6504, 2.6, 3, 1.2, 0.5], [6586, -2, 5, 1.6, 0.8],
  // pietrele din pajiștea de dinainte de Bonatti (5920–6060)
  [6902, -3.2, 2.6, 1.8, 0.9, "bloc"], [6906, 3, 2.2, 1.5, 0.7, "bloc"], [6928, 3, 1.9, 1.3, 0.8, "bloc"], [6957, 3.8, 3, 2.4, 1.7, "bloc"], [6990, -3.4, 1.7, 1.2, 0.8, "bloc"], [7008, 4, 2.2, 1.4, 0.8, "bloc"], [7016, 6, 1.4, 1, 0.6, "bloc"], [7030, 8, 7, 2.4, 0.9], [7122, 9, 7, 2.6, 1], [7146, -8, 5, 2, 0.8], [7170, 3.4, 2.6, 2, 1.3, "bloc"], [7178, -3.6, 2.4, 1.8, 1.1, "bloc"], [7184, -6, 6, 2.4, 1], [7230, -4, 2, 1.4, 0.9, "bloc"], [7250, -5, 6, 2.4, 0.9], [7352, -3, 1.8, 1.3, 0.8, "bloc"], [7350, 3, 2, 1.5, 0.9, "bloc"], [7440, -2, 3, 1.4, 0.4], [7452, 3, 3, 1.4, 0.5],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [-35, 150, -9, 9, 110, 0.2, 0.9], [205, 420, 1.2, 4, 34, 0.12, 0.35], [690, 730, 1.4, 5, 26, 0.15, 0.4], [1150, 1620, -5, 5, 14, 0.2, 0.6], [2180, 2300, -5, 6, 14, 0.2, 0.7], [2560, 2660, -6, 6, 34, 0.15, 0.5], [2700, 3080, -4, 4, 26, 0.15, 0.5],
  [3360, 3392, -7, 9, 90, 0.2, 0.8, 0.35], [3462, 3510, -3, 3, 26, 0.15, 0.5], [3655, 3692, -7, 5, 30, 0.2, 0.7], [3850, 4060, -7, 7, 34, 0.2, 0.8], [4060, 4112, -5, 5, 36, 0.2, 0.7], [4140, 4340, 1, 6, 14, 0.2, 0.6], [4440, 4490, -4, 4, 30, 0.2, 0.7],
  [5200, 5330, -4, 6, 44, 0.15, 0.6], [5310, 5334, -16, 16, 60, 0.3, 1.3], [5346, 5372, -16, -3, 34, 0.3, 1.2], [5425, 5560, -6, 5, 40, 0.2, 0.8], [5560, 5790, -5, 5, 26, 0.2, 0.6], [5990, 6120, -9, 10, 80, 0.2, 1.1], [6120, 6350, -4, 4, 20, 0.2, 0.6], [6350, 6500, -3, 6, 34, 0.2, 0.7], [6702, 6732, -6, 9, 90, 0.12, 0.6, 0.4], [6890, 7060, -10, 11, 60, 0.2, 1], [7060, 7150, -8, 9, 22, 0.2, 0.8], [7150, 7250, -8, 8, 44, 0.2, 0.9], [7245, 7370, -5, 5, 90, 0.2, 0.9], [7400, 7470, -4, 4, 40, 0.2, 0.9],
]);

/** Tufe: smirdar, afin, ienupăr și arini: [de la, până la, laterala de la, până la, câte, raza de la, până la, înălțimea față de rază] */
const TUFE: Reteta["tufe"] = ([
  [-30, 150, -3, -14, 50, 0.4, 1, 0.6], [20, 150, 3, 12, 34, 0.5, 1.1, 0.75], [205, 300, -3, -10, 14, 0.5, 1.2, 0.9], [430, 640, 2.6, 12, 60, 0.4, 0.9, 0.6],
  [900, 1080, 2, 9, 70, 0.4, 1, 0.65], [1080, 1200, 2.4, 14, 60, 0.4, 1, 0.55], [1360, 1530, 2, 14, 190, 0.5, 1.2, 0.65], [1360, 1530, -2, -12, 90, 0.5, 1.1, 0.6], [1620, 1780, 3, 14, 80, 0.5, 1.2, 0.8], [1620, 1780, -3, -12, 50, 0.5, 1, 0.7],
  [2135, 2160, 2, 9, 34, 0.8, 1.6, 1.1], [2220, 2420, 2.2, 13, 170, 0.6, 1.5, 0.85], [2560, 2600, 2.4, 9, 44, 1, 2, 1.2], [2560, 2660, -3, -12, 30, 0.4, 0.9, 0.55], [2660, 2860, 1.8, 13, 230, 0.5, 1.3, 0.7], [2660, 2860, -1.8, -11, 90, 0.4, 0.9, 0.55],
  [2900, 3130, 1.7, 13, 270, 0.5, 1.1, 0.6], [2900, 3130, -1.7, -11, 190, 0.5, 1.1, 0.6], [3125, 3345, 2.2, 10, 270, 1, 2.2, 1.25], [3125, 3345, -2.2, -11, 170, 0.7, 1.7, 1.05], [3345, 3480, 3, 14, 90, 0.6, 1.4, 0.8], [3480, 3530, -2.4, -9, 40, 1, 1.9, 1.2], [3480, 3530, 3, 10, 34, 0.8, 1.6, 1.1],
  [3610, 3700, 2, 10, 90, 0.9, 1.9, 1.15], [3610, 3700, -2.2, -9, 60, 0.7, 1.5, 1], [3900, 3935, 2.2, 9, 30, 1, 2, 1.2], [4110, 4340, 2, 13, 210, 0.5, 1.4, 0.75], [4110, 4340, -2, -10, 60, 0.4, 0.9, 0.55],
  [4360, 4500, 2, 9, 230, 1.1, 2.3, 1.3], [4360, 4500, -2, -10, 170, 0.8, 1.9, 1.15], [4500, 4640, 2, 8, 90, 0.8, 1.8, 1.1], [4500, 4640, -2, -8, 60, 0.7, 1.4, 1], [4940, 5250, 2, 9, 200, 0.7, 1.7, 1.05], [5040, 5260, -2, -9, 130, 0.7, 1.7, 1.05],
  [5262, 5290, -4, -10, 16, 0.6, 1.2, 1], [5350, 5384, 4, 16, 30, 0.6, 1.3, 0.6], [5760, 5900, 2.4, 11, 70, 0.6, 1.5, 0.9], [6110, 6200, 2, 9, 70, 0.9, 2, 1.2], [6520, 6560, 2, 8, 30, 0.9, 2, 1.2], [6700, 6760, 3, 11, 36, 0.9, 2, 1.2], [6700, 6730, -2.4, -8, 14, 0.8, 1.6, 1.1],
  [6890, 7060, 2, 14, 170, 0.4, 1, 0.55], [6890, 7150, -2, -11, 140, 0.4, 0.9, 0.5], [7060, 7150, 2, 14, 120, 0.4, 0.9, 0.45], [7150, 7345, -2.2, -10, 120, 0.4, 0.9, 0.5], [7240, 7400, 2.4, 9, 50, 0.4, 0.9, 0.6], [7405, 7480, -2.4, -7, 40, 0.6, 1.3, 1], [7430, 7480, 2.4, 9, 24, 0.4, 0.8, 0.5],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1), d = intre(d0, d1); return [s, pe(s, Math.sign(d) * Math.max(Math.abs(d), r + 0.9)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

const FETE: Reteta["fete"] = ([
  [430, 690, -30, -0.6, "iarba", 1], [430, 690, 0.6, 30, "iarba", 1], [735, 1080, -30, -0.6, "iarba", 1], [735, 1080, 0.6, 30, "iarba", 1], [1590, 2140, -30, -0.6, "iarba", 1], [1590, 2140, 0.6, 30, "iarba", 1], [3340, 3360, -30, -0.6, "iarba", 1], [3340, 3360, 0.6, 30, "iarba", 1], [3500, 3840, -30, -0.6, "iarba", 1], [3500, 3840, 0.6, 30, "iarba", 1], [4360, 5270, -30, -0.6, "iarba", 1], [4360, 5270, 0.6, 30, "iarba", 1], [5760, 6160, -30, -0.6, "iarba", 1], [5760, 6160, 0.6, 30, "iarba", 1], [6500, 6900, -30, -0.6, "iarba", 1], [6500, 6900, 0.6, 30, "iarba", 1],
  [-40, 60, -8, -1, "pamant", 0.45], [60, 150, 0.9, 4, "pamant", 0.5], [226, 262, 0.7, 5, "pamant", 0.4], [300, 335, 0.7, 8, "pamant", 0.8], [340, 420, 0.7, 6, "pamant", 0.6], [430, 480, 0.7, 4, "pamant", 0.35], [692, 730, 0.7, 6, "pamant", 0.9], [765, 790, 0.7, 3.4, "pamant", 0.6], [890, 915, 0.6, 2.4, "pamant", 0.5],
  [1220, 1300, 2, 3, "pamant", 0.6], [1440, 1500, 1.4, 2.4, "pamant", 0.8], [1770, 1860, 0.6, 2.4, "pamant", 0.5], [2160, 2180, 0.8, 2, "pamant", 0.6], [2440, 2520, 0.8, 2.2, "pamant", 0.7], [2570, 2606, 1, 6, "pamant", 0.9], [2590, 2640, -14, -4, "pamant", 0.5], [2606, 2640, 1.3, 2.4, "pamant", 0.8], [2660, 2700, -16, -7, "pamant", 0.6],
  [3362, 3392, -14, 16, "grohotis", 0.85], [3486, 3512, 0.8, 2.6, "pamant", 0.8], [3654, 3692, -4, 2.2, "neted", 0.3], [3700, 3730, -2.2, 2.4, "pamant", 0.5], [3960, 4040, 0.8, 5, "pamant", 0.4], [4070, 4098, -4, 4, "pamant", 0.7], [4100, 4135, 0.8, 4, "pamant", 0.4],
  [4444, 4494, -1.2, 2.6, "neted", 0.45], [4710, 4736, -1.4, 2, "neted", 0.4], [4822, 4850, -1.4, 3, "pamant", 0.6], [4915, 4945, -1, 2, "neted", 0.4], [5264, 5312, 0.8, 11, "pamant", 0.9], [5268, 5306, 1.5, 9, "grohotis", 0.4], [5312, 5334, -14, 6, "grohotis", 0.8], [5346, 5362, -14, 3, "pamant", 0.5], [5388, 5412, 0.8, 5, "pamant", 0.6], [5436, 5460, 0.8, 4, "pamant", 0.6],
  [5520, 5550, 0.9, 3, "pamant", 0.6], [6170, 6210, 0.9, 2.8, "pamant", 0.7], [6236, 6300, 1.4, 3.2, "pamant", 0.8], [6310, 6350, 0.8, 5, "pamant", 0.7], [6480, 6520, 0.8, 4, "pamant", 0.5], [6630, 6660, 0.8, 3, "pamant", 0.7], [6706, 6728, -4, 2.2, "grohotis", 0.8], [6896, 6925, -3, 5, "pamant", 0.8], [7012, 7030, -3, 3, "pamant", 0.7],
  [7152, 7246, 0.9, 3.6, "pamant", 0.8], [7246, 7343, -2.4, 2.4, "pamant", 0.7], [7347, 7404, -2, 3, "pamant", 0.8], [7404, 7470, -2, 1.6, "pamant", 0.6],
] as const).map(([a, b, d0, d1, fel, tare]) => { const m = (a + b) / 2, u = pe(m, d0), v = pe(m, d1); return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

const sectiunea: Reteta = {
  id: "utmb-17", nume: "UTMB 17: Rifugio Bertone – Rifugio Bonatti", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 17",
  sensuri: [
    { nume: "Spre Rifugio Bonatti", verb: "Spre Rifugio Bonatti", bucata: "De la Rifugio Bertone la Rifugio Bonatti", capat: "Ai ajuns la Rifugio Bonatti", rest: "Aici se termină secțiunea 17." },
    { nume: "Spre Rifugio Bertone", verb: "Spre Rifugio Bertone", bucata: "De la Rifugio Bonatti la Rifugio Bertone", capat: "Ai ajuns la Rifugio Bertone", rest: "Aici începe secțiunea 17." },
  ],
  video: "https://youtu.be/P8sFOSV_bqQ", autor: "Trail With Ben", lungime: 7428, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, granit: [-900, -1300, 326, 800], neaPoza: [650, 0.36, 1.3], zareDinPoza: 0.9, jnepeni: 165, larice: 0.8, jnepenis: { inalt: 1, liber: 1.7 }, sist: true, lespezi: 0.42, inierbat: 0.35, tufeVerzi: true, vreme: { toamna: 0.75, nori: 0, senin: 1, verdeJos: [390, 250], uscatLa: [[0, 0, 9000, -0.25], [-2080, 2080, 170, 1.0], [-2075, 1930, 120, 0.8], [-2110, 1560, 70, 0.45], [-1960, 1080, 130, 0.45]] },
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 0.5, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, pamantTon: [0.7, 0.72, 0.75],
  rauRupt: [0.45, 2.4, 0.5], punti: [[5333, 5347, 1.2, 0, "metal"]],
  ancore: ANCORE, bucati: BUCATI, drumuri: [], locuri: LOCURI, sus: SUS,
  curti: [[-40, -4, Math.min(pe(-20, 1), pe(-20, 5)), Math.max(pe(-20, 1), pe(-20, 5)), "pietris"], [7380, 7402, Math.min(pe(7390, -11), pe(7390, -2)), Math.max(pe(7390, -11), pe(7390, -2)), "pavaj"]],
  // paravalanșele de deasupra Courmayeurului, treptele de lemn, firul electric al pășunii, poarta de la Bonatti
  imprejmuiri: [[215, 262, pe(230, 46), 2.2, "metal"], [222, 268, pe(230, 58), 2.2, "metal"], [235, 300, pe(230, 72), 2.2, "metal"], [5455, 5650, pe(5500, -2), 0.85, "sarma"], [7376, 7381, pe(7378, -4), 1.1, "lemn"], [7404, 7460, pe(7430, -3.6), 0.8, "sarma"]],
  scari: [[58, 74], [4070, 4082], [4090, 4100], [4470, 4490], [4712, 4722], [7224, 7234]],
  caseAltfel: [[0, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [1, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [2, { etaje: 2, pereti: "piatra", acoperis: "ardezie" }], [3, { fel: -1 }], [4, { etaje: 1, pereti: "piatra", acoperis: "tabla" }], [5, { etaje: 1, pereti: "piatra", acoperis: "tabla" }], [6, { fel: -1 }], [7, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [8, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [9, { etaje: 1, pereti: "piatra", acoperis: "tabla" }], [10, { etaje: 1, pereti: "piatra", acoperis: "tabla" }], [11, { etaje: 1, pereti: "piatra", acoperis: "tabla" }]],
  casePuse: [[7415, pe(7415, -15.5), 24, 13, 2, "lemn", 0]],
  // stâna lungă de piatră de dinaintea cotului, joasă, băgată în pantă
  colibe: [[4140, pe(4140, -29.3), 52, 8, 2.1, 180]],
  harti: [[7392, pe(7392, 4.6), 7380]],
  stalpi: [[176, pe(176, 2.2), [["Rifugio Bonatti", "", 0], ["Rifugio Bertone", "", 180]]], [190, pe(190, 2.6), [["Rifugio Bonatti", "", 0], ["Courmayeur", "", 180]]]],
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, marcaje: [],
  pereti: [], arbori: ([[708, 6, 13], [100, -8, 4], [1352, -9, 10], [1400, 9, 9], [1590, -4, 13], [1596, -7, 14], [1602, -4.5, 12], [1606, 4, 9], [3338, -4, 14], [3346, -5, 13], [3352, -7, 14], [3350, 6, 11], [4304, 5, 9], [6312, -7, 9], [6322, -9, 8], [6344, -4.6, 12], [6540, 3, 13]] as const).map(([s, d, h]) => [s, pe(s, d), h]),
  codru: [[440, 640, 4], [745, 1060, 6], [1785, 1990, 7], [3535, 3610, 7], [3700, 3825, 5], [4545, 4710, 8], [4740, 5030, 8], [5110, 5180, 5], [5850, 5880, 5], [6030, 6130, 7], [6570, 6700, 7], [6735, 6815, 5]],
  plante: [[430, 640, "brusture", 1.2, 1.4, 8], [880, 1040, "brusture", 1.6, 1.2, 8], [1770, 2150, "brusture", 4, 1, 8], [1770, 1990, "brusture", 1, -7, -1.2], [2400, 2440, "zburatoare", 2, 1.4, 4], [3130, 3345, "brusture", 3, 1, 5], [3130, 3345, "zburatoare", 0.8, 1.2, 5], [3480, 3700, "brusture", 2.6, 1, 7], [3700, 3830, "brusture", 1.6, 1.2, 7], [4230, 4260, "brusture", 3, 1.2, 6], [4360, 4500, "brusture", 4, 1, 6], [4360, 4500, "zburatoare", 1, 1, 6], [4500, 5250, "brusture", 4, 1, 8], [4500, 5250, "brusture", 1.2, -6, -1.1], [6100, 6180, "brusture", 1.6, 1, 6], [6530, 6620, "brusture", 1.8, 1.2, 6], [6700, 6760, "brusture", 2, -6, 8]],
  fiare: [], busteni: [[2189, pe(2189, 3.4), 60, 5, 0.22], [2192, pe(2192, 4.6), 30, 4, 0.18], [3506, pe(3506, 1.2), 4, 6, 0.11], [4634, pe(4634, 3.6), 70, 5, 0.18], [4912, pe(4912, 4.6), 50, 3, 0.12]], cioturi: [],
  radacini: [[700, 712, 5], [4744, 4760, 5], [4822, 4860, 14], [4890, 4990, 14], [6590, 6660, 14]],
  fete: FETE,
  iarba: [[-40, 200, 0.45, 0.3, 0], [200, 425, 0.6, 1, 0.1], [425, 690, 0.45, 0.4, 0.2], [690, 1080, 0.5, 0.6, 0.2], [1080, 1640, 0.45, 0.4, 0], [1640, 2130, 0.8, 0.5, 0.4], [2130, 2560, 0.5, 0.5, 0.1], [2560, 2900, 0.35, 0.5, 0], [2900, 3130, 0.4, 0.4, 0], [3130, 3380, 1, 0.8, 0.5], [3380, 3700, 0.8, 0.7, 0.5], [3700, 3840, 0.6, 0.4, 0.3], [3840, 4110, 0.42, 0.6, 0.1], [4110, 4360, 0.6, 0.5, 0.2], [4360, 4700, 1, 0.7, 0.7], [4700, 5030, 0.8, 0.4, 0.4], [5030, 5270, 1, 0.7, 0.5], [5270, 5420, 0.6, 0.8, 0.3], [5420, 5650, 0.75, 1, 0.7], [5650, 5880, 0.6, 1, 0.3], [5880, 6150, 0.6, 0.6, 0.3], [6150, 6560, 0.4, 0.5, 0.1], [6560, 6880, 0.7, 0.6, 0.3], [6880, 7150, 0.38, 0.5, 0], [7150, 7480, 0.4, 0.4, 0.1]],
};
export default sectiunea;
