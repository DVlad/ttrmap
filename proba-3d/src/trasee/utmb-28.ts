// UTMB, secțiunea 28: Catogne – Vallorcine. Metrii sunt de la Catogne (s = 0). Secunda din film ↔ metrul: din cotituri, răscruci, podul peste calea ferată și altitudinea scrisă pe imagine.
// Aici laterala se scrie după mers: + la dreapta, − la stânga; `pe` o întoarce cum o cere motorul.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă]; filmul trece pe lângă casele de la Catogne (metrii 0–60 nu sunt în el), iar de la 13470 (metrul 5970) cotește spre râu: ultima bucată, până la stația telecabinei, nu e în el */
const ANCORE: Reteta["ancore"] = [[11100, -384], [11200, 62], [11216, 120], [11244, 205], [11282, 300], [11338, 440], [11373, 537], [11405, 632], [11459, 764], [11540, 992], [11574, 1050], [11586, 1085], [11604, 1145], [11613, 1162], [11690, 1368], [11730, 1476], [11950, 2095], [12094, 2400], [12118, 2440], [12142, 2500], [12258, 2826], [12286, 2934], [12343, 3120], [12398, 3268], [12424, 3305], [12448, 3385], [12530, 3700], [12636, 3948], [12664, 4016], [12735, 4160], [12808, 4318], [12880, 4473], [12952, 4646], [13024, 4790], [13094, 4975], [13118, 5035], [13180, 5135], [13238, 5256], [13276, 5404], [13300, 5450], [13383, 5694], [13404, 5765], [13426, 5835], [13470, 5970], [13510, 6104]];

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-60, 0, -1], [0, 120, 1], [120, 534, -1], [534, 630, 1], [630, 992, -1], [992, 1050, 1], [1050, 1134, -1], [1134, 1162, 1], [1162, 1370, -1], [1370, 2826, 1], [2826, 2936, -1], [2936, 3120, 1], [3120, 3306, -1], [3306, 3950, 1], [3950, 4018, -1], [4018, 5100, 1], [5100, 5700, -1], [5700, 6200, 1]];
const pe = (s: number, d: number) => +(SUS.some(([a, b, e]) => e > 0 && s >= a && s < b) ? -d : d).toFixed(2);
/** sorți care ies mereu la fel */
let samanta = 28; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** poteca la cotituri, din 6 în 6 m: [metrul, x, z] în metrii scenei; ce crește pe marginea unui braț nu are voie peste celălalt */
const COTITURI: [number, number, number][] = [[430, 1253, -273], [436, 1248, -271], [442, 1244, -274], [448, 1244, -279], [454, 1247, -284], [460, 1250, -290], [466, 1252, -295], [472, 1252, -301], [478, 1254, -307], [484, 1256, -312], [490, 1258, -318], [496, 1260, -324], [502, 1263, -329], [508, 1266, -334], [514, 1268, -340], [520, 1270, -346], [526, 1271, -351], [532, 1270, -356], [538, 1267, -355], [544, 1263, -350], [550, 1259, -346], [556, 1254, -342], [562, 1250, -338], [568, 1246, -333], [574, 1242, -329], [580, 1237, -325], [586, 1234, -320], [592, 1230, -315], [598, 1226, -311], [604, 1222, -307], [610, 1217, -303], [616, 1214, -298], [622, 1210, -294], [628, 1206, -290], [634, 1204, -292], [640, 1205, -298], [646, 1206, -304], [985, 1087, -474], [991, 1088, -479], [997, 1086, -479], [1003, 1081, -475], [1009, 1075, -473], [1015, 1070, -471], [1021, 1064, -470], [1027, 1058, -467], [1033, 1053, -464], [1039, 1048, -462], [1045, 1042, -459], [1051, 1039, -459], [1057, 1040, -463], [1063, 1043, -468], [1069, 1044, -472], [1075, 1040, -472], [1081, 1034, -470], [1087, 1032, -473], [1093, 1034, -478], [1099, 1038, -483], [1105, 1042, -487], [1111, 1046, -492], [1117, 1049, -497], [1123, 1052, -502], [1129, 1055, -507], [1135, 1056, -509], [1141, 1051, -507], [1147, 1045, -503], [1153, 1040, -499], [1159, 1035, -498], [1165, 1034, -502], [1171, 1036, -507], [1177, 1039, -512], [2800, -75, -120], [2806, -79, -115], [2812, -84, -112], [2818, -89, -111], [2824, -94, -113], [2830, -98, -118], [2836, -100, -123], [2842, -100, -129], [2848, -101, -135], [2854, -101, -141], [2860, -102, -147], [2866, -102, -153], [2872, -102, -159], [2878, -102, -165], [2884, -102, -171], [2890, -101, -177], [2896, -100, -183], [2902, -98, -189], [2908, -95, -194], [2914, -92, -199], [2920, -89, -204], [2926, -86, -210], [2932, -86, -215], [2938, -91, -218], [2944, -96, -216], [2950, -102, -215], [2956, -108, -215], [2962, -114, -214], [2968, -120, -213], [3244, -203, -228], [3250, -202, -235], [3256, -200, -243], [3262, -198, -250], [3268, -197, -256], [3274, -197, -258], [3280, -201, -258], [3286, -206, -256], [3292, -211, -254], [3298, -212, -258], [3304, -210, -263], [3310, -212, -265], [3316, -217, -262], [3322, -222, -258], [3328, -227, -255], [3920, -623, 134], [3926, -627, 138], [3932, -631, 142], [3938, -636, 146], [3944, -640, 150], [3950, -644, 150], [3956, -647, 145], [3962, -649, 140], [3968, -650, 134], [3974, -652, 128], [3980, -652, 122], [3986, -651, 116], [3992, -648, 111], [3998, -646, 105], [4004, -645, 99], [4010, -646, 93], [4016, -649, 90], [4022, -654, 91], [4028, -658, 96], [4034, -663, 98], [4040, -669, 99], [4046, -675, 100]];
/** nu cade pe un alt braț al potecii (d: + la dreapta mersului) */
const liber = (s: number, d: number, raza: number) => {
  const i = COTITURI.findIndex((q, k) => q[0] <= s && COTITURI[k + 1]?.[0] === q[0] + 6 && s <= q[0] + 6); if (i < 0) return true;
  const [m, ax, az] = COTITURI[i]!, [, bx, bz] = COTITURI[i + 1]!, n = Math.hypot(bx - ax, bz - az) || 1, k = (s - m) / 6, x = ax + (bx - ax) * k - ((bz - az) / n) * d, z = az + (bz - az) * k + ((bx - ax) / n) * d;
  return COTITURI.every(([, p, q]) => Math.hypot(p - x, q - z) > raza * 1.2 + 1.2);
};
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.5]) => Array.from({ length: n }, (_, i) => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d0_ = intre(d0, d1), d = Math.sign(d0_) * Math.max(Math.abs(d0_), 1.2 + w * 0.65); return { ok: liber(s, d, w * 0.6), q: [+s.toFixed(1), pe(s, d), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.8)).toFixed(2), 0.42] as Stanca }; }).filter((v) => v.ok).map((v) => v.q));

const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 1.2, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.1 }, // printre casele de la Catogne
  { de: 58, lat: 0.8, pietris: 0.25, bolovani: 0.05, stanca: 0, mal: 0.25 }, // prin iarba înaltă
  { de: 185, lat: 1, pietris: 0.3, bolovani: 0.1, stanca: 0, mal: 0.2 },
  { de: 345, lat: 0.9, pietris: 0.6, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 436, lat: 1.6, pietris: 0.9, bolovani: 0.45, stanca: 0.1, mal: 0.4 }, // șist sfărâmat, pe sub stâncă
  { de: 540, lat: 1.1, pietris: 0.85, bolovani: 0.4, stanca: 0, mal: 0.4 },
  { de: 640, lat: 0.9, pietris: 0.6, bolovani: 0.25, stanca: 0, mal: 0.3 },
  { de: 765, lat: 0.6, pietris: 0.15, bolovani: 0, stanca: 0, mal: 0.3 }, // o dungă de pământ prin fâneață
  { de: 990, lat: 1, pietris: 0.4, bolovani: 0.3, stanca: 0, mal: 0.4 },
  { de: 1084, lat: 1.4, pietris: 0.9, bolovani: 0.45, stanca: 0, mal: 0.4 },
  { de: 1200, lat: 1.1, pietris: 0.75, bolovani: 0.45, stanca: 0, mal: 0.4 },
  { de: 1368, lat: 0.9, pietris: 0.35, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 1430, lat: 1.7, pietris: 0.6, bolovani: 0.3, stanca: 0, mal: 0.3 },
  { de: 1472, lat: 1.8, pietris: 0.9, bolovani: 1, stanca: 0, mal: 0.1 }, // pârâul sec, plin de lespezi
  { de: 1488, lat: 1.7, pietris: 0.35, bolovani: 0.12, stanca: 0, mal: 0.3, verde: 0.35 },
  { de: 1640, lat: 1.8, pietris: 0.4, bolovani: 0.2, stanca: 0, mal: 0.4 },
  { de: 1960, lat: 1.2, pietris: 0.35, bolovani: 0.12, stanca: 0, mal: 0.3 },
  { de: 2150, lat: 0.9, pietris: 0.45, bolovani: 0.35, stanca: 0, mal: 0.4 },
  { de: 2230, lat: 0.7, pietris: 0.2, bolovani: 0.25, stanca: 0, mal: 0.4 },
  { de: 2422, lat: 1.2, pietris: 0.25, bolovani: 0.08, stanca: 0, mal: 0.1, verde: 0.4 }, // pârtia
  { de: 2472, lat: 2.4, pietris: 0.35, bolovani: 0.08, stanca: 0, mal: 0.2, verde: 0.55 }, // drumul cu două făgașe
  { de: 2740, lat: 2.6, pietris: 0.6, bolovani: 0.15, stanca: 0, mal: 0.25, verde: 0.35 },
  { de: 2850, lat: 2.8, pietris: 0.68, bolovani: 0.35, stanca: 0, mal: 0.3, verde: 0.12 },
  { de: 2965, lat: 2.6, pietris: 0.7, bolovani: 0.2, stanca: 0, mal: 0.3, verde: 0.35 },
  { de: 3116, lat: 4.4, pietris: 1, bolovani: 0.12, stanca: 0, mal: 0.1 }, // drumul de pe pârtie
  { de: 3266, lat: 0.9, pietris: 0.25, bolovani: 0.15, stanca: 0, mal: 0.3 }, // poteca din pădure
  { de: 3303, lat: 1.8, pietris: 0.35, bolovani: 0.15, stanca: 0, mal: 0.3 },
  { de: 3378, lat: 0.8, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.2 },
  { de: 3405, lat: 2.1, pietris: 0.45, bolovani: 0.15, stanca: 0, mal: 0.3 },
  { de: 3690, lat: 1.1, pietris: 0.2, bolovani: 0.12, stanca: 0, mal: 0.3 },
  { de: 3790, lat: 1.5, pietris: 0.5, bolovani: 0.3, stanca: 0, mal: 0.3 },
  { de: 3930, lat: 1.8, pietris: 0.35, bolovani: 0.25, stanca: 0, mal: 0.4 },
  { de: 4030, lat: 1.5, pietris: 0.55, bolovani: 0.5, stanca: 0, mal: 0.2 },
  { de: 4240, lat: 1.6, pietris: 0.55, bolovani: 0.55, stanca: 0.1, mal: 0.2 },
  { de: 4520, lat: 1.4, pietris: 0.55, bolovani: 0.4, stanca: 0, mal: 0.2 },
  { de: 4720, lat: 1.1, pietris: 0.6, bolovani: 0.5, stanca: 0, mal: 0.2 },
  { de: 4880, lat: 1.3, pietris: 0.3, bolovani: 0.35, stanca: 0, mal: 0.2 },
  { de: 4965, lat: 0.7, pietris: 0.15, bolovani: 0.15, stanca: 0, mal: 0.2 }, // printre case
  { de: 5010, lat: 0.8, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0.15, verde: 0.35 }, // fâneața de deasupra satului
  { de: 5262, lat: 4.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // drumul din sat
  { de: 5384, lat: 4, pietris: 1, bolovani: 0.12, stanca: 0, mal: 0.1 }, // drumul de pietriș de lângă calea ferată
  { de: 5446, lat: 3.2, pietris: 0.5, bolovani: 0.05, stanca: 0, mal: 0.2, verde: 0.6 },
  { de: 5560, lat: 2.8, pietris: 0.35, bolovani: 0.08, stanca: 0, mal: 0.2, verde: 0.7 },
  { de: 5684, lat: 2.8, pietris: 0.3, bolovani: 0, stanca: 0, mal: 0, verde: 0.7 }, // podul
  { de: 5712, lat: 2.6, pietris: 0.5, bolovani: 0.05, stanca: 0, mal: 0.2, verde: 0.45 },
  { de: 5790, lat: 4.2, pietris: 0.95, bolovani: 0.05, stanca: 0, mal: 0.1 },
  { de: 5868, lat: 5, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // strada de pe lângă blocuri
  { de: 5988, lat: 3.4, pietris: 0.95, bolovani: 0.05, stanca: 0, mal: 0.05 },
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[5262, 5384, 4.6, "asfalt"], [5868, 5988, 5, "asfalt"]];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Catogne" }, { s: 205, nume: "Răscrucea din pășune" }, { s: 350, nume: "Deasupra râpei" }, { s: 440, nume: "Stânca de șist" }, { s: 537, nume: "Cotiturile de pe coastă" }, { s: 780, nume: "Fâneața înaltă" }, { s: 1050, nume: "Cotiturile de jos" }, { s: 1180, nume: "Printre zade" },
  { s: 1476, nume: "Pârâul cu lespezi" }, { s: 1500, nume: "Balconul prin pădure" }, { s: 2090, nume: "Poiana cu vedere" }, { s: 2300, nume: "Granița Elveția – Franța" }, { s: 2440, nume: "Pârtia" }, { s: 2500, nume: "Drumul cu două făgașe" }, { s: 2934, nume: "Cotitura drumului" }, { s: 3120, nume: "Drumul de pe pârtie" },
  { s: 3205, nume: "Malul de șist" }, { s: 3268, nume: "Poteca spre Vallorcine" }, { s: 3732, nume: "Pădurea tăiată" }, { s: 4016, nume: "Răscrucea din pădure" }, { s: 4473, nume: "Pe sub stânca mare" }, { s: 4646, nume: "Pe sub telecabină" }, { s: 4980, nume: "Casele de la marginea pădurii" }, { s: 5060, nume: "Fâneața de deasupra satului" },
  { s: 5262, nume: "Vallorcine" }, { s: 5404, nume: "Lângă calea ferată" }, { s: 5694, nume: "Podul peste calea ferată" }, { s: 5880, nume: "Pe lângă blocuri" }, { s: 6100, nume: "Gara telecabinei" },
];

/** Stânca la zi: [metrul, la dreapta (+) sau la stânga (−) mersului, lungime, lățime, cât iese, „bloc” = o piatră, „plan” = față plecată pe spate; la „plan”, ultimul număr e cât de deschisă e] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
const AFLORIMENTE: Reteta["aflorimente"] = ([
  [349, 2.2, 9, 3, 2, "plan", 1.1], [366, 3.4, 5, 2.4, 1], // petele albicioase din mal (11304)
  [448, 2.8, 7, 3, 2.2], [455, 2.5, 10, 3.4, 3], [465, 2.4, 11, 3.4, 3.6], [475, 2.3, 9, 3.2, 3.2], [485, 2.6, 8, 3, 2.2], [500, 2.6, 7, 2.6, 1.2], // peretele de șist (11346–11360)
  [565, -3, 6, 2.4, 1.2], [690, 2.6, 4, 2, 1.7], [1036, -2, 6, 2.4, 1.4], [1024, -5, 7, 3, 1.8], [1096, 2.1, 10, 3, 2.2], [1105, 2, 9, 3, 2], [1114, 2.2, 8, 2.6, 1.6], // lespezile de sub tufe (11592)
  [1312, 3.6, 4, 2.4, 1.4, "bloc"], [1318, 5.6, 3, 2, 1.1, "bloc"],
  [1474, -3.4, 2, 1.2, 0.7, "bloc"], [1479, 2.6, 2.2, 1.5, 0.8, "bloc"], [1482, -2.6, 1.6, 1.2, 0.6, "bloc"], [1477, 4.6, 2.4, 1.4, 0.7, "bloc"],
  [1652, -2.2, 1.8, 1.2, 0.8, "bloc"], [1664, 2, 1.4, 1.1, 0.5, "bloc"], [2140, -2, 1.6, 1.2, 0.7, "bloc"], [2348, -2.2, 2.4, 1.6, 1.5, "bloc"], [2352, -4, 3, 2, 1.6, "bloc"],
  [2826, 5, 3, 2, 1, "bloc"], [3010, -4.4, 3, 2.2, 1.5, "bloc"],
  [2393, -2, 3, 1.8, 1.2, "bloc"], [2396.5, -2.2, 3.2, 1.8, 1.3, "bloc"], [2400.4, -2.1, 3, 1.8, 1.2, "bloc"], [2404, -2.3, 3.2, 1.8, 1.4, "bloc"], [2408, -2.2, 2.8, 1.8, 1.2, "bloc"], [2398, -3.8, 2.8, 1.6, 1.2, "bloc"], [2402, -3.9, 2.8, 1.6, 1.3, "bloc"], [2406, -4, 2.8, 1.6, 1.2, "bloc"], [2411, -2.8, 2.6, 1.8, 1.5, "bloc"], // malul de bolovani clădit sub pârtie (12090)
  [3200, 4.6, 10, 3, 1.6], [3210, 4.4, 12, 3.6, 2.8], [3221, 4.4, 13, 4, 3.9], [3233, 4.4, 14, 4.2, 4.8], [3245, 4.5, 14, 4.2, 5.2], [3256, 4.8, 12, 4, 4.6], [3265, 6, 8, 3.4, 3.2], // malul tăiat al drumului (12380–12396)
  [3330, -6, 6, 4, 3], [3990, 5, 3, 2, 1.4, "bloc"], [4088, -4, 7, 3, 2.4], [4240, -3.6, 2.6, 1.8, 1.4, "bloc"], [4248, 2.4, 1.4, 1, 0.5, "bloc"],
  [4386, -3.4, 5, 3, 2.2], [4404, -3, 9, 3.4, 3], [4436, 2.6, 3, 2, 0.9, "bloc"], [4554, -3, 12, 3.6, 4], [4568, -2.8, 12, 3.6, 4], [4628, 2.6, 5, 2.4, 0.9],
  [4676, -3, 2.4, 1.7, 1.1, "bloc"], [4688, -3.6, 3, 2, 1.3, "bloc"], [4806, -2.8, 6, 3, 2.2], [4822, -3.2, 11, 4, 4.2], [4838, 3, 4, 2.4, 0.8, "bloc"], [4888, 2.8, 4, 2.4, 1.1, "bloc"], [4893, 5, 3, 2, 1, "bloc"],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [345, 380, 1, 4, 24, 0.15, 0.5], [438, 540, -2, 3, 90, 0.12, 0.5], [540, 640, -2.4, 2, 50, 0.12, 0.45], [640, 720, -1.6, 2, 24, 0.12, 0.4], [1010, 1080, -2.6, 2, 40, 0.15, 0.6], [1080, 1200, -2, 3, 80, 0.15, 0.6], [1200, 1368, -2, 2.6, 60, 0.15, 0.6], [1300, 1326, 2, 8, 24, 0.3, 1],
  [1470, 1486, -9, 9, 150, 0.25, 0.95, 0.35], [1640, 1960, -3, 3, 60, 0.15, 0.6], [2130, 2240, -3, 3, 50, 0.15, 0.7], [2300, 2420, -3, 2, 40, 0.15, 0.7], [2800, 2960, -4, 4, 50, 0.15, 0.6], [3200, 3266, 2.6, 5, 90, 0.12, 0.5],
  [3700, 4030, -3, 3, 60, 0.15, 0.7], [4030, 4380, -3, 3, 110, 0.15, 0.8], [4380, 4600, -3.4, 3.4, 120, 0.2, 0.9], [4600, 4960, -3, 3.4, 120, 0.15, 0.8],
]).concat(([[4462, -5.6, 5, 4.4, 9, 0.62, "muschi"], [4478, -5.6, 5, 4.4, 9, 0.62, "muschi"], [4492, -5.6, 5, 4, 8, 0.62, "muschi"]] as const).map(([s, d, l, h, g, i, f]): Stanca => [s, pe(s, d), l, h, g, i, f]));

/** Tufe: arini și scoruși, afin, smirdar: [de la, până la, laterala de la, până la, câte, raza de la, până la, înălțimea față de rază] */
const TUFE: Reteta["tufe"] = ([
  [395, 436, -9, -2, 26, 0.7, 1.5, 0.8], [400, 436, 2, 7, 14, 0.7, 1.4, 0.7], [476, 500, -3, -1.8, 5, 0.6, 1.1, 1.2], [780, 990, 3, 12, 16, 0.6, 1.2, 0.9], [985, 1050, -7, -2.2, 26, 1, 2, 1.5], [1085, 1130, 3.6, 9, 24, 1, 2, 1.4], [1010, 1070, 2.4, 4, 8, 0.6, 1.2, 1],
  [1390, 1470, -9, -2.6, 50, 0.8, 1.8, 1.2], [1430, 1475, 2.6, 7, 14, 0.7, 1.4, 1], [1490, 2090, -10, -2.4, 150, 0.5, 1.5, 1], [1490, 2090, 2.6, 9, 80, 0.5, 1.2, 0.9], [2130, 2400, -10, -2, 110, 0.5, 1.4, 1], [2130, 2400, 2, 8, 70, 0.5, 1.2, 0.9],
  [2500, 3110, -11, -3, 150, 0.4, 1.1, 0.6], [2500, 3110, 3, 11, 120, 0.4, 1.1, 0.6], [3270, 3300, -6, 6, 24, 0.6, 1.1, 1.3], [3300, 3700, -11, -2.2, 190, 0.35, 0.9, 0.5], [3300, 3700, 2.2, 10, 130, 0.35, 0.9, 0.5], [3760, 3940, -10, -2, 100, 0.35, 0.9, 0.5], [3760, 3940, 2, 9, 60, 0.35, 0.9, 0.5],
  [3952, 4014, 2, 8, 50, 0.35, 0.8, 0.5], [4030, 4960, -10, -2.2, 230, 0.3, 0.8, 0.5], [4030, 4960, 2.2, 9, 130, 0.3, 0.8, 0.5], [4640, 4670, -8, -2.2, 14, 1, 2, 1.5], [4640, 4670, 2.4, 6, 8, 0.8, 1.5, 1.2], [4955, 5030, -8, -2.4, 26, 0.7, 1.5, 1.3], [4990, 5030, 2.4, 7, 14, 0.7, 1.3, 1],
  [5290, 5302, 3.6, 7, 6, 0.9, 1.5, 1.2], [5450, 5690, -8, -2.8, 90, 0.8, 1.9, 1.4], [5450, 5690, 2.8, 8, 90, 0.8, 1.9, 1.3], [5716, 5790, -8, -2.8, 24, 0.7, 1.5, 1.2], [5716, 5790, 2.8, 7, 24, 0.7, 1.5, 1.2], [5888, 5900, 6, 10, 7, 1, 1.8, 1.4],
] as const).flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, () => { const s = Math.round(intre(a, b)), r = intre(r0, r1), d0_ = intre(d0, d1), d = Math.sign(d0_) * Math.max(Math.abs(d0_), r + 1.1); return { ok: liber(s, d, r), q: [s, pe(s, d), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)] as [number, number, number, number] }; }).filter((v) => v.ok).map((v) => v.q));

const FETE: Reteta["fete"] = ([
  ...([[1380, 1470], [1490, 2820], [2960, 3110], [3275, 3700], [3760, 3940], [4030, 4960]] as const).flatMap(([a, b]) => [[a, b, -30, -0.6, "iarba", 1], [a, b, 0.6, 30, "iarba", 1]] as const),
  [346, 378, 0.8, 5, "grohotis", 0.55], [440, 500, -1.6, 2.6, "grohotis", 0.8], [500, 530, 1, 4, "grohotis", 0.4], [1160, 1176, 1, 6, "grohotis", 0.7], [1085, 1125, -1.4, 1.6, "grohotis", 0.6], [1468, 1486, -7, 11, "grohotis", 0.9], [3196, 3266, 2.4, 6, "grohotis", 0.6],
  [1660, 1700, -4, -0.8, "pamant", 0.7], [1355, 1372, 1, 4, "pamant", 0.6], [3700, 3760, -26, -3, "pamant", 0.35], [3936, 3956, -2, 2, "pamant", 0.5], [4004, 4030, -2.6, 2, "pamant", 0.45], [4244, 4262, -4, -0.7, "pamant", 0.4], [4895, 4925, -5, 4, "pamant", 0.7],
] as const).map(([a, b, d0, d1, fel, tare]) => { const m = (a + b) / 2, u = pe(m, d0), v = pe(m, d1); return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

/** case care nu sunt pe hartă: blocurile lungi de lângă gară (soclul cu grătare de lemn și cele trei corpuri), casele de la capătul străzii și cele de peste râu */
const CASE: Reteta["casePuse"] = ([
  [5914, -8.4, 92, 5, 1, "lemn", 0], [5876, -24, 30, 24, 4, "lemn", 90], [5920, -24.6, 30, 24, 4, "lemn", 90], [5966, -25.7, 30, 24, 4, "lemn", 90],
  [5838, -9.6, 11, 10, 3, "alb", 0], [5816, -16, 18, 13, 2, "alb", 20], [5768, -12.5, 11, 10, 2, "alb", 0], [5876, 9.4, 10, 8, 2, "alb", 90],
  [5842, 30, 16, 11, 2, "alb", 0], [5824, 24, 15, 8, 2, "lemn", 0], [5882, 42, 18, 12, 2, "crem", 0], [5914, 63, 10, 9, 2, "crem", 0], [5924, 95, 16, 12, 3, "alb", 0], [5866, 85, 24, 12, 2, "alb", 0],
] as const).map(([s, d, l, w, e, p, r]) => [s, pe(s, d), l, w, e, p, r]);

/** tufe care ar cădea pe celălalt braț al potecii, la cotituri: [metrul, laterala], scoase */
const PE_POTECA: [number, number][] = [[1087, 8.05], [3275, -4.7], [3277, -4.61], [3298, 4.07], [3311, 5.73], [4448, 7.06], [4841, 6.76], [4435, 8.32], [4839, -7.93]];

/** arbori scoși: crengile lor atârnau drept în ochi pe potecă: [x, z, raza], în metrii scenei */
const GOALE: [number, number, number][] = [[769, -687.4, 0.6], [273, -429.9, 0.6], [-272, -241.3, 0.6], [-284.2, -237.1, 0.6], [-532.9, 58.7, 0.6], [-537, 61, 0.6], [-544.8, 67, 0.6], [-559.4, 83.3, 0.6], [-606.1, 115.9, 0.6], [-695.1, 127.4, 0.6], [-702.3, 135.4, 0.6], [-709.6, 140.9, 0.6], [-757.5, 180.7, 0.6], [-779.4, 211.1, 0.6], [-810.2, 207.6, 0.6], [-853.3, 238.8, 0.6], [-849.7, 245.5, 0.6], [-953.9, 360.7, 0.6], [-966.8, 390.9, 0.6], [-974.7, 399.9, 0.6], [-1022.5, 460.3, 0.6], [-1162.9, 605.8, 0.6], [-1215.4, 669.3, 0.6]];

const sectiunea: Reteta = {
  faraArbori: GOALE,
  id: "utmb-28", nume: "UTMB 28: Catogne – Vallorcine", descriere: "Tura Mont Blanc pe traseul cursei, secțiunea 28",
  sensuri: [
    { nume: "Spre Vallorcine", verb: "Spre Vallorcine", bucata: "De la Catogne la Vallorcine", capat: "Ai ajuns la Vallorcine", rest: "Aici se termină secțiunea 28." },
    { nume: "Spre Catogne", verb: "Spre Catogne", bucata: "De la Vallorcine la Catogne", capat: "Ai ajuns la Catogne", rest: "Aici începe secțiunea 28." },
  ],
  video: "https://youtu.be/9klxOKLcuQw", autor: "Trail With Ben", lungime: 6100, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" },
  gheata: 700, zareDinPoza: 0.9, jnepeni: 300, foioase: -190, larice: 0.45, sist: true, lespezi: 0.5, inierbat: 0.6, tufeVerzi: true, vreme: { toamna: 0, nori: 0, senin: 1 },
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 0.8, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e }, pamantNegru: [-150, -545], pamantGalben: [[210, -152], [-540, -624]], galbenTon: [0.66, 0.74, 0.86], pamantTon: [0.84, 0.86, 0.9], prundis: -560, rauLat: 1.6,
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, sus: SUS,
  curti: ([[5266, 5296, 2.4, 10, "pietris"], [5262, 5284, -9, -2.6, "pavaj"], [5384, 5446, -3.4, 3, "pietris"], [5900, 5988, 2.6, 20, "pietris"], [5868, 5988, -4.2, -2.4, "asfalt"], [5992, 6110, -5, 4, "pietris"], [5800, 5868, -5, 2.6, "pietris"]] as const).map(([a, b, d0, d1, f]) => { const m = (a + b) / 2, u = pe(m, d0), v = pe(m, d1); return [a, b, Math.min(u, v), Math.max(u, v), f]; }),
  // bârna de la terasă, gardul căii ferate, gardul viu, parapetul râului
  imprejmuiri: [[5284, 5300, pe(5290, -3), 0.5, "lemn"], [5316, 5346, pe(5330, -7), 1.1, "metal"], [5396, 5440, pe(5420, 3.4), 1.3, "viu"], [5386, 5450, pe(5420, -4.4), 1, "metal"]],
  punti: [[5684, 5708, 3.4, 0, "lemn"]],
  telescaune: [{ stalpi: [[-1404, 372], [-1316, 393], [-1158, 452], [-1048, 487], [-925, 529], [-774, 578], [-565, 649]], h: 15 }, { stalpi: [[103, -690], [169, -562], [235, -435], [310, -303], [363, -206]], h: 10 }],
  sine: [[-1654, 761], [-1608, 701], [-1515, 581], [-1478, 535], [-1451, 494], [-1394, 424], [-1373, 390], [-1350, 361], [-1325, 334], [-1278, 288], [-1232, 244], [-1181, 191], [-1151, 150], [-1131, 118], [-1106, 31], [-1075, -48], [-1069, -104], [-1060, -178], [-1032, -233]],
  caseAltfel: [...[0, 1, 2, 3, 4, 5, 6].map((n): [number, { etaje: number; pereti: "piatra"; acoperis: "rosu" | "tabla" }] => [n, { etaje: 1, pereti: "piatra", acoperis: n === 4 ? "tabla" : "rosu" }]), // ca la capătul secțiunii 27
    [43, { etaje: 1, pereti: "hambar", acoperis: "ardezie" }], [49, { etaje: 2, pereti: "hambar", acoperis: "ardezie" }], [51, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }],
    [54, { etaje: 2, pereti: "lemn", acoperis: "maro" }], [56, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [58, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [57, { etaje: 1, pereti: "lemn", acoperis: "maro" }], [55, { fel: -1 }], [34, { fel: -1 }], [28, { fel: -1 }], [19, { etaje: 2, pereti: "piatra", acoperis: "tabla" }], [24, { etaje: 2, pereti: "alb", acoperis: "tabla" }], [53, { fel: -1 }],
    [13, { etaje: 2, pereti: "lemn", acoperis: "ardezie" }], [60, { etaje: 1, pereti: "gri", acoperis: "ardezie" }], [61, { etaje: 1, fel: 5, pereti: "lemn", acoperis: "ardezie" }], [11, { etaje: 3, pereti: "gri", acoperis: "ardezie" }], [20, { etaje: 2, pereti: "crem", acoperis: "ardezie" }], [37, { etaje: 3, pereti: "roz", acoperis: "ardezie" }], // ca la începutul secțiunii 29
    [47, { etaje: 2, pereti: "crem" }], [33, { etaje: 2, pereti: "lemn" }], [17, { etaje: 2, pereti: "lemn" }], [41, { etaje: 2, pereti: "lemn" }]],
  casePuse: CASE,
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE.filter(([s, l]) => !PE_POTECA.some(([a, b]) => a === s && b === l)), pereti: [],
  marcaje: ([[4024, 2.4], [4128, -1.8], [4176, -1.9], [4292, -2], [4452, 1.9], [4500, 1.9], [4590, -2], [4604, 2.2]] as const).map(([s, d]) => [s, pe(s, d)]),
  stalpi: ([[205, 1.3, "Vallorcine", "Col de Balme"], [3269, 1.6, "Vallorcine", "Le Buet"], [4015, 1.5, "Vallorcine", "Catogne"], [5688, 3.4, "Vallorcine", "Le Buet"]] as const).map(([s, d, u, v]) => [s, pe(s, d), [[u, "", 0], [v, "", 2.4]]]),
  jaloane: [[3183, pe(3183, 3), 3.4]],
  arbori: ([[428, 3.2, 11], [437, -3.4, 8], [446, -4.6, 7], [778, 9, 6], [902, 11, 9], [968, -5, 8], [978, 4, 9], [1086, -4, 8], [1190, -5, 13], [1226, -4, 12], [1262, -3.6, 13], [1290, 7, 12], [5032, 2.2, 15], [5026, -4, 13], [5168, 5, 8], [5296, 7, 7], [5346, -8, 14], [5440, 5, 14], [5464, -4, 9], [5478, 5, 11], [5500, -4, 10], [5530, 5, 12], [5560, -3.6, 13], [5566, 4.4, 14], [5600, -4, 14], [5606, 4, 15], [5640, 4, 14], [5650, -4, 12], [5670, 6, 15], [5720, 5, 13], [5732, -5, 12], [5748, 4, 13], [5760, 5, 14], [5784, 4, 12]] as const).map(([s, d, h]) => [s, pe(s, d), h]),
  codru: [[1500, 2070, 3], [2170, 2230, 3], [2260, 2400, 4], [2490, 3100, 4], [3270, 3690, 6], [3780, 4640, 7], [4665, 4950, 7]],
  plante: [[60, 260, "stevie", 0.25, 1.2, 6], [90, 300, "brusture", 4, 1.2, 6], [120, 210, "brusture", 1.5, -6, -1.2], [985, 1050, "brusture", 3, -6, 6], [940, 990, "brusture", 4, 1, 5], [1390, 1470, "brusture", 3, 1.2, 7], [1390, 1470, "zburatoare", 1, -6, 6], [1490, 1960, "brusture", 1.6, 1.4, 7], [1640, 1960, "feriga", 2.2, -6, 6], [2230, 2420, "brusture", 3, -6, 6], [2230, 2420, "zburatoare", 1.2, 1, 6], [2230, 2400, "feriga", 1.4, -6, 6], [2500, 2900, "brusture", 0.8, 2, 8], [3270, 3300, "brusture", 4, -5, 5], [4640, 4760, "feriga", 2, 1, 7], [4955, 5030, "zburatoare", 3, -6, 6], [4955, 5030, "brusture", 3, -6, 6], [5450, 5680, "brusture", 3, -7, 7], [5450, 5680, "zburatoare", 1, -7, 7]],
  fiare: [], scari: [], radacini: [[1900, 1912, 4], [2280, 2300, 6], [4006, 4030, 8], [4180, 4196, 6], [4310, 4330, 7], [4700, 4716, 6], [4905, 4925, 6]],
  busteni: ([[2820, 5, 30, 6, 0.14], [3420, -5, 40, 6, 0.13], [3424, -4, 70, 5, 0.12], [3560, 4, 10, 9, 0.2], [3640, 5, 20, 9, 0.16], [3720, -7, 60, 7, 0.13], [4046, -3.4, 25, 9, 0.15], [4052, 2.6, 15, 6, 0.14], [4500, -3.4, 20, 5, 0.12], [4800, 3.6, 40, 8, 0.15], [4850, 4, 25, 8, 0.13]] as const).map(([s, d, u, l, r]) => [s, pe(s, d), u, l, r]),
  cioturi: ([[2990, 4.6, 0.3, 1.1], [3046, -4, 0.28, 1.6], [3566, 3, 0.24, 1.2], [3716, -4, 0.26, 0.6], [3728, -7, 0.3, 0.6], [4452, 3.4, 0.3, 1.8], [4748, 2, 0.24, 0.9]] as const).map(([s, d, r, h]) => [s, pe(s, d), r, h]),
  fete: FETE,
  iarba: [[-40, 60, 0.6, 0.3, 0], [60, 340, 0.9, 0.7, 0.15], [340, 540, 0.6, 0.4, 0.1], [540, 760, 0.7, 0.6, 0.3], [760, 1000, 1.15, 0.5, 0.2], [1000, 1380, 0.7, 0.4, 0.1], [1380, 1470, 0.9, 0.5, 0.5], [1470, 1488, 0.1, 0, 0], [1488, 2090, 0.6, 0.3, 0.2], [2090, 2420, 0.9, 0.5, 0.4], [2420, 2500, 0.5, 0.4, 0.1], [2500, 3110, 0.5, 0.2, 0.05], [3110, 3268, 0.45, 0.3, 0], [3268, 4960, 0.45, 0.15, 0.05], [4960, 5030, 0.8, 0.6, 0.4], [5030, 5258, 0.75, 0.3, 0.1], [5258, 5400, 0.3, 0.2, 0], [5400, 5800, 0.6, 0.4, 0.3], [5800, 6110, 0.25, 0.2, 0]],
};
export default sectiunea;
