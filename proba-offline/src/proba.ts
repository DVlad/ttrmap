import type { Map as Harta } from "maplibre-gl";
import { BALEA } from "./harta";
import { citiri, golesteCitiri, octetiCititi } from "./pachet";

/** Măsurătorile probei: cât de repede se citește și se mișcă harta pe telefonul acesta. */
const linii = new Map<string, string>();
export const nota = (cheie: string, valoare: string) => { linii.set(cheie, valoare); };
export const rezultate = () => [...linii].map(([k, v]) => `${k}: ${v}`).join("\n");
const percentila = (v: number[], p: number) => [...v].sort((a, b) => a - b)[Math.min(v.length - 1, Math.floor(v.length * p))] ?? 0;
export const ms = (v: number) => `${Math.round(v)} ms`;

/** Prima dată când harta a desenat tot ce avea de desenat. */
export const desenata = (h: Harta, maxim = 20000) => new Promise<boolean>((ok) => {
  const t = setTimeout(() => ok(false), maxim);
  h.once("idle", () => { clearTimeout(t); ok(true); });
});

export async function tur(h: Harta, spune: (t: string) => void) {
  const locuri: [string, [number, number], number][] = [
    ["Negoiu", [24.55857, 45.58505], 14], ["Călțun", [24.571, 45.583], 15], ["Moldoveanu", [24.7363, 45.5997], 14],
    ["tot masivul", [24.62, 45.56], 9.5], ["Bâlea Lac", BALEA, 14.5],
  ];
  golesteCitiri();
  const cadre: number[] = [];
  let inainte = 0, misca = false, gata = false;
  const cadru = (t: number) => {
    if (misca && inainte) cadre.push(t - inainte);
    inainte = misca ? t : 0;
    if (!gata) requestAnimationFrame(cadru);
  };
  requestAnimationFrame(cadru);
  const asteptari: number[] = [];
  let rateuri = 0;
  for (const [nume, centru, zoom] of locuri) {
    spune(`Test: ${nume}. Nu atinge ecranul.`);
    const sfarsit = new Promise((ok) => h.once("moveend", ok));
    misca = true;
    h.flyTo({ center: centru, zoom, duration: 4000, essential: true });
    await sfarsit;
    misca = false;
    const t = performance.now();
    if (!(await desenata(h))) rateuri++;
    asteptari.push(performance.now() - t);
  }
  gata = true;
  const medie = cadre.reduce((a, b) => a + b, 0) / cadre.length;
  nota("Mișcare", `${Math.round(1000 / medie)} cadre/s în medie, ${Math.round(1000 / percentila(cadre, 0.95))} în momentele grele`);
  nota("Sacadări peste 100 ms", String(cadre.filter((c) => c > 100).length));
  nota("Hartă completă după oprire", `${ms(percentila(asteptari, 0.5))}, cel mai mult ${ms(Math.max(...asteptari))}`);
  nota("Citiri din fișier", `${citiri.length}, ${(octetiCititi / 1e6).toFixed(1)} MB, mediana ${ms(percentila(citiri, 0.5))}, p95 ${ms(percentila(citiri, 0.95))}`);
  nota("Locuri nedesenate la timp", String(rateuri));
  const memorie = (performance as { memory?: { usedJSHeapSize: number } }).memory;
  if (memorie) nota("Memorie JavaScript", `${Math.round(memorie.usedJSHeapSize / 1e6)} MB`);
  spune("Test gata.");
}

