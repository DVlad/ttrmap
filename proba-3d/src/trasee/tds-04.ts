// TDS, secțiunea 4: Arpettes – Lacul Verney. Metrii sunt de la Arpettes (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[15960, -573], [16080, -376], [16200, -60], [16320, 73], [16440, 202], [16560, 409], [16680, 645], [16800, 847], [16920, 1125], [17040, 1405], [17160, 1699], [17280, 1958], [17400, 2159], [17520, 2418], [17640, 2528], [17760, 2718], [17880, 2989], [18000, 3406], [18120, 3820]];
const BUCATI: Reteta["bucati"] = [
  // path
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 160, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 760, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 870, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 1620, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 2790, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: 1740–1760  ; 3610–3630  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Arpettes" }, { s: 3610, nume: "Lacul Verney" }];

const sectiunea: Reteta = {
  id: "tds-04", nume: "TDS 4: Arpettes – Lacul Verney", descriere: "Traseul cursei TDS, secțiunea 4",
  sensuri: [
    { nume: "Spre Lacul Verney", verb: "Spre Lacul Verney", bucata: "De la Arpettes la Lacul Verney", capat: "Ai ajuns la Lacul Verney", rest: "Aici se termină secțiunea 4." },
    { nume: "Spre Arpettes", verb: "Spre Arpettes", bucata: "De la Lacul Verney la Arpettes", capat: "Ai ajuns la Arpettes", rest: "Aici începe secțiunea 4." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 3610, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
