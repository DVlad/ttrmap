// TDS, secțiunea 9: Séez – Bourg-Saint-Maurice. Metrii sunt de la Les Rives (s = 0), punctul comun cu secțiunea 8. Secunda din film ↔ metrul vine din repere: dale, stâlpii de înaltă tensiune, pasarela, pavilionul, podul verde, skateparkul, zidul gării.
// Filmul nu trece pe primii 561 m (podul de șosea, sensul giratoriu, Rue des Gentianes): acolo e doar legătura până la dale, pusă după harta și poza IGN. Vezi date/tds-09.py.
// Lateralul e în metri de la mijlocul potecii: + la stânga mersului, − la dreapta, peste tot (`sus`).
import { mutat } from "../mutat";
import type { Reteta } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[25020, 0], [25024, 561], [25033, 592], [25100, 791], [25115, 835], [25135, 915], [25165, 1040], [25180, 1085], [25196, 1130], [25225, 1215], [25265, 1340], [25272, 1361], [25300, 1440], [25316, 1490], [25328, 1520], [25342, 1562], [25360, 1610], [25396, 1697], [25402, 1712], [25425, 1782], [25442, 1838], [25458, 1885], [25482, 1968], [25500, 2022], [25512, 2065], [25542, 2162], [25560, 2222], [25596, 2325], [25632, 2455], [25698, 2663], [25707, 2703], [25742, 2807], [25786, 2935], [25812, 3012], [25828, 3065], [25866, 3165], [25884, 3215], [25905, 3280], [25938, 3385], [25974, 3485], [25986, 3515], [26010, 3590]];
const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 2.4, pietris: 0.27, bolovani: 0, stanca: 0, mal: 0.2 }, // drumeagul de sub stâlp
  { de: 0, lat: 1.6, pietris: 0.13, bolovani: 0, stanca: 0, mal: 0 },
  { de: 32, lat: 2, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // trotuarul podului de șosea
  { de: 160, lat: 4.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // Rue des Gentianes
  { de: 556, lat: 2.3, pietris: 0.12, bolovani: 0, stanca: 0, mal: 0, verde: 0.6 }, // Chemin des Dalles: dalele și urma de pământ de lângă ele
  { de: 786, lat: 2.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // peste șosea, apoi pista
  { de: 1046, lat: 3.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // marginea șoselei vechi, crăpate
  { de: 1364, lat: 2.8, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // iar pista, pasarela
  { de: 1520, lat: 2.8, pietris: 0.23, bolovani: 0, stanca: 0, mal: 0.1 }, // drumul de pietriș de pe malul lui Reclus
  { de: 1570, lat: 1.5, pietris: 0.06, bolovani: 0, stanca: 0, mal: 0.05 }, // prin pinet, pe pământ bătut
  { de: 1692, lat: 3, pietris: 0.27, bolovani: 0, stanca: 0, mal: 0 }, // bucata de drum
  { de: 1720, lat: 0.65, pietris: 0.05, bolovani: 0, stanca: 0, mal: 0.1, verde: 0.15 }, // firul prin pădure
  { de: 1784, lat: 2.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // pista
  { de: 1804, lat: 2.5, pietris: 0.27, bolovani: 0, stanca: 0, mal: 0, verde: 0.3 }, // cele două făgașe de pe pajiște
  { de: 2034, lat: 3, pietris: 0.23, bolovani: 0, stanca: 0, mal: 0, verde: 0.2 }, // pe lângă pavilion
  { de: 2092, lat: 2, pietris: 0.3, bolovani: 0, stanca: 0, mal: 0, verde: 0.55 },
  { de: 2154, lat: 2.5, pietris: 0.29, bolovani: 0, stanca: 0, mal: 0 }, // aleea albă de lângă stadion
  { de: 2240, lat: 2.3, pietris: 0.25, bolovani: 0, stanca: 0, mal: 0.05 }, // prin pădure și pe marginea câmpului
  { de: 2456, lat: 3, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // pista de lângă lac, podul verde
  { de: 2716, lat: 1.7, pietris: 0.3, bolovani: 0, stanca: 0, mal: 0 }, // aleea albă din parc
  { de: 2804, lat: 3.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 2816, lat: 2.2, pietris: 0.29, bolovani: 0, stanca: 0, mal: 0 }, // printre copacii mari, pe lângă skatepark
  { de: 2986, lat: 3, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // betonul de la intrarea în parc
  { de: 3018, lat: 3.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 },
  { de: 3062, lat: 1.9, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // trotuarul de sub zidul gării
  { de: 3172, lat: 2.4, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // prin parcarea gării
  { de: 3286, lat: 2.6, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // trotuarul din Place de la Gare
  { de: 3478, lat: 5, pietris: 0, bolovani: 0, stanca: 0, mal: 0 }, // piața
];
/** îmbrăcămintea drumului: [de la, până la, lățime, felul] */
const DRUMURI: Reteta["drumuri"] = [[30, 160, 2, "asfalt"], [160, 558, 4.4, "asfalt"], [784, 1046, 2.8, "asfalt"], [1046, 1364, 3.6, "asfalt"], [1364, 1478, 2.8, "asfalt"], [1501, 1521, 2.8, "asfalt"], [1784, 1806, 2.6, "asfalt"], [2456, 2668, 3, "asfalt"], [2702, 2718, 3, "asfalt"], [2804, 2817, 3.4, "asfalt"], [2986, 3018, 3, "beton"], [3018, 3062, 3.4, "asfalt"], [3062, 3172, 1.9, "asfalt"], [3172, 3200, 2.4, "asfalt"], [3200, 3264, 2.4, "beton"], [3264, 3286, 2.4, "asfalt"], [3286, 3408, 2.6, "asfalt"], [3408, 3478, 2.4, "pavaj"], [3478, 3561, 5, "pavaj"]];
/** ce e pavat lângă drum: șoseaua, parcările, trotuarele, piața */
const CURTI: Reteta["curti"] = [
  [-6, 30, 1, 9, "asfalt"], [84, 132, 1, 24, "asfalt"], [84, 118, -9, -1, "asfalt"], [132, 160, 1, 6, "asfalt"],
  // șoseaua veche de lângă Les Glières: carosabilul la dreapta, pietrișul de parcat la stânga
  [800, 1046, -9.7, -3.2, "asfalt"], [1046, 1364, -8.6, -1.8, "asfalt"], [1062, 1100, 1.8, 6, "pietris"], [1100, 1236, 1.8, 8, "pietris"], [1150, 1240, -16, -8.6, "asfalt"], [1240, 1262, -26, -8.6, "asfalt"], [1335, 1375, 1.4, 9, "asfalt"], [1350, 1376, -14, -1.4, "asfalt"],
  [1364, 1478, -13, -6, "asfalt"], [1501, 1524, -8, -1.4, "asfalt"],
  // pista merge mai departe la stânga făgașelor, iar la dreapta se desprinde aleea spre căsuțe
  [1796, 1872, 1.3, 4.1, "asfalt"], [1794, 1806, -14, -1.3, "pietris"],
  [2036, 2064, -9, -1.5, "pietris"], [2064, 2084, -6, 3, "pietris"], [2704, 2740, 1.3, 4.2, "asfalt"], [2780, 2806, 1.2, 4.6, "asfalt"],
  // skateparkul
  [2934, 3000, 1.7, 17, "beton"],
  // intersecția, strada de sub zid, parcarea
  [3018, 3062, -8, -1.7, "asfalt"], [3022, 3056, 1.7, 6, "asfalt"], [3062, 3186, -9.5, -1.7, "asfalt"], [3078, 3160, -16, -9.5, "asfalt"], [3186, 3212, -10, -1.2, "asfalt"],
  [3176, 3262, 1.2, 17, "asfalt"], [3206, 3258, -4.2, -1.2, "pietris"], [3206, 3258, -14, -4.2, "asfalt"], [3262, 3286, -14, 14, "asfalt"],
  // Place de la Gare, sensul giratoriu, strada spre piață
  [3286, 3385, 4.6, 14, "asfalt"], [3286, 3385, 1.3, 4.6, "pavaj"], [3286, 3318, -8, -1.3, "pavaj"], [3318, 3410, -9, -1.3, "asfalt"], [3385, 3412, 1.3, 26, "asfalt"], [3412, 3480, 1.2, 7.5, "asfalt"], [3412, 3480, 10, 16, "asfalt"], [3410, 3478, -7, -1.2, "pavaj"], [3412, 3480, 7.5, 10, "pavaj"], [3412, 3480, 16, 19, "pavaj"],
  [3478, 3524, 2.5, 15, "pavaj"], [3478, 3516, -12, -2.5, "pavaj"], [3524, 3561, 2.4, 3.4, "pavaj"], [3524, 3561, -3.4, -2.4, "pavaj"],
];
const LINII: Reteta["linii"] = [[815, 1026, 0, true], [1378, 1476, 0, true], [1501, 1520, 0, true], [1784, 1800, 0, true], [2462, 2660, 0, true], [2666, 2702, 0, true]];
/** garduri, parapete și ziduri: [de la, până la, lateral, înălțime, felul] */
const IMPREJMUIRI: Reteta["imprejmuiri"] = [
  [37, 58, -1.2, 1, "metal"],
  [574, 640, 1.3, 1.1, "sarma"], [622, 652, -1.8, 1, "sarma"],
  // parapetul de lemn dintre pistă și șosea, gardul dinspre câmp, parapetul de lângă stâlp
  [818, 1028, -1.9, 0.72, "lemn"], [872, 1002, 1.9, 1.1, "lemn"], [1012, 1048, 2.1, 0.75, "lemn"],
  // gardul stației electrice
  [1064, 1330, 21, 2, "sarma"],
  // parapetele de beton de lângă pistă, apoi iar cele de lemn
  [1386, 1476, -1.9, 0.8, "beton"], [1502, 1518, -2, 0.72, "lemn"], [1546, 1570, -2.1, 0.95, "lemn"],
  [2204, 2238, -7, 1, "metal"],
  // treptele de lemn din parc și marginea skateparkului
  [2880, 2926, 2.6, 0.35, "lemn"], [2880, 2926, 3.6, 0.35, "lemn"], [2934, 2968, 1.6, 0.9, "beton"],
  [3024, 3046, -8.6, 1.8, "viu"],
  // zidul de sub autogară, gardul verde de la marginea trotuarului
  [3066, 3150, 2.4, 3.7, "beton"], [3150, 3166, 2.4, 2.2, "beton"], [3166, 3178, 2.4, 1.2, "beton"], [3064, 3166, -1.25, 1.05, "metal"], [3150, 3176, 2.6, 1.1, "metal"],
  [3484, 3500, -6, 1, "metal"],
];
/** Pereții și acoperișul fiecărei case, la rând: l lemn, a alb, c crem, p piatră, r roz, g gri; apoi s ardezie, m maro, r roșu, t tablă (culoarea acoperișului e cea din poza IGN; pereții, din ochi, în afară de cele de mai jos) */
const CASE = "csasaslslscscscsasamaslmlscmcmcmasasaslslscscscmasataslslscscscsamataslscscmcsasasatlslscrcsasatarlrlscscscsasamaslslscscmctataramlslscmcscmamataslslscsctctasaslslscscsasasaslslscscscsasasaslsgtgtgtgt" +
  "gtgtgtgtgtgtgtgtgtgtgtgtgtgtgtgtgtgtgtgtgtgtgtgtgtgtgtgtgtgtgtgtctcscscscsctcscscsctcmcmcmcmcscmlscrcsrtgtgtcspsctrsctrmasrtgtgtcrpscrrtctrsarrrgtgtcspscrrscmrsatrtgtgtpscsrrcsasrsgtgtctpscsrtcsrtasrs" +
  "gtgtctpscsrtcsrsasrsgtgtcspmcmrmcsrmasrmgtgtcspscsrtcsrsasrrgtgtcspscsrscsrmasrtgtgtcspscmrscsrmasrsgtgtcspscsrscmrmamrsgtgtcmpmcsrmrsrsgtcslsctrtcsrsasrsgtgtcspscsrmcsrsamrsgtgtcmpscrrsctrtamrmgtgtcs" +
  "prcmrrcm";
const PERETI = { l: "lemn", a: "alb", c: "crem", p: "piatra", r: "roz", g: "gri" } as const, ACOPERIS = { s: "ardezie", m: "maro", r: "rosu", t: "tabla" } as const;
type Casa = NonNullable<Reteta["caseAltfel"]>[number][1];
/** casele văzute de aproape în film */
const VAZUTE: Record<number, Casa> = {
  99: { etaje: 1, pereti: "gri", acoperis: "tabla" }, 100: { etaje: 1, pereti: "gri", acoperis: "tabla" }, 102: { etaje: 1, pereti: "gri", acoperis: "tabla" }, 103: { etaje: 1, pereti: "gri", acoperis: "tabla" }, 104: { etaje: 1, pereti: "gri", acoperis: "tabla" }, 114: { etaje: 1, pereti: "gri", acoperis: "tabla" }, 122: { etaje: 1, pereti: "gri", acoperis: "tabla" }, 109: { etaje: 1, pereti: "gri", acoperis: "maro" },
  132: { etaje: 1, pereti: "alb", acoperis: "maro" }, 133: { etaje: 2, pereti: "alb", acoperis: "maro" }, 134: { etaje: 1, pereti: "lemn", acoperis: "maro" },
  151: { etaje: 2, pereti: "crem", acoperis: "maro" }, 153: { etaje: 3, pereti: "crem", acoperis: "maro" }, 161: { etaje: 3, pereti: "lemn", acoperis: "maro" }, 180: { etaje: 1, pereti: "lemn", acoperis: "maro" },
  189: { etaje: 4, pereti: "alb", acoperis: "ardezie" }, 191: { fel: -1 }, 193: { etaje: 3, pereti: "alb", acoperis: "ardezie" }, 194: { etaje: 2, pereti: "alb", acoperis: "ardezie" }, 192: { etaje: 2, pereti: "alb", acoperis: "maro" }, 199: { etaje: 1, pereti: "alb", acoperis: "tabla" }, 201: { etaje: 2, pereti: "lemn", acoperis: "maro" }, 203: { etaje: 1, pereti: "lemn", acoperis: "maro" },
  206: { etaje: 4, pereti: "roz", acoperis: "ardezie" }, 210: { etaje: 2, pereti: "alb", acoperis: "tabla" }, 212: { etaje: 5, pereti: "alb", acoperis: "ardezie" }, 216: { etaje: 5, pereti: "gri", acoperis: "ardezie" },
  218: { etaje: 5, pereti: "roz", acoperis: "ardezie" }, 220: { etaje: 3, pereti: "piatra", acoperis: "ardezie" }, 224: { etaje: 5, pereti: "gri", acoperis: "ardezie" }, 226: { etaje: 4, pereti: "crem", acoperis: "ardezie" }, 227: { etaje: 4, pereti: "alb", acoperis: "ardezie" },
  231: { etaje: 4, pereti: "piatra", acoperis: "ardezie" }, 232: { etaje: 5, pereti: "alb", acoperis: "ardezie" }, 234: { etaje: 5, pereti: "roz", acoperis: "ardezie" }, 235: { etaje: 4, pereti: "crem", acoperis: "ardezie" }, 237: { etaje: 4, pereti: "piatra", acoperis: "ardezie" },
  246: { etaje: 4, pereti: "piatra", acoperis: "ardezie" }, 248: { etaje: 4, pereti: "roz", acoperis: "ardezie" }, 251: { etaje: 5, pereti: "gri", acoperis: "maro" }, 279: { etaje: 4, pereti: "roz", acoperis: "maro" }, 284: { etaje: 4, pereti: "crem", acoperis: "ardezie" },
  287: { etaje: 4, pereti: "roz", acoperis: "maro" }, 288: { etaje: 4, pereti: "roz", acoperis: "maro" }, 295: { etaje: 4, pereti: "crem", acoperis: "ardezie" }, 297: { etaje: 4, pereti: "crem", acoperis: "maro" }, 302: { etaje: 4, pereti: "gri", acoperis: "ardezie" },
};
const CASE_ALTFEL: Reteta["caseAltfel"] = Array.from({ length: CASE.length / 2 }, (_, i): [number, Casa] => [i, { pereti: PERETI[CASE[2 * i] as "l"], acoperis: ACOPERIS[CASE[2 * i + 1] as "s"], ...VAZUTE[i] }]);
const LOCURI: Reteta["locuri"] = [
  { s: 560, nume: "Chemin des Dalles" }, { s: 790, nume: "Pista de lângă șosea" }, { s: 1046, nume: "Pe lângă stația electrică" }, { s: 1361, nume: "Les Glières" }, { s: 1480, nume: "Pasarela peste Reclus" }, { s: 1572, nume: "Pinetul" }, { s: 1788, nume: "Parc des Marais" }, { s: 2045, nume: "Pavilionul de lemn" },
  { s: 2160, nume: "Stadionul" }, { s: 2245, nume: "Pădurea de pe malul apei" }, { s: 2330, nume: "Câmpul" }, { s: 2464, nume: "Pista de lângă lac" }, { s: 2664, nume: "Podul verde peste Versoyen" }, { s: 2720, nume: "Parcul" }, { s: 2930, nume: "Skateparkul" }, { s: 3064, nume: "Sub zidul gării" },
  { s: 3205, nume: "Place de la Gare" }, { s: 3410, nume: "Spre piață" }, { s: 3500, nume: "Bourg-Saint-Maurice" },
];
/** Tufele de foioase de pe margini: [de la, până la, câte la 10 m, lateral de la, până la, înălțimea]; locul fiecăreia iese din numărul ei. */
const DESIS: [number, number, number, number, number, number][] = [
  [1524, 1570, 5, 2.4, 9, 1.3], [1524, 1546, 4, -7, -2.4, 1.4], [1574, 1690, 1, 1.8, 9, 1], [1574, 1690, 1.2, -9, -1.8, 1], [1696, 1720, 5, -7, -2.4, 1.6], [1726, 1782, 3, 1.2, 7, 1], [1726, 1782, 3.4, -7, -1.2, 1], [1776, 1786, 9, 1.3, 5, 1.7], [1776, 1786, 9, -5, -1.3, 1.7],
  [2090, 2150, 3, 7, 16, 1.6], [2164, 2240, 5, 2.4, 9, 1.8], [2245, 2325, 2, 2, 9, 1.2], [2245, 2330, 2, -9, -2, 1.2], [2335, 2456, 1.6, -11, -4, 1.7], [2466, 2660, 8, 2.4, 7.5, 1.9], [2470, 2540, 2, -8, -2.6, 1.3], [2650, 2664, 8, -7, -2.6, 1.8], [2704, 2780, 6, 5, 9, 1.9], [2704, 2716, 7, -8, -2.8, 1.8], [2840, 3000, 5, -9, -3.4, 1.9], [3004, 3016, 5, -6, -2.6, 1.4], [3022, 3060, 4, 7, 15, 0.6]];
const sort = (n: number) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
const TUFE: Reteta["tufe"] = DESIS.flatMap(([de, la, cate, l0, l1, h], k) => Array.from({ length: Math.round(((la - de) / 10) * cate) }, (_, i, n = k * 5000 + i * 4) => {
  const r = 0.6 + 0.9 * sort(n), a = sort(n + 1) ** 1.4; return [de + (la - de) * sort(n + 2), l0 < 0 ? l1 + (l0 - l1) * a : l0 + (l1 - l0) * a, r, h * (0.6 + 0.7 * sort(n + 3))] as [number, number, number, number];
}));
/** Șoselele de alături, după harta IGN, în metrii scenei */
const SOSELE = [[6.5, [478.7, -539.7], [565.2, -528.8], [599.0, -520.2], [640.6, -507.9], [695.9, -486.8], [741.0, -475.5], [779.0, -460.1], [813.7, -434.6], [829.5, -421], [842, -406], [851.8, -392], [866.5, -364]], [6.5, [891.2, -341.5], [907.2, -332.3], [986.2, -275.1], [1084.7, -209.1], [1110.8, -190.5], [1184.3, -143.7]], [6.5, [872.6, -345.5], [871.3, -335.6], [872.8, -315.4], [878.8, -281.1], [897.4, -145.6], [935.6, 143.6], [938.3, 170.5], [937.3, 180.1], [932.8, 191.3], [910.7, 199.8], [883.6, 194.2], [856.0, 182.6], [828.5, 171.5], [800.3, 159.8], [772.8, 149.0], [744.9, 137.2], [717.1, 126.9], [688.2, 116.5], [657.2, 112.1], [626.1, 116.5], [597.6, 128.3], [570.9, 141.5], [543.4, 153.4], [516.1, 166.2], [488.9, 178.9], [461.8, 191.1], [434.2, 204.8]], [6.5, [432.7, 192.4], [431.1, 179.9], [419.4, 138.2], [406.5, 108.7], [391.9, 88.7], [378.9, 75.1], [357.4, 55.5], [341.5, 44.0], [287.4, 15.0], [212.1, -23.1]], [6.5, [434.2, 204.8], [433.8, 233.8], [430.9, 256.0], [430.7, 273.1], [438.8, 349.3], [437.8, 356.0], [440.3, 375.6], [448.2, 409.5]], [4, [896.6, -152.3], [899.9, -153.1], [918.9, -168.4], [952.8, -192.4], [996.0, -197.2], [1062.8, -206.6], [1073.9, -209.5], [1077.4, -213.7]], [4, [1103.1, 13.9], [1116.3, 23.7], [1173.1, 60.9], [1195.0, 70.3], [1211.1, 71.8]], [7, [-957.2, 209.6], [-957.6, 217.3], [-959.7, 226.3], [-965.1, 331.8], [-965.4, 376.9]], [6.5, [-965.5, 413.8], [-966.1, 422.4], [-978.5, 470.2], [-998.1, 533.7]]] as unknown as NonNullable<Reteta["sosele"]>;
/** Lacul de la vărsarea Versoyenului, din cercuri așezate după conturul lui; apa e la 804,4 m */
const LACURI: Reteta["lacuri"] = [[-346, 758, 123, 123], [-350, 658, 77, 77], [-138, 656, 68, 68], [-410, 676, 60, 60], [-82, 640, 57, 57], [-290, 640, 54, 54], [88, 570, 54, 54], [-248, 740, 53, 53], [138, 554, 48, 48], [52, 598, 43, 43], [-426, 630, 43, 43], [-176, 696, 43, 43], [-34, 636, 42, 42], [-244, 624, 42, 42], [-186, 628, 42, 42], [-52, 604, 38, 38], [-210, 718, 37, 37], [2, 630, 34, 34], [178, 550, 34, 34], [-436, 580, 34, 34], [-280, 684, 32, 32], [-438, 716, 32, 32], [-438, 472, 31, 31], [30, 626, 27, 27], [206, 542, 26, 26], [-444, 742, 26, 26], [-446, 496, 24, 24], [-214, 606, 24, 24], [-412, 470, 22, 22], [-448, 516, 22, 22], [-448, 534, 22, 22], [-448, 552, 22, 22], [-366, 596, 22, 22], [226, 536, 21, 21]].map(([x, z, a, b]) => [x!, z!, a!, b!, -1095.55]);

const sectiunea: Reteta = {
  id: "tds-09", nume: "TDS 9: Séez – Bourg-Saint-Maurice", descriere: "Traseul cursei TDS, secțiunea 9",
  sensuri: [
    { nume: "Spre Bourg-Saint-Maurice", verb: "Spre Bourg-Saint-Maurice", bucata: "De la Séez la Bourg-Saint-Maurice", capat: "Ai ajuns la Bourg-Saint-Maurice", rest: "Aici se termină secțiunea 9." },
    { nume: "Spre Séez", verb: "Spre Séez", bucata: "De la Bourg-Saint-Maurice la Séez", capat: "Ai ajuns la Séez", rest: "Aici începe secțiunea 9." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 2960, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, inierbat: 0.3, jnepeni: 130, tufeVerzi: true, ziduriInLung: true,
  vreme: { toamna: 0, nori: 0, senin: 1 }, rauRupt: [3.4, 3.4, 3.4, 8.5],
  lumina: { piatra: 1.1, straturi: 0.6, pietris: 0.8, privireHau: 0, ceata: 0.00005, deJos: 0x74804e, padure: 1.25 }, pamantTon: [0.84, 0.92, 1.02],
  ancore: ANCORE, bucati: BUCATI, drumuri: DRUMURI, locuri: LOCURI, curti: CURTI, linii: LINII, imprejmuiri: IMPREJMUIRI, sosele: SOSELE, lacuri: LACURI, tufe: TUFE, caseAltfel: CASE_ALTFEL,
  sus: [[-60, 3600, 1]],
  dale: [[561, 784, 0.75]],
  punti: [[1478, 1501, 2.7, 0, "lemn"], [2668, 2702, 2.8, 0, "asfalt"]],
  // pavilionul de lemn de pe pajiște
  casePuse: [[2052, -12, 11, 6.5, 1, "lemn"]],
  piloni: [[1011, 7.8, 28.7, 90], [1050, 12.2, 50, 100], [1093, 20.4, 50, 95], [1136, 17.4, 50, 90], [1221, 45.5, 18, 0], [1427, 27.3, 41, 90], [989, 57.9, 41, 30], [1846, 13, 35, 0]], firePiloni: [[0, 1], [1, 2], [2, 3], [3, 5], [5, 7], [6, 4]],
  felinare: [[846, 940, 47, 2.6], [1290, 1330, 40, 4], [3070, 3164, 31, 2.1], [3180, 3260, 40, 2], [3290, 3380, 30, 1.5], [3420, 3476, 28, 1.3]],
  arbori: [[648, 3.4, 12], [652, 4.6, 13], [656, 3.6, 11], [660, 5, 12], [664, 3.8, 11], [3312, 2.6, 8], [2020, 4.6, 13], [1995, 9, 7], [2735, -5, 9], [2752, 6, 10], [2768, -4.4, 8], [2790, -5, 11], [2828, 4, 13], [2834, -4.2, 13], [2850, -5, 12], [2868, -4.6, 12], [2890, -5, 13], [2910, -5.4, 12], [3197, -4.6, 11], [3006, 4.6, 11], [3004, -5, 12], [2990, 5.4, 12], [3222, -2.8, 6], [3240, -2.8, 6], [3254, -2.8, 6], [1937, 3.8, 9], [3334, 2.8, 8], [3488, 6, 5]],
  codru: [[1574, 1690, 3.4], [1726, 1780, 2.4], [2248, 2322, 2]],
  lanturi: [], periculoase: [], hauri: [], stanci: [], marcaje: [], stalpi: [], pereti: [], plante: [[1520, 1570, "brusture", 0.5, -6, -2], [2240, 2330, "brusture", 0.4, 1.8, 6], [2466, 2660, "brusture", 0.6, 2, 5]], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [[1580, 1690, 16], [1730, 1780, 8]],
  fete: [[1572, 1692, -14, 14, "iarba", 0.35], [1722, 1784, -12, 12, "iarba", 0.8], [2240, 2330, -12, 12, "iarba", 0.9], [2036, 2100, -12, 6, "pamant", 0.35], [2456, 3010, -14, 14, "iarba", 0.9]],
  iarba: [[-40, 32, 0.5, 0.1, 0.1], [32, 556, 0.3, 0.05, 0], [556, 786, 0.85, 0.2, 0.2], [786, 1046, 0.7, 0.1, 0.15], [1046, 1364, 0.45, 0.05, 0.05], [1364, 1520, 0.6, 0.1, 0.1], [1520, 1572, 0.8, 0.15, 0.2], [1572, 1692, 0.3, 0, 0], [1692, 1784, 0.6, 0.05, 0.05], [1784, 2040, 0.35, 0.05, 0.02], [2040, 2160, 0.3, 0.05, 0], [2160, 2330, 0.4, 0.05, 0.05], [2330, 2456, 0.4, 0.1, 0.05], [2456, 2720, 0.35, 0.05, 0.02], [2720, 3018, 0.28, 0.02, 0], [3018, 3600, 0.15, 0, 0]],
};
// linia pleacă cu 560 m mai încolo (`fara_inceput` în date/tds-09.py); metrii de mai sus sunt cei dinainte
export default mutat(sectiunea, 560);
