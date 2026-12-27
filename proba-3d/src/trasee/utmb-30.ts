// UTMB, secțiunea 30: Col des Montets – La Flégère. Metrii sunt de la Col des Montets (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[15000, -419], [15100, -209], [15200, 0], [15300, 341], [15400, 683], [15500, 1016], [15600, 1113], [15700, 1210], [15800, 1404], [15900, 1502], [16000, 1599], [16100, 1696], [16200, 1793], [16300, 1890], [16400, 1987], [16500, 2084], [16600, 2181], [16700, 2376], [16800, 2473], [16900, 2667], [17000, 2861], [17100, 3055], [17200, 3250], [17300, 3347], [17400, 3444], [17500, 3638], [17600, 3832], [17700, 3930], [17800, 4027], [17900, 4318], [18000, 4512], [18100, 4706], [18200, 4804], [18300, 4998], [18400, 5192], [18500, 5386], [18600, 5483], [18700, 5581], [18800, 5678], [18900, 5775], [19000, 5872], [19100, 5969], [19200, 6066], [19300, 6260], [19400, 6358], [19500, 6455], [19600, 6552], [19700, 6746], [19800, 6843], [19900, 7037], [20000, 7132], [20100, 7417]];
const BUCATI: Reteta["bucati"] = [
  // path
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // service
  { de: -9, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // secondary asphalt Route des Montets
  { de: -5, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path   hiking
  { de: 5, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path fine_gravel Un courtil bien sauvage hiking
  { de: 548, lat: 1, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // service compacted  hiking
  { de: 570, lat: 4, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // path   mountain_hiking
  { de: 619, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // secondary asphalt Route des Montets
  { de: 786, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track unpaved Chemin de Trélechamps hiking
  { de: 871, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // service
  { de: 1210, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // secondary asphalt Route des Montets
  { de: 1278, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path
  { de: 1330, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track compacted
  { de: 6280, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path unpaved  mountain_hiking
  { de: 7074, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-5, 5, 6, "asfalt"], [786, 871, 6, "asfalt"], [1278, 1330, 6, "asfalt"]];
// poduri pe hartă: 4594–4602 Sentier des Gardes ground; 6868–6876  compacted
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Col des Montets" }, { s: 7037, nume: "La Flégère" }];

const sectiunea: Reteta = {
  id: "utmb-30", nume: "UTMB 30: Col des Montets – La Flégère", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 30",
  sensuri: [
    { nume: "Spre La Flégère", verb: "Spre La Flégère", bucata: "De la Col des Montets la La Flégère", capat: "Ai ajuns la La Flégère", rest: "Aici se termină secțiunea 30." },
    { nume: "Spre Col des Montets", verb: "Spre Col des Montets", bucata: "De la La Flégère la Col des Montets", capat: "Ai ajuns la Col des Montets", rest: "Aici începe secțiunea 30." },
  ],
  video: "https://youtu.be/9klxOKLcuQw", autor: "Trail With Ben", lungime: 7037, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
