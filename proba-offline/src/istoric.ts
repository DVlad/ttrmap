import { contul, deIntrebat, istoricul, sAIncheiat, sePoateIntra, type Intrare } from "./cont";
import { SPORTURI, type Sport } from "./iesire";
import { km, m } from "./profil";

// Ecranul „Istoricul meu”, același în aplicație și în cont.html. Apăsările poartă data-f.
const esc = (s: string) => s.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`);
const ziua = (t: number) => new Date(t).toLocaleDateString("ro-RO", { weekday: "short", day: "numeric", month: "short" });
const ce = (x: Intrare) => `${ziua(x.start)}, ${(SPORTURI[x.sport as Sport] ?? "ieșire").toLowerCase()}, ${km(x.lungime)}${x.organizator ? "<br>Ai organizat-o tu" : ""}`;
export const intrebarea = (x: Intrare) => `<div class="intreb"><p><b>Ai fost la „${esc(x.nume)}”?</b><br>${ziua(x.start)}</p><div class="rand"><button data-f="nuAmFost" data-v="${x.id}">Nu</button><button class="tare" data-f="amFost" data-v="${x.id}">Am fost</button></div></div>`;

/** `sePoate`: ieșirea mai e aici și se poate deschide. */
export function istoricHtml(sePoate: (id: string) => boolean): string {
  const c = contul(), l = istoricul(), fost = l.filter((x) => x.stare === "fost"), ani = new Map<number, Intrare[]>();
  for (const x of fost) { const an = new Date(x.start).getFullYear(); ani.set(an, [...(ani.get(an) ?? []), x]); }
  const suma = (l: Intrare[], f: (x: Intrare) => number) => l.reduce((s, x) => s + f(x), 0);
  const urmeaza = l.filter((x) => x.stare === "vin" && !sAIncheiat(x)).length;
  return `${deIntrebat().map(intrebarea).join("")}
    ${[...ani].map(([an, l]) => `<h2>${an}</h2><p>${l.length === 1 ? "O ieșire" : `${l.length} ieșiri`}, ${km(suma(l, (x) => x.lungime))}, urcare ${m(suma(l, (x) => x.urcare))}</p>
      <ul class="lista istoric">${l.map((x) => `<li>${sePoate(x.id) ? `<button data-f="iesire" data-v="${x.id}">${esc(x.nume)}<small>${ce(x)}</small></button>` : `<p>${esc(x.nume)}<small>${ce(x)}</small></p>`}<button class="leg" data-f="uitaIesirea" data-v="${x.id}" data-intreaba="Sigur o scoți?" aria-label="Scoate din istoric: ${esc(x.nume)}">Scoate</button></li>`).join("")}</ul>`).join("")}
    ${fost.length ? "" : `<p>Aici apar ieșirile de grup la care ai fost.${urmeaza ? ` ${urmeaza === 1 ? "Una e" : `${urmeaza} sunt`} pe drum: după ea te întreb dacă ai ajuns.` : ""}</p>`}
    ${c ? `<h2>Contul TTR</h2><p>Ești intrat ca <b>${esc(c.nume)}</b>. Istoricul îl vezi doar tu, pe orice telefon unde intri cu TTR.</p><div class="rand"><button data-f="iesiDinCont">Ieși din cont</button><button class="rau" data-f="uitaContul" data-intreaba="Sigur ștergi tot istoricul?">Șterge istoricul</button></div>
      <p class="nota">Serverul hărții ține numele tău, iar de la ieșiri numele, ziua, sportul, kilometrii, urcarea și dacă ai fost. Nu vede traseul și nici cine a mai venit.</p>`
    : !sePoateIntra() ? `<p class="nota">Istoricul stă doar aici, pe dispozitivul ăsta. În curând îl vei putea ține în contul TTR.</p>`
    : `<h2>Contul TTR</h2><p>Acum istoricul stă doar aici. Dacă intri cu TTR, îl ai pe orice telefon. Merge totul și fără cont.</p><div class="rand"><button class="tare" data-f="intraCuTtr">Intră cu TTR</button></div>`}`;
}
/** Butoanele care șterg întreabă o dată, pe ele însele. */
export function sigur(b: HTMLElement): boolean {
  if (!b.dataset.intreaba || b.dataset.sigur) return true;
  b.dataset.sigur = "1"; b.textContent = b.dataset.intreaba;
  return false;
}
