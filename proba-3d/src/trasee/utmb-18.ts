// UTMB, secțiunea 18: Rifugio Bonatti – Arnouvaz. Metrii sunt de la Rifugio Bonatti (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[6020, -493], [6120, -394], [6220, -296], [6320, -197], [6420, 0], [6520, 207], [6620, 517], [6720, 724], [6820, 931], [6920, 1138], [7020, 1345], [7120, 1655], [7220, 1862], [7320, 2069], [7420, 2379], [7520, 2689], [7620, 2896], [7720, 3103], [7820, 3413], [7920, 3724], [8020, 4034], [8120, 4344], [8220, 4551], [8320, 4861], [8420, 5068], [8520, 5275], [8620, 5467], [8720, 5659], [8820, 5755], [8920, 5851]];
const BUCATI: Reteta["bucati"] = [
  // path   mountain_hiking
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 5265, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path dirt  mountain_hiking
  { de: 5285, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Rifugio Bonatti" }, { s: 5275, nume: "Arnouvaz" }];

const sectiunea: Reteta = {
  id: "utmb-18", nume: "UTMB 18: Rifugio Bonatti – Arnouvaz", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 18",
  sensuri: [
    { nume: "Spre Arnouvaz", verb: "Spre Arnouvaz", bucata: "De la Rifugio Bonatti la Arnouvaz", capat: "Ai ajuns la Arnouvaz", rest: "Aici se termină secțiunea 18." },
    { nume: "Spre Rifugio Bonatti", verb: "Spre Rifugio Bonatti", bucata: "De la Arnouvaz la Rifugio Bonatti", capat: "Ai ajuns la Rifugio Bonatti", rest: "Aici începe secțiunea 18." },
  ],
  video: "https://youtu.be/P8sFOSV_bqQ", autor: "Trail With Ben", lungime: 5275, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
