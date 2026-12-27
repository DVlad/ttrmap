// TDS, secțiunea 11: Fort de la Platte – Passeur de Pralognan. Metrii sunt de la Fort de la Platte (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[30000, -595], [30120, -497], [30240, -399], [30360, -300], [30480, -202], [30600, -99], [30720, 79], [30840, 338], [30960, 452], [31080, 548], [31200, 726], [31320, 825], [31440, 1016], [31560, 1204], [31680, 1395], [31800, 1658], [31920, 1786], [32040, 2076], [32160, 2276], [32280, 2473], [32400, 2658], [32520, 2858], [32640, 3059], [32760, 3202], [32880, 3371], [33000, 3557], [33120, 3712], [33240, 3921], [33360, 4128], [33480, 4269], [33600, 4457], [33720, 4695], [33840, 4791], [33960, 4939], [34080, 5042], [34200, 5156], [34320, 5239], [34440, 5378], [34560, 5489], [34680, 5609], [34800, 5728], [34920, 5889], [35040, 5980], [35280, 6135], [35400, 6264], [35520, 6357], [35640, 6465], [35760, 6615]];
const BUCATI: Reteta["bucati"] = [
  // path
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 50, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 150, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 840, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 1670, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: 3940–3960  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Fort de la Platte" }, { s: 6160, nume: "Passeur de Pralognan" }];

const sectiunea: Reteta = {
  id: "tds-11", nume: "TDS 11: Fort de la Platte – Passeur de Pralognan", descriere: "Traseul cursei TDS, secțiunea 11",
  sensuri: [
    { nume: "Spre Passeur de Pralognan", verb: "Spre Passeur de Pralognan", bucata: "De la Fort de la Platte la Passeur de Pralognan", capat: "Ai ajuns la Passeur de Pralognan", rest: "Aici se termină secțiunea 11." },
    { nume: "Spre Fort de la Platte", verb: "Spre Fort de la Platte", bucata: "De la Passeur de Pralognan la Fort de la Platte", capat: "Ai ajuns la Fort de la Platte", rest: "Aici începe secțiunea 11." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 6160, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
