import { depozit } from "./depozit";
import { peSegment, type Punct } from "./geo";

const ZI = 86400000;
/** `zile`: după cât dispare dacă nu o mai confirmă nimeni. 0 = rămâne până spune cineva că nu mai e. */
export const TIPURI = {
  urs: { nume: "Urs", grav: 2, zile: 2, icon: "M12 12c-3 0-5.5 3-5 5.5.4 2 3 1.5 5 1.5s4.6.5 5-1.5c.5-2.5-2-5.5-5-5.500zM5 10v.6M9 5.600v.7M15 5.600v.7M19 10v.6" },
  caini: { nume: "Câini de stână", grav: 1, zile: 2, icon: "M5 4l4 3h6l4-3v8a7 7 0 0 1-14 0zM9.5 11v.01M14.5 11v.01M10.5 15.500c1 .8 2 .8 3 0" },
  zapada: { nume: "Zăpadă, gheață", grav: 1, zile: 7, icon: "M12 3v18M4.2 7.500l15.6 9M19.8 7.500l-15.6 9" },
  rupta: { nume: "Potecă ruptă", grav: 2, zile: 60, icon: "M5 21c0-4.5 4.5-4 4.5-8M14.5 11c0-4 4.5-3.5 4.5-8M7 9.500l3 1.500M14 14l3 1.5" },
  copac: { nume: "Copac căzut", grav: 1, zile: 60, icon: "M12 3l5 7h-3l4 6H6l4-6H7zM12 16v5" },
  inchis: { nume: "Traseu închis", grav: 2, zile: 0, icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM7 12h10" },
  marcaj: { nume: "Marcaj lipsă", grav: 1, zile: 0, icon: "M12 3v18M5 5h12l3 3-3 3H5z" },
  apa: { nume: "Izvor secat", grav: 0, zile: 30, icon: "M12 3c4 5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 2-6 6-11zM4.5 5l15 15" },
  altceva: { nume: "Altceva", grav: 0, zile: 14, icon: "M12 3l9.5 17h-19zM12 9.500v4.500M12 17v.01" },
} as const;
export type Tip = keyof typeof TIPURI;

export interface Eveniment {
  id: string; tip: Tip; lon: number; lat: number; nota: string; creat: number;
  /** Ultima dată când cineva a spus că mai e acolo. */
  confirmat: number; da: number; nu: number;
  /** S-a terminat: pentru toți dacă e pe server, altfel doar aici. */
  gata: boolean;
  /** Serverul îl are. */
  trimis: boolean;
  // Câmpurile de mai jos lipsesc la rapoartele din v3–v9: sunt ale tale și rămân doar pe telefon.
  meu?: boolean;
  /** Așteaptă să plece la server. */
  coada?: boolean;
  /** A plecat măcar o dată, dar nu știm dacă a ajuns. */
  incercat?: boolean;
  /** Răspunsul tău, cât așteaptă să plece. */
  vot?: { maiE: boolean; la: number };
  /** Când ai spus „nu mai e”: ascuns la tine până îl confirmă cineva după tine. */
  ascuns?: number;
  /** Șters de tine, dar serverul nu a aflat încă. */
  sters?: boolean;
  /** Ce nu a vrut serverul: raportul sau, dacă e deja trimis, răspunsul tău. */
  refuz?: Refuz;
  /** Era aici când serverul a început lista de la capăt și încă nu a apărut în ea. */
  neconfirmat?: boolean;
}
export type Refuz = "limita" | "gresit" | "blocat";

const cutie = depozit<Eveniment>("evenimente.json", () => globalThis.localStorage?.removeItem("rapoarte"));
const eTip = (t: unknown): t is Tip => typeof t === "string" && Object.hasOwn(TIPURI, t);
export const eMeu = (e: Eveniment) => e.meu !== false;
export const doarAici = (e: Eveniment) => !e.trimis && !e.coada;
/** Cu cât e ceasul serverului înaintea telefonului: rapoartele altora au ora lui. */
let decalaj = Number(globalThis.localStorage?.getItem("decalaj")) || 0;
/** Acum, pe ceasul după care a fost scris raportul. */
export const oraLui = (e: Eveniment, acum = Date.now()) => (eMeu(e) ? acum : acum + decalaj);
export const eActiv = (e: Eveniment, acum = Date.now()) => !e.gata && !e.sters && !e.ascuns && (!TIPURI[e.tip].zile || oraLui(e, acum) - e.confirmat < TIPURI[e.tip].zile * ZI);
const vizibile = (l: readonly Eveniment[], acum?: number) => l.filter((e) => eTip(e.tip) && eActiv(e, acum));
export const active = async () => vizibile(await cutie.lista());
const modifica = (id: string, f: (e: Eveniment) => Eveniment | null) => cutie.schimba((l) => l.flatMap((e) => (e.id === id ? f(e) ?? [] : e)));

export async function raporteaza({ tip, lon, lat, nota }: Pick<Eveniment, "tip" | "lon" | "lat" | "nota">): Promise<Eveniment> {
  const t = Date.now(), e: Eveniment = { id: crypto.randomUUID(), tip, lon, lat, nota: curat(nota), creat: t, confirmat: t, da: 0, nu: 0, gata: false, trimis: false, meu: true, coada: true };
  await cutie.pune(e);
  return e;
}
/** Fără caractere de control și fără o jumătate de emoji la tăietură. */
const curat = (s: string) => s.replace(/[\u0000-\u001f\u007f-\u009f]+/g, " ").trim().slice(0, 160).replace(/[\ud800-\udbff]$/, "");

/** Răspunsul se vede imediat; la un raport comun pleacă și la server. */
export const voteaza = (e: Eveniment, maiE: boolean) => cutie.schimba((l) => {
  const x = l.find((y) => y.id === e.id);
  // Terminat între timp, cu foaia lui deschisă: „mai e” pleacă totuși, iar pe hartă revine doar dacă îl întoarce serverul.
  if (!x) return maiE && e.trimis ? [{ ...e, gata: true, vot: { maiE, la: Date.now() } }, ...l] : l;
  return l.map((y) => (y === x ? cuRaspuns(x, maiE) : y));
});
function cuRaspuns(e: Eveniment, maiE: boolean): Eveniment {
  if (doarAici(e)) return { ...e, da: e.da + (maiE ? 1 : 0), nu: e.nu + (maiE ? 0 : 1), confirmat: maiE ? Date.now() : e.confirmat, gata: !maiE };
  // Nu a plecat niciodată și nu mai e adevărat: nu are de ce să mai plece.
  if (!maiE && !e.trimis && !e.incercat) { const { coada: _, ...r } = e; return { ...r, gata: true }; }
  const la = Math.max(Date.now(), (e.vot?.la ?? 0) + 1), { ascuns: _, refuz, ...r } = e;
  return cuVot({ ...r, ...(refuz && !e.trimis ? { refuz } : {}), vot: { maiE, la }, ...(maiE ? {} : { ascuns: Math.max(la, e.confirmat) }) });
}
const cuVot = (e: Eveniment): Eveniment => (e.vot?.maiE ? { ...e, confirmat: Math.max(e.confirmat, e.vot.la), da: Math.max(1, e.da) } : e);

/** Dacă serverul îl are sau s-ar putea să-l aibă, ține minte să i-o spună și lui. */
export const sterge = (id: string) => modifica(id, (e) => { const { coada: _, vot: __, ...r } = e; return e.trimis || e.incercat ? { ...r, sters: true } : null; });
/** Un raport făcut cu v3–v9. Dacă l-ai confirmat între timp, pleacă și confirmarea, altfel ar putea fi deja expirat. */
export const trimiteLaToti = (id: string) => modifica(id, (e) => (!doarAici(e) || e.refuz ? e : { ...e, nota: curat(e.nota), meu: true, coada: true, ...(e.confirmat > e.creat ? { vot: { maiE: true, la: e.confirmat } } : {}) }));

// ---------- schimbul cu serverul (src/sincronizare.ts) ----------
const CATE = 50;
export interface Trimise {
  rapoarte: Pick<Eveniment, "id" | "tip" | "lon" | "lat" | "nota" | "creat">[];
  voturi: { id: string; maiE: boolean; la: number }[];
  sterse: string[];
}
export interface Raspuns { ora: number | null; baza: string; seq: number; capat: boolean; mai: boolean; refuzate: { id: string; motiv: Refuz }[]; rapoarte: Eveniment[] }

/**
 * Ce e de trimis acum, cel mult 50 din fiecare, cele vechi întâi. `fara`: ce a amânat serverul la sincronizarea asta.
 * Un id stă într-o singură listă: răspunsul la un raport pleacă abia după ce serverul are raportul.
 */
export async function iaCoada(fara: ReadonlySet<string>): Promise<Trimise> {
  let t!: Trimise;
  await cutie.schimba((l) => {
    const bune = l.filter((e) => !fara.has(e.id)).reverse(), rapoarte = bune.filter((e) => e.coada).slice(0, CATE), noi = new Set(rapoarte.filter((e) => !e.incercat));
    t = {
      rapoarte: rapoarte.map(({ id, tip, lon, lat, nota, creat }) => ({ id, tip, lon, lat, nota, creat })),
      voturi: bune.flatMap((e) => (e.vot && e.trimis ? { id: e.id, ...e.vot } : [])).slice(0, CATE),
      sterse: bune.filter((e) => e.sters).slice(0, CATE).map((e) => e.id),
    };
    // Pe disc înainte să plece: dacă aplicația se oprește acum, o ștergere de mai târziu trebuie să ajungă și la server.
    return noi.size ? l.map((e) => (noi.has(e) ? { ...e, incercat: true } : e)) : l;
  });
  return t;
}

const nr = (v: unknown, a: number, b: number): v is number => typeof v === "number" && v >= a && v <= b;
const ID = /^[\w-]{1,64}$/;
/** Răspunsul, trecut prin sită: elementele stricate cad, iar dacă nu e deloc un răspuns de-al nostru (pagina unui Wi-Fi), null. */
export function citesteRaspuns(j: unknown): Raspuns | null {
  const r = j as Record<keyof Raspuns, unknown> | null;
  if (!r || typeof r !== "object" || typeof r.baza !== "string" || !Number.isSafeInteger(r.seq) || !Array.isArray(r.refuzate) || !Array.isArray(r.rapoarte)) return null;
  return {
    ora: nr(r.ora, 1, 1e15) ? r.ora : null, baza: r.baza, seq: r.seq as number, capat: r.capat === true, mai: r.mai === true,
    refuzate: (r.refuzate as (Raspuns["refuzate"][number] | null)[]).flatMap((x) => (typeof x?.id === "string" && ["limita", "gresit", "blocat"].includes(x.motiv) ? { id: x.id, motiv: x.motiv } : [])),
    rapoarte: (r.rapoarte as (Eveniment | null)[]).flatMap((x) => {
      if (!x || typeof x.id !== "string" || !ID.test(x.id) || !eTip(x.tip) || !nr(x.lon, 20, 30) || !nr(x.lat, 43.5, 48.5) || typeof x.nota !== "string") return [];
      if (![x.creat, x.confirmat, x.da, x.nu].every((v) => nr(v, 0, 1e15))) return [];
      return { id: x.id, tip: x.tip, lon: x.lon, lat: x.lat, nota: curat(x.nota), creat: x.creat, confirmat: x.confirmat, da: x.da, nu: x.nu, gata: x.gata === true, trimis: true, meu: x.meu === true };
    }),
  };
}

/** Pune răspunsul peste listă, dintr-o singură scriere. Ce s-a schimbat pe telefon cât cererea era pe drum rămâne la rând. */
export async function aplica(t: Trimise, r: Raspuns): Promise<boolean> {
  const refuz = new Map(r.refuzate.map((x) => [x.id, x.motiv])), venite = new Map(r.rapoarte.map((e) => [e.id, e]));
  const rapoarte = new Set(t.rapoarte.map((e) => e.id)), voturi = new Map(t.voturi.map((v) => [v.id, v.la])), sterse = new Set(t.sterse);
  const azi = Date.now(), semn = (l: readonly Eveniment[]) => JSON.stringify(vizibile(l, azi).map((e) => [e.id, e.tip, e.lon, e.lat, e.nota, e.confirmat, e.da, e.nu, eMeu(e)]).sort());
  const inainte = semn(await cutie.lista());
  if (r.ora) { decalaj = r.ora - azi; localStorage.setItem("decalaj", String(decalaj)); }
  let schimbat = false;
  await cutie.schimba((l) => {
    const n: Eveniment[] = [];
    for (const e of l) {
      const x = { ...e }, motiv = refuz.get(e.id), v = venite.get(e.id);
      if (sterse.has(e.id) && motiv !== "limita") continue;
      venite.delete(e.id);
      if (rapoarte.has(e.id)) {
        delete x.incercat; delete x.refuz;
        if (motiv) { x.refuz = motiv; if (x.sters) continue; } else x.trimis = true;
        if (motiv !== "limita") delete x.coada;
        if (motiv && motiv !== "limita") { delete x.vot; if (x.ascuns) { delete x.ascuns; x.gata = true; } }
      } else if (r.capat && x.trimis) x.neconfirmat = true;
      if (voturi.has(e.id) && x.vot?.la === voturi.get(e.id)) {
        delete x.refuz;
        if (motiv) x.refuz = motiv;
        if (motiv !== "limita") delete x.vot;
      }
      n.push(v ? imbina(x, v, azi) : x);
    }
    for (const v of venite.values()) if (!v.gata && (!sterse.has(v.id) || refuz.has(v.id))) n.push(v);
    // Lista de la capăt s-a terminat: ce nu a apărut în ea nu mai e pe server. Restul: terminate sau expirate de mult.
    const rest = n.filter((e) => !(e.neconfirmat && !r.mai) && !(e.trimis && !e.vot && !e.sters && ((e.gata && !e.ascuns) || (eTip(e.tip) && !eActiv(e, azi) && azi - Math.max(e.confirmat, e.ascuns ?? 0) > 90 * ZI))));
    schimbat = inainte !== semn(rest);
    // După o listă de la capăt scriem oricum: fișierul lipsă înseamnă că trebuie cerută iar.
    return r.capat || JSON.stringify(l) !== JSON.stringify(rest) ? rest : l;
  });
  return schimbat;
}
function imbina(x: Eveniment, v: Eveniment, azi: number): Eveniment {
  // Timpii raportului tău rămân pe ceasul tău, chiar dacă merge greșit. Peste 25 de zile diferența poate veni și din tăierea făcută de server.
  const ceas = v.meu && azi - x.creat < 25 * ZI ? x.creat - v.creat : 0;
  const n: Eveniment = { ...x, ...v, creat: v.creat + ceas, confirmat: v.confirmat + ceas };
  delete n.coada; delete n.incercat; delete n.neconfirmat;
  // `nu` = 0 după ce serverul are „nu mai e”-ul tău înseamnă că cineva l-a confirmat după tine, oricum ar merge ceasul telefonului.
  if (n.ascuns && !n.vot && ((!n.nu && !n.refuz) || n.confirmat > n.ascuns)) delete n.ascuns;
  return cuVot(n);
}

export function acum(t: number, azi = Date.now()): string {
  const min = Math.round((azi - t) / 60000);
  if (min < 2) return "acum";
  if (min < 60) return `acum ${min} ${min < 20 ? "" : "de "}min`;
  const o = Math.round(min / 60);
  if (o < 24) return o === 1 ? "acum o oră" : `acum ${o} ${o < 20 ? "" : "de "}ore`;
  const z = Math.round(o / 24);
  return z === 1 ? "ieri" : `acum ${z} ${z < 20 ? "" : "de "}zile`;
}

export const PE_TRASEU = 60;
/** O trecere a traseului pe lângă un eveniment, la `la` metri de start. Pe dus-întors, același eveniment apare de două ori. */
export interface Trecere { cheie: string; e: Eveniment; la: number }

/** Aceeași regulă ca în native/Apropiere.java. */
export function treceri(puncte: readonly Punct[], dist: readonly number[], l: readonly Eveniment[]): Trecere[] {
  const r: Trecere[] = [];
  for (const e of l) {
    let min = Infinity, la = 0, k = 0;
    const inchide = () => { if (min < Infinity) r.push({ cheie: `${e.id}#${k++}`, e, la }); min = Infinity; };
    for (let i = 0; i < puncte.length - 1; i++) {
      const { t, d } = peSegment(e.lon, e.lat, puncte[i]!, puncte[i + 1]!);
      if (d > PE_TRASEU) inchide(); else if (d < min) { min = d; la = dist[i]! + (dist[i + 1]! - dist[i]!) * t; }
    }
    inchide();
  }
  return r.sort((a, b) => a.la - b.la);
}
