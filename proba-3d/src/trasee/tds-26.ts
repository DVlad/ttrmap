// TDS, secțiunea 26: Bellevue – Les Houches. Metrii sunt de la Bellevue (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[34620, -431], [34740, -140], [34860, -28], [34980, 391], [35100, 643], [35220, 946], [35340, 1131], [35460, 1310], [35580, 1578], [35700, 1748], [35820, 2115], [35940, 2294], [36060, 2514], [36180, 3027], [36300, 3386], [36420, 3692], [36540, 4053], [36660, 4382], [36780, 4642], [36900, 4840]];
const BUCATI: Reteta["bucati"] = [
  // path
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track  Route des Gens
  { de: 0, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 160, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track  Chemin des Lavouets
  { de: 2760, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // unclassified asphalt Route de Bellevarde
  { de: 3140, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // tertiary asphalt Rue de l'Essert
  { de: 4640, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[3140, 4640, 4, "asfalt"], [4640, 4660, 5.5, "asfalt"]];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Bellevue" }, { s: 4620, nume: "Les Houches" }];

const sectiunea: Reteta = {
  id: "tds-26", nume: "TDS 26: Bellevue – Les Houches", descriere: "Traseul cursei TDS, secțiunea 26",
  sensuri: [
    { nume: "Spre Les Houches", verb: "Spre Les Houches", bucata: "De la Bellevue la Les Houches", capat: "Ai ajuns la Les Houches", rest: "Aici se termină secțiunea 26." },
    { nume: "Spre Bellevue", verb: "Spre Bellevue", bucata: "De la Les Houches la Bellevue", capat: "Ai ajuns la Bellevue", rest: "Aici începe secțiunea 26." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 4620, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
