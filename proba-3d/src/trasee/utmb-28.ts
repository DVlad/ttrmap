// UTMB, secțiunea 28: Catogne – Vallorcine. Metrii sunt de la Catogne (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[11000, -577], [11100, -384], [11200, -192], [11300, 101], [11400, 405], [11500, 608], [11600, 911], [11700, 1114], [11800, 1418], [11900, 1721], [12000, 1924], [12100, 2126], [12200, 2430], [12300, 2734], [12400, 3038], [12500, 3342], [12600, 3645], [12700, 3848], [12800, 4050], [12900, 4253], [13000, 4455], [13100, 4759], [13200, 4861], [13300, 5164], [13400, 5468], [13500, 5777]];
const BUCATI: Reteta["bucati"] = [
  // path   hiking
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track ground  mountain_hiking
  { de: 2458, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 2844, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // unclassified  Route de la Forêt Verte
  { de: 5145, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // footway ground
  { de: 5442, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[5145, 5442, 4, "asfalt"]];
// poduri pe hartă: 1476–1482  ground
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Catogne" }, { s: 5468, nume: "Vallorcine" }];

const sectiunea: Reteta = {
  id: "utmb-28", nume: "UTMB 28: Catogne – Vallorcine", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 28",
  sensuri: [
    { nume: "Spre Vallorcine", verb: "Spre Vallorcine", bucata: "De la Catogne la Vallorcine", capat: "Ai ajuns la Vallorcine", rest: "Aici se termină secțiunea 28." },
    { nume: "Spre Catogne", verb: "Spre Catogne", bucata: "De la Vallorcine la Catogne", capat: "Ai ajuns la Catogne", rest: "Aici începe secțiunea 28." },
  ],
  video: "https://youtu.be/9klxOKLcuQw", autor: "Trail With Ben", lungime: 5468, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
