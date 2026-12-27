// TDS, secțiunea 19: Beaufort – Hauteluce. Metrii sunt de la Beaufort (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[10620, -409], [10740, 202], [10860, 702], [10980, 1079], [11100, 1270], [11220, 1665], [11340, 1953], [11460, 2169], [11580, 2261], [11700, 2410], [11820, 2515], [11940, 2714], [12060, 2897], [12180, 3015], [12300, 3093], [12420, 3216], [12540, 3315], [12660, 3551], [12780, 3775], [12900, 3999], [13020, 4192], [13140, 4442], [13260, 4822], [13380, 5034], [13500, 5237], [13620, 5546], [13740, 5852], [13860, 6139], [13980, 6384], [14100, 6622], [14220, 6882], [14340, 7289]];
const BUCATI: Reteta["bucati"] = [
  // secondary asphalt Avenue du Capitaine Bulle
  { de: -40, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // service
  { de: 90, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // secondary asphalt Avenue du Capitaine Bulle
  { de: 170, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential asphalt Rue des Champs
  { de: 460, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // service
  { de: 490, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // path
  { de: 530, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // unclassified asphalt Route de Domelin
  { de: 900, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path
  { de: 1130, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // unclassified asphalt Route de la Centrale
  { de: 1240, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path
  { de: 2040, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // unclassified asphalt Route des Vanches
  { de: 2900, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path
  { de: 2960, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // unclassified asphalt Route des Maisons
  { de: 5180, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // tertiary asphalt Route d'Hauteluce
  { de: 5770, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential asphalt Route du Chozal
  { de: 5970, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path  Sentier du Chef-Lieu au Chosal
  { de: 6630, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // service  Impasse du Bachal
  { de: 6750, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // residential asphalt Rue de la Voûte
  { de: 6890, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, 90, 6, "asfalt"], [170, 460, 6, "asfalt"], [460, 490, 4, "asfalt"], [900, 1130, 4, "asfalt"], [1240, 2040, 4, "asfalt"], [2900, 2960, 4, "asfalt"], [5180, 5770, 4, "asfalt"], [5770, 5970, 5.5, "asfalt"], [5970, 6630, 4, "asfalt"], [6890, 6900, 4, "asfalt"]];
// poduri pe hartă: 2030–2040  asphalt; 5770–5820 Route d'Hauteluce asphalt
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Beaufort" }, { s: 6860, nume: "Hauteluce" }];

const sectiunea: Reteta = {
  id: "tds-19", nume: "TDS 19: Beaufort – Hauteluce", descriere: "Traseul cursei TDS, secțiunea 19",
  sensuri: [
    { nume: "Spre Hauteluce", verb: "Spre Hauteluce", bucata: "De la Beaufort la Hauteluce", capat: "Ai ajuns la Hauteluce", rest: "Aici se termină secțiunea 19." },
    { nume: "Spre Beaufort", verb: "Spre Beaufort", bucata: "De la Hauteluce la Beaufort", capat: "Ai ajuns la Beaufort", rest: "Aici începe secțiunea 19." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 6860, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
