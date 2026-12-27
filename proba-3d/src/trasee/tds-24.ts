// TDS, secțiunea 24: Chalets du Truc – Col de Tricot. Metrii sunt de la Chalets du Truc (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[29100, -375], [29220, -189], [29340, 64], [29460, 389], [29580, 598], [29700, 748], [29820, 1025], [29940, 1259], [30060, 1526], [30180, 1711], [30300, 1836], [30420, 2025], [30540, 2126], [30660, 2232], [30780, 2293], [30900, 2414], [31020, 2498], [31140, 2571], [31260, 2674], [31380, 2754], [31500, 2858], [31620, 2952], [31740, 3033], [31860, 3153], [31980, 3297], [32100, 3371], [32220, 3466], [32340, 3571], [32460, 3650], [32580, 3927]];
const BUCATI: Reteta["bucati"] = [
  // track
  { de: -40, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 1260, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track  Route des Chalets de Miage
  { de: 1460, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 1830, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: 1250–1260 Route des Chalets de Miage ; 1340–1350  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Chalets du Truc" }, { s: 3640, nume: "Col de Tricot" }];

const sectiunea: Reteta = {
  id: "tds-24", nume: "TDS 24: Chalets du Truc – Col de Tricot", descriere: "Traseul cursei TDS, secțiunea 24",
  sensuri: [
    { nume: "Spre Col de Tricot", verb: "Spre Col de Tricot", bucata: "De la Chalets du Truc la Col de Tricot", capat: "Ai ajuns la Col de Tricot", rest: "Aici se termină secțiunea 24." },
    { nume: "Spre Chalets du Truc", verb: "Spre Chalets du Truc", bucata: "De la Col de Tricot la Chalets du Truc", capat: "Ai ajuns la Chalets du Truc", rest: "Aici începe secțiunea 24." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 3640, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
