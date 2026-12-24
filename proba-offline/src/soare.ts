// Răsăritul și apusul, calculate pe telefon, după formulele din „Astronomy Answers”. Precizia e de un minut-două, la orizont liber.
const RAD = Math.PI / 180, ZI = 86400000, J1970 = 2440587.5, J2000 = 2451545;

/** Pentru ziua (de pe ceasul telefonului) în care cade `t`. `null`: soarele nu răsare sau nu apune în ziua aceea. */
export function soare(t: number, lon: number, lat: number): { rasarit: number; apus: number } | null {
  const lw = -lon * RAD, fi = lat * RAD, zile = new Date(t).setHours(12, 0, 0, 0) / ZI + J1970 - J2000, n = Math.round(zile - 0.0009 - lw / (2 * Math.PI));
  const ds = 0.0009 + lw / (2 * Math.PI) + n, M = RAD * (357.5291 + 0.98560028 * ds);
  const L = M + RAD * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M) + 102.9372) + Math.PI;
  const dec = Math.asin(Math.sin(L) * Math.sin(RAD * 23.4397)), corectie = 0.0053 * Math.sin(M) - 0.0069 * Math.sin(2 * L);
  const c = (Math.sin(-0.833 * RAD) - Math.sin(fi) * Math.sin(dec)) / (Math.cos(fi) * Math.cos(dec));
  if (Math.abs(c) > 1) return null;
  const amiaza = ds + corectie, jum = Math.acos(c) / (2 * Math.PI), ms = (j: number) => Math.round((j + J2000 - J1970) * ZI);
  return { rasarit: ms(amiaza - jum), apus: ms(amiaza + jum) };
}

const ceas = (t: number) => new Date(t).toLocaleTimeString("ro-RO", { hour: "2-digit", minute: "2-digit" });
/** În jos, din cinci în cinci: rezerva nu se umflă. */
const cat = (ms: number) => { const m = Math.floor(ms / 60000), r = m < 10 ? m : Math.floor(m / 5) * 5; return r >= 60 ? `${Math.floor(r / 60)}\u00a0h\u00a0${String(r % 60).padStart(2, "0")}` : `${r}\u00a0min`; };
export interface Lumina { text: string; rau: boolean }
/** Sub atât, o pauză de masă te prinde pe întuneric. */
const STRANS = 45 * 60000;
type Loc = { lon: number; lat: number };

/** Când ajungi față de apusul din ziua plecării. `mergi`: ești deja pe drum. */
export function fataDeApus(sosire: number, plecare: number, la: Loc): Lumina | null {
  const s = soare(plecare, la.lon, la.lat);
  if (!s) return null;
  const d = s.apus - sosire, cap = `Ajungi la ${ceas(sosire)}`;
  if (d <= 0) return { text: `${cap}, la ${cat(-d)} după apus. Ai nevoie de frontală.`, rau: true };
  return { text: `${cap}, cu ${cat(d)} înainte de apus.${d < STRANS ? " Fără pauze lungi." : ""}`, rau: d < STRANS };
}
/** Fără oră de plecare: până când poți porni ca să ajungi pe lumină, azi sau mâine. */
export function pornestePana(minute: number, la: Loc, acum = Date.now()): Lumina | null {
  for (const [zi, cand] of [["Azi", acum], ["Mâine", new Date(acum).setDate(new Date(acum).getDate() + 1)]] as const) {
    const s = soare(cand, la.lon, la.lat);
    if (!s) return null;
    const pana = s.apus - minute * 60000;
    if (pana < s.rasarit) { if (zi === "Azi" && acum < s.rasarit || zi === "Mâine") return { text: `Nu încape în lumina zilei: ${zi.toLowerCase()} sunt doar ${cat(s.apus - s.rasarit)}. Ai nevoie de frontală.`, rau: true }; continue; }
    if (pana > acum) return { text: `${zi} apune la ${ceas(s.apus)}. Pornește până la ${ceas(Math.floor(pana / 300000) * 300000)} ca să ajungi pe lumină.`, rau: false };
  }
  return null;
}
/** Când înregistrezi fără traseu. */
export function panaLaApus(la: Loc, acum = Date.now()): Lumina | null {
  const s = soare(acum, la.lon, la.lat);
  if (!s || acum < s.rasarit) return null;
  const d = s.apus - acum;
  return d <= 0 ? { text: `Soarele a apus la ${ceas(s.apus)}.`, rau: true } : { text: `Apusul e la ${ceas(s.apus)}, peste ${cat(d)}.`, rau: d < STRANS };
}
