// UTMB, secțiunea 10: Les Chapieux – Les Mottets. Metrii sunt de la Les Chapieux (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[22240, -541], [22370, -241], [22500, 239], [22760, 919], [23020, 1499], [23280, 2079], [23410, 2479], [23670, 2859], [23930, 3339], [24190, 3639], [24450, 4079], [24710, 4779], [24840, 5079], [24970, 5379], [25230, 6039], [25490, 6719], [25700, 6999]];
const BUCATI: Reteta["bucati"] = [
  // service asphalt
  { de: -40, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // footway asphalt
  { de: -5, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // unclassified asphalt
  { de: 5, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // unclassified wood
  { de: 154, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // unclassified asphalt Route de la Ville des Glaciers
  { de: 167, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path
  { de: 318, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // unclassified asphalt Route de la Ville des Glaciers
  { de: 410, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path
  { de: 444, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // unclassified asphalt Route de la Ville des Glaciers
  { de: 536, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // unclassified wood Route de la Ville des Glaciers
  { de: 4445, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // unclassified asphalt Route de la Ville des Glaciers
  { de: 4459, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track
  { de: 4751, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path   mountain_hiking
  { de: 6151, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 6467, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, -5, 4, "asfalt"], [-5, 5, 1.8, "asfalt"], [5, 154, 4, "asfalt"], [167, 318, 4, "asfalt"], [410, 444, 4, "asfalt"], [536, 4445, 4, "asfalt"], [4459, 4751, 4, "asfalt"]];
// poduri pe hartă: 154–167  wood; 4445–4459 Route de la Ville des Glaciers wood; 4979–4990  ; 6224–6237  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Les Chapieux" }, { s: 6534, nume: "Les Mottets" }];

const sectiunea: Reteta = {
  id: "utmb-10", nume: "UTMB 10: Les Chapieux – Les Mottets", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 10",
  sensuri: [
    { nume: "Spre Les Mottets", verb: "Spre Les Mottets", bucata: "De la Les Chapieux la Les Mottets", capat: "Ai ajuns la Les Mottets", rest: "Aici se termină secțiunea 10." },
    { nume: "Spre Les Chapieux", verb: "Spre Les Chapieux", bucata: "De la Les Mottets la Les Chapieux", capat: "Ai ajuns la Les Chapieux", rest: "Aici începe secțiunea 10." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 6534, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
