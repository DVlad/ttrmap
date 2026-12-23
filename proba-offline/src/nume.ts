import { metri } from "./geo";
import { simplu } from "./marcate";

/** Ce se poate căuta în toată țara, fără nicio hartă descărcată. `greu`: cât coboară în listă față de un vârf la aceeași distanță, în km. */
export const NUME = {
  varf: { nume: "Vârf", cauta: "varf varful", greu: 0, icon: "M2 20L9 7l4 7 2-3 7 9z" },
  sa: { nume: "Șa", cauta: "sa saua", greu: 5, icon: "M2 8c4 0 5 9 10 9S18 8 22 8" },
  lac: { nume: "Lac", cauta: "lac lacul tau", greu: 5, icon: "M2 9c3-3 5 3 8 0s5 3 8 0 3 0 4 0M2 15c3-3 5 3 8 0s5 3 8 0 3 0 4 0" },
  pestera: { nume: "Peșteră", cauta: "pestera", greu: 10, icon: "M3 20V13a9 9 0 0 1 18 0v7M9 20v-5a3 3 0 0 1 6 0v5" },
  cascada: { nume: "Cascadă", cauta: "cascada", greu: 5, icon: "M7 3v17M12 3v17M17 3v17" },
  oras: { nume: "Oraș", cauta: "oras", greu: 0, icon: "M3 20V9h6v11M9 20V4h7v16M16 20v-8h5v8" },
  sat: { nume: "Sat", cauta: "sat", greu: 15, icon: "M4 12l8-7 8 7M6 11v9h12v-9" },
  loc: { nume: "Loc", cauta: "", greu: 20, icon: "M12 21c5-6 7-8 7-12a7 7 0 0 0-14 0c0 4 2 6 7 12z" },
  gara: { nume: "Gară", cauta: "gara halta tren", greu: 10, icon: "M7 4h10v12H7zM7 11h10M8 20l2-4M16 20l-2-4" },
  camping: { nume: "Camping", cauta: "camping", greu: 20, icon: "M3 20L12 5l9 15zM12 13l-3 7M12 13l3 7" },
  obiectiv: { nume: "Obiectiv", cauta: "", greu: 20, icon: "M12 4l2.500 5.500 6 .500-4.500 4 1.500 6-5.500-3-5.500 3 1.500-6-4.500-4 6-.500z" },
  belvedere: { nume: "Belvedere", cauta: "belvedere", greu: 20, icon: "M2 12c5-8 15-8 20 0-5 8-15 8-20 0zM12 9v6M9 12h6" },
} as const;
export type FelNume = keyof typeof NUME;
/** public/nume.json, făcut de date/nume.py: pentru fiecare fel, [nume, lon și lat în 1e-5 grade, altitudinea dacă se știe]. */
export type NumeBrute = Partial<Record<string, [string, number, number, number?][]>>;

/** Un rezultat posibil. `id`: locul din hartă (cabană, refugiu, izvor), când e unul. */
export interface Loc { nume: string; fel: FelNume | null; lon: number; lat: number; alt: number; id?: number; cheie: string; felText: string; greu: number }
export const cheiaLocului = (nume: string) => simplu(nume).replace(/[^a-z0-9]+/g, " ").trim();

export function locuriDin(brut: NumeBrute): Loc[] {
  return Object.entries(brut).flatMap(([fel, l]) => {
    if (!Object.hasOwn(NUME, fel)) return [];
    const f = NUME[fel as FelNume];
    return l!.map(([nume, x, y, alt]): Loc => ({ nume, fel: fel as FelNume, lon: x / 1e5, lat: y / 1e5, alt: alt ?? 0, cheie: cheiaLocului(nume), felText: f.cauta, greu: f.greu }));
  });
}

const FARA_FEL = /^(varful|varf|cabana|refugiul|refugiu|lacul|lac|saua|pestera|cascada|muntele|gara|halta) /;
/** Cât de bine se potrivește: 0 e chiar numele căutat, null e deloc. */
function potrivire(l: Loc, q: string, cuvinte: readonly string[]): number | null {
  if (l.cheie === q || l.cheie.replace(FARA_FEL, "") === q.replace(FARA_FEL, "")) return 0;
  if (l.cheie.startsWith(q)) return 1;
  const ale = l.cheie.split(" "), fel = l.felText.split(" ");
  let p = 2;
  for (const c of cuvinte) {
    if (ale.some((a) => a.startsWith(c)) || (c.length > 2 && fel.some((a) => a.startsWith(c)))) continue;
    // Din mijlocul unui cuvânt doar de la trei litere: altfel „om” ar găsi jumătate de țară.
    if (c.length > 2 && l.cheie.includes(c)) p = 3; else return null;
  }
  return p;
}
/** Numele cel mai potrivit întâi, apoi cel mai apropiat. Fără diacritice și în orice ordine a cuvintelor. */
export function cautaLocuri(l: readonly Loc[], text: string, aici: { lon: number; lat: number }, cate: number): Loc[] {
  const q = cheiaLocului(text), cuvinte = q.split(" ").filter(Boolean);
  if (q.length < 2) return [];
  // „refugiu” sau „lac” cere locurile de felul ăsta de aproape, nu pe cele care se numesc doar așa.
  const doarFel = l.some((x) => x.felText.split(" ").includes(q));
  const g = l.flatMap((x) => {
    const p = doarFel && x.felText.split(" ").includes(q) ? 1 : potrivire(x, q, cuvinte);
    return p === null ? [] : [{ x, p, k: p * 1000 + Math.min(700, metri(x.lon, x.lat, aici.lon, aici.lat) / 1000) + x.greu }];
  });
  // „omu” din „Tomuțești” contează doar când nu e nimic mai bun.
  const bune = g.filter((r) => r.p < 3);
  return (bune.length ? bune : g).sort((a, b) => a.k - b.k).slice(0, cate).map((r) => r.x);
}

/** „45.6031, 24.6170”, cum se copiază din alte hărți: întâi latitudinea. Doar pentru România și împrejurimi. */
export function coordonate(text: string): { lon: number; lat: number } | null {
  const g = /^\s*(\d{2}[.,]\d+)\s*°?\s*N?\s*[,; ]\s*(\d{2}[.,]\d+)\s*°?\s*E?\s*$/i.exec(text);
  if (!g) return null;
  const lat = Number(g[1]!.replace(",", ".")), lon = Number(g[2]!.replace(",", "."));
  return lat >= 43 && lat <= 49 && lon >= 20 && lon <= 30 ? { lon, lat } : null;
}
