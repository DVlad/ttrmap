// UTMB, secțiunea 13: Rifugio Elisabetta – Arête du Mont Favre. Metrii sunt de la Rifugio Elisabetta (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[31340, -20], [31460, 280], [31700, 980], [31820, 1360], [32060, 2120], [32300, 2880], [32540, 3360], [32780, 3660], [33020, 3860], [33380, 4220], [33740, 4600], [34220, 5160], [34700, 5640], [34820, 5740], [34940, 5820], [35180, 6300]];
const BUCATI: Reteta["bucati"] = [
  // path
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: -24, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path   mountain_hiking
  { de: 24, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track   mountain_hiking
  { de: 257, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 319, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path pebblestone  mountain_hiking
  { de: 491, lat: 1, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track gravel Strada Lago Combal Rifugio Elisabetta
  { de: 1615, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path ground  demanding_mountain_hiking
  { de: 3186, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: 479–491  ; 4216–4227  ground
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Rifugio Elisabetta" }, { s: 5795, nume: "Arête du Mont Favre" }];

const sectiunea: Reteta = {
  id: "utmb-13", nume: "UTMB 13: Rifugio Elisabetta – Arête du Mont Favre", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 13",
  sensuri: [
    { nume: "Spre Arête du Mont Favre", verb: "Spre Arête du Mont Favre", bucata: "De la Rifugio Elisabetta la Arête du Mont Favre", capat: "Ai ajuns la Arête du Mont Favre", rest: "Aici se termină secțiunea 13." },
    { nume: "Spre Rifugio Elisabetta", verb: "Spre Rifugio Elisabetta", bucata: "De la Arête du Mont Favre la Rifugio Elisabetta", capat: "Ai ajuns la Rifugio Elisabetta", rest: "Aici începe secțiunea 13." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 5795, privire: [0, 0, 0], motor: 2, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
