// TDS, secțiunea 20: Hauteluce – Lacul Girotte. Metrii sunt de la Hauteluce (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[13980, -476], [14100, -238], [14220, 22], [14340, 429], [14460, 794], [14580, 1184], [14700, 1484], [14820, 1775], [14940, 2043], [15060, 2368], [15180, 2639], [15300, 2836], [15420, 3025], [15540, 3177], [15660, 3251], [15780, 3336], [15900, 3422], [16020, 3503], [16140, 3574], [16260, 3648], [16380, 3790], [16500, 4000], [16620, 4164], [16740, 4243], [16860, 4321], [17460, 4965], [17580, 5065], [17700, 5249], [17820, 5355], [17940, 5487], [18060, 5667], [18180, 5764], [18300, 5937], [18420, 6226], [18540, 6482], [18660, 6756], [18780, 7090], [18900, 7435], [19020, 7585]];
const BUCATI: Reteta["bucati"] = [
  // service  Impasse du Bachal
  { de: -40, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // residential asphalt Rue de la Voûte
  { de: 30, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // tertiary asphalt Route d'Hauteluce
  { de: 300, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential asphalt Chemin sous Annuit
  { de: 1810, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track
  { de: 1960, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // service  Chemin du Moulin d'Annuit
  { de: 2290, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // path
  { de: 2640, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 6830, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[30, 300, 4, "asfalt"], [300, 1810, 5.5, "asfalt"], [1810, 1960, 4, "asfalt"]];
// poduri pe hartă: 730–750 Route de Belleville asphalt; 2100–2110  ; 2270–2290  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Hauteluce" }, { s: 6990, nume: "Lacul Girotte" }];

const sectiunea: Reteta = {
  id: "tds-20", nume: "TDS 20: Hauteluce – Lacul Girotte", descriere: "Traseul cursei TDS, secțiunea 20",
  sensuri: [
    { nume: "Spre Lacul Girotte", verb: "Spre Lacul Girotte", bucata: "De la Hauteluce la Lacul Girotte", capat: "Ai ajuns la Lacul Girotte", rest: "Aici se termină secțiunea 20." },
    { nume: "Spre Hauteluce", verb: "Spre Hauteluce", bucata: "De la Lacul Girotte la Hauteluce", capat: "Ai ajuns la Hauteluce", rest: "Aici începe secțiunea 20." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 6990, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
