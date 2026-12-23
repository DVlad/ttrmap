import { Capacitor } from "@capacitor/core";
import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";

/**
 * O listă păstrată într-un fișier JSON pe telefon, scrisă astfel încât o oprire la mijloc să nu piardă date.
 * `laGol` se cheamă când nu e nimic de citit: prima pornire sau un fișier stricat.
 */
export function depozit<T extends { id: string }>(fisier: string, laGol = () => {}) {
  let toate: T[] | null = null, citire: Promise<T[]> | null = null;
  // Scrierile se fac pe rând: două salvări deodată ar putea amesteca fișierele.
  let coada: Promise<unknown> = Promise.resolve();
  // O singură citire: a doua, terminată după o scriere, ar aduce înapoi lista veche.
  const lista = async (): Promise<T[]> => toate ?? (citire ??= citeste());
  async function citeste(): Promise<T[]> {
    let exista = false;
    for (const cale of [fisier, `${fisier}.nou`]) {
      try {
        const text = (await Filesystem.readFile({ path: cale, directory: Directory.Data, encoding: Encoding.UTF8 })).data as string;
        exista ||= cale === fisier;
        return (toate = JSON.parse(text) as T[]);
      } catch { /* încercăm copia */ }
    }
    // Dacă fișierul există, dar nu se poate citi, îl punem deoparte în loc să-l suprascriem.
    if (exista) await Filesystem.rename({ from: fisier, to: `${fisier}.stricat-${Date.now()}`, directory: Directory.Data, toDirectory: Directory.Data }).catch(() => {});
    laGol();
    return (toate = []);
  }
  // În browser pot fi deschise două taburi: fiecare scriere pornește de la fișier, nu de la lista ținută minte de tab.
  const taburi = Capacitor.isNativePlatform() ? undefined : globalThis.navigator?.locks;
  const singur = <R>(f: () => Promise<R>) => (taburi ? taburi.request(`depozit-${fisier}`, async () => { await citeste(); return f(); }) : f());
  /** Toate schimbările lui `f` ajung pe disc dintr-o scriere. Dacă întoarce aceeași listă, nu scrie nimic. */
  function schimba(f: (l: T[]) => T[]) {
    const p = coada.then(() => singur(async () => {
      const vechi = await lista(), l = f(vechi);
      if (l === vechi) return;
      const data = JSON.stringify(l);
      // Întâi fișierul nou, apoi cel vechi: mereu rămâne o copie întreagă.
      for (const path of [`${fisier}.nou`, fisier]) await Filesystem.writeFile({ path, directory: Directory.Data, data, encoding: Encoding.UTF8 });
      toate = l;
    }));
    coada = p.catch(() => {});
    return p;
  }
  return { lista, schimba, pune: (t: T) => schimba((l) => [t, ...l.filter((x) => x.id !== t.id)]), scoate: (id: string) => schimba((l) => l.filter((x) => x.id !== id)) };
}
