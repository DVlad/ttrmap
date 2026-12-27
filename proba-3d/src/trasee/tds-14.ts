// TDS, secțiunea 14: Col de la Sauce – La Gittaz. Metrii sunt de la Col de la Sauce (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[39120, -529], [39240, -432], [39360, -186], [39480, 7], [39600, 282], [39720, 542], [39840, 825], [39960, 1093], [40080, 1378], [40200, 1608], [40320, 1796], [40440, 2087], [40560, 2378], [40680, 2576], [40800, 2845], [40920, 3067], [41040, 3347], [41160, 3633], [41280, 3866], [41400, 4119]];
const BUCATI: Reteta["bucati"] = [
  // path
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: 1550–1600  ; 2150–2160  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Col de la Sauce" }, { s: 4690, nume: "La Gittaz" }];

const sectiunea: Reteta = {
  id: "tds-14", nume: "TDS 14: Col de la Sauce – La Gittaz", descriere: "Traseul cursei TDS, secțiunea 14",
  sensuri: [
    { nume: "Spre La Gittaz", verb: "Spre La Gittaz", bucata: "De la Col de la Sauce la La Gittaz", capat: "Ai ajuns la La Gittaz", rest: "Aici se termină secțiunea 14." },
    { nume: "Spre Col de la Sauce", verb: "Spre Col de la Sauce", bucata: "De la La Gittaz la Col de la Sauce", capat: "Ai ajuns la Col de la Sauce", rest: "Aici începe secțiunea 14." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 4690, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
