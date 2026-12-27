// UTMB, secțiunea 02: Les Houches – Col de Voza. Metrii sunt de la Les Houches (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[2459, -248], [2569, 32], [2700, 512], [2820, 852], [2880, 912], [3000, 1192], [3180, 1372], [3300, 1572], [3420, 1752], [3600, 2132], [3780, 2412], [3960, 2792], [4140, 2992], [4320, 3192], [4500, 3472], [4680, 3672], [4860, 3852], [5040, 4072], [5220, 4272], [5400, 4552], [5580, 4852], [5760, 5152], [5859, 5352], [6030, 5552], [6210, 5852]];
const BUCATI: Reteta["bucati"] = [
  // tertiary asphalt Rue de l'Église
  { de: -40, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // service asphalt Chemin du Bonnet
  { de: 903, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track
  { de: 990, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // track compacted
  { de: 1259, lat: 2.0, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path ground Saucette
  { de: 1350, lat: 2.0, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track  Chemin du Bonnet
  { de: 1652, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // service  Chemin du Bonnet
  { de: 1810, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // unclassified  Route du Col de Voza
  { de: 1849, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path ground Saucette
  { de: 1950, lat: 2.0, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track compacted
  { de: 2421, lat: 2.0, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path ground Alpage Respect hiking
  { de: 2433, lat: 2.0, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path
  { de: 2461, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path ground
  { de: 2506, lat: 2.0, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 2525, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 2541, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path ground
  { de: 2570, lat: 2.0, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track compacted
  { de: 2589, lat: 2.0, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // track fine_gravel
  { de: 2601, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, 903, 5.5, "asfalt"], [903, 990, 4, "asfalt"], [1849, 1950, 4, "asfalt"]];
// poduri pe hartă: 250–261  asphalt; 730–773  asphalt
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Les Houches" }, { s: 5465, nume: "Col de Voza" }];

const sectiunea: Reteta = {
  id: "utmb-02", nume: "UTMB 2: Les Houches – Col de Voza", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 2",
  sensuri: [
    { nume: "Spre Col de Voza", verb: "Spre Col de Voza", bucata: "De la Les Houches la Col de Voza", capat: "Ai ajuns la Col de Voza", rest: "Aici se termină secțiunea 2." },
    { nume: "Spre Les Houches", verb: "Spre Les Houches", bucata: "De la Col de Voza la Les Houches", capat: "Ai ajuns la Les Houches", rest: "Aici începe secțiunea 2." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 5465, privire: [0, 0, 0], motor: 2, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
