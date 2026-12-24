import { metri, type Punct } from "./geo";
import type { Raport } from "./raport";

/** Un loc de pe traseu la care ne interesează vremea. `dupa`: secunde de la pornire, după timpul de mers. */
export interface LocVreme { nume: string; lon: number; lat: number; alt: number; dupa: number }
/** O oră din prognoză. Precipitațiile și rafala sunt pentru ora care se încheie la `t`. `null`: modelul nu dă valoarea. */
export interface Ora {
  t: number; temp: number; simtit: number | null; ploaie: number; sansa: number | null; zapada: number;
  cod: number; vant: number; rafala: number | null; vizibil: number | null; zi: boolean;
}
export interface Prognoza { luata: number; ore: Ora[][] }

/** Pornirea, locul cel mai înalt și capătul. Cele care sunt practic în același loc se spun o singură dată. */
export function locuriVreme(r: Raport): LocVreme[] {
  const sus = r.alt.indexOf(Math.max(...r.alt)), u = r.puncte.length - 1;
  const loc = (nume: string, i: number): LocVreme => ({ nume, lon: r.puncte[i]!.lon, lat: r.puncte[i]!.lat, alt: Math.round(r.alt[i]!), dupa: r.timp[i]! });
  const aproape = (a: Punct, b: Punct, da: number) => metri(a.lon, a.lat, b.lon, b.lat) < 1500 && da < 150;
  const la = (i: number, j: number) => aproape(r.puncte[i]!, r.puncte[j]!, Math.abs(r.alt[i]! - r.alt[j]!));
  const o: LocVreme[] = [loc("Pornire", 0)];
  if (!la(0, sus) && !la(u, sus)) o.push(loc("Cel mai sus", sus));
  // La un dus-întors, capătul e pornirea, dar câteva ore mai târziu.
  o.push(loc(la(0, u) ? "Înapoi la pornire" : "Capăt", u));
  return o;
}

const CAMPURI = "temperature_2m,apparent_temperature,precipitation,precipitation_probability,snowfall,weather_code,wind_speed_10m,wind_gusts_10m,visibility,is_day";
/** Trei zecimale înseamnă vreo 100 m: ajunge pentru prognoză și nu spune exact pe unde mergi. */
export const adresa = (l: readonly LocVreme[]) =>
  `https://api.open-meteo.com/v1/forecast?latitude=${l.map((p) => p.lat.toFixed(3)).join()}&longitude=${l.map((p) => p.lon.toFixed(3)).join()}&elevation=${l.map((p) => p.alt).join()}&hourly=${CAMPURI}&forecast_days=7&timeformat=unixtime`;

type Coloane = Record<string, (number | null)[] | undefined>;
export function citeste(j: unknown, cate: number): Ora[][] {
  // Un singur loc vine ca obiect, mai multe ca listă.
  const l = (Array.isArray(j) ? j : [j]) as { hourly?: Coloane }[];
  if (l.length !== cate) throw new Error("Prognoza a venit incompletă.");
  return l.map(({ hourly: h }) => {
    const t = h?.time;
    if (!h || !t?.length) throw new Error("Prognoza a venit goală.");
    const v = (c: string, i: number) => h[c]?.[i] ?? null;
    return t.flatMap((s, i): Ora[] => {
      const temp = v("temperature_2m", i), cod = v("weather_code", i);
      // Spre sfârșitul celor șapte zile unele ore pot lipsi.
      if (s === null || temp === null || cod === null) return [];
      return [{ t: s * 1000, temp, simtit: v("apparent_temperature", i), ploaie: v("precipitation", i) ?? 0, sansa: v("precipitation_probability", i), zapada: v("snowfall", i) ?? 0, cod, vant: v("wind_speed_10m", i) ?? 0, rafala: v("wind_gusts_10m", i), vizibil: v("visibility", i), zi: v("is_day", i) !== 0 }];
    });
  });
}

const CUTIE = "vreme", CATE = 12;
const cheia = (l: readonly LocVreme[]) => l.map((p) => `${p.lat.toFixed(3)},${p.lon.toFixed(3)},${p.alt}`).join(";");
type Cutie = Record<string, Prognoza>;
function cutie(): Cutie { try { return (JSON.parse(localStorage.getItem(CUTIE) ?? "{}") ?? {}) as Cutie; } catch { return {}; } }
/** Prognoza luată înainte, dacă mai are ore de arătat. Pe munte, fără semnal, e singura. */
export function pastrata(l: readonly LocVreme[], acum = Date.now()): Prognoza | null {
  const p = cutie()[cheia(l)];
  return p?.ore.every((o) => (o[o.length - 1]?.t ?? 0) > acum) ? p : null;
}
export async function ia(l: readonly LocVreme[]): Promise<Prognoza> {
  const r = await fetch(adresa(l), { signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(r.status === 429 ? "Prea multe cereri de prognoză. Încearcă mai târziu." : `Prognoza nu răspunde (${r.status}).`);
  const p: Prognoza = { luata: Date.now(), ore: citeste(await r.json(), l.length) };
  const c = cutie(); c[cheia(l)] = p;
  const noi = Object.entries(c).sort((a, b) => b[1].luata - a[1].luata).slice(0, CATE);
  try { localStorage.setItem(CUTIE, JSON.stringify(Object.fromEntries(noi))); } catch { /* fără loc: rămâne doar pe ecran */ }
  return p;
}

/** Ora din prognoză cea mai apropiată de `t`, sau null dacă prognoza nu ajunge până acolo. */
export function laOra(ore: readonly Ora[], t: number): Ora | null {
  let b: Ora | null = null;
  for (const o of ore) if (!b || Math.abs(o.t - t) < Math.abs(b.t - t)) b = o;
  return b && Math.abs(b.t - t) <= 3600000 ? b : null;
}

export type Semn = "senin" | "noapte" | "variabil" | "nor" | "ceata" | "ploaie" | "ninsoare" | "furtuna";
export const SEMNE: Record<Semn, string> = {
  senin: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5",
  noapte: "M19 14.500A8 8 0 0 1 9.500 5 8 8 0 1 0 19 14.500z",
  variabil: "M8 9a3.500 3.500 0 0 1 6-2.500M8 3v1M3 8h1M4.500 4.500l1 1M7 20h10a3.500 3.500 0 0 0 0-7 5 5 0 0 0-9.500 1A3 3 0 0 0 7 20z",
  nor: "M7 18h10a4 4 0 0 0 0-8 5.500 5.500 0 0 0-10.500 1A3.500 3.500 0 0 0 7 18z",
  ceata: "M4 8h16M6 12h14M4 16h12M8 20h10",
  ploaie: "M7 14h10a4 4 0 0 0 0-8 5.500 5.500 0 0 0-10.500 1A3.500 3.500 0 0 0 7 14zM8 17l-1 3M12 17l-1 3M16 17l-1 3",
  ninsoare: "M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500",
  furtuna: "M7 13h10a4 4 0 0 0 0-8 5.500 5.500 0 0 0-10.500 1A3.500 3.500 0 0 0 7 13zM13 13l-3 4h4l-3 4",
};
/** Codurile WMO folosite de Open-Meteo. */
export function cer(o: Pick<Ora, "cod" | "zi">): { semn: Semn; text: string } {
  const c = o.cod;
  if (c >= 95) return { semn: "furtuna", text: c === 96 || c === 99 ? "Furtună cu grindină" : "Furtună" };
  if (c === 85 || c === 86) return { semn: "ninsoare", text: "Averse de ninsoare" };
  if (c >= 80) return { semn: "ploaie", text: c === 82 ? "Averse torențiale" : "Averse" };
  if (c >= 71) return { semn: "ninsoare", text: c === 75 ? "Ninsoare puternică" : "Ninsoare" };
  if (c === 66 || c === 67 || c === 56 || c === 57) return { semn: "ploaie", text: "Ploaie care îngheață" };
  if (c >= 61) return { semn: "ploaie", text: c === 65 ? "Ploaie puternică" : "Ploaie" };
  if (c >= 51) return { semn: "ploaie", text: "Burniță" };
  if (c >= 45) return { semn: "ceata", text: "Ceață" };
  if (c === 3) return { semn: "nor", text: "Înnorat" };
  if (c === 2) return { semn: "variabil", text: "Parțial noros" };
  return { semn: o.zi ? "senin" : "noapte", text: c === 1 ? "Mai mult senin" : "Senin" };
}

/** Ce merită spus înainte de plecare, pentru orele în care ești pe traseu. Cele mai grele întâi. */
export function avertizari(l: readonly LocVreme[], p: Prognoza, plecare: number): string[] {
  const o = new Map<string, { greu: number; text: string }>();
  const pune = (fel: string, greu: number, text: string) => { if ((o.get(fel)?.greu ?? -1) < greu) o.set(fel, { greu, text }); };
  const ora = (t: number) => new Date(t).toLocaleTimeString("ro-RO", { hour: "2-digit", minute: "2-digit" });
  const inceput = plecare + l[0]!.dupa * 1000, sfarsit = plecare + l[l.length - 1]!.dupa * 1000;
  l.forEach((loc, i) => {
    const ajungi = plecare + loc.dupa * 1000, unde = loc.nume === "Cel mai sus" ? "sus" : loc.nume.startsWith("Înapoi") ? "la întoarcere" : `la ${loc.nume.toLowerCase()}`;
    for (const h of p.ore[i]!) {
      // Furtuna contează oriunde pe toată durata; restul, doar în jurul orei la care ești acolo.
      if (h.t < inceput - 1800000 || h.t > sfarsit + 3600000) continue;
      if (h.cod >= 95) pune("furtuna", 1000 - (h.t - inceput) / 3600000, `Furtună posibilă pe la ${ora(h.t)}. Nu sta pe creastă.`);
      if (Math.abs(h.t - ajungi) > 5400000) continue;
      // La valori egale câștigă ora cea mai apropiată de sosire.
      if ((h.rafala ?? 0) >= 60) pune("vant", 500 + h.rafala! - Math.abs(h.t - ajungi) / 36e6, `Rafale de ${Math.round(h.rafala!)} km/h, ${unde}, pe la ${ora(h.t)}.`);
      if ((h.simtit ?? 0) <= -15) pune("frig", 400 - h.simtit!, `Se simt ${Math.round(h.simtit!)}°, ${unde}, pe la ${ora(h.t)}.`);
      if (h.zapada >= 1) pune("zapada", 350 + h.zapada, `Ninge tare, ${unde}, pe la ${ora(h.t)}: ${h.zapada.toFixed(1).replace(".", ",")} cm într-o oră.`);
      else if (h.ploaie >= 3) pune("ploaie", 300 + h.ploaie, `Plouă tare, ${unde}, pe la ${ora(h.t)}: ${h.ploaie.toFixed(1).replace(".", ",")} mm într-o oră.`);
      if (h.cod === 45 || h.cod === 48 || (h.vizibil ?? 1e5) < 1000) pune("ceata", 200, `Ceață, ${unde}, pe la ${ora(h.t)}.`);
    }
  });
  const capat = laOra(p.ore[l.length - 1]!, sfarsit);
  if (capat && !capat.zi) pune("noapte", 100, `Ajungi pe întuneric, pe la ${ora(sfarsit)}. Ia frontala.`);
  return [...o.values()].sort((a, b) => b.greu - a.greu).map((x) => x.text);
}
