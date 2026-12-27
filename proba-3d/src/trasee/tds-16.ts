// TDS, secțiunea 16: Col de la Gittaz – Pas d'Outray. Metrii sunt de la Col de la Gittaz (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[3540, -555], [3660, -447], [3780, -244], [3900, -46], [4020, 136], [4140, 237], [4260, 497], [4380, 675], [4500, 829], [4620, 1051], [4740, 1218], [4860, 1420], [4980, 1800], [5100, 2181], [5220, 2685], [5340, 2864], [5460, 2961], [5580, 3162], [5700, 3451], [5820, 3794], [5940, 4080], [6060, 4187], [6180, 4529], [6300, 4641], [6420, 4845], [6540, 5044], [6660, 5141], [6780, 5455], [6900, 5741], [7020, 5950]];
const BUCATI: Reteta["bucati"] = [
  // path
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Col de la Gittaz" }, { s: 5500, nume: "Pas d'Outray" }];

const sectiunea: Reteta = {
  id: "tds-16", nume: "TDS 16: Col de la Gittaz – Pas d'Outray", descriere: "Traseul cursei TDS, secțiunea 16",
  sensuri: [
    { nume: "Spre Pas d'Outray", verb: "Spre Pas d'Outray", bucata: "De la Col de la Gittaz la Pas d'Outray", capat: "Ai ajuns la Pas d'Outray", rest: "Aici se termină secțiunea 16." },
    { nume: "Spre Col de la Gittaz", verb: "Spre Col de la Gittaz", bucata: "De la Pas d'Outray la Col de la Gittaz", capat: "Ai ajuns la Col de la Gittaz", rest: "Aici începe secțiunea 16." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 5500, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
