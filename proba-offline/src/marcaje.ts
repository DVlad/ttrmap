import { metri, peSegment, type Punct } from "./geo";

export type Forma = "banda" | "triunghi" | "cruce" | "punct" | "cerc";
export interface TraseuMarcat { id: number; nume: string; forma: Forma; culoare: string; /** Semnul adevărat nu îl avem: forma și culoarea sunt doar o presupunere și nu se arată ca marcaj. */ aprox?: 1 }
/** Fișierul făcut de date/marcaje.py. `t` sunt pozițiile din `trasee` care trec pe linia asta. */
export interface PachetMarcaje { trasee: TraseuMarcat[]; linii: { t: number[]; c: [number, number][] }[] }

const NUANTE: Record<string, [hex: string, nume: string]> = {
  red: ["#d0202e", "roșu"], blue: ["#1f5fbf", "albastru"], yellow: ["#f0b400", "galben"], green: ["#2c8a3d", "verde"], white: ["#ffffff", "alb"],
  black: ["#1b1b1b", "negru"], orange: ["#e8791c", "portocaliu"], purple: ["#7b3fa0", "violet"], brown: ["#7a4a22", "maro"],
};
const FORME: Record<Forma, [nume: string, desen: string]> = {
  banda: ["Bandă", "M8 2h8v20H8z"], triunghi: ["Triunghi", "M12 3.5 21 20H3z"], cruce: ["Cruce", "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"],
  punct: ["Punct", "M12 4a8 8 0 1 0 .01 0z"], cerc: ["Cerc", "M12 3a9 9 0 1 0 .01 0zM12 7.5a4.5 4.5 0 1 1-.01 0z"],
};
const FEMININ: Record<string, string> = { roșu: "roșie", albastru: "albastră", galben: "galbenă", alb: "albă", negru: "neagră", portocaliu: "portocalie", violet: "violetă" };

type Semn = Pick<TraseuMarcat, "forma" | "culoare" | "aprox">;
/** Un traseu marcat, dar cu un semn pe care nu îl știm. */
export const NESTIUT = "traseu-nestiut";
export const cheia = (s: Semn) => (s.aprox ? NESTIUT : `${s.forma}-${s.culoare}`);
const dinCheie = (k: string): Semn => { const [forma, culoare] = k.split("-") as [Forma, string]; return { forma, culoare }; };
const CULOARE_NESTIUT = "#7a4fa3";
export const hex = (culoare: string) => NUANTE[culoare]![0];
export function numeSemn(k: string): string {
  if (k === NESTIUT) return "Traseu marcat";
  const { forma, culoare } = dinCheie(k), c = NUANTE[culoare]![1];
  return `${FORME[forma][0]} ${forma === "banda" || forma === "cruce" ? FEMININ[c] ?? c : c}`;
}
export const semnSvg = (k: string) => { if (k === NESTIUT) return `<svg class="semn" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#fff"/><path d="M5 20c0-7 14-5 14-16" fill="none" stroke="${CULOARE_NESTIUT}" stroke-width="3" stroke-dasharray="4 2.500"/></svg>`; const s = dinCheie(k); return `<svg class="semn" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#fff"/><path d="${FORME[s.forma][1]}" fill="${hex(s.culoare)}"/></svg>`; };

/** Semnele puse unul lângă altul, ca imagine pentru hartă. Dublă rezoluție, 17 px de semn pe ecran. */
export function imagine(chei: string[]): ImageData {
  const L = 34, pas = L + 3, c = document.createElement("canvas");
  c.width = chei.length * pas + 1; c.height = L + 4;
  const g = c.getContext("2d")!;
  chei.forEach((k, i) => {
    const s = dinCheie(k);
    g.setTransform(1, 0, 0, 1, i * pas + 2, 2);
    g.beginPath(); g.roundRect(0, 0, L, L, 6); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = "#5b5546"; g.lineWidth = 1.5; g.stroke();
    g.scale(L / 24, L / 24); g.fillStyle = hex(s.culoare); g.fill(new Path2D(FORME[s.forma][1]));
  });
  return g.getImageData(0, 0, c.width, c.height);
}

export interface PeTraseu { semn: string; nume: string[]; lungime: number; de: number; pana: number }

const CELULA = 0.003;
export class Marcaje {
  private grila = new Map<number, [number, number][]>();
  private trasee: TraseuMarcat[] = [];
  private linii: { t: number[]; p: Punct[] }[] = [];

  constructor(pachete: PachetMarcaje[]) { this.adauga(pachete); }
  /** Pe calculator, masivele vin pe rând, când ajungi cu harta la ele. */
  adauga(pachete: readonly PachetMarcaje[]) {
    for (const p of pachete) {
      const de = this.trasee.length;
      this.trasee.push(...p.trasee);
      for (const l of p.linii) {
        const k = this.linii.length;
        this.linii.push({ t: l.t.map((i) => i + de), p: l.c.map(([lon, lat]) => ({ lon, lat, ele: 0 })) });
        for (let i = 1; i < l.c.length; i++) {
          const [x0, y0] = l.c[i - 1]!, [x1, y1] = l.c[i]!, f = (v: number) => Math.floor(v / CELULA);
          for (let x = f(Math.min(x0, x1)); x <= f(Math.max(x0, x1)); x++) for (let y = f(Math.min(y0, y1)); y <= f(Math.max(y0, y1)); y++) {
            const c = x * 100000 + y, g = this.grila.get(c);
            if (g) g.push([k, i]); else this.grila.set(c, [[k, i]]);
          }
        }
      }
    }
  }

  /** Traseele marcate care trec la cel mult `maxim` metri de loc. */
  la(lon: number, lat: number, maxim = 15): TraseuMarcat[] {
    const o = new Set<number>(), X = Math.floor(lon / CELULA), Y = Math.floor(lat / CELULA);
    for (let x = X - 1; x <= X + 1; x++) for (let y = Y - 1; y <= Y + 1; y++) for (const [k, i] of this.grila.get(x * 100000 + y) ?? []) {
      const l = this.linii[k]!;
      if (peSegment(lon, lat, l.p[i - 1]!, l.p[i]!).d <= maxim) for (const t of l.t) o.add(t);
    }
    return [...o].map((i) => this.trasee[i]!);
  }

  /** Ce marcaje urmează traseul și cât. O potecă marcată doar traversată nu se pune: cere cel puțin 80 m la rând. */
  peTraseu(p: readonly Punct[]): { semne: PeTraseu[]; fara: number } {
    const n = p.length - 1, lung: number[] = [], pe: Map<string, Set<string>>[] = [];
    for (let i = 0; i < n; i++) {
      const a = p[i]!, b = p[i + 1]!, m = new Map<string, Set<string>>();
      lung.push(metri(a.lon, a.lat, b.lon, b.lat));
      for (const t of this.la((a.lon + b.lon) / 2, (a.lat + b.lat) / 2)) { const k = cheia(t); m.set(k, (m.get(k) ?? new Set()).add(t.nume)); }
      pe.push(m);
    }
    const o = new Map<string, PeTraseu>(), acoperit = new Uint8Array(n);
    for (const k of new Set(pe.flatMap((m) => [...m.keys()]))) {
      let d = 0;
      for (let i = 0; i < n; ) {
        if (!pe[i]!.has(k)) { d += lung[i++]!; continue; }
        const de = d, start = i, nume = new Map<string, number>();
        for (; i < n && pe[i]!.has(k); i++) { for (const x of pe[i]!.get(k)!) nume.set(x, (nume.get(x) ?? 0) + lung[i]!); d += lung[i]!; }
        if (d - de < 80) continue;
        acoperit.fill(1, start, i);
        const s = o.get(k) ?? { semn: k, nume: [], lungime: 0, de, pana: d };
        s.lungime += d - de; s.pana = d;
        for (const [x, l] of nume) if (x && l >= 80 && !s.nume.includes(x)) s.nume.push(x);
        o.set(k, s);
      }
    }
    return { semne: [...o.values()].sort((a, b) => a.de - b.de), fara: lung.reduce((s, l, i) => (acoperit[i] ? s : s + l), 0) };
  }

  /** Pentru hartă: câte o linie pe culoare, una lângă alta, și încă una care poartă semnele. */
  desen(): { linii: GeoJSON.FeatureCollection; semne: string[] } {
    const f: GeoJSON.Feature[] = [], semne = new Set<string>();
    for (const l of this.linii) {
      const chei = [...new Set(l.t.map((i) => cheia(this.trasee[i]!)))].sort(), culori = [...new Set(chei.map((k) => (k === NESTIUT ? CULOARE_NESTIUT : hex(dinCheie(k).culoare))))];
      const geometry: GeoJSON.LineString = { type: "LineString", coordinates: l.p.map((q) => [q.lon, q.lat]) };
      culori.forEach((c, i) => f.push({ type: "Feature", properties: { culoare: c, loc: i - (culori.length - 1) / 2 }, geometry }));
      const id = chei.filter((k) => k !== NESTIUT).join("+");
      if (!id) continue;
      semne.add(id); f.push({ type: "Feature", properties: { semne: id }, geometry });
    }
    return { linii: { type: "FeatureCollection", features: f }, semne: [...semne] };
  }
}
