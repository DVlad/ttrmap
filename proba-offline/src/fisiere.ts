import { Capacitor, registerPlugin, type PluginListenerHandle } from "@capacitor/core";
import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";

/** Un GPX deschis din altă aplicație (WhatsApp, Fișiere, Gmail) sau linkul unei ieșiri, din pagina ei. Gol când nu e niciunul. */
interface Primit { text?: string; link?: string; eroare?: string }
interface PluginFisiere {
  salveaza(o: { nume: string; text: string }): Promise<{ salvat: boolean }>;
  primit(): Promise<Primit>;
  addListener(e: "primit", f: () => void): Promise<PluginListenerHandle>;
}
const nativ = Capacitor.isNativePlatform();
const plugin = registerPlugin<PluginFisiere>("Fisiere");
const numeFisier = (nume: string) => `${nume.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase().slice(0, 60) || "traseu"}.gpx`;

/** Întreabă unde să pună fișierul. Întoarce false dacă omul s-a răzgândit. */
export async function salveazaFisier(nume: string, text: string): Promise<boolean> {
  if (nativ) return (await plugin.salveaza({ nume: numeFisier(nume), text })).salvat;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "application/gpx+xml" })); a.download = numeFisier(nume); a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  return true;
}
export async function trimiteFisier(nume: string, text: string) {
  const { uri } = await Filesystem.writeFile({ path: numeFisier(nume), directory: Directory.Cache, data: text, encoding: Encoding.UTF8 });
  await Share.share({ title: nume, files: [uri] }).catch((e: unknown) => { if (!/cancel/i.test(String(e))) throw e; });
}
export async function laFisierPrimit(f: (text: string) => void, link: (adresa: string) => void, gresit: (motiv: string) => void) {
  if (!nativ) return;
  const ia = async () => { const p = await plugin.primit(); if (p.link) link(p.link); else if (p.text !== undefined) f(p.text); else if (p.eroare) gresit(p.eroare); };
  await plugin.addListener("primit", () => void ia());
  await ia();
}
