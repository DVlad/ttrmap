// TDS, secțiunea 23: Les Contamines – Chalets du Truc. Metrii sunt de la Les Contamines (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[26580, -409], [26700, -56], [26820, 259], [26940, 565], [27060, 842], [27180, 962], [27300, 1256], [27420, 1398], [27540, 1544], [27660, 1788], [27780, 1887], [27900, 2077], [28020, 2313], [28140, 2405], [28260, 2567], [28380, 2669], [28500, 2903], [28620, 2989], [28740, 3126], [28860, 3202], [28980, 3350], [29100, 3625], [29220, 3811], [29340, 4064], [29460, 4389], [29580, 4598]];
const BUCATI: Reteta["bucati"] = [
  // secondary asphalt Route de Notre-Dame-de-la-Gorge
  { de: -40, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential asphalt Chemin des Loyers
  { de: 210, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // tertiary asphalt Route de la Frasse
  { de: 600, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential asphalt Chemin du P'Tou
  { de: 960, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path  Chemin du P'Tou
  { de: 1050, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // residential asphalt Chemin du P'Tou
  { de: 1100, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // tertiary asphalt Route de la Frasse
  { de: 1200, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential asphalt Sentier des Granges
  { de: 1260, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track  Sentier des Granges
  { de: 1320, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 2360, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 2990, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, 210, 6, "asfalt"], [210, 600, 4, "asfalt"], [600, 960, 5.5, "asfalt"], [960, 1050, 4, "asfalt"], [1100, 1200, 4, "asfalt"], [1200, 1260, 5.5, "asfalt"], [1260, 1320, 4, "asfalt"]];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Les Contamines" }, { s: 4000, nume: "Chalets du Truc" }];

const sectiunea: Reteta = {
  id: "tds-23", nume: "TDS 23: Les Contamines – Chalets du Truc", descriere: "Traseul cursei TDS, secțiunea 23",
  sensuri: [
    { nume: "Spre Chalets du Truc", verb: "Spre Chalets du Truc", bucata: "De la Les Contamines la Chalets du Truc", capat: "Ai ajuns la Chalets du Truc", rest: "Aici se termină secțiunea 23." },
    { nume: "Spre Les Contamines", verb: "Spre Les Contamines", bucata: "De la Chalets du Truc la Les Contamines", capat: "Ai ajuns la Les Contamines", rest: "Aici începe secțiunea 23." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 4000, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
