// UTMB, secțiunea 04: Saint-Gervais – Bionnay. Metrii sunt de la Saint-Gervais (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[8820, -508], [9000, 52], [9180, 512], [9360, 992], [9540, 1572], [9720, 1972], [9900, 2452], [10080, 2752], [10260, 2932], [10440, 3332], [10620, 3712], [10800, 4192]];
const BUCATI: Reteta["bucati"] = [
  // residential asphalt Rue de la Comtesse
  { de: -40, lat: 2.7, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential asphalt Rue de la Comtesse
  { de: 57, lat: 3.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // secondary asphalt Avenue du Mont d'Arbois
  { de: 313, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential asphalt Rue de Montjoie
  { de: 335, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // footway
  { de: 493, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // footway concrete
  { de: 531, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // service asphalt Impasse de la Cascade
  { de: 549, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path compacted
  { de: 731, lat: 1, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path
  { de: 839, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // service
  { de: 887, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // residential  Chemin Charles et Marcel Margueron
  { de: 906, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path grass Chemin Charles et Marcel Margueron
  { de: 1031, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // residential asphalt Chemin des Tennis
  { de: 1215, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path grass  hiking
  { de: 1234, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // service fine_gravel
  { de: 1345, lat: 4, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // residential asphalt Chemin des Margagnes
  { de: 1387, lat: 3.0, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential asphalt Chemin des Margagnes
  { de: 1577, lat: 2.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path dirt
  { de: 1624, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // residential asphalt Chemin des Margagnes
  { de: 1713, lat: 2.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path dirt  hiking
  { de: 1795, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track dirt  hiking
  { de: 2138, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // unclassified  Route de Tague
  { de: 2850, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path dirt  mountain_hiking
  { de: 2865, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, 57, 2.7, "asfalt"], [57, 313, 3.4, "asfalt"], [313, 335, 6, "asfalt"], [335, 493, 4, "asfalt"], [531, 549, 1.8, "asfalt"], [549, 731, 4, "asfalt"], [906, 1031, 4, "asfalt"], [1215, 1234, 4, "asfalt"], [1387, 1577, 3.0, "asfalt"], [1577, 1624, 2.5, "asfalt"], [1713, 1795, 2.5, "asfalt"], [2850, 2865, 4, "asfalt"]];
// poduri pe hartă: 1577–1598 Chemin des Margagnes asphalt; 1804–1816  wood; 2325–2332  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Saint-Gervais" }, { s: 3612, nume: "Bionnay" }];

const sectiunea: Reteta = {
  id: "utmb-04", nume: "UTMB 4: Saint-Gervais – Bionnay", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 4",
  sensuri: [
    { nume: "Spre Bionnay", verb: "Spre Bionnay", bucata: "De la Saint-Gervais la Bionnay", capat: "Ai ajuns la Bionnay", rest: "Aici se termină secțiunea 4." },
    { nume: "Spre Saint-Gervais", verb: "Spre Saint-Gervais", bucata: "De la Bionnay la Saint-Gervais", capat: "Ai ajuns la Saint-Gervais", rest: "Aici începe secțiunea 4." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 3612, privire: [0, 0, 0], motor: 2, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
