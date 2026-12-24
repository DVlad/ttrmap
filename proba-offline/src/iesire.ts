import { metri, peSegment, type Punct } from "./geo";
import type { Segment } from "./graf";
import { cereLa, deTrimis, desface, desfaLinia, eSecret, idLoc, sigileaza } from "./loc";
import type { Raport } from "./raport";

// O ieșire de grup cu trasee de rezervă: ce au în comun aplicația și pagina din link. Înțelegerea cu serverul e în rapoarte/IESIRI.md.

export const SPORTURI = { drumetie: "Drumeție", alergare: "Alergare", bicicleta: "Bicicletă", schi: "Schi de tură", altceva: "Altceva" } as const;
export type Sport = keyof typeof SPORTURI;
export const LITERE = "ABC";
/** `cand`: când trecem pe el. `atentii`: ce era închis sau greu când l-a pus organizatorul; aplicația le caută din nou, pagina nu poate. */
export interface Plan { nume: string; cand: string; p: number[]; alt: number[]; lungime: number; urcare: number; minute: number; atentii: string[] }
export interface Iesire {
  v: 1; nume: string; sport: Sport; om: string; start: number;
  loc: { lon: number; lat: number }; unde: string; aduci: string; conduce: string; inchide: string;
  /** 0 = fără limită. */
  locuri: number;
  planuri: Plan[]; ales: number; anulata: boolean;
}
export const RASPUNSURI = { vin: "Vin", poate: "Poate", nu: "Nu vin" } as const;
export type Ce = keyof typeof RASPUNSURI;
/** `fost`: ce a spus după ieșire; lipsește până atunci. */
export interface Raspuns { nume: string; ce: Ce; fost?: boolean }
export interface RaspunsVenit extends Raspuns { om: string; nr: number }

const ZI = 86400000;
/** Cât mai rămâne pe server după ziua ei. */
export const pana = (d: Iesire) => d.start + 30 * ZI;
/** Trei planuri la atâtea puncte încap în cei 48 KB primiți de server. */
const PUNCTE = 600;

export function facePlan(nume: string, r: Raport, atentii: string[], cand = ""): Plan {
  const { p, alt } = deTrimis("", "", 0, r, PUNCTE);
  return { nume: nume.slice(0, 80), cand, p, alt, lungime: Math.round(r.lungime), urcare: Math.round(r.urcare), minute: Math.round(r.minute), atentii: atentii.slice(0, 4).map((x) => x.slice(0, 120)) };
}
export const puncteDin = (p: Plan): Punct[] => desfaLinia(p.p).map((q, i) => ({ ...q, ele: p.alt[i] ?? 0 }));

/** Cât din `a` trece la cel mult 30 m de `b`, între 0 și 1. După loc, nu după punctele rețelei: un traseu din GPX are altele. */
export function suprapus(a: readonly Punct[], b: readonly Punct[]): number {
  let tot = 0, la = 0;
  for (let i = 1; i < a.length; i++) {
    const p = a[i - 1]!, q = a[i]!, d = metri(p.lon, p.lat, q.lon, q.lat), lon = (p.lon + q.lon) / 2, lat = (p.lat + q.lat) / 2;
    tot += d;
    for (let k = 1; k < b.length; k++) if (peSegment(lon, lat, b[k - 1]!, b[k]!).d <= 30) { la += d; break; }
  }
  return tot ? la / tot : 1;
}
/** Rezerva care merge pe orice traseu: până la o parte din el și înapoi pe unde ai venit. */
export function intoarcere(s: Segment, dist: readonly number[], parte: number): Segment {
  const pana = dist[dist.length - 1]! * parte, i = Math.max(1, dist.findIndex((d) => d >= pana)), p = s.puncte.slice(0, i + 1), f = s.fel.slice(0, i);
  return { puncte: [...p, ...p.slice(0, -1).reverse()], fel: [...f, ...[...f].reverse()] };
}

const text = (x: unknown, max: number): x is string => typeof x === "string" && x.length <= max;
const numar = (x: unknown): x is number => typeof x === "number" && Number.isFinite(x);
const liniiBune = (p: unknown): p is Plan => {
  const x = p as Plan;
  return !!x && text(x.nume, 80) && text(x.cand, 200) && Array.isArray(x.p) && x.p.length >= 4 && x.p.length % 2 === 0 && x.p.every(numar) && Array.isArray(x.alt) && x.alt.length === x.p.length / 2 && x.alt.every(numar)
    && numar(x.lungime) && numar(x.urcare) && numar(x.minute) && Array.isArray(x.atentii) && x.atentii.every((a) => text(a, 200));
};
/** Oricine poate face un link, deci ce vine din el se verifică înainte să ajungă pe ecran. */
export function eIesire(x: unknown): x is Iesire {
  const d = x as Iesire;
  return !!d && d.v === 1 && text(d.nume, 80) && Object.hasOwn(SPORTURI, d.sport) && text(d.om, 40) && numar(d.start) && numar(d.loc?.lon) && numar(d.loc?.lat) && text(d.unde, 200) && text(d.aduci, 500) && text(d.conduce, 40) && text(d.inchide, 40)
    && numar(d.locuri) && Array.isArray(d.planuri) && d.planuri.length >= 1 && d.planuri.length <= 3 && d.planuri.every(liniiBune) && Number.isInteger(d.ales) && !!d.planuri[d.ales];
}
const eRaspuns = (x: unknown): x is Raspuns => { const r = x as Raspuns; return !!r && text(r.nume, 40) && Object.hasOwn(RASPUNSURI, r.ce) && (r.fost === undefined || typeof r.fost === "boolean"); };

export const cereIesire = (radacina: string, cale: "scrie" | "vezi" | "raspunde" | "scoate" | "chat", corp: object) => cereLa(radacina, `iesire/${cale}`, corp);
/** Un om nou în listă: numărul lui și codul cu care își poate schimba răspunsul. */
export const omNou = () => [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, "0")).join("");

export interface Vazuta { nr: number; d: Iesire | null; raspunsuri: RaspunsVenit[] }
/** `null`: nu există (încă) sau a expirat. */
export async function iaIesirea(radacina: string, secret: string, dupa: number): Promise<Vazuta | null> {
  const r = await cereIesire(radacina, "vezi", { id: await idLoc(secret), dupa });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`Serverul nu răspunde (${r.status}).`);
  const j = (await r.json()) as { nr: number; date: string | null; raspunsuri: { om: string; nr: number; date: string }[] };
  const d = j.date ? await desface<unknown>(secret, "iesire", j.date) : null;
  if (d && !eIesire(d)) throw new Error("Ieșirea e făcută cu o versiune mai nouă. Ia aplicația din nou.");
  // Un răspuns stricat nu trebuie să le ascundă pe celelalte.
  const l = await Promise.all(j.raspunsuri.map(async ({ om, nr, date }) => { try { const x = await desface<unknown>(secret, `raspuns:${om}`, date); return eRaspuns(x) ? { nume: x.nume, ce: x.ce, ...(x.fost === undefined ? {} : { fost: x.fost }), om, nr } : null; } catch { return null; } }));
  return { nr: j.nr, d: d as Iesire | null, raspunsuri: l.filter((x) => !!x) };
}
export const trimiteRaspunsul = async (radacina: string, secret: string, eu: { om: string; scriere: string; nr: number }, r: Raspuns) =>
  cereIesire(radacina, "raspunde", { id: await idLoc(secret), om: eu.om, scriere: eu.scriere, nr: eu.nr, date: await sigileaza(secret, `raspuns:${eu.om}`, { nume: r.nume, ce: r.ce, fost: r.fost }) });

export const candva = (t: number) => { const s = new Date(t).toLocaleString("ro-RO", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }); return s[0]!.toUpperCase() + s.slice(1); };
/** „3 vin, 1 poate”. */
export function numarati(l: readonly Raspuns[]): string {
  const n = (c: Ce) => l.filter((x) => x.ce === c).length, vin = n("vin"), poate = n("poate"), nu = n("nu");
  return [vin === 1 ? "1 vine" : `${vin} vin`, poate ? `${poate} poate` : "", nu === 1 ? "1 nu vine" : nu ? `${nu} nu vin` : ""].filter(Boolean).join(", ");
}
export const plina = (d: Iesire, l: readonly RaspunsVenit[], eu: string) => d.locuri > 0 && l.filter((x) => x.ce === "vin" && x.om !== eu).length >= d.locuri;

/** Un link lipit sau venit din pagină. Pagina adaugă omul și codul lui, ca să nu apară de două ori în listă. */
export function dinLink(s: string): { secret: string; om?: string; scriere?: string } | null {
  const m = /(?:iesire\.html#|iesire\/)([\w-]{22})(?:\/([0-9a-f]{32})\/([\w-]{44}))?(?![\w-])/.exec(s);
  return m && eSecret(m[1]!) ? { secret: m[1]!, ...(m[2] ? { om: m[2], scriere: m[3]! } : {}) } : null;
}
/** Ce s-a schimbat, într-o propoziție. */
export function schimbarea(a: Iesire, b: Iesire): string {
  if (b.anulata && !a.anulata) return `„${b.nume}” s-a anulat.`;
  if (a.ales !== b.ales) return `„${b.nume}”: trecem pe planul ${LITERE[b.ales]}, ${b.planuri[b.ales]!.nume}.`;
  if (a.start !== b.start) return `„${b.nume}” s-a mutat: ${candva(b.start)}.`;
  return `„${b.nume}” s-a schimbat. Uită-te din nou.`;
}
