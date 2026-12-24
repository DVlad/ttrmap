import { cumulat, type Punct } from "./geo";
import type { Segment } from "./graf";

/** Culorile vin din stil.css, ca să se schimbe cu tema. */
export const PANTE = [
  { nume: "Domol", sub: 10, culoare: "var(--e1)" }, { nume: "Mediu", sub: 20, culoare: "var(--e2)" },
  { nume: "Abrupt", sub: 35, culoare: "var(--e3)" }, { nume: "Foarte abrupt", sub: Infinity, culoare: "var(--e4)" },
] as const;
export const treapta = (p: number) => PANTE.findIndex((t) => Math.abs(p) < t.sub);

export interface Raport {
  puncte: Punct[]; dist: number[];
  /** Altitudinea netezită, urcarea și timpul strânse până la fiecare punct. */
  alt: number[]; urcat: number[]; timp: number[];
  /** Panta în procente, pe bucata care începe la fiecare punct. */
  panta: number[];
  lungime: number; urcare: number; coborare: number; minim: number; maxim: number; minute: number;
  peFel: number[]; pePanta: number[];
  celMaiAbrupt: { de: number; panta: number } | null;
}

/** Media altitudinii pe ±`raza` metri. Relieful are ochiuri de 30 m, deci treptele mici sunt zgomot, nu urcare. */
function neteda(p: readonly Punct[], d: readonly number[], raza: number): number[] {
  let de = 0, pana = 0, suma = 0;
  return p.map((_, i) => {
    while (pana < p.length && d[pana]! <= d[i]! + raza) suma += p[pana++]!.ele;
    while (d[de]! < d[i]! - raza) suma -= p[de++]!.ele;
    return suma / (pana - de);
  });
}

/** Timpul de mers după regula DIN 33466: partea lungă întreagă, partea scurtă pe jumătate. `ritm` 1 = om obișnuit. */
export function secunde(lung: number, sus: number, jos: number, ritm: number): number {
  const plat = lung / 4200, vertical = sus / 350 + jos / 600;
  return ((Math.max(plat, vertical) + Math.min(plat, vertical) / 2) * 3600) / ritm;
}

export function raport(s: Segment, ritm: number): Raport {
  const { puncte, fel } = s, dist = cumulat(puncte), alt = neteda(puncte, dist, 45);
  const urcat = [0], timp = [0], panta: number[] = [];
  let urcare = 0, coborare = 0, reper = alt[0] ?? 0;
  const PRAG = 4; // o schimbare de sens sub 4 m nu se numără
  for (let i = 1; i < puncte.length; i++) {
    const d = alt[i]! - reper;
    if (d > PRAG) { urcare += d; reper = alt[i]!; } else if (d < -PRAG) { coborare -= d; reper = alt[i]!; }
    urcat.push(urcare);
  }
  const u = (alt[alt.length - 1] ?? 0) - reper;
  if (u > 0) urcare += u; else coborare -= u;
  if (urcat.length > 1) urcat[urcat.length - 1] = urcare;

  const lungime = dist[dist.length - 1] ?? 0, peFel = [0, 0, 0, 0, 0], pePanta = [0, 0, 0, 0];
  let j = 0, celMaiAbrupt: Raport["celMaiAbrupt"] = null;
  for (let i = 0; i < puncte.length - 1; i++) {
    // Panta se citește pe 100 m, nu pe o singură bucată scurtă.
    if (j < i + 1) j = i + 1;
    while (j < puncte.length - 1 && dist[j]! - dist[i]! < 100) j++;
    const l = dist[j]! - dist[i]!, bucata = dist[i + 1]! - dist[i]!;
    // Prea aproape de capăt pentru o pantă corectă: o păstrăm pe cea dinainte.
    const p = l < 30 && i > 0 ? panta[i - 1]! : l > 0 ? ((alt[j]! - alt[i]!) / l) * 100 : 0;
    panta.push(p);
    peFel[fel[i] ?? 4]! += bucata; pePanta[treapta(p)]! += bucata;
    if (l >= 30 && (!celMaiAbrupt || Math.abs(p) > Math.abs(celMaiAbrupt.panta))) celMaiAbrupt = { de: dist[i]!, panta: p };
  }
  panta.push(panta[panta.length - 1] ?? 0);
  // Timpul se adună pe bucăți de circa 500 m, apoi se împarte pe puncte după lungime.
  let de = 0;
  while (de < puncte.length - 1) {
    let pana = de + 1, sus = 0, jos = 0;
    while (pana < puncte.length - 1 && dist[pana]! - dist[de]! < 500) pana++;
    for (let i = de; i < pana; i++) { const d = alt[i + 1]! - alt[i]!; if (d > 0) sus += d; else jos -= d; }
    const l = dist[pana]! - dist[de]!, sec = secunde(l, sus, jos, ritm), t0 = timp[de]!;
    for (let i = de + 1; i <= pana; i++) timp.push(t0 + (l ? (sec * (dist[i]! - dist[de]!)) / l : 0));
    de = pana;
  }
  let minim = Infinity, maxim = -Infinity;
  for (const a of alt) { minim = Math.min(minim, a); maxim = Math.max(maxim, a); }
  return { puncte, dist, alt, urcat, timp, panta, lungime, urcare, coborare, minim, maxim, minute: (timp[timp.length - 1] ?? 0) / 60, peFel, pePanta, celMaiAbrupt };
}

/** Ultimul indice cu dist[i] <= d. */
export function laDistanta(dist: readonly number[], d: number): number {
  let a = 0, b = dist.length - 1;
  while (a < b) { const m = (a + b + 1) >> 1; if (dist[m]! <= d) a = m; else b = m - 1; }
  return a;
}
