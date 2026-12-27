// UTMB, secțiunea 21: La Peule – La Fouly. Metrii sunt de la La Peule (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[13020, -399], [13120, -100], [13220, 202], [13320, 505], [13420, 606], [13520, 909], [13620, 1111], [13720, 1212], [13820, 1414], [13920, 1616], [14020, 1818], [14120, 2020], [14220, 2323], [14320, 2526], [14420, 2829], [14520, 3031], [14620, 3233], [14720, 3435], [14820, 3827], [14920, 3922], [15020, 4303], [15120, 4684], [15220, 4969], [15320, 5255], [15420, 5540], [15520, 5921], [15620, 6201], [15720, 6480]];
const BUCATI: Reteta["bucati"] = [
  // path ground  mountain_hiking
  { de: -40, lat: 1.5, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path
  { de: -25, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track gravel
  { de: 0, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path   mountain_hiking
  { de: 24, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // tertiary asphalt Ferret
  { de: 3603, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path grass
  { de: 3758, lat: 1.5, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 3911, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // tertiary  Le Clou
  { de: 5174, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential  Petite Combe
  { de: 5871, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[3603, 3758, 5.5, "asfalt"], [5174, 5871, 5.5, "asfalt"], [5871, 6056, 4, "asfalt"]];
// poduri pe hartă: 3497–3511  ; 4233–4246  ; 5076–5088  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "La Peule" }, { s: 6016, nume: "La Fouly" }];

const sectiunea: Reteta = {
  id: "utmb-21", nume: "UTMB 21: La Peule – La Fouly", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 21",
  sensuri: [
    { nume: "Spre La Fouly", verb: "Spre La Fouly", bucata: "De la La Peule la La Fouly", capat: "Ai ajuns la La Fouly", rest: "Aici se termină secțiunea 21." },
    { nume: "Spre La Peule", verb: "Spre La Peule", bucata: "De la La Fouly la La Peule", capat: "Ai ajuns la La Peule", rest: "Aici începe secțiunea 21." },
  ],
  video: "https://youtu.be/P8sFOSV_bqQ", autor: "Trail With Ben", lungime: 6016, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
