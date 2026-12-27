// TDS, secțiunea 8: Saint-Germain – Séez. Metrii sunt de la Saint-Germain (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[23520, -586], [23640, -359], [23760, -136], [23880, 130], [24000, 466], [24120, 757], [24240, 1003], [24360, 1383], [24480, 1702], [24600, 1940], [24720, 2234], [24840, 2456], [24960, 2700], [25080, 3115], [25200, 3412]];
const BUCATI: Reteta["bucati"] = [
  // unclassified asphalt Route de Saint-Germain
  { de: -40, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path
  { de: -20, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // unclassified asphalt Route de Saint-Germain
  { de: 70, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path  Chemin de la Comtesse Cécile
  { de: 270, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track  Chemin de l'Abeille
  { de: 2930, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // footway
  { de: 3050, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, -20, 4, "asfalt"], [70, 270, 4, "asfalt"]];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Saint-Germain" }, { s: 3070, nume: "Séez" }];

const sectiunea: Reteta = {
  id: "tds-08", nume: "TDS 8: Saint-Germain – Séez", descriere: "Traseul cursei TDS, secțiunea 8",
  sensuri: [
    { nume: "Spre Séez", verb: "Spre Séez", bucata: "De la Saint-Germain la Séez", capat: "Ai ajuns la Séez", rest: "Aici se termină secțiunea 8." },
    { nume: "Spre Saint-Germain", verb: "Spre Saint-Germain", bucata: "De la Séez la Saint-Germain", capat: "Ai ajuns la Saint-Germain", rest: "Aici începe secțiunea 8." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 3070, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
