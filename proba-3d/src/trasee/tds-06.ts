// TDS, secțiunea 6: Petit-Saint-Bernard – Cantine Sainte-Barbe. Metrii sunt de la Petit-Saint-Bernard (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[20280, -578], [20400, -387], [20520, -200], [20640, 71], [20760, 376], [20880, 667], [21000, 1025], [21120, 1385], [21240, 1664], [21360, 1952], [21480, 2325], [21600, 2711], [21720, 3129], [21840, 3532], [21960, 3830]];
const BUCATI: Reteta["bucati"] = [
  // service
  { de: -40, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // primary asphalt
  { de: 0, lat: 1, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // service
  { de: 60, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // path
  { de: 130, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 330, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 1140, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // primary asphalt
  { de: 1560, lat: 1, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // path
  { de: 1600, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 2090, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[0, 60, 1, "asfalt"], [1560, 1600, 1, "asfalt"]];
// poduri pe hartă: 2190–2240  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Petit-Saint-Bernard" }, { s: 3400, nume: "Cantine Sainte-Barbe" }];

const sectiunea: Reteta = {
  id: "tds-06", nume: "TDS 6: Petit-Saint-Bernard – Cantine Sainte-Barbe", descriere: "Traseul cursei TDS, secțiunea 6",
  sensuri: [
    { nume: "Spre Cantine Sainte-Barbe", verb: "Spre Cantine Sainte-Barbe", bucata: "De la Petit-Saint-Bernard la Cantine Sainte-Barbe", capat: "Ai ajuns la Cantine Sainte-Barbe", rest: "Aici se termină secțiunea 6." },
    { nume: "Spre Petit-Saint-Bernard", verb: "Spre Petit-Saint-Bernard", bucata: "De la Cantine Sainte-Barbe la Petit-Saint-Bernard", capat: "Ai ajuns la Petit-Saint-Bernard", rest: "Aici începe secțiunea 6." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 3400, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
