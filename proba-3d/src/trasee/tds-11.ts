// TDS, secțiunea 11: Fort de la Platte – Passeur de Pralognan. Metrii sunt de la Fort de la Platte (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul (+ spre munte, − spre vale).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[30000, -595], [30120, -497], [30240, -399], [30360, -300], [30480, -202], [30600, -99], [30720, 79], [30840, 338], [30960, 452], [31080, 548], [31200, 726], [31320, 825], [31440, 1016], [31560, 1204], [31680, 1395], [31800, 1658], [31920, 1786], [32040, 2076], [32160, 2276], [32280, 2473], [32400, 2658], [32520, 2858], [32640, 3059], [32760, 3202], [32880, 3371], [33000, 3557], [33120, 3712], [33240, 3921], [33360, 4128], [33480, 4269], [33600, 4457], [33720, 4695], [33840, 4791], [33960, 4939], [34080, 5042], [34200, 5156], [34320, 5239], [34440, 5378], [34560, 5489], [34680, 5609], [34800, 5728], [34920, 5889], [35040, 5980], [35280, 6135], [35400, 6264], [35520, 6357], [35640, 6465], [35760, 6615]];
/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 110, -1], [110, 138, 1], [138, 230, -1], [230, 254, 1], [254, 704, -1], [704, 816, 1], [816, 850, -1], [850, 998, 1], [998, 1018, -1], [1018, 1102, 1], [1102, 1232, -1], [1232, 1292, 1], [1292, 1336, -1], [1336, 2472, 1], [2472, 2624, -1], [2624, 2674, 1], [2674, 2958, -1], [2958, 3036, 1], [3036, 3104, -1], [3104, 3230, 1], [3230, 3252, -1], [3252, 3266, 1], [3266, 3606, -1], [3606, 3688, 1], [3688, 3842, -1], [3842, 3872, 1], [3872, 4044, -1], [4044, 4272, 1], [4272, 4322, -1], [4322, 4812, 1], [4812, 4832, -1], [4832, 4862, 1], [4862, 4972, -1], [4972, 5116, 1], [5116, 5130, -1], [5130, 5238, 1], [5238, 5258, -1], [5258, 5552, 1], [5552, 5570, -1], [5570, 5728, 1], [5728, 5798, -1], [5798, 6122, 1], [6122, 6194, -1], [6194, 6209, 1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s < b)?.[2] ?? 1, pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 0.4, pietris: 0.05, bolovani: 0.05, stanca: 0, mal: 0.15, verde: 0.3 }, // pe sub zidul fortului
  { de: 50, lat: 2.6, pietris: 0.6, bolovani: 0.1, stanca: 0, mal: 0.1 }, // drumul de la fort
  { de: 150, lat: 0.6, pietris: 0.15, bolovani: 0.1, stanca: 0, mal: 0.3 },
  { de: 840, lat: 2.4, pietris: 0.55, bolovani: 0.12, stanca: 0, mal: 0.2 }, // drumul de pășune
  { de: 1000, lat: 0.8, pietris: 0.2, bolovani: 0.15, stanca: 0, mal: 0.3 },
  { de: 3120, lat: 0.7, pietris: 0.3, bolovani: 0.35, stanca: 0.1, mal: 0.4 },
  { de: 3400, lat: 0.6, pietris: 0.15, bolovani: 0.2, stanca: 0, mal: 0.3 },
  { de: 5150, lat: 0.6, pietris: 0.35, bolovani: 0.3, stanca: 0, mal: 0.3 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: 3940–3960  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Fort de la Platte" }, { s: 1000, nume: "Umărul de deasupra pădurii" }, { s: 2480, nume: "Ruisseau des Vieilles" }, { s: 3300, nume: "Col de Forclaz" }, { s: 3950, nume: "Lac Esola" }, { s: 4568, nume: "Le Charbonnet" }, { s: 6120, nume: "Passeur de Pralognan" }];

const sectiunea: Reteta = {
  id: "tds-11", nume: "TDS 11: Fort de la Platte – Passeur de Pralognan", descriere: "Traseul cursei TDS, secțiunea 11",
  sensuri: [
    { nume: "Spre Passeur de Pralognan", verb: "Spre Passeur de Pralognan", bucata: "De la Fort de la Platte la Passeur de Pralognan", capat: "Ai ajuns la Passeur de Pralognan", rest: "Aici se termină secțiunea 11." },
    { nume: "Spre Fort de la Platte", verb: "Spre Fort de la Platte", bucata: "De la Passeur de Pralognan la Fort de la Platte", capat: "Ai ajuns la Fort de la Platte", rest: "Aici începe secțiunea 11." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 6160, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, inierbat: 0.4, ziduriInLung: true,
  vreme: { toamna: 0, nori: 0, senin: 1 }, pamantTon: [0.82, 0.83, 0.8],
  // zidul fortului și cazarma, ca la capătul secțiunii 10
  imprejmuiri: [[-28, 40, pe(20, -4.6), 6, "zid"]],
  caseAltfel: [[0, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], ...[1, 2, 3, 4, 5, 6, 7, 8].map((n): [number, { etaje: 1; pereti: "piatra"; acoperis: "ardezie" }] => [n, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }]), [9, { fel: -1 }]],
  // Lac Esola, după poza aeriană
  lacuri: [[-1128, -378, 48, 30], [-1088, -402, 40, 22], [-1060, -416, 22, 11]],
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], tufe: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: SUS,
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [[-40, 1000, 0.7, 0.5, 0.2], [1000, 3300, 0.5, 0.5, 0.15], [3300, 4800, 0.45, 0.5, 0.1], [4800, 6300, 0.35, 0.4, 0.05]],
};
export default sectiunea;
