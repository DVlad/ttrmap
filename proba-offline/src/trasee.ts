import { depozit } from "./depozit";
import type { Segment } from "./graf";

/** Un punct pus de om. `liber`: linie dreaptă de la punctul dinainte până aici, nu pe poteci. */
export interface Reper { lon: number; lat: number; liber: boolean }
export interface Traseu { id: string; nume: string; creat: number; fel: "creat" | "importat" | "tura" | "marcat" | "grup"; repere: Reper[]; segment: Segment; lungime: number; urcare: number; minute: number }

const cutie = depozit<Traseu>("trasee.json");
export const lista = cutie.lista;
export const salveaza = cutie.pune;
export const sterge = cutie.scoate;
