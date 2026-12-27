// UTMB, secțiunea 19: Arnouvaz – Grand Col Ferret. Metrii sunt de la Arnouvaz (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[8320, -414], [8420, -207], [8520, 0], [8620, 192], [8720, 384], [8820, 480], [8920, 576], [9020, 673], [9120, 769], [9220, 865], [9320, 1057], [9420, 1249], [9520, 1441], [9620, 1633], [9720, 1729], [9820, 1825], [9920, 2017], [10020, 2120], [10120, 2230], [10220, 2339], [10320, 2448], [10420, 2558], [10520, 2777], [10620, 2886], [10720, 2995], [10820, 3105], [10920, 3324], [11020, 3378], [11120, 3433], [11220, 3542], [11320, 3652], [11420, 3761], [11520, 3871], [11620, 3980], [11720, 4199], [11820, 4418], [11920, 4517], [12020, 4816]];
const BUCATI: Reteta["bucati"] = [
  // path dirt  mountain_hiking
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: -10, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path dirt  mountain_hiking
  { de: 10, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track ground
  { de: 2145, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path ground  mountain_hiking
  { de: 2174, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path ground  mountain_hiking
  { de: 4418, lat: 1.5, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: 1652–1658  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Arnouvaz" }, { s: 4418, nume: "Grand Col Ferret" }];

const sectiunea: Reteta = {
  id: "utmb-19", nume: "UTMB 19: Arnouvaz – Grand Col Ferret", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 19",
  sensuri: [
    { nume: "Spre Grand Col Ferret", verb: "Spre Grand Col Ferret", bucata: "De la Arnouvaz la Grand Col Ferret", capat: "Ai ajuns la Grand Col Ferret", rest: "Aici se termină secțiunea 19." },
    { nume: "Spre Arnouvaz", verb: "Spre Arnouvaz", bucata: "De la Grand Col Ferret la Arnouvaz", capat: "Ai ajuns la Arnouvaz", rest: "Aici începe secțiunea 19." },
  ],
  video: "https://youtu.be/P8sFOSV_bqQ", autor: "Trail With Ben", lungime: 4418, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
