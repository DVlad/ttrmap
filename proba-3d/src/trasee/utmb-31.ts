// UTMB, secțiunea 31: La Flégère – Chamonix. Metrii sunt de la La Flégère (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[19500, -582], [19600, -485], [19700, -291], [19800, -194], [19900, 0], [20000, 95], [20100, 380], [20200, 666], [20300, 951], [20400, 1236], [20500, 1426], [20600, 1616], [20700, 1901], [20800, 2091], [20900, 2281], [21000, 2471], [21100, 2661], [21200, 2946], [21300, 3232], [21400, 3517], [21500, 3802], [21600, 4087], [21700, 4372], [21800, 4752], [21900, 5037], [22000, 5322], [22100, 5607], [22200, 5987], [22300, 6273], [22400, 6558]];
const BUCATI: Reteta["bucati"] = [
  // track gravel  mountain_hiking
  { de: -40, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path unpaved  mountain_hiking
  { de: 37, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // steps ground
  { de: 72, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path ground
  { de: 77, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track   mountain_hiking
  { de: 154, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 746, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track   mountain_hiking
  { de: 814, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path ground  mountain_hiking
  { de: 1722, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track ground  mountain_hiking
  { de: 3377, lat: 2.0, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // track   mountain_hiking
  { de: 4089, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path ground  mountain_hiking
  { de: 4539, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track   mountain_hiking
  { de: 4593, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // unclassified  Chemin de la Floriaz
  { de: 5329, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // tertiary asphalt Route des Nants
  { de: 5411, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path grass Passage de l'Oratoire hiking
  { de: 5489, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // unclassified asphalt Rue Mummery
  { de: 5765, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path
  { de: 5804, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // footway
  { de: 5930, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // service
  { de: 6012, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // tertiary asphalt Allée Recteur Payot
  { de: 6154, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track
  { de: 6167, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // tertiary asphalt Allée Recteur Payot
  { de: 6172, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // footway asphalt
  { de: 6257, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // footway asphalt
  { de: 6261, lat: 4.0, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // footway paving_stones Place de l'Église
  { de: 6318, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // tertiary asphalt Allée Recteur Payot
  { de: 6381, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential asphalt
  { de: 6407, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // footway
  { de: 6454, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // footway paving_stones Place de l'Église
  { de: 6469, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // pedestrian paving_stones Place de l'Église
  { de: 6478, lat: 7, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // footway
  { de: 6499, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // footway paving_stones Place de l'Église
  { de: 6513, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // footway
  { de: 6515, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // steps sett
  { de: 6517, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // residential asphalt Rue de l'Hôtel de Ville
  { de: 6526, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[5329, 5411, 4, "asfalt"], [5411, 5489, 5.5, "asfalt"], [5765, 5804, 4, "asfalt"], [6154, 6167, 5.5, "asfalt"], [6172, 6257, 5.5, "asfalt"], [6257, 6261, 1.8, "asfalt"], [6261, 6318, 4.0, "asfalt"], [6318, 6323, 1.8, "pavaj"], [6323, 6381, 1.8, "asfalt"], [6381, 6407, 5.5, "asfalt"], [6407, 6454, 4, "asfalt"], [6469, 6478, 1.8, "pavaj"], [6478, 6499, 7, "pavaj"], [6513, 6515, 1.8, "pavaj"], [6517, 6526, 1.8, "pavaj"], [6526, 6598, 4, "asfalt"]];
// poduri pe hartă: 4674–4683  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "La Flégère" }, { s: 6558, nume: "Chamonix" }];

const sectiunea: Reteta = {
  id: "utmb-31", nume: "UTMB 31: La Flégère – Chamonix", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 31",
  sensuri: [
    { nume: "Spre Chamonix", verb: "Spre Chamonix", bucata: "De la La Flégère la Chamonix", capat: "Ai ajuns la Chamonix", rest: "Aici se termină secțiunea 31." },
    { nume: "Spre La Flégère", verb: "Spre La Flégère", bucata: "De la Chamonix la La Flégère", capat: "Ai ajuns la La Flégère", rest: "Aici începe secțiunea 31." },
  ],
  video: "https://youtu.be/9klxOKLcuQw", autor: "Trail With Ben", lungime: 6558, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
