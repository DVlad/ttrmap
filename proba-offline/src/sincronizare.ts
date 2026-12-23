import { Capacitor } from "@capacitor/core";
import { aplica, citesteRaspuns, iaCoada } from "./evenimente";

/** Înțelegerea cu serverul e în rapoarte/CONTRACT.md. */
const adresa = () => (Capacitor.isNativePlatform() ? "https://harta.ttr.quest/api/sincronizeaza" : new URL("./api/sincronizeaza", document.baseURI).href);
const ASTEPT = 15000, CERERI = 40;

function telefon(): string {
  let t = localStorage.getItem("telefon");
  if (!t) localStorage.setItem("telefon", (t = crypto.randomUUID()));
  return t;
}
/** Până unde am citit de la server. */
function cursor(): { baza: string; seq: number } {
  try { const c = JSON.parse(localStorage.getItem("rapoarte") ?? "null") as { baza: string; seq: number } | null; if (typeof c?.baza === "string" && Number.isSafeInteger(c.seq)) return c; } catch { /* stricat: luăm lista de la capăt */ }
  return { baza: "", seq: 0 };
}

async function cere(corp: object) {
  const stop = new AbortController(), ceas = setTimeout(() => stop.abort(new Error("Serverul nu răspunde.")), ASTEPT);
  try {
    const r = await fetch(adresa(), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corp), cache: "no-store", credentials: "omit", signal: stop.signal });
    if (!r.ok) throw new Error(`Serverul a răspuns cu ${r.status}.`);
    const j = citesteRaspuns(await r.json());
    if (!j) throw new Error("Răspunsul nu e de la serverul hărții.");
    return j;
  } finally { clearTimeout(ceas); }
}

export interface Rezultat { schimbat: boolean; eroare: string | null }
let merge: Promise<Rezultat> | null = null, inca = false;
/** Trimite ce s-a strâns și ia ce e nou. Nu aruncă niciodată. Chemată cât merge deja, se alătură ei, iar aceea mai verifică o dată coada. */
export function sincronizeaza(): Promise<Rezultat> {
  if (merge) { inca = true; return merge; }
  inca = false;
  return (merge = tura());
}
async function tura(): Promise<Rezultat> {
  // `merge` se golește în aceeași clipă cu ultima verificare a cozii, ca un raport nou să nu cadă între ele.
  const gata = (eroare: string | null) => { merge = null; return { schimbat, eroare }; };
  let schimbat = false, mai = true;
  /** Ce a amânat serverul („limita”): rămâne la rând pentru data viitoare, nu îl trimitem în buclă. */
  const amanate = new Set<string>();
  try {
    for (let cereri = 0; ; ) {
      const t = await iaCoada(amanate);
      if (!mai && !t.rapoarte.length && !t.voturi.length && !t.sterse.length) {
        if (!inca) return gata(null);
        inca = false;
        continue;
      }
      if (cereri++ >= CERERI) return gata("Continui mai târziu.");
      const c = cursor(), r = await cere({ telefon: telefon(), acum: Date.now(), baza: c.baza, dupa: c.seq, ...t });
      schimbat = (await aplica(t, r)) || schimbat;
      // Întâi rapoartele, apoi locul: oprită între ele, aplicația cere iar aceleași lucruri, fără pagubă.
      localStorage.setItem("rapoarte", JSON.stringify({ baza: r.baza, seq: r.seq }));
      for (const x of r.refuzate) if (x.motiv === "limita") amanate.add(x.id);
      mai = r.mai && (r.capat || r.seq > c.seq);
    }
  } catch (e) { return gata(e instanceof Error && e.message ? e.message : "Nu ajung la server."); }
}
