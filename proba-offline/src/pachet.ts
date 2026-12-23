import { Capacitor } from "@capacitor/core";
import { Directory, Filesystem } from "@capacitor/filesystem";
import type { RangeResponse, Source } from "pmtiles";

/** Cum ajung octeții din fișierul de pe telefon la hartă. Proba le compară. */
export type Metoda = "punte" | "direct";

interface Fisier { nume: string; octeti: number; sha256: string }
interface Manifest { versiune: string; fisiere: Fisier[] }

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

/**
 * Mută harta din aplicație în memoria permanentă a telefonului, ca o descărcare reală: fișier `.part`,
 * verificare, apoi redenumire. Întoarce câte milisecunde a durat, sau 0 dacă era deja acolo.
 */
export async function instaleaza(spune: (text: string) => void): Promise<number> {
  const manifest = (await (await fetch("./pachete/manifest.json")).json()) as Manifest;
  const gata = localStorage.getItem("versiune") === manifest.versiune;
  const start = performance.now();
  let lucrat = false;
  for (const f of manifest.fisiere) {
    const cale = `${DOSAR}/${f.nume}`;
    if (nativ && gata && (await marime(cale)) === f.octeti) continue;
    lucrat = true;
    spune(`Pun harta pe telefon: ${(f.octeti / 1e6).toFixed(1)} MB`);
    const date = await (await fetch(`./pachete/${f.nume}`)).arrayBuffer();
    if ((await amprenta(date)) !== f.sha256) throw new Error(`Fișierul ${f.nume} e stricat.`);
    const blob = new Blob([date]);
    if (!nativ) { inBrowser.set(f.nume, blob); continue; }
    const part = `${cale}.part`;
    await Filesystem.writeFile({ path: part, directory: Directory.Data, data: "", recursive: true });
    for (let i = 0; i < blob.size; i += BUCATA) {
      await Filesystem.appendFile({ path: part, directory: Directory.Data, data: await base64(blob.slice(i, i + BUCATA)) });
    }
    if ((await marime(part)) !== f.octeti) throw new Error(`Nu am putut scrie tot fișierul ${f.nume}. Mai e loc pe telefon?`);
    if ((await marime(cale)) >= 0) await Filesystem.deleteFile({ path: cale, directory: Directory.Data });
    await Filesystem.rename({ from: part, to: cale, directory: Directory.Data, toDirectory: Directory.Data });
  }
  localStorage.setItem("versiune", manifest.versiune);
  return lucrat ? performance.now() - start : 0;
}

export async function stergePachet() {
  localStorage.removeItem("versiune");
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
