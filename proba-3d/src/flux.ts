// Ce se ține în memorie din traseu: doar ce e în jurul celui care merge. Bucățile le face lucrătorul; dacă nu pornește, câte una pe cadru, aici.
import { FAC, type Fel } from "./felii";
import { traseu } from "./traseu";
import cod from "virtual:lucrator";

type Rezultat<F extends Fel> = ReturnType<(typeof FAC)[F]>;
export interface Cerere { cheie: string; fel: Fel; a: unknown[]; /** cât de departe e, în metri: ce e mai aproape se face întâi */ d: number; pune: (r: never) => () => void }

export class Flux {
  private lucrator: Worker | null = null; private gata = false; private nr = 0; private readonly inLucru = new Map<number, Cerere>();
  /** ce e pus în scenă: cheia → cum se scoate */
  private readonly puse = new Map<string, () => void>(); private cerute: Cerere[] = [];
  constructor() {
    try {
      const w = (this.lucrator = new Worker(URL.createObjectURL(new Blob([`onmessage=(e)=>{globalThis.__traseu=e.data;${cod}\n}`], { type: "text/javascript" }))));
      w.onmessage = (e) => { const { nr, r } = e.data as { nr: number; r: never }; if (nr < 0) { this.gata = true; this.trimite(); return; } const c = this.inLucru.get(nr); this.inLucru.delete(nr); if (c) this.asaza(c, r); this.trimite(); };
      w.onerror = (e) => { e.preventDefault(); this.renunta(); };
      w.postMessage({ ...traseu, satF: "", satN: "" });
    } catch { this.lucrator = null; }
  }
  private renunta() { this.lucrator?.terminate(); this.lucrator = null; this.inLucru.clear(); }
  private asaza(c: Cerere, r: never) { if (!this.puse.has(c.cheie) && this.cerute.some((q) => q.cheie === c.cheie)) this.puse.set(c.cheie, c.pune(r)); }
  private urmatoarea() { let bun: Cerere | null = null; const ocupate = new Set([...this.inLucru.values()].map((c) => c.cheie)); for (const c of this.cerute) if (!this.puse.has(c.cheie) && !ocupate.has(c.cheie) && (!bun || c.d < bun.d)) bun = c; return bun; }
  private trimite() { if (!this.lucrator || !this.gata) return; while (this.inLucru.size < 3) { const c = this.urmatoarea(); if (!c) return; this.inLucru.set(++this.nr, c); this.lucrator.postMessage({ nr: this.nr, fel: c.fel, a: c.a }); } }
  /** Tot ce ar trebui să fie în scenă acum; ce nu mai e pe listă se scoate. */
  vrea(l: Cerere[]) { this.cerute = l; const chei = new Set(l.map((c) => c.cheie)); for (const [k, scoate] of this.puse) if (!chei.has(k)) { scoate(); this.puse.delete(k); } this.trimite(); }
  /** Fără lucrător: câteva milisecunde pe cadru. */
  pas(ms = 8) { if (this.lucrator) return; const t = performance.now(); do { const c = this.urmatoarea(); if (!c) return; this.asaza(c, (FAC[c.fel] as (...a: never[]) => Rezultat<Fel>)(...(c.a as never[])) as never); } while (performance.now() - t < ms); }
  /** Câte din cele mai apropiate de `d` metri sunt gata, din câte. */
  stare(d = Infinity): [number, number] { let a = 0, b = 0; for (const c of this.cerute) if (c.d <= d) { b++; if (this.puse.has(c.cheie)) a++; } return [a, b]; }
}
