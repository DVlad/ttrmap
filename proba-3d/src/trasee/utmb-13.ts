// UTMB, secțiunea 13: Rifugio Elisabetta – Arête du Mont Favre. Metrii sunt de la Rifugio Elisabetta (s = 0). Secunda din film ↔ metrul: din altitudinea scrisă pe imagine și din repere (poduri, dig, ruine, coturi).
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[31340, -20], [31388, 105], [31410, 150], [31432, 205], [31447, 232], [31460, 280], [31507, 444], [31560, 630], [31605, 745], [31680, 905], [31740, 1075], [31785, 1190], [31893, 1575], [32060, 2120], [32205, 2590], [32225, 2665], [32262, 2815], [32385, 3146], [32540, 3360], [32627, 3465], [32780, 3650], [32850, 3683], [32910, 3752], [33000, 3855], [33060, 3910], [33180, 4030], [33270, 4150], [33352, 4178], [33380, 4222], [33560, 4390], [33740, 4605], [33840, 4730], [33960, 4843], [34220, 5140], [34390, 5318], [34560, 5490], [34700, 5640], [34800, 5727], [34860, 5768], [34940, 5850]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-60, -2, 1], [-2, 126, -1], [126, 446, 1], [446, 3776, -1], [3776, 3852, 1], [3852, 4204, -1], [4204, 5118, 1], [5118, 5900, -1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)![2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);
/** sorți care ies mereu la fel */
let samanta = 13; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.55]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 1.2 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.8)).toFixed(2), 0.42]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 1.8, pietris: 0.7, bolovani: 0.3, stanca: 0, mal: 0.1 }, // terasa de pietriș a refugiului
  { de: 28, lat: 0.9, pietris: 0.35, bolovani: 0.35, stanca: 0, mal: 0.4 },
  { de: 200, lat: 2.8, pietris: 0.75, bolovani: 0.25, stanca: 0, mal: 0.1 }, // drumul printre ruine
  { de: 278, lat: 0.9, pietris: 0.4, bolovani: 0.15, stanca: 0, mal: 0.1 }, // prin ștevii
  { de: 420, lat: 1.2, pietris: 0.7, bolovani: 0.4, stanca: 0, mal: 0.2 },
  { de: 470, lat: 1, pietris: 0.55, bolovani: 0.35, stanca: 0, mal: 0.4 },
  { de: 640, lat: 1.7, pietris: 0.75, bolovani: 0.5, stanca: 0, mal: 0.5 },
  { de: 700, lat: 1.2, pietris: 0.7, bolovani: 0.4, stanca: 0, mal: 0.4 },
  { de: 860, lat: 1.3, pietris: 0.75, bolovani: 0.25, stanca: 0, mal: 0.4 },
  { de: 1165, lat: 1.5, pietris: 0.85, bolovani: 0.7, stanca: 0, mal: 0 }, // conul de pietre
  { de: 1215, lat: 1.4, pietris: 0.75, bolovani: 0.25, stanca: 0, mal: 0.1 },
  { de: 1290, lat: 1.9, pietris: 0.75, bolovani: 0.2, stanca: 0, mal: 0 },
  { de: 1575, lat: 4, pietris: 0.95, bolovani: 0.12, stanca: 0, mal: 0 }, // drumul din vale, drept, alb
  { de: 2100, lat: 3.6, pietris: 0.8, bolovani: 0.08, stanca: 0, mal: 0.1 },
  { de: 2620, lat: 3.8, pietris: 0.95, bolovani: 0.35, stanca: 0, mal: 0 }, // digul lacului
  { de: 2830, lat: 3.4, pietris: 0.7, bolovani: 0.08, stanca: 0, mal: 0.4 },
  { de: 3146, lat: 1, pietris: 0.4, bolovani: 0.5, stanca: 0, mal: 0.5 }, // poteca urcă din drum
  { de: 3280, lat: 0.9, pietris: 0.35, bolovani: 0.3, stanca: 0, mal: 0.3 },
  { de: 3445, lat: 1.4, pietris: 0.6, bolovani: 0.6, stanca: 0, mal: 0.2 },
  { de: 3482, lat: 1.2, pietris: 0.5, bolovani: 0.5, stanca: 0, mal: 0.4 },
  { de: 3672, lat: 0.8, pietris: 0.25, bolovani: 0.25, stanca: 0, mal: 0.2 }, // printre ruine
  { de: 3735, lat: 1.4, pietris: 0.35, bolovani: 0.5, stanca: 0, mal: 0.6 },
  { de: 3785, lat: 0.9, pietris: 0.4, bolovani: 0.6, stanca: 0, mal: 0.6 }, // prin larice
  { de: 3900, lat: 1.3, pietris: 0.6, bolovani: 0.7, stanca: 0, mal: 0.5 },
  { de: 4005, lat: 1, pietris: 0.35, bolovani: 0.45, stanca: 0, mal: 0.4 },
  { de: 4110, lat: 1.7, pietris: 0.8, bolovani: 0.5, stanca: 0, mal: 0.3 }, // grohotișul pârâului
  { de: 4290, lat: 1.4, pietris: 0.5, bolovani: 0.75, stanca: 0, mal: 0.7 }, // făgașul ocru, spălat
  { de: 4470, lat: 1, pietris: 0.35, bolovani: 0.45, stanca: 0, mal: 0.4 },
  { de: 4580, lat: 1.5, pietris: 0.65, bolovani: 0.35, stanca: 0, mal: 0.4 },
  { de: 4720, lat: 1.5, pietris: 0.45, bolovani: 0.45, stanca: 0, mal: 0.7 },
  { de: 4830, lat: 2, pietris: 0.45, bolovani: 0.4, stanca: 0, mal: 0.2 }, // coliba
  { de: 4865, lat: 1.1, pietris: 0.35, bolovani: 0.55, stanca: 0, mal: 0.5 },
  { de: 5110, lat: 1.8, pietris: 0.35, bolovani: 0.4, stanca: 0, mal: 0.8 }, // cotul cu Mont Blanc în față
  { de: 5190, lat: 1.2, pietris: 0.3, bolovani: 0.3, stanca: 0, mal: 0.7 },
  { de: 5330, lat: 1.1, pietris: 0.6, bolovani: 0.3, stanca: 0, mal: 0.6 },
  { de: 5450, lat: 1.3, pietris: 0.45, bolovani: 0.55, stanca: 0, mal: 0.7 },
  { de: 5560, lat: 1.6, pietris: 0.35, bolovani: 0.35, stanca: 0, mal: 0.8 },
  { de: 5712, lat: 3, pietris: 0.95, bolovani: 0.45, stanca: 0, mal: 0 }, // muchia, pietriș negru-cenușiu
  { de: 5760, lat: 1.4, pietris: 0.9, bolovani: 0.6, stanca: 0, mal: 0.3 },
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Rifugio Elisabetta" }, { s: 140, nume: "Cazarma veche" }, { s: 222, nume: "Printre ruine" }, { s: 290, nume: "Prin ștevii" }, { s: 443, nume: "Puntea peste torent" }, { s: 640, nume: "Pe sub petecele de zăpadă" }, { s: 900, nume: "Coborârea pe lângă arini" }, { s: 1180, nume: "Conul de pietre" }, { s: 1300, nume: "Pajiștea din fundul văii" },
  { s: 1575, nume: "Drumul din Val Veny" }, { s: 2110, nume: "Drumul printre arini" }, { s: 2640, nume: "Lacul Combal" }, { s: 2830, nume: "Pe malul apei" }, { s: 3146, nume: "Poteca lasă drumul" }, { s: 3460, nume: "Urma avalanșei" }, { s: 3675, nume: "Stâna părăsită" }, { s: 3750, nume: "Cotul cu gard" }, { s: 3790, nume: "Prin larice" },
  { s: 4000, nume: "Panta cu smirdar" }, { s: 4130, nume: "Cascada pârâului" }, { s: 4178, nume: "Puntea peste pârâu" }, { s: 4300, nume: "Făgașul de pe lângă pârâu" }, { s: 4600, nume: "Pârâul de sus" }, { s: 4843, nume: "Coliba de piatră" }, { s: 5120, nume: "Cotul de unde se vede Mont Blanc" }, { s: 5318, nume: "Traversarea spre muchie" }, { s: 5727, nume: "Arête du Mont Favre" },
];

type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
const risipiti = (l: [number, number, number, number, number, number, number, number][], fel?: "bloc") => l.flatMap(([a, b, d0, d1, n, m0, m1, h]) => Array.from({ length: n }, (_, i): Colt => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.5, lat = w * (fel ? intre(0.6, 0.85) : intre(0.3, 0.45)), d = intre(d0, d1); return [Math.round(s), Math.sign(d) * Math.max(Math.abs(d), 2 + lat * 0.7), +w.toFixed(1), +lat.toFixed(1), +(w * h * intre(0.7, 1.3)).toFixed(1), fel]; }));
/** Colți de stâncă și blocuri: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, felul] */
const AFLORIMENTE: Reteta["aflorimente"] = ([
  // sub refugiu și pe malurile torentului (31365–31520)
  [66, -4, 1.8, 1.4, 1.2, "bloc"], [74, 6, 2.2, 1.6, 1.3, "bloc"], [426, -5, 2.2, 1.6, 1, "bloc"], [430, 6, 2.4, 1.8, 1.3, "bloc"], [456, 3.4, 2.6, 2, 1.5, "bloc"], [462, 5.5, 2, 1.6, 1.2, "bloc"], [474, -4, 2.4, 1.8, 1, "bloc"], [500, 3, 4, 2.4, 1.2, "bloc"], ...risipiti([[455, 610, -5, -30, 16, 1, 3, 0.5], [455, 540, 4, 12, 7, 1, 2.4, 0.5]], "bloc"),
  // malul de stâncă din dreapta (31555–31612)
  [612, -2.6, 9, 3, 1.8], [660, -9, 5, 2, 1], [704, -3, 5, 2.4, 2, "bloc"], [712, -3.4, 7, 3, 1.8], ...risipiti([[735, 775, -3, -12, 12, 0.8, 2, 0.55]], "bloc"),
  // prin pajiștea din vale: pietre răzlețe (31890)
  ...risipiti([[1300, 1700, -5, -26, 14, 0.7, 1.6, 0.6], [1300, 1600, 5, 22, 9, 0.6, 1.5, 0.5]], "bloc"),
  // la marginea potecii care urcă (32475–32490)
  [3280, 1.7, 2.4, 1.6, 0.9, "bloc"], [3300, -1.8, 1.8, 1.3, 1, "bloc"], [3176, -2.2, 3.4, 1.8, 1.2, "bloc"],
  // lespezile de la stâna părăsită (32835)
  [3666, 1.9, 2.6, 1.6, 0.5, "bloc"], [3670, -2.2, 2.4, 1.2, 0.5, "bloc"], [3660, 2.4, 1.8, 1.2, 0.5, "bloc"],
  [3962, 5, 2.4, 1.8, 1, "bloc"], [3985, 2.6, 2, 1.5, 0.9, "bloc"], [4018, 3, 2.6, 1.6, 0.6, "bloc"],
  // malurile pârâului (33270–33355)
  [4166, -3, 2, 1.5, 0.9, "bloc"], [4188, -4, 2.2, 1.7, 1.2, "bloc"], [4192, -6.6, 2.6, 2, 1.4, "bloc"], [4196, 2.6, 1.8, 1.4, 1, "bloc"], ...risipiti([[4186, 4200, -4, -12, 7, 0.8, 1.8, 0.6]], "bloc"),
  // făgașul: praguri de stâncă și grămezi de pietre (33420–33660)
  [4352, 4, 3.4, 1.4, 0.6], [4420, -3, 3, 1.4, 0.6], [4488, 3.4, 4, 1.6, 0.7], [4500, 2.4, 2.4, 1.4, 0.6, "bloc"], [4618, 4, 2.2, 1.6, 1.4, "bloc"], [4636, 5, 3.4, 1.6, 0.7],
  [4862, 3, 5, 2.4, 0.7], [4874, 2.6, 3.6, 2, 0.7, "bloc"], [4925, 3.4, 5, 2, 0.8], [4940, 5, 6, 2.4, 1], [4955, -4, 3, 1.6, 0.6], [5072, 3.4, 4, 2, 1.1, "bloc"], [5084, -3, 2.6, 1.6, 1.2, "bloc"], ...risipiti([[4870, 5090, 5, 26, 15, 1.5, 4, 0.25], [4900, 5090, -5, -26, 14, 1, 2.4, 0.4]]),
  // cotul: bolovanul cu licheni din dreapta (34220)
  [5148, -3.4, 2.4, 1.8, 1.9, "bloc"], [5160, -3, 1.8, 1.3, 0.8, "bloc"], [5215, -3.4, 4, 1.8, 0.8], [5335, -3, 5, 2, 1], [5452, -3, 7, 2.6, 1.3],
  // muchia și versantul de deasupra ei
  [5738, -8, 10, 4, 1.6], [5752, -12, 12, 5, 2.4], [5776, -7, 9, 3.4, 1.8], [5790, -12, 12, 5, 2.4], ...risipiti([[5500, 5620, -40, -85, 26, 2, 5, 0.3], [5725, 5830, -10, -40, 16, 3, 9, 0.28]]),
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, s === 4187 ? d * 0.55 : d), lung, lat, h, fel, cade]); // blocul de la 4187 cădea pe potecă, după cot

const STANCI: Reteta["stanci"] = camp([
  [40, 200, -6, 6, 30, 0.2, 0.8], [140, 175, 4, 12, 26, 0.3, 1], [216, 244, 3.6, 8, 34, 0.25, 0.9], [220, 244, -4, -9, 30, 0.25, 0.9], [420, 470, -8, 8, 50, 0.3, 1.2], [470, 640, -8, 7, 34, 0.3, 1.1], [640, 790, -9, 7, 90, 0.2, 0.9],
  [1160, 1215, -14, 14, 170, 0.2, 0.9], [1215, 1300, -8, 8, 22, 0.2, 0.7], [1300, 1580, -10, 10, 50, 0.2, 0.7], [2636, 2825, -5, 5, 60, 0.15, 0.4], [3440, 3482, -7, 3, 40, 0.2, 0.8], [3560, 3670, -4, 4, 26, 0.2, 0.7],
  [3664, 3692, 2.4, 8, 110, 0.25, 0.9, 0.4], [3686, 3704, -2.6, -7, 80, 0.25, 0.8, 0.45], [3900, 4000, -5, 5, 44, 0.2, 0.9], [4110, 4210, -7, 6, 80, 0.2, 0.9], [4210, 4480, -5, 5, 90, 0.2, 0.8], [4480, 4640, -5, 5, 40, 0.2, 0.8], [4715, 4860, -5, 5, 44, 0.2, 0.8], [4860, 5110, -5, 5, 50, 0.2, 0.8], [5110, 5330, -4, 4, 40, 0.2, 0.7], [5330, 5712, -4, 4, 50, 0.2, 0.8], [5712, 5830, -12, 8, 160, 0.15, 0.8, 0.4],
]);

/** arini, sălcii, smirdar și afin: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([
  [-30, 28, -3, -9, 16, 0.5, 1, 0.8], [40, 200, -4, -14, 14, 0.4, 0.9, 0.6], [212, 260, 4, 9, 16, 0.5, 1, 0.9], [560, 720, -2.4, -9, 50, 0.6, 1.3, 0.8],
  [770, 1160, -2.2, -16, 330, 0.9, 1.9, 0.95], [980, 1140, -2.6, -9, 60, 1.4, 2.2, 1.1], [1040, 1160, 3, 12, 34, 0.7, 1.4, 0.8], [1200, 1290, -2.6, -14, 50, 0.7, 1.4, 0.7],
  [1700, 2130, -5, -20, 80, 0.8, 1.6, 0.95], [1760, 2130, 5, 26, 60, 0.7, 1.6, 0.9], [2090, 2560, -3.4, -18, 480, 0.9, 1.9, 1.05], [2110, 2560, 3.6, 16, 300, 0.8, 1.6, 0.85], [2560, 2640, 3.4, 8, 26, 0.7, 1.4, 0.8],
  [2830, 3146, -3.8, -14, 260, 1.1, 2.3, 1.2], [2830, 3146, 3.6, 8, 90, 0.7, 1.5, 0.95], [3146, 3440, -2.6, -14, 250, 1, 2.2, 1.15], [3150, 3440, 2, 11, 220, 0.8, 1.8, 1], [3482, 3560, -2.4, -12, 70, 0.9, 2, 1.1], [3482, 3560, 2.4, 10, 44, 0.7, 1.6, 0.9], [3560, 3670, -2, -13, 80, 0.7, 1.6, 0.8], [3560, 3670, 3, 12, 30, 0.6, 1.3, 0.7],
  [3700, 3900, -2, -10, 80, 0.5, 1.2, 0.65], [3700, 3900, 2, 10, 80, 0.5, 1.2, 0.65], [3900, 4110, -2, -13, 170, 0.5, 1.1, 0.55], [3900, 4110, 2, 13, 150, 0.5, 1.1, 0.55], [4110, 4300, -3, -13, 70, 0.5, 1.2, 0.6], [4200, 4300, 2.6, 12, 40, 0.5, 1.1, 0.5], [4300, 4640, 2, 13, 90, 0.4, 1.1, 0.5], [4300, 4640, -2.4, -13, 80, 0.4, 1, 0.5], [4640, 4830, 3, 13, 30, 0.4, 0.8, 0.4], [4860, 5120, -3, -13, 26, 0.4, 0.8, 0.35], [5120, 5330, -2.4, -12, 50, 0.4, 0.8, 0.4],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1), d = intre(d0, d1); return [s, pe(s, Math.sign(d) * Math.max(Math.abs(d), r + 0.9 + (s > 1575 && s < 3146 ? 1.4 : 0))), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

const FETE: Reteta["fete"] = ([
  [212, 246, -7, 7, "pamant", 0.5], [636, 700, -12, 2, "pamant", 0.7], [700, 790, -8, 2, "pamant", 0.7], 
  [3444, 3482, -13, 1.5, "pamant", 1], [1163, 1213, -15, -2, "grohotis", 0.7], [1163, 1213, 2, 15, "grohotis", 0.7], [4828, 4860, -2, 2.6, "pamant", 0.7],
] as const).map(([a, b, d0, d1, fel, tare]) => { const m = (a + b) / 2, u = pe(m, d0), v = pe(m, d1); return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

const sectiunea: Reteta = {
  id: "utmb-13", nume: "UTMB 13: Rifugio Elisabetta – Arête du Mont Favre", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 13",
  sensuri: [
    { nume: "Spre Arête du Mont Favre", verb: "Spre Arête du Mont Favre", bucata: "De la Rifugio Elisabetta la Arête du Mont Favre", capat: "Ai ajuns la Arête du Mont Favre", rest: "Aici se termină secțiunea 13." },
    { nume: "Spre Rifugio Elisabetta", verb: "Spre Rifugio Elisabetta", bucata: "De la Arête du Mont Favre la Rifugio Elisabetta", capat: "Ai ajuns la Rifugio Elisabetta", rest: "Aici începe secțiunea 13." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 5784, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 270,
  sist: true, inierbat: 0.35, tufeVerzi: true, brauriZare: true, granit: [0, -750, 348, 850], vreme: { toamna: 0, nori: 0, senin: 1, limbi: [640, 0.3] },
  lumina: { piatra: 1.4, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, pamantGalben: [[543, 300], [262, 130]], galbenTon: [1.05, 1.2, 1.4], pamantTon: [0.78, 0.74, 0.68],
  // zăpada din iulie: sub potecă la metrul 640, în jgheabul de deasupra, urma avalanșei, versantul de sub muchie și peticul de lângă potecă, după muchie
  peticeZapada: [[-1637, 567, 15, 7, -45], [-1541, 609, 28, 4, 65], [748, -497, 8, 4, 90], [1957, 41, 9, 3, 30], [2036, -203, 9, 5, 20]],
  rauRupt: [1.9, 2.8, 5.5], punti: [[436, 449, 1.4, 0, "scandura"], [4157, 4184, 1.2, 0, "scandura"]],
  // lacul din dreapta digului și ochiurile de apă din stânga lui
  lacuri: [[90, -364, 24, 20, 54.85], [130, -378, 48, 19, 54.85], [20, -322, 28, 14, 54.4], [40, -374, 20, 28, 54.4], [112, -430, 32, 10, 54.35], [204, -452, 28, 9, 54.35], [264, -494, 24, 8, 54.35]],
  ancore: ANCORE, bucati: BUCATI, drumuri: [], locuri: LOCURI, sus: SUS,
  // pietriș mărunt, fără iarbă: terasa refugiului, malul torentului, conul de pietre, digul, pârâul, muchia
  curti: ([[-40, -3, -2.6, 9], [-1, 24, -1.6, 9], [426, 436, -7, 6], [450, 458, -4, 2], [738, 772, -2, 1.6], [1163, 1213, -3, 3], [2636, 2828, -2.6, 2.6], [4186, 4204, -2.4, 2], [5714, 5760, -3.5, 7], [5760, 5840, -1.4, 4]] as const).map(([a, b, u, v]) => { const m = (a + b) / 2, p = pe(m, u), q = pe(m, v); return [a, b, Math.min(p, q), Math.max(p, q), "pietris"]; }),
  imprejmuiri: [[1590, 1990, pe(1700, -2.7), 0.1, "beton"], [1590, 1760, pe(1700, 2.7), 0.1, "beton"], [2440, 2560, pe(2500, 2.5), 0.1, "beton"],
    [132, 172, pe(138, 5.5), 1.2, "zid"], [222, 231, pe(225, 3.8), 1.9, "zid"], [225, 238, pe(230, -4.4), 2, "zid"], [3666, 3680, pe(3670, 4.2), 0.9, "zid"], [3688, 3699, pe(3690, -2.9), 1.6, "zid"], [3737, 3764, pe(3750, 2.2), 1, "lemn"]],
  colibe: [[4854, pe(4854, 6.8), 8.5, 4.4, 1.85, -90]],
  // ruinele rămân doar ziduri; barăcile de lângă cazarmă au un singur rând, de piatră
  caseAltfel: [[0, { etaje: 1, pereti: "piatra", acoperis: "tabla" }], [1, { etaje: 1, pereti: "piatra", acoperis: "tabla" }], [2, { fel: -1 }], [3, { fel: -1 }], [4, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [5, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [6, { fel: -1 }], [7, { fel: -1 }], [8, { fel: -1 }], [9, { fel: -1 }], [10, { fel: -1 }], [11, { fel: -1 }], [12, { fel: -1 }]],
  casePuse: [[16, pe(16, 18), 16, 9, 2, "piatra", 90]],
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE,
  marcaje: ([[3281, 1.7, 0.5], [5148, -2.6, 1]] as const).map(([s, d, h]) => [s, pe(s, d), h]),
  stalpi: [[3682, pe(3682, -2.7), [["Arp Vieille", "", 90]], "lemn"], [208, pe(208, -2.4), [["Lac Combal", "", 0], ["Rifugio Elisabetta", "", 180]]], [3142, pe(3142, -2.8), [["Arête du Mont Favre", "", 0], ["Rifugio Elisabetta", "", 180]]]],
  momai: [[4730, pe(4730, -8), 2.4, 1.4], [5734, pe(5734, 5), 0.7, 0.9]],
  fiare: [], pereti: [], codru: [[3786, 3872, 3]],
  // laricele din film, unul câte unul
  arbori: ([[2572, -5, 13], [2580, -8, 11], [2596, -6, 14], [2604, -10, 10], [2588, 6, 5], [2955, 5, 8], [2963, 6.5, 9], [2972, 5.4, 7], [2958, -5, 13], [2968, -7, 14], [2980, -6, 12], [3118, 4.4, 10], [3130, 5, 9], [3146, 3.4, 11], [3154, 4.6, 12], [3162, 4, 9], [3158, -4.5, 13], [3170, -6, 12], [2160, -5, 7], [2240, -5.4, 9], [2246, -8, 7], [2030, -16, 12], [2040, -20, 13], [2046, -15, 11], [2052, -22, 12],
    [3654, 3.2, 6], [3700, -9, 9], [3710, 5, 5], [3722, -12, 10], [3730, 6, 6], [3738, -8, 9], [3758, 5, 10], [3764, 7, 9], [3772, -7, 10], [3915, 5, 11], [3932, 9, 8], [3940, -8, 7], [3950, 12, 9], [3962, 9, 7], [3976, 7, 9], [3990, 4, 10], [3994, -5, 11], [4004, -4.4, 8], [4030, 6, 10], [4035, 8, 9], [4046, 11, 8], [4070, 14, 7], [4100, 12, 8], [4216, -4.5, 9], [4222, 5, 4], [4170, -14, 9], [4236, -5, 5]] as const).map(([s, d, h]) => [s, pe(s, d), h]),
  plante: [[282, 420, "brusture", 5, -7, 7], [282, 420, "stevie", 0.25, -7, 7], [2850, 3146, "brusture", 2.4, 2.2, 5], [3150, 3440, "brusture", 4.5, 0.9, 5], [3160, 3440, "brusture", 1.2, -4, -0.9], [3484, 3560, "brusture", 3.5, 1, 5], [3700, 3735, "brusture", 1.5, 1, 5], [3860, 3900, "brusture", 2, 1, 4], [4815, 4915, "brusture", 2.4, -7, -1.4]],
  scari: [[3770, 3777]], busteni: ([[3672, 5.2, 8, 7, 0.11], [3675, 6, 14, 7, 0.1], [3679, 5.4, 5, 6.5, 0.1], [3684, 6.4, 80, 5, 0.1], [3681, 7, 20, 6, 0.1], [3516, 0, 74, 2.2, 0.08], [3584, 0, 70, 2, 0.08], [4005, 0, 78, 2.4, 0.09]] as const).map(([s, d, u, l, r]) => [s, pe(s, d), u, l, r]), cioturi: [], radacini: [[3790, 3860, 14], [3150, 3170, 5]],
  fete: FETE,
  iarba: [[-40, 280, 0.45, 0.3, 0.1], [280, 640, 0.5, 0.3, 0.2], [640, 1160, 0.65, 0.3, 0.3], [1160, 1290, 0.5, 0.2, 0.5], [1290, 1575, 0.28, 0.15, 0], [1575, 2100, 0.4, 0.2, 0.1], [2100, 2640, 0.6, 0.3, 0.3], [2640, 2830, 0.4, 0.1, 0], [2830, 3150, 0.65, 0.3, 0.3], [3150, 3680, 0.7, 0.5, 0.3], [3680, 4110, 0.5, 0.5, 0.1], [4110, 4640, 0.42, 0.6, 0], [4640, 5120, 0.36, 0.35, 0], [5120, 5712, 0.34, 0.25, 0], [5712, 5840, 0.25, 0.1, 0]],
};
export default sectiunea;
