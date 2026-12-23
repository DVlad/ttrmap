import { intre, peSegment, type Punct } from "./geo";
import { laDistanta, type Raport } from "./raport";

export interface Stare { parcurs: number; abatere: number; afara: boolean; ajuns: boolean; peTraseu: Punct; i: number }

/**
 * Unde ești pe traseu. Aceeași regulă ca în native/Urmarire.java, care rulează și cu ecranul stins.
 *
 * Caută întâi aproape de locul de dinainte: pe un traseu dus-întors, cele două sensuri se suprapun, iar
 * cel mai apropiat punct ar putea fi pe drumul de întoarcere.
 */
export class Urmarire {
  private parcurs = 0; private inceput = false; private rele = 0; private bune = 0; private afara = false;
  constructor(private r: Raport, public prag: number) {}

  private cauta(lon: number, lat: number, de: number, pana: number) {
    const { puncte, dist } = this.r;
    let bun = { d: Infinity, i: 0, t: 0 }, scor = Infinity;
    for (let i = laDistanta(dist, Math.max(0, de)); i < puncte.length - 1 && dist[i]! <= pana; i++) {
      const { t, d } = peSegment(lon, lat, puncte[i]!, puncte[i + 1]!);
      // La întoarcere, ambele sensuri sunt la fel de aproape: câștigă cel care cere cel mai mic salt înainte.
      const salt = this.inceput ? dist[i]! + (dist[i + 1]! - dist[i]!) * t - this.parcurs : 0;
      const s = d + (pana < Infinity ? (salt < 0 ? -salt * 0.1 : salt * 0.02) : 0);
      if (s < scor - 0.01) { scor = s; bun = { d, i, t }; }
    }
    return bun;
  }

  pozitie(lon: number, lat: number, precizie: number): Stare {
    const { puncte, dist, lungime } = this.r;
    let g = this.inceput ? this.cauta(lon, lat, this.parcurs - 60, this.parcurs + 400) : this.cauta(lon, lat, 0, Infinity);
    if (this.inceput && g.d > this.prag) { const tot = this.cauta(lon, lat, 0, Infinity); if (tot.d <= this.prag / 2) g = tot; }
    const pe = g.d <= this.prag + Math.min(precizie, 50) / 2;
    if (pe) { this.parcurs = dist[g.i]! + (dist[g.i + 1]! - dist[g.i]!) * g.t; this.inceput = true; }
    // Două poziții la rând, ca o singură eroare de GPS să nu dea alarma. Una foarte imprecisă nu contează.
    if (precizie <= 60) { if (pe) { this.bune++; this.rele = 0; } else { this.rele++; this.bune = 0; } }
    if (this.rele >= 2) this.afara = true; else if (this.bune >= 2) this.afara = false;
    return { parcurs: this.parcurs, abatere: g.d, afara: this.afara, ajuns: this.inceput && !this.afara && lungime - this.parcurs < 25, peTraseu: intre(puncte[g.i]!, puncte[g.i + 1]!, g.t), i: g.i };
  }
}
