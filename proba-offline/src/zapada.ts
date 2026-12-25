import { Capacitor } from "@capacitor/core";
import type * as maplibregl from "maplibre-gl";
import { PMTiles } from "pmtiles";
import type { Punct } from "./geo";
import type { LocVreme } from "./vreme";

/**
 * Zăpada văzută din satelit. Fișierul îl face date/zapada.py, din imagini Sentinel-2, și spune pentru fiecare pixel (vreo 27 m)
 * ultima zi senină și dacă atunci se vedea zăpadă. Nu spune cât de groasă e și nu vede sub copaci.
 */
export interface Vazut { /** Ziua imaginii, `AAAA-LL-ZZ`. */ zi: string; zapada: boolean }
const Z_ZAPADA = 11, Z_MIN = 6;
const LAT = 512, NEVAZUT = 255;

/** Ce înseamnă valoarea unui pixel; înțelegerea e în capul lui date/zapada.py. */
export function citestePixel(v: number, zile: readonly string[]): Vazut | null {
  const zi = v > 0 && v < NEVAZUT ? zile[(v - 1) >> 1] : undefined;
  return zi ? { zi, zapada: v % 2 === 0 } : null;
}
/** De câte zile e imaginea. O imagine veche nu mai spune sigur ce e azi, așa că se vede mai slab. */
export const varsta = (zi: string, acum = Date.now()) => Math.max(0, Math.floor((acum - Date.parse(`${zi}T09:30:00Z`)) / 86400000));
export const VECHE = 10;
/** Gri, pe jumătate transparent; octeții stau invers, ABGR. */
const HASURA = 0x70706a60;
/** Culorile, o dată pentru fiecare valoare posibilă. */
export function paleta(zile: readonly string[], acum = Date.now()): Uint8ClampedArray {
  const p = new Uint8ClampedArray(256 * 4);
  for (let v = 1; v < NEVAZUT; v++) {
    const c = citestePixel(v, zile);
    if (c?.zapada) p.set([112, 184, 240, varsta(c.zi, acum) > VECHE ? 105 : 170], v * 4);
  }
  return p;
}

/** Ce s-a văzut de-a lungul unui traseu, în metri. */
export interface PeTraseu { zapada: number; fara: number; nestiut: number; /** Zilele imaginilor, de la cea mai veche. */ zile: string[]; /** Doar ale celor cu zăpadă. */ zileZapada: string[] }
export function aduna(dist: readonly number[], vazute: readonly (Vazut | null)[]): PeTraseu {
  const o: PeTraseu = { zapada: 0, fara: 0, nestiut: 0, zile: [], zileZapada: [] }, zile = new Set<string>(), cu = new Set<string>();
  for (let i = 1; i < dist.length; i++) {
    const d = dist[i]! - dist[i - 1]!, v = vazute[i] ?? null;
    if (!v) o.nestiut += d; else { o[v.zapada ? "zapada" : "fara"] += d; zile.add(v.zi); if (v.zapada) cu.add(v.zi); }
  }
  o.zile = [...zile].sort(); o.zileZapada = [...cu].sort();
  return o;
}
const LUNI = ["ian.", "feb.", "mar.", "apr.", "mai", "iun.", "iul.", "aug.", "sept.", "oct.", "nov.", "dec."];
/** „23 dec.”, „17-23 dec.” sau „28 nov.-3 dec.”, din zile sortate. */
export function intreZile(l: readonly string[]): string {
  const a = l[0], b = l[l.length - 1];
  if (!a || !b) return "";
  const zi = (s: string) => String(Number(s.slice(8))), luna = (s: string) => LUNI[Number(s.slice(5, 7)) - 1]!;
  return a === b ? `${zi(b)} ${luna(b)}` : a.slice(0, 7) === b.slice(0, 7) ? `${zi(a)}-${zi(b)} ${luna(b)}` : `${zi(a)}\u00a0${luna(a)}-${zi(b)}\u00a0${luna(b)}`;
}

// ---------- fișierele ----------
const ADRESA = Capacitor.isNativePlatform() ? "https://harta.ttr.quest/harti/zapada" : "./harti/zapada";
const CUTIE = "zapada", TARA = "tara";
/** Până la zoomul acesta e harta mică a țării; mai aproape, câte un fișier pentru fiecare masiv. */
const Z_TARA = 8;
/** Serverul o reface o dată pe zi. */
const REIA = 3 * 3600000;
interface Tile { v: Uint8Array; zile: readonly string[] }

class Fisier {
  private constructor(private f: PMTiles, readonly zile: readonly string[]) {}
  static async din(b: Blob, cheie: string): Promise<Fisier> {
    const f = new PMTiles({ getKey: () => cheie, getBytes: async (de, cat) => ({ data: await b.slice(de, de + cat).arrayBuffer() }) });
    const { zile } = (await f.getMetadata()) as { zile?: unknown };
    if (!Array.isArray(zile) || !zile.length || !zile.every((z) => typeof z === "string" && /^\d{4}-\d\d-\d\d$/.test(z))) throw new Error("Fișierul cu zăpada e stricat.");
    return new Fisier(f, zile as string[]);
  }
  async tile(z: number, x: number, y: number): Promise<Tile | null> {
    const r = await this.f.getZxy(z, x, y);
    if (!r) return null;
    const b = await createImageBitmap(new Blob([r.data], { type: "image/webp" }), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
    const g = new OffscreenCanvas(LAT, LAT).getContext("2d", { willReadFrequently: true })!;
    g.drawImage(b, 0, 0); b.close();
    const d = g.getImageData(0, 0, LAT, LAT).data, v = new Uint8Array(LAT * LAT);
    for (let i = 0; i < v.length; i++) v[i] = d[i * 4]!;
    return { v, zile: this.zile };
  }
}
export class Zapada {
  private tile_ = new Map<string, Promise<Tile | null>>();
  constructor(private fisiere: ReadonlyMap<string, Fisier>, readonly facut: string, public luata: number) {}
  are(id: string) { return this.fisiere.has(id); }
  /** 512 x 512 valori. În afara masivelor de pe telefon, un colț mărit din harta mică a țării. */
  tile(z: number, x: number, y: number): Promise<Tile | null> {
    const k = `${z}/${x}/${y}`, are = this.tile_.get(k);
    if (are) return are;
    const t = (async () => {
      if (z <= Z_TARA) return (await this.fisiere.get(TARA)?.tile(z, x, y)) ?? null;
      for (const [id, f] of this.fisiere) { const o = id === TARA ? null : await f.tile(z, x, y); if (o) return o; }
      const d = z - Z_TARA, n = LAT >> d, p = await this.tile(Z_TARA, x >> d, y >> d);
      if (!p) return null;
      const x0 = (x & ((1 << d) - 1)) * n, y0 = (y & ((1 << d) - 1)) * n, v = new Uint8Array(LAT * LAT);
      for (let i = 0; i < v.length; i++) v[i] = p.v[(y0 + (i >> 9 >> d)) * LAT + x0 + ((i & (LAT - 1)) >> d)]!;
      return { v, zile: p.zile };
    })();
    t.catch(() => this.tile_.delete(k));
    this.tile_.set(k, t);
    // 0,25 MB fiecare; ecranul și un traseu lung încap în 48.
    if (this.tile_.size > 48) this.tile_.delete(this.tile_.keys().next().value!);
    return t;
  }
  async la(lon: number, lat: number, z = Z_ZAPADA): Promise<Vazut | null> {
    const n = 2 ** z, r = (lat * Math.PI) / 180, x = ((lon + 180) / 360) * n, y = ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * n;
    const t = await this.tile(z, Math.floor(x), Math.floor(y));
    return t ? citestePixel(t.v[Math.floor((y % 1) * LAT) * LAT + Math.floor((x % 1) * LAT)]!, t.zile) : null;
  }
  async peTraseu(p: readonly Punct[], dist: readonly number[]): Promise<PeTraseu> {
    return aduna(dist, await Promise.all(p.map((q) => this.la(q.lon, q.lat))));
  }
  async desen(z: number, x: number, y: number): Promise<ImageBitmap> {
    const t = await this.tile(z, x, y), im = new ImageData(LAT, LAT);
    // Ce n-a văzut satelitul se hașurează, ca să nu pară loc fără zăpadă.
    if (t) { const p = new Uint32Array(paleta(t.zile).buffer), d = new Uint32Array(im.data.buffer); for (let i = 0; i < d.length; i++) d[i] = t.v[i] === NEVAZUT ? (((i & (LAT - 1)) + (i >> 9)) % 12 < 2 ? HASURA : 0) : p[t.v[i]!]!; }
    return createImageBitmap(im);
  }
}

let acum: Zapada | null = null, cere: Promise<Zapada> | null = null;
interface Tinute { facut: string; luata: number; id: string[] }
/** Ce e pe telefon; merge și fără semnal. */
async function pastrata(): Promise<Zapada | null> {
  if (acum) return acum;
  try {
    const c = await caches.open(CUTIE), t = (await (await c.match("/zapada/tinute"))?.json()) as Tinute | undefined;
    if (t) acum = new Zapada(new Map(await Promise.all(t.id.map(async (id) => [id, await Fisier.din(await (await c.match(`/zapada/${id}`))!.blob(), `${id}-${t.facut}`)] as const))), t.facut, t.luata);
  } catch { /* stricată: o luăm din nou */ }
  return acum;
}
async function ia(nume: string): Promise<Response> {
  const r = await fetch(`${ADRESA}/${nume}`, { cache: "no-cache", signal: AbortSignal.timeout(60000) });
  if (!r.ok) throw new Error(r.status === 404 ? "Serverul nu are încă zăpada." : `Serverul de hărți a răspuns cu ${r.status}.`);
  return r;
}
/** Cea mai nouă zăpadă la care ajungem, pentru masivele date. Fără semnal rămâne cea de pe telefon. */
export async function iaZapada(masive: readonly string[]): Promise<Zapada> {
  const are = await pastrata();
  if (are && Date.now() - are.luata < REIA && masive.every((id) => are.are(id))) return are;
  cere ??= (async () => {
    try {
      const { facut, fisiere } = (await (await ia("lista.json")).json()) as { facut: string; fisiere: Record<string, number> };
      // Hărțile din alte țări nu au încă zăpadă: pentru ele nu e nimic de cerut.
      const id = [TARA, ...masive.filter((m) => m in fisiere)], luata = Date.now();
      if (are?.facut === facut && id.every((m) => are.are(m))) { are.luata = luata; return are; }
      const b = await Promise.all(id.map(async (m) => [m, await (await ia(`${m}.pmtiles`)).blob()] as const));
      const noua = new Zapada(new Map(await Promise.all(b.map(async ([m, x]) => [m, await Fisier.din(x, `${m}-${facut}`)] as const))), facut, luata);
      try {
        await caches.delete(CUTIE);
        const c = await caches.open(CUTIE);
        for (const [m, x] of b) await c.put(`/zapada/${m}`, new Response(x));
        await c.put("/zapada/tinute", new Response(JSON.stringify({ facut, luata, id } satisfies Tinute)));
      } catch { /* fără loc: rămâne doar până la închidere */ }
      return (acum = noua);
    } finally { cere = null; }
  })();
  try { return await cere; } catch (e) {
    if (are) return are;
    throw e instanceof TypeError || (e as Error).name === "TimeoutError" ? new Error("Zăpada se ia de pe internet, iar acum nu ai semnal.", { cause: e }) : e;
  }
}

// ---------- pe hartă ----------
/** Peste umbrele reliefului, care altfel ar ascunde-o pe versanții luminați, dar sub drumuri și poteci. În 3D se așază singură pe relief. */
export function aratZapada(h: maplibregl.Map, z: Zapada | null) {
  if (h.getLayer("zapada")) { h.removeLayer("zapada"); h.removeSource("zapada"); }
  if (!z) return;
  h.addSource("zapada", { type: "raster", tiles: [`zapada://${Date.parse(z.facut)}-${z.luata}/{z}/{x}/{y}`], tileSize: LAT, minzoom: Z_MIN, maxzoom: Z_ZAPADA });
  h.addLayer({ id: "zapada", type: "raster", source: "zapada", paint: { "raster-fade-duration": 0 } }, h.getLayer("curbe") ? "curbe" : "apa");
  alb3d(h, !!h.getTerrain());
}
/** Pe harta plată zăpada e bleu, ca să se deosebească de fondul deschis; pe relief poate fi aproape albă. */
export function alb3d(h: maplibregl.Map, da: boolean) {
  if (h.getLayer("zapada")) h.setPaintProperty("zapada", "raster-brightness-min", da ? 0.75 : 0);
}
export const tileZapada = async (url: string) => {
  const [z, x, y] = url.split("/").slice(-3).map(Number) as [number, number, number];
  return { data: await (await pastrata())!.desen(z, x, y) };
};
/** Ziua din care e cea mai mare parte din zăpada de pe ecran și cea mai veche, fără câțiva pixeli răzleți. Fără zăpadă, zilele locului gol. */
export async function zilePeEcran(h: maplibregl.Map, z: Zapada): Promise<{ zapada: boolean; cele: string; veche: string } | null> {
  const { clientWidth: w, clientHeight: i } = h.getContainer(), zoom = Math.max(Z_MIN, Math.min(Z_ZAPADA, Math.round(h.getZoom()))), vazute: Vazut[] = [];
  await Promise.all(Array.from({ length: 24 * 24 }, async (_, k) => {
    const p = h.unproject([((k % 24) + 0.5) * (w / 24), (Math.floor(k / 24) + 0.5) * (i / 24)]), v = await z.la(p.lng, p.lat, zoom);
    if (v) vazute.push(v);
  }));
  const alb = vazute.filter((v) => v.zapada), zapada = alb.length > vazute.length * 0.01, n = new Map<string, number>(), dintre = zapada ? alb : vazute;
  for (const v of dintre) n.set(v.zi, (n.get(v.zi) ?? 0) + 1);
  const l = [...n].filter(([, c]) => c >= dintre.length * 0.03).sort((a, b) => b[1] - a[1]).map(([d]) => d);
  return l.length ? { zapada, cele: l[0]!, veche: [...l].sort()[0]! } : null;
}

// ---------- grosimea ----------
/** Trei modele meteo care nu se copiază între ele: cât diferă arată cât de nesigură e estimarea. */
const MODELE = ["icon_seamless", "ecmwf_ifs025", "gfs_seamless"] as const;
export interface Grosime { /** Centimetri, cel mai mic și cel mai mare dintre modele. */ min: number; max: number }
export const adresaGrosime = (l: readonly LocVreme[]) =>
  `https://api.open-meteo.com/v1/forecast?latitude=${l.map((p) => p.lat.toFixed(3)).join()}&longitude=${l.map((p) => p.lon.toFixed(3)).join()}&elevation=${l.map((p) => p.alt).join()}&hourly=snow_depth&models=${MODELE.join()}&forecast_days=1&timeformat=unixtime`;
export function citesteGrosime(j: unknown, cate: number, la = Date.now()): (Grosime | null)[] {
  const l = (Array.isArray(j) ? j : [j]) as { hourly?: Record<string, (number | null)[] | undefined> }[];
  if (l.length !== cate) throw new Error("Estimarea a venit incompletă.");
  return l.map(({ hourly: o }) => {
    const t = o?.time;
    if (!o || !t?.length) return null;
    const i = t.reduce<number>((b, x, k) => (Math.abs(x! * 1000 - la) < Math.abs(t[b]! * 1000 - la) ? k : b), 0);
    const v = MODELE.map((m) => o[`snow_depth_${m}`]?.[i]).filter((x): x is number => typeof x === "number" && x >= 0).map((x) => x * 100);
    return v.length ? { min: Math.round(Math.min(...v)), max: Math.round(Math.max(...v)) } : null;
  });
}
export const scrieGrosime = (g: Grosime | null) => (!g ? "nu se știe" : g.max < 1 ? "sub 1 cm" : g.min === g.max ? `cam ${g.max} cm` : `${g.min}-${g.max} cm`);
const cheia = (l: readonly LocVreme[]) => l.map((p) => `${p.lat.toFixed(3)},${p.lon.toFixed(3)},${p.alt}`).join(";");
export interface Estimare { luata: number; l: (Grosime | null)[] }
type Cutie = Record<string, Estimare>;
const cutie = (): Cutie => { try { return (JSON.parse(localStorage.getItem("grosime") ?? "{}") ?? {}) as Cutie; } catch { return {}; } };
/** Rămâne pe telefon trei zile, cu ora la care a fost luată. */
export const grosimePastrata = (l: readonly LocVreme[]): Estimare | null => { const e = cutie()[cheia(l)]; return e && Date.now() - e.luata < 3 * 86400000 ? e : null; };
export async function iaGrosime(l: readonly LocVreme[]): Promise<Estimare> {
  const r = await fetch(adresaGrosime(l), { signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(r.status === 429 ? "Prea multe cereri. Încearcă mai târziu." : `Estimarea nu răspunde (${r.status}).`);
  const e: Estimare = { luata: Date.now(), l: citesteGrosime(await r.json(), l.length) }, c = cutie();
  c[cheia(l)] = e;
  try { localStorage.setItem("grosime", JSON.stringify(Object.fromEntries(Object.entries(c).sort((a, b) => b[1].luata - a[1].luata).slice(0, 12)))); } catch { /* fără loc: rămâne doar pe ecran */ }
  return e;
}
