// UTMB, secțiunea 12: Col de la Seigne – Rifugio Elisabetta. Metrii sunt de la Col de la Seigne (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[28460, -115], [28580, 65], [28700, 445], [28940, 1025], [29180, 1425], [29540, 1805], [29900, 2285], [30260, 2665], [30380, 2945], [30500, 3145], [30740, 3705], [30980, 4365], [31100, 4665], [31340, 5345], [31460, 5645]];
const BUCATI: Reteta["bucati"] = [
  // path   mountain_hiking
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 5341, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path   mountain_hiking
  { de: 5389, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: 1139–1154  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Col de la Seigne" }, { s: 5365, nume: "Rifugio Elisabetta" }];

const sectiunea: Reteta = {
  id: "utmb-12", nume: "UTMB 12: Col de la Seigne – Rifugio Elisabetta", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 12",
  sensuri: [
    { nume: "Spre Rifugio Elisabetta", verb: "Spre Rifugio Elisabetta", bucata: "De la Col de la Seigne la Rifugio Elisabetta", capat: "Ai ajuns la Rifugio Elisabetta", rest: "Aici se termină secțiunea 12." },
    { nume: "Spre Col de la Seigne", verb: "Spre Col de la Seigne", bucata: "De la Rifugio Elisabetta la Col de la Seigne", capat: "Ai ajuns la Col de la Seigne", rest: "Aici începe secțiunea 12." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 5365, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
