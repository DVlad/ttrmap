// TDS, secțiunea 18: Plan du Mont – Beaufort. Metrii sunt de la Plan du Mont (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[8100, -580], [8220, -398], [8340, -208], [8460, 59], [8580, 349], [8700, 583], [8820, 927], [8940, 1231], [9060, 1640], [9180, 1910], [9300, 2283], [9420, 2538], [9540, 2785], [9660, 3073], [9780, 3264], [9900, 3455], [10020, 3668], [10140, 3964], [10260, 4220], [10380, 4544], [10500, 4749], [10620, 5041], [10740, 5652]];
const BUCATI: Reteta["bucati"] = [
  // track
  { de: -40, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 110, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // unclassified asphalt Route du Plan du Mont
  { de: 750, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path
  { de: 1890, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // tertiary asphalt Route des Curtillets
  { de: 4140, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // secondary asphalt Route de Roselend
  { de: 4800, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // service  Montée du Dard
  { de: 5170, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // secondary asphalt Grande Rue
  { de: 5310, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[750, 1890, 4, "asfalt"], [4140, 4800, 5.5, "asfalt"], [4800, 5170, 6, "asfalt"], [5310, 5490, 6, "asfalt"]];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Plan du Mont" }, { s: 5450, nume: "Beaufort" }];

const sectiunea: Reteta = {
  id: "tds-18", nume: "TDS 18: Plan du Mont – Beaufort", descriere: "Traseul cursei TDS, secțiunea 18",
  sensuri: [
    { nume: "Spre Beaufort", verb: "Spre Beaufort", bucata: "De la Plan du Mont la Beaufort", capat: "Ai ajuns la Beaufort", rest: "Aici se termină secțiunea 18." },
    { nume: "Spre Plan du Mont", verb: "Spre Plan du Mont", bucata: "De la Beaufort la Plan du Mont", capat: "Ai ajuns la Plan du Mont", rest: "Aici începe secțiunea 18." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 5450, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
