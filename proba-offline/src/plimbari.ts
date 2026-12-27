import { descarcare } from "./descarcare";
import { ADRESA, aduce, aduceDinAplicatie, arunca, bun, citesteTot, exista, type Fisier, RASPUNS_GRESIT, vedPeNet } from "./pachet";

/**
 * Lista plimbărilor 3D și descărcarea lor. Lista vine de pe serverul de hărți (`3d.json`), cu tot ce trebuie hărții: linia, zonele periculoase,
 * textele. Lumea fiecăreia e un fișier separat, `3d-<id>.bin`, pe care îl ia doar cine vrea. Așa, un traseu nou apare fără altă versiune de aplicație.
 */
export interface Plimbare { id: string; nume: string; descriere: string; lungime: number; /** Din câți în câți metri sunt punctele din `linie`. */ pas: number; /** Linia, așa cum vine în listă, vezi `desfa`. */ urma: string; /** Cum se cheamă mersul în sensul scris și cel întors. */ sensuri: [string, string]; /** Mers de la coadă la cap; metrii se numără tot de la pornire. */ intors?: boolean; periculoase: [number, number][]; /** Cum se cheamă locurile, de la ce metru. */ locuri: { s: number; nume: string }[]; linie: [lon: number, lat: number][]; /** Ce motor îi trebuie, vezi `MOTOR`. */ motor: number; fisier: Fisier }

/** Motorul e în aplicație. Crește odată cu el când un traseu nou are nevoie de ceva ce motorul vechi nu știe: aplicațiile vechi nu îl mai arată. */
const MOTOR = 3;
/** APK de probă: lista și traseele vin în aplicație (`dist/trasee3d/`), ca să se poată încerca unele care nu sunt încă pe server. Pus de vite.config.ts. */
declare const TRASEE_IN_APK: boolean;
const IN_APK = "./trasee3d";
const CIFRE = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

const numar = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n), pereche = (x: unknown) => Array.isArray(x) && x.length === 2 && x.every(numar), text = (t: unknown) => typeof t === "string" && t.length > 0;
/**
 * Linia din listă, refăcută punct cu punct. Scrise sunt doar colțurile (`strange` din ../proba-3d/urma.mjs): al câtelea punct e fiecare, lon și lat în
 * milionimi de grad, ca diferență față de colțul dinainte, în cifre de câte 5 biți. O urmă greșită dă o linie goală.
 */
function desfa({ urma, lungime, pas }: Plimbare): Plimbare["linie"] {
  const linie: Plimbare["linie"] = [], cate = Math.floor(lungime / pas) + 1, c = [0, 0, 0] as [number, number, number]; let k = 0, n = 0, ori = 1;
  for (const l of urma) {
    const x = CIFRE.indexOf(l); if (x < 0) return [];
    n += (x & 31) * ori; ori *= 32; if (x > 31) continue;
    c[k++] += n % 2 ? -(n + 1) / 2 : n / 2; n = 0; ori = 1; if (k < 3) continue;
    k = 0; const de = linie.length - 1, [a, b] = linie[de] ?? [0, 0], la: [number, number] = [c[1] / 1e6, c[2] / 1e6];
    if (c[0] <= de || c[0] >= cate || (de < 0 && c[0] > 0)) return [];
    for (let i = de + 1; i < c[0]; i++) { const t = (i - de) / (c[0] - de); linie.push([a + (la[0] - a) * t, b + (la[1] - b) * t]); }
    linie.push(la);
  }
  return linie.length === cate ? linie : [];
}
const buna = (p: Plimbare) => /^[a-z0-9-]+$/.test(p.id) && text(p.nume) && text(p.descriere) && p.lungime > 20 && p.pas > 0 && p.sensuri.length === 2 && p.sensuri.every(text) && p.periculoase.every(pereche) && p.locuri.every((x) => numar(x.s) && text(x.nume))
  && text(p.urma) && p.linie.length > 1 && numar(p.motor) && p.fisier.nume === `3d-${p.id}.bin` && bun(p.fisier);
export function listaBuna(t: string): Plimbare[] | null {
  try { const l = (JSON.parse(t) as { trasee: Plimbare[] }).trasee.map((p) => ({ ...p, linie: desfa(p) })); return l.every(buna) ? l.filter((p) => p.motor <= MOTOR) : null; } catch { return null; }
}
const tinuta = (cheie: string) => listaBuna(localStorage.getItem(cheie) ?? "") ?? [];
const tine = (cheie: string, l: Plimbare[]) => localStorage.setItem(cheie, JSON.stringify({ trasee: l }, (k, v: unknown) => (k === "linie" ? undefined : v)));

/** Ultima listă de pe server și cele de pe telefon, așa cum erau la descărcare. */
let deLuat = tinuta("lista3d"), puse = tinuta("puse3d");
export const peTelefon3d = (id: string) => puse.some((p) => p.id === id);
/** Se poate porni acum: e pe telefon sau, pe calculator, vine singură de pe site. */
export const laIndemana3d = (p: Plimbare) => peTelefon3d(p.id) || vedPeNet();
export const areVersiuneNoua3d = (p: Plimbare) => { const s = deLuat.find((x) => x.id === p.id); return !!s && peTelefon3d(p.id) && s.fisier.sha256 !== puse.find((x) => x.id === p.id)!.fisier.sha256; };
export const plimbari = (): readonly Plimbare[] => [...puse, ...deLuat.filter((p) => !peTelefon3d(p.id))].sort((a, b) => a.nume.localeCompare(b.nume, "ro", { numeric: true }));

/** Lista de pe server. Unul fără plimbări răspunde cu 404: atunci nu sunt, iar restul aplicației merge. */
export async function iaPlimbarile() {
  const l = listaBuna(TRASEE_IN_APK ? await (await fetch(`${IN_APK}/3d.json`)).text() : (await descarcare.text({ adresa: `${ADRESA}/3d.json` })).text);
  if (!l) throw new Error(RASPUNS_GRESIT);
  deLuat = l; tine("lista3d", l);
}
/** La pornire: una ștearsă de sistem iese din listă și se poate descărca iar. */
export async function pregatestePlimbarile() {
  const intregi = await Promise.all(puse.map((p) => exista(p.fisier))), bune = puse.filter((_, i) => intregi[i]);
  if (bune.length !== puse.length) { puse = bune; tine("puse3d", bune); }
}
export async function descarcaPlimbarea(id: string, spune: (procent: number) => void) {
  await iaPlimbarile();
  const p = deLuat.find((x) => x.id === id);
  if (!p) throw new Error("Serverul nu mai are traseul ăsta.");
  await (TRASEE_IN_APK ? aduceDinAplicatie(IN_APK, p.fisier) : aduce([p.fisier], spune));
  await exista(p.fisier);
  puse = [...puse.filter((x) => x.id !== id), p]; tine("puse3d", puse);
}
export async function scoatePlimbarea(id: string) {
  const p = puse.find((x) => x.id === id);
  if (!p) return;
  puse = puse.filter((x) => x.id !== id); tine("puse3d", puse);
  await arunca(p.fisier.nume);
}
/** Ce îi trebuie paginii 3D ca să deschidă traseul. */
export async function traseul(p: Plimbare): Promise<unknown> {
  const flux = new Blob([await citesteTot(p.fisier.nume)]).stream().pipeThrough(new DecompressionStream("gzip"));
  return new Response(flux).json();
}
