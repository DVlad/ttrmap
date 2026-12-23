import { Capacitor, registerPlugin, type PluginListenerHandle } from "@capacitor/core";

interface PluginDescarcare {
  text(o: { adresa: string }): Promise<{ text: string }>;
  /** Pune fișierul în dosarul hărților, verificat. La întrerupere rămâne o bucată și data viitoare continuă de acolo. */
  fisier(o: { adresa: string; nume: string; octeti: number; sha256: string }): Promise<void>;
  opreste(): Promise<void>;
  addListener(e: "progres", f: (d: { nume: string; octeti: number }) => void): Promise<PluginListenerHandle>;
}

const PORT = 8137;
/** „192.168.1.5” ajunge: restul îl punem noi. */
export function adresaIntreaga(s: string): string {
  const t = s.trim().replace(/\/+$/, "");
  if (/^https?:\/\//i.test(t)) return t;
  const [gazda, ...cale] = t.split("/");
  return [`http://${gazda}${/:\d+$/.test(gazda!) ? "" : `:${PORT}`}`, ...cale].join("/");
}

export async function amprenta(b: ArrayBuffer) {
  const h = new Uint8Array(await crypto.subtle.digest("SHA-256", b));
  return Array.from(h, (x) => x.toString(16).padStart(2, "0")).join("");
}

/** În browser fișierele stau în Cache Storage, ca hărțile să rămână și după reîncărcarea paginii. */
export const cutieBrowser = () => caches.open("harti");

class InBrowser implements PluginDescarcare {
  private asculta: ((d: { nume: string; octeti: number }) => void)[] = [];
  private stop: AbortController | null = null;
  private async cere(adresa: string, signal?: AbortSignal) {
    const r = await fetch(adresa, { signal: signal ?? null, cache: "no-store" }).catch((e: unknown) => { throw signal?.aborted ? new Error("Descărcarea a fost oprită.") : new Error("Nu ajung la serverul de hărți. E pornit?", { cause: e }); });
    if (!r.ok) throw new Error(`Serverul de hărți a răspuns cu ${r.status}.`);
    return r;
  }
  async text({ adresa }: { adresa: string }) { return { text: await (await this.cere(adresa)).text() }; }
  async fisier(o: { adresa: string; nume: string; octeti: number; sha256: string }) {
    this.stop = new AbortController();
    const r = await this.cere(o.adresa, this.stop.signal), bucati: BlobPart[] = [], c = r.body!.getReader();
    let n = 0;
    for (;;) {
      const { done, value } = await c.read().catch((e: unknown) => { throw new Error(this.stop!.signal.aborted ? "Descărcarea a fost oprită." : "Descărcarea s-a întrerupt.", { cause: e }); });
      if (done) break;
      bucati.push(value); n += value.length;
      for (const f of this.asculta) f({ nume: o.nume, octeti: n });
    }
    const b = await new Blob(bucati).arrayBuffer();
    if ((await amprenta(b)) !== o.sha256) throw new Error(`Fișierul ${o.nume} a venit stricat. Mai încearcă o dată.`);
    await (await cutieBrowser()).put(`/${o.nume}`, new Response(b));
  }
  async opreste() { this.stop?.abort(); }
  async addListener(_: "progres", f: (d: { nume: string; octeti: number }) => void) { this.asculta.push(f); return { remove: async () => { this.asculta = this.asculta.filter((x) => x !== f); } }; }
}

export const descarcare: PluginDescarcare = Capacitor.isNativePlatform() ? registerPlugin<PluginDescarcare>("Descarcare") : new InBrowser();
