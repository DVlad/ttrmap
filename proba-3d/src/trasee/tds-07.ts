// TDS, secțiunea 7: Cantine Sainte-Barbe – Saint-Germain. Metrii sunt de la Cantine Sainte-Barbe (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[21720, -271], [21840, 132], [21960, 430], [22080, 807], [22200, 1150], [22320, 1438], [22440, 1877], [22560, 2078], [22680, 2346], [22800, 2600], [22920, 2906], [23040, 3225], [23160, 3569], [23280, 3894], [23400, 4191], [23520, 4444], [23640, 4671], [23760, 4894], [23880, 5160], [24000, 5496]];
const BUCATI: Reteta["bucati"] = [
  // track
  { de: -40, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path  Voie Romaine
  { de: 1950, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 3490, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 3520, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 4090, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 4220, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 4740, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // unclassified asphalt
  { de: 4840, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path
  { de: 4900, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // unclassified asphalt Route de Saint-Germain
  { de: 4940, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path
  { de: 5010, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[4840, 4900, 4, "asfalt"], [4940, 5010, 4, "asfalt"]];
// poduri pe hartă: 250–260  ; 1190–1200  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Cantine Sainte-Barbe" }, { s: 5030, nume: "Saint-Germain" }];

const sectiunea: Reteta = {
  id: "tds-07", nume: "TDS 7: Cantine Sainte-Barbe – Saint-Germain", descriere: "Traseul cursei TDS, secțiunea 7",
  sensuri: [
    { nume: "Spre Saint-Germain", verb: "Spre Saint-Germain", bucata: "De la Cantine Sainte-Barbe la Saint-Germain", capat: "Ai ajuns la Saint-Germain", rest: "Aici se termină secțiunea 7." },
    { nume: "Spre Cantine Sainte-Barbe", verb: "Spre Cantine Sainte-Barbe", bucata: "De la Saint-Germain la Cantine Sainte-Barbe", capat: "Ai ajuns la Cantine Sainte-Barbe", rest: "Aici începe secțiunea 7." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 5030, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
