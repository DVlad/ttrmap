// TDS, secțiunea 1: Rifugio Elisabetta – Col des Chavannes. Metrii sunt de la Rifugio Elisabetta (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[9960, -428], [10080, -138], [10200, 138], [10320, 542], [10440, 853], [10560, 1043], [10680, 1208], [10920, 1453], [11040, 1572], [11160, 1747], [11280, 1846], [11400, 2026], [11520, 2124], [11640, 2228], [11760, 2328], [11880, 2520], [12000, 2701], [12120, 2825], [12240, 2940], [12360, 3098], [12480, 3196], [12600, 3351], [12720, 3493], [12840, 3671]];
const BUCATI: Reteta["bucati"] = [
  // path
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: -30–-10  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Rifugio Elisabetta" }, { s: 3160, nume: "Col des Chavannes" }];

const sectiunea: Reteta = {
  id: "tds-01", nume: "TDS 1: Rifugio Elisabetta – Col des Chavannes", descriere: "Traseul cursei TDS, secțiunea 1",
  sensuri: [
    { nume: "Spre Col des Chavannes", verb: "Spre Col des Chavannes", bucata: "De la Rifugio Elisabetta la Col des Chavannes", capat: "Ai ajuns la Col des Chavannes", rest: "Aici se termină secțiunea 1." },
    { nume: "Spre Rifugio Elisabetta", verb: "Spre Rifugio Elisabetta", bucata: "De la Col des Chavannes la Rifugio Elisabetta", capat: "Ai ajuns la Rifugio Elisabetta", rest: "Aici începe secțiunea 1." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 3160, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
