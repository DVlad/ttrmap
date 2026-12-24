import { mini, type Iesit } from "./an";
import { contul, deIntrebat, istoricul, sAIncheiat, sePoateIntra, type Intrare } from "./cont";
import { SPORTURI, type Sport } from "./iesire";
import { km, m } from "./profil";
import { ic } from "./ui";

// Istoricul, același în aplicație (fila „Tu”) și în cont.html. Apăsările poartă data-f.
const esc = (s: string) => s.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`);
const ziua = (t: number) => new Date(t).toLocaleDateString("ro-RO", { weekday: "short", day: "numeric", month: "short" });
const ce = (x: Iesit) => `${ziua(x.start)}, ${x.sport ? `${(SPORTURI[x.sport as Sport] ?? "ieșire").toLowerCase()}, ` : ""}${km(x.lungime)}, urcare ${m(x.urcare)}${x.organizator ? "<br>Ai organizat-o tu" : ""}`;
export const intrebarea = (x: Intrare) => `<div class="intreb"><p><b>Ai fost la „${esc(x.nume)}”?</b><br>${ziua(x.start)}</p><div class="rand"><button data-f="nuAmFost" data-v="${x.id}">Nu</button><button class="tare" data-f="amFost" data-v="${x.id}">Am fost</button></div></div>`;
export const suma = (l: readonly Iesit[], f: (x: Iesit) => number) => l.reduce((s, x) => s + f(x), 0);
/** „O ieșire, 18,5 km”. */
export const peScurt = (l: readonly Iesit[]) => `${l.length === 1 ? "O ieșire" : `${l.length}${l.length % 100 > 19 || (l.length > 100 && l.length % 100 === 0) ? " de" : ""} ieșiri`}, ${km(suma(l, (x) => x.lungime))}`;

/** `sePoate`: ieșirea mai e aici și se poate deschide. `anul`: cel arătat deja sus, pe creastă. */
export function istoricHtml(iesiri: readonly Iesit[], sePoate: (id: string) => boolean, anul = 0): string {
  const l = istoricul(), ani = new Map<number, Iesit[]>();
  for (const x of iesiri) { const an = new Date(x.start).getFullYear(); ani.set(an, [...(ani.get(an) ?? []), x]); }
  const urmeaza = l.filter((x) => x.stare === "vin" && !sAIncheiat(x)).length;
  const rand = (x: Iesit) => {
    const text = `<span>${esc(x.nume)}<small>${ce(x)}</small></span>${mini(x.p)}`;
    return `<li>${x.traseu ? `<button class="cu-mini" data-f="vezi" data-v="${esc(x.traseu)}">${text}</button>` : `${sePoate(x.id) ? `<button class="cu-mini" data-f="iesire" data-v="${x.id}">${text}</button>` : `<p>${text}</p>`}<button class="scoate" data-f="uitaIesirea" data-v="${x.id}" data-intreaba="Sigur o scoți?" aria-label="Scoate din istoric: ${esc(x.nume)}">${ic("x")}</button>`}</li>`;
  };
  return `${deIntrebat().map(intrebarea).join("")}
    ${[...ani].map(([an, l]) => `<h2>${an === anul ? "Ieșirile tale" : an}</h2>${an === anul ? "" : `<p>${peScurt(l)}, urcare ${m(suma(l, (x) => x.urcare))}</p>`}
      <ul class="lista istoric">${l.map(rand).join("")}</ul>`).join("")}
    ${iesiri.length ? "" : `<p>Aici apar ieșirile de grup la care ai fost${anul ? " și turele înregistrate pe care le salvezi" : ""}.${urmeaza ? ` ${urmeaza === 1 ? "Una e" : `${urmeaza} sunt`} pe drum: după ea te întreb dacă ai ajuns.` : ""}</p>`}`;
}
export function contulHtml(): string {
  const c = contul();
  return c ? `<h2>Contul TTR</h2><p>Ești intrat ca <b>${esc(c.nume)}</b>. Istoricul îl vezi doar tu, pe orice telefon unde intri cu TTR.</p><div class="rand"><button data-f="iesiDinCont">Ieși din cont</button><button class="rau" data-f="uitaContul" data-intreaba="Sigur ștergi tot istoricul?">Șterge istoricul</button></div>
      <p class="nota">Serverul hărții ține numele tău, iar de la ieșiri numele, ziua, sportul, kilometrii, urcarea și dacă ai fost. Nu vede traseul și nici cine a mai venit.</p>`
    : !sePoateIntra() ? `<p class="nota">Istoricul stă doar aici, pe dispozitivul ăsta. În curând îl vei putea ține în contul TTR.</p>`
    : `<h2>Contul TTR</h2><p>Acum istoricul stă doar aici. Dacă intri cu TTR, îl ai pe orice telefon. Merge totul și fără cont.</p><div class="rand"><button class="tare" data-f="intraCuTtr">Intră cu TTR</button></div>`;
}
/** Butoanele care șterg întreabă o dată, pe ele însele. */
export function sigur(b: HTMLElement): boolean {
  if (!b.dataset.intreaba || b.dataset.sigur) return true;
  b.dataset.sigur = "1"; b.textContent = b.dataset.intreaba;
  return false;
}
