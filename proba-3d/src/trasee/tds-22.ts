// TDS, secțiunea 22: Tête de Roselette – Notre-Dame de la Gorge. Metrii sunt de la Tête de Roselette (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[22620, -485], [22740, -410], [22860, -50], [22980, 219], [23100, 670], [23220, 1089], [23340, 1498], [23460, 1919], [23580, 2310], [23700, 2693], [23820, 3052], [23940, 3331], [24060, 3550], [24180, 3762], [24300, 4021], [24420, 4226], [24540, 4463], [24660, 4690], [24780, 4930], [24900, 5144], [25020, 5264], [25140, 5397], [25260, 5751], [25380, 6016], [25500, 6418]];
const BUCATI: Reteta["bucati"] = [
  // track
  { de: -40, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 3070, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track  Chemin de Nant Borrant à la Roselette
  { de: 3410, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path  Chemin de Nant Borrant à la Roselette
  { de: 3650, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track  Chemin dit de la Sainte-Chapelle
  { de: 5500, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path
  { de: 5710, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Tête de Roselette" }, { s: 5870, nume: "Notre-Dame de la Gorge" }];

const sectiunea: Reteta = {
  id: "tds-22", nume: "TDS 22: Tête de Roselette – Notre-Dame de la Gorge", descriere: "Traseul cursei TDS, secțiunea 22",
  sensuri: [
    { nume: "Spre Notre-Dame de la Gorge", verb: "Spre Notre-Dame de la Gorge", bucata: "De la Tête de Roselette la Notre-Dame de la Gorge", capat: "Ai ajuns la Notre-Dame de la Gorge", rest: "Aici se termină secțiunea 22." },
    { nume: "Spre Tête de Roselette", verb: "Spre Tête de Roselette", bucata: "De la Notre-Dame de la Gorge la Tête de Roselette", capat: "Ai ajuns la Tête de Roselette", rest: "Aici începe secțiunea 22." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 5870, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
