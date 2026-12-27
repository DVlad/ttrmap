// TDS, secțiunea 9: Séez – Bourg-Saint-Maurice. Metrii sunt de la Séez (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[24960, -370], [25080, 45], [25200, 342], [25320, 742], [25440, 1041], [25560, 1456], [25680, 1929], [25800, 2350], [25920, 2648], [26040, 3133], [26160, 3392]];
const BUCATI: Reteta["bucati"] = [
  // track  Chemin de l'Abeille
  { de: -40, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // footway
  { de: -20, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // service
  { de: 60, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // residential asphalt Rue de Trèves
  { de: 310, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // primary asphalt Pont de l'Ilaz
  { de: 860, lat: 1, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // residential asphalt Route du Mollard
  { de: 1240, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // service
  { de: 1460, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // primary asphalt Route des Outremonts
  { de: 1620, lat: 1, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // path
  { de: 1720, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 1780, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // residential asphalt Chemin de Crousaz
  { de: 1940, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // secondary asphalt Route du Chatelard
  { de: 2350, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential asphalt Pont de la Bourgeat
  { de: 2420, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // pedestrian  Rue de la Bourgeat
  { de: 2960, lat: 7, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[310, 860, 4, "asfalt"], [860, 1240, 1, "asfalt"], [1240, 1460, 4, "asfalt"], [1620, 1720, 1, "asfalt"], [1940, 2350, 4, "asfalt"], [2350, 2420, 6, "asfalt"], [2420, 2960, 4, "asfalt"], [2960, 3040, 7, "asfalt"]];
// poduri pe hartă: 860–910 Pont de l'Ilaz asphalt; 2420–2430 Pont de la Bourgeat asphalt
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Séez" }, { s: 3000, nume: "Bourg-Saint-Maurice" }];

const sectiunea: Reteta = {
  id: "tds-09", nume: "TDS 9: Séez – Bourg-Saint-Maurice", descriere: "Traseul cursei TDS, secțiunea 9",
  sensuri: [
    { nume: "Spre Bourg-Saint-Maurice", verb: "Spre Bourg-Saint-Maurice", bucata: "De la Séez la Bourg-Saint-Maurice", capat: "Ai ajuns la Bourg-Saint-Maurice", rest: "Aici se termină secțiunea 9." },
    { nume: "Spre Séez", verb: "Spre Séez", bucata: "De la Bourg-Saint-Maurice la Séez", capat: "Ai ajuns la Séez", rest: "Aici începe secțiunea 9." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 3000, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
