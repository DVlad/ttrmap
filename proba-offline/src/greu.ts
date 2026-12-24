import { Capacitor } from "@capacitor/core";
import { azimut, metri, peSegment, type Punct } from "./geo";

/**
 * Ce e periculos pe poteci. `dificil.json` vine din OpenStreetMap (date/greu.py) și e în aplicație. `inchideri.json` e ținut de mână,
 * după anunțurile Salvamont (date/inchideri.py), și se ia din nou de pe site când e semnal.
 */
/** `q`: diferențe între puncte, (1e-5 grade, 1e-5 grade). `g`: gradul SAC, 1-6. `a`: vezi AJUTOARE. `f`: gradul de via ferrata. */
export interface LinieGrea { q: number[]; g?: number; a?: number; f?: string }
export interface Inchidere {
  nume: string;
  /** Lunile în care e închis, în fiecare an. Fără `luni`, e închis de la `de` până se anunță altceva. */
  luni?: number[]; de?: string;
  /** A fost închis în alte ierni, dar pentru asta nu e un anunț. Se ocolește la fel. */
  deobicei?: boolean;
  text: string; sursa: string; adresa: string; verificat: string; q: number[];
}
export interface Dificil { v: string; linii: LinieGrea[] }
/** `atentii`: de spus pe traseu, dar nu închise sigur, deci nu se ocolesc. Fișierele mai vechi nu le au. */
export interface Inchideri { v: string; linii: Inchidere[]; atentii?: Inchidere[] }

export const LANT = 1, SCARA = 2, FERATA = 4;
/** De la gradul acesta te ajuți de mâini, iar o alunecare e periculoasă. */
export const GREU = 4;
export const GRADE = ["", "ușoară", "de munte", "de munte, cu porțiuni expuse", "alpină, cu locuri unde te ții cu mâinile", "alpină grea, expusă", "alpină foarte grea, foarte expusă"] as const;

/** Lunile în care sus e zăpadă: noiembrie-mai. */
export const eIarna = (zi: Date, lat = 45) => { const l = (zi.getMonth() + (lat < 0 ? 6 : 0)) % 12; return l >= 10 || l <= 4; };
/** Azi e închis? O închidere de iarnă ține în lunile ei, în fiecare an. */
export function inchisAcum(i: Inchidere, zi: Date): boolean {
  if (i.luni) return i.luni.includes(zi.getMonth() + 1);
  return !i.de || zi.getTime() >= Date.parse(i.de);
}

type Linie<T> = { puncte: Punct[]; date: T };
export function desfa(q: readonly number[]): Punct[] {
  const r: Punct[] = [];
  let lon = 0, lat = 0;
  for (let i = 0; i < q.length; i += 2) { lon += q[i]!; lat += q[i + 1]!; r.push({ lon: lon / 1e5, lat: lat / 1e5, ele: 0 }); }
  return r;
}

const CELULA = 0.002, APROAPE = 14;
/** Liniile dintr-un set, căutate după loc. */
class Grila<T extends LinieGrea | Inchidere> {
  private celule = new Map<number, number[]>();
  readonly linii: Linie<T>[];
  constructor(date: readonly T[]) {
    this.linii = date.map((d) => ({ puncte: desfa(d.q), date: d }));
    this.linii.forEach(({ puncte: p }, l) => {
      for (let i = 0; i < p.length - 1; i++) {
        const a = p[i]!, b = p[i + 1]!, x0 = Math.floor(Math.min(a.lon, b.lon) / CELULA), x1 = Math.floor(Math.max(a.lon, b.lon) / CELULA), y0 = Math.floor(Math.min(a.lat, b.lat) / CELULA), y1 = Math.floor(Math.max(a.lat, b.lat) / CELULA);
        for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) { const k = x * 100000 + y, c = this.celule.get(k); if (c) c.push(l, i); else this.celule.set(k, [l, i]); }
      }
    });
  }
  /** Liniile care merg pe lângă bucata a-b, nu doar o taie. */
  peste(a: Punct, b: Punct): Set<number> {
    const lon = (a.lon + b.lon) / 2, lat = (a.lat + b.lat) / 2, o = new Set<number>(), sens = azimut(a, b);
    const X = Math.floor(lon / CELULA), Y = Math.floor(lat / CELULA);
    for (let x = X - 1; x <= X + 1; x++) for (let y = Y - 1; y <= Y + 1; y++) {
      const c = this.celule.get(x * 100000 + y);
      if (c) for (let k = 0; k < c.length; k += 2) {
        if (o.has(c[k]!)) continue;
        const p = this.linii[c[k]!]!.puncte, A = p[c[k + 1]!]!, B = p[c[k + 1]! + 1]!;
        if (peSegment(lon, lat, A, B).d > APROAPE) continue;
        const u = Math.abs(azimut(A, B) - sens) % 180;
        if (Math.min(u, 180 - u) < 45) o.add(c[k]!);
      }
    }
    return o;
  }
}

/** O bucată din traseu, în metri de la pornire. */
export interface Bucata { de: number; pana: number }
export interface Pericole {
  inchise: { ce: Inchidere; acum: boolean; bucati: Bucata[] }[];
  atentii: { ce: Inchidere; bucati: Bucata[] }[];
  lanturi: Bucata[]; scari: Bucata[]; ferate: Bucata[];
  /** Metri pe fiecare grad SAC; 0 = nu se știe. */
  peGrad: number[]; celMaiGreu: { grad: number; bucati: Bucata[] } | null;
}
const lung = (b: readonly Bucata[]) => b.reduce((s, x) => s + x.pana - x.de, 0);

export class Greu {
  private dificil: Grila<LinieGrea>; private inchideri: Grila<Inchidere>; private atentii: Grila<Inchidere>;
  constructor(d: Dificil, readonly i: Inchideri, private zi = () => new Date()) { this.dificil = new Grila(d.linii); this.inchideri = new Grila(i.linii); this.atentii = new Grila(i.atentii ?? []); }

  /** Liniile închise azi, pentru desenul de pe hartă. */
  inchise(): Linie<Inchidere>[] { return this.inchideri.linii.filter((l) => inchisAcum(l.date, this.zi())); }
  /** Ce ocolește calculul drumului: întâi ce e închis azi, apoi ce e greu. */
  deOcolit(): { inchise: Linie<Inchidere>[]; grele: Linie<LinieGrea>[]; expuse: Linie<LinieGrea>[]; extreme: Linie<LinieGrea>[] } {
    const l = this.dificil.linii;
    return { inchise: this.inchise(), grele: l.filter(({ date: d }) => d.a || (d.g ?? 0) >= GREU), expuse: l.filter(({ date: d }) => d.g === 5), extreme: l.filter(({ date: d }) => d.g === 6 || (d.a ?? 0) & FERATA) };
  }

  peTraseu(puncte: readonly Punct[], dist: readonly number[]): Pericole {
    type Gasite = Map<string, { ce: Inchidere; b: Bucata[] }>;
    const inchise: Gasite = new Map(), atentii: Gasite = new Map(), lanturi: Bucata[] = [], scari: Bucata[] = [], ferate: Bucata[] = [], grade: Bucata[][] = Array.from({ length: 7 }, () => []);
    const pune = (l: Bucata[], de: number, pana: number) => { const u = l[l.length - 1]; if (u && de - u.pana < 40) u.pana = pana; else l.push({ de, pana }); };
    for (let i = 0; i < puncte.length - 1; i++) {
      const a = puncte[i]!, b = puncte[i + 1]!, de = dist[i]!, pana = dist[i + 1]!;
      if (pana <= de) continue;
      for (const [grila, o] of [[this.inchideri, inchise], [this.atentii, atentii]] as const) for (const k of grila.peste(a, b)) {
        const ce = grila.linii[k]!.date;
        let l = o.get(ce.nume);
        if (!l) o.set(ce.nume, (l = { ce, b: [] }));
        if (l.b[l.b.length - 1]?.pana !== pana) pune(l.b, de, pana);
      }
      let g = 0, aj = 0;
      for (const k of this.dificil.peste(a, b)) { const d = this.dificil.linii[k]!.date; g = Math.max(g, d.g ?? 0); aj |= d.a ?? 0; }
      if (aj & LANT) pune(lanturi, de, pana);
      if (aj & SCARA) pune(scari, de, pana);
      if (aj & FERATA) pune(ferate, de, pana);
      const l = grade[g]!, u = l[l.length - 1];
      if (u && u.pana === de) u.pana = pana; else l.push({ de, pana });
    }
    const zi = this.zi();
    let grad = 6;
    while (grad && lung(grade[grad]!) <= 20) grad--;
    // Câțiva metri înseamnă doar că traseul atinge capătul unei porțiuni închise.
    const lungi = (g: Gasite) => [...g.values()].map(({ ce, b }) => ({ ce, bucati: b.filter((x) => x.pana - x.de > 60) })).filter((x) => x.bucati.length);
    return {
      inchise: lungi(inchise).map((x) => ({ ...x, acum: inchisAcum(x.ce, zi) })),
      atentii: lungi(atentii).filter((x) => inchisAcum(x.ce, zi)),
      lanturi, scari, ferate, peGrad: grade.map(lung),
      celMaiGreu: grad > 0 ? { grad, bucati: grade[grad]!.filter((x) => x.pana - x.de > 5).reduce<Bucata[]>((o, x) => { pune(o, x.de, x.pana); return o; }, []) } : null,
    };
  }
}

/** Puncte la cel mult `pas` metri pe linie, cu direcția ei. */
export function* esantion(p: readonly Punct[], pas: number): Generator<{ lon: number; lat: number; sens: number }> {
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i]!, b = p[i + 1]!, n = Math.max(1, Math.ceil(metri(a.lon, a.lat, b.lon, b.lat) / pas)), sens = azimut(a, b);
    for (let k = 0; k < n; k++) { const t = (k + 0.5) / n; yield { lon: a.lon + (b.lon - a.lon) * t, lat: a.lat + (b.lat - a.lat) * t, sens }; }
  }
}

const CHEIE = "inchideri";
const bune = (x: unknown): x is Inchideri => !!x && typeof (x as Inchideri).v === "string" && Array.isArray((x as Inchideri).linii) && (x as Inchideri).linii.every((l) => Array.isArray(l.q) && typeof l.nume === "string" && typeof l.adresa === "string");
/** Ce e pe telefon: lista venită cu aplicația sau una mai nouă, luată de pe site. */
export async function citesteGreu(deAfara: readonly LinieGrea[] = []): Promise<Greu> {
  const ia = async <T>(n: string) => { const r = await fetch(`./${n}.json`); if (!r.ok) throw new Error(`Nu pot citi ${n}.json.`); return (await r.json()) as T; };
  const [ro, i] = await Promise.all([ia<Dificil>("dificil"), ia<Inchideri>("inchideri")]), d = { ...ro, linii: [...ro.linii, ...deAfara] };
  try { const n: unknown = JSON.parse(localStorage.getItem(CHEIE) ?? "null"); if (bune(n) && n.v > i.v) return new Greu(d, n); } catch { /* copie stricată: rămâne cea din aplicație */ }
  return new Greu(d, i);
}
/** Caută pe site o listă mai nouă. `true` dacă a găsit. */
export async function inchideriNoi(acum: string): Promise<boolean> {
  const r = await fetch(Capacitor.isNativePlatform() ? "https://harta.ttr.quest/inchideri.json" : "./inchideri.json", { cache: "no-cache", signal: AbortSignal.timeout(15000) });
  if (!r.ok) return false;
  const n: unknown = await r.json();
  if (!bune(n) || n.v <= acum) return false;
  localStorage.setItem(CHEIE, JSON.stringify(n));
  return true;
}
