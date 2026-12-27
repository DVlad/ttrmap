// UTMB, secțiunea 20: Grand Col Ferret – La Peule. Metrii sunt de la Grand Col Ferret (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[11520, -547], [11620, -438], [11720, -219], [11820, 0], [11920, 99], [12020, 398], [12120, 697], [12220, 995], [12320, 1294], [12420, 1592], [12520, 1891], [12620, 2090], [12720, 2389], [12820, 2688], [12920, 2891], [13020, 3190], [13120, 3489], [13220, 3791], [13320, 4094]];
const BUCATI: Reteta["bucati"] = [
  // path dirt  mountain_hiking
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path ground  mountain_hiking
  { de: 0, lat: 1.5, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path
  { de: 3564, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track gravel
  { de: 3589, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path   mountain_hiking
  { de: 3613, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Grand Col Ferret" }, { s: 3589, nume: "La Peule" }];

const sectiunea: Reteta = {
  id: "utmb-20", nume: "UTMB 20: Grand Col Ferret – La Peule", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 20",
  sensuri: [
    { nume: "Spre La Peule", verb: "Spre La Peule", bucata: "De la Grand Col Ferret la La Peule", capat: "Ai ajuns la La Peule", rest: "Aici se termină secțiunea 20." },
    { nume: "Spre Grand Col Ferret", verb: "Spre Grand Col Ferret", bucata: "De la La Peule la Grand Col Ferret", capat: "Ai ajuns la Grand Col Ferret", rest: "Aici începe secțiunea 20." },
  ],
  video: "https://youtu.be/P8sFOSV_bqQ", autor: "Trail With Ben", lungime: 3589, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
