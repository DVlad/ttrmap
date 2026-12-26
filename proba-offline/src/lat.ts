/** Ecranul de calculator: foaia de jos devine un panou în dreapta, iar harta rămâne mereu la vedere, lângă el. */
const larg = matchMedia("(min-width: 900px) and (min-height: 500px)");
export const pc = () => larg.matches;
const pune = () => document.documentElement.classList.toggle("pc", pc());
pune();
/** `f` se cheamă după ce fereastra trece dintr-o așezare în cealaltă. */
export function laSchimbare(f: () => void = () => {}) { larg.addEventListener("change", () => { pune(); f(); }); }
/** Cât din hartă acoperă foaia de jos. Panoul stă lângă hartă, deci nu acoperă nimic. */
export const subFoaie = (e: HTMLElement) => (pc() ? 0 : e.offsetHeight);
