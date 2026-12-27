// TDS, secțiunea 12: Passeur de Pralognan – Cormet de Roselend. Metrii sunt de la Passeur de Pralognan (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[34680, -551], [34800, -432], [34920, -271], [35040, -180], [35280, -25], [35400, 104], [35520, 197], [35640, 305], [35760, 455], [35880, 627], [36000, 751], [36120, 927], [36240, 1171], [36360, 1396], [36480, 1648], [36600, 1813], [36720, 1891], [36840, 2069], [36960, 2352], [37080, 2672], [37200, 2992], [37320, 3312], [37440, 3552], [37560, 3793], [37680, 4033], [37800, 4677]];
const BUCATI: Reteta["bucati"] = [
  // path
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 1960, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 2320, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 2600, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 2730, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 2790, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 2960, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 3000, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 3250, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 3360, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 3650, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 3740, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 3830, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // secondary asphalt Route du Cormet
  { de: 4130, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[4130, 4150, 6, "asfalt"]];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Passeur de Pralognan" }, { s: 4110, nume: "Cormet de Roselend" }];

const sectiunea: Reteta = {
  id: "tds-12", nume: "TDS 12: Passeur de Pralognan – Cormet de Roselend", descriere: "Traseul cursei TDS, secțiunea 12",
  sensuri: [
    { nume: "Spre Cormet de Roselend", verb: "Spre Cormet de Roselend", bucata: "De la Passeur de Pralognan la Cormet de Roselend", capat: "Ai ajuns la Cormet de Roselend", rest: "Aici se termină secțiunea 12." },
    { nume: "Spre Passeur de Pralognan", verb: "Spre Passeur de Pralognan", bucata: "De la Cormet de Roselend la Passeur de Pralognan", capat: "Ai ajuns la Passeur de Pralognan", rest: "Aici începe secțiunea 12." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 4110, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
