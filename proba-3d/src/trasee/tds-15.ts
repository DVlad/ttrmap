// TDS, secțiunea 15: La Gittaz – Col de la Gittaz. Metrii sunt de la La Gittaz (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[60, 20], [180, 178], [300, 320], [420, 413], [540, 521], [660, 620], [780, 792], [900, 872], [1020, 1076], [1140, 1179], [1260, 1351], [1380, 1465], [1500, 1691], [1620, 1911], [1740, 2122], [1860, 2321], [1980, 2513], [2100, 2706], [2220, 2903], [2340, 3115], [2460, 3279], [2580, 3383], [2700, 3496], [2820, 3596], [2940, 3795], [3060, 3903], [3180, 4172], [3300, 4367], [3420, 4648], [3540, 4855], [3660, 4963], [3780, 5166], [3900, 5364], [4020, 5546], [4140, 5647], [4260, 5907]];
const BUCATI: Reteta["bucati"] = [
  // path
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 1600, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 3150, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "La Gittaz" }, { s: 5410, nume: "Col de la Gittaz" }];

const sectiunea: Reteta = {
  id: "tds-15", nume: "TDS 15: La Gittaz – Col de la Gittaz", descriere: "Traseul cursei TDS, secțiunea 15",
  sensuri: [
    { nume: "Spre Col de la Gittaz", verb: "Spre Col de la Gittaz", bucata: "De la La Gittaz la Col de la Gittaz", capat: "Ai ajuns la Col de la Gittaz", rest: "Aici se termină secțiunea 15." },
    { nume: "Spre La Gittaz", verb: "Spre La Gittaz", bucata: "De la Col de la Gittaz la La Gittaz", capat: "Ai ajuns la La Gittaz", rest: "Aici începe secțiunea 15." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 5410, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
