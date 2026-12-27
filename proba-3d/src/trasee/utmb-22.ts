// UTMB, secțiunea 22: La Fouly – Praz-de-Fort. Metrii sunt de la La Fouly (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[15420, -476], [15520, -95], [15620, 185], [15720, 464], [15820, 743], [15920, 1114], [16020, 1300], [16120, 1578], [16220, 1764], [16320, 1950], [16420, 2228], [16520, 2507], [16620, 2785], [16720, 3064], [16820, 3435], [16920, 3621], [17020, 3900], [17120, 3992], [17220, 4178], [17320, 4364], [17420, 4550], [17520, 4735], [17620, 5014], [17720, 5292], [17820, 5478], [17920, 5757], [18020, 6035], [18120, 6314], [18220, 6499], [18320, 6778], [18420, 7057], [18520, 7614], [18620, 7888], [18720, 8153]];
const BUCATI: Reteta["bucati"] = [
  // residential  Petite Combe
  { de: -40, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // tertiary  Route de Ferret
  { de: 50, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path dirt  hiking
  { de: 2702, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track asphalt
  { de: 2915, lat: 2.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // track
  { de: 3509, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // tertiary  Branche d'en Haut
  { de: 3942, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track
  { de: 5113, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // tertiary  Branche d'en Bas
  { de: 5821, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path   mountain_hiking
  { de: 6557, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path gravel  mountain_hiking
  { de: 6573, lat: 1, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 6611, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // residential  Planereuses
  { de: 6793, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, 50, 4, "asfalt"], [50, 2702, 5.5, "asfalt"], [2915, 3509, 2.6, "asfalt"], [3942, 5113, 5.5, "asfalt"], [5821, 6557, 5.5, "asfalt"], [6793, 7839, 4, "asfalt"]];
// poduri pe hartă: 2024–2042  ; 2851–2879  dirt; 3516–3536  ; 4252–4287  ; 6573–6602  gravel; 7088–7105 Planereuses 
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "La Fouly" }, { s: 7799, nume: "Praz-de-Fort" }];

const sectiunea: Reteta = {
  id: "utmb-22", nume: "UTMB 22: La Fouly – Praz-de-Fort", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 22",
  sensuri: [
    { nume: "Spre Praz-de-Fort", verb: "Spre Praz-de-Fort", bucata: "De la La Fouly la Praz-de-Fort", capat: "Ai ajuns la Praz-de-Fort", rest: "Aici se termină secțiunea 22." },
    { nume: "Spre La Fouly", verb: "Spre La Fouly", bucata: "De la Praz-de-Fort la La Fouly", capat: "Ai ajuns la La Fouly", rest: "Aici începe secțiunea 22." },
  ],
  video: "https://youtu.be/P8sFOSV_bqQ", autor: "Trail With Ben", lungime: 7799, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
