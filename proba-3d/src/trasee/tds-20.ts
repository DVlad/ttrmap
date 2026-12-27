// TDS, secțiunea 20: Hauteluce – Lacul Girotte. Metrii sunt de la Hauteluce (s = 0). Secunda din film ↔ metrul vine din kilometrii și altitudinile scrise pe imagine.
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul (+ spre munte).
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[13980, -476], [14100, -238], [14205, -15], [14220, 40], [14240, 130], [14265, 210], [14290, 285], [14320, 362], [14350, 455], [14390, 565], [14430, 722], [14470, 830], [14510, 930], [14550, 1030], [14590, 1140], [14630, 1220], [14670, 1305], [14710, 1405], [14750, 1500], [14780, 1580], [14820, 1692], [14860, 1765], [14880, 1802], [14905, 1862], [14920, 1945], [14940, 2000], [14990, 2130], [15025, 2280], [15065, 2374], [15115, 2480], [15165, 2585], [15190, 2640], [15235, 2705], [15265, 2745], [15280, 2768], [15325, 2845], [15400, 2960], [15460, 3050], [15520, 3118], [15600, 3215], [15660, 3258], [15720, 3300], [15780, 3336], [15900, 3422], [16020, 3503], [16140, 3574], [16260, 3648], [16380, 3790], [16520, 4018], [16620, 4164], [16740, 4243], [16860, 4321], [17000, 4470], [17160, 4640], [17200, 4695], [17290, 4785], [17440, 4940], [17543, 5042], [17580, 5075], [17700, 5249], [17820, 5355], [17940, 5487], [18060, 5667], [18180, 5764], [18310, 5945], [18420, 6226], [18480, 6370], [18540, 6482], [18610, 6640], [18645, 6722], [18665, 6785], [18700, 6815], [18715, 6850], [18728, 6880], [18742, 6905], [18760, 6945], [18780, 6985], [18900, 7435], [19020, 7585]];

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
  { de: -40, lat: 5, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // piața bisericii și strada mare din Hauteluce
  { de: 290, lat: 6.2, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // șoseaua
  { de: 715, lat: 4.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // drumul mai îngust, de la podul cu parapet de lemn încolo
  { de: 1810, lat: 3.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // ulița din Annuit
  { de: 1945, lat: 2.8, pietris: 0.75, bolovani: 0.06, stanca: 0, mal: 0.1 }, // drumul de pietriș care coboară la apă
  { de: 2296, lat: 3.4, pietris: 0.85, bolovani: 0.06, stanca: 0, mal: 0.05 }, // drumul morii
  { de: 2640, lat: 2.4, pietris: 0.35, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.55 }, // făgașele prin crâng și prin fâneață
  { de: 2760, lat: 5, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // peste șoseaua din Les Granges
  { de: 2776, lat: 2.4, pietris: 0.75, bolovani: 0.06, stanca: 0, mal: 0.05, verde: 0.3 }, // pe lângă case
  { de: 2985, lat: 2.4, pietris: 0.7, bolovani: 0.12, stanca: 0, mal: 0.15, verde: 0.1 }, // pe marginea pădurii
  { de: 3205, lat: 2, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.15, verde: 0.75 }, // drumul se pierde în iarbă
  { de: 3240, lat: 0.45, pietris: 0.25, bolovani: 0.06, stanca: 0, mal: 0.2, verde: 0.2 }, // firul de pe coasta de iarbă
  { de: 3322, lat: 1.3, pietris: 0.35, bolovani: 0.2, stanca: 0, mal: 0.45 }, // serpentinele din pădure
  { de: 3700, lat: 1.4, pietris: 0.35, bolovani: 0.3, stanca: 0, mal: 0.4 },
  { de: 3985, lat: 0.6, pietris: 0.35, bolovani: 0.12, stanca: 0, mal: 0.15 }, // poiana cu șura veche
  { de: 4135, lat: 1.1, pietris: 0.3, bolovani: 0.15, stanca: 0, mal: 0.3 },
  { de: 4238, lat: 0.5, pietris: 0.3, bolovani: 0.08, stanca: 0, mal: 0.2, verde: 0.2 }, // poiana cu brusturi
  { de: 4345, lat: 1.5, pietris: 0.6, bolovani: 0.15, stanca: 0, mal: 0.4 }, // drumul vechi prin molidiș
  { de: 4665, lat: 0.5, pietris: 0.2, bolovani: 0.05, stanca: 0, mal: 0.15, verde: 0.35 }, // fâneața de sus
  { de: 4776, lat: 1.8, pietris: 0.75, bolovani: 0.15, stanca: 0, mal: 0.1 }, // capătul drumului
  { de: 4796, lat: 0.42, pietris: 0.2, bolovani: 0.05, stanca: 0, mal: 0.15, verde: 0.35 }, // spre casa de sus
  { de: 5036, lat: 1.2, pietris: 0.6, bolovani: 0.12, stanca: 0, mal: 0.1 }, // terasa casei
  { de: 5062, lat: 0.42, pietris: 0.2, bolovani: 0.05, stanca: 0, mal: 0.2, verde: 0.3 }, // coasta de iarbă
  { de: 5275, lat: 0.9, pietris: 0.6, bolovani: 0.45, stanca: 0, mal: 0.35 }, // printre tufe, pe pietriș
  { de: 5368, lat: 0.4, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.25, verde: 0.35 }, // fâneața
  { de: 5660, lat: 0.45, pietris: 0.12, bolovani: 0.05, stanca: 0, mal: 0.45 }, // făgașul adânc
  { de: 6090, lat: 0.4, pietris: 0.1, bolovani: 0.03, stanca: 0, mal: 0.25, verde: 0.35 }, // pe deasupra lacului
  { de: 6480, lat: 0.5, pietris: 0.2, bolovani: 0.08, stanca: 0, mal: 0.3 }, // printre arini
  { de: 6715, lat: 1.6, pietris: 0.4, bolovani: 0.05, stanca: 0, mal: 0, verde: 0.55 }, // între case
  { de: 6755, lat: 2.6, pietris: 0.7, bolovani: 0.05, stanca: 0, mal: 0.05, verde: 0.35 },
  { de: 6796, lat: 0.6, pietris: 0.15, bolovani: 0.03, stanca: 0, mal: 0.05, verde: 0.7 }, // peste iarbă, spre baraj
  { de: 6822, lat: 3, pietris: 0.9, bolovani: 0.08, stanca: 0, mal: 0.05 }, // drumul de la piciorul barajului
  { de: 6925, lat: 2.8, pietris: 0.8, bolovani: 0.08, stanca: 0, mal: 0.05, verde: 0.3 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[-40, 290, 5, "asfalt"], [290, 715, 6.2, "asfalt"], [715, 1810, 4.6, "asfalt"], [1810, 1945, 3.4, "asfalt"], [2760, 2776, 5, "asfalt"]];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Hauteluce" }, { s: 300, nume: "Șoseaua spre Annuit" }, { s: 722, nume: "Podul cu parapet de lemn" }, { s: 1000, nume: "Cotitura din pădure" }, { s: 1810, nume: "Annuit" }, { s: 1945, nume: "Drumul care coboară la apă" }, { s: 2272, nume: "Podul peste Dorinet" }, { s: 2374, nume: "Drumul morii" }, { s: 2640, nume: "Crângul" }, { s: 2768, nume: "Les Granges" }, { s: 2985, nume: "Pe marginea pădurii" }, { s: 3240, nume: "Coasta de iarbă" }, { s: 3325, nume: "Serpentinele din pădure" },
  { s: 4000, nume: "Poiana cu șura veche" }, { s: 4240, nume: "Poiana cu brusturi" }, { s: 4350, nume: "Drumul vechi prin molidiș" }, { s: 4690, nume: "Fânețele de sus" }, { s: 5040, nume: "La Commanderie" }, { s: 5290, nume: "Printre tufe" }, { s: 5400, nume: "Pajiștea de sub culme" }, { s: 5945, nume: "Răscrucea de sus" }, { s: 6230, nume: "Deasupra lacului" }, { s: 6480, nume: "Coborârea printre arini" }, { s: 6722, nume: "Casele de la baraj" }, { s: 6835, nume: "Barajul Girotte" }, { s: 6980, nume: "Lacul Girotte" },
];

// Lacul Girotte: cercuri înscrise în conturul din harta IGN; coronamentul e la 1755 m
const APA = -149, CORONAMENT = -145.4;
const LACURI: Reteta["lacuri"] = ([[2538, -394, 306], [2776, 152, 259], [2678, -100, 285], [2538, -702, 152], [2314, -604, 110], [2930, 362, 110], [2678, 404, 67], [2244, -506, 77], [2790, 418, 67], [2384, -702, 77], [2384, -128, 62], [3014, 278, 49], [2692, -660, 52], [2958, -44, 49], [2496, 124, 43], [2846, -338, 42], [2860, 460, 34], [2692, -744, 25], [2328, -170, 33], [2202, -576, 30], [3042, 320, 28], [2622, 362, 32], [2454, 82, 24], [2398, -786, 22], [3028, 222, 28], [2608, -842, 21], [2230, -422, 25], [2888, -296, 23], [2678, -772, 21], [2650, 474, 15], [2748, -618, 18], [2692, -716, 32], [2384, -58, 14], [2986, -2, 23], [2734, 460, 17], [2300, -198, 18], [2426, 54, 12], [2300, -716, 15], [2902, 474, 14], [2426, -814, 12], [2846, -394, 14], [2202, -436, 15], [2524, 222, 14], [2510, 166, 16], [2958, -170, 12], [2398, -44, 18], [2286, -212, 14], [2230, -380, 12], [2426, 40, 15], [2804, -548, 11], [2566, -856, 9], [2930, -240, 10], [2202, -618, 10], [2636, 460, 11], [2580, -856, 8], [2888, -324, 11], [2776, -590, 9], [2762, -604, 12], [3042, 362, 9], [2930, 474, 9], [2790, -576, 8], [2356, -72, 9], [2370, -786, 7], [2272, -240, 9], [2958, -156, 12], [2230, -394, 15], [2944, 474, 8], [2412, -814, 8], [2216, -660, 7], [2972, -100, 6]] as [number, number, number][]).map(([x, z, r]) => [x, z, r, r, APA]);
/** contraforții barajului, dinspre Hauteluce spre celălalt mal, în metrii scenei (după poza aeriană) */
const CONTRAFORTI: [number, number][] = [[2234.1, -692.4], [2252.9, -704.8], [2269.5, -720.7], [2288.3, -736.1], [2307, -752.8], [2325.8, -769.4], [2344.5, -786.1], [2365.4, -800.7], [2384.1, -813.2], [2405, -826.5], [2427.9, -838.2], [2450.8, -848.6], [2473.7, -856.1], [2497.9, -861.1], [2521.6, -865.2], [2544.6, -870.2], [2568.7, -874.4], [2593.7, -876.9], [2622.9, -875.7]];
type Creasta = NonNullable<Reteta["creste"]>[number];
const beton = (linie: Creasta["linie"], panta = 9): Creasta => ({ linie, fete: [0, 45, 90, 135, 180, 225, 270, 315].map((g) => [g, panta] as [number, number]), margine: 5, pas: 0.6, colti: 0, praguri: 0, aplecat: 0, iarba: 0, jnepeni: 0, bolovani: 0, beton: true });
const BARAJ: Creasta[] = [
  { ...beton([[2176, -638, CORONAMENT, 2], [2234.1, -692.4, CORONAMENT, 2]]), goale: [[2176, -638, 9], [2190, -651, 9], [2205, -665, 9], [2220, -679, 9], ...CONTRAFORTI.map(([x, z]) => [x, z, 17] as [number, number, number])] },
  ...CONTRAFORTI.slice(1).map(([x1, z1], i): Creasta => { // bolta dintre doi contraforți, bombată spre lac
    const [x0, z0] = CONTRAFORTI[i]!, dx = x1 - x0, dz = z1 - z0, l = Math.hypot(dx, dz), nx = -dz / l, nz = dx / l;
    return beton(Array.from({ length: 11 }, (_, k) => { const a = (k / 10) * Math.PI, u = 0.5 - 0.5 * Math.cos(a), v = 3 + 10 * Math.sin(a); return [+(x0 + dx * u + nx * v).toFixed(1), +(z0 + dz * u + nz * v).toFixed(1), CORONAMENT, 0.6]; }));
  }),
  ...CONTRAFORTI.map(([x, z], i): Creasta => { const a = CONTRAFORTI[Math.max(0, i - 1)]!, b = CONTRAFORTI[Math.min(CONTRAFORTI.length - 1, i + 1)]!, l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l; return beton([[x + nx * -1, z + nz * -1, CORONAMENT, 1.8], [x + nx * 5, z + nz * 5, CORONAMENT, 1.8]]); }),
];

const STANCI: Reteta["stanci"] = camp([[2985, 3205, -4, 4, 16, 0.15, 0.6], [3325, 3985, -4, 4, 60, 0.15, 0.6], [3700, 3725, -3, -1, 14, 0.3, 0.9], [4085, 4130, 3, 9, 50, 0.25, 0.8], [4160, 4238, -4, 4, 16, 0.2, 0.7], [4345, 4660, -5, 5, 34, 0.15, 0.6], [4776, 4800, 1.4, 5, 30, 0.2, 0.6, 0.4], [4835, 4860, 4, 10, 50, 0.2, 0.7], [4925, 4965, -5, -1.5, 12, 0.3, 1], [5058, 5074, -5, -1.5, 40, 0.2, 0.6, 0.4], [5275, 5368, -4, 4, 30, 0.15, 0.5], [6930, 6990, 4, 8, 20, 0.2, 0.6]]);

/** tufe de foioase: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([
  [1950, 2010, 2.4, 7, 34, 0.7, 1.4, 1.2], [2320, 2360, 2.6, 5, 16, 0.6, 1.2, 1.3], [2645, 2700, -5, -1.8, 26, 0.5, 1, 0.8], [2645, 2700, 1.8, 5, 26, 0.5, 1, 0.8], [2985, 3200, -5, -2, 60, 0.4, 0.9, 0.9], [5275, 5368, -6, -1.4, 46, 0.6, 1.3, 1.1], [5275, 5368, 1.4, 7, 50, 0.6, 1.3, 1.1],
  [5560, 6060, -9, -1.4, 110, 0.3, 0.7, 0.45], [5560, 6060, 1.4, 9, 90, 0.3, 0.7, 0.45], [6440, 6480, -9, -4, 24, 0.7, 1.4, 1.1], [6480, 6545, -6, -1.6, 44, 0.8, 1.6, 1.3], [6480, 6545, 1.6, 6, 26, 0.8, 1.6, 1.3], [6545, 6620, -12, -5, 40, 0.8, 1.7, 1.2], [6620, 6680, -5, -1.5, 34, 0.7, 1.4, 1.3], [6620, 6680, 1.5, 5, 30, 0.7, 1.4, 1.2],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1), d = intre(d0, d1); return [s, pe(s, Math.sign(d) * Math.max(Math.abs(d), 0.5 + r)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));
type Casa = NonNullable<Reteta["caseAltfel"]>[number];

const sectiunea: Reteta = {
  id: "tds-20", nume: "TDS 20: Hauteluce – Lacul Girotte", descriere: "Traseul cursei TDS, secțiunea 20",
  sensuri: [
    { nume: "Spre Lacul Girotte", verb: "Spre Lacul Girotte", bucata: "De la Hauteluce la Lacul Girotte", capat: "Ai ajuns la Lacul Girotte", rest: "Aici se termină secțiunea 20." },
    { nume: "Spre Hauteluce", verb: "Spre Hauteluce", bucata: "De la Lacul Girotte la Hauteluce", capat: "Ai ajuns la Hauteluce", rest: "Aici începe secțiunea 20." },
  ],
  video: "https://youtu.be/aAD7zj-hG1s", autor: "Trail With Ben", lungime: 6990, privire: [0, 0, 0], motor: 3, faraArbori: [[668.8,381.9,0.4], [691.6,381.9,0.4], [837.1,388.1,0.4], [866.4,371.8,0.4], [1010.2,359.3,0.4], [1081.6,304.4,0.4], [2053.7,-447.6,0.4]], semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, brauriZare: true, jnepeni: 130, coroane: 0.1, inierbat: 0.6, rauRupt: [0.6, 0.6, 0.6, 0.6, 0.5, 0.5, 2.6],
  vreme: { toamna: 0, nori: 0, senin: 1 },
  lumina: { piatra: 1.2, straturi: 0.6, pietris: 1, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e, padure: 1.2 }, pamantTon: [0.62, 0.57, 0.5],
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, sus: SUS, lacuri: LACURI, creste: BARAJ,
  punti: [[2269, 2291, 3.6, 0, "asfalt"]],
curti: [...curte(-40, 20, -7, 5, "asfalt"), ...curte(20, 110, -2.8, 3, "asfalt"), ...curte(110, 200, -6, 7, "asfalt"), ...curte(200, 290, -5, 4, "asfalt"), ...curte(1790, 1830, -4, 3, "asfalt"), ...curte(6725, 6760, -4, 4, "pietris")],
  imprejmuiri: [
    ...gard(198, 250, 5, 1.6, "zid"), ...gard(215, 250, -5, 0.9, "beton"), ...gard(288, 345, -4, 0.7, "glisiera"), ...gard(425, 530, 4.6, 2.2, "zid"), ...gard(425, 530, 5.6, 3.1, "lemn"), ...gard(715, 750, -3, 1, "lemn"), ...gard(724, 748, 3, 1, "lemn"), ...gard(1005, 1050, 3.4, 0.8, "zid"),
    ...gard(1782, 1812, 3.4, 1.4, "zid"), ...gard(1812, 1832, -2.4, 1.1, "metal"), ...gard(1830, 1845, 2.6, 0.7, "zid"), ...gard(1888, 1915, 2.8, 1.2, "zid"), ...gard(1895, 1915, -2.8, 1.5, "viu"), ...gard(2705, 2745, -2.6, 1, "sarma"), ...gard(4778, 4792, 1.7, 0.8, "zid"), ...gard(6818, 6832, 6, 0.5, "beton"),
  ], linii: [[300, 700, -2.8, false], [300, 700, 0, true]], ziduriInLung: true,
  // în văile astea casele au parter de zid și cat de lemn; acoperișuri de tablă cenușie, de ardezie sau maro
  caseAltfel: [
    ...Array.from({ length: 222 }, (_, k): Casa => [k, { pereti: (["lemn", "crem", "lemn", "alb", "lemn", "piatra", "lemn"] as const)[k % 7]!, acoperis: (["ardezie", "tabla", "maro"] as const)[k % 3]! }]),
    // biserica, primele case ale străzii mari, clădirea mare de lemn din dreapta parcării
    [27, { etaje: 3, pereti: "crem", acoperis: "ardezie" }], [35, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [38, { etaje: 3, pereti: "alb", acoperis: "ardezie" }], [37, { etaje: 2, pereti: "hambar", acoperis: "tabla" }], [39, { etaje: 2, pereti: "hambar", acoperis: "tabla" }], [54, { etaje: 3, pereti: "lemn", acoperis: "ardezie" }], [56, { etaje: 4, pereti: "lemn", acoperis: "ardezie" }], [60, { etaje: 3, pereti: "lemn", acoperis: "ardezie" }],
    // casa tencuită de lângă șosea, șura de scânduri din dreapta, casele de la mijlocul drumului
    [67, { etaje: 2, pereti: "crem", acoperis: "tabla" }], [72, { fel: -1 }], [74, { fel: -1 }], [81, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [82, { etaje: 1, pereti: "alb", acoperis: "maro" }], [129, { etaje: 2, pereti: "piatra", acoperis: "maro" }], [131, { etaje: 2, pereti: "hambar", acoperis: "tabla" }],
    // Annuit
    [148, { etaje: 3, pereti: "alb", acoperis: "maro" }], [151, { etaje: 3, pereti: "lemn", acoperis: "maro" }], [152, { etaje: 2, pereti: "crem", acoperis: "maro" }], [153, { etaje: 2, pereti: "piatra", acoperis: "tabla" }], [156, { etaje: 2, pereti: "piatra", acoperis: "maro" }], [160, { etaje: 2, pereti: "piatra", acoperis: "maro" }], [161, { etaje: 1, pereti: "hambar", acoperis: "tabla" }], [181, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [180, { etaje: 1, pereti: "lemn", acoperis: "maro" }],
    // moara, Les Granges, ultimele case
    [186, { etaje: 1, pereti: "hambar", acoperis: "tabla" }], [188, { etaje: 1, pereti: "hambar", acoperis: "tabla" }], [189, { etaje: 1, pereti: "hambar", acoperis: "tabla" }], [190, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [198, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [199, { etaje: 2, pereti: "gri", acoperis: "tabla" }], [205, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [208, { etaje: 1, pereti: "hambar", acoperis: "tabla" }],
    // șura din poiană, coliba din fâneață, casa de la Commanderie, coliba de deasupra lacului, casa mare și baraca de la baraj
    [214, { etaje: 1, pereti: "hambar", acoperis: "tabla" }], [216, { etaje: 1, pereti: "hambar", acoperis: "maro" }], [217, { etaje: 1, pereti: "hambar", acoperis: "ardezie" }], [218, { etaje: 1, pereti: "hambar", acoperis: "ardezie" }], [219, { etaje: 1, pereti: "hambar", acoperis: "tabla" }], [220, { etaje: 2, pereti: "piatra", acoperis: "ardezie" }], [221, { etaje: 1, pereti: "lemn", acoperis: "maro" }],
  ],
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, marcaje: [],
  stalpi: [[2766, pe(2766, 4.2), [["Lac de la Girotte", "", 0], ["Annuit", "", 3.14]]], [5074, pe(5074, -1.6), [["Lac de la Girotte", "", 0]]], [5945, pe(5945, -2.6), [["Lac de la Girotte", "", 0], ["Hauteluce", "", 3.14]]]],
  felinare: [[120, 280, 60, pe(200, 4.6)]], tufe: TUFE, tufeVerzi: true, foioase: -190,
  pereti: [], arbori: [], codru: [], scari: [], cioturi: [], radacini: [[3330, 3980, 40], [4160, 4238, 8], [4400, 4650, 16]], fiare: [],
  busteni: ([[3560, -3.5, 60, 5, 0.1], [3645, 4, 40, 4, 0.12], [3652, 5, 70, 5, 0.1], [3790, 5, 30, 6, 0.13], [3800, 6, 50, 6, 0.1], [3850, 3.4, 20, 7, 0.14], [3862, 4.4, 35, 6, 0.12], [4405, -1.6, 3, 9, 0.12]] as const).map(([s, d, u, l, r]) => [s, pe(s, d), u, l, r]),
  fete: [],
  plante: [[2645, 2700, "brusture", 3, -5, 5], [2985, 3205, "brusture", 1.4, -6, 6], [2985, 3205, "feriga", 0.8, -7, 7], [3325, 3640, "brusture", 2.4, -6, 6], [4000, 4130, "brusture", 1.6, -7, 7], [4240, 4345, "brusture", 7, -9, 9], [4460, 4660, "brusture", 1, -6, 6], [6480, 6700, "brusture", 2.4, -5, 5]],
  iarba: [[-40, 290, 0.15, 0.1, 0], [290, 1945, 0.5, 0.3, 0.2], [1945, 2300, 0.6, 0.4, 0.3], [2300, 2640, 0.65, 0.4, 0.3], [2640, 2985, 0.75, 0.4, 0.3], [2985, 3240, 0.6, 0.3, 0.2], [3240, 3322, 0.5, 0.3, 0.1], [3322, 3985, 0.6, 0.1, 0.1], [3985, 4345, 0.7, 0.3, 0.3], [4345, 4665, 0.6, 0.2, 0.1], [4665, 5275, 0.6, 0.5, 0.15], [5275, 5400, 0.6, 0.3, 0.1], [5400, 5900, 0.65, 0.4, 0.1], [5900, 6480, 0.6, 0.35, 0.08], [6480, 6720, 0.8, 0.5, 0.2], [6720, 7060, 0.6, 0.6, 0.2]],
};
export default sectiunea;
