import { Capacitor } from "@capacitor/core";
import { Directory, Filesystem } from "@capacitor/filesystem";
import type { RangeResponse, Source } from "pmtiles";

/** Cum ajung octeții din fișierul de pe telefon la hartă. Proba le compară. */
export type Metoda = "punte" | "direct";

interface Fisier { nume: string; octeti: number; sha256: string }
type Dreptunghi = [vest: number, sud: number, est: number, nord: number];
export interface Masiv { id: string; nume: string; bbox: Dreptunghi; fisiere: Fisier[] }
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

async function amprenta(b: ArrayBuffer) {
  const h = new Uint8Array(await crypto.subtle.digest("SHA-256", b));
  return Array.from(h, (x) => x.toString(16).padStart(2, "0")).join("");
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

let manifest: Manifest = { baza: { nume: "", octeti: 0, sha256: "" }, masive: [] };
let alese = dinMemorie<string[]>("masive", ["fagaras"]);
/** Toate masivele care se pot pune pe telefon, cu tot cu cele care sunt deja. */
export const masive = () => manifest.masive;
export const peTelefon = (id: string) => alese.includes(id);
export const instalate = () => manifest.masive.filter((m) => peTelefon(m.id));
export const octeti = (m: Masiv) => m.fisiere.reduce((s, f) => s + f.octeti, 0);
export const inMasiv = (m: Masiv, lon: number, lat: number) => lon > m.bbox[0] && lon < m.bbox[2] && lat > m.bbox[1] && lat < m.bbox[3];
export const areHarta = (lon: number, lat: number) => instalate().some((m) => inMasiv(m, lon, lat));

/**
 * Mută un fișier din aplicație în memoria permanentă a telefonului, ca o descărcare reală: fișier `.part`,
 * verificare, apoi redenumire. Întoarce false dacă era deja acolo.
 */
async function scrie(f: Fisier): Promise<boolean> {
  const cale = `${DOSAR}/${f.nume}`;
  if (nativ ? scrise[f.nume] === f.sha256 && (await marime(cale)) === f.octeti : inBrowser.has(f.nume)) return false;
  const date = await (await fetch(`./pachete/${f.nume}`)).arrayBuffer();
  if ((await amprenta(date)) !== f.sha256) throw new Error(`Fișierul ${f.nume} e stricat.`);
  const blob = new Blob([date]);
  if (!nativ) { inBrowser.set(f.nume, blob); return true; }
  const part = `${cale}.part`;
  try {
    await Filesystem.writeFile({ path: part, directory: Directory.Data, data: "", recursive: true });
    for (let i = 0; i < blob.size; i += BUCATA) {
      await Filesystem.appendFile({ path: part, directory: Directory.Data, data: await base64(blob.slice(i, i + BUCATA)) });
    }
    if ((await marime(part)) !== f.octeti) throw new Error("scriere incompletă");
  } catch {
    await Filesystem.deleteFile({ path: part, directory: Directory.Data }).catch(() => {});
    throw new Error("Nu am putut scrie toată harta. Mai e loc pe telefon?");
  }
  await arunca(f.nume);
  await Filesystem.rename({ from: part, to: cale, directory: Directory.Data, toDirectory: Directory.Data });
  scrise[f.nume] = f.sha256; tineMinte();
  return true;
}
async function arunca(nume: string) {
  delete scrise[nume]; tineMinte();
  if (!nativ) { inBrowser.delete(nume); return; }
  if ((await marime(`${DOSAR}/${nume}`)) >= 0) await Filesystem.deleteFile({ path: `${DOSAR}/${nume}`, directory: Directory.Data });
}

/** Aduce pe telefon harta de bază și masivele alese. Întoarce câte milisecunde a durat, sau 0 dacă erau deja acolo. */
export async function instaleaza(spune: (text: string) => void): Promise<number> {
  manifest = (await (await fetch("./pachete/manifest.json")).json()) as Manifest;
  const start = performance.now();
  let lucrat = false;
  spune("Pregătesc harta…");
  if (await scrie(manifest.baza)) lucrat = true;
  for (const m of instalate()) if (await scrieMasiv(m, spune)) lucrat = true;
  return lucrat ? performance.now() - start : 0;
}
async function scrieMasiv(m: Masiv, spune: (text: string) => void) {
  let lucrat = false, gata = 0;
  for (const f of m.fisiere) {
    spune(`Pun pe telefon ${m.nume}: ${Math.round((gata / octeti(m)) * 100)}% din ${(octeti(m) / 1e6).toFixed(1).replace(".", ",")} MB`);
    if (await scrie(f)) lucrat = true;
    gata += f.octeti;
  }
  return lucrat;
}

export async function puneMasiv(m: Masiv, spune: (text: string) => void) {
  await scrieMasiv(m, spune);
  alege([...alese.filter((x) => x !== m.id), m.id]);
}
export async function scoateMasiv(m: Masiv) {
  alege(alese.filter((x) => x !== m.id));
  for (const f of m.fisiere) await arunca(f.nume);
}
function alege(l: string[]) { alese = l; localStorage.setItem("masive", JSON.stringify(l)); }

export async function stergePachet() {
  localStorage.removeItem("scrise");
  if (nativ) await Filesystem.rmdir({ path: DOSAR, directory: Directory.Data, recursive: true }).catch(() => {});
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

/** Un fișier întreg din pachet, de exemplu rețeaua de poteci. */
export async function citesteTot(nume: string): Promise<ArrayBuffer> {
  if (!nativ) return inBrowser.get(nume)!.arrayBuffer();
  return dinBase64((await Filesystem.readFile({ path: `${DOSAR}/${nume}`, directory: Directory.Data })).data as string);
}

export function sursa(metoda: Metoda, nume: string): Source {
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
