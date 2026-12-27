// UTMB, secțiunea 24: Champex-Lac – Plan de l'Au. Metrii sunt de la Champex-Lac (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[100, 100], [200, 401], [300, 701], [400, 1002], [500, 1302], [600, 1503], [700, 1903], [800, 2404], [900, 2805], [1000, 3205], [1100, 3606], [1200, 3907], [1300, 4207], [1400, 4508], [1500, 4708], [1600, 5009], [1700, 5311]];
const BUCATI: Reteta["bucati"] = [
  // service asphalt  hiking
  { de: 0, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // secondary asphalt Route de la Piscine
  { de: 220, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential  Route de la Chapelle
  { de: 230, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path   mountain_hiking
  { de: 236, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path asphalt
  { de: 266, lat: 1, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // secondary asphalt Route du Lac
  { de: 1358, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path
  { de: 1371, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 1468, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // tertiary asphalt Route des Valettes
  { de: 1478, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // service asphalt
  { de: 1568, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // tertiary asphalt Route des Valettes
  { de: 1713, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track
  { de: 1805, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // unclassified
  { de: 1978, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track  Route Forestière
  { de: 2010, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path   mountain_hiking
  { de: 4175, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // service  Le Plan de l'Au
  { de: 4737, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // track  Le Plan de l'Au
  { de: 4896, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[0, 220, 4, "asfalt"], [220, 230, 6, "asfalt"], [230, 236, 4, "asfalt"], [266, 1358, 1, "asfalt"], [1358, 1371, 6, "asfalt"], [1478, 1568, 5.5, "asfalt"], [1568, 1713, 4, "asfalt"], [1713, 1805, 5.5, "asfalt"], [1978, 2010, 4, "asfalt"]];
// poduri pe hartă: 2308–2311 Route Forestière 
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Champex-Lac" }, { s: 4908, nume: "Plan de l'Au" }];

const sectiunea: Reteta = {
  id: "utmb-24", nume: "UTMB 24: Champex-Lac – Plan de l'Au", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 24",
  sensuri: [
    { nume: "Spre Plan de l'Au", verb: "Spre Plan de l'Au", bucata: "De la Champex-Lac la Plan de l'Au", capat: "Ai ajuns la Plan de l'Au", rest: "Aici se termină secțiunea 24." },
    { nume: "Spre Champex-Lac", verb: "Spre Champex-Lac", bucata: "De la Plan de l'Au la Champex-Lac", capat: "Ai ajuns la Champex-Lac", rest: "Aici începe secțiunea 24." },
  ],
  video: "https://youtu.be/9klxOKLcuQw", autor: "Trail With Ben", lungime: 4908, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
