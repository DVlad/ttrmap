// UTMB, secțiunea 23: Praz-de-Fort – Champex-Lac. Metrii sunt de la Praz-de-Fort (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[18520, -185], [18620, 89], [18720, 354], [18820, 707], [18920, 883], [19020, 1148], [19120, 1590], [19220, 1855], [19320, 2033], [19420, 2123], [19520, 2258], [19620, 2393], [19720, 2528], [19820, 2663], [19920, 2843], [20020, 2933], [20120, 3113], [20220, 3203], [20320, 3383], [20420, 3473], [20520, 3653], [20620, 3833], [20720, 3923], [20820, 4013], [20920, 4193], [21020, 4283], [21120, 4372], [21220, 4552], [21320, 4642], [21420, 4822], [21520, 5002], [21620, 5452]];
const BUCATI: Reteta["bucati"] = [
  // residential  Chemin de la Vallo
  { de: -40, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // tertiary  Route de Ferret
  { de: 47, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential
  { de: 112, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track
  { de: 246, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // residential pebblestone
  { de: 572, lat: 4, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // residential
  { de: 733, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track
  { de: 1013, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // residential
  { de: 1889, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // tertiary  Issert
  { de: 1943, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential
  { de: 2213, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track
  { de: 2319, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path   hiking
  { de: 2410, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 2890, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path   mountain_hiking
  { de: 3228, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 4545, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // service
  { de: 4706, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // track
  { de: 4723, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path   demanding_mountain_hiking
  { de: 4795, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // service
  { de: 4933, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // path   hiking
  { de: 4967, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // service asphalt  mountain_hiking
  { de: 5143, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path   hiking
  { de: 5168, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track asphalt  hiking
  { de: 5542, lat: 2.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // path   hiking
  { de: 5579, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track asphalt  hiking
  { de: 5594, lat: 2.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // service asphalt  hiking
  { de: 5628, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, 47, 4, "asfalt"], [47, 112, 5.5, "asfalt"], [112, 246, 4, "asfalt"], [733, 1013, 4, "asfalt"], [1889, 1943, 4, "asfalt"], [1943, 2213, 5.5, "asfalt"], [2213, 2319, 4, "asfalt"], [5143, 5168, 4, "asfalt"], [5542, 5579, 2.6, "asfalt"], [5594, 5628, 2.6, "asfalt"], [5628, 5672, 4, "asfalt"]];
// poduri pe hartă: 59–81 Route de Ferret ; 1895–1909  ; 3386–3392  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Praz-de-Fort" }, { s: 5632, nume: "Champex-Lac" }];

const sectiunea: Reteta = {
  id: "utmb-23", nume: "UTMB 23: Praz-de-Fort – Champex-Lac", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 23",
  sensuri: [
    { nume: "Spre Champex-Lac", verb: "Spre Champex-Lac", bucata: "De la Praz-de-Fort la Champex-Lac", capat: "Ai ajuns la Champex-Lac", rest: "Aici se termină secțiunea 23." },
    { nume: "Spre Praz-de-Fort", verb: "Spre Praz-de-Fort", bucata: "De la Champex-Lac la Praz-de-Fort", capat: "Ai ajuns la Praz-de-Fort", rest: "Aici începe secțiunea 23." },
  ],
  video: "https://youtu.be/P8sFOSV_bqQ", autor: "Trail With Ben", lungime: 5632, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
