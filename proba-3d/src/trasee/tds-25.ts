// TDS, secțiunea 25: Col de Tricot – Bellevue. Metrii sunt de la Col de Tricot (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[31860, -487], [31980, -343], [32100, -269], [32220, -174], [32340, -69], [32460, 10], [32580, 287], [32700, 660], [32820, 868], [32940, 1141], [33060, 1486], [33180, 1677], [33300, 1908], [33420, 2116], [33540, 2324], [33660, 2540], [33780, 2660], [33900, 2760], [34020, 2877], [34140, 3060], [34260, 3254], [34380, 3556], [34500, 3766], [34620, 4149], [34740, 4440], [34860, 4552], [34980, 4971]];
const BUCATI: Reteta["bucati"] = [
  // path
  { de: -40, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track  Route des Gens
  { de: 4580, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: 2510–2540 Passerelle de Bionnassay 
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Col de Tricot" }, { s: 4580, nume: "Bellevue" }];

const sectiunea: Reteta = {
  id: "tds-25", nume: "TDS 25: Col de Tricot – Bellevue", descriere: "Traseul cursei TDS, secțiunea 25",
  sensuri: [
    { nume: "Spre Bellevue", verb: "Spre Bellevue", bucata: "De la Col de Tricot la Bellevue", capat: "Ai ajuns la Bellevue", rest: "Aici se termină secțiunea 25." },
    { nume: "Spre Col de Tricot", verb: "Spre Col de Tricot", bucata: "De la Bellevue la Col de Tricot", capat: "Ai ajuns la Col de Tricot", rest: "Aici începe secțiunea 25." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 4580, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
