// TDS, secțiunea 13: Cormet de Roselend – Col de la Sauce. Metrii sunt de la Cormet de Roselend (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[37440, -558], [37560, -317], [37680, -77], [37800, 567], [37920, 992], [38040, 1189], [38160, 1383], [38280, 1538], [38400, 1641], [38520, 1751], [38640, 1849], [38760, 2015], [38880, 2131], [39000, 2235], [39120, 2361], [39240, 2458], [39360, 2704], [39480, 2897], [39600, 3172], [39720, 3432]];
const BUCATI: Reteta["bucati"] = [
  // path
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // secondary asphalt Route du Cormet
  { de: 20, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track
  { de: 50, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 170, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 400, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 1060, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[20, 50, 6, "asfalt"]];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Cormet de Roselend" }, { s: 2890, nume: "Col de la Sauce" }];

const sectiunea: Reteta = {
  id: "tds-13", nume: "TDS 13: Cormet de Roselend – Col de la Sauce", descriere: "Traseul cursei TDS, secțiunea 13",
  sensuri: [
    { nume: "Spre Col de la Sauce", verb: "Spre Col de la Sauce", bucata: "De la Cormet de Roselend la Col de la Sauce", capat: "Ai ajuns la Col de la Sauce", rest: "Aici se termină secțiunea 13." },
    { nume: "Spre Cormet de Roselend", verb: "Spre Cormet de Roselend", bucata: "De la Col de la Sauce la Cormet de Roselend", capat: "Ai ajuns la Cormet de Roselend", rest: "Aici începe secțiunea 13." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 2890, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
