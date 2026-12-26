import { metri, type Punct } from "./geo";
import { LIBER } from "./graf";
import { cheia, numeSemn, type PachetMarcaje } from "./marcaje";
import { raport } from "./raport";

/** O linie din <masiv>-trasee.json: diferențe între puncte, (1e-5 grade, 1e-5 grade, decimetri). */
export interface LinieMarcata { id: number; intreg: boolean; q: number[] }
export interface Marcat {
  id: number; nume: string; semn: string; masiv: string; masivId: string; intreg: boolean; puncte: Punct[];
  lungime: number; urcare: number; coborare: number; minute: number; text: string;
}

export function desfa(q: readonly number[]): Punct[] {
  const o: Punct[] = [];
  let x = 0, y = 0, z = 0;
  for (let i = 0; i + 2 < q.length; i += 3) { x += q[i]!; y += q[i + 1]!; z += q[i + 2]!; o.push({ lon: x / 1e5, lat: y / 1e5, ele: z / 10 }); }
  return o;
}

export const simplu = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[łøđæœßı]/g, (c) => ({ ł: "l", ø: "o", đ: "d", æ: "ae", œ: "oe", ß: "ss", ı: "i" })[c]!);

export function marcate(pachete: { id: string; nume: string; semne: PachetMarcaje; linii: LinieMarcata[] }[], ritm: number): Marcat[] {
  const o = new Map<number, Marcat>();
  for (const m of pachete) {
    const dupaId = new Map(m.semne.trasee.map((t) => [t.id, t]));
    for (const l of m.linii) {
      const t = dupaId.get(l.id);
      if (!t) continue;
      const puncte = desfa(l.q), r = raport({ puncte, fel: puncte.slice(1).map(() => LIBER) }, ritm), semn = cheia(t);
      // Un traseu de la marginea a două masive e în amândouă: păstrăm partea mai lungă.
      if ((o.get(l.id)?.lungime ?? 0) >= r.lungime) continue;
      const nume = t.nume || `${numeSemn(semn)}, fără nume`;
      o.set(l.id, { id: l.id, nume, semn, masiv: m.nume, masivId: m.id, intreg: l.intreg, puncte, lungime: r.lungime, urcare: r.urcare, coborare: r.coborare, minute: r.minute, text: simplu(`${nume} ${numeSemn(semn)} ${m.nume}`) });
    }
  }
  return [...o.values()];
}
/** Listele mai multor masive, cu aceeași regulă: din traseul care e în două rămâne partea mai lungă. */
export function uneste(l: readonly (readonly Marcat[])[]): Marcat[] {
  const o = new Map<number, Marcat>();
  for (const t of l.flat()) if ((o.get(t.id)?.lungime ?? 0) < t.lungime) o.set(t.id, t);
  return [...o.values()];
}

export type Ordine = "aproape" | "scurte" | "lungi";
/** Toate cuvintele trebuie să se potrivească, în orice ordine și fără diacritice. */
export function cauta(l: readonly Marcat[], text: string, masiv: string, ordine: Ordine, aici: { lon: number; lat: number }): Marcat[] {
  const cuvinte = simplu(text).split(/[^a-z0-9]+/).filter(Boolean);
  const departe = (t: Marcat) => { let d = Infinity; for (let i = 0; i < t.puncte.length; i += 8) d = Math.min(d, metri(t.puncte[i]!.lon, t.puncte[i]!.lat, aici.lon, aici.lat)); return d; };
  const cheieOrdine = (t: Marcat) => (ordine === "scurte" ? t.lungime : ordine === "lungi" ? -t.lungime : departe(t));
  return l.filter((t) => (!masiv || t.masivId === masiv) && cuvinte.every((c) => t.text.includes(c)))
    .map((t) => ({ t, k: cheieOrdine(t) })).sort((a, b) => a.k - b.k).map((x) => x.t);
}
