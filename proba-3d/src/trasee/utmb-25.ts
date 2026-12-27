// UTMB, secțiunea 25: Plan de l'Au – La Giète. Metrii sunt de la Plan de l'Au (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[1400, -400], [1500, -200], [1600, 101], [1700, 403], [1800, 705], [1900, 1007], [2000, 1208], [2100, 1410], [2200, 1611], [2300, 1712], [2400, 1812], [2500, 1913], [2600, 2014], [2700, 2114], [2800, 2215], [2900, 2316], [3000, 2416], [3100, 2618], [3200, 2819], [3300, 2920], [3400, 3020], [3500, 3071], [3600, 3192], [3700, 3262], [3800, 3373], [3900, 3453], [4000, 3524], [4100, 3624], [4200, 3725], [4300, 3926], [4400, 4128], [4500, 4329], [4600, 4430], [4700, 4631], [4800, 4832], [4900, 5034], [5000, 5235], [5100, 5436], [5200, 5537], [5300, 5839], [5400, 6040], [5500, 6242], [5600, 6544], [5700, 6862]];
const BUCATI: Reteta["bucati"] = [
  // service  Le Plan de l'Au
  { de: -40, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // track  Le Plan de l'Au
  { de: -12, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path   mountain_hiking
  { de: 1454, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Plan de l'Au" }, { s: 6544, nume: "La Giète" }];

const sectiunea: Reteta = {
  id: "utmb-25", nume: "UTMB 25: Plan de l'Au – La Giète", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 25",
  sensuri: [
    { nume: "Spre La Giète", verb: "Spre La Giète", bucata: "De la Plan de l'Au la La Giète", capat: "Ai ajuns la La Giète", rest: "Aici se termină secțiunea 25." },
    { nume: "Spre Plan de l'Au", verb: "Spre Plan de l'Au", bucata: "De la La Giète la Plan de l'Au", capat: "Ai ajuns la Plan de l'Au", rest: "Aici începe secțiunea 25." },
  ],
  video: "https://youtu.be/9klxOKLcuQw", autor: "Trail With Ben", lungime: 6544, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
