// UTMB, secțiunea 05: Bionnay – Les Contamines. Metrii sunt de la Bionnay (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[10440, -280], [10620, 100], [10800, 580], [10980, 1160], [11160, 1540], [11340, 1960], [11520, 2340], [11700, 2800], [11880, 3180], [12060, 3760], [12230, 4320], [12360, 4700], [12620, 5180], [12880, 5660], [13010, 5960], [13140, 6440]];
const BUCATI: Reteta["bucati"] = [
  // path dirt  mountain_hiking
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track dirt Chemin des Trombères
  { de: 133, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // service compacted Impasse des Truites
  { de: 462, lat: 4, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // path dirt
  { de: 593, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // unclassified asphalt Chemin des Bouquetins
  { de: 1230, lat: 3.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track compacted Chemin des Bouvreuils
  { de: 1826, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path dirt Chemin des Bouvreuils
  { de: 1987, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // unclassified asphalt Chemin du Bétasset
  { de: 3028, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // secondary asphalt Route de Saint-Gervais
  { de: 3619, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential asphalt Chemin du P'Tou
  { de: 5773, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // service
  { de: 5820, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[1230, 1826, 3.5, "asfalt"], [3028, 3619, 4, "asfalt"], [3619, 5773, 6, "asfalt"], [5773, 5820, 4, "asfalt"]];
// poduri pe hartă: 3139–3149 Pont du Quy asphalt
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Bionnay" }, { s: 5887, nume: "Les Contamines" }];

const sectiunea: Reteta = {
  id: "utmb-05", nume: "UTMB 5: Bionnay – Les Contamines", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 5",
  sensuri: [
    { nume: "Spre Les Contamines", verb: "Spre Les Contamines", bucata: "De la Bionnay la Les Contamines", capat: "Ai ajuns la Les Contamines", rest: "Aici se termină secțiunea 5." },
    { nume: "Spre Bionnay", verb: "Spre Bionnay", bucata: "De la Les Contamines la Bionnay", capat: "Ai ajuns la Bionnay", rest: "Aici începe secțiunea 5." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 5887, privire: [0, 0, 0], motor: 2, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
