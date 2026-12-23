import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";

/** O listă păstrată într-un fișier JSON pe telefon, scrisă astfel încât o oprire la mijloc să nu piardă date. */
export function depozit<T extends { id: string }>(fisier: string) {
  let toate: T[] | null = null;
  // Scrierile se fac pe rând: două salvări deodată ar putea amesteca fișierele.
  let coada: Promise<unknown> = Promise.resolve();
  async function lista(): Promise<T[]> {
    if (toate) return toate;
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
    return (toate = []);
  }
  function scrie(f: (l: T[]) => T[]) {
    const p = coada.then(async () => {
      const l = f(await lista()), data = JSON.stringify(l);
      // Întâi fișierul nou, apoi cel vechi: mereu rămâne o copie întreagă.
      for (const path of [`${fisier}.nou`, fisier]) await Filesystem.writeFile({ path, directory: Directory.Data, data, encoding: Encoding.UTF8 });
      toate = l;
    });
    coada = p.catch(() => {});
    return p;
  }
  return { lista, pune: (t: T) => scrie((l) => [t, ...l.filter((x) => x.id !== t.id)]), scoate: (id: string) => scrie((l) => l.filter((x) => x.id !== id)) };
}
