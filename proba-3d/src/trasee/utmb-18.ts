// UTMB, secțiunea 18: Rifugio Bonatti – Arnouvaz. Metrii sunt de la Rifugio Bonatti (s = 0). Secunda din film ↔ metrul vine din altitudinea scrisă pe imagine (din 10 în 10 secunde), din poduri, pâraie și case.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale. Până la metrul 3918 valea e la stânga mersului; după cot, serpentinele o mută când într-o parte, când în alta.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[6120, -394], [6220, -296], [6320, -60], [6370, 84], [6410, 124], [6450, 252], [6490, 380], [6530, 472], [6570, 552], [6610, 684], [6650, 786], [6690, 832], [6730, 888], [6770, 1004], [6810, 1056], [6850, 1142], [6890, 1188], [6930, 1236], [6970, 1326], [7010, 1488], [7050, 1590], [7090, 1692], [7130, 1738], [7170, 1880], [7196, 1976], [7250, 2090], [7290, 2176], [7330, 2290], [7370, 2410], [7410, 2552], [7450, 2588], [7490, 2636], [7530, 2792], [7570, 2942], [7610, 2994], [7650, 3050], [7682, 3180], [7700, 3225], [7734, 3288], [7770, 3406], [7796, 3450], [7820, 3506], [7850, 3592], [7890, 3720], [7930, 3826], [7970, 3932], [8010, 4068], [8050, 4182], [8090, 4308], [8130, 4418], [8170, 4536], [8210, 4648], [8250, 4750], [8290, 4840], [8330, 4940], [8370, 4998], [8410, 5114], [8450, 5208], [8460, 5230], [8475, 5264], [8480, 5275], [8530, 5312]];
/** sorți care ies mereu la fel */
let samanta = 41; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** pietre împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.5]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), +(Math.sign(d) * Math.max(Math.abs(d), 1.1 + w * 0.65)).toFixed(2), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.8)).toFixed(2), 0.42]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 1.1, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0.18 }, // prin pajiște, pe sub refugiu
  { de: 232, lat: 1.2, pietris: 0.7, bolovani: 0.35, stanca: 0, mal: 0.18 }, // printre mesteceni, cu apă pe potecă
  { de: 290, lat: 1, pietris: 0.4, bolovani: 0.25, stanca: 0, mal: 0.36 },
  { de: 365, lat: 1.4, pietris: 0.7, bolovani: 0.3, stanca: 0, mal: 0.06 }, // la pod
  { de: 408, lat: 1, pietris: 0.6, bolovani: 0.3, stanca: 0, mal: 0.48 }, // pe sub colții de stâncă
  { de: 462, lat: 0.9, pietris: 0.35, bolovani: 0.1, stanca: 0, mal: 0.24 },
  { de: 510, lat: 1.5, pietris: 0.65, bolovani: 0.35, stanca: 0, mal: 0.24 }, // văiuga cu noroi și pietre
  { de: 545, lat: 0.85, pietris: 0.35, bolovani: 0.12, stanca: 0, mal: 0.24 },
  { de: 715, lat: 1.6, pietris: 0.7, bolovani: 0.2, stanca: 0, mal: 0.06 }, // printre casele de la Malatra
  { de: 775, lat: 0.8, pietris: 0.25, bolovani: 0.06, stanca: 0, mal: 0.18 }, // firul lung prin fâneață
  { de: 1020, lat: 0.95, pietris: 0.45, bolovani: 0.12, stanca: 0, mal: 0.3 },
  { de: 1160, lat: 1.2, pietris: 0.45, bolovani: 0.15, stanca: 0, mal: 0.48 }, // mal de lut, tăiat în pantă
  { de: 1225, lat: 0.9, pietris: 0.4, bolovani: 0.12, stanca: 0, mal: 0.3 },
  { de: 1290, lat: 1.2, pietris: 0.75, bolovani: 0.3, stanca: 0, mal: 0.36 }, // pragul de piatră
  { de: 1345, lat: 0.9, pietris: 0.3, bolovani: 0.08, stanca: 0, mal: 0.24 },
  { de: 1520, lat: 1.3, pietris: 0.45, bolovani: 0.2, stanca: 0.25, mal: 0.36 }, // jgheab de lespede, spălat de ape
  { de: 1600, lat: 1.1, pietris: 0.35, bolovani: 0.12, stanca: 0, mal: 0.24 },
  { de: 1720, lat: 0.9, pietris: 0.3, bolovani: 0.08, stanca: 0, mal: 0.24 },
  { de: 1955, lat: 1.1, pietris: 0.8, bolovani: 0.6, stanca: 0, mal: 0.12 }, // primul pârâu
  { de: 1998, lat: 0.85, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.24 },
  { de: 2150, lat: 1.1, pietris: 0.8, bolovani: 0.6, stanca: 0, mal: 0.24 }, // al doilea pârâu
  { de: 2205, lat: 0.9, pietris: 0.3, bolovani: 0.08, stanca: 0, mal: 0.3 },
  { de: 2690, lat: 0.95, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.24 },
  { de: 3148, lat: 1.1, pietris: 0.85, bolovani: 0.7, stanca: 0, mal: 0.18 }, // grohotișul cu pârâu
  { de: 3215, lat: 0.9, pietris: 0.35, bolovani: 0.12, stanca: 0, mal: 0.24 },
  { de: 3262, lat: 1.2, pietris: 0.85, bolovani: 0.6, stanca: 0, mal: 0.24 }, // sub cascadă
  { de: 3312, lat: 1.2, pietris: 0.5, bolovani: 0.1, stanca: 0, mal: 0.36 },
  { de: 3370, lat: 0.95, pietris: 0.35, bolovani: 0.12, stanca: 0, mal: 0.3 },
  { de: 3610, lat: 1.2, pietris: 0.45, bolovani: 0.15, stanca: 0, mal: 0.36 },
  { de: 3910, lat: 1.5, pietris: 0.35, bolovani: 0.06, stanca: 0, mal: 0.3 }, // după cot, coborârea lată
  { de: 4190, lat: 1.5, pietris: 0.55, bolovani: 0.12, stanca: 0, mal: 0.18 },
  { de: 4385, lat: 0.9, pietris: 0.3, bolovani: 0.08, stanca: 0, mal: 0.18 },
  { de: 4640, lat: 0.75, pietris: 0.25, bolovani: 0.12, stanca: 0, mal: 0.24 }, // firul prin tufișuri
  { de: 5195, lat: 1.8, pietris: 0.35, bolovani: 0.05, stanca: 0, mal: 0 }, // jos, pe islaz
  { de: 5246, lat: 4, pietris: 0.8, bolovani: 0.03, stanca: 0, mal: 0 }, // drumul parcării
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Rifugio Bonatti" }, { s: 120, nume: "Pe sub refugiu" }, { s: 245, nume: "Printre mesteceni" }, { s: 385, nume: "Podul peste torentul Malatra" }, { s: 425, nume: "Pe sub colții de stâncă" }, { s: 515, nume: "Văiuga cu noroi" }, { s: 730, nume: "Casele de la Malatra" }, { s: 830, nume: "Fâneața de pe balcon" },
  { s: 1170, nume: "Malul de lut" }, { s: 1300, nume: "Pragul de piatră" }, { s: 1380, nume: "Primele zade" }, { s: 1540, nume: "Jgheabul de lespede" }, { s: 1720, nume: "Printre tufe de smirdar" }, { s: 1970, nume: "Primul pârâu" }, { s: 2170, nume: "Al doilea pârâu" }, { s: 2330, nume: "Coasta abruptă" }, { s: 2760, nume: "Balconul spre Val Ferret" },
  { s: 2965, nume: "Pâlcul de zade" }, { s: 3170, nume: "Grohotișul cu pârâu" }, { s: 3280, nume: "Pârâul de sub cascadă" }, { s: 3440, nume: "Văiuga din umbră" }, { s: 3870, nume: "Căsuța din mal" }, { s: 3915, nume: "Cotul de la Arnouva di mezzo" }, { s: 4105, nume: "Prin pădurea de zade" }, { s: 4335, nume: "Cotul de sub brazi" }, { s: 4490, nume: "Pe lângă trunchiuri" },
  { s: 4690, nume: "Prin tufișuri de arin" }, { s: 5000, nume: "Ultimele coturi" }, { s: 5205, nume: "Islazul de la Arnouvaz" }, { s: 5250, nume: "Parcarea" }, { s: 5275, nume: "Arnouvaz" },
];

/** Stânca la zi și bolovanii mari: [metrul, laterala, lungime, lățime, cât iese, „bloc” = o piatră dintr-o bucată, „plan” = față plecată pe spate] */
const AFLORIMENTE: Reteta["aflorimente"] = [
  [206, 5, 2, 1.5, 0.9, "bloc"], [293, 4.6, 2.6, 1.8, 1.5, "bloc"], [297, 3.6, 1.5, 1.1, 0.8, "bloc"], [313, 6, 4, 2, 1], [326, 4, 2.4, 1.4, 1, "bloc"], [333, 5, 4, 1.8, 1.4], [336, -1.8, 1.5, 1.1, 0.5, "bloc"], [352, 6, 1.7, 1.2, 0.9, "bloc"],
  // colții de deasupra potecii, după pod (108:35–108:45)
  [418, 6, 7, 3, 2.8], [430, 5, 9, 3.4, 3.4], [441, 4.4, 7, 3, 2.6], [452, 4, 4, 2, 1.6], [446, -2.8, 4.4, 2.6, 0.8, "bloc"], [455, 2.4, 1.6, 1.2, 0.7, "bloc"], [470, -4, 2.4, 1.4, 0.6, "bloc"],
  [768, 2.6, 1.3, 1, 0.6, "bloc"], [763, 5, 1.4, 1, 0.6, "bloc"], [930, 7, 1.8, 1.2, 0.7, "bloc"], [948, 9, 1.5, 1.1, 0.6, "bloc"], [1010, 4, 1.4, 1, 0.5, "bloc"], [1090, 3.4, 1.2, 0.9, 0.4, "bloc"],
  [1174, 3, 7, 2, 0.8, "plan", 0.9], [1296, 7, 12, 4, 2.4, "plan", 0.9], [1312, 5, 9, 3, 1.6, "plan", 0.9], [1330, 9, 7, 3, 1.4], [1553, 3, 9, 2.4, 0.6, "plan", 1.1],
  [1985, 5, 2, 1.5, 0.8, "bloc"], [2168, 4, 2.2, 1.6, 1.1, "bloc"], [2184, 5, 2, 1.5, 1, "bloc"], [2188, 3, 1.4, 1, 0.7, "bloc"], [2194, 7, 6, 2.4, 1.6],
  [3158, 2.6, 1.8, 1.3, 0.8, "bloc"], [3166, -2.4, 1.6, 1.2, 0.7, "bloc"], [3208, 9, 9, 4, 3], [3266, 8, 12, 4, 3], [3278, 6, 8, 3.4, 2.4], [3296, 8, 8, 3, 2.4], [3300, 3.4, 3, 1.6, 0.9, "bloc"],
  [3520, 5, 3, 1.4, 0.7, "bloc"], [3818, -1.8, 1.3, 1, 0.5, "bloc"], [3836, 2.6, 1.6, 1.1, 0.6, "bloc"], [3955, 3, 2.4, 1.8, 1.6, "bloc"], [5140, 3.2, 3, 2, 1.8, "bloc"], [5196, 7, 5, 4, 3.4, "bloc"], [5178, 5, 2.4, 1.8, 1.3, "bloc"], [5228, -14, 4, 3, 1.8, "bloc"], [5206, -11, 1.8, 1.4, 0.8, "bloc"],
];
const STANCI: Reteta["stanci"] = camp([
  [232, 285, -4, 5, 26, 0.2, 0.7], [290, 360, 1.2, 9, 30, 0.2, 0.9], [374, 386, -8, 8, 26, 0.3, 1.1], [396, 412, -8, 8, 30, 0.3, 1.2], [410, 465, -3, 8, 34, 0.2, 0.9], [505, 545, -5, 7, 22, 0.2, 0.7], [600, 720, 1, 8, 16, 0.2, 0.7], [745, 790, -7, 7, 18, 0.2, 0.7],
  [900, 1160, -8, 10, 26, 0.2, 0.6], [1280, 1340, -4, 9, 40, 0.2, 0.8], [1530, 1600, -3, 4, 16, 0.2, 0.6], [1950, 2000, -8, 9, 60, 0.2, 0.9], [2150, 2205, -9, 10, 70, 0.25, 1.1], [3148, 3212, -14, 22, 150, 0.2, 1], [3262, 3310, -12, 18, 90, 0.2, 1], [3435, 3465, -4, 6, 14, 0.2, 0.7], [3560, 3620, 1, 6, 12, 0.2, 0.7], [3800, 3880, -3, 6, 18, 0.2, 0.6], [5120, 5195, 1.2, 7, 20, 0.2, 0.9],
]);

/** Smirdar, afin și ienupăr pe balcon, apoi arini și mesteceni pe coborâre: [de la, până la, laterala de la, până la, câte, raza de la, până la, înălțimea față de rază] */
const TUFE: Reteta["tufe"] = ([
  [225, 262, 2, 9, 26, 0.7, 1.5, 1.1], [225, 262, -2, -9, 22, 0.6, 1.3, 1.1], [345, 380, 1.8, 8, 26, 0.5, 1.2, 0.9], [345, 372, -1.8, -7, 14, 0.5, 1.1, 0.9], [405, 460, 3, 9, 14, 0.4, 0.8, 0.6],
  [1030, 1290, 2.2, 14, 139.5, 0.44, 1.17, 0.44], [1040, 1290, -1.8, -9, 52.7, 0.44, 1.04, 0.4], [1345, 1480, 1.5, 12, 247, 0.62, 1.56, 0.52], [1360, 1480, -1.6, -9, 90, 0.5, 1.17, 0.44],
  [1480, 1720, 1.5, 14, 562, 0.62, 1.56, 0.48], [1480, 1720, -1.6, -9, 180, 0.5, 1.3, 0.44], [1720, 1960, 1.5, 14, 382, 0.5, 1.43, 0.48], [1720, 1960, -1.6, -10, 135, 0.5, 1.17, 0.4], [2000, 2150, 1.4, 12, 157, 0.5, 1.17, 0.44], [2210, 2290, 1.6, 12, 67, 0.5, 1.17, 0.44],
  [2290, 2640, 1.4, 15, 742, 0.56, 1.43, 0.48], [2290, 2640, -1.6, -10, 247, 0.5, 1.3, 0.44], [2555, 2620, 1.8, 6, 16, 0.9, 1.7, 1], [2640, 3000, 1.4, 15, 854, 0.56, 1.56, 0.5], [2640, 3000, -1.5, -11, 472, 0.5, 1.3, 0.44],
  [3040, 3150, 1.6, 12, 135, 0.5, 1.3, 0.44], [3215, 3265, 1.6, 9, 81, 0.62, 1.56, 0.56], [3215, 3262, -1.8, -8, 36, 0.62, 1.3, 0.56], [3345, 3440, 1.6, 8, 87, 0.6, 1.5, 1], [3350, 3420, -1.8, -7, 32, 0.6, 1.3, 1], [3450, 3650, 1.5, 13, 292, 0.5, 1.3, 0.44], [3480, 3650, -1.8, -8, 76, 0.5, 1.04, 0.4],
  [3650, 3900, 1.6, 13, 202, 0.5, 1.3, 0.44], [3700, 3900, -2, -8, 31, 0.5, 1.04, 0.4], [3935, 4110, 2, 10, 93, 0.5, 1.17, 0.48], [4190, 4380, 2, 10, 50, 0.4, 0.9, 0.6],
  // arinii și sălciile de pe coborâre, cât un om sau mai înalte
  [4560, 4690, 1.5, 8, 60, 0.6, 1.4, 1], [4640, 4900, 1.7, 9, 170, 0.9, 1.9, 1.15], [4650, 4900, -1.7, -8, 130, 0.7, 1.5, 1.05], [4900, 5060, 1.7, 9, 90, 0.8, 1.8, 1.1], [4900, 5060, -1.8, -8, 60, 0.6, 1.3, 1], [5060, 5140, 1.7, 8, 40, 0.7, 1.6, 1.05], [5140, 5190, 2.4, 9, 26, 0.6, 1.3, 1], [5060, 5190, -2.4, -9, 60, 0.7, 1.5, 1.1], [5226, 5270, -7, -13, 26, 0.8, 1.7, 1.1],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1), d = d0 + (d1 - d0) * sort() ** 1.7; return [s, +(Math.sign(d) * Math.max(Math.abs(d), r * 0.75 + 0.75)).toFixed(2), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }))
  .filter(([s, d]) => !["4672,2.38", "4676,4.18", "4677,1.87", "4683,8.72", "4682,6", "4667,-2.17", "4769,7.37", "4833,6.99", "4827,-1.71", "4824,-6.74", "4763,-7.87", "4829,-3.45", "4979,-4.17", "4971,-7.2", "4975,-1.92", "5093,-2.74", "5098,-6.6"].includes(`${s},${d}`)); // la coturi, tufele astea cădeau pe celălalt braț al potecii

const FETE: Reteta["fete"] = [
  [236, 282, -1.6, 1.8, "grohotis", 0.5], [366, 415, -14, 16, "grohotis", 0.9], [412, 460, 0.6, 2.4, "pamant", 0.4], [505, 545, -2, 3, "pamant", 0.45], [750, 775, -1.6, 3, "pamant", 0.4],
  [1160, 1192, 0.5, 2.4, "pamant", 0.45], [1286, 1340, -2.5, 9, "grohotis", 0.6], [1538, 1572, -0.5, 1, "neted", 0.8], [1955, 1998, -5, 7, "grohotis", 0.8], [2163, 2194, -10, 12, "grohotis", 0.75],
  [3160, 3204, -20, 26, "grohotis", 0.85], [3268, 3302, -14, 16, "grohotis", 0.8], [3312, 3345, 0.5, 2, "pamant", 0.35], [3910, 3945, 0.6, 1.8, "pamant", 0.45], [4212, 4240, -1.5, 3, "pamant", 0.4], [5205, 5240, -6, 1, "pamant", 0.35],
];

const sectiunea: Reteta = {
  id: "utmb-18", nume: "UTMB 18: Rifugio Bonatti – Arnouvaz", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 18",
  sensuri: [
    { nume: "Spre Arnouvaz", verb: "Spre Arnouvaz", bucata: "De la Rifugio Bonatti la Arnouvaz", capat: "Ai ajuns la Arnouvaz", rest: "Aici se termină secțiunea 18." },
    { nume: "Spre Rifugio Bonatti", verb: "Spre Rifugio Bonatti", bucata: "De la Arnouvaz la Rifugio Bonatti", capat: "Ai ajuns la Rifugio Bonatti", rest: "Aici începe secțiunea 18." },
  ],
  video: "https://youtu.be/P8sFOSV_bqQ", autor: "Trail With Ben", lungime: 5275, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, granit: [-500, -900, 325, 800], neaPoza: [650, 0.36, 1.2], zareDinPoza: 0.9, jnepeni: 330, sist: true, lespezi: 0.42, inierbat: 0.35, tufeVerzi: true, vreme: { toamna: 0, nori: 0, senin: 1 },
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 0.75, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, pamantTon: [0.63, 0.57, 0.485], foioase: 320,
  ancore: ANCORE, bucati: BUCATI, drumuri: [], locuri: LOCURI,
  // podul de piatră și scânduri peste torentul Malatra
  punti: [[384, 404, 1.9, 0, "lemn"]], rauRupt: [0.3, 2.4, 0.42, 0.55, 0.25, 0.45, 5],
  curti: [[5246, 5330, -5, 9, "pietris"]],
  imprejmuiri: [[466, 700, -1.9, 0.8, "sarma"], [712, 737, 4.4, 1.9, "zid"], [752, 766, 2.6, 0.7, "beton"], [3846, 3862, 2.8, 0.9, "zid"], [5221, 5231, 2.4, 1.1, "lemn"], [5222, 5233, -2.4, 1.1, "lemn"]],
  // refugiul, casele de la Malatra, șirul lung de la Arnouvaz și Arnouva di mezzo: toate de piatră, cu lespezi pe acoperiș
  caseAltfel: Array.from({ length: 16 }, (_, i) => i === 8 ? [i, { fel: -1 }] : [i, { etaje: i === 0 || i === 12 ? 2 : 1, pereti: "piatra", acoperis: "ardezie" }]),
  casePuse: [[-13, -15.5, 24, 13, 2, "lemn", 0], [3872, 7.4, 6.4, 4.4, 1, "piatra", 0]],
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE,
  marcaje: [], stalpi: [[449, -2.6, [["Rifugio Bonatti", "", 180], ["Arnouvaz", "", 0]]], [5233, 2.6, [["Rifugio Bonatti", "", 180], ["Grand Col Ferret", "", 0]]]],
  pereti: [],
  arbori: [[240, 4, 6], [246, 6, 8], [252, 4.4, 7], [258, 7, 9], [262, 4, 6], [244, -4, 6], [250, -3.4, 5], [256, -5, 6], [352, 7, 9], [360, 6, 10], [366, 8, 9], [349, -4, 6], [362, -5, 7], [1386, -4, 7], [1398, -6, 8], [1410, -5, 6], [1392, 7, 8], [1424, -8, 9], [1436, -6, 9], [1452, 6, 8], [1460, 9, 10], [1475, -4, 6], [1545, 3, 6], [1700, 3.2, 9], [2600, 4, 9], [2830, 3, 7], [2965, -4, 11], [2975, -5, 12], [2984, 5, 11], [2992, -3.4, 10], [3000, 6, 9], [3252, 3.4, 9], [3630, 5, 10], [3636, 6, 9], [4352, 4, 13], [4356, 6, 14], [4531, -4.2, 13], [4498, -6, 11], [4508, -7, 12], [4516, -5.4, 11], [4523, -7, 12], [5128, 3, 11], [5150, 3, 10]],
  codru: [[4105, 4185, 7], [4488, 4545, 2]], sus: [],
  fete: FETE,
  plante: [[775, 830, "brusture", 3, -5, -0.8], [745, 830, "brusture", 1.2, 1, 6], [2560, 2620, "brusture", 1, 1, 4], [3370, 3440, "brusture", 1.2, 1, 5], [4650, 5140, "brusture", 1.6, 0.8, 5], [4650, 5140, "zburatoare", 0.6, -6, 6], [5180, 5245, "brusture", 3, 1.5, 8], [2660, 2800, "zburatoare", 0.3, 1, 5]],
  fiare: [], scari: [], busteni: [[5190, 4, 40, 4, 0.2]], cioturi: [], radacini: [[4515, 4540, 6]],
  iarba: [[-40, 232, 0.4, 0.7, 0.05], [232, 400, 0.5, 0.6, 0.1], [400, 760, 0.45, 0.9, 0.45], [760, 1160, 0.6, 0.9, 0.35], [1160, 1360, 0.5, 1, 0.3], [1360, 1960, 0.42, 0.5, 0.05], [1960, 2300, 0.42, 0.5, 0.1], [2300, 3150, 0.42, 0.5, 0.08], [3150, 3480, 0.45, 0.7, 0.2], [3480, 3940, 0.42, 0.6, 0.1], [3940, 4640, 0.48, 0.7, 0.1], [4640, 5195, 0.85, 0.7, 0.35], [5195, 5330, 0.25, 0.2, 0.05]],
};
export default sectiunea;
