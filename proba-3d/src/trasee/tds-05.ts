// TDS, secțiunea 5: Lacul Verney – Petit-Saint-Bernard. Metrii sunt de la Lacul Verney (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[18000, -204], [18120, 210], [18360, 649], [18480, 809], [18600, 897], [18720, 1013], [18840, 1171], [18960, 1289], [19080, 1495], [19200, 1801], [19320, 2089], [19440, 2389], [19560, 2606], [19680, 2715], [19800, 2801], [19920, 2882], [20040, 2985], [20160, 3194], [20280, 3392], [20400, 3583], [20520, 3770], [20640, 4041], [20760, 4346]];
const BUCATI: Reteta["bucati"] = [
  // track
  { de: -40, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 470, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 1190, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 1270, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 3110, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 3420, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // service
  { de: 3910, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // primary asphalt
  { de: 3970, lat: 1, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[3970, 4010, 1, "asfalt"]];
// poduri pe hartă: 0–20  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Lacul Verney" }, { s: 3970, nume: "Petit-Saint-Bernard" }];

const sectiunea: Reteta = {
  id: "tds-05", nume: "TDS 5: Lacul Verney – Petit-Saint-Bernard", descriere: "Traseul cursei TDS, secțiunea 5",
  sensuri: [
    { nume: "Spre Petit-Saint-Bernard", verb: "Spre Petit-Saint-Bernard", bucata: "De la Lacul Verney la Petit-Saint-Bernard", capat: "Ai ajuns la Petit-Saint-Bernard", rest: "Aici se termină secțiunea 5." },
    { nume: "Spre Lacul Verney", verb: "Spre Lacul Verney", bucata: "De la Petit-Saint-Bernard la Lacul Verney", capat: "Ai ajuns la Lacul Verney", rest: "Aici începe secțiunea 5." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 3970, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
