// TDS, secțiunea 2: Col des Chavannes – Alpe Berrio Blanc. Metrii sunt de la Col des Chavannes (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[12000, -459], [12120, -335], [12240, -220], [12360, -62], [12480, 36], [12600, 191], [12720, 333], [12840, 511], [12960, 725], [13080, 942], [13200, 1190], [13320, 1311], [13440, 1429], [13560, 1697], [13680, 2019], [13800, 2367], [13920, 2660], [14040, 2955], [14160, 3393], [14280, 3675], [14400, 4098], [14520, 4386], [14640, 4652]];
const BUCATI: Reteta["bucati"] = [
  // path
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 1430, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: 1610–1620  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Col des Chavannes" }, { s: 4160, nume: "Alpe Berrio Blanc" }];

const sectiunea: Reteta = {
  id: "tds-02", nume: "TDS 2: Col des Chavannes – Alpe Berrio Blanc", descriere: "Traseul cursei TDS, secțiunea 2",
  sensuri: [
    { nume: "Spre Alpe Berrio Blanc", verb: "Spre Alpe Berrio Blanc", bucata: "De la Col des Chavannes la Alpe Berrio Blanc", capat: "Ai ajuns la Alpe Berrio Blanc", rest: "Aici se termină secțiunea 2." },
    { nume: "Spre Col des Chavannes", verb: "Spre Col des Chavannes", bucata: "De la Alpe Berrio Blanc la Col des Chavannes", capat: "Ai ajuns la Col des Chavannes", rest: "Aici începe secțiunea 2." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 4160, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
