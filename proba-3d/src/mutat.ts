// O rețetă al cărei început s-a mutat: scade `d` metri din toate locurile date față de potecă. Secțiunea 31 din UTMB pleacă acum de unde trece filmul,
// nu din capătul unui drum lateral; linia din `date/<id>.json` e scurtată la fel (`fara_inceput` în date/utmb.py). Câmpurile în metrii scenei rămân cum sunt.
import type { Reteta } from "./reteta";

const DE_LA_PANA_LA = ["periculoase", "lanturi", "drumuri", "curti", "linii", "imprejmuiri", "punti", "felinare", "codru", "sus", "fete", "plante", "radacini", "scari", "trepte", "iarba", "pereti", "hauri", "pasaje", "dale"] as const;
const IN_LOC = ["stanci", "stalpi", "marcaje", "arbori", "cioturi", "busteni", "tufe", "aflorimente", "fiare", "casePuse", "momai", "piloni", "turnuri", "jaloane", "colibe", "balti", "tablite", "panouri", "cruci", "harti", "avize", "oratorii"] as const;

export function mutat(r: Reteta, d: number): Reteta {
  const o = { ...r } as Record<string, unknown>, lista = (c: string) => o[c] as unknown[][] | undefined;
  for (const c of DE_LA_PANA_LA) if (lista(c)) o[c] = lista(c)!.map(([a, b, ...rest]) => [(a as number) - d, (b as number) - d, ...rest]);
  for (const c of IN_LOC) if (lista(c)) o[c] = lista(c)!.map(([a, ...rest]) => [(a as number) - d, ...rest]);
  if (r.tabara) o.tabara = r.tabara.map(([fel, s, ...rest]) => [fel, s - d, ...rest]);
  o.ancore = r.ancore.filter(([, s]) => s >= d).map(([t, s]) => [t, s - d]);
  o.bucati = r.bucati.map((b) => ({ ...b, de: b.de - d }));
  o.locuri = r.locuri.map((l) => ({ ...l, s: Math.max(0, l.s - d) }));
  o.ziduri = r.ziduri?.map((z) => ({ ...z, puncte: z.puncte.map(([s, ...rest]) => [s - d, ...rest]) }));
  return o as unknown as Reteta;
}
