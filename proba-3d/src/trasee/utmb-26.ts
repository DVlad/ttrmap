// UTMB, secțiunea 26: La Giète – Trient. Metrii sunt de la La Giète (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[5300, -589], [5400, -388], [5500, -186], [5600, 0], [5700, 202], [5800, 521], [5900, 733], [6000, 1158], [6100, 1477], [6200, 1689], [6300, 2008], [6400, 2221], [6500, 2539], [6600, 2858], [6700, 3151], [6800, 3444], [6900, 3639], [7000, 3834], [7100, 3932], [7200, 4225], [7300, 4420], [7400, 4713], [7500, 5079]];
const BUCATI: Reteta["bucati"] = [
  // path   mountain_hiking
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // secondary asphalt La Forclaz
  { de: 2854, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track fine_gravel  hiking
  { de: 2861, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path compacted  hiking
  { de: 2932, lat: 1, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path ground  mountain_hiking
  { de: 3141, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // steps
  { de: 3627, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track   mountain_hiking
  { de: 3639, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 3801, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track   mountain_hiking
  { de: 3991, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // secondary asphalt Route de la Forclaz
  { de: 4531, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // service
  { de: 4570, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // residential  Betty
  { de: 4644, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[2854, 2861, 6, "asfalt"], [4531, 4570, 6, "asfalt"], [4644, 4753, 4, "asfalt"]];
// poduri pe hartă: 3141–3148  ground; 3197–3198  wood; 3611–3627  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "La Giète" }, { s: 4713, nume: "Trient" }];

const sectiunea: Reteta = {
  id: "utmb-26", nume: "UTMB 26: La Giète – Trient", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 26",
  sensuri: [
    { nume: "Spre Trient", verb: "Spre Trient", bucata: "De la La Giète la Trient", capat: "Ai ajuns la Trient", rest: "Aici se termină secțiunea 26." },
    { nume: "Spre La Giète", verb: "Spre La Giète", bucata: "De la Trient la La Giète", capat: "Ai ajuns la La Giète", rest: "Aici începe secțiunea 26." },
  ],
  video: "https://youtu.be/9klxOKLcuQw", autor: "Trail With Ben", lungime: 4713, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
