// UTMB, secțiunea 05: Bionnay – Les Contamines. Metrii sunt de la Bionnay (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[10573, 0], [10620, 100], [10656, 235], [10704, 400], [10752, 555], [10788, 665], [10824, 780], [10848, 850], [10884, 920], [10920, 1030], [10944, 1105], [10980, 1205], [11040, 1350], [11160, 1590], [11272, 1797], [11326, 1955], [11460, 2235], [11532, 2375], [11604, 2632], [11652, 2765], [11742, 2925], [11800, 3020], [11832, 3105], [11850, 3150], [11975, 3376], [11998, 3470], [12016, 3610], [12038, 3670], [12076, 3790], [12168, 4125], [12186, 4190], [12226, 4305], [12232, 4328], [12400, 4800], [12492, 4935], [12600, 5080], [12720, 5240], [12785, 5322], [12908, 5516], [12934, 5566], [12950, 5606], [12989, 5738]];
const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 1.3, pietris: 0.16, bolovani: 0.15, stanca: 0, mal: 0.5 }, // ultimii copaci de deasupra Bionnay-ului
  { de: 16, lat: 0.6, pietris: 0.06, bolovani: 0, stanca: 0, mal: 0.1 }, // fir prin fâneață
  { de: 108, lat: 2.2, pietris: 0.32, bolovani: 0.05, stanca: 0, mal: 0.2 },
  { de: 238, lat: 2.4, pietris: 0.15, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.55 },
  { de: 400, lat: 4, pietris: 0.43, bolovani: 0.05, stanca: 0, mal: 0.1 },
  { de: 650, lat: 2.6, pietris: 0.38, bolovani: 0.05, stanca: 0, mal: 0.05, verde: 0.45 }, // drum de câmp cu două făgașe
  { de: 1100, lat: 3.2, pietris: 0.45, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 1140, lat: 3.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 1797, lat: 2.4, pietris: 0.27, bolovani: 0.1, stanca: 0, mal: 0.3, verde: 0.35 },
  { de: 1880, lat: 2.2, pietris: 0.27, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 1950, lat: 0.7, pietris: 0.06, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 1985, lat: 1.1, pietris: 0.09, bolovani: 0.05, stanca: 0, mal: 0.3 },
  { de: 2030, lat: 0.65, pietris: 0.06, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 2385, lat: 1.8, pietris: 0.06, bolovani: 0, stanca: 0, mal: 0.05, verde: 0.6 },
  { de: 2590, lat: 1.7, pietris: 0.23, bolovani: 0.1, stanca: 0, mal: 0.4 },
  { de: 2655, lat: 0.9, pietris: 0.12, bolovani: 0, stanca: 0, mal: 0.2 },
  { de: 2735, lat: 2, pietris: 0.06, bolovani: 0.05, stanca: 0, mal: 0.6 }, // pământ bătut, cu rădăcini
  { de: 2805, lat: 1, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.3 },
  { de: 2885, lat: 1.7, pietris: 0.36, bolovani: 0.1, stanca: 0, mal: 0.2 },
  { de: 2932, lat: 3.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 3060, lat: 3.6, pietris: 0.43, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 3098, lat: 1.7, pietris: 0.09, bolovani: 0.05, stanca: 0, mal: 0.3 },
  { de: 3155, lat: 1.5, pietris: 0.16, bolovani: 0.15, stanca: 0, mal: 0.6 }, // pe versantul împădurit
  { de: 3374, lat: 0.65, pietris: 0.06, bolovani: 0, stanca: 0, mal: 0.05 },
  { de: 3570, lat: 1.1, pietris: 0.12, bolovani: 0.05, stanca: 0, mal: 0.3 },
  { de: 3619, lat: 3, pietris: 0.45, bolovani: 0.15, stanca: 0, mal: 0.4 },
  { de: 3672, lat: 3.2, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 4188, lat: 6.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 4326, lat: 1.3, pietris: 0.12, bolovani: 0.05, stanca: 0, mal: 0.3 }, // poteca de pe malul drept al apei
  { de: 4420, lat: 2.6, pietris: 0.38, bolovani: 0.2, stanca: 0, mal: 0.3 },
  { de: 4805, lat: 1.3, pietris: 0.41, bolovani: 0.35, stanca: 0, mal: 0.4 },
  { de: 4905, lat: 1.3, pietris: 0.2, bolovani: 0.15, stanca: 0, mal: 0.4 },
  { de: 5190, lat: 0.8, pietris: 0.09, bolovani: 0.05, stanca: 0, mal: 0.3 },
  { de: 5270, lat: 2, pietris: 0.2, bolovani: 0.05, stanca: 0, mal: 0.3, verde: 0.3 },
  { de: 5322, lat: 2, pietris: 0.36, bolovani: 0.15, stanca: 0, mal: 0.4 },
  { de: 5522, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 5562, lat: 2, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  { de: 5590, lat: 7, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 }, // strada mare, la fel la capăt ca la începutul lui utmb-06
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[1134, 1797, 3.6, "asfalt"], [2932, 3018, 3.4, "asfalt"], [3030, 3062, 3.4, "asfalt"], [3666, 4188, 3.3, "asfalt"], [4182, 4326, 6.8, "asfalt"], [5517, 5558, 4, "asfalt"], [5583, 5778, 7.2, "asfalt"]];
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Bionnay" }, { s: 3040, nume: "Casele de la podeț" }, { s: 3700, nume: "Cătunul din fânețe" }, { s: 4305, nume: "Podul peste Bon Nant" }, { s: 5520, nume: "Parcarea din Les Contamines" }, { s: 5738, nume: "Les Contamines" }];

/** unde drumul trece prin pădure: [de la, până la, câți arbori la 10 m] */
const PADURI: Reteta["codru"] = [[-40, 14, 4], [1330, 1795, 3], [1800, 1945, 4], [1988, 2026, 4], [2592, 2650, 4], [2740, 2885, 4], [3158, 3368, 4], [4332, 4420, 4], [4420, 4800, 2], [4800, 4900, 2], [4900, 5190, 4], [5190, 5275, 2], [5275, 5510, 4]];
/** Lăstărișul de pe marginea drumului (aluni, arțari, frasini tineri), des în film și prea mic pentru harta coroanelor. */
const LASTARI: Reteta["arbori"] = [...PADURI, [110, 236, 3], [462, 520, 1], [2886, 2930, 3], [4050, 4112, 4]].flatMap(([a, b]) => Array.from({ length: Math.floor((b! - a!) / 5) }, (_, i): Reteta["arbori"][number] => { const q = Math.abs(Math.sin((a! + i) * 12.9898) * 43758.5453) % 1, h = 2.4 + 2.6 * q; return [a! + i * 5 + 3 * q, (i % 2 ? 1 : -1) * (2.6 + 0.45 * h + 2.4 * ((q * 7) % 1)), h]; }));

const sectiunea: Reteta = {
  id: "utmb-05", nume: "UTMB 5: Bionnay – Les Contamines", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 5",
  sensuri: [
    { nume: "Spre Les Contamines", verb: "Spre Les Contamines", bucata: "De la Bionnay la Les Contamines", capat: "Ai ajuns la Les Contamines", rest: "Aici se termină secțiunea 5." },
    { nume: "Spre Bionnay", verb: "Spre Bionnay", bucata: "De la Les Contamines la Bionnay", capat: "Ai ajuns la Bionnay", rest: "Aici începe secțiunea 5." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 5738, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  inierbat: 0.4, lumina: { piatra: 1.1, straturi: 0.6, pietris: 0.85, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e, padure: 1.35 },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  // muntele e pe dreapta până la podul peste Bon Nant, apoi pe stânga
  sus: [[-60, 4326, -1], [4326, 5790, 1]],
  punti: [[3018, 3030, 3.4, 0, "lemn"], [3605, 3619, 1.5, 0, "lemn"], [4297, 4321, 8, 0, "asfalt"]],
  linii: [[4192, 4320, 0, true], [4192, 4320, -3, false], [5604, 5778, 0, true], [5612, 5778, -3.4, false]],
  curti: [[4194, 4245, 3.4, 9, "pietris"], [5524, 5538, -7, 2, "asfalt"], [5538, 5556, -30, 1.8, "asfalt"], [5604, 5678, 3.6, 7.5, "asfalt"], [5678, 5778, 3.6, 5, "asfalt"], [5604, 5778, -6.3, -3.6, "asfalt"]],
  imprejmuiri: [
    [448, 496, 4, 1, "lemn"], [625, 665, -3.6, 1.7, "viu"], [1228, 1262, -3.4, 0.9, "lemn"], [1275, 1292, -4.5, 1.6, "metal"],
    [2680, 2790, 1.9, 0.9, "sarma"], [2944, 2968, 3, 1.4, "zid"], [2968, 3002, -3, 1.2, "viu"], [3034, 3060, -3, 1.3, "viu"], [3070, 3092, 6, 1.2, "zid"], [3103, 3130, 2.4, 2.3, "zid"],
    [3697, 3718, 2.6, 1.7, "beton"], [3712, 3726, -2.6, 1.6, "viu"], [3796, 3812, -2.8, 1.8, "viu"], [5326, 5512, 1.5, 0.95, "lemn"], [4112, 4136, 2.4, 1.05, "metal"], [4112, 4136, -2.4, 1.05, "metal"], [5740, 5778, -7.2, 1.3, "viu"],
  ],
  felinare: [[5762, 5765, 45, -6.6]],
  casePuse: [
    // casele de la podeț (3020–3130)
    [3044, 10, 9, 7, 1, "lemn"], [3062, 19, 12, 9, 2, "alb"], [3088, 10, 9, 8, 2, "lemn"], [3108, -8, 14, 8, 1, "lemn"], [3118, 13, 12, 9, 2, "lemn"],
    // gospodăria de deasupra fâneței și zidul de piatră de lângă punte
    [3535, 30, 14, 9, 1, "alb"], [3590, 7, 9, 7, 1, "piatra"],
    // cătunul din fânețe
    [3672, 15, 12, 8, 1, "lemn"], [3698, -7, 11, 8, 1, "lemn"], [3690, 9.5, 9, 8, 2, "crem"], [3712, 11, 12, 9, 2, "lemn"], [3731, 8, 11, 9, 2, "piatra"], [3738, -10, 9, 6, 1, "lemn"], [3745, 9, 9, 8, 2, "gri"], [3754, -5.5, 9, 5, 1, "lemn"], [3762, 10, 13, 10, 3, "crem"], [3776, -10, 9, 9, 2, "lemn"], [3789, -7, 10, 8, 2, "lemn"], [3806, 34, 14, 9, 2, "lemn"],
    // atelierele de lemn de la șosea și casa de dincolo de pod
    [4212, -15, 22, 8, 1, "lemn"], [4240, -10, 13, 7, 1, "lemn"], [4214, 24, 16, 9, 1, "lemn"], [4236, 21, 13, 10, 2, "lemn"], [4262, 17, 13, 10, 2, "crem"], [4320, -21, 13, 11, 3, "alb"],
  ],
  caseAltfel: [ // cele din jurul bisericii, la fel ca în utmb-06
    [13, { etaje: 1, pereti: "lemn" }], [18, { etaje: 3, pereti: "crem", acoperis: "maro" }], [24, { etaje: 1, pereti: "lemn", acoperis: "ardezie" }], [28, { etaje: 3, pereti: "lemn", acoperis: "maro", fel: 0 }], [29, { etaje: 1, pereti: "piatra" }], [34, { fel: -1 }], [44, { etaje: 3, pereti: "lemn", acoperis: "maro" }],
    [52, { etaje: 2, pereti: "crem", acoperis: "maro" }], [60, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [65, { pereti: "piatra", acoperis: "ardezie" }], [70, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [74, { fel: -1 }], [82, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [86, { etaje: 2, pereti: "lemn", acoperis: "maro" }],
    [87, { etaje: 1, fel: 5, acoperis: "maro" }], [88, { fel: 5 }], [90, { etaje: 1, pereti: "lemn" }], [92, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [93, { fel: 5, acoperis: "maro" }], [95, { etaje: 1, pereti: "lemn" }], [101, { fel: 5, acoperis: "maro" }],
    [103, { etaje: 2, pereti: "lemn", acoperis: "tabla" }], [111, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [112, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [118, { etaje: 2, pereti: "piatra", acoperis: "maro" }], [119, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [120, { etaje: 3, pereti: "lemn", acoperis: "maro", fel: 0 }],
  ],
  lanturi: [], periculoase: [], hauri: [], stanci: [[1372, 3.6, 2.4, 3.4, 5, 0.8, "muschi"], [1378, 3.9, 2.6, 4.4, 5, 0.8, "muschi"]], marcaje: [], pereti: [],
  stalpi: [[1799, -2.2, [["Les Contamines", "", 0], ["Bionnay", "", 180]]], [3013, 3, [["Les Contamines", "", 0], ["Bionnay", "", 180]]], [5272, 2, [["Les Contamines", "", 0]]], [5519, -2.6, [["Bionnay", "", 180], ["Les Contamines", "", 0]]]],
  arbori: LASTARI, codru: PADURI,
  fete: PADURI.map(([a, b]) => [a, b, -23, 23, "iarba", 0.85]), plante: PADURI.flatMap(([a, b]): Reteta["plante"] => [[a, b, "brusture", 3, 0.8, 5], [a, b, "brusture", 3, -5, -0.8], [a, b, "feriga", 2.5, 1.2, 9], [a, b, "feriga", 2.5, -9, -1.2]]), fiare: [], scari: [[5562, 5582]], busteni: [], cioturi: [], radacini: [[2735, 2800, 26]],
  iarba: [[18, 108, 1.3, 0.6, 0.6], [240, 390, 0.8, 0.2, 0.2], [400, 650, 0.6, 0.1, 0.1], [650, 1138, 0.5, 0.1, 0], [1950, 2385, 0.6, 0.1, 0.1], [2385, 2590, 1, 0.2, 0.2], [3374, 3570, 0.45, 0.1, 0], [3672, 4326, 0.5, 0.1, 0.1], [5515, 5778, 0.4, 0, 0]],
};
export default sectiunea;
