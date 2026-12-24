import { metri, trecePe, type Punct } from "./geo";
import { simplu } from "./marcate";

/** `raza`: cât de departe de traseu mai merită spus că e pe drum, în metri. `cauta`: sub ce cuvinte se mai găsește. */
export const FELURI = {
  cabana: { nume: "Cabană", culoare: "#a8431f", raza: 250, cauta: "cabana cabane", icon: "M4 11l8-7 8 7M6 10v10h12V10M10 20v-5h4v5" },
  refugiu: { nume: "Refugiu", culoare: "#2f6b3a", raza: 250, cauta: "refugiu refugii", icon: "M3 20L12 5l9 15M9 20l3-6 3 6M2 20h20" },
  salvamont: { nume: "Salvamont", culoare: "#c0212e", raza: 250, cauta: "salvamont", icon: "M12 5v14M5 12h14" },
  adapost: { nume: "Adăpost", culoare: "#6b6350", raza: 150, cauta: "adapost adaposturi", icon: "M3 10l9-5 9 5M6 9v11M18 9v11" },
  stana: { nume: "Stână", culoare: "#7a5a30", raza: 250, cauta: "stana stane", icon: "M5 20V8l2-2 2 2v12M15 20V8l2-2 2 2v12M3 12h18M3 16h18" },
  izvor: { nume: "Izvor", culoare: "#1f6fae", raza: 100, cauta: "izvor izvoare apa", icon: "M12 4c3.500 4.500 5.500 7 5.500 10a5.500 5.500 0 0 1-11 0c0-3 2-5.500 5.500-10z" },
} as const;
export type Fel = keyof typeof FELURI;

/** Un rând din <masiv>-puncte.json, făcut de date/puncte.py. */
export interface PunctBrut {
  t: Fel; c: [lon: number, lat: number]; e: number;
  /** Lipsește când în OpenStreetMap nu are nume. */
  n?: string;
  /** Potabil, după OpenStreetMap. Lipsește când nu știe nimeni. */
  p?: 0 | 1;
  /** Seacă în unele perioade. */
  s?: 1;
  /** Dezafectat sau ruină. */
  x?: 1;
}
export interface PunctMunte { id: number; fel: Fel; nume: string; lon: number; lat: number; alt: number; potabil: boolean | null; seaca: boolean; stricat: boolean; masivId: string; text: string; masiv: string }

export function puncte(pachete: readonly { id: string; nume: string; l: readonly PunctBrut[] }[]): PunctMunte[] {
  const o = new Map<string, PunctMunte>();
  for (const { id: masivId, nume: masiv, l } of pachete) for (const { t, c, e, n, p, s, x } of l) {
    // Un fel adăugat de hărți mai noi decât aplicația se sare. Un punct de la marginea a două masive e în amândouă.
    const k = c.join();
    if (!Object.hasOwn(FELURI, t) || o.has(k)) continue;
    const f = FELURI[t];
    o.set(k, { id: o.size, fel: t, nume: n ?? f.nume, lon: c[0], lat: c[1], alt: e, potabil: p === undefined ? null : p === 1, seaca: !!s, stricat: !!x, masivId, masiv: simplu(masiv), text: simplu(`${n ?? ""} ${f.cauta}`) });
  }
  return [...o.values()];
}

/** Cele mai apropiate întâi. Toate cuvintele trebuie să se potrivească; numele masivului ajută, dar nu ajunge singur. */
export function cautaPuncte(l: readonly PunctMunte[], text: string, masiv: string, aici: { lon: number; lat: number }): PunctMunte[] {
  const cuvinte = simplu(text).split(/[^a-z0-9]+/).filter(Boolean);
  return l.filter((p) => (!masiv || p.masivId === masiv) && cuvinte.some((c) => p.text.includes(c)) && cuvinte.every((c) => p.text.includes(c) || p.masiv.includes(c)))
    .map((p) => ({ p, d: metri(p.lon, p.lat, aici.lon, aici.lat) })).sort((a, b) => a.d - b.d).map((x) => x.p);
}

/** Un punct de lângă traseu: la ce distanțe de start trece pe lângă el și cât de aproape. */
export interface PeDrum { p: PunctMunte; la: number[]; d: number }
export function peDrum(traseu: readonly Punct[], dist: readonly number[], l: readonly PunctMunte[]): PeDrum[] {
  return l.flatMap((p) => {
    const t = trecePe(traseu, dist, p.lon, p.lat, FELURI[p.fel].raza);
    return t.length ? [{ p, la: t.map((x) => x.la), d: Math.min(...t.map((x) => x.d)) }] : [];
  }).sort((a, b) => a.la[0]! - b.la[0]!);
}

/** Semnul de pe hartă, la rezoluție dublă. */
export function imaginePunct(fel: Fel, stricat: boolean): ImageData {
  const L = 44, c = document.createElement("canvas");
  c.width = c.height = L;
  const g = c.getContext("2d")!;
  g.beginPath(); g.roundRect(2, 2, L - 4, L - 4, fel === "izvor" ? 20 : 11);
  g.fillStyle = stricat ? "#8a8577" : FELURI[fel].culoare; g.fill(); g.strokeStyle = "#fffdf5"; g.lineWidth = 3; g.stroke();
  g.translate(8, 8); g.scale(28 / 24, 28 / 24);
  g.lineWidth = 2.2; g.lineCap = g.lineJoin = "round"; g.stroke(new Path2D(FELURI[fel].icon));
  return g.getImageData(0, 0, L, L);
}
export const desenPuncte = (l: readonly PunctMunte[]): GeoJSON.FeatureCollection => ({
  type: "FeatureCollection",
  features: l.map((p) => ({
    type: "Feature", geometry: { type: "Point", coordinates: [p.lon, p.lat] },
    // Izvoarele fără nume nu primesc scris: sunt multe și semnul ajunge.
    properties: { id: p.id, fel: p.fel, semn: `${p.fel}${p.stricat ? "-stricat" : ""}`, scris: p.fel === "izvor" ? (p.nume === FELURI.izvor.nume ? "" : p.nume) : `${p.nume}\n${p.alt} m`, rang: Object.keys(FELURI).indexOf(p.fel) + (p.stricat ? 10 : 0) },
  })),
});
