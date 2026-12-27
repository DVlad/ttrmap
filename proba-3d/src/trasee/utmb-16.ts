// UTMB, secțiunea 16: Courmayeur – Rifugio Bertone. Metrii sunt de la Courmayeur (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[120, 150], [220, 450], [320, 650], [420, 850], [520, 1050], [620, 1250], [720, 1450], [820, 1650], [920, 1749], [1020, 1949], [1120, 2049], [1220, 2149], [1320, 2249], [1420, 2349], [1520, 2449], [1620, 2549], [1720, 2649], [1820, 2749], [1920, 2849], [2020, 2949], [2120, 3049], [2220, 3149], [2320, 3249], [2420, 3349], [2520, 3449], [2620, 3549], [2720, 3649], [2820, 3749], [2920, 3849], [3020, 4049], [3120, 4149], [3220, 4249], [3320, 4348], [3420, 4546], [3520, 4842]];
const BUCATI: Reteta["bucati"] = [
  // service
  { de: 0, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // residential asphalt Viale Monte Bianco
  { de: 24, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // pedestrian paving_stones Viale Monte Bianco
  { de: 66, lat: 7, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential  Strada del Villair hiking
  { de: 181, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track
  { de: 1678, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // unclassified   hiking
  { de: 1769, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track ground  mountain_hiking
  { de: 1779, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path   mountain_hiking
  { de: 1846, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[24, 66, 4, "asfalt"], [66, 181, 7, "pavaj"], [181, 1678, 4, "asfalt"], [1769, 1779, 4, "asfalt"]];
// poduri pe hartă: 1769–1779  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Courmayeur" }, { s: 4319, nume: "Rifugio Bertone" }];

const sectiunea: Reteta = {
  id: "utmb-16", nume: "UTMB 16: Courmayeur – Rifugio Bertone", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 16",
  sensuri: [
    { nume: "Spre Rifugio Bertone", verb: "Spre Rifugio Bertone", bucata: "De la Courmayeur la Rifugio Bertone", capat: "Ai ajuns la Rifugio Bertone", rest: "Aici se termină secțiunea 16." },
    { nume: "Spre Courmayeur", verb: "Spre Courmayeur", bucata: "De la Rifugio Bertone la Courmayeur", capat: "Ai ajuns la Courmayeur", rest: "Aici începe secțiunea 16." },
  ],
  video: "https://youtu.be/P8sFOSV_bqQ", autor: "Trail With Ben", lungime: 4319, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
