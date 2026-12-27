// UTMB, secțiunea 07: Notre-Dame de la Gorge – La Balme. Metrii sunt de la Notre-Dame de la Gorge (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[14180, -516], [14310, -36], [14700, 624], [14960, 1024], [15090, 1324], [15220, 1524], [15350, 1724], [15480, 1924], [15740, 2404], [15870, 2804], [16000, 3184], [16130, 3464], [16260, 3664], [16520, 4044], [16780, 4344], [16910, 4544]];
const BUCATI: Reteta["bucati"] = [
  // path fine_gravel
  { de: -40, lat: 1, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track fine_gravel Chemin dit de la Sainte-Chapelle
  { de: -18, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // footway ground
  { de: -15, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track fine_gravel Chemin dit de la Sainte-Chapelle
  { de: 14, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path fine_gravel
  { de: 17, lat: 1, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // unclassified fine_gravel
  { de: 64, lat: 4, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // path wood Pont de la Gorge
  { de: 66, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track stone Voie Romaine mountain_hiking
  { de: 81, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
// poduri pe hartă: 66–76 Pont de la Gorge wood; 1354–1366 Pont Romain rock; 4044–4053  
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Notre-Dame de la Gorge" }, { s: 4223, nume: "La Balme" }];

const sectiunea: Reteta = {
  id: "utmb-07", nume: "UTMB 7: Notre-Dame de la Gorge – La Balme", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 7",
  sensuri: [
    { nume: "Spre La Balme", verb: "Spre La Balme", bucata: "De la Notre-Dame de la Gorge la La Balme", capat: "Ai ajuns la La Balme", rest: "Aici se termină secțiunea 7." },
    { nume: "Spre Notre-Dame de la Gorge", verb: "Spre Notre-Dame de la Gorge", bucata: "De la La Balme la Notre-Dame de la Gorge", capat: "Ai ajuns la Notre-Dame de la Gorge", rest: "Aici începe secțiunea 7." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 4223, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
