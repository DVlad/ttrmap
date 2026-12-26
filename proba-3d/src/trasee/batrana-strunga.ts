// Ce s-a văzut în video, pe metri de la Refugiul Șaua Bătrâna (s = 0) la Refugiul Șaua Strunga, pe banda roșie. Secunda din video ↔ metrul
// din potecă e potrivită pe ce se vede și în poza din satelit: stâncile albe, petele de jnepeni, stâlpul cu săgeți și refugiul.
// Lateralul e în metri de la mijlocul potecii: + spre munte (dreapta mersului), − spre vale (stânga).
import type { Reteta } from "../reteta";

/** [secunda din video, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[56, 0], [120, 110], [180, 190], [330, 355], [390, 440], [450, 560], [510, 660], [570, 790], [630, 870], [900, 1410], [930, 1465], [1050, 1690], [1170, 1910], [1290, 2130], [1410, 2250], [1470, 2460], [1515, 2640], [1550, 2730], [1570, 2790], [1620, 2850], [1710, 2965], [1770, 3020], [1830, 3090], [1950, 3260], [2010, 3380], [2070, 3480], [2190, 3650], [2310, 3890], [2370, 4000], [2430, 4090], [2490, 4180], [2550, 4260], [2600, 4310], [2655, 4385], [2670, 4400]];
/** felul potecii pe bucăți */
const BUCATI: Reteta["bucati"] = [
  // creasta de iarbă de lângă refugiu: mai mult iarbă călcată decât potecă
  { de: -20, lat: 2.2, pietris: 0.25, bolovani: 0.1, stanca: 0, mal: 0, verde: 0.55 },
  { de: 30, lat: 1.2, pietris: 0.1, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.85 },
  { de: 130, lat: 2.4, pietris: 0.1, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.9 },
  { de: 300, lat: 2.6, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.2, verde: 0.6 },
  // două făgașe spălate de ape, la vale (390)
  { de: 385, lat: 2.6, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.6, verde: 0.25 },
  { de: 520, lat: 1.5, pietris: 0.1, bolovani: 0.1, stanca: 0, mal: 0.2, verde: 0.8 },
  { de: 640, lat: 1.8, pietris: 0.1, bolovani: 0.2, stanca: 0, mal: 0.1, verde: 0.8 },
  { de: 760, lat: 2.5, pietris: 0.05, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.85 },
  { de: 1480, lat: 2.4, pietris: 0.1, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.8 },
  // firul de pământ de pe versant (1050)
  { de: 1640, lat: 0.9, pietris: 0.3, bolovani: 0.15, stanca: 0, mal: 0.6, verde: 0.1 },
  { de: 1860, lat: 2.0, pietris: 0.2, bolovani: 0.1, stanca: 0, mal: 0.2, verde: 0.55 },
  // versantul cu pietre, sub stânca albă (1230–1350)
  { de: 1990, lat: 1.7, pietris: 0.45, bolovani: 0.5, stanca: 0.05, mal: 0.5, verde: 0.2 },
  { de: 2150, lat: 1.1, pietris: 0.4, bolovani: 0.6, stanca: 0.1, mal: 0.6, verde: 0.15 },
  { de: 2320, lat: 1.0, pietris: 0.3, bolovani: 0.3, stanca: 0, mal: 0.5, verde: 0.25 },
  { de: 2480, lat: 0.9, pietris: 0.35, bolovani: 0.45, stanca: 0.05, mal: 0.5, verde: 0.2 },
  // printre jnepeni: pământ roșcat și pietre albe (1535–1570)
  { de: 2650, lat: 1.7, pietris: 0.35, bolovani: 0.8, stanca: 0.1, mal: 0.8, verde: 0 },
  { de: 2780, lat: 1.4, pietris: 0.45, bolovani: 0.9, stanca: 0.45, mal: 0.6, verde: 0.1 },
  { de: 2835, lat: 1.6, pietris: 0.25, bolovani: 0.4, stanca: 0.1, mal: 0.4, verde: 0.45 },
  { de: 2900, lat: 1.8, pietris: 0.05, bolovani: 0.35, stanca: 0, mal: 0.1, verde: 0.85 },
  { de: 3010, lat: 1.6, pietris: 0.1, bolovani: 0.4, stanca: 0, mal: 0.1, verde: 0.9 },
  { de: 3300, lat: 1.8, pietris: 0.15, bolovani: 0.5, stanca: 0.05, mal: 0.2, verde: 0.75 },
  { de: 3465, lat: 1.5, pietris: 0.3, bolovani: 0.4, stanca: 0.35, mal: 0.3, verde: 0.5 },
  // făgașul adânc prin iarbă (2130–2190)
  { de: 3520, lat: 0.9, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.9, verde: 0 },
  { de: 3700, lat: 1.8, pietris: 0.05, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.9 },
  { de: 3960, lat: 1.3, pietris: 0.4, bolovani: 0.7, stanca: 0.1, mal: 0.3, verde: 0.35 },
  // coborârea printre lespezi albe, spre refugiu
  { de: 4120, lat: 1.2, pietris: 0.45, bolovani: 1, stanca: 0.2, mal: 0.3, verde: 0.3 },
  { de: 4300, lat: 1.1, pietris: 0.2, bolovani: 0.5, stanca: 0, mal: 0.1, verde: 0.75 },
  { de: 4380, lat: 1.8, pietris: 0.3, bolovani: 0.5, stanca: 0, mal: 0, verde: 0.5 },
];
/** stâncile pe lângă care se trece: [s, lateral, lat, înalt, lung, cât intră în pământ] */
const STANCI: Reteta["stanci"] = [
  // lespedea lungă de deasupra potecii (450–510)
  [640, 15, 5, 3.2, 12, 0.45], [652, 17, 6, 4.2, 14, 0.45], [666, 16, 6, 3.8, 13, 0.45], [680, 18, 5, 3.4, 12, 0.45], [655, 4.2, 1, 0.6, 1.4, 0.45], [672, 5.5, 1.3, 0.7, 1.6, 0.45],
  // colțul ascuțit de lângă stâlp (630)
  [882, 6.5, 3, 2.6, 4.5, 0.4], [890, 9, 4.5, 5, 6, 0.38], [899, 11, 4.5, 6, 6, 0.36], [908, 9, 3.6, 3.6, 5, 0.4],
  // sub stânca albă de la jumătate (1230–1410)
  [2015, 2.6, 1.2, 0.6, 1.5, 0.45], [2098, 7, 4, 3, 7, 0.4], [2110, 9, 5, 4.4, 9, 0.4], [2124, 8, 4.5, 3.8, 8, 0.4], [2170, 10, 5, 3.6, 10, 0.45], [2196, -4.5, 2.2, 1, 5, 0.5], [2204, -5, 2.4, 1.1, 5, 0.5], [2214, -4.4, 2, 0.9, 4.4, 0.5],
  // ieșirea dintre jnepeni (1560–1590)
  [2779, -2.0, 1.4, 0.9, 2.2, 0.42], [2785, -2.3, 1.7, 1.1, 2.4, 0.42], [2791, -2.0, 1.2, 0.8, 1.8, 0.42], [2812, 5, 3, 2, 4.4, 0.42], [2818, 6.5, 3.4, 2.4, 5, 0.42], [2825, 5, 2.4, 1.7, 3.4, 0.42],
  // creasta de calcar de la vârf (1710–1950)
  [2958, 4.6, 1.9, 1.5, 2.6, 0.38], [2963, 6, 1.6, 1.1, 2.2, 0.4], [2975, 3.4, 1, 0.6, 1.4, 0.42], [3250, 7, 3, 2.6, 5, 0.4], [3258, 8, 3.6, 3.2, 6, 0.4], [3268, 7.4, 3, 2.4, 5, 0.42],
  // straturile de pe versant (2070)
  [3474, 2.6, 2.2, 1.1, 4.2, 0.4], [3479, 3.4, 2.6, 1.6, 5, 0.4], [3484, 4.6, 2.6, 1.9, 5, 0.4], [3470, 1.6, 1, 0.5, 2, 0.45],
  // stâncile de la șaua de sub Strunga (2310–2490)
  [3985, 3.6, 2, 1.3, 2.8, 0.4], [3991, 4.6, 2.2, 1.6, 3, 0.4], [3997, 3.4, 1.4, 0.9, 2, 0.42], [3990, -4.4, 1.6, 0.8, 5, 0.45], [4000, -4.8, 1.8, 1, 5, 0.45], [4088, -3, 1.9, 1.1, 2.6, 0.42], [4093, -2.2, 1.2, 0.8, 1.8, 0.42], [4180, -4.4, 2.2, 1.7, 5, 0.42], [4186, -5, 2.4, 1.9, 5, 0.42], [4192, -4.2, 1.8, 1.2, 4, 0.42], [4196, 5, 2.4, 1.9, 4.4, 0.42],
  // pietrele de lângă refugiu (2600–2655)
  [4304, 3, 1.4, 0.8, 1.8, 0.42], [4309, 4, 1.7, 1, 2.2, 0.42], [4316, 2.6, 1.2, 0.7, 2, 0.42], [4378, 2.4, 0.9, 0.5, 1.5, 0.42], [4384, 3.4, 0.7, 0.4, 1, 0.42],
];
/** stâlpii vopsiți alb cu negru și roșu de pe tot traseul, după locul lor din video */
const JALOANE: Reteta["jaloane"] = [
  [46, -3, 2.6], [104, 2, 2.6], [118, -1.8, 2.6], [186, 3, 2.7], [246, 2.4, 2.6], [500, -2.2, 2.7], [600, 2.4, 2.6], [745, 2.2, 2.6], [876, -1.3, 2.7], [1060, 2.4, 2.6], [1230, -2.2, 2.6], [1466, -1.8, 2.8], [1580, -2, 2.7], [1702, -2.4, 2.6], [1836, 2.4, 2.6], [1950, 3, 2.6], [2076, 2.4, 2.6], [2300, 2.2, 2.6], [2470, -1.8, 2.6], [2636, 2.2, 2.7],
  [2808, -3.6, 2.6], [2852, 2.4, 2.6], [2984, -2.4, 2.7], [3130, 2.4, 2.6], [3392, 2, 2.8], [3488, 3, 2.7], [3610, 3, 2.6], [3760, 2.4, 2.6], [3880, 2.6, 2.6], [3994, 2.6, 2.7], [4150, 2.4, 2.6], [4340, 6.5, 2.6], [4392, 13, 2.6],
];
/** banda roșie pictată pe pietre: [s, lateral] */
const MARCAJE: Reteta["marcaje"] = [[320, 1.9], [560, 1.5], [676, 1.9], [905, 2.2], [1210, 2], [1540, 1.9], [1760, 1.2], [2030, 1.7], [2230, 1.4], [2420, 1.3], [2690, 1.6], [2830, 1.6], [3050, 1.7], [3240, 1.6], [3420, 1.7], [3560, 1.3], [3850, 1.7], [4060, 1.5], [4220, 1.4]];
/** săgețile din video: de lângă refugiu (56) și de unde se desparte triunghiul roșu (330) */
const STALPI: Reteta["stalpi"] = [
  [4, -3.4, [["Cabana Omu", "2 h 15 min", 2.7], ["Șaua Strunga", "1 h 30 min", -0.2], ["Hotel Peștera", "2 h", -0.7]]],
  [357, 2.8, [["Hotel Peștera", "1 h 45 min – 2 h", -1.1], ["Refugiul Bătrâna", "10 min", 3.0], ["Șaua Strunga", "pe banda roșie", 0.15]]],
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Refugiul Șaua Bătrâna" }, { s: 40, nume: "Creasta de iarbă" }, { s: 290, nume: "Poiana de pe creastă" }, { s: 355, nume: "Se desparte triunghiul roșu" }, { s: 390, nume: "Făgașele la vale" }, { s: 530, nume: "Pe sub creastă" }, { s: 636, nume: "Lespedea albă" }, { s: 760, nume: "Poteca prin iarbă" }, { s: 870, nume: "Colțul de calcar" },
  { s: 930, nume: "Poteca prin iarbă" }, { s: 1480, nume: "Pe sub jnepeni" }, { s: 1700, nume: "Firul de pe versant" }, { s: 1990, nume: "Versantul cu pietre" }, { s: 2090, nume: "Stânca albă" }, { s: 2320, nume: "Versantul de deasupra jnepenilor" }, { s: 2650, nume: "Printre jnepeni" }, { s: 2780, nume: "Treptele de calcar" }, { s: 2850, nume: "Urcușul spre vârf" },
  { s: 3000, nume: "Punctul cel mai de sus de pe la mijloc" }, { s: 3070, nume: "Pajiștea cu pietre albe" }, { s: 3465, nume: "Straturile de piatră" }, { s: 3520, nume: "Făgașul prin iarbă" }, { s: 3740, nume: "Pajiștea dintre stânci" }, { s: 3970, nume: "Trecerea dintre stânci" }, { s: 4080, nume: "Pe lângă muchia Strungii" }, { s: 4180, nume: "Coborârea printre lespezi" }, { s: 4310, nume: "Spre refugiu" }, { s: 4390, nume: "Refugiul Șaua Strunga" },
];
const FETE: Reteta["fete"] = [[385, 470, -3.4, 0, "pamant", 0.45], [2000, 2090, 1, 12, "grohotis", 0.4], [2690, 2730, 0.6, 1.6, "pamant", 0.8], [2780, 2830, -4, -0.6, "grohotis", 0.5], [2846, 2866, 1, 5, "pamant", 0.8], [4120, 4330, -5, 6, "grohotis", 0.35]];

const batranaStrunga: Reteta = {
  id: "batrana-strunga", nume: "Șaua Bătrâna – Șaua Strunga", descriere: "Tot drumul pe banda roșie, de la un refugiu la celălalt",
  sensuri: [
    { nume: "Spre Strunga", verb: "Spre Strunga", inapoi: "Mergi înapoi la Strunga", bucata: "De la Refugiul Șaua Bătrâna la Refugiul Șaua Strunga", capat: "Ai ajuns la Strunga", rest: "Ești la Refugiul Șaua Strunga." },
    { nume: "Spre Bătrâna", verb: "Spre Bătrâna", inapoi: "Mergi înapoi la Bătrâna", bucata: "De la Refugiul Șaua Strunga la Refugiul Șaua Bătrâna", capat: "Ai ajuns la Bătrâna", rest: "Ești la Refugiul Șaua Bătrâna." },
  ],
  video: "https://youtu.be/hx8Z451eVQs", autor: "magia muntelui", lungime: 4400, privire: [-1.7, -1.55, 0], semn: { forma: "banda", culoare: "#c8202a" },
  refugii: [["cupola", -224.5, -1768.5, -212, -1764], ["casuta", -283.5, 1748.8, -292, 1748]], jnepeni: -110, vreme: { toamna: 1, nori: 0.85 },
  lumina: { piatra: 1.75, straturi: 0.6, pietris: 0.8, privireHau: 0, ceata: 0.00026, deJos: 0xb3a88c },
  ancore: ANCORE, bucati: BUCATI.map((b) => ({ ...b, pietris: b.pietris * 0.75 })), lanturi: [], periculoase: [], hauri: [], stanci: STANCI, marcaje: MARCAJE, stalpi: STALPI, locuri: LOCURI, pereti: [], arbori: [], codru: [], sus: [[-20, 4440, -1]],
  fete: FETE, plante: [], fiare: [], scari: [], busteni: [], cioturi: [], radacini: [],
  iarba: [[-20, 390, 0.6, 0, 0], [390, 900, 1.05, 0, 0], [900, 1640, 0.95, 0, 0], [1640, 2650, 0.85, 0, 0], [2650, 3500, 0.7, 0, 0], [3500, 3960, 1.05, 0, 0], [3960, 4440, 0.65, 0, 0]],
  jaloane: JALOANE,
};
export default batranaStrunga;
