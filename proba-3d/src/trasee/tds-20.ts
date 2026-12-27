// TDS, secțiunea 20: Hauteluce – Lacul Girotte. Metrii sunt de la Hauteluce (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul (+ spre munte).
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[13980, -476], [14100, -238], [14220, 22], [14340, 429], [14460, 794], [14580, 1184], [14700, 1484], [14820, 1775], [14940, 2043], [15060, 2368], [15180, 2639], [15300, 2836], [15420, 3025], [15540, 3177], [15660, 3251], [15780, 3336], [15900, 3422], [16020, 3503], [16140, 3574], [16260, 3648], [16380, 3790], [16500, 4000], [16620, 4164], [16740, 4243], [16860, 4321], [17460, 4965], [17580, 5065], [17700, 5249], [17820, 5355], [17940, 5487], [18060, 5667], [18180, 5764], [18300, 5937], [18420, 6226], [18540, 6482], [18660, 6756], [18780, 7090], [18900, 7435], [19020, 7585]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 6, -1], [6, 2290, 1], [2290, 2416, -1], [2416, 2644, 1], [2644, 2762, -1], [2762, 2916, 1], [2916, 3002, -1], [3002, 3134, 1], [3134, 3184, -1], [3184, 3222, 1], [3222, 3342, -1], [3342, 3380, 1], [3380, 3536, -1], [3536, 3614, 1], [3614, 3710, -1], [3710, 4316, 1], [4316, 4380, -1], [4380, 4894, 1], [4894, 5010, -1], [5010, 5534, 1], [5534, 5922, -1], [5922, 6076, 1], [6076, 6140, -1], [6140, 7060, 1]];
const semn = (s: number) => (SUS.find(([a, b]) => s >= a && s <= b) ?? SUS[SUS.length - 1]!)[2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);
/** bucățile dintre a și b pe care versantul e de aceeași parte */
const parti = (a: number, b: number) => SUS.filter(([x, y]) => x < b && y > a).map(([x, y]) => [Math.max(x, a), Math.min(y, b)] as const).filter(([x, y]) => y - x > 1);

/** sorți care ies mereu la fel */
let samanta = 20; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.6]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 0.9 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }));
const gard = (a: number, b: number, d: number, h: number, fel: "lemn" | "sarma" | "zid" | "beton" | "metal" | "viu" | "glisiera") => parti(a, b).map(([x, y]): NonNullable<Reteta["imprejmuiri"]>[number] => [x, y, pe((x + y) / 2, d), h, fel]);
const curte = (a: number, b: number, d0: number, d1: number, fel: "asfalt" | "pavaj" | "beton" | "pietris") => parti(a, b).map(([x, y]): NonNullable<Reteta["curti"]>[number] => { const m = (x + y) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [x, y, Math.min(u, v), Math.max(u, v), fel]; });

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // străzile din Hauteluce
  { de: 300, lat: 5.2, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // șoseaua spre Annuit
  { de: 1810, lat: 3.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // ulița din Annuit
  { de: 1960, lat: 2.4, pietris: 0.6, bolovani: 0.15, stanca: 0, mal: 0.2, verde: 0.35 }, // coboară spre apă
  { de: 2290, lat: 3.2, pietris: 0.7, bolovani: 0.12, stanca: 0, mal: 0.1, verde: 0.15 }, // drumul morii
  { de: 2640, lat: 1.2, pietris: 0.35, bolovani: 0.2, stanca: 0, mal: 0.2, verde: 0.3 }, // Les Granges
  { de: 2860, lat: 1, pietris: 0.35, bolovani: 0.3, stanca: 0, mal: 0.35 }, // pe lângă pârâu
  { de: 3220, lat: 0.8, pietris: 0.3, bolovani: 0.3, stanca: 0, mal: 0.45 }, // serpentinele din pădure
  { de: 3780, lat: 1.1, pietris: 0.3, bolovani: 0.2, stanca: 0, mal: 0.35 }, // urcușul lin prin molidiș
  { de: 4660, lat: 1.2, pietris: 0.35, bolovani: 0.2, stanca: 0, mal: 0.25, verde: 0.2 }, // pajiștile de la Commanderie
  { de: 5060, lat: 0.6, pietris: 0.25, bolovani: 0.12, stanca: 0, mal: 0.3, verde: 0.2 },
  { de: 5900, lat: 0.55, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0.25, verde: 0.2 }, // pe creastă
  { de: 6400, lat: 0.8, pietris: 0.35, bolovani: 0.25, stanca: 0, mal: 0.35 }, // coborârea spre baraj
  { de: 6830, lat: 3.2, pietris: 0.85, bolovani: 0.12, stanca: 0, mal: 0.1 }, // drumul de la piciorul barajului
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, 300, 4, "asfalt"], [300, 1810, 5.2, "asfalt"], [1810, 1960, 3.6, "asfalt"]];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Hauteluce" }, { s: 310, nume: "Șoseaua spre Annuit" }, { s: 1000, nume: "Podul din cotitură" }, { s: 1810, nume: "Annuit" }, { s: 1965, nume: "Drumul care coboară la apă" }, { s: 2270, nume: "Podul peste Dorinet" }, { s: 2700, nume: "Les Granges" }, { s: 2900, nume: "Pe lângă pârâul Alpettaz" }, { s: 3220, nume: "Serpentinele din pădure" },
  { s: 3800, nume: "Urcușul prin molidiș" }, { s: 4700, nume: "Pajiștile de sus" }, { s: 5010, nume: "La Commanderie" }, { s: 5880, nume: "Creasta de iarbă" }, { s: 6380, nume: "Coliba de deasupra lacului" }, { s: 6480, nume: "Coborârea spre baraj" }, { s: 6840, nume: "Barajul Girotte" }, { s: 6980, nume: "Lacul Girotte" },
];

// Lacul Girotte: cercuri înscrise în conturul din harta IGN; coronamentul e la 1755 m
const APA = -148, CORONAMENT = -145.4;
const LACURI: Reteta["lacuri"] = ([[2538, -394, 306], [2776, 152, 259], [2678, -100, 285], [2538, -702, 152], [2314, -604, 110], [2930, 362, 110], [2678, 404, 67], [2244, -506, 77], [2790, 418, 67], [2384, -702, 77], [2384, -128, 62], [3014, 278, 49], [2692, -660, 52], [2958, -44, 49], [2496, 124, 43], [2846, -338, 42], [2860, 460, 34], [2692, -744, 25], [2328, -170, 33], [2202, -576, 30], [3042, 320, 28], [2622, 362, 32], [2454, 82, 24], [2398, -786, 22], [3028, 222, 28], [2608, -842, 21], [2230, -422, 25], [2888, -296, 23], [2678, -772, 21], [2650, 474, 15], [2748, -618, 18], [2692, -716, 32], [2384, -58, 14], [2986, -2, 23], [2734, 460, 17], [2300, -198, 18], [2426, 54, 12], [2300, -716, 15], [2902, 474, 14], [2426, -814, 12], [2846, -394, 14], [2202, -436, 15], [2524, 222, 14], [2510, 166, 16], [2958, -170, 12], [2398, -44, 18], [2286, -212, 14], [2230, -380, 12], [2426, 40, 15], [2804, -548, 11], [2566, -856, 9], [2930, -240, 10], [2202, -618, 10], [2636, 460, 11], [2580, -856, 8], [2888, -324, 11], [2776, -590, 9], [2762, -604, 12], [3042, 362, 9], [2930, 474, 9], [2790, -576, 8], [2356, -72, 9], [2370, -786, 7], [2272, -240, 9], [2958, -156, 12], [2230, -394, 15], [2944, 474, 8], [2412, -814, 8], [2216, -660, 7], [2972, -100, 6]] as [number, number, number][]).map(([x, z, r]) => [x, z, r, r, APA]);
/** contraforții barajului, dinspre Hauteluce spre celălalt mal, în metrii scenei (după poza aeriană) */
const CONTRAFORTI: [number, number][] = [[2234.1, -692.4], [2252.9, -704.8], [2269.5, -720.7], [2288.3, -736.1], [2307, -752.8], [2325.8, -769.4], [2344.5, -786.1], [2365.4, -800.7], [2384.1, -813.2], [2405, -826.5], [2427.9, -838.2], [2450.8, -848.6], [2473.7, -856.1], [2497.9, -861.1], [2521.6, -865.2], [2544.6, -870.2], [2568.7, -874.4], [2593.7, -876.9], [2622.9, -875.7]];
type Creasta = NonNullable<Reteta["creste"]>[number];
const beton = (linie: Creasta["linie"], panta = 9): Creasta => ({ linie, fete: [0, 45, 90, 135, 180, 225, 270, 315].map((g) => [g, panta] as [number, number]), margine: 5, pas: 0.6, colti: 0, praguri: 0, aplecat: 0, iarba: 0, jnepeni: 0, bolovani: 0 });
const BARAJ: Creasta[] = [
  { ...beton([[2176, -638, CORONAMENT, 2], [2234.1, -692.4, CORONAMENT, 2]]), goale: [[2176, -638, 9], [2190, -651, 9], [2205, -665, 9], [2220, -679, 9], ...CONTRAFORTI.map(([x, z]) => [x, z, 17] as [number, number, number])] },
  ...CONTRAFORTI.slice(1).map(([x1, z1], i): Creasta => { // bolta dintre doi contraforți, bombată spre lac
    const [x0, z0] = CONTRAFORTI[i]!, dx = x1 - x0, dz = z1 - z0, l = Math.hypot(dx, dz), nx = -dz / l, nz = dx / l;
    return beton(Array.from({ length: 11 }, (_, k) => { const a = (k / 10) * Math.PI, u = 0.5 - 0.5 * Math.cos(a), v = 3 + 10 * Math.sin(a); return [+(x0 + dx * u + nx * v).toFixed(1), +(z0 + dz * u + nz * v).toFixed(1), CORONAMENT, 0.6]; }));
  }),
  ...CONTRAFORTI.map(([x, z], i): Creasta => { const a = CONTRAFORTI[Math.max(0, i - 1)]!, b = CONTRAFORTI[Math.min(CONTRAFORTI.length - 1, i + 1)]!, l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l; return beton([[x + nx * -1, z + nz * -1, CORONAMENT, 1.8], [x + nx * 5, z + nz * 5, CORONAMENT, 1.8]]); }),
];

const STANCI: Reteta["stanci"] = camp([[2880, 3220, -5, 5, 40, 0.2, 0.7], [3220, 3780, -4, 4, 50, 0.2, 0.7], [3780, 4660, -5, 5, 40, 0.2, 0.8], [5060, 5900, -8, 8, 40, 0.2, 0.7], [6400, 6800, -5, 5, 30, 0.2, 0.7]]);

const sectiunea: Reteta = {
  id: "tds-20", nume: "TDS 20: Hauteluce – Lacul Girotte", descriere: "Traseul cursei TDS, secțiunea 20",
  sensuri: [
    { nume: "Spre Lacul Girotte", verb: "Spre Lacul Girotte", bucata: "De la Hauteluce la Lacul Girotte", capat: "Ai ajuns la Lacul Girotte", rest: "Aici se termină secțiunea 20." },
    { nume: "Spre Hauteluce", verb: "Spre Hauteluce", bucata: "De la Lacul Girotte la Hauteluce", capat: "Ai ajuns la Hauteluce", rest: "Aici începe secțiunea 20." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 6990, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, inierbat: 0.6, rauRupt: [0.6, 0.6, 0.5, 2.6],
  vreme: { toamna: 0, nori: 0, senin: 1 },
  lumina: { piatra: 1, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e, padure: 1.2 }, pamantTon: [0.75, 0.72, 0.66],
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, sus: SUS, lacuri: LACURI, creste: BARAJ,
  punti: [[2269, 2291, 3.2, 0, "metal"]],
  curti: [...curte(-40, 250, -4.5, 4.5, "asfalt")],
  imprejmuiri: [...gard(725, 745, -3.2, 0.9, "zid"), ...gard(992, 1016, -3.2, 0.9, "zid")], ziduriInLung: true,
  // în văile astea casele au parter de zid și cat de lemn; acoperișuri de tablă cenușie, de ardezie sau maro
  caseAltfel: Array.from({ length: 234 }, (_, k): NonNullable<Reteta["caseAltfel"]>[number] => [k, { pereti: (["lemn", "crem", "lemn", "alb", "lemn", "piatra", "lemn"] as const)[k % 7]!, acoperis: (["tabla", "ardezie", "maro"] as const)[k % 3]! }]),
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, marcaje: [],
  stalpi: [],
  pereti: [], arbori: [], codru: [], scari: [], cioturi: [], radacini: [[3240, 3780, 30], [3780, 4650, 30]], busteni: [], fiare: [],
  fete: [], plante: [[2860, 3220, "brusture", 0.5, -6, 6], [3780, 4650, "feriga", 0.6, -6, 6]],
  iarba: [[-40, 300, 0.25, 0.2, 0.1], [300, 1960, 0.5, 0.4, 0.3], [1960, 2860, 0.7, 0.5, 0.4], [2860, 3780, 0.7, 0.3, 0.3], [3780, 4660, 0.7, 0.3, 0.2], [4660, 5900, 0.6, 0.6, 0.3], [5900, 6400, 0.5, 0.5, 0.15], [6400, 6830, 0.6, 0.4, 0.2], [6830, 7060, 0.4, 0.3, 0.1]],
};
export default sectiunea;
