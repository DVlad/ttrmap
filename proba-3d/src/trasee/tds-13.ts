// TDS, secțiunea 13: Cormet de Roselend – Col de la Sauce. Metrii sunt de la Cormet de Roselend (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Lateralul e în metri de la mijlocul potecii: + spre munte, − spre vale (`sus` spune care e muntele, unde relieful nu știe).
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[37680, -57], [37800, 587], [37920, 1012], [38040, 1209], [38160, 1403], [38280, 1558], [38400, 1661], [38520, 1771], [38640, 1869], [38760, 2035], [38880, 2151], [39000, 2255], [39120, 2381], [39240, 2478], [39360, 2724], [39480, 2917]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 88, -1], [88, 880, 1], [880, 2225, -1], [2225, 2395, 1], [2395, 2960, -1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)![2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);
const lat2 = (s: number, a: number, b: number): [number, number] => { const [u, v] = [pe(s, a), pe(s, b)]; return [Math.min(u, v), Math.max(u, v)]; };

/** sorți care ies mereu la fel */
let samanta = 13; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.55]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1), l0 = bucataLat(s) / 2; return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), l0 + 0.3 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.45]; }));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 0.8, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0.1, verde: 0.4 }, // pajiștea de sub șosea
  { de: 22, lat: 6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // peste șosea
  { de: 34, lat: 6, pietris: 0.85, bolovani: 0.05, stanca: 0, mal: 0 }, // parcarea de pietriș
  { de: 100, lat: 4, pietris: 0.8, bolovani: 0.08, stanca: 0, mal: 0.15 }, // drumul de pietriș
  { de: 1062, lat: 1.2, pietris: 0.35, bolovani: 0.2, stanca: 0, mal: 0.25 }, // poteca se desparte de drum
  { de: 1230, lat: 0.8, pietris: 0.25, bolovani: 0.15, stanca: 0, mal: 0.25 },
  { de: 1640, lat: 1, pietris: 0.6, bolovani: 0.6, stanca: 0.1, mal: 0.1 }, // peste pârâu
  { de: 1668, lat: 0.8, pietris: 0.3, bolovani: 0.2, stanca: 0, mal: 0.35 },
  { de: 2230, lat: 0.9, pietris: 0.5, bolovani: 0.35, stanca: 0, mal: 0.35 }, // pe lângă făgașul spălat
  { de: 2330, lat: 0.7, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0.25 },
  { de: 2880, lat: 2.4, pietris: 0.75, bolovani: 0.15, stanca: 0, mal: 0 }, // drumul din șa
];
const bucataLat = (s: number) => [...BUCATI].reverse().find((q) => q.de <= s)?.lat ?? 1;
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [];
const LOCURI: Reteta["locuri"] = [{ s: 0, nume: "Cormet de Roselend" }, { s: 110, nume: "Drumul de pietriș" }, { s: 1062, nume: "Poteca se desparte de drum" }, { s: 1650, nume: "Pârâul Dou" }, { s: 1945, nume: "Coturile" }, { s: 2230, nume: "Făgașul spălat de ape" }, { s: 2480, nume: "Coasta de sub șa" }, { s: 2900, nume: "Col de la Sauce" }];

const AFLORIMENTE: Reteta["aflorimente"] = [];
const STANCI: Reteta["stanci"] = camp([[110, 1050, -8, 8, 70, 0.15, 0.6], [1070, 1640, -9, 9, 60, 0.15, 0.7], [1625, 1675, -9, 9, 60, 0.2, 0.9], [1675, 2230, -8, 8, 60, 0.15, 0.6], [2230, 2330, -4, 5, 40, 0.12, 0.5], [2330, 2880, -9, 9, 45, 0.15, 0.6]]);
const PERICULOASE: Reteta["periculoase"] = [];

const sectiunea: Reteta = {
  id: "tds-13", nume: "TDS 13: Cormet de Roselend – Col de la Sauce", descriere: "Traseul cursei TDS, secțiunea 13",
  sensuri: [
    { nume: "Spre Col de la Sauce", verb: "Spre Col de la Sauce", bucata: "De la Cormet de Roselend la Col de la Sauce", capat: "Ai ajuns la Col de la Sauce", rest: "Aici se termină secțiunea 13." },
    { nume: "Spre Cormet de Roselend", verb: "Spre Cormet de Roselend", bucata: "De la Col de la Sauce la Cormet de Roselend", capat: "Ai ajuns la Cormet de Roselend", rest: "Aici începe secțiunea 13." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 2911, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, inierbat: 0.6, brauriZare: true,
  vreme: { toamna: 0, nori: 0, senin: 1 }, zareDinPoza: 0.9, jnepeni: 130,
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, sus: SUS,
  // șoseaua din șa, după poza aeriană
  sosele: [[6.5, [-365.4, 1123.2], [-340.4, 1123.2], [-302.8, 1116.1], [-261.1, 1105.7], [-223.5, 1095.2], [-181.8, 1080.6], [-152.6, 1059.8], [-140.1, 1034.8], [-135.5, 1001.4], [-134.6, 963.9], [-130.9, 934.7], [-119.2, 909.7], [-98.3, 886.7], [-65.0, 863.8], [-31.6, 843.8], [1.8, 830.4], [43.5, 824.2], [85.3, 824.6], [135.4, 833.3]]],
  curti: [[34, 100, ...lat2(60, -10, 6), "pietris"]],
  lanturi: [], periculoase: PERICULOASE, hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, marcaje: [], stalpi: [], pereti: [], arbori: [], codru: [],
  fete: [], plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [], iarba: [[-40, 1062, 0.4, 0.4, 0.1], [1062, 2230, 0.5, 0.5, 0.12], [2230, 2960, 0.35, 0.45, 0.05]],
};
export default sectiunea;
