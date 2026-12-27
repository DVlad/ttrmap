// UTMB, secțiunea 14: Arête du Mont Favre – Maison Vieille. Metrii sunt de la Arête du Mont Favre (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[34700, -155], [34820, -55], [34940, 25], [35180, 505], [35420, 885], [35660, 1465], [35900, 2045], [36140, 2625], [36380, 3225], [36500, 3525], [36740, 4205], [36980, 4885]];
const BUCATI: Reteta["bucati"] = [
  // path ground  mountain_hiking
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 4529, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Arête du Mont Favre" }, { s: 4539, nume: "Maison Vieille" }];

const sectiunea: Reteta = {
  id: "utmb-14", nume: "UTMB 14: Arête du Mont Favre – Maison Vieille", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 14",
  sensuri: [
    { nume: "Spre Maison Vieille", verb: "Spre Maison Vieille", bucata: "De la Arête du Mont Favre la Maison Vieille", capat: "Ai ajuns la Maison Vieille", rest: "Aici se termină secțiunea 14." },
    { nume: "Spre Arête du Mont Favre", verb: "Spre Arête du Mont Favre", bucata: "De la Maison Vieille la Arête du Mont Favre", capat: "Ai ajuns la Arête du Mont Favre", rest: "Aici începe secțiunea 14." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 4539, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
