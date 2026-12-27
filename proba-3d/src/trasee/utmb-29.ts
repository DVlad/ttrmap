// UTMB, secțiunea 29: Vallorcine – Col des Montets. Metrii sunt de la Vallorcine (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[13300, -304], [13400, 0], [13500, 309], [13600, 617], [13700, 926], [13800, 1234], [13900, 1440], [14000, 1646], [14100, 1954], [14200, 2263], [14300, 2471], [14400, 2785], [14500, 2994], [14600, 3308], [14700, 3517], [14800, 3727], [14900, 4041], [15000, 4250], [15100, 4460], [15200, 4669], [15300, 5010]];
const BUCATI: Reteta["bucati"] = [
  // service asphalt
  { de: -40, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // footway ground
  { de: -26, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // service asphalt
  { de: 322, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // footway ground
  { de: 331, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // service  Route du Tacul
  { de: 365, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // unclassified asphalt Avenue de la Gare
  { de: 449, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path asphalt Chemin des Écureuils
  { de: 561, lat: 1, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // path  Chemin des Écureuils
  { de: 565, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track dirt Chemin des Écureuils
  { de: 1693, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // residential
  { de: 1718, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track
  { de: 2400, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // secondary asphalt Route du Col
  { de: 2451, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track
  { de: 2492, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 2537, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 2635, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // service
  { de: 2936, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // secondary asphalt Route du Col
  { de: 2980, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // service
  { de: 3143, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // secondary asphalt Route du Col
  { de: 3235, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track ground  hiking
  { de: 3282, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // service   hiking
  { de: 3311, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // path dirt  hiking
  { de: 3328, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // service
  { de: 4660, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // secondary asphalt Route des Montets
  { de: 4664, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path   hiking
  { de: 4674, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, -26, 4, "asfalt"], [322, 331, 4, "asfalt"], [449, 561, 4, "asfalt"], [561, 565, 1, "asfalt"], [1718, 2400, 4, "asfalt"], [2451, 2492, 6, "asfalt"], [2980, 3143, 6, "asfalt"], [3235, 3282, 6, "asfalt"], [4664, 4674, 6, "asfalt"]];
// poduri pe hartă: 565–570 Chemin des Écureuils ; 1693–1704 Chemin des Écureuils dirt; 3460–3478  ; 3643–3670  ; 3760–3772  ; 4080–4089  ; 4121–4131  ; 4162–4168  ; 4185–4193  ; 4245–4250  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Vallorcine" }, { s: 4669, nume: "Col des Montets" }];

const sectiunea: Reteta = {
  id: "utmb-29", nume: "UTMB 29: Vallorcine – Col des Montets", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 29",
  sensuri: [
    { nume: "Spre Col des Montets", verb: "Spre Col des Montets", bucata: "De la Vallorcine la Col des Montets", capat: "Ai ajuns la Col des Montets", rest: "Aici se termină secțiunea 29." },
    { nume: "Spre Vallorcine", verb: "Spre Vallorcine", bucata: "De la Col des Montets la Vallorcine", capat: "Ai ajuns la Vallorcine", rest: "Aici începe secțiunea 29." },
  ],
  video: "https://youtu.be/9klxOKLcuQw", autor: "Trail With Ben", lungime: 4669, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
