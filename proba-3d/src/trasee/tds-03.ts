// TDS, secțiunea 3: Alpe Berrio Blanc – Arpettes. Metrii sunt de la Alpe Berrio Blanc (s = 0). Secunda din film ↔ metrul vine din torenții tăiați de drum, grajdul lung, ruină, cotituri și punți; între ele, din mersul egal (vreo 3 m pe secundă).
// Aici laterala se scrie după mers: + la stânga, − la dreapta; `pe` o întoarce cum o cere motorul. Unde se vede `la(…)`, e secunda din film.
import type { Reteta, Stanca } from "../reteta";

/** [secunda din film, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[14350, -215], [14418, 0], [14637, 568], [14660, 573], [14672, 602], [14740, 822], [14756, 874], [14772, 935], [14934, 1450], [14948, 1494], [15690, 3755], [15768, 3990], [15774, 4008], [15780, 4016], [15788, 4034], [15830, 4110], [15875, 4168], [15900, 4212], [15908, 4220], [15920, 4228], [15935, 4244], [15950, 4262], [15995, 4300], [16046, 4386], [16098, 4482], [16152, 4582], [16186, 4664], [16200, 4691], [16216, 4694], [16224, 4708], [16254, 4748], [16262, 4760], [16272, 4772]];
const la = (t: number) => { let i = 1; while (i < ANCORE.length - 1 && t > ANCORE[i]![0]) i++; const [a, b] = [ANCORE[i - 1]!, ANCORE[i]!]; return Math.round(a[1] + ((t - a[0]) * (b[1] - a[1])) / (b[0] - a[0])); };

/** unde versantul urcă la stânga mersului (+1) sau la dreapta (−1) */
const SUS: Reteta["sus"] = [[-40, 4248, 1], [4248, 4300, -1], [4300, 4386, 1], [4386, 4482, -1], [4482, 4582, 1], [4582, 4714, -1], [4714, 4736, 1], [4736, 4804, -1]];
const semn = (s: number) => SUS.find(([a, b]) => s >= a && s <= b)![2], pe = (s: number, d: number) => +(d * semn(s)).toFixed(2);

/** sorți care ies mereu la fel */
let samanta = 31; const sort = () => { samanta = (samanta * 48271) % 2147483647; return samanta / 2147483647; }, intre = (a: number, b: number) => a + (b - a) * sort();
/** stânci împrăștiate: [de la, până la, laterala de la, până la, câte, de cât de late, până la cât de late, cât de înalte față de lățime] */
const camp = (l: [number, number, number, number, number, number, number, number?][]) => l.flatMap(([a, b, d0, d1, n, m0, m1, h = 0.6]) => Array.from({ length: n }, (_, i): Stanca => { const s = a + ((i + sort()) * (b - a)) / n, w = m0 + (m1 - m0) * sort() ** 1.7, d = intre(d0, d1); return [+s.toFixed(1), pe(s, Math.sign(d) * Math.max(Math.abs(d), 1.9 + w * 0.65)), +w.toFixed(2), +(w * h * intre(0.75, 1.25)).toFixed(2), +(w * intre(1, 1.7)).toFixed(2), 0.4]; }));

// `verde` = iarba dintre cele două făgașe
const BUCATI: Reteta["bucati"] = [
  { de: -40, lat: 3, pietris: 0.85, bolovani: 0.05, stanca: 0, mal: 0.3, verde: 0.2 }, // drumul de pietriș
  { de: la(14520), lat: 2.9, pietris: 0.75, bolovani: 0.05, stanca: 0, mal: 0.3, verde: 0.3 },
  { de: la(14612), lat: 3, pietris: 0.5, bolovani: 0.05, stanca: 0, mal: 0.7 }, // pământ roșcat, proaspăt săpat
  { de: la(14676), lat: 2.8, pietris: 0.7, bolovani: 0.05, stanca: 0, mal: 0.4, verde: 0.25 },
  { de: la(14742), lat: 4, pietris: 0.95, bolovani: 0.1, stanca: 0, mal: 0.2 }, // peste conul de moloz
  { de: la(14776), lat: 2.8, pietris: 0.7, bolovani: 0.03, stanca: 0, mal: 0.3, verde: 0.4 },
  { de: la(14862), lat: 3, pietris: 0.75, bolovani: 0.05, stanca: 0, mal: 0.2, verde: 0.2 },
  { de: la(14926), lat: 4.4, pietris: 1, bolovani: 0.1, stanca: 0, mal: 0.1 }, // al doilea con de moloz
  { de: la(14950), lat: 3, pietris: 0.8, bolovani: 0.07, stanca: 0, mal: 0.4, verde: 0.25 },
  { de: la(15028), lat: 3, pietris: 0.7, bolovani: 0.1, stanca: 0, mal: 0.6 },
  { de: la(15058), lat: 2.8, pietris: 0.7, bolovani: 0.05, stanca: 0, mal: 0.4, verde: 0.35 },
  { de: la(15195), lat: 2.9, pietris: 0.6, bolovani: 0.05, stanca: 0, mal: 0.4, verde: 0.1 },
  { de: la(15212), lat: 2.8, pietris: 0.7, bolovani: 0.04, stanca: 0, mal: 0.3, verde: 0.4 },
  { de: la(15480), lat: 3.1, pietris: 0.75, bolovani: 0.05, stanca: 0, mal: 0.4, verde: 0.2 },
  { de: la(15640), lat: 3.3, pietris: 0.75, bolovani: 0.05, stanca: 0, mal: 0.4, verde: 0.1 },
  { de: 3965, lat: 4, pietris: 0.7, bolovani: 0.03, stanca: 0, mal: 0.1 }, // curtea grajdului
  { de: 4040, lat: 3.8, pietris: 0.75, bolovani: 0.05, stanca: 0, mal: 0.3 },
  { de: 4208, lat: 3.6, pietris: 0.8, bolovani: 0.03, stanca: 0, mal: 0.2 },
  { de: 4216, lat: 0.45, pietris: 0.05, bolovani: 0.0, stanca: 0, mal: 0, verde: 0.85 }, // iese din drum, peste pajiște
  { de: 4258, lat: 0.4, pietris: 0.1, bolovani: 0.02, stanca: 0, mal: 0.1, verde: 0.3 },
  { de: 4300, lat: 0.5, pietris: 0.1, bolovani: 0.02, stanca: 0, mal: 0.2 }, // firul din pajiște
  { de: 4362, lat: 0.7, pietris: 0.05, bolovani: 0.03, stanca: 0, mal: 0.2 }, // printre larici
  { de: 4408, lat: 0.45, pietris: 0.1, bolovani: 0.02, stanca: 0, mal: 0.2, verde: 0.1 },
  { de: 4470, lat: 0.4, pietris: 0.1, bolovani: 0.02, stanca: 0, mal: 0.1, verde: 0.4 },
  { de: 4494, lat: 0.5, pietris: 0.1, bolovani: 0.02, stanca: 0, mal: 0.2 },
  { de: 4652, lat: 0.4, pietris: 0.05, bolovani: 0.0, stanca: 0, mal: 0, verde: 0.85 }, // iarba înaltă de lângă râu
  { de: 4683, lat: 1.4, pietris: 0.95, bolovani: 0.14, stanca: 0, mal: 0 }, // prundișul de la punte
  { de: 4708, lat: 0.4, pietris: 0.05, bolovani: 0.0, stanca: 0, mal: 0, verde: 0.75 }, // prin stevii
  { de: 4744, lat: 0.6, pietris: 0.15, bolovani: 0.05, stanca: 0, mal: 0.1, verde: 0.4 },
];
const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Alpe Berrio Blanc" }, { s: 60, nume: "Drumul de pe versant" }, { s: 575, nume: "Pârâul care cade lângă drum" }, { s: 660, nume: "Coborârea spre primul con de moloz" }, { s: 850, nume: "Primul con de moloz" }, { s: 950, nume: "Deasupra luncii" }, { s: 1240, nume: "Zidul lung de piatră" }, { s: 1435, nume: "Al doilea con de moloz" },
  { s: 1520, nume: "Pe sub pajiști" }, { s: la(15056), nume: "Stânca neagră de lângă drum" }, { s: la(15090), nume: "Drumul de deasupra râului" }, { s: la(15240), nume: "Pe sub lespedea cenușie" }, { s: la(15262), nume: "Pajiștea cu umbelifere" }, { s: la(15345), nume: "Zidurile de sprijin" }, { s: la(15480), nume: "Valea se îngustează" }, { s: la(15660), nume: "Cotul de deasupra văii" }, { s: 3780, nume: "Spre grajd" },
  { s: 3975, nume: "Grajdul lung" }, { s: 4040, nume: "Drumul de sub izvor" }, { s: 4165, nume: "Ruina de lângă drum" }, { s: 4216, nume: "Peste pajiște" }, { s: 4262, nume: "Firul care coboară" }, { s: 4355, nume: "Printre larici" }, { s: 4410, nume: "Serpentinele din pajiște" }, { s: 4660, nume: "Iarba de lângă râu" }, { s: 4688, nume: "Puntea de scânduri" }, { s: 4710, nume: "Prin stevii" }, { s: 4745, nume: "Arpettes" },
];

/** Stânca la zi: [metrul, la stânga (+) sau la dreapta (−) mersului, lungime, lățime, cât iese din pământ, „bloc” = o piatră dintr-o bucată, „plan” = față plecată pe spate, cât de aplecate sunt straturile sau, la „plan”, cât de deschisă e piatra] */
type Colt = [s: number, d: number, lung: number, lat: number, h: number, fel?: "strate" | "bloc" | "plan", cade?: number];
const AFLORIMENTE: Reteta["aflorimente"] = ([
  [la(14436), 6, 1.6, 1.2, 1, "bloc"], [la(14440), 9, 2, 1.4, 1.2, "bloc"], [la(14464), 5, 7, 2.4, 1.6, "strate", 0.2], [la(14479), 7, 3, 1.6, 0.9], [la(14504), 4.6, 9, 2.6, 2, "strate", 0.15], [la(14553), 5, 6, 2.4, 1.8], [la(14600), 4.6, 5, 2.2, 1.6], [la(14606), 3.6, 2.6, 1.8, 1.7, "bloc"],
  // pârâul de la metrul 602
  [596, 6, 2.6, 1.8, 1.2, "bloc"], [608, 5, 2.2, 1.6, 0.9, "bloc"], [612, 9, 3, 2, 1.4, "bloc"], [593, 11, 4, 2.4, 1.8],
  // colții de deasupra cascadei
  [598, 52, 14, 6, 6], [614, 40, 11, 5, 6.5], [622, 47, 9, 5, 5],
  [la(14720), 4, 3, 1.8, 0.9, "bloc"], [la(14748), 6, 2, 1.6, 1, "bloc"], [la(14771), 9, 4, 3, 2.4, "bloc"], [la(14775), 4.6, 1.8, 1.4, 1, "bloc"],
  [la(14947), 6.5, 3.6, 2.2, 1.3, "bloc"], [la(14950), 8, 3, 2, 1.2, "bloc"],
  // stânca neagră, udă, de lângă drum (15060–15070)
  [la(15066), 3.2, 17, 3.4, 3.8, "plan", 0.45], [la(15063), 6.5, 10, 3, 4.2, "strate", 0.3], [la(15097), 4.6, 7, 2.4, 2], [la(15172), 5, 9, 2.6, 2.2], [la(15178), 8, 9, 3, 2.4],
  // lespedea cenușie (15242–15252)
  [la(15248), 5.2, 24, 5, 6.5, "plan", 0.75], [la(15244), 3.6, 8, 1.8, 0.9, "strate", 0.35], [la(15306), 4, 9, 2.4, 1.8, "strate", 0.3], [la(15322), 8, 4, 2, 1], [la(15336), 6, 4, 1.8, 0.9],
  [la(15397), 5, 6, 2, 1.1], [la(15424), 5, 3, 1.8, 1.2, "bloc"], [la(15470), 4.4, 14, 3, 2.4, "strate", 0.2], [la(15548), 6, 6, 2.6, 2.2], [la(15560), 4.4, 9, 2.6, 2.2, "strate", 0.2], [la(15592), 4.6, 12, 2.6, 2.2, "strate", 0.35], [la(15596), 8, 10, 2.6, 2], [la(15622), 5, 6, 2, 1.2],
  [la(15638), 7, 2, 1.4, 1.2, "bloc"], [la(15652), 4.4, 13, 2.8, 2.4, "strate", 0.3], [la(15669), 5, 11, 2.4, 1.8, "strate", 0.3],
  // stânca în straturi de la cotul drumului (15690–15702)
  [la(15694), 3.4, 26, 4.4, 5, "plan", 0.75], [la(15699), 4.4, 12, 2.6, 2, "strate", 0.3], [la(15726), 4.4, 8, 2.2, 1.6, "strate", 0.3], [la(15742), 6, 7, 2, 1.4],
  // malul de stâncă de după grajd (15840–15868)
  [4122, 4.6, 12, 2.6, 2.6, "strate", 0.35], [4134, 4.6, 14, 2.8, 3.2, "strate", 0.35], [4147, 5, 12, 2.6, 2.6, "strate", 0.3], [4076, 5, 5, 2.4, 1.6],
  [4336, 5, 1.8, 1.3, 0.8, "bloc"], [4508, -9, 1.8, 1.2, 0.6, "bloc"], [4624, 6, 5, 2.4, 0.9],
] as Colt[]).map(([s, d, lung, lat, h, fel, cade]) => [s, pe(s, d), lung, lat, h, fel, cade]);

const STANCI: Reteta["stanci"] = camp([
  [0, 190, 2.2, 12, 90, 0.2, 0.7], [190, 420, 2.2, 9, 40, 0.2, 0.6], [0, 420, -2.2, -9, 40, 0.15, 0.5], [420, 580, 2.2, 8, 24, 0.2, 0.6], [588, 616, 2.4, 13, 60, 0.2, 0.9], [588, 616, -2, -8, 26, 0.2, 0.7], [640, 840, 2.4, 9, 30, 0.2, 0.7], [640, 840, -2, -8, 24, 0.2, 0.5],
  [846, 940, 2.2, 14, 170, 0.2, 0.9], [846, 930, -2.2, -11, 70, 0.2, 0.8], [1436, 1476, 2.6, 16, 130, 0.2, 0.8], [1430, 1476, -2.6, -16, 90, 0.15, 0.7], [1496, 1580, 2.4, 9, 40, 0.2, 0.8], [1580, 1700, -2, -5, 16, 0.2, 0.6], [la(15034), la(15056), 2.2, 7, 26, 0.2, 0.7],
  [la(15190), la(15300), -2, -9, 26, 0.2, 0.6], [la(15240), la(15256), 2.2, 6, 26, 0.2, 0.7], [la(15345), la(15500), 2.4, 9, 30, 0.2, 0.7], [la(15540), la(15760), 2.2, 9, 60, 0.2, 0.7], [la(15560), la(15760), -2.2, -9, 26, 0.2, 0.6], [4022, 4050, 3, 7, 30, 0.3, 1], [4118, 4160, 2.4, 7, 34, 0.2, 0.7], [4682, 4692, -9, 9, 60, 0.12, 0.5], [4744, 4760, -2, -7, 18, 0.25, 0.7], [4744, 4760, 2, 7, 14, 0.25, 0.7],
]);

/** zid strâmb, rupt: din 1,5 în 1,5 m altă înălțime; „curmezis” merge de la o laterală la alta, cu fronton dacă `varf` > 0 */
type Zid = NonNullable<Reteta["imprejmuiri"]>[number];
const surpat = (a: number, b: number, d: number, h: number, rupt: number): Zid[] => Array.from({ length: Math.round((b - a) / 1.5) }, (_, i): Zid => { const s = a + i * 1.5; return [s, s + 1.5, pe(s, d), +(h * (1 - rupt * sort())).toFixed(2), "zid"]; });
const curmezis = (s: number, d0: number, d1: number, h: number, rupt: number, varf = 0, fel: Zid[4] = "zid"): Zid[] => { const n = Math.round(Math.abs(d1 - d0) / 0.42); return Array.from({ length: n + 1 }, (_, i): Zid => [s, s + 0.55, pe(s, d0 + ((d1 - d0) * i) / n), +(h * (1 - rupt * sort()) + varf * (1 - Math.abs((2 * i) / n - 1))).toFixed(2), fel]); };
const IMPREJMUIRI: Reteta["imprejmuiri"] = [
  // zidurile de sprijin din stânga drumului: [secunda de la, până la, înălțimea]
  ...([[14686, 14699, 1.1], [14734, 14741, 1.1], [14766, 14780, 1], [14866, 14929, 1.3], [14939, 14952, 1], [15151, 15163, 1.7], [15331, 15341, 0.8], [15346, 15388, 1.5], [15436, 15461, 1.4], [15633, 15641, 1.3], [15750, 15763, 1.1]] as const).flatMap(([a, b, h]) => surpat(la(a), la(b), 2.3, h * 0.75, 0.18)),
  // marginea de lespezi din dreapta drumului (14786–14790)
  ...surpat(la(14784), la(14792), -2.4, 0.5, 0.5),
  // zidul de după grajd și jgheaburile de adăpat
  ...surpat(4014, 4046, 5.2, 1.3, 0.25), [4028, 4036, pe(4030, 3.6), 0.5, "beton"],
  // ruina de lângă drum
  ...surpat(4162, 4200, -4.4, 1, 0.35), ...surpat(4174, 4198, -12, 3.2, 0.3), ...curmezis(4174, -6, -12, 2.6, 0.5), ...curmezis(4184, -6, -12, 3, 0.2, 2), ...curmezis(4197, -5, -12, 2.8, 0.12, 1.8),
  // malul zidit de la punte
  ...curmezis(4705, 2.2, 10, 0.9, 0, 0, "beton"), ...curmezis(4705, 10, 11.6, 1.8, 0, 0, "beton"),
  // Arpettes: ruinele dintre care iese poteca
  ...surpat(4745, 4756, 2.6, 2, 0.5), ...curmezis(4745, 2.6, 8.6, 1.9, 0.6), ...curmezis(4755.5, 2.6, 8.6, 2.2, 0.4, 0.8), ...surpat(4745, 4756, 8.6, 1.8, 0.6),
  ...surpat(4748, 4758, -2.8, 2.3, 0.2), ...curmezis(4748, -2.8, -8.4, 1.9, 0.5, 0.6), ...curmezis(4757.5, -2.8, -8.4, 2, 0.4),
];

/** tufișuri: [de la, până la, laterala de la, până la, câte, raza de la, până la, cât de înalte față de rază] */
const TUFE: Reteta["tufe"] = ([[la(14940), la(14949), 4, 7, 8, 0.8, 1.4, 1.2], [la(14756), la(14764), 5, 9, 6, 0.6, 1.1, 0.9], [la(14822), la(14836), 3, 7, 12, 0.5, 1, 0.7], [la(14958), la(14970), 3, 8, 14, 0.5, 1.1, 0.7], [la(15091), la(15100), 4, 7, 9, 1, 1.7, 1.3], [la(15152), la(15164), 4, 7, 12, 1, 1.6, 1.3], [la(15102), la(15116), -3, -6, 12, 0.5, 1, 0.7], [la(15420), la(15432), 3.4, 8, 16, 0.7, 1.2, 0.8], [la(15498), la(15504), 6, 8, 5, 1, 1.6, 1.1], [la(15502), la(15524), -3.5, -8, 18, 0.7, 1.4, 0.9], [la(15512), la(15518), 7, 9, 4, 0.7, 1.1, 1], [la(15556), la(15566), 5, 8, 10, 0.8, 1.4, 0.6], [la(15588), la(15680), 4, 12, 60, 0.6, 1.4, 0.45], [la(15676), la(15692), 4, 9, 22, 0.7, 1.4, 0.7], [la(15722), la(15746), 6, 10, 14, 0.7, 1.4, 0.7], [la(15720), la(15740), -5, -11, 10, 0.7, 1.4, 0.8], [4120, 4150, -4, -8, 9, 0.7, 1.4, 0.8], [4118, 4160, 5.5, 9, 14, 0.6, 1.2, 0.6], [4250, 4262, -6, -10, 6, 0.6, 1.1, 0.8], [4580, 4590, -4, -7, 7, 0.8, 1.5, 1.2]] as const)
  .flatMap(([a, b, d0, d1, n, r0, r1, h]) => Array.from({ length: n }, (): [number, number, number, number] => { const s = Math.round(intre(a, b)), r = intre(r0, r1); return [s, pe(s, intre(d0, d1)), +r.toFixed(2), +(r * h * intre(0.8, 1.2)).toFixed(2)]; }));

const FETE: Reteta["fete"] = ([
  [0, 190, 1.6, 7, "grohotis", 0.35], [la(14595), la(14601), 1.6, 6, "pamant", 0.8], [la(14614), la(14634), 1.6, 5, "pamant", 0.95], [590, 614, 1.4, 16, "grohotis", 0.55], [590, 614, -9, -1.4, "grohotis", 0.6],
  [848, 940, 1.4, 16, "grohotis", 0.75], [848, 930, -14, -1.4, "grohotis", 0.7], [1436, 1478, 1.6, 20, "grohotis", 0.95], [1428, 1478, -20, -1.6, "grohotis", 0.9], [1496, 1560, 1.6, 6, "grohotis", 0.35],
  [la(15032), la(15056), 1.4, 5, "pamant", 0.7], [la(15078), la(15086), -1, 3, "pamant", 0.6], [la(15240), la(15256), 1.6, 5, "grohotis", 0.4], [la(15554), la(15566), 1.6, 5, "pamant", 0.9], [la(15676), la(15690), 1.6, 6, "pamant", 0.35], [la(15716), la(15748), 1.6, 8, "pamant", 0.35],
  [4024, 4074, 1.6, 8, "pamant", 0.4], [4070, 4100, 1.6, 7, "pamant", 0.5], [4156, 4170, 3, 8, "pamant", 0.5], [4262, 4300, -5, -1, "pamant", 0.2], [4682, 4693, -14, 12, "grohotis", 0.6], [4744, 4760, -7, 7, "pamant", 0.3],
] as const).map(([a, b, d0, d1, fel, tare]) => { const m = (a + b) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [a, b, Math.min(u, v), Math.max(u, v), fel, tare]; });

/** laricii și molizii: cei răzleți de pe marginea drumului, pâlcul de la a doua cotitură, cel mare de la punte și cei dintre ruine: [metrul, la stânga (+) sau la dreapta (−), înălțimea] */
const LARICI = Array.from({ length: 34 }, (_, i): [number, number, number] => { const s = Math.round(4346 + i * 2.2), d = (i % 2 ? 1 : -1) * intre(2.6, 13); return [s, +d.toFixed(1), Math.round(intre(12, 18))]; });
const ARBORI: Reteta["arbori"] = ([...LARICI, [la(15381), 10, 4], [la(15502), -9, 7], [la(15552), -14, 8], [la(15577), -7, 11], [la(15583), -13, 12], [la(15637), 13, 9], [la(15697), 15, 8], [4108, 8, 8], [4275, 13, 5], [4326, -12, 9], [4334, -17, 12], [4340, -15, 13],
  [4711, -9, 15], [4714, -13, 12], [4722, -17, 9], [4752, 11, 14], [4757, 10, 12], [4742, 14, 13], [4760, -11, 9], [4748, 13, 16]] as [number, number, number][]).map(([s, d, h]) => [s, pe(s, d), h]);

const sectiunea: Reteta = {
  id: "tds-03", nume: "TDS 3: Alpe Berrio Blanc – Arpettes", descriere: "Traseul cursei TDS, secțiunea 3",
  sensuri: [
    { nume: "Spre Arpettes", verb: "Spre Arpettes", bucata: "De la Alpe Berrio Blanc la Arpettes", capat: "Ai ajuns la Arpettes", rest: "Aici se termină secțiunea 3." },
    { nume: "Spre Alpe Berrio Blanc", verb: "Spre Alpe Berrio Blanc", bucata: "De la Arpettes la Alpe Berrio Blanc", capat: "Ai ajuns la Alpe Berrio Blanc", rest: "Aici începe secțiunea 3." },
  ],
  video: "https://youtu.be/hI3OUj9dBrE", autor: "Trail With Ben", lungime: 4760, privire: [0, 0, 0], motor: 3, semn: { forma: "banda", culoare: "#c8202a" }, gheata: 700, zareDinPoza: 0.9, jnepeni: 130, larice: 0.85, inierbat: 0.4, brauriZare: true, sist: true, lespezi: 0.3, pamantTon: [0.86, 0.87, 0.87], pamantGalben: [[188, 168], [-10, -122]], galbenTon: [0.8, 0.9, 1.12], tufeVerzi: true, ziduriInLung: true,
  rauRupt: [4.6, 3.2, 1.1], prundis: 130, vreme: { toamna: 0, nori: 0, senin: 1 },
  lumina: { piatra: 0.95, straturi: 0.6, pietris: 0.85, privireHau: 0.6, ceata: 0.00005, deJos: 0x74804e },
  ancore: ANCORE, bucati: BUCATI, drumuri: [], locuri: LOCURI, sus: SUS,
  // puntea de scânduri, fără balustradă, și podul de lemn de peste torentul de la Arpettes
  // conul de zăpadă de la poalele peretelui de peste râu și petele de pe jgheaburi
  peticeZapada: [[-1105, -1115, 34, 20, 80], [-1240, -1060, 16, 5, 70], [-560, -640, 16, 6, 60]], zapadaCurata: true,
  punti: [[4692, 4706, 1.3, 0, "scandura"], [4762, 4775, 1.3, 0, "lemn"]],
  curti: [[3972, 4024, pe(4000, -9), pe(4000, 3), "pietris"]],
  imprejmuiri: IMPREJMUIRI,
  // grajdul lung, cu locuința la capăt; casele de sub drum; 2 și 4 sunt ruine, făcute din ziduri; 3 și 18 nu se văd în film
  caseAltfel: [[0, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [1, { etaje: 1, pereti: "piatra", acoperis: "ardezie", fel: 0 }], [2, { fel: -1 }], [3, { fel: -1 }], [4, { fel: -1 }], [5, { etaje: 1, pereti: "piatra", acoperis: "ardezie", fel: 0 }], [6, { etaje: 1, pereti: "piatra", acoperis: "maro" }], ...[7, 8, 9, 10, 11, 12, 13, 14, 16, 17].map((n): [number, { etaje: number; pereti: "piatra"; acoperis: "ardezie" }] => [n, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }]), [15, { etaje: 1, pereti: "piatra", acoperis: "ardezie" }], [18, { fel: -1 }]],
  casePuse: [[3976, pe(3976, 8.6), 8, 8, 2, "piatra", 90]],
  lanturi: [], periculoase: [], hauri: [], stanci: STANCI, aflorimente: AFLORIMENTE, tufe: TUFE, marcaje: [], stalpi: [], pereti: [], arbori: ARBORI, codru: [], fiare: [], scari: [], cioturi: [], radacini: [],
  plante: ([[la(14676), 830, "brusture", 0.25, 2.4, 9], [la(14774), la(14800), "brusture", 1, 2, 9], [la(14952), la(14990), "brusture", 0.8, 2, 7], [la(15000), la(15180), "brusture", 0.25, 2, 8], [la(15205), la(15340), "brusture", 0.3, 2, 9], [4212, 4300, "brusture", 0.3, -7, 7], [4470, 4500, "brusture", 1.2, -5, 5], [4560, 4662, "brusture", 0.4, -7, 7], [4706, 4746, "stevie", 6, -14, 14], [4706, 4746, "brusture", 13, -13, 13], [4746, 4762, "stevie", 2.4, -4, 4]] as const).map(([a, b, fel, n, d0, d1]) => { const m = (a + b) / 2, [u, v] = [pe(m, d0), pe(m, d1)]; return [a, b, fel, n, Math.min(u, v), Math.max(u, v)]; }),
  busteni: [[4707.5, pe(4707, -3.4), 60, 3, 0.09], [4708, pe(4707, -3.8), 95, 3.4, 0.11], [4708.6, pe(4707, -4), 30, 2.6, 0.08], [4709, pe(4707, -3.2), 120, 2.4, 0.07], [4708.2, pe(4707, -4.6), 80, 3, 0.1], [4743, pe(4743, -7), 40, 4, 0.13], [4746, pe(4746, -6), 110, 4.4, 0.14], [4744, pe(4744, 5), 70, 4, 0.13], [la(15757), 4.6, 30, 2.6, 0.1]],
  fete: FETE,
  iarba: [[-40, 420, 0.35, 0.3, 0.05], [420, 840, 0.55, 0.5, 0.2], [840, 940, 0.35, 0.3, 0.3], [940, 1430, 0.55, 0.5, 0.15], [1430, 1500, 0.3, 0.2, 0.1], [1500, 2250, 0.7, 0.5, 0.25], [2250, 2700, 0.85, 0.5, 0.7], [2700, 3300, 0.7, 0.5, 0.2], [3300, 3960, 0.4, 0.4, 0], [3960, 4210, 0.25, 0.2, 0], [4210, 4300, 0.45, 0.5, 0], [4300, 4590, 0.8, 0.8, 0.1], [4590, 4706, 0.9, 0.5, 0.05], [4706, 4746, 0.7, 0.2, 0.4], [4746, 4804, 0.9, 0.4, 0.4]],
};
export default sectiunea;
