// UTMB, secțiunea 27: Trient – Catogne. Metrii sunt de la Trient (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[7200, -488], [7300, -293], [7400, 0], [7500, 366], [7600, 732], [7700, 976], [7800, 1343], [7900, 1709], [8000, 1902], [8100, 2192], [8200, 2289], [8300, 2385], [8400, 2482], [8500, 2579], [8600, 2646], [8700, 2704], [8800, 2772], [8900, 2869], [9000, 2936], [9100, 2994], [9200, 3062], [9300, 3159], [9400, 3255], [9500, 3304], [9600, 3381], [9700, 3449], [9800, 3545], [9900, 3642], [10000, 3739], [10100, 3835], [10200, 3932], [10300, 4029], [10400, 4125], [10500, 4317], [10600, 4413], [10700, 4606], [10800, 4798], [10900, 5086], [11000, 5278], [11100, 5471], [11200, 5663], [11300, 5956], [11400, 6260]];
const BUCATI: Reteta["bucati"] = [
  // residential
  { de: -40, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track
  { de: 963, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // residential
  { de: 1639, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // service  Pré de la Rue
  { de: 1727, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // path   mountain_hiking
  { de: 1829, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track  Tornays
  { de: 2270, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path   mountain_hiking
  { de: 2350, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, 963, 4, "asfalt"], [1639, 1727, 4, "asfalt"]];
// poduri pe hartă: 931–950  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Trient" }, { s: 5855, nume: "Catogne" }];

const sectiunea: Reteta = {
  id: "utmb-27", nume: "UTMB 27: Trient – Catogne", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 27",
  sensuri: [
    { nume: "Spre Catogne", verb: "Spre Catogne", bucata: "De la Trient la Catogne", capat: "Ai ajuns la Catogne", rest: "Aici se termină secțiunea 27." },
    { nume: "Spre Trient", verb: "Spre Trient", bucata: "De la Catogne la Trient", capat: "Ai ajuns la Trient", rest: "Aici începe secțiunea 27." },
  ],
  video: "https://youtu.be/9klxOKLcuQw", autor: "Trail With Ben", lungime: 5855, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
