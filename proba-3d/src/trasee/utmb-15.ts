// UTMB, secțiunea 15: Maison Vieille – Courmayeur. Metrii sunt de la Maison Vieille (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[36740, -334], [36980, 346], [37220, 1106], [37450, 1486], [37560, 2066], [37670, 2246], [37890, 2646], [38000, 2846], [38110, 3046], [38220, 3446], [38330, 3866], [38550, 4546]];
const BUCATI: Reteta["bucati"] = [
  // path ground  mountain_hiking
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: -10, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path ground
  { de: 1062, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 1293, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path   mountain_hiking
  { de: 1949, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // residential
  { de: 4233, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[4233, 4643, 4, "asfalt"]];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Maison Vieille" }, { s: 4603, nume: "Courmayeur" }];

const sectiunea: Reteta = {
  id: "utmb-15", nume: "UTMB 15: Maison Vieille – Courmayeur", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 15",
  sensuri: [
    { nume: "Spre Courmayeur", verb: "Spre Courmayeur", bucata: "De la Maison Vieille la Courmayeur", capat: "Ai ajuns la Courmayeur", rest: "Aici se termină secțiunea 15." },
    { nume: "Spre Maison Vieille", verb: "Spre Maison Vieille", bucata: "De la Courmayeur la Maison Vieille", capat: "Ai ajuns la Maison Vieille", rest: "Aici începe secțiunea 15." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 4603, privire: [0, 0, 0], motor: 2, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
