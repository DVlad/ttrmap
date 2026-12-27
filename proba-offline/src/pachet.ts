import { Capacitor } from "@capacitor/core";
import { Directory, Filesystem } from "@capacitor/filesystem";
import type { RangeResponse, Source } from "pmtiles";
import { cutieBrowser, descarcare } from "./descarcare";

/** Cum ajung octeții din fișierul de pe telefon la hartă. Proba le compară. */
export type Metoda = "punte" | "direct";

export interface Fisier { nume: string; octeti: number; sha256: string }
type Dreptunghi = [vest: number, sud: number, est: number, nord: number];
export interface Masiv { id: string; nume: string; /** Grupa din lista de hărți. */ zona?: string; /** Codul țării, doar la bucățile din afara României. */ tara?: string; bbox: Dreptunghi; fisiere: Fisier[] }
/** O țară din lume.json. Bucățile ei stau în lume-<id>.json și se cer abia când le vrea cineva: în toată lumea sunt mii. */
export interface Tara { id: string; nume: string; bbox: Dreptunghi; bucati: number; octeti: number }
/** `baza`: harta lumii la zoom mic, luată odată cu prima bucată din afara țării. */
interface Lume { baza: Fisier; tari: Tara[] }
interface Manifest { baza: Fisier; masive: Masiv[] }

const DOSAR = "pachete";
const BUCATA = 3 * 256 * 1024; // multiplu de 3, ca bucățile base64 să se lipească fără umplutură
const nativ = Capacitor.isNativePlatform();
const inBrowser = new Map<string, Blob>();

export const citiri: number[] = [];
export let octetiCititi = 0;
export function golesteCitiri() { citiri.length = 0; octetiCititi = 0; }

const base64 = (b: Blob) => new Promise<string>((ok, nu) => {
  const r = new FileReader();
  r.onload = () => ok((r.result as string).split(",", 2)[1] ?? "");
  r.onerror = () => nu(r.error);
  r.readAsDataURL(b);
});

function dinBase64(s: string): ArrayBuffer {
  const t = atob(s), o = new Uint8Array(t.length);
  for (let i = 0; i < t.length; i++) o[i] = t.charCodeAt(i);
  return o.buffer;
}

async function marime(cale: string) {
  try { return (await Filesystem.stat({ path: cale, directory: Directory.Data })).size; } catch { return -1; }
}

function dinMemorie<T>(cheie: string, altfel: T): T {
  try { return (JSON.parse(localStorage.getItem(cheie) ?? "null") as T | null) ?? altfel; } catch { return altfel; }
}
/** Amprentele fișierelor scrise și verificate pe telefon. */
const scrise = dinMemorie<Record<string, string>>("scrise", {});
const tineMinte = () => localStorage.setItem("scrise", JSON.stringify(scrise));

let catalog: Manifest = { baza: { nume: "", octeti: 0, sha256: "" }, masive: [] };
/** Masivele de pe telefon, așa cum erau când s-au descărcat: serverul poate avea între timp altele. */
let puse = dinMemorie<Masiv[]>("puse", []);
function tinePuse(l: Masiv[]) { puse = l; localStorage.setItem("puse", JSON.stringify(l)); }

let lume = dinMemorie<Lume | null>("lume", null);
const aduse = new Map<string, Masiv[]>();
export const tari = (): readonly Tara[] => lume?.tari ?? [];
/** Bucățile unei țări, dacă lista ei a venit deja. */
export const dinTara = (id: string) => aduse.get(id);
export const BAZA_LUMII = "lume-baza.pmtiles";
export const areLumea = () => BAZA_LUMII in scrise;

export const instalate = () => puse;
/** Pe calculator, în browser: harta detaliată se citește de pe site, bucată cu bucată, și fără descărcare. */
let dePeNet = false;
export const vedeDePeNet = (da: boolean) => { dePeNet = da && !nativ; };
export const vedPeNet = () => dePeNet;
/** Masivele cu hartă detaliată: cele descărcate întâi, apoi, cu internet pe calculator, restul din România. */
export const laIndemana = (): Masiv[] => (dePeNet ? [...puse, ...catalog.masive.filter((m) => !puse.some((x) => x.id === m.id))] : puse);
/** Se vede doar cu internet. */
export const doarDePeNet = (id: string) => dePeNet && !peTelefon(id);
export const peTelefon = (id: string) => puse.some((m) => m.id === id);
/** Cele din catalog, plus cele de pe telefon pe care catalogul nu le mai are. */
export function masive(): Masiv[] {
  const l = [...catalog.masive, ...[...aduse.values()].flat()], are = new Set(l.map((m) => m.id));
  return [...l, ...puse.filter((m) => !are.has(m.id))];
}
export const octeti = (m: Masiv) => m.fisiere.reduce((s, f) => s + f.octeti, 0);
export const inMasiv = (m: Masiv, lon: number, lat: number) => lon > m.bbox[0] && lon < m.bbox[2] && lat > m.bbox[1] && lat < m.bbox[3];
export const areHarta = (lon: number, lat: number) => laIndemana().some((m) => inMasiv(m, lon, lat));
/** Cele mai puține hărți care acoperă punctele. La egalitate, cea cu mijlocul mai aproape de ele. Un punct fără nicio hartă se sare. */
export function acopera(puncte: readonly (readonly [lon: number, lat: number])[], din: readonly Masiv[]): Masiv[] {
  const alese: Masiv[] = [];
  for (let raman = puncte; raman.length;) {
    const [lon, lat] = raman[raman.length >> 1]!, departe = ({ bbox: [v, s, e, n] }: Masiv) => Math.hypot((v + e) / 2 - lon, (s + n) / 2 - lat);
    const [bun] = din.map((m) => ({ m, cate: raman.filter(([x, y]) => inMasiv(m, x, y)).length })).filter((x) => x.cate).sort((a, b) => b.cate - a.cate || departe(a.m) - departe(b.m));
    if (!bun) break;
    alese.push(bun.m); raman = raman.filter(([x, y]) => !inMasiv(bun.m, x, y));
  }
  return alese;
}
const deLuat = (m: Masiv) => m.fisiere.filter((f) => scrise[f.nume] !== f.sha256);
export const areVersiuneNoua = (m: Masiv) => peTelefon(m.id) && deLuat(m).length > 0;

// ---------- de unde se descarcă ----------
/** Aplicația le ia de pe site; în browser, hărțile vin de pe același server ca pagina. */
export const ADRESA = nativ ? "https://harta.ttr.quest/harti" : new URL("./harti", document.baseURI).href;
export const bun = (f: Fisier) => /^[a-z0-9-]+\.(pmtiles|bin|json)$/.test(f.nume) && f.octeti > 0 && /^[0-9a-f]{64}$/.test(f.sha256);
export const RASPUNS_GRESIT = "Serverul de hărți a trimis un răspuns greșit. Mai încearcă mai târziu.";
function manifestBun(t: string): Manifest {
  try {
    const m = JSON.parse(t) as Manifest;
    if (m.masive.length && m.masive.every((x) => /^[a-z0-9-]+$/.test(x.id) && typeof x.nume === "string" && (x.zona === undefined || typeof x.zona === "string") && x.bbox.length === 4 && x.bbox.every(Number.isFinite) && x.fisiere.length && x.fisiere.every(bun))) return m;
  } catch { /* nu e manifestul nostru */ }
  throw new Error(RASPUNS_GRESIT);
}
/** Ce hărți are serverul acum. */
export async function iaCatalog() {
  const { text } = await descarcare.text({ adresa: `${ADRESA}/manifest.json` });
  catalog = { ...manifestBun(text), baza: catalog.baza };
  await iaLumea();
  // Hărțile din alte țări care sunt pe telefon pot avea și ele versiuni noi.
  await Promise.all([...new Set(puse.flatMap((m) => m.tara ?? []))].map((t) => iaTara(t).catch(() => {})));
}
export function lumeBuna(t: string): Lume | null {
  try {
    const l = JSON.parse(t) as Lume;
    if (bun(l.baza) && l.baza.nume === BAZA_LUMII && l.tari.every((x) => /^[a-z]{2}$/.test(x.id) && typeof x.nume === "string" && x.bbox.length === 4 && x.bbox.every(Number.isFinite) && x.bucati > 0 && x.octeti > 0)) return l;
  } catch { /* nu e lista noastră */ }
  return null;
}
/** Un server fără hărțile lumii răspunde cu 404: rămâne ce se știa, iar România merge oricum. */
async function iaLumea() {
  const l = await descarcare.text({ adresa: `${ADRESA}/lume.json` }).then((r) => lumeBuna(r.text), () => null);
  if (l) { lume = l; localStorage.setItem("lume", JSON.stringify(l)); }
}
export async function iaTara(id: string): Promise<Masiv[]> {
  const are = aduse.get(id);
  if (are) return are;
  if (!/^[a-z]{2}$/.test(id)) throw new Error(RASPUNS_GRESIT);
  const l = manifestBun((await descarcare.text({ adresa: `${ADRESA}/lume-${id}.json` })).text).masive.map((m) => ({ ...m, tara: id }));
  aduse.set(id, l);
  return l;
}
/** Hărțile dintr-un loc, și dacă lista țării nu a venit încă. Fără semnal, cele știute. */
export async function hartiLa(lon: number, lat: number): Promise<Masiv[]> {
  const aici = () => masive().filter((m) => inMasiv(m, lon, lat));
  if (aici().length) return aici();
  const l = tari().filter(({ bbox: [v, s, e, n] }) => lon >= v && lon <= e && lat >= s && lat <= n);
  await Promise.all(l.map((t) => iaTara(t.id).catch(() => {})));
  return aici();
}

// ---------- pe telefon ----------
/** Harta țării vine în aplicație și se mută la prima pornire în memoria permanentă, de unde se citește ca masivele. */
async function punBaza(f: Fisier): Promise<boolean> {
  const cale = `${DOSAR}/${f.nume}`;
  if (nativ ? scrise[f.nume] === f.sha256 && (await marime(cale)) === f.octeti : inBrowser.has(f.nume)) return false;
  const blob = new Blob([await (await fetch(`./pachete/${f.nume}`)).arrayBuffer()]);
  if (!nativ) { inBrowser.set(f.nume, blob); return true; }
  await scriePeTelefon(f, blob);
  return true;
}
async function scriePeTelefon(f: Fisier, blob: Blob) {
  const cale = `${DOSAR}/${f.nume}`, part = `${cale}.part`;
  try {
    await Filesystem.writeFile({ path: part, directory: Directory.Data, data: "", recursive: true });
    for (let i = 0; i < blob.size; i += BUCATA) await Filesystem.appendFile({ path: part, directory: Directory.Data, data: await base64(blob.slice(i, i + BUCATA)) });
    if ((await marime(part)) !== f.octeti) throw new Error("scriere incompletă");
  } catch {
    await Filesystem.deleteFile({ path: part, directory: Directory.Data }).catch(() => {});
    throw new Error("Nu am putut scrie harta. Mai e loc pe telefon?");
  }
  // Doar harta veche: `arunca` ar șterge și `.part`-ul abia scris.
  if ((await marime(cale)) >= 0) await Filesystem.deleteFile({ path: cale, directory: Directory.Data });
  await Filesystem.rename({ from: part, to: cale, directory: Directory.Data, toDirectory: Directory.Data });
  scrise[f.nume] = f.sha256; tineMinte();
}
/** Ca `aduce`, dar dintr-un dosar care vine în aplicație. Doar pentru APK-ul de probă, vezi `TRASEE_IN_APK`. */
export async function aduceDinAplicatie(dosar: string, f: Fisier) {
  if (await exista(f)) return;
  const r = await fetch(`${dosar}/${f.nume}`);
  if (!r.ok) throw new Error(`Lipsește din aplicație: ${f.nume}`);
  const blob = await r.blob();
  if (nativ) { await scriePeTelefon(f, blob); return; }
  await (await cutieBrowser()).put(`/${f.nume}`, new Response(blob));
  scrise[f.nume] = f.sha256; tineMinte();
}
export async function arunca(nume: string) {
  delete scrise[nume]; tineMinte();
  if (!nativ) { inBrowser.delete(nume); await (await cutieBrowser()).delete(`/${nume}`); return; }
  for (const cale of [`${DOSAR}/${nume}`, `${DOSAR}/${nume}.part`]) if ((await marime(cale)) >= 0) await Filesystem.deleteFile({ path: cale, directory: Directory.Data });
}
/** Fișierul e întreg pe telefon? În browser îl și aduce în memorie. */
export async function exista(f: Fisier): Promise<boolean> {
  if (scrise[f.nume] !== f.sha256) return false;
  if (nativ) return (await marime(`${DOSAR}/${f.nume}`)) === f.octeti;
  const r = await (await cutieBrowser()).match(`/${f.nume}`);
  if (r) inBrowser.set(f.nume, await r.blob());
  return !!r;
}
const toate = async (l: Fisier[]) => (await Promise.all(l.map(exista))).every(Boolean);

/** La pornire. Întoarce câte milisecunde a durat mutarea hărții țării, sau 0 dacă era deja acolo. */
export async function pregateste(): Promise<number> {
  catalog = (await (await fetch("./pachete/manifest.json")).json()) as Manifest;
  const start = performance.now(), lucrat = await punBaza(catalog.baza);
  if (localStorage.getItem("puse") === null) {
    // Versiunile dinainte aduceau masivele din aplicație. Cele deja scrise întreg rămân, fără altă descărcare.
    const vechi: Masiv[] = [];
    for (const m of catalog.masive) if (await toate(m.fisiere)) vechi.push(m); else for (const f of m.fisiere) await arunca(f.nume);
    tinePuse(vechi);
    localStorage.removeItem("masive");
  } else {
    // O hartă ștearsă de sistem nu trebuie să oprească aplicația: iese din listă și se poate descărca iar.
    const bune: Masiv[] = [];
    for (const m of puse) if ((await Promise.all(m.fisiere.map(async (f) => (nativ ? (await marime(`${DOSAR}/${f.nume}`)) === f.octeti : exista(f))))).every(Boolean)) bune.push(m);
    if (bune.length !== puse.length) tinePuse(bune);
  }
  if (!nativ && lume && areLumea()) await exista(lume.baza);
  return lucrat ? performance.now() - start : 0;
}

/** Descarcă masivul, sau doar fișierele lui care s-au schimbat. `spune` primește cât la sută e gata. */
export async function descarcaMasiv(id: string, spune: (procent: number) => void) {
  await iaCatalog();
  const deAfara = puse.find((x) => x.id === id)?.tara ?? [...aduse].find(([, l]) => l.some((x) => x.id === id))?.[0];
  const m = (deAfara ? await iaTara(deAfara) : catalog.masive).find((x) => x.id === id);
  if (!m) throw new Error("Serverul nu mai are harta asta.");
  await aduce([...(m.tara && lume ? [lume.baza] : []), ...m.fisiere], spune);
  tinePuse([...puse.filter((x) => x.id !== id), m]);
}
/** Aduce fișierele care nu sunt deja întregi pe telefon. */
export async function aduce(fisiere: readonly Fisier[], spune: (procent: number) => void) {
  const lipsa: Fisier[] = [];
  for (const f of fisiere) if (!(await exista(f))) lipsa.push(f);
  const total = lipsa.reduce((s, f) => s + f.octeti, 0) || 1;
  let gata = 0;
  const l = await descarcare.addListener("progres", (p) => { if (p.nume === lipsa[0]?.nume) spune(Math.min(100, Math.round(((gata + p.octeti) / total) * 100))); });
  try {
    while (lipsa.length) {
      const f = lipsa[0]!;
      await descarcare.fisier({ adresa: `${ADRESA}/${f.nume}`, ...f });
      scrise[f.nume] = f.sha256; tineMinte();
      gata += f.octeti; lipsa.shift();
    }
  } finally { await l.remove(); }
}
export const opresteDescarcarea = () => descarcare.opreste();

export async function scoateMasiv(m: Masiv) {
  tinePuse(puse.filter((x) => x.id !== m.id));
  for (const f of m.fisiere) await arunca(f.nume);
  if (areLumea() && !puse.some((x) => x.tara)) await arunca(BAZA_LUMII);
}
export async function stergeTot() {
  localStorage.removeItem("scrise"); localStorage.setItem("puse", "[]"); localStorage.removeItem("puse3d");
  if (nativ) await Filesystem.rmdir({ path: DOSAR, directory: Directory.Data, recursive: true }).catch(() => {}); else await caches.delete("harti");
}

async function citeste(metoda: Metoda, nume: string, de: number, cat: number): Promise<ArrayBuffer> {
  if (!nativ) return inBrowser.get(nume)!.slice(de, de + cat).arrayBuffer();
  if (metoda === "punte") {
    const r = await Filesystem.readFile({ path: `${DOSAR}/${nume}`, directory: Directory.Data, offset: de, length: cat });
    return dinBase64(r.data as string);
  }
  // Fără antet `Range`: serverul local Capacitor de pe Android îl tratează greșit. Vezi MainActivity.java.
  const r = await fetch(`/_pachet/${nume}?de=${de}&cat=${cat}`);
  if (!r.ok) throw new Error(`Citire ${nume}: ${r.status}`);
  return r.arrayBuffer();
}

export const FARA_SEMNAL = "Harta de aici vine de pe internet, iar acum nu ai semnal.";
/** Un fișier întreg din pachet, de exemplu rețeaua de poteci. */
export async function citesteTot(nume: string): Promise<ArrayBuffer> {
  if (!nativ) {
    const b = inBrowser.get(nume);
    if (b) return b.arrayBuffer();
    const r = await fetch(`${ADRESA}/${nume}`).catch(() => { throw new Error(FARA_SEMNAL); });
    if (!r.ok) throw new Error(`Serverul de hărți a răspuns cu ${r.status}.`);
    return r.arrayBuffer();
  }
  return dinBase64((await Filesystem.readFile({ path: `${DOSAR}/${nume}`, directory: Directory.Data })).data as string);
}

export function sursa(metoda: Metoda, nume: string): Source | string {
  if (dePeNet && !inBrowser.has(nume)) return `${ADRESA}/${nume}`;
  return {
    getKey: () => nume,
    async getBytes(de, cat): Promise<RangeResponse> {
      const t = performance.now();
      const data = await citeste(metoda, nume, de, cat);
      citiri.push(performance.now() - t);
      octetiCititi += data.byteLength;
      return { data };
    },
  };
}
