import { azimut, intre, metri, peSegment, type Punct } from "./geo";
import { esantion } from "./greu";

/** Felul drumului, în ordinea din date/graf.py. `LIBER` e linia dreaptă trasă de om, în afara rețelei. */
export const FEL = ["Potecă", "Drum forestier", "Drum", "Șosea", "Linie dreaptă"] as const;
export const LIBER = 4;

export interface Preferinte { mod: "poteci" | "usor" | "scurt"; faraSosele: boolean;
  /** Drumul de vară, de privit: nu ocolește ce e închis azi, nici potecile nemarcate de sus pentru că e iarnă. Ce e extrem se ocolește la fel. */
  siInchise?: boolean }
/** `fel[i]` e felul bucății dintre punctele i și i+1. */
export interface Segment { puncte: Punct[]; fel: number[] }
/** Un loc de pe rețea: muchia, bucata dintre punctele i și i+1, și cât din ea. */
export interface Loc { muchie: number; i: number; t: number; punct: Punct; distanta: number }

/** O intersecție și drumurile care pleacă din ea: `punct` e la 25 m pe ramură, `din` e nodul. */
export interface Rascruce { punct: Punct; ramuri: { din: Punct; punct: Punct; fel: number }[] }

const CELULA = 0.003;
// Cât „costă” un minut pe fiecare fel de drum, față de un minut pe potecă.
const PENALIZARE = { poteci: [1, 1.35, 2, 4], usor: [1, 1.05, 1.2, 1.8], scurt: [1, 1, 1, 1] } as const;

/** Latura celulelor în care căutăm aceeași intersecție în rețeaua vecină, în 1e-6 grade: peste 2 m. */
const LEGATURA = 40;

/** De câte ori mai scump e un drum închis azi: se ia doar dacă altul nu există. Și de câte ori, la „Mai ușor”, unul cu lanțuri sau expus. */
const INCHIS = 25, GREA = 5;
/** În orice fel de drum: gradul 5 se ia doar dacă scurtează mult, iar gradul 6 și via ferrata sunt mai rele decât o potecă închisă. */
const EXPUSA = 4, EXTREMA = 60;
/** Potecile fără marcaj pot fi văi de abrupt. Drumul găsit singur le ia doar dacă scurtează mult, iar iarna, sus, unde curg avalanșele, aproape deloc. */
const NEMARCATA = 1.6, NEMARCATA_IARNA = 20, SUS = 1500;
/** Porțiunile de ocolit, din greu.ts. */
export interface DeOcolit { inchise: { puncte: Punct[] }[]; grele: { puncte: Punct[] }[]; expuse?: { puncte: Punct[] }[]; extreme?: { puncte: Punct[] }[]; marcata?: (lon: number, lat: number) => boolean; iarna?: boolean }

/** Un fișier făcut de date/graf.py. */
function citeste(date: ArrayBuffer) {
  const semn = new TextDecoder().decode(new Uint8Array(date, 0, 128));
  if (!semn.startsWith("TTRG")) throw new Error("Rețeaua de poteci e stricată.");
  const cap = JSON.parse(semn.slice(4)) as { noduri: number; muchii: number; puncte: number; /** Peste 3.276 m altitudinea nu încape în 16 biți, deci fișierul o ține împărțită. */ pas?: number };
  let o = 128;
  const ia = <T>(C: new (b: ArrayBuffer, o: number, n: number) => T, n: number, oct: number) => { const r = new C(date, o, n); o += n * oct; return r; };
  return {
    noduri: cap.noduri, a: ia(Uint32Array, cap.muchii, 4), b: ia(Uint32Array, cap.muchii, 4), start: ia(Uint32Array, cap.muchii + 1, 4),
    lon: ia(Int32Array, cap.puncte, 4), lat: ia(Int32Array, cap.puncte, 4), ele: Int32Array.from(ia(Int16Array, cap.puncte, 2), (v) => v * (cap.pas ?? 1)), fel: ia(Uint8Array, cap.muchii, 1),
  };
}

export class Graf {
  private a: Uint32Array; private b: Uint32Array; private start: Uint32Array;
  private lon: Int32Array; private lat: Int32Array; private ele: Int32Array; private fel: Uint8Array;
  private lung: Float32Array;
  /** Vecinii nodului n: `vecini[capat[n]..capat[n+1]]`, fiecare muchie*2 + (1 dacă o parcurgem invers). */
  private capat: Uint32Array; private vecini: Uint32Array;
  private grila = new Map<number, number[]>();
  private costuri = new Map<string, { dus: Float32Array; intors: Float32Array; minim: number }>();
  private nodLoc: Uint32Array;
  /** Pe muchie: 1 = închisă azi, 2 = grea, 4 = potecă fără marcaj, 8 = la fel, sus și iarna, 16 = expusă, 32 = extremă. */
  private semne: Uint8Array;
  /** Pentru fiecare nod, bucata de rețea din care face parte: între două bucăți nu e drum. */
  private insula: Uint32Array | null = null;

  /** Mai multe fișiere devin o singură rețea: masivele vecine se suprapun, iar intersecțiile comune le leagă. */
  constructor(...date: ArrayBuffer[]) {
    const cap = { noduri: 0, muchii: 0, puncte: 0 }, parti = date.map((d) => citeste(d));
    for (const p of parti) { cap.muchii += p.a.length; cap.puncte += p.lon.length; }
    this.a = new Uint32Array(cap.muchii); this.b = new Uint32Array(cap.muchii); this.start = new Uint32Array(cap.muchii + 1);
    this.lon = new Int32Array(cap.puncte); this.lat = new Int32Array(cap.puncte); this.ele = new Int32Array(cap.puncte); this.fel = new Uint8Array(cap.muchii);
    const locuri = new Map<number, number[]>();
    let m0 = 0, p0 = 0;
    for (const p of parti) {
      this.lon.set(p.lon, p0); this.lat.set(p.lat, p0); this.ele.set(p.ele, p0); this.fel.set(p.fel, m0);
      for (let i = 0; i < p.start.length; i++) this.start[m0 + i] = p.start[i]! + p0;
      const nou = new Int32Array(p.noduri).fill(-1), noi: [number, number, number][] = [];
      const nod = (n: number, i: number) => {
        if (nou[n]! >= 0) return nou[n]!;
        const lon = p.lon[i]!, lat = p.lat[i]!, x = Math.floor(lon / LEGATURA), y = Math.floor(lat / LEGATURA);
        // Rețelele au fost tăiate separat, deci aceeași intersecție poate diferi cu câțiva decimetri.
        let bun = -1, d = 2;
        if (m0) for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) {
          const l = locuri.get((x + u) * 1e7 + y + v);
          if (l) for (let k = 0; k < l.length; k += 3) { const e = metri(lon / 1e6, lat / 1e6, l[k + 1]! / 1e6, l[k + 2]! / 1e6); if (e < d) { d = e; bun = l[k]!; } }
        }
        if (bun < 0) { bun = cap.noduri++; noi.push([bun, lon, lat]); }
        return (nou[n] = bun);
      };
      for (let m = 0; m < p.a.length; m++) { this.a[m0 + m] = nod(p.a[m]!, p.start[m]!); this.b[m0 + m] = nod(p.b[m]!, p.start[m + 1]! - 1); }
      if (parti.length > 1) for (const [n, lon, lat] of noi) {
        const k = Math.floor(lon / LEGATURA) * 1e7 + Math.floor(lat / LEGATURA), l = locuri.get(k);
        if (l) l.push(n, lon, lat); else locuri.set(k, [n, lon, lat]);
      }
      m0 += p.a.length; p0 += p.lon.length;
    }
    this.lung = new Float32Array(cap.muchii); this.semne = new Uint8Array(cap.muchii);
    this.nodLoc = new Uint32Array(cap.noduri);
    this.capat = new Uint32Array(cap.noduri + 1);
    for (let m = 0; m < cap.muchii; m++) {
      const s = this.start[m]!, f = this.start[m + 1]! - 1;
      for (let i = s; i <= f; i++) {
        if (i < f) this.lung[m]! += this.pas(i);
        const c = this.celula(this.lon[i]! / 1e6, this.lat[i]! / 1e6);
        const l = this.grila.get(c);
        // Bucata i..i+1 are cel mult 30 m, deci ajunge să o ținem în celula primului ei punct.
        if (i < f) { if (l) l.push(m, i); else this.grila.set(c, [m, i]); }
      }
      this.nodLoc[this.a[m]!] = s; this.nodLoc[this.b[m]!] = f;
      this.capat[this.a[m]! + 1]!++; this.capat[this.b[m]! + 1]!++;
    }
    for (let n = 0; n < cap.noduri; n++) this.capat[n + 1]! += this.capat[n]!;
    this.vecini = new Uint32Array(cap.muchii * 2);
    const loc = this.capat.slice();
    for (let m = 0; m < cap.muchii; m++) { this.vecini[loc[this.a[m]!]!++] = m * 2; this.vecini[loc[this.b[m]!]!++] = m * 2 + 1; }
  }

  private celula(lon: number, lat: number) { return Math.floor(lon / CELULA) * 100000 + Math.floor(lat / CELULA); }
  private p(i: number): Punct { return { lon: this.lon[i]! / 1e6, lat: this.lat[i]! / 1e6, ele: this.ele[i]! / 10 }; }
  private pas(i: number) { return metri(this.lon[i]! / 1e6, this.lat[i]! / 1e6, this.lon[i + 1]! / 1e6, this.lat[i + 1]! / 1e6); }

  /** Cel mai apropiat loc de pe rețea, la cel mult `maxim` metri. */
  prinde(lon: number, lat: number, maxim = 250): Loc | null {
    let bun: Loc | null = null;
    this.injur(lon, lat, maxim, (l) => { if (!bun || l.distanta < bun.distanta) bun = l; });
    return bun;
  }
  private injur(lon: number, lat: number, maxim: number, f: (l: Loc) => void) {
    // Bucățile stau în celula primului lor punct și au cel mult 30 m.
    const dy = (maxim + 32) / 111000, dx = dy / Math.cos((lat * Math.PI) / 180), f0 = (v: number) => Math.floor(v / CELULA);
    for (let x = f0(lon - dx); x <= f0(lon + dx); x++) for (let y = f0(lat - dy); y <= f0(lat + dy); y++) {
      const l = this.grila.get(x * 100000 + y);
      if (!l) continue;
      for (let k = 0; k < l.length; k += 2) {
        const i = l[k + 1]!, A = this.p(i), B = this.p(i + 1), { t, d } = peSegment(lon, lat, A, B);
        if (d <= maxim) f({ muchie: l[k]!, i, t, punct: intre(A, B, t), distanta: d });
      }
    }
  }

  private insule(): Uint32Array {
    if (this.insula) return this.insula;
    const p = Uint32Array.from({ length: this.nodLoc.length }, (_, i) => i);
    const cap = (n: number) => { while (p[n] !== n) { p[n] = p[p[n]!]!; n = p[n]!; } return n; };
    for (let m = 0; m < this.a.length; m++) { const x = cap(this.a[m]!), y = cap(this.b[m]!); if (x !== y) p[x] = y; }
    for (let n = 0; n < p.length; n++) p[n] = cap(n);
    return (this.insula = p);
  }

  /** Ca `prinde`, dar câte un loc pentru fiecare bucată de rețea din jur. */
  prindeToate(lon: number, lat: number, maxim: number): Map<number, Loc> {
    const o = new Map<number, Loc>(), insula = this.insule();
    this.injur(lon, lat, maxim, (l) => { const k = insula[this.a[l.muchie]!]!, v = o.get(k); if (!v || l.distanta < v.distanta) o.set(k, l); });
    return o;
  }

  /** Felul drumului de lângă un loc, sau `LIBER` dacă nu e niciunul la `maxim` metri. */
  felul(lon: number, lat: number, maxim: number): number { const l = this.prinde(lon, lat, maxim); return l ? this.fel[l.muchie]! : LIBER; }

  /** Intersecțiile din locurile cerute, cu cel puțin trei ramuri. Capetele moarte sub 15 m nu se pun. */
  rascruci(vrea: (lon: number, lat: number) => boolean, cat = 25): Rascruce[] {
    const o: Rascruce[] = [];
    for (let n = 0; n < this.nodLoc.length; n++) {
      if (this.capat[n + 1]! - this.capat[n]! < 3) continue;
      const din = this.p(this.nodLoc[n]!), ramuri: Rascruce["ramuri"] = [];
      if (!vrea(din.lon, din.lat)) continue;
      for (let k = this.capat[n]!; k < this.capat[n + 1]!; k++) {
        const e = this.vecini[k]!, m = e >> 1, s = this.start[m]!, f = this.start[m + 1]! - 1, invers = (e & 1) === 1, alt = invers ? this.a[m]! : this.b[m]!;
        if (this.lung[m]! < 15 && this.capat[alt + 1]! - this.capat[alt]! === 1) continue;
        let i = invers ? f : s, d = 0, q = this.p(i);
        while (invers ? i > s : i < f) {
          const j = invers ? i - 1 : i + 1, l = this.pas(Math.min(i, j));
          if (d + l >= cat) { q = intre(this.p(i), this.p(j), (cat - d) / l); break; }
          d += l; i = j; q = this.p(i);
        }
        ramuri.push({ din, punct: q, fel: this.fel[m]! });
      }
      if (ramuri.length > 2) o.push({ punct: din, ramuri });
    }
    return o;
  }

  /** Pune pe rețea ce e de ocolit. O muchie e atinsă dacă jumătate din ea merge pe lângă linie, în aceeași direcție. */
  noteaza(d: DeOcolit) {
    this.semne.fill(0); this.costuri.clear();
    for (const [semn, linii] of [[1, d.inchise], [2, d.grele], [16, d.expuse ?? []], [32, d.extreme ?? []]] as const) {
      const pe = new Map<number, Set<number>>();
      for (const l of linii) for (const q of esantion(l.puncte, 12)) this.injur(q.lon, q.lat, 12, (x) => {
        // Străzile și șoselele nu se închid odată cu poteca.
        if (this.fel[x.muchie]! >= 2) return;
        const u = Math.abs(azimut(this.p(x.i), this.p(x.i + 1)) - q.sens) % 180;
        if (Math.min(u, 180 - u) > 45) return;
        let s = pe.get(x.muchie);
        if (!s) pe.set(x.muchie, (s = new Set()));
        s.add(x.i);
      });
      for (const [m, s] of pe) { let atins = 0; for (const i of s) atins += this.pas(i); if (atins > this.lung[m]! / 2) this.semne[m]! |= semn; }
    }
    if (d.marcata) for (let m = 0; m < this.a.length; m++) {
      if (this.fel[m] !== 0) continue;
      const i = (this.start[m]! + this.start[m + 1]! - 1) >> 1;
      if (!d.marcata((this.lon[i]! + this.lon[i + 1]!) / 2e6, (this.lat[i]! + this.lat[i + 1]!) / 2e6)) this.semne[m]! |= d.iarna && this.ele[i]! / 10 > SUS ? 8 : 4;
    }
  }

  private cost(pref: Preferinte) {
    const cheie = `${pref.mod}${pref.faraSosele}${!!pref.siInchise}`;
    const gata = this.costuri.get(cheie);
    if (gata) return gata;
    const n = this.a.length, dus = new Float32Array(n), intors = new Float32Array(n);
    let minim = Infinity;
    for (let m = 0; m < n; m++) {
      let sus = 0, jos = 0;
      for (let i = this.start[m]!; i < this.start[m + 1]! - 1; i++) { const d = (this.ele[i + 1]! - this.ele[i]!) / 10; if (d > 0) sus += d; else jos -= d; }
      const l = this.lung[m]!, f = this.fel[m]!;
      let k: number = PENALIZARE[pref.mod][f]!;
      if (pref.faraSosele && f === 3) k *= 12;
      if (this.semne[m]! & 1 && !pref.siInchise) k *= INCHIS;
      if (this.semne[m]! & 32) k *= EXTREMA; else if (this.semne[m]! & 16) k *= EXPUSA;
      if (this.semne[m]! & (pref.siInchise ? 12 : 4) && pref.mod !== "scurt") k *= NEMARCATA;
      if (this.semne[m]! & 8 && !pref.siInchise) k *= NEMARCATA_IARNA;
      if (this.semne[m]! & 2 && pref.mod === "usor") k *= GREA;
      // Secunde de mers: 4,2 km/h pe plat, plus urcarea și coborârea. „Ușor” plătește urcarea de trei ori.
      const urc = pref.mod === "scurt" ? 0 : pref.mod === "usor" ? 30 : 10, cob = pref.mod === "scurt" ? 0 : pref.mod === "usor" ? 6 : 3;
      dus[m] = (l / 1.167 + sus * urc + jos * cob) * k;
      intors[m] = (l / 1.167 + jos * urc + sus * cob) * k;
      if (l > 0) minim = Math.min(minim, dus[m]! / l, intors[m]! / l);
    }
    const c = { dus, intors, minim: minim * 0.999 };
    this.costuri.set(cheie, c);
    return c;
  }

  /** Ce fracție din muchie e între începutul ei și loc. */
  private fractie(l: Loc) {
    let d = 0;
    for (let i = this.start[l.muchie]!; i < l.i; i++) d += this.pas(i);
    return this.lung[l.muchie] ? Math.min(1, (d + this.pas(l.i) * l.t) / this.lung[l.muchie]!) : 0;
  }

  /** Punctele muchiei între două locuri de pe ea (null = capătul), în sensul de mers. */
  private bucata(m: number, de: Loc | null, pana: Loc | null, invers: boolean, afara: Segment) {
    const s = this.start[m]!, f = this.start[m + 1]! - 1, pune = (p: Punct) => {
      const u = afara.puncte[afara.puncte.length - 1];
      if (u && metri(u.lon, u.lat, p.lon, p.lat) < 0.05) return;
      if (u) afara.fel.push(this.fel[m]!);
      afara.puncte.push(p);
    };
    if (de) pune(de.punct);
    if (!invers) for (let i = de ? de.i + 1 : s; i <= (pana ? pana.i : f); i++) pune(this.p(i));
    else for (let i = de ? de.i : f; i >= (pana ? pana.i + 1 : s); i--) pune(this.p(i));
    if (pana) pune(pana.punct);
  }

  /** Ca `ruta`, dar între două puncte de pe hartă, fiecare la cel mult `maxim` metri de rețea. */
  drum(a: LocHarta, b: LocHarta, maxim: number, pref: Preferinte): Segment | null {
    const de = this.prinde(a.lon, a.lat, maxim), la = this.prinde(b.lon, b.lat, maxim);
    return de && la ? this.ruta(de, la, pref) : null;
  }

  /** Drumul cel mai bun între două locuri, după preferințe. Null dacă rețeaua nu le leagă. */
  ruta(de: Loc, la: Loc, pref: Preferinte): Segment | null {
    const { dus, intors, minim } = this.cost(pref);
    const fd = this.fractie(de), fl = this.fractie(la);
    const r: Segment = { puncte: [], fel: [] };
    const n = this.nodLoc.length, g = new Float64Array(n).fill(Infinity), venit = new Int32Array(n).fill(-1);
    const h = (nod: number) => { const i = this.nodLoc[nod]!; return metri(this.lon[i]! / 1e6, this.lat[i]! / 1e6, la.punct.lon, la.punct.lat) * minim; };
    const coada = new Coada();
    const incearca = (nod: number, c: number, prin: number) => { if (c < g[nod]!) { g[nod] = c; venit[nod] = prin; coada.pune(c + h(nod), nod); } };
    const A = this.a[de.muchie]!, B = this.b[de.muchie]!, C = this.a[la.muchie]!, D = this.b[la.muchie]!;
    incearca(A, intors[de.muchie]! * fd, -2); incearca(B, dus[de.muchie]! * (1 - fd), -3);
    let bun = Infinity, capat = -1, prinInceput = true;
    if (de.muchie === la.muchie) bun = fl >= fd ? dus[de.muchie]! * (fl - fd) : intors[de.muchie]! * (fd - fl);
    const inchis = new Uint8Array(n);
    for (;;) {
      const v = coada.scoate();
      if (!v || v.c >= bun) break;
      const nod = v.nod;
      if (inchis[nod]) continue;
      inchis[nod] = 1;
      if (nod === C && g[nod]! + dus[la.muchie]! * fl < bun) { bun = g[nod]! + dus[la.muchie]! * fl; capat = nod; prinInceput = true; }
      if (nod === D && g[nod]! + intors[la.muchie]! * (1 - fl) < bun) { bun = g[nod]! + intors[la.muchie]! * (1 - fl); capat = nod; prinInceput = false; }
      for (let k = this.capat[nod]!; k < this.capat[nod + 1]!; k++) {
        const e = this.vecini[k]!, m = e >> 1;
        if (e & 1) incearca(this.a[m]!, g[nod]! + intors[m]!, e); else incearca(this.b[m]!, g[nod]! + dus[m]!, e);
      }
    }
    if (bun === Infinity) return null;
    if (capat < 0) { this.bucata(de.muchie, de, la, fl < fd, r); return r; }
    const drum: number[] = [];
    let nod = capat;
    while (venit[nod]! >= 0) { const e = venit[nod]!; drum.push(e); nod = e & 1 ? this.b[e >> 1]! : this.a[e >> 1]!; }
    this.bucata(de.muchie, de, null, venit[nod] === -2, r);
    for (const e of drum.reverse()) this.bucata(e >> 1, null, null, (e & 1) === 1, r);
    this.bucata(la.muchie, null, la, !prinInceput, r);
    return r;
  }
}

type LocHarta = { lon: number; lat: number };
export interface SursaGraf { bbox: readonly [vest: number, sud: number, est: number, nord: number]; ia: () => Promise<ArrayBuffer> }
/** Câte masive ținem deodată în memorie, dacă nu cere traseul mai multe. */
const CATE = 4;

/** Rețelele masivelor de pe telefon. Se citesc abia când e nevoie de ele: toată țara nu încape la pornire. */
export class Retea {
  private care: number[] = [];
  private graf: Promise<Graf> = Promise.resolve(new Graf());
  /** `ocoleste` se cere din nou la fiecare rețea: ce e închis azi se poate schimba. */
  constructor(private surse: readonly SursaGraf[], private ocoleste: () => DeOcolit | null = () => null) {}
  /** Lista s-a schimbat: rețeaua deja citită o ia și ea. */
  async noteaza() { const g = await this.graf, d = this.ocoleste(); if (d) g.noteaza(d); }

  /** Rețeaua din jurul punctelor. Cu `legate`, și cea dintre fiecare punct și următorul. */
  pentru(puncte: readonly LocHarta[], legate = false): Promise<Graf> {
    const M = 0.003, vrute = new Set<number>(), are = (i: number, p: LocHarta) => { const [v, s, e, n] = this.surse[i]!.bbox; return p.lon > v - M && p.lon < e + M && p.lat > s - M && p.lat < n + M; };
    const ale = puncte.map((p) => this.surse.flatMap((_, i) => (are(i, p) ? [i] : [])));
    ale.forEach((l, k) => {
      const inainte = ale[k - 1], comune = legate && inainte ? l.filter((i) => inainte.includes(i)) : l;
      for (const i of comune) vrute.add(i);
      if (comune.length || !legate || !inainte) return;
      // Punctele sunt în masive diferite: le luăm și pe cele dintre ele.
      const a = puncte[k - 1]!, b = puncte[k]!, x0 = Math.min(a.lon, b.lon), x1 = Math.max(a.lon, b.lon), y0 = Math.min(a.lat, b.lat), y1 = Math.max(a.lat, b.lat);
      this.surse.forEach(({ bbox: [v, s, e, n] }, i) => { if (v < x1 && e > x0 && s < y1 && n > y0) vrute.add(i); });
    });
    if ([...vrute].every((i) => this.care.includes(i))) return this.graf;
    const care = [...vrute, ...this.care.filter((i) => !vrute.has(i))].slice(0, Math.max(CATE, vrute.size));
    this.care = care;
    const g = Promise.all(care.map((i) => this.surse[i]!.ia())).then((l) => { const r = new Graf(...l), d = this.ocoleste(); if (d) r.noteaza(d); return r; });
    g.catch(() => { if (this.graf === g) this.care = []; });
    return (this.graf = g);
  }
}

/** Coadă cu priorități, pe un heap binar. */
class Coada {
  private c: number[] = []; private n: number[] = [];
  pune(c: number, nod: number) {
    let i = this.c.length;
    this.c.push(c); this.n.push(nod);
    while (i > 0) { const p = (i - 1) >> 1; if (this.c[p]! <= c) break; this.c[i] = this.c[p]!; this.n[i] = this.n[p]!; i = p; }
    this.c[i] = c; this.n[i] = nod;
  }
  scoate(): { c: number; nod: number } | null {
    if (!this.c.length) return null;
    const r = { c: this.c[0]!, nod: this.n[0]! }, c = this.c.pop()!, nod = this.n.pop()!, l = this.c.length;
    if (l) {
      let i = 0;
      for (;;) { let f = i * 2 + 1; if (f >= l) break; if (f + 1 < l && this.c[f + 1]! < this.c[f]!) f++; if (this.c[f]! >= c) break; this.c[i] = this.c[f]!; this.n[i] = this.n[f]!; i = f; }
      this.c[i] = c; this.n[i] = nod;
    }
    return r;
  }
}
