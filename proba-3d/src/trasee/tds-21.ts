// TDS, secțiunea 21: Lacul Girotte – Tête de Roselette. Metrii sunt de la Lacul Girotte (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[18540, -508], [18660, -234], [18780, 100], [18900, 445], [19020, 595], [19140, 868], [19260, 983], [19380, 1196], [19500, 1470], [19620, 1672], [19740, 1946], [19860, 2138], [19980, 2299], [20100, 2468], [20220, 2595], [20340, 2663], [20460, 2739], [20580, 3039], [20700, 3470], [20820, 3746], [20940, 3879], [21060, 4007], [21180, 4150], [21300, 4302], [21420, 4512], [21540, 4745], [21660, 4965], [21780, 5073], [21900, 5252], [22020, 5516], [22140, 5721], [22260, 6038], [22380, 6232], [22500, 6330], [22620, 6605], [22740, 6680], [22860, 7040], [22980, 7309]];
const BUCATI: Reteta["bucati"] = [
  // track
  { de: -40, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path  Chemin de Vache
  { de: 2120, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 5690, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 6060, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 6680, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Lacul Girotte" }, { s: 7090, nume: "Tête de Roselette" }];

const sectiunea: Reteta = {
  id: "tds-21", nume: "TDS 21: Lacul Girotte – Tête de Roselette", descriere: "Traseul cursei TDS, secțiunea 21",
  sensuri: [
    { nume: "Spre Tête de Roselette", verb: "Spre Tête de Roselette", bucata: "De la Lacul Girotte la Tête de Roselette", capat: "Ai ajuns la Tête de Roselette", rest: "Aici se termină secțiunea 21." },
    { nume: "Spre Lacul Girotte", verb: "Spre Lacul Girotte", bucata: "De la Tête de Roselette la Lacul Girotte", capat: "Ai ajuns la Lacul Girotte", rest: "Aici începe secțiunea 21." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 7090, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
