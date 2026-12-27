// TDS, secțiunea 3: Alpe Berrio Blanc – Arpettes. Metrii sunt de la Alpe Berrio Blanc (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[14280, -485], [14400, -62], [14520, 226], [14640, 492], [14760, 708], [14880, 1004], [15120, 1929], [15240, 2297], [15360, 2530], [15480, 2859], [15600, 3258], [15720, 3662], [15840, 3912], [15960, 4187], [16080, 4384], [16200, 4700], [16320, 4833], [16440, 4962], [16560, 5169]];
const BUCATI: Reteta["bucati"] = [
  // track
  { de: -40, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // unclassified asphalt
  { de: 4100, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path
  { de: 4200, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[4100, 4200, 4, "asfalt"]];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Alpe Berrio Blanc" }, { s: 4760, nume: "Arpettes" }];

const sectiunea: Reteta = {
  id: "tds-03", nume: "TDS 3: Alpe Berrio Blanc – Arpettes", descriere: "Traseul cursei TDS, secțiunea 3",
  sensuri: [
    { nume: "Spre Arpettes", verb: "Spre Arpettes", bucata: "De la Alpe Berrio Blanc la Arpettes", capat: "Ai ajuns la Arpettes", rest: "Aici se termină secțiunea 3." },
    { nume: "Spre Alpe Berrio Blanc", verb: "Spre Alpe Berrio Blanc", bucata: "De la Arpettes la Alpe Berrio Blanc", capat: "Ai ajuns la Alpe Berrio Blanc", rest: "Aici începe secțiunea 3." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 4760, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
