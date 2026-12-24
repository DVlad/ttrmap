import { Capacitor, registerPlugin, type PluginListenerHandle } from "@capacitor/core";
import { DistribuireInBrowser, type Link } from "./distribuie";
import type { Punct } from "./geo";
import type { DeSpus } from "./indicatii";
import { laDistanta } from "./raport";

/** lon, lat, precizie (m), viteză (m/s, -1 = lipsă), azimut (-1 = lipsă), ora (ms). */
export type Pozitie = [number, number, number, number, number, number];
export interface Optiuni { nume: string; prag: number; interval: number; vibratii: boolean; sunet: boolean; voce: boolean; simulare: number }
/** `intrerupt`: telefonul a oprit serviciul, nu tu. Tura se poate continua. */
interface Stare { activ: boolean; intrerupt: boolean; total: number; pozitii: Pozitie[]; baterieInceput: number; baterie: number; /** Când a ajuns ultima oară locul la server; 0 = încă nu. */ trimisLa: number; trimisOprit: boolean }
/** Ce trebuie să știe telefonul ca să te avertizeze cu ecranul stins. `meu`: făcut de tine în tura asta, deci știi deja de el. */
export interface DeAnuntat { id: string; lon: number; lat: number; nume: string; nota: string; meu: boolean }
/** Pentru fiecare lucru, dacă e în regulă pentru mers cu ecranul stins. */
export interface Pregatire { locatie: boolean; notificari: boolean; baterie: boolean; economisire: boolean; volum: boolean }
export interface JurnalTura { text: string; stins: number; stinsPozitii: number; stinsPauza: number; alerte: number }
interface PluginNavigatie {
  verifica(): Promise<Pregatire>;
  repara(o: { ce: keyof Pregatire }): Promise<void>;
  probeaza(o: Pick<Optiuni, "vibratii" | "sunet" | "voce">): Promise<void>;
  continua(): Promise<void>;
  jurnal(): Promise<JurnalTura>;
  evenimente(o: { lista: DeAnuntat[] }): Promise<void>;
  porneste(o: Optiuni & { puncte: number[]; evenimente: DeAnuntat[]; indicatii: DeSpus[] }): Promise<void>;
  /** Alt drum în aceeași tură: urma și linkul rămân. */
  traseuNou(o: { nume: string; puncte: number[]; evenimente: DeAnuntat[]; indicatii: DeSpus[] }): Promise<void>;
  distribuie(o: Link & { traseu: string }): Promise<void>;
  nuMaiDistribui(): Promise<void>;
  opreste(): Promise<void>;
  stare(o: { de: number }): Promise<Stare>;
  addListener(e: "pozitie", f: (d: { p: Pozitie }) => void): Promise<PluginListenerHandle>;
  addListener(e: "revenit", f: () => void): Promise<PluginListenerHandle>;
  addListener(e: "oprit", f: (d: { motiv: string }) => void): Promise<PluginListenerHandle>;
}

const nativ = Capacitor.isNativePlatform();

/** În browser nu există serviciul de pe telefon: ținem loc de el, ca ecranele să se poată proba. */
class InBrowser implements PluginNavigatie {
  private urma: Pozitie[] = []; private activ = false; private ceas = 0; private gps = 0;
  private asculta: ((d: { p: Pozitie }) => void)[] = [];
  private distribuire: DistribuireInBrowser | null = null;
  private da(p: Pozitie) { this.urma.push(p); this.distribuire?.pozitie(p); for (const f of this.asculta) f({ p }); }
  async porneste(o: Optiuni & { puncte: number[] }) {
    await this.opreste();
    this.urma = []; this.activ = true;
    const p: Punct[] = [];
    for (let i = 0; i < o.puncte.length; i += 2) p.push({ lon: o.puncte[i]!, lat: o.puncte[i + 1]!, ele: 0 });
    if (!o.simulare || p.length < 2) {
      this.gps = navigator.geolocation.watchPosition((g) => this.da([g.coords.longitude, g.coords.latitude, g.coords.accuracy, g.coords.speed ?? -1, g.coords.heading ?? -1, g.timestamp]), () => {}, { enableHighAccuracy: true });
      return;
    }
    const { cumulat, intre } = await import("./geo");
    const d = cumulat(p), L = d[d.length - 1]!;
    let m = 0;
    this.ceas = window.setInterval(() => {
      m = Math.min(L, m + o.simulare);
      const i = Math.min(laDistanta(d, m), p.length - 2), q = intre(p[i]!, p[i + 1]!, (m - d[i]!) / (d[i + 1]! - d[i]! || 1));
      this.da([q.lon, q.lat + (m > L * 0.3 && m < L * 0.4 ? 0.0018 : 0), 6, o.simulare, -1, Date.now()]);
      if (m >= L) clearInterval(this.ceas);
    }, 1000);
  }
  async verifica() { return { locatie: true, notificari: true, baterie: true, economisire: true, volum: true, ...(window as { probaPregatire?: Partial<Pregatire> }).probaPregatire }; }
  async repara({ ce }: { ce: keyof Pregatire }) { const w = window as { probaPregatire?: Partial<Pregatire> }; if (w.probaPregatire) w.probaPregatire[ce] = true; }
  async probeaza() { throw new Error("Alarma sună doar pe telefon."); }
  async continua() { /* în browser nu o întrerupe nimeni */ }
  async jurnal() { return { text: "", stins: 0, stinsPozitii: 0, stinsPauza: 0, alerte: 0 }; }
  async traseuNou() { /* în browser pozițiile nu depind de traseu */ }
  async evenimente() { /* în browser avertizează doar ecranul */ }
  async distribuie(o: Link & { traseu: string }) { this.distribuire = new DistribuireInBrowser(o, this.urma); }
  async nuMaiDistribui() { this.distribuire = null; }
  async opreste() { this.activ = false; this.distribuire = null; clearInterval(this.ceas); navigator.geolocation?.clearWatch(this.gps); }
  async stare({ de }: { de: number }) { return { activ: this.activ, intrerupt: false, total: this.urma.length, pozitii: this.urma.slice(de), baterieInceput: -1, baterie: -1, trimisLa: this.distribuire?.la ?? 0, trimisOprit: this.distribuire?.oprit ?? false }; }
  async addListener(e: string, f: (d: never) => void) { if (e === "pozitie") this.asculta.push(f as never); return { remove: async () => {} }; }
}

export const navigatie: PluginNavigatie = nativ ? registerPlugin<PluginNavigatie>("Navigatie") : new InBrowser();
