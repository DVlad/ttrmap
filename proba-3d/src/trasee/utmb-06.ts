// UTMB, secțiunea 06: Les Contamines – Notre-Dame de la Gorge. Metrii sunt de la Les Contamines (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[12880, -227], [13010, 73], [13140, 553], [13270, 953], [13530, 1633], [13660, 2033], [13790, 2513], [13920, 2893], [14050, 3273], [14180, 3653], [14310, 4133]];
const BUCATI: Reteta["bucati"] = [
  // service
  { de: -40, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // residential asphalt Chemin du P'Tou
  { de: 66, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // secondary asphalt Route de Notre-Dame-de-la-Gorge
  { de: 114, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track gravel
  { de: 436, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // footway earth
  { de: 463, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path gravel  mountain_hiking
  { de: 558, lat: 1, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // footway
  { de: 685, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // footway fine_gravel
  { de: 700, lat: 1.8, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path   mountain_hiking
  { de: 762, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path pebblestone  mountain_hiking
  { de: 775, lat: 1, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path wood Passerelle à Pop
  { de: 1232, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path fine_gravel
  { de: 1257, lat: 1, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // residential asphalt Chemin des Hameaux de Lay
  { de: 1411, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // footway
  { de: 1579, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path
  { de: 1601, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path fine_gravel
  { de: 1616, lat: 1, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // footway
  { de: 1627, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // secondary asphalt Route de Notre-Dame-de-la-Gorge
  { de: 1947, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // track
  { de: 1965, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // service asphalt
  { de: 3373, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // service ground
  { de: 3531, lat: 4, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // path ground Sentier Botanique
  { de: 3567, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path fine_gravel
  { de: 3970, lat: 1, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track fine_gravel Chemin dit de la Sainte-Chapelle
  { de: 4017, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // tertiary asphalt Route de Notre-Dame-de-la-Gorge
  { de: 4055, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // path fine_gravel
  { de: 4076, lat: 1, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track fine_gravel Chemin dit de la Sainte-Chapelle
  { de: 4151, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // footway ground
  { de: 4154, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track fine_gravel Chemin dit de la Sainte-Chapelle
  { de: 4183, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path fine_gravel
  { de: 4186, lat: 1, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[66, 114, 4, "asfalt"], [114, 436, 6, "asfalt"], [1411, 1579, 4, "asfalt"], [1947, 1965, 6, "asfalt"], [3373, 3531, 4, "asfalt"], [4055, 4076, 5.5, "asfalt"]];
// poduri pe hartă: 762–775  ; 1232–1257 Passerelle à Pop wood; 1601–1616  ; 1791–1800  ; 1947–1965 Route de Notre-Dame-de-la-Gorge asphalt
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Les Contamines" }, { s: 4169, nume: "Notre-Dame de la Gorge" }];

const sectiunea: Reteta = {
  id: "utmb-06", nume: "UTMB 6: Les Contamines – Notre-Dame de la Gorge", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 6",
  sensuri: [
    { nume: "Spre Notre-Dame de la Gorge", verb: "Spre Notre-Dame de la Gorge", bucata: "De la Les Contamines la Notre-Dame de la Gorge", capat: "Ai ajuns la Notre-Dame de la Gorge", rest: "Aici se termină secțiunea 6." },
    { nume: "Spre Les Contamines", verb: "Spre Les Contamines", bucata: "De la Notre-Dame de la Gorge la Les Contamines", capat: "Ai ajuns la Les Contamines", rest: "Aici începe secțiunea 6." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 4169, privire: [0, 0, 0], motor: 2, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
