import { intre, type Punct } from "./geo";
import { laDistanta, PANTE, treapta, type Raport } from "./raport";

export const km = (m: number) => `${(m / 1000).toLocaleString("ro-RO", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} km`;
export const m = (v: number) => `${Math.round(v).toLocaleString("ro-RO")} m`;
export const durata = (min: number) => { const t = Math.max(0, Math.round(min / 5) * 5); return t >= 60 ? `${Math.floor(t / 60)} h ${String(t % 60).padStart(2, "0")}` : `${t} min`; };

type Semn = { la: number; culoare: string };
type Loc = [x: number, y: number, treapta: number];
/** Linia profilului într-un dreptunghi lat de `L`, între `sus` și `jos`. */
export type Scara = Pick<Raport, "minim" | "maxim">;
export function linia(r: Raport, L: number, sus: number, jos: number, n = 170, { minim, maxim }: Scara = r): Loc[] {
  // Minimum 100 m pe înălțime, ca o plimbare pe plat să nu arate ca un munte.
  const inalt = Math.max(100, maxim - minim), baza = minim - (inalt - (maxim - minim)) / 2;
  return Array.from({ length: n + 1 }, (_, k): Loc => {
    const d = (r.lungime * k) / n, i = Math.min(laDistanta(r.dist, d), r.puncte.length - 2), l = r.dist[i + 1]! - r.dist[i]!;
    const a = r.alt[i]! + (r.alt[i + 1]! - r.alt[i]!) * (l ? (d - r.dist[i]!) / l : 0);
    return [(L * k) / n, jos - ((a - baza) / inalt) * (jos - sus), treapta(r.panta[i]!)];
  });
}
const cale = (l: readonly Loc[]) => l.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
/** Bucățile cu aceeași pantă, de la linie până jos. */
export function straturi(l: readonly Loc[], jos: number): { d: string; treapta: number }[] {
  const o: { d: string; treapta: number }[] = [];
  for (let k = 0; k < l.length - 1; ) {
    let e = k + 1;
    while (e < l.length - 1 && l[e]![2] === l[k]![2]) e++;
    const b = l.slice(k, e + 1);
    o.push({ d: `M${b[0]![0].toFixed(1)} ${jos}L${cale(b)}L${b[b.length - 1]![0].toFixed(1)} ${jos}Z`, treapta: l[k]![2] });
    k = e;
  }
  return o;
}
const desenStraturi = (l: readonly Loc[], jos: number) => straturi(l, jos).map((s) => `<path style="fill:${PANTE[s.treapta]!.culoare}" d="${s.d}"/>`).join("");
// Sub linie, culorile se pierd în fundal, ca straturile unui munte.
const pamant = (id: string, sus: number, jos: number) => `<defs><linearGradient id="${id}" x1="0" y1="${sus}" x2="0" y2="${jos}" gradientUnits="userSpaceOnUse"><stop offset="0" style="stop-color:var(--fond);stop-opacity:.1"/><stop offset=".5" style="stop-color:var(--fond);stop-opacity:.4"/><stop offset="1" style="stop-color:var(--fond)"/></linearGradient></defs>`;
/** Un punct rotund și când desenul e întins pe lățime. */
const bulina = (x: number, y: number, gros: number, culoare: string) => `<path d="M${x} ${y}h0" fill="none" style="stroke:${culoare}" stroke-width="${gros}" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;
const L = 390, H = 96;
const inauntru = (r: Raport) => `între ${m(r.minim)} și ${m(r.maxim)}`;

/** Profilul din foaia de jos. Cu `aici`, în navigare: ce ai mers e stins, ce urmează e aprins. */
export function profil(r: Raport, aici?: number, semne: readonly Semn[] = []): string {
  if (r.puncte.length < 2) return "";
  const l = linia(r, L, 14, H - 8), x = (d: number) => (d / r.lungime) * L, gros = `fill="none" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"`;
  const k = aici === undefined ? 0 : Math.min(l.length - 1, Math.max(0, Math.round((aici / r.lungime) * (l.length - 1))));
  const desen = aici === undefined
    ? `${pamant("pamant-mic", 0, H)}${desenStraturi(l, H)}<path fill="url(#pamant-mic)" d="M0 ${H}L${cale(l)}L${L} ${H}Z"/><path ${gros} class="linie" style="stroke:var(--text)" d="M${cale(l)}"/>`
    : `<path ${gros} class="linie" style="stroke:var(--mers)" d="M${cale(l.slice(0, k + 1))}"/><path ${gros} class="linie" style="stroke:var(--text)" d="M${cale(l.slice(k))}"/>${bulina(l[k]![0], l[k]![1], 20, "var(--fond)")}${bulina(l[k]![0], l[k]![1], 13, "var(--coral)")}`;
  return `<svg class="profil" viewBox="0 0 ${L} ${H}" preserveAspectRatio="none" role="img" aria-label="Profil de elevație, ${inauntru(r)}">${desen}
    ${semne.map((s) => `<g class="semn-ev"><path d="M${x(s.la)} ${H}V8" style="stroke:var(--text)" stroke-width="1.5"/><rect x="${x(s.la) - 4}" y="0" width="8" height="10" rx="2" fill="${s.culoare}" style="stroke:var(--text)"/></g>`).join("")}
    <line class="deget" x1="-99" x2="-99" y1="0" y2="${H}" style="stroke:var(--text)" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg><p class="citit"><span>${m(r.minim)} – ${m(r.maxim)}</span><span>${matchMedia("(hover: hover)").matches ? "Treci cu mausul" : "Trage cu degetul"}</span></p>`;
}

/** Ce e la fracția `f` din drum: „km 14,5, 1.687 m, 6%”. */
function la(r: Raport, f: number) {
  const d = f * r.lungime, i = Math.min(laDistanta(r.dist, d), r.puncte.length - 2), l = r.dist[i + 1]! - r.dist[i]!;
  return { d, i, punct: intre(r.puncte[i]!, r.puncte[i + 1]!, l ? (d - r.dist[i]!) / l : 0), text: `Km ${(d / 1000).toFixed(1).replace(".", ",")}, ${m(r.alt[i]!)}, ${Math.round(r.panta[i]!)}%` };
}
/** Degetul pe profil arată locul pe hartă, altitudinea și panta. */
export function atingeProfil(gazda: HTMLElement, r: Raport, arata: (p: Punct | null) => void) {
  const svg = gazda.querySelector<SVGSVGElement>(".profil"), text = gazda.querySelector(".citit"), deget = svg?.querySelector(".deget");
  if (!svg || !text || !deget) return;
  const misca = (e: PointerEvent) => {
    const c = svg.getBoundingClientRect(), f = Math.max(0, Math.min(1, (e.clientX - c.left) / c.width)), q = la(r, f);
    deget.setAttribute("x1", String(f * L)); deget.setAttribute("x2", String(f * L));
    text.textContent = `${q.text}, după ${durata(r.timp[q.i]! / 60)}`;
    arata(q.punct);
  };
  svg.addEventListener("pointerdown", (e) => { svg.setPointerCapture(e.pointerId); misca(e); });
  svg.addEventListener("pointermove", (e) => { if (e.buttons || e.pointerType === "mouse") misca(e); });
}

const HO = 200, SUS = 44, JOS = 172;
/** Profilul întreg, ca linie a orizontului sub cer. Cu `scara`, mai multe planuri se compară la aceeași înălțime. */
export function orizont(r: Raport, semne: readonly Semn[] = [], scara?: Scara): string {
  if (r.puncte.length < 2) return "";
  const l = linia(r, L, SUS, JOS, 220, scara), margine = `${cale(l)}L${L} ${HO}L0 ${HO}Z`;
  return `<div class="orizont" style="height:${HO}px"><svg viewBox="0 0 ${L} ${HO}" preserveAspectRatio="none" role="img" aria-label="Profilul traseului, ${inauntru(r)}">${pamant("pamant", SUS, HO)}<path style="fill:var(--fond)" d="M${margine}"/>${scara ? "" : `${desenStraturi(l, HO)}<path fill="url(#pamant)" d="M${margine}"/>`}<path fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round" vector-effect="non-scaling-stroke" d="M${cale(l)}"/>
    ${semne.map((s) => { const y = l[Math.round((s.la / r.lungime) * (l.length - 1))]![1], x = (s.la / r.lungime) * L; return bulina(x, y, 15, "#fff") + bulina(x, y, 10, s.culoare); }).join("")}</svg><i class="deget"></i><span class="scris"></span></div>`;
}
export const rigla = (r: Raport) => `<div class="rigla"><span>0</span><span>${km(r.lungime / 2)}</span><span>${km(r.lungime)}</span></div>`;
/** Până atingi profilul, eticheta stă pe locul cel mai înalt. */
export function atingeOrizontul(gazda: HTMLElement, r: Raport, scara?: Scara, arata: (p: Punct | null) => void = () => {}) {
  const e = gazda.querySelector<HTMLElement>(".orizont"), deget = e?.querySelector<HTMLElement>(".deget"), scris = e?.querySelector<HTMLElement>(".scris");
  if (!e || !deget || !scris) return;
  const l = linia(r, L, SUS, JOS, 220, scara), n = l.length - 1, varf = l.reduce((b, p, i) => (p[1] < l[b]![1] ? i : b), 0);
  const pune = (f: number, text: string) => {
    const lat = e.clientWidth, x = f * lat, y = l[Math.round(f * n)]![1];
    scris.textContent = text;
    deget.style.left = `${Math.min(lat - 10, Math.max(10, x))}px`; deget.style.top = `${y}px`;
    scris.style.left = `${Math.max(12, Math.min(lat - 12 - scris.offsetWidth, x - scris.offsetWidth / 2))}px`; scris.style.top = `${y - 42}px`;
  };
  const acasa = () => pune(varf / n, `Cel mai sus, ${m(r.maxim)}`), misca = (x: PointerEvent) => { const c = e.getBoundingClientRect(), f = Math.max(0, Math.min(1, (x.clientX - c.left) / c.width)); const q = la(r, f); pune(f, q.text); arata(q.punct); };
  e.addEventListener("pointerdown", misca);
  e.addEventListener("pointermove", (x) => { if (x.buttons || x.pointerType === "mouse") misca(x); });
  e.addEventListener("pointerleave", () => { acasa(); arata(null); });
  acasa();
}
