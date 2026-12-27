// UTMB, secțiunea 03: Col de Voza – Saint-Gervais. Metrii sunt de la Col de Voza (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[5760, -313], [5859, -113], [6030, 87], [6210, 387], [6390, 767], [6480, 947], [6660, 1427], [6750, 1707], [6930, 2187], [7020, 2367], [7200, 2847], [7380, 3327], [7560, 3807], [7830, 4487], [8010, 5147], [8280, 5947], [8460, 6447], [8640, 6887], [8820, 7487], [9000, 8047], [9180, 8507]];
const BUCATI: Reteta["bucati"] = [
  // track gravel Chemin du Delevret hiking
  { de: -40, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path   mountain_hiking
  { de: 2818, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track gravel
  { de: 2882, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path   mountain_hiking
  { de: 2967, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 3606, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path   mountain_hiking
  { de: 3670, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track ground Chemin de Montivon
  { de: 3788, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // track compacted Chemin de Montivon
  { de: 4536, lat: 2.0, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path rock Chemin du Chouet mountain_hiking
  { de: 6298, lat: 1.0, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // residential asphalt Route de la Mollaz
  { de: 6634, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // service
  { de: 6923, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // steps dirt
  { de: 6989, lat: 1.0, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // residential asphalt Route de la Mollaz
  { de: 7069, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // footway
  { de: 7577, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // service asphalt
  { de: 7621, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // secondary asphalt Avenue de Miage
  { de: 7660, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // tertiary asphalt Avenue du Mont d'Arbois
  { de: 7747, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path
  { de: 7884, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // residential asphalt Rue de la Comtesse
  { de: 7949, lat: 2.7, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[6634, 6923, 4, "asfalt"], [7069, 7577, 4, "asfalt"], [7621, 7660, 4, "asfalt"], [7660, 7747, 6, "asfalt"], [7747, 7884, 5.5, "asfalt"], [7949, 8035, 2.7, "asfalt"]];
// poduri pe hartă: niciunul
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Col de Voza" }, { s: 7995, nume: "Saint-Gervais" }];

const sectiunea: Reteta = {
  id: "utmb-03", nume: "UTMB 3: Col de Voza – Saint-Gervais", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 3",
  sensuri: [
    { nume: "Spre Saint-Gervais", verb: "Spre Saint-Gervais", bucata: "De la Col de Voza la Saint-Gervais", capat: "Ai ajuns la Saint-Gervais", rest: "Aici se termină secțiunea 3." },
    { nume: "Spre Col de Voza", verb: "Spre Col de Voza", bucata: "De la Saint-Gervais la Col de Voza", capat: "Ai ajuns la Col de Voza", rest: "Aici începe secțiunea 3." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 7995, privire: [0, 0, 0], motor: 2, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
