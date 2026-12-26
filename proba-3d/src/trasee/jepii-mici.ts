// Ce s-a văzut în video, pe metri de la Cabana Caraiman (s = 0) în jos. Secunda din video ↔ metrul din potecă e aliniată pe
// repere care se văd și pe hartă: cabana, capătul serpentinei (s ≈ 262) și întoarcerea din ea (s ≈ 345).
// `sus`: latura dinspre munte; `jos`: latura dinspre vale. Lateralul e în metri de la mijlocul potecii.
import type { Reteta } from "../reteta";

/** [secunda din video, metrul din potecă] */
const ANCORE: Reteta["ancore"] = [[18, 0], [215, 262], [270, 345], [400, 500]];
/** felul potecii pe bucăți */
const BUCATI: Reteta["bucati"] = [
  { de: -60, lat: 2.6, pietris: 0.7, bolovani: 0.15, stanca: 0, mal: 0 },
  { de: 4, lat: 1.5, pietris: 0.35, bolovani: 0.2, stanca: 0.15, mal: 0.3 },
  { de: 22, lat: 1.3, pietris: 0.5, bolovani: 0.8, stanca: 0.5, mal: 0.3 },
  { de: 45, lat: 1.7, pietris: 0.6, bolovani: 0.6, stanca: 0.35, mal: 0.8 },
  { de: 70, lat: 2.0, pietris: 0.8, bolovani: 0.9, stanca: 0.6, mal: 0.5 },
  { de: 92, lat: 1.8, pietris: 1, bolovani: 1, stanca: 0.2, mal: 0.5 },
  { de: 116, lat: 0.8, pietris: 0.8, bolovani: 0.1, stanca: 0, mal: 0.15 },
  { de: 140, lat: 1.2, pietris: 0.4, bolovani: 0.6, stanca: 0.7, mal: 0.4 },
  { de: 154, lat: 0.9, pietris: 0.25, bolovani: 0.15, stanca: 0, mal: 1 },
  { de: 166, lat: 1.15, pietris: 0.5, bolovani: 0.8, stanca: 1, mal: 0.6 },
  { de: 214, lat: 1.0, pietris: 0.2, bolovani: 0.3, stanca: 0.15, mal: 1 },
  { de: 254, lat: 2.4, pietris: 0.2, bolovani: 0.2, stanca: 0.1, mal: 1 },
  { de: 272, lat: 0.8, pietris: 0.5, bolovani: 0.3, stanca: 0.1, mal: 0.2 },
  { de: 298, lat: 1.15, pietris: 0.4, bolovani: 0.6, stanca: 1, mal: 0.4 },
  { de: 346, lat: 1.6, pietris: 0.6, bolovani: 0.7, stanca: 0.4, mal: 0.6 },
  { de: 372, lat: 1.7, pietris: 0.9, bolovani: 1, stanca: 0.1, mal: 0.3 },
  { de: 402, lat: 1.8, pietris: 0.4, bolovani: 0.5, stanca: 0.1, mal: 0.8 },
  { de: 436, lat: 1.4, pietris: 0.7, bolovani: 0.7, stanca: 0.8, mal: 0.4 },
  { de: 470, lat: 1.1, pietris: 0.5, bolovani: 0.5, stanca: 0.7, mal: 0.3 },
  { de: 510, lat: 1.2, pietris: 0.5, bolovani: 0.4, stanca: 0.4, mal: 0.3 },
];
/** lanțurile, mereu pe latura dinspre munte: [de la, până la] */
const LANTURI: Reteta["lanturi"] = [[164, 212], [299, 344], [441, 458], [488, 499]];

/** ce se marchează ca periculos pe profil: lanț sau hău lângă potecă, după video, nu o clasificare oficială. [de la, până la] */
const PERICULOASE: Reteta["periculoase"] = [[146, 230], [286, 346], [441, 500]];

/**
 * zonele expuse, unde sub potecă e hău: relieful de 30 m le netezește la vreo 33°, în video cad mult mai abrupt.
 * [de la, până la, buza de la marginea potecii (m), cât cade (m), panta la început (m pe m), câtă stâncă la zi,
 * dacă dedesubt e o râpă (poteca o ocolește pe la capăt) sau poteca de mai jos]
 */
const HAURI: Reteta["hauri"] = [[143, 254, 0.3, 36, 2.3, 0.45, false], [284, 348, 0.3, 32, 2.6, 0.62, true], [456, 500, 0.35, 30, 2.2, 0.6, false]];

/** blocurile și pereții de stâncă: [s, lateral (+ sus, − jos), lat, înalt, lung, cât intră în pământ] */
const STANCI: Reteta["stanci"] = [
  // peretele de sub care trece poteca (secundele 48–140)
  [112, 25, 5, 6, 7, 0.45], [128, 26, 4, 5, 6, 0.45], [150, 25, 5, 7, 8, 0.45], [171, 24, 3, 3.5, 4, 0.4], [188, 26, 5, 6, 8, 0.45], [208, 25, 4, 5, 6, 0.45],
  // stânca de peste vale, aproape de potecă (72–80)
  [58, -24, 8, 9, 10, 0.45], [74, -27, 9, 10, 10, 0.45],
  // lespezile cu lanț
  [170, 2.6, 1.9, 1.7, 3.2, 0.4], [178, 3.0, 2.2, 2.3, 3.4, 0.4], [187, 2.7, 1.8, 1.8, 3.4, 0.4], [197, 3.0, 2.1, 2.1, 3.6, 0.4], [207, 2.6, 1.7, 1.5, 3.0, 0.4],
  [303, 2.8, 2.1, 2.2, 3.8, 0.4], [312, 3.2, 2.6, 3.0, 4.0, 0.4], [322, 2.9, 2.2, 2.5, 3.6, 0.4], [333, 2.9, 2.2, 2.3, 3.4, 0.4], [341, 3.3, 2.0, 2.4, 3.0, 0.4],
  // peretele de deasupra larițelor (344–410)
  [428, 14, 4, 5, 6, 0.45], [448, 13, 4, 5, 6, 0.45], [468, 12, 4, 6, 7, 0.45], [488, 11, 3.5, 5, 6, 0.45],
  [446, 2.7, 1.8, 2.2, 3.0, 0.4], [454, 2.9, 1.9, 2.5, 3.2, 0.4], [493, 2.7, 1.7, 2.1, 3.0, 0.4],
  // bolovanii de la cabană
  [-22, 7, 1.5, 1.3, 1.8, 0.35], [-9, 6, 1.1, 0.9, 1.3, 0.35], [246, -2.1, 0.8, 0.6, 1.0, 0.3], [296, -1.6, 0.6, 0.5, 0.7, 0.3],
];

/** marcajele pictate pe piatră (cruce albastră): [s, lateral] */
const MARCAJE: Reteta["marcaje"] = [[13, 1.5], [150, 1.5], [246, 1.6], [362, 1.7], [470, 1.6]];
/** stâlpii cu săgeți de la cabană */
const STALPI: Reteta["stalpi"] = [[-14, 4.2], [-1, -3.4]];

const LOCURI: Reteta["locuri"] = [
  { s: 0, nume: "Cabana Caraiman" }, { s: 100, nume: "Sub perete" }, { s: 166, nume: "Primul lanț" },
  { s: 256, nume: "Serpentina" }, { s: 299, nume: "Lespedea cu lanț" }, { s: 440, nume: "La larițe" },
];

/** pereții pe care relieful de 30 m îi netezește: [s de la, până la, laterala piciorului, cât de înalt] */
const PERETI: Reteta["pereti"] = [[98, 226, 27, 24], [454, 498, 13, 15]];
/** arborii de lângă potecă pe care harta coroanelor nu îi prinde: [s, lateral, înălțime] */
const ARBORI: Reteta["arbori"] = [[100, -9, 6], [112, -8, 5], [119, -7, 8], [123, -9, 9], [121, 12, 9], [128, 16, 7], [140, 15, 6], [416, -8, 9], [432, -7, 11], [441, -9, 13], [452, -6, 9], [462, -5, 14], [470, -6, 12], [479, -7, 13], [486, -5, 10], [497, -8, 12], [505, -6, 9], [476, 7, 8], [462, 8, 7]];

const jepiiMici: Reteta = {
  id: "jepii-mici", nume: "Jepii Mici", bucata: "De la Cabana Caraiman spre Bușteni", descriere: "Primii 500 m sub Cabana Caraiman", capat: "Ai coborât 500 m", rest: "Aici se oprește proba. Restul traseului până în Bușteni nu e făcut încă.",
  video: "https://youtu.be/TWVETXPuM9A", autor: "magia muntelui", lungime: 500, cabana: true,
  ancore: ANCORE, bucati: BUCATI, lanturi: LANTURI, periculoase: PERICULOASE, hauri: HAURI, stanci: STANCI, marcaje: MARCAJE, stalpi: STALPI, locuri: LOCURI, pereti: PERETI, arbori: ARBORI,
};
export default jepiiMici;
