// UTMB, secțiunea 01: Chamonix – Les Houches. Metrii sunt de la Chamonix (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[59, 0], [219, 560], [379, 1040], [539, 1600], [699, 2140], [859, 2620], [1019, 3100], [1179, 3580], [1339, 4060], [1499, 4600], [1659, 4980], [1819, 5360], [1979, 5740], [2139, 6320], [2299, 6900], [2459, 7280], [2569, 7560], [2700, 8040]];
const BUCATI: Reteta["bucati"] = [
  // pedestrian asphalt Rue de l'Hôtel de Ville
  { de: 0, lat: 7, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential asphalt Allée du Majestic
  { de: 78, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // pedestrian paving_stones Place Balmat
  { de: 81, lat: 7, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // unclassified asphalt Avenue Ravanel le Rouge
  { de: 614, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // footway asphalt
  { de: 626, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // tertiary asphalt Allée Recteur Payot
  { de: 657, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential asphalt Route des Pècles
  { de: 713, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // tertiary asphalt Route des Gaillands
  { de: 1950, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // service compacted
  { de: 2068, lat: 4, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.1 },
  // track
  { de: 2157, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // footway dirt
  { de: 2179, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // track
  { de: 2196, lat: 2.6, pietris: 0.7, bolovani: 0.25, stanca: 0, mal: 0.4 },
  // path compacted  hiking
  { de: 2343, lat: 1, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path
  { de: 2373, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // footway compacted
  { de: 2421, lat: 1.8, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // path compacted
  { de: 2423, lat: 1, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // footway asphalt
  { de: 2455, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // unclassified asphalt Route des Pèlerins
  { de: 2464, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // tertiary asphalt Route des Gaillands
  { de: 2472, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // cycleway asphalt Chemin Napoléon
  { de: 3012, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // footway
  { de: 3023, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // footway asphalt
  { de: 3152, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // footway
  { de: 3161, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // footway asphalt
  { de: 3259, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // footway
  { de: 3267, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // footway asphalt
  { de: 3405, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // platform  Les Bossons
  { de: 3424, lat: 1, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // footway
  { de: 3437, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // footway asphalt
  { de: 3448, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // footway
  { de: 3762, lat: 1.8, pietris: 0.25, bolovani: 0.5, stanca: 0, mal: 0.4 },
  // footway asphalt
  { de: 3772, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // living_street asphalt Chemin Napoléon
  { de: 3936, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // tertiary asphalt Route du Foué
  { de: 4394, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential asphalt Route du Foué
  { de: 4478, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // tertiary asphalt Route du Foué
  { de: 4597, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential asphalt
  { de: 6053, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // tertiary asphalt Avenue des Alpages
  { de: 6636, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // residential asphalt Route de l'Aiguille Verte
  { de: 6704, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
  // footway asphalt Chemin des Arandellys
  { de: 6944, lat: 1.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0.4 },
  // tertiary asphalt Avenue des Alpages
  { de: 6961, lat: 5.5, pietris: 0, bolovani: 0, stanca: 0, mal: 0.1 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[0, 78, 7, "asfalt"], [78, 81, 4, "asfalt"], [81, 177, 7, "pavaj"], [177, 220, 7, "asfalt"], [220, 256, 7, "pavaj"], [256, 614, 7, "asfalt"], [614, 626, 4, "asfalt"], [626, 657, 1.8, "asfalt"], [657, 713, 5.5, "asfalt"], [713, 1950, 4, "asfalt"], [1950, 2068, 5.5, "asfalt"], [2455, 2464, 1.8, "asfalt"], [2464, 2472, 4, "asfalt"], [2472, 3012, 5.5, "asfalt"], [3012, 3023, 1.8, "asfalt"], [3152, 3161, 1.8, "asfalt"], [3259, 3267, 1.8, "asfalt"], [3405, 3424, 1.8, "asfalt"], [3448, 3762, 1.8, "asfalt"], [3772, 3936, 1.8, "asfalt"], [3936, 4394, 4, "asfalt"], [4394, 4478, 5.5, "asfalt"], [4478, 4597, 4, "asfalt"], [4597, 6053, 5.5, "asfalt"], [6053, 6636, 4, "asfalt"], [6636, 6704, 5.5, "asfalt"], [6704, 6944, 4, "asfalt"], [6944, 6961, 1.8, "asfalt"], [6961, 7568, 5.5, "asfalt"]];
// poduri pe hartă: 2421–2423  compacted; 2889–2924 Route des Gaillands asphalt; 4803–4816 Route des Gaillands asphalt; 6016–6044 Avenue des Alpages ; 7368–7381  asphalt
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Chamonix" }, { s: 7528, nume: "Les Houches" }];

const sectiunea: Reteta = {
  id: "utmb-01", nume: "UTMB 1: Chamonix – Les Houches", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 1",
  sensuri: [
    { nume: "Spre Les Houches", verb: "Spre Les Houches", bucata: "De la Chamonix la Les Houches", capat: "Ai ajuns la Les Houches", rest: "Aici se termină secțiunea 1." },
    { nume: "Spre Chamonix", verb: "Spre Chamonix", bucata: "De la Les Houches la Chamonix", capat: "Ai ajuns la Chamonix", rest: "Aici începe secțiunea 1." },
  ],
  video: "https://youtu.be/Je8HgdFJs-k", autor: "Trail With Ben", lungime: 7528, privire: [0, 0, 0], motor: 2, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  curti: [[-40, 330, 1, 14, "pavaj"], [-40, 330, -14, -1, "pavaj"], [330, 1300, 2, 4.5, "asfalt"], [330, 1300, -4.5, -2, "asfalt"]], linii: [[600, 2400, 0, true]], imprejmuiri: [[640, 800, -4.6, 1.5, "viu"], [640, 800, 4.6, 1.1, "beton"], [1450, 1600, 4, 0.75, "glisiera"]],
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [],
};
export default sectiunea;
