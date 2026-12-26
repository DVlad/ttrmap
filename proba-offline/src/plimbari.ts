import { descarcare } from "./descarcare";
import { ADRESA, aduce, arunca, bun, citesteTot, exista, type Fisier, RASPUNS_GRESIT, vedPeNet } from "./pachet";

/**
 * Lista plimbărilor 3D și descărcarea lor. Lista vine de pe serverul de hărți (`3d.json`), cu tot ce trebuie hărții: linia, zonele periculoase,
 * textele. Lumea fiecăreia e un fișier separat, `3d-<id>.bin`, pe care îl ia doar cine vrea. Așa, un traseu nou apare fără altă versiune de aplicație.
 */
export interface Plimbare { id: string; nume: string; descriere: string; lungime: number; /** Din câți în câți metri sunt punctele din `linie`. */ pas: number; /** Cum se cheamă mersul în sensul scris și cel întors. */ sensuri: [string, string]; /** Mers de la coadă la cap; metrii se numără tot de la pornire. */ intors?: boolean; periculoase: [number, number][]; /** Cum se cheamă locurile, de la ce metru. */ locuri: { s: number; nume: string }[]; linie: [lon: number, lat: number][]; /** Ce motor îi trebuie, vezi `MOTOR`. */ motor: number; fisier: Fisier }

/** Motorul e în aplicație. Crește odată cu el când un traseu nou are nevoie de ceva ce motorul vechi nu știe: aplicațiile vechi nu îl mai arată. */
const MOTOR = 1;

const numar = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n), pereche = (x: unknown) => Array.isArray(x) && x.length === 2 && x.every(numar), text = (t: unknown) => typeof t === "string" && t.length > 0;
const buna = (p: Plimbare) => /^[a-z0-9-]+$/.test(p.id) && text(p.nume) && text(p.descriere) && p.lungime > 20 && p.pas > 0 && p.sensuri.length === 2 && p.sensuri.every(text) && p.periculoase.every(pereche) && p.locuri.every((x) => numar(x.s) && text(x.nume))
  && p.linie.length > 1 && p.linie.every(pereche) && numar(p.motor) && p.fisier.nume === `3d-${p.id}.bin` && bun(p.fisier);
export function listaBuna(t: string): Plimbare[] | null {
  try { const l = (JSON.parse(t) as { trasee: Plimbare[] }).trasee; return l.every(buna) ? l.filter((p) => p.motor <= MOTOR) : null; } catch { return null; }
}
const tinuta = (cheie: string) => listaBuna(localStorage.getItem(cheie) ?? "") ?? [];
const tine = (cheie: string, l: Plimbare[]) => localStorage.setItem(cheie, JSON.stringify({ trasee: l }));

/** Ultima listă de pe server și cele de pe telefon, așa cum erau la descărcare. */
let deLuat = tinuta("lista3d"), puse = tinuta("puse3d");
export const peTelefon3d = (id: string) => puse.some((p) => p.id === id);
/** Se poate porni acum: e pe telefon sau, pe calculator, vine singură de pe site. */
export const laIndemana3d = (p: Plimbare) => peTelefon3d(p.id) || vedPeNet();
export const areVersiuneNoua3d = (p: Plimbare) => { const s = deLuat.find((x) => x.id === p.id); return !!s && peTelefon3d(p.id) && s.fisier.sha256 !== puse.find((x) => x.id === p.id)!.fisier.sha256; };
export const plimbari = (): readonly Plimbare[] => [...puse, ...deLuat.filter((p) => !peTelefon3d(p.id))].sort((a, b) => a.nume.localeCompare(b.nume, "ro"));

/** Lista de pe server. Unul fără plimbări răspunde cu 404: atunci nu sunt, iar restul aplicației merge. */
export async function iaPlimbarile() {
  const l = listaBuna((await descarcare.text({ adresa: `${ADRESA}/3d.json` })).text);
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
  await aduce([p.fisier], spune);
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
