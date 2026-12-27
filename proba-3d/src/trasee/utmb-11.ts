// UTMB, secțiunea 11: Les Mottets – Col de la Seigne. Metrii sunt de la Les Mottets (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[25230, -495], [25490, 185], [25700, 465], [25940, 845], [26180, 1145], [26420, 1445], [26660, 1745], [27020, 2325], [27380, 2825], [27740, 3225], [28100, 3705], [28460, 4285], [28580, 4465], [28700, 4845]];
const BUCATI: Reteta["bucati"] = [
  // track
  { de: -40, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path   mountain_hiking
  { de: 1389, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Les Mottets" }, { s: 4400, nume: "Col de la Seigne" }];

const sectiunea: Reteta = {
  id: "utmb-11", nume: "UTMB 11: Les Mottets – Col de la Seigne", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 11",
  sensuri: [
    { nume: "Spre Col de la Seigne", verb: "Spre Col de la Seigne", bucata: "De la Les Mottets la Col de la Seigne", capat: "Ai ajuns la Col de la Seigne", rest: "Aici se termină secțiunea 11." },
    { nume: "Spre Les Mottets", verb: "Spre Les Mottets", bucata: "De la Col de la Seigne la Les Mottets", capat: "Ai ajuns la Les Mottets", rest: "Aici începe secțiunea 11." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 4400, privire: [0, 0, 0], motor: 2, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
