import { Capacitor } from "@capacitor/core";
import { Share } from "@capacitor/share";
import { dinIesire, noteaza } from "./cont";
import { areDeTrimis, chatul, schimbaMesaje, uitaChatul } from "./chat";
import { depozit } from "./depozit";
import { RADACINA } from "./distribuie";
import { candva, cereIesire, iaIesirea, LITERE, omNou, pana, trimiteRaspunsul, type Ce, type Iesire, type RaspunsVenit } from "./iesire";
import { idLoc, secretNou, sigileaza } from "./loc";

// Ieșirile ținute pe telefon. Tot ce se schimbă se scrie întâi aici și pleacă la server când e semnal.

export interface Tinuta {
  id: string; secret: string;
  /** Doar la organizator. */
  scriere?: string;
  /** Ora ultimei schimbări a ieșirii, pe ceasul organizatorului. */
  nr: number; d: Iesire; raspunsuri: RaspunsVenit[];
  eu: { om: string; scriere: string; nume: string; ce: Ce | null; nr: number; fost?: boolean; netrimis?: boolean };
  netrimis?: boolean; expirata?: boolean;
}
const cutie = depozit<Tinuta>("iesiri.json");
export const iesirile = async () => [...await cutie.lista()].sort((a, b) => a.d.start - b.d.start);
export const iesirea = async (id: string) => (await cutie.lista()).find((x) => x.id === id) ?? null;
export const scoateIesirea = async (id: string) => { await cutie.scoate(id); uitaChatul(id); };
const modifica = (id: string, f: (t: Tinuta) => Tinuta) => cutie.schimba((l) => { const i = l.findIndex((x) => x.id === id); if (i < 0) return l; const n = f(l[i]!); return n === l[i] ? l : l.map((x, k) => (k === i ? n : x)); });
export const eTrecuta = (d: Iesire, acum = Date.now()) => acum > d.start + 2 * 86400000;

export const adresaIesirii = (t: Tinuta) => `${RADACINA}/iesire.html#${t.secret}`;
export async function iesireNoua(d: Iesire): Promise<Tinuta> {
  const secret = secretNou();
  const t: Tinuta = { id: await idLoc(secret), secret, scriere: secretNou() + secretNou(), nr: Date.now(), d, raspunsuri: [], netrimis: true, eu: { om: omNou(), scriere: secretNou() + secretNou(), nume: d.om, ce: d.om ? "vin" : null, nr: Date.now(), netrimis: !!d.om } };
  await cutie.pune(t);
  return t;
}
export const schimbaIesirea = (id: string, f: (d: Iesire) => Iesire) => modifica(id, (t) => ({ ...t, d: f(t.d), nr: Math.max(Date.now(), t.nr + 1), netrimis: true }));
export const raspunde = (id: string, nume: string, ce: Ce) => modifica(id, (t) => ({ ...t, eu: { ...t.eu, nume, ce, nr: Math.max(Date.now(), t.eu.nr + 1), netrimis: true } }));

/** După ieșire. Organizatorul află din același răspuns sigilat. */
export const amFost = (id: string, fost: boolean) => modifica(id, (t) => ({ ...t, eu: { ...t.eu, fost, nr: Math.max(Date.now(), t.eu.nr + 1), netrimis: true } }));
/** Istoricul se face din ieșirile de pe telefon și rămâne și după ce le scoți. */
export const noteazaIesirile = async () => noteaza((await iesirile()).map((t) => dinIesire(t.id, t.d, t.eu, !!t.scriere)));

export async function primesteIesirea(l: { secret: string; om?: string; scriere?: string }): Promise<string> {
  const id = await idLoc(l.secret);
  if (await iesirea(id)) { await tine(id).catch(() => {}); return id; }
  const v = await iaIesirea(RADACINA, l.secret, 0);
  if (!v?.d) throw new Error("Ieșirea nu mai există sau linkul nu e întreg.");
  const om = l.om ?? omNou(), al = v.raspunsuri.find((x) => x.om === om);
  await cutie.pune({ id, secret: l.secret, nr: v.nr, d: v.d, raspunsuri: v.raspunsuri, eu: { om, scriere: l.scriere ?? secretNou() + secretNou(), nume: al?.nume ?? "", ce: al?.ce ?? null, nr: al?.nr ?? 0, ...(al?.fost === undefined ? {} : { fost: al.fost }) } });
  return id;
}

/** Trimite ce e la rând și ia ce s-a schimbat. Întoarce ieșirea de dinainte, dacă organizatorul a schimbat ceva. */
export async function tine(id: string): Promise<Tinuta | null> {
  const t = await iesirea(id);
  if (!t) return null;
  if (t.scriere && t.netrimis) {
    const r = await cereIesire(RADACINA, "scrie", { id, scriere: t.scriere, nr: t.nr, pana: pana(t.d), date: await sigileaza(t.secret, "iesire", t.d) });
    if (!r.ok) throw new Error(r.status === 429 ? "Ai făcut prea multe ieșiri azi. Încerc din nou mai târziu." : `Serverul nu a primit ieșirea (${r.status}).`);
    // Între timp se putea schimba din nou.
    await modifica(id, (x) => (x.nr === t.nr ? { ...x, netrimis: false } : x));
  }
  if (t.eu.netrimis && t.eu.ce) {
    const r = await trimiteRaspunsul(RADACINA, t.secret, t.eu, { nume: t.eu.nume, ce: t.eu.ce, fost: t.eu.fost });
    if (r.status === 409) throw new Error("Lista de răspunsuri e plină. Scrie-i organizatorului.");
    if (!r.ok && r.status !== 404) throw new Error(`Serverul nu a primit răspunsul (${r.status}).`);
    if (r.ok) await modifica(id, (x) => (x.eu.nr === t.eu.nr ? { ...x, eu: { ...x.eu, netrimis: false } } : x));
  }
  const v = await iaIesirea(RADACINA, t.secret, t.scriere ? t.nr : t.expirata ? 0 : t.nr);
  if (!v) {
    // Organizatorul o are întreagă pe telefon: dacă serverul a pierdut-o, o pune la loc data viitoare.
    await modifica(id, (x) => (x.scriere && pana(x.d) > Date.now() ? { ...x, netrimis: true, eu: { ...x.eu, netrimis: !!x.eu.ce } } : x.expirata ? x : { ...x, expirata: true }));
    return null;
  }
  const noua = !t.scriere && !!v.d && v.nr > t.nr;
  await modifica(id, (x) => ({ ...x, expirata: false, raspunsuri: v.raspunsuri, ...(noua ? { d: v.d!, nr: v.nr } : {}) }));
  return noua ? t : null;
}
let merge: Promise<{ veche: Tinuta; noua: Tinuta }[]> | null = null;
/** Toate ieșirile care n-au trecut. Una care nu merge nu le oprește pe celelalte. */
export const tineToate = () => (merge ??= (async () => {
  const o: { veche: Tinuta; noua: Tinuta }[] = [];
  for (const t of await iesirile()) {
    // După ieșire mai pleacă „Am fost”, iar organizatorul vede cine a ajuns.
    if (eTrecuta(t.d) && (Date.now() > pana(t.d) || (!t.scriere && !t.eu.netrimis))) continue;
    if (t.expirata && !t.scriere) continue;
    try { const veche = await tine(t.id), noua = veche && await iesirea(t.id); if (veche && noua) o.push({ veche, noua }); } catch { /* fără semnal: data viitoare */ }
  }
  return o;
})().finally(() => { merge = null; }));
/** Mesajele ieșirii. `false`: nu e (încă) pe server. */
export const iaChatul = (t: Tinuta) => schimbaMesaje(RADACINA, t.secret, t.id, { om: t.eu.om, scriere: t.eu.scriere, sef: t.scriere });
/** Ce s-a scris la ieșirile de acum. La cele trecute de o săptămână, abia când deschizi chatul. */
export async function chaturiNoi() {
  for (const t of await iesirile()) {
    if (Date.now() > pana(t.d) || (Date.now() > t.d.start + 7 * 86400000 && !areDeTrimis(chatul(t.id)))) continue;
    try { await iaChatul(t); } catch { /* fără semnal: data viitoare */ }
  }
}
export async function scoateOmul(t: Tinuta, om: string) {
  const r = await cereIesire(RADACINA, "scoate", { id: t.id, om, scriere: t.scriere });
  if (!r.ok) throw new Error(`Nu l-am putut scoate (${r.status}).`);
  await modifica(t.id, (x) => ({ ...x, raspunsuri: x.raspunsuri.filter((y) => y.om !== om) }));
}

export function mesajul(t: Tinuta, fel: "invita" | "plan" | "anulata"): string {
  const { d } = t, p = d.planuri[d.ales]!;
  if (fel === "anulata") return `${d.nume}, ${candva(d.start)}: s-a anulat.`;
  if (fel === "plan") return `${d.nume}: trecem pe planul ${LITERE[d.ales]}, ${p.nume}. Traseul e aici:`;
  return `${d.nume}\n${candva(d.start)}${d.unde ? `\nNe întâlnim: ${d.unde}` : ""}\nTraseul${d.planuri.length > 1 ? ", rezervele" : ""} și cine vine, aici:`;
}
export async function trimiteMesaj(t: Tinuta, fel: "invita" | "plan" | "anulata"): Promise<"trimis" | "copiat"> {
  const text = mesajul(t, fel), url = adresaIesirii(t);
  if (Capacitor.isNativePlatform() || typeof navigator.share === "function") {
    await Share.share({ title: t.d.nume, text, url }).catch((e: unknown) => { if (!/cancel/i.test(String(e))) throw e; });
    return "trimis";
  }
  await navigator.clipboard.writeText(`${text} ${url}`);
  return "copiat";
}
