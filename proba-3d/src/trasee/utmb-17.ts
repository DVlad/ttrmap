// UTMB, secțiunea 17: Rifugio Bertone – Rifugio Bonatti. Metrii sunt de la Rifugio Bertone (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[2820, -570], [2920, -470], [3020, -270], [3120, -170], [3220, -70], [3320, 29], [3420, 227], [3520, 523], [3620, 819], [3720, 1213], [3820, 1509], [3920, 2002], [4020, 2298], [4120, 2496], [4220, 2693], [4320, 2890], [4420, 3186], [4520, 3482], [4620, 3778], [4720, 3877], [4820, 4173], [4920, 4370], [5020, 4666], [5120, 4863], [5220, 5061], [5320, 5258], [5420, 5357], [5520, 5653], [5620, 5948], [5720, 6244], [5820, 6442], [5920, 6738], [6020, 6935], [6120, 7034], [6220, 7132], [6320, 7231], [6420, 7428], [6520, 7635], [6620, 7945]];
const BUCATI: Reteta["bucati"] = [
  // path   mountain_hiking
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: 5338–5347  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Rifugio Bertone" }, { s: 7428, nume: "Rifugio Bonatti" }];

const sectiunea: Reteta = {
  id: "utmb-17", nume: "UTMB 17: Rifugio Bertone – Rifugio Bonatti", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 17",
  sensuri: [
    { nume: "Spre Rifugio Bonatti", verb: "Spre Rifugio Bonatti", bucata: "De la Rifugio Bertone la Rifugio Bonatti", capat: "Ai ajuns la Rifugio Bonatti", rest: "Aici se termină secțiunea 17." },
    { nume: "Spre Rifugio Bertone", verb: "Spre Rifugio Bertone", bucata: "De la Rifugio Bonatti la Rifugio Bertone", capat: "Ai ajuns la Rifugio Bertone", rest: "Aici începe secțiunea 17." },
  ],
  video: "https://youtu.be/P8sFOSV_bqQ", autor: "Trail With Ben", lungime: 7428, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
