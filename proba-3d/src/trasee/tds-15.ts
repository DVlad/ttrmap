// TDS, secțiunea 15: La Gittaz – Col de la Gittaz. Metrii sunt de la La Gittaz (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[60, 20], [180, 178], [300, 320], [420, 413], [540, 521], [660, 620], [780, 792], [900, 872], [1020, 1076], [1140, 1179], [1260, 1351], [1380, 1465], [1500, 1691], [1620, 1911], [1740, 2122], [1860, 2321], [1980, 2513], [2100, 2706], [2220, 2903], [2340, 3115], [2460, 3279], [2580, 3383], [2700, 3496], [2820, 3596], [2940, 3795], [3060, 3903], [3180, 4172], [3300, 4367], [3420, 4648], [3540, 4855], [3660, 4963], [3780, 5166], [3900, 5364], [4020, 5546], [4140, 5647], [4260, 5907]];
/** sorți care ies mereu la fel */
let samanta = 15; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** pietre împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime]; pe potecă nu cade niciuna */
const camp = (l: [number, number, number, number, number, number, number, number?][], liber = 0.9) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.55]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), +(Math.sign(d) * Math.max(Math.abs(d), liber + w * 0.65)).toFixed(2), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 0.5, pietris: 0.15, bolovani: 0.12, stanca: 0, mal: 0.15, verde: 0.35 }, // prin pajiștea de deasupra caselor
  { de: 230, lat: 0.45, pietris: 0.2, bolovani: 0.15, stanca: 0, mal: 0.3 }, // urcușul pe spinarea de iarbă
  { de: 870, lat: 0.42, pietris: 0.12, bolovani: 0.08, stanca: 0, mal: 0.3, verde: 0.2 }, // pe coastă, spre vest
  { de: 1392, lat: 0.6, pietris: 0.2, bolovani: 0.12, stanca: 0, mal: 0.15, verde: 0.35 },
  { de: 1556, lat: 3.6, pietris: 0.85, bolovani: 0.08, stanca: 0, mal: 0.15 }, // drumul de pietriș din vale
  { de: 1694, lat: 3, pietris: 0.8, bolovani: 0.15, stanca: 0, mal: 0.35 }, // serpentinele
  { de: 3112, lat: 2.6, pietris: 0.45, bolovani: 0.12, stanca: 0, mal: 0.1, verde: 0.35 }, // cele două făgașe de pe spinare
  { de: 3300, lat: 2, pietris: 0.5, bolovani: 0.2, stanca: 0, mal: 0.15 },
  { de: 3400, lat: 1.1, pietris: 0.35, bolovani: 0.15, stanca: 0, mal: 0.25 },
  { de: 3548, lat: 0.8, pietris: 0.7, bolovani: 0.5, stanca: 0, mal: 0.2 }, // firul de apă
  { de: 3568, lat: 0.6, pietris: 0.25, bolovani: 0.12, stanca: 0, mal: 0.3 },
  { de: 4040, lat: 0.45, pietris: 0.12, bolovani: 0.08, stanca: 0, mal: 0.1, verde: 0.4 },
  { de: 4395, lat: 0.7, pietris: 0.75, bolovani: 0.3, stanca: 0, mal: 0.4 }, // prin ruptura albicioasă
  { de: 4540, lat: 0.6, pietris: 0.35, bolovani: 0.2, stanca: 0, mal: 0.3 },
  { de: 4690, lat: 0.45, pietris: 0.12, bolovani: 0.12, stanca: 0, mal: 0.2, verde: 0.3 },
  { de: 4985, lat: 1.4, pietris: 0.6, bolovani: 0.15, stanca: 0, mal: 0.3 }, // poteca lată de pământ
  { de: 5185, lat: 0.6, pietris: 0.3, bolovani: 0.2, stanca: 0, mal: 0.15, verde: 0.2 },
  { de: 5215, lat: 0.9, pietris: 0.7, bolovani: 0.3, stanca: 0, mal: 0.2 },
  { de: 5310, lat: 0.6, pietris: 0.4, bolovani: 0.35, stanca: 0, mal: 0.1, verde: 0.2 }, // printre pietrele din șa
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "La Gittaz" }, { s: 240, nume: "Spinarea de iarbă" }, { s: 880, nume: "Coasta de deasupra lui La Gittaz" }, { s: 1558, nume: "Drumul de pietriș" }, { s: 1694, nume: "Serpentinele" }, { s: 2086, nume: "Șopronul de lângă drum" }, { s: 3130, nume: "Ruina de piatră" }, { s: 3348, nume: "Capul ravenei" },
  { s: 3558, nume: "Firul de apă" }, { s: 3960, nume: "Pajiștile de sus" }, { s: 4400, nume: "Ruptura albicioasă" }, { s: 4600, nume: "Șaua de iarbă" }, { s: 5000, nume: "Poteca lată" }, { s: 5380, nume: "Col de la Gittaz" },
];
const STANCI: Reteta["stanci"] = camp([
  [0, 230, -12, 12, 26, 0.2, 0.7], [230, 860, -10, 10, 44, 0.15, 0.6], [870, 1390, -9, 9, 24, 0.15, 0.5], [3340, 3356, -6, 6, 24, 0.15, 0.6], [3546, 3570, -7, 7, 40, 0.15, 0.6], [3580, 3960, -10, 10, 26, 0.2, 0.7],
  [4395, 4540, -9, 9, 90, 0.12, 0.6], [4740, 4980, -14, 14, 34, 0.2, 0.9], [5010, 5190, -14, 12, 30, 0.2, 0.9], [5210, 5410, -16, 18, 200, 0.2, 1.1],
]);
const FETE: Reteta["fete"] = [[3338, 3358, -9, 9, "grohotis", 0.6], [3548, 3568, -8, 8, "grohotis", 0.6], [4395, 4520, -8, 16, "pamant", 0.8], [4395, 4520, -8, 16, "grohotis", 0.4], [5215, 5310, -2, 2, "grohotis", 0.4]];

const sectiunea: Reteta = {
  id: "tds-15", nume: "TDS 15: La Gittaz – Col de la Gittaz", descriere: "Traseul cursei TDS, secțiunea 15",
  sensuri: [
    { nume: "Spre Col de la Gittaz", verb: "Spre Col de la Gittaz", bucata: "De la La Gittaz la Col de la Gittaz", capat: "Ai ajuns la Col de la Gittaz", rest: "Aici se termină secțiunea 15." },
    { nume: "Spre La Gittaz", verb: "Spre La Gittaz", bucata: "De la Col de la Gittaz la La Gittaz", capat: "Ai ajuns la La Gittaz", rest: "Aici începe secțiunea 15." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 5388, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, inierbat: 0.6, vreme: { toamna: 0, nori: 0, senin: 1 }, gheata: 700, brauriZare: true, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI,
  // ruina de lângă drum e fără acoperiș; șopronul are tablă
  caseAltfel: [[1, { fel: -1 }], [2, { etaje: 1, pereti: "piatra", acoperis: "tabla" }], [3, { fel: -1 }]],
  imprejmuiri: [[3127, 3138, 3.6, 1.2, "zid"], [3127, 3138, 9.6, 1.2, "zid"]], ziduriInLung: true,
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [], sus: [],
  fete: FETE, plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [[-40, 230, 0.8, 0.5, 0.4], [230, 870, 0.6, 0.5, 0.2], [870, 1550, 0.6, 0.5, 0.2], [1550, 3110, 0.45, 0.4, 0.15], [3110, 3560, 0.35, 0.4, 0.05], [3560, 4390, 0.35, 0.4, 0.05], [4390, 4560, 0.25, 0.3, 0], [4560, 5190, 0.35, 0.4, 0.05], [5190, 5450, 0.25, 0.3, 0]],
};
export default sectiunea;
