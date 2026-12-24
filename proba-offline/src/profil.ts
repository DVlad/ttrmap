import { intre, type Punct } from "./geo";
import { laDistanta, PANTE, treapta, type Raport } from "./raport";

export const km = (m: number) => `${(m / 1000).toLocaleString("ro-RO", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} km`;
export const m = (v: number) => `${Math.round(v).toLocaleString("ro-RO")} m`;
export const durata = (min: number) => { const t = Math.max(0, Math.round(min / 5) * 5); return t >= 60 ? `${Math.floor(t / 60)} h ${String(t % 60).padStart(2, "0")}` : `${t} min`; };

const L = 340, H = 112, SUS = 14, JOS = 18;

/** Profilul de elevație, colorat după pantă. `aici` marchează locul în care ești. */
export function profil(r: Raport, aici?: number, semne: readonly { la: number; culoare: string }[] = []): string {
  if (r.puncte.length < 2) return "";
  // Minimum 100 m pe înălțime, ca o plimbare pe plat să nu arate ca un munte.
  const jos = r.minim - Math.max(0, 100 - (r.maxim - r.minim)) / 2, inalt = Math.max(100, r.maxim - r.minim);
  const x = (d: number) => (d / r.lungime) * L, y = (a: number) => H - JOS - ((a - jos) / inalt) * (H - SUS - JOS);
  const n = 170, arii: string[] = [], pct: [number, number, number][] = [];
  for (let k = 0; k <= n; k++) {
    const d = (r.lungime * k) / n, i = Math.min(laDistanta(r.dist, d), r.puncte.length - 2), l = r.dist[i + 1]! - r.dist[i]!;
    pct.push([x(d), y(r.alt[i]! + (r.alt[i + 1]! - r.alt[i]!) * (l ? (d - r.dist[i]!) / l : 0)), treapta(r.panta[i]!)]);
  }
  for (let k = 0; k < n; ) {
    let e = k + 1;
    while (e < n && pct[e]![2] === pct[k]![2]) e++;
    const bucata = pct.slice(k, e + 1);
    arii.push(`<path fill="${PANTE[pct[k]![2]]!.culoare}" d="M${bucata[0]![0].toFixed(1)} ${H - JOS}${bucata.map((p) => `L${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("")}L${bucata[bucata.length - 1]![0].toFixed(1)} ${H - JOS}Z"/>`);
    k = e;
  }
  const loc = aici === undefined ? "" : `<line x1="${x(aici)}" x2="${x(aici)}" y1="0" y2="${H - JOS}" stroke="#4f9bf5" stroke-width="3"/>`;
  return `<svg class="profil" viewBox="0 0 ${L} ${H}" preserveAspectRatio="none" role="img" aria-label="Profil de elevație, între ${m(r.minim)} și ${m(r.maxim)}">${arii.join("")}
    <polyline fill="none" stroke="#edebe6" stroke-width="1.6" vector-effect="non-scaling-stroke" points="${pct.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")}"/>${loc}
    ${semne.map((s) => `<path d="M${x(s.la)} ${H - JOS}V6" stroke="#fff" stroke-width="1.5"/><rect x="${x(s.la) - 4}" y="0" width="8" height="10" rx="2" fill="${s.culoare}" stroke="#fff"/>`).join("")}
    <line class="deget" x1="-9" x2="-9" y1="0" y2="${H - JOS}" stroke="#fff" stroke-width="1.5"/>
    <text x="0" y="${H - 4}">${m(r.minim)} – ${m(r.maxim)}</text><text x="${L}" y="${H - 4}" text-anchor="end">${km(r.lungime)}</text></svg><p class="citit">Trage cu degetul pe profil</p>`;
}

/** Degetul pe profil arată locul pe hartă, altitudinea și panta. */
export function atingeProfil(gazda: HTMLElement, r: Raport, arata: (p: Punct | null) => void) {
  const svg = gazda.querySelector<SVGSVGElement>(".profil"), text = gazda.querySelector(".citit"), deget = svg?.querySelector(".deget");
  if (!svg || !text || !deget) return;
  const misca = (e: PointerEvent) => {
    const c = svg.getBoundingClientRect(), f = Math.max(0, Math.min(1, (e.clientX - c.left) / c.width)), d = f * r.lungime;
    const i = Math.min(laDistanta(r.dist, d), r.puncte.length - 2), l = r.dist[i + 1]! - r.dist[i]!;
    deget.setAttribute("x1", String(f * L)); deget.setAttribute("x2", String(f * L));
    text.textContent = `Km ${(d / 1000).toFixed(1).replace(".", ",")}, ${m(r.alt[i]!)}, pantă ${Math.round(r.panta[i]!)}%, după ${durata(r.timp[i]! / 60)}`;
    arata(intre(r.puncte[i]!, r.puncte[i + 1]!, l ? (d - r.dist[i]!) / l : 0));
  };
  svg.addEventListener("pointerdown", (e) => { svg.setPointerCapture(e.pointerId); misca(e); });
  svg.addEventListener("pointermove", (e) => { if (e.buttons || e.pointerType === "mouse") misca(e); });
}
