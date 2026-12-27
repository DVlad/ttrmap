// UTMB, secțiunea 09: Croix du Bonhomme – Les Chapieux. Metrii sunt de la Croix du Bonhomme (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[20160, -535], [20420, -255], [20550, 45], [20680, 425], [20810, 805], [20940, 1105], [21070, 1485], [21200, 1865], [21330, 2165], [21460, 2645], [21590, 2925], [21720, 3305], [21850, 3625], [21980, 4005], [22110, 4365], [22240, 4745], [22370, 5045], [22500, 5525]];
const BUCATI: Reteta["bucati"] = [
  // path
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 3642, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 3923, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 4647, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 4697, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // unclassified asphalt
  { de: 4982, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path
  { de: 5021, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 5061, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // service
  { de: 5197, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // service asphalt
  { de: 5208, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // footway asphalt
  { de: 5281, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // unclassified asphalt
  { de: 5291, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[4982, 5021, 4, "asfalt"], [5208, 5281, 4, "asfalt"], [5281, 5291, 1.8, "asfalt"], [5291, 5326, 4, "asfalt"]];
// poduri pe hartă: 3628–3639  ; 3892–3897  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Croix du Bonhomme" }, { s: 5286, nume: "Les Chapieux" }];

const sectiunea: Reteta = {
  id: "utmb-09", nume: "UTMB 9: Croix du Bonhomme – Les Chapieux", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 9",
  sensuri: [
    { nume: "Spre Les Chapieux", verb: "Spre Les Chapieux", bucata: "De la Croix du Bonhomme la Les Chapieux", capat: "Ai ajuns la Les Chapieux", rest: "Aici se termină secțiunea 9." },
    { nume: "Spre Croix du Bonhomme", verb: "Spre Croix du Bonhomme", bucata: "De la Les Chapieux la Croix du Bonhomme", capat: "Ai ajuns la Croix du Bonhomme", rest: "Aici începe secțiunea 9." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 5286, privire: [0, 0, 0], motor: 2, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
