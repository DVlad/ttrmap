// TDS, secțiunea 17: Pas d'Outray – Plan du Mont. Metrii sunt de la Pas d'Outray (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[6540, -456], [6660, -359], [6780, -45], [6900, 241], [7020, 450], [7140, 677], [7260, 958], [7380, 1197], [7500, 1453], [7620, 1695], [7740, 1932], [7860, 2185], [7980, 2550], [8100, 2880], [8220, 3062], [8340, 3252], [8460, 3519], [8580, 3809], [8700, 4043]];
const BUCATI: Reteta["bucati"] = [
  // path  Pas de l'Outray
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 3380, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Pas d'Outray" }, { s: 3460, nume: "Plan du Mont" }];

const sectiunea: Reteta = {
  id: "tds-17", nume: "TDS 17: Pas d'Outray – Plan du Mont", descriere: "Traseul cursei TDS, secțiunea 17",
  sensuri: [
    { nume: "Spre Plan du Mont", verb: "Spre Plan du Mont", bucata: "De la Pas d'Outray la Plan du Mont", capat: "Ai ajuns la Plan du Mont", rest: "Aici se termină secțiunea 17." },
    { nume: "Spre Pas d'Outray", verb: "Spre Pas d'Outray", bucata: "De la Plan du Mont la Pas d'Outray", capat: "Ai ajuns la Pas d'Outray", rest: "Aici începe secțiunea 17." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 3460, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
