// TDS, secțiunea 10: Bourg-Saint-Maurice – Fort de la Platte. Metrii sunt de la Bourg-Saint-Maurice (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[25920, -352], [26040, 133], [26160, 392], [26280, 768], [26400, 902], [26520, 1152], [26640, 1309], [26760, 1441], [26880, 1515], [27000, 1645], [27120, 1799], [27240, 1868], [27360, 2062], [27480, 2180], [27600, 2306], [27720, 2449], [27840, 2530], [27960, 2631], [28080, 2796], [28200, 2884], [28320, 2979], [28440, 3074], [28560, 3236], [28680, 3359], [28800, 3454], [28920, 3608], [29040, 3708], [29160, 3826], [29280, 3937], [29400, 4108], [29520, 4207], [29640, 4324], [29760, 4482], [29880, 4587], [30000, 4735], [30120, 4833], [30240, 4931], [30360, 5030], [30480, 5128], [30600, 5231], [30720, 5409], [30840, 5668], [30960, 5782], [31080, 5878]];
const BUCATI: Reteta["bucati"] = [
  // pedestrian  Rue de la Bourgeat
  { de: -40, lat: 7, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // service  Montée des Écoles
  { de: 140, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // living_street asphalt Avenue John Fitzgerald Kennedy
  { de: 200, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // service  Montée des Écoles
  { de: 230, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // footway  Montée des Écoles
  { de: 260, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // residential asphalt Avenue John Fitzgerald Kennedy
  { de: 300, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // service
  { de: 590, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // footway
  { de: 640, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // unclassified asphalt Route du Replatet
  { de: 1050, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // footway  Ruelle Sainte-Rose
  { de: 1090, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // unclassified asphalt Ruelle Sainte-Rose
  { de: 1150, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path
  { de: 1250, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, 140, 7, "asfalt"], [200, 230, 4, "asfalt"], [300, 590, 4, "asfalt"], [1050, 1090, 4, "asfalt"], [1150, 1250, 4, "asfalt"]];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Bourg-Saint-Maurice" }, { s: 5330, nume: "Fort de la Platte" }];

const sectiunea: Reteta = {
  id: "tds-10", nume: "TDS 10: Bourg-Saint-Maurice – Fort de la Platte", descriere: "Traseul cursei TDS, secțiunea 10",
  sensuri: [
    { nume: "Spre Fort de la Platte", verb: "Spre Fort de la Platte", bucata: "De la Bourg-Saint-Maurice la Fort de la Platte", capat: "Ai ajuns la Fort de la Platte", rest: "Aici se termină secțiunea 10." },
    { nume: "Spre Bourg-Saint-Maurice", verb: "Spre Bourg-Saint-Maurice", bucata: "De la Fort de la Platte la Bourg-Saint-Maurice", capat: "Ai ajuns la Bourg-Saint-Maurice", rest: "Aici începe secțiunea 10." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 5330, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
