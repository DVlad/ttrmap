// UTMB, secțiunea 08: La Balme – Croix du Bonhomme. Metrii sunt de la La Balme (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[16260, -559], [16520, -179], [16780, 121], [16910, 321], [17170, 701], [17430, 901], [17560, 1281], [17690, 1561], [17820, 1741], [18080, 2041], [18340, 2521], [18600, 2921], [18860, 3121], [19120, 3501], [19380, 3801], [19640, 4181], [19900, 4661], [20160, 5141], [20420, 5421], [20550, 5721], [20680, 6101]];
const BUCATI: Reteta["bucati"] = [
  // track
  { de: -40, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 380, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 947, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 1499, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: 1527–1533 Ancienne Route Nationale 202 
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "La Balme" }, { s: 5676, nume: "Croix du Bonhomme" }];

const sectiunea: Reteta = {
  id: "utmb-08", nume: "UTMB 8: La Balme – Croix du Bonhomme", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 8",
  sensuri: [
    { nume: "Spre Croix du Bonhomme", verb: "Spre Croix du Bonhomme", bucata: "De la La Balme la Croix du Bonhomme", capat: "Ai ajuns la Croix du Bonhomme", rest: "Aici se termină secțiunea 8." },
    { nume: "Spre La Balme", verb: "Spre La Balme", bucata: "De la Croix du Bonhomme la La Balme", capat: "Ai ajuns la La Balme", rest: "Aici începe secțiunea 8." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 5676, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
