import { Capacitor } from "@capacitor/core";
import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";
import { depozit } from "./depozit";
import type { Segment } from "./graf";

/** Un punct pus de om. `liber`: linie dreaptă de la punctul dinainte până aici, nu pe poteci. */
export interface Reper { lon: number; lat: number; liber: boolean }
/** `fix`: traseu importat sau tură înregistrată, păstrat exact, fără recalculare. */
export interface Traseu { id: string; nume: string; creat: number; fel: "creat" | "importat" | "tura"; repere: Reper[]; segment: Segment; lungime: number; urcare: number; minute: number }

const cutie = depozit<Traseu>("trasee.json");
export const lista = cutie.lista;
export const salveaza = cutie.pune;
export const sterge = cutie.scoate;

export async function trimite(nume: string, text: string) {
  const fisier = `${nume.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase() || "traseu"}.gpx`;
  if (!Capacitor.isNativePlatform()) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "application/gpx+xml" })); a.download = fisier; a.click();
    return;
  }
  const { uri } = await Filesystem.writeFile({ path: fisier, directory: Directory.Cache, data: text, encoding: Encoding.UTF8 });
  await Share.share({ title: nume, files: [uri] }).catch((e: unknown) => { if (!/cancel/i.test(String(e))) throw e; });
}
