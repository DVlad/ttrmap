import { depozit } from "./depozit";
import { peSegment, type Punct } from "./geo";

const ZI = 86400000;
/** `zile`: după cât dispare dacă nu o mai confirmă nimeni. 0 = rămâne până spune cineva că nu mai e. */
export const TIPURI = {
  urs: { nume: "Urs", grav: 2, zile: 2, icon: "M12 12c-3 0-5.5 3-5 5.5.4 2 3 1.5 5 1.5s4.6.5 5-1.5c.5-2.5-2-5.5-5-5.500zM5 10v.6M9 5.600v.7M15 5.600v.7M19 10v.6" },
  caini: { nume: "Câini de stână", grav: 1, zile: 2, icon: "M5 4l4 3h6l4-3v8a7 7 0 0 1-14 0zM9.5 11v.01M14.5 11v.01M10.5 15.500c1 .8 2 .8 3 0" },
  zapada: { nume: "Zăpadă, gheață", grav: 1, zile: 7, icon: "M12 3v18M4.2 7.500l15.6 9M19.8 7.500l-15.6 9" },
  rupta: { nume: "Potecă ruptă", grav: 2, zile: 60, icon: "M5 21c0-4.5 4.5-4 4.5-8M14.5 11c0-4 4.5-3.5 4.5-8M7 9.500l3 1.500M14 14l3 1.5" },
  copac: { nume: "Copac căzut", grav: 1, zile: 60, icon: "M12 3l5 7h-3l4 6H6l4-6H7zM12 16v5" },
  inchis: { nume: "Traseu închis", grav: 2, zile: 0, icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM7 12h10" },
  marcaj: { nume: "Marcaj lipsă", grav: 1, zile: 0, icon: "M12 3v18M5 5h12l3 3-3 3H5z" },
  apa: { nume: "Izvor secat", grav: 0, zile: 30, icon: "M12 3c4 5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 2-6 6-11zM4.5 5l15 15" },
  altceva: { nume: "Altceva", grav: 0, zile: 14, icon: "M12 3l9.5 17h-19zM12 9.500v4.500M12 17v.01" },
} as const;
export type Tip = keyof typeof TIPURI;

export interface Eveniment {
  id: string; tip: Tip; lon: number; lat: number; nota: string; creat: number;
  /** Ultima dată când cineva a spus că mai e acolo. */
  confirmat: number; da: number; nu: number;
  /** „Nu mai e”, spus de tine: dispare de pe hartă, dar rămâne de trimis la ceilalți. */
  gata: boolean;
  /** Fals până când ajunge la server. Serverul nu există încă. */
  trimis: boolean;
}

const cutie = depozit<Eveniment>("evenimente.json");
export const adauga = cutie.pune;
export const scoate = cutie.scoate;
export const eActiv = (e: Eveniment, acum = Date.now()) => !e.gata && (!TIPURI[e.tip].zile || acum - e.confirmat < TIPURI[e.tip].zile * ZI);
export const active = async () => (await cutie.lista()).filter((e) => e.tip in TIPURI && eActiv(e));
export const voteaza = (e: Eveniment, maiE: boolean) => cutie.pune({ ...e, da: e.da + (maiE ? 1 : 0), nu: e.nu + (maiE ? 0 : 1), confirmat: maiE ? Date.now() : e.confirmat, gata: !maiE, trimis: false });

export function acum(t: number, azi = Date.now()): string {
  const min = Math.round((azi - t) / 60000);
  if (min < 2) return "acum";
  if (min < 60) return `acum ${min} ${min < 20 ? "" : "de "}min`;
  const o = Math.round(min / 60);
  if (o < 24) return o === 1 ? "acum o oră" : `acum ${o} ${o < 20 ? "" : "de "}ore`;
  const z = Math.round(o / 24);
  return z === 1 ? "ieri" : `acum ${z} ${z < 20 ? "" : "de "}zile`;
}

export const PE_TRASEU = 60;
/** O trecere a traseului pe lângă un eveniment, la `la` metri de start. Pe dus-întors, același eveniment apare de două ori. */
export interface Trecere { cheie: string; e: Eveniment; la: number }

/** Aceeași regulă ca în native/Apropiere.java. */
export function treceri(puncte: readonly Punct[], dist: readonly number[], l: readonly Eveniment[]): Trecere[] {
  const r: Trecere[] = [];
  for (const e of l) {
    let min = Infinity, la = 0, k = 0;
    const inchide = () => { if (min < Infinity) r.push({ cheie: `${e.id}#${k++}`, e, la }); min = Infinity; };
    for (let i = 0; i < puncte.length - 1; i++) {
      const { t, d } = peSegment(e.lon, e.lat, puncte[i]!, puncte[i + 1]!);
      if (d > PE_TRASEU) inchide(); else if (d < min) { min = d; la = dist[i]! + (dist[i + 1]! - dist[i]!) * t; }
    }
    inchide();
  }
  return r.sort((a, b) => a.la - b.la);
}
