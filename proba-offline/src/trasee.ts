import { Capacitor } from "@capacitor/core";
import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";
import type { Segment } from "./graf";

/** Un punct pus de om. `liber`: linie dreaptă de la punctul dinainte până aici, nu pe poteci. */
export interface Reper { lon: number; lat: number; liber: boolean }
/** `fix`: traseu importat sau tură înregistrată, păstrat exact, fără recalculare. */
export interface Traseu { id: string; nume: string; creat: number; fel: "creat" | "importat" | "tura"; repere: Reper[]; segment: Segment; lungime: number; urcare: number; minute: number }

const FISIER = "trasee.json";
let toate: Traseu[] | null = null;

export async function lista(): Promise<Traseu[]> {
  if (toate) return toate;
  let text: string | null = null;
  for (const cale of [FISIER, `${FISIER}.nou`]) {
    try { text = (await Filesystem.readFile({ path: cale, directory: Directory.Data, encoding: Encoding.UTF8 })).data as string; toate = JSON.parse(text) as Traseu[]; return toate; } catch { /* încercăm copia */ }
  }
  // Dacă fișierul există, dar nu se poate citi, îl punem deoparte în loc să-l suprascriem.
  if (text !== null) await Filesystem.rename({ from: FISIER, to: `${FISIER}.stricat-${Date.now()}`, directory: Directory.Data, toDirectory: Directory.Data }).catch(() => {});
  return (toate = []);
}

async function scrie(l: Traseu[]) {
  // Întâi fișierul nou, apoi cel vechi: o oprire la mijloc lasă mereu o copie întreagă.
  const data = JSON.stringify(l);
  await Filesystem.writeFile({ path: `${FISIER}.nou`, directory: Directory.Data, data, encoding: Encoding.UTF8 });
  await Filesystem.writeFile({ path: FISIER, directory: Directory.Data, data, encoding: Encoding.UTF8 });
  toate = l;
}

export async function salveaza(t: Traseu) { await scrie([t, ...(await lista()).filter((x) => x.id !== t.id)]); }
export async function sterge(id: string) { await scrie((await lista()).filter((x) => x.id !== id)); }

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
