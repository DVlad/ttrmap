// UTMB, secțiunea 26: La Giète – Trient. Metrii sunt de la La Giète (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[5400, -504], [5500, -302], [5600, 0], [5700, 318], [5800, 637], [5900, 849], [6000, 1274], [6100, 1593], [6200, 1805], [6300, 2124], [6400, 2337], [6500, 2655], [6600, 2974], [6700, 3267], [6800, 3560], [6900, 3755], [7000, 3950], [7100, 4048], [7200, 4341], [7300, 4536], [7400, 4829], [7500, 5195]];
const BUCATI: Reteta["bucati"] = [
  // path
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // secondary asphalt La Forclaz
  { de: 2970, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track fine_gravel  hiking
  { de: 2977, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path compacted  hiking
  { de: 3048, lat: 1, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path ground  mountain_hiking
  { de: 3257, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // steps
  { de: 3743, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track   mountain_hiking
  { de: 3755, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 3917, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track   mountain_hiking
  { de: 4107, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // secondary asphalt Route de la Forclaz
  { de: 4647, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // service
  { de: 4686, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // residential  Betty
  { de: 4760, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[2970, 2977, 6, "asfalt"], [4647, 4686, 6, "asfalt"], [4760, 4869, 4, "asfalt"]];
// poduri pe hartă: 3257–3264  ground; 3313–3314  wood; 3727–3743  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "La Giète" }, { s: 4829, nume: "Trient" }];

const sectiunea: Reteta = {
  id: "utmb-26", nume: "UTMB 26: La Giète – Trient", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 26",
  sensuri: [
    { nume: "Spre Trient", verb: "Spre Trient", bucata: "De la La Giète la Trient", capat: "Ai ajuns la Trient", rest: "Aici se termină secțiunea 26." },
    { nume: "Spre La Giète", verb: "Spre La Giète", bucata: "De la Trient la La Giète", capat: "Ai ajuns la La Giète", rest: "Aici începe secțiunea 26." },
  ],
  video: "https://youtu.be/9klxOKLcuQw", autor: "Trail With Ben", lungime: 4829, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
