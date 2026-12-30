import { depozit } from "./depozit";
import type { Segment } from "./graf";

/** Un punct pus de om. `liber`: linie dreaptă de la punctul dinainte până aici, nu pe poteci. */
export interface Reper { lon: number; lat: number; liber: boolean }
export interface Traseu { id: string; nume: string; creat: number; fel: "creat" | "importat" | "tura" | "marcat" | "grup"; repere: Reper[]; segment: Segment; lungime: number; urcare: number; minute: number;
  /** Doar la turele înregistrate: cât a durat, în minute, dacă a fost simulare și în ce ieșire de grup s-a făcut. */
  tinut?: number; proba?: boolean; iesire?: string;
  /** Ce fel de drum s-a cerut între repere, ca la modificare să iasă tot el. */
  pref?: "poteci" | "usor" | "scurt"; siInchise?: boolean }

const cutie = depozit<Traseu>("trasee.json");
export const lista = cutie.lista;
export const salveaza = cutie.pune;
export const sterge = cutie.scoate;
