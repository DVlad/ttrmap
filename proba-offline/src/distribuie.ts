import { Capacitor } from "@capacitor/core";
import { Share } from "@capacitor/share";
import { cereLoc, deTrimis, idLoc, secretNou, sigileaza, strange, UrmaScurta, type Viu } from "./loc";
import type { Pozitie } from "./navigatie";
import type { Raport } from "./raport";

/** Un link activ. `scriere` nu pleacă de pe telefon decât spre server: cine are doar linkul nu îl poate opri. */
export interface Link { secret: string; scriere: string }
/** Ce mai trebuie să afle serverul după ce tura s-a terminat sau linkul s-a oprit. Rămâne până are semnal. */
type Ramas = Link & ({ fel: "opreste" } | { fel: "gata"; viu: string; nr: number });

export const RADACINA = Capacitor.isNativePlatform() ? "https://harta.ttr.quest" : new URL(".", document.baseURI).href.replace(/\/$/, "");
/** După ce tura s-a terminat, linkul mai arată atât unde s-a încheiat. */
const ORE_GATA = 12, ORE = 48;

function citeste<T>(k: string): T | null { try { return JSON.parse(localStorage.getItem(k) ?? "null") as T | null; } catch { return null; } }
export const linkul = () => citeste<Link>("loc");
export const adresaLink = (l: Link) => `${RADACINA}/loc.html#${l.secret}`;

export const sigileazaTraseul = (l: Link, om: string, nume: string, inceput: number, r: Raport | null) => sigileaza(l.secret, "traseu", deTrimis(om, nume, inceput, r));
export async function linkNou(om: string, nume: string, inceput: number, r: Raport | null): Promise<Link & { traseu: string }> {
  const l: Link = { secret: secretNou(), scriere: secretNou() + secretNou() };
  const traseu = await sigileazaTraseul(l, om, nume, inceput, r);
  localStorage.setItem("loc", JSON.stringify(l));
  return { ...l, traseu };
}

export async function trimiteLinkul(l: Link, om: string): Promise<"trimis" | "copiat"> {
  const url = adresaLink(l), text = `${om ? `${om} e pe munte.` : "Sunt pe munte."} Aici vezi pe hartă unde, cât timp are semnal:`;
  if (Capacitor.isNativePlatform() || typeof navigator.share === "function") {
    await Share.share({ title: "Locul meu pe hartă", text, url }).catch((e: unknown) => { if (!/cancel/i.test(String(e))) throw e; });
    return "trimis";
  }
  await navigator.clipboard.writeText(url);
  return "copiat";
}

const viu = (p: Pozitie, urma: UrmaScurta, baterie: number, gata: boolean): Viu => ({ t: p[5], lon: Math.round(p[0] * 1e5) / 1e5, lat: Math.round(p[1] * 1e5) / 1e5, p: Math.round(p[2]), b: baterie, gata, u: strange(urma.puncte) });

const coada = () => citeste<Ramas[]>("locRamase") ?? [];
const pune = (r: Ramas) => localStorage.setItem("locRamase", JSON.stringify([...coada().filter((x) => x.secret !== r.secret), r]));

/** Ce se vedea dispare de tot, imediat ce telefonul ajunge la server. */
export async function opresteLinkul(): Promise<boolean> {
  const l = linkul();
  if (!l) return true;
  pune({ ...l, fel: "opreste" }); localStorage.removeItem("loc");
  return duRamase();
}
export async function gataTuraLaLink(urma: readonly Pozitie[], baterie: number) {
  const l = linkul();
  if (!l) return;
  const s = new UrmaScurta(), bune = urma.filter((p) => p[2] <= 50), u = bune[bune.length - 1];
  for (const p of urma) s.adauga(p[0], p[1], p[2]);
  // Fără nicio poziție bună nu a ajuns nimic la server: linkul nu mai are ce arăta.
  pune(u ? { ...l, fel: "gata", nr: Date.now(), viu: await sigileaza(l.secret, "viu", viu(u, s, baterie, true)) } : { ...l, fel: "opreste" });
  localStorage.removeItem("loc");
  void duRamase();
}
/** Întoarce true dacă serverul le-a primit pe toate. */
export async function duRamase(): Promise<boolean> {
  for (const r of coada()) {
    try {
      const id = await idLoc(r.secret);
      const x = r.fel === "opreste" ? await cereLoc(RADACINA, "opreste", { id, scriere: r.scriere }) : await cereLoc(RADACINA, "scrie", { id, scriere: r.scriere, nr: r.nr, ore: ORE_GATA, viu: r.viu });
      // 400, 403 și 410 nu se schimbă dacă încerc iar.
      if (!x.ok && ![400, 403, 410].includes(x.status)) continue;
      localStorage.setItem("locRamase", JSON.stringify(coada().filter((y) => y.secret !== r.secret || y.fel !== r.fel)));
    } catch { /* fără semnal: rămâne la rând */ }
  }
  return !coada().length;
}

/** În browser, ține loc de native/Distribuire.java. `la` = când a ajuns ultima oară ceva la server. */
export class DistribuireInBrowser {
  la = 0; oprit = false;
  private urma = new UrmaScurta(); private ultima: Pozitie | null = null; private trimisa = 0; private incercat = -Infinity; private esecuri = 0; private merge = false; private cuTraseu = true;
  constructor(private l: Link & { traseu: string }, urma: readonly Pozitie[]) { for (const p of urma) this.pozitie(p); }
  pozitie(p: Pozitie) {
    if (p[2] > 50) return;
    this.urma.adauga(p[0], p[1], p[2]); this.ultima = p;
    void this.incearca();
  }
  async incearca() {
    const p = this.ultima, acum = performance.now();
    if (!p || this.merge || this.oprit || p[5] <= this.trimisa || acum - this.incercat < (this.esecuri ? Math.min(300000, 60000 * this.esecuri) : 120000)) return;
    this.merge = true; this.incercat = acum;
    try {
      const { secret, scriere, traseu } = this.l, cu = this.cuTraseu;
      const r = await cereLoc(RADACINA, "scrie", { id: await idLoc(secret), scriere, nr: Date.now(), ore: ORE, viu: await sigileaza(secret, "viu", viu(p, this.urma, -1, false)), ...(cu ? { traseu } : {}) });
      if (r.status === 410 || r.status === 403) { this.oprit = true; return; }
      if (!r.ok) throw new Error(String(r.status));
      this.cuTraseu = ((await r.json()) as { cere: boolean }).cere;
      this.trimisa = p[5]; this.la = Date.now(); this.esecuri = 0;
    } catch { this.esecuri++; } finally { this.merge = false; }
  }
}
