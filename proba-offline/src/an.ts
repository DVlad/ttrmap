import type { Intrare } from "./cont";
import { depozit } from "./depozit";
import { cumulat, type Punct } from "./geo";
import type { Traseu } from "./trasee";
import { varfuriPe, type Varf } from "./varfuri";

// „Anul tău pe munte”: turele înregistrate și ieșirile de grup la care ai fost, una după alta. Totul stă pe telefon.

/** Cât ținem minte dintr-o ieșire ca să o desenăm: altitudini la distanțe egale și vârfurile atinse. Nu pleacă nicăieri. */
export interface Amprenta { id: string; p: number[]; v: [nume: string, lon: number, lat: number, alt: number][] }
export const amprente = depozit<Amprenta>("amprente.json");

const MOSTRE = 60;
export function mostre(p: readonly Punct[], cate = MOSTRE): number[] {
  if (p.length < 2) return [];
  const d = cumulat(p), tot = d[d.length - 1]!, o: number[] = [];
  let i = 0;
  for (let k = 0; k < cate; k++) {
    const x = (tot * k) / (cate - 1);
    while (i < p.length - 2 && d[i + 1]! < x) i++;
    const l = d[i + 1]! - d[i]!, t = l ? Math.min(1, (x - d[i]!) / l) : 0;
    o.push(Math.round(p[i]!.ele + (p[i + 1]!.ele - p[i]!.ele) * t));
  }
  return o;
}
export const amprenta = (id: string, p: readonly Punct[], varfuri: readonly Varf[]): Amprenta => ({ id, p: mostre(p), v: varfuriPe(p, varfuri).map((x) => [x.nume, x.lon, x.lat, x.alt]) });

/** Simulările nu sunt ture. */
export const eTura = (t: Traseu) => t.fel === "tura" && !t.proba && !t.nume.startsWith("Simulare ");

export interface Iesit { id: string; nume: string; start: number; sport: Intrare["sport"]; lungime: number; urcare: number; organizator: boolean; /** Ce e doar o tură înregistrată se deschide ca traseu. */ traseu?: string; p: number[]; v: Amprenta["v"] }
/** Ieșirile la care ai fost și turele înregistrate, cele noi întâi. O tură făcută într-o ieșire de grup nu se numără de două ori: rămâne ce ai mers de fapt. */
export function toateIesirile(istoric: readonly Intrare[], trasee: readonly Traseu[], a: readonly Amprenta[]): Iesit[] {
  const dupaId = new Map(a.map((x) => [x.id, x])), ture = trasee.filter(eTura), o: Iesit[] = [], puse = new Set<string>();
  const suma = (l: readonly Traseu[], f: (t: Traseu) => number) => l.reduce((s, t) => s + f(t), 0);
  for (const x of istoric) {
    if (x.stare !== "fost") continue;
    const ale = ture.filter((t) => t.iesire === x.id).sort((p, q) => p.creat - q.creat), eu = dupaId.get(x.id);
    for (const t of ale) puse.add(t.id);
    o.push({
      id: x.id, nume: x.nume, start: x.start, sport: x.sport, organizator: x.organizator,
      lungime: ale.length ? suma(ale, (t) => t.lungime) : x.lungime, urcare: ale.length ? suma(ale, (t) => t.urcare) : x.urcare,
      p: ale.length ? ale.flatMap((t) => dupaId.get(t.id)?.p ?? []) : eu?.p ?? [], v: ale.length ? ale.flatMap((t) => dupaId.get(t.id)?.v ?? []) : eu?.v ?? [],
    });
  }
  for (const t of ture) if (!puse.has(t.id)) o.push({ id: t.id, nume: t.nume, start: t.creat, sport: "", lungime: t.lungime, urcare: t.urcare, organizator: false, traseu: t.id, p: dupaId.get(t.id)?.p ?? [], v: dupaId.get(t.id)?.v ?? [] });
  return o.sort((x, y) => y.start - x.start);
}

/** Înălțimile unei ieșiri, de la locul ei cel mai jos. Un drum care se termină sus se desenează și înapoi, ca să nu cadă creasta în gol. */
function deal(x: Iesit): number[] {
  // De la alt telefon vin doar cifrele: atunci e un deal simplu, cât urcarea.
  const p = x.p.length > 1 ? x.p : Array.from({ length: 21 }, (_, i) => x.urcare * Math.sin((Math.PI * i) / 20) ** 2);
  const jos = Math.min(...p), h = p.map((a) => a - jos), sus = Math.max(...h);
  return h[h.length - 1]! - h[0]! > sus * 0.4 ? [...h, ...h.slice(0, -1).reverse()] : h;
}
const cale = (g: readonly (readonly [number, number])[]) => `M${g.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}`;
/** Creasta anului, de la prima ieșire la ultima, într-un dreptunghi `lat` × `inalt`. Lățimea fiecăreia e după kilometri, iar toate au aceeași scară pe înălțime. */
export function creasta(l: readonly Iesit[], lat: number, inalt: number): { d: string; mijloc: { x: number; start: number }[] } {
  const ord = [...l].sort((a, b) => a.start - b.start), greu = ord.map((x) => Math.max(1000, x.lungime)), tot = greu.reduce((s, x) => s + x, 0), dealuri = ord.map(deal);
  // O plimbare singură nu trebuie să arate ca un vârf.
  const max = Math.max(400, ...dealuri.flat()), g: [number, number][] = [[0, inalt]], mijloc: { x: number; start: number }[] = [];
  let x0 = 0;
  dealuri.forEach((h, i) => {
    const w = (greu[i]! / tot) * lat;
    h.forEach((a, k) => g.push([x0 + (w * (k + 0.5)) / h.length, inalt - (a / max) * inalt]));
    mijloc.push({ x: x0 + w / 2, start: ord[i]!.start }); x0 += w;
  });
  g.push([lat, inalt]);
  return { d: cale(g), mijloc };
}
/** Profilul mic din liste. */
export function mini(p: readonly number[]): string {
  if (p.length < 2) return "";
  const jos = Math.min(...p), h = Math.max(600, Math.max(...p) - jos);
  return `<svg class="mini" viewBox="0 0 64 34" aria-hidden="true"><path d="${cale(p.map((a, i) => [2 + (60 * i) / (p.length - 1), 31 - ((a - jos) / h) * 28] as const))}"/></svg>`;
}
