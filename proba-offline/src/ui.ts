// Bucățile de ecran care se repetă, în stilul TTR.
const ICOANE = {
  harta: "M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14",
  trasee: "M6 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM9 16h6.5a3.5 3.5 0 0 0 0-7H12",
  ruta: "M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0c0 5.3-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  tinta: "M6 21V4M6 4h11l-3 4 3 4H6",
  oameni: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  jos: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
  sus: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12",
  om: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  cauta: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  stanga: "m15 18-6-6 6-6", dreapta: "m9 18 6-6-6-6", coboara: "m6 9 6 6 6-6", x: "M18 6 6 18M6 6l12 12", plus: "M12 5v14M5 12h14", bifa: "M5 12.5l4.5 4.5L19 7.5",
  atentie: "M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01",
  vreme: "M8 9a3.5 3.5 0 0 1 6-2.5M8 3v1M3 8h1M4.5 4.5l1 1M7 20h10a3.5 3.5 0 0 0 0-7 5 5 0 0 0-9.5 1A3 3 0 0 0 7 20z",
  stea: "m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z",
  schimba: "M8 4v16M4 8l4-4 4 4M16 20V4M12 16l4 4 4-4",
  apus: "M3 18h18M7 18a5 5 0 0 1 10 0M12 3v6M9.5 6.5 12 9l2.5-2.5M4.5 11.5l1.5 1.2M19.5 11.5 18 12.7M8 21.5h8",
  fulg: "M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5",
  poza: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3 16l5-6 4 5 3-3 6 6M15.5 8.5h.01",
  cub: "M12 2.5 20.5 7v10L12 21.5 3.5 17V7zM3.5 7 12 11.5 20.5 7M12 11.5v10",
  varf: "M2 20 9 7l4 7 2-3 7 9zM9 7V3h4l-1 1.5L13 6H9",
  chat: "M20 4H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3v4l5-4h8a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z",
  reglaje: "M4 7h10M18 7h2M16 5v4M4 17h4M12 17h8M10 15v4", trimite: "M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z",
} as const;
export type Icoana = keyof typeof ICOANE;
export const ic = (n: Icoana) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICOANE[n]}"/></svg>`;
export const MARCA = `<svg class="marca" viewBox="0 12 64 40" aria-hidden="true"><path d="M6 44 13 32l6 7 8-17c4-8 10-5 12 4 2 11 7 18 16 18" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="58" cy="44" r="4.5" fill="#ec6a50"/></svg>`;

export const inchide = (f = "inchidePeste") => `<button class="x" data-f="${f}" aria-label="Închide">${ic("x")}</button>`;
/** Titlul unei foi și butonul care o închide. */
export const cap = (titlu: string, f?: string, inainte = "") => `<div class="cap">${inainte}<h1${inainte ? ` style="flex:1"` : ""}>${titlu}</h1>${inchide(f)}</div>`;
export const mare = (cifra: string, ce: string) => `<p class="mare"><b>${cifra}</b><span>${ce}</span></p>`;
/** Capul cu cer al unui ecran întreg. `inapoi`: unde duce săgeata, când nu e o filă din meniu. */
export const cuCer = (titlu: string, rest = "", o: { inapoi?: string; creasta?: boolean } = {}) =>
  `<header class="cer${o.creasta ? " creasta" : ""}">${o.inapoi ? `<button class="inapoi" data-f="inapoi">${ic("stanga")}${o.inapoi}</button>` : ""}<h1>${titlu}</h1>${rest}</header>`;
export const campCauta = (id: string, ce: string, valoare: string, eticheta = ce) => `<div class="camp-cauta">${ic("cauta")}<input id="${id}" type="text" enterkeyhint="search" autocomplete="off" placeholder="${ce}" aria-label="${eticheta}" value="${valoare}" /></div>`;
export const lumina = (l: { text: string; rau: boolean } | null) => (l ? `<p class="apus${l.rau ? " rau" : ""}">${ic("apus")}<span>${l.text}</span></p>` : "");

export const FILE = { acasa: ["harta", "Hartă"], trasee: ["trasee", "Trasee"], iesiri: ["oameni", "Ieșiri"], harti: ["jos", "Descărcate"], istoric: ["om", "Tu"] } as const;
export type Fila = keyof typeof FILE;
/** Pe ecran lat încape și planificarea, iar harta se vede mereu, deci prima e căutarea. */
export const FILE_LATE = { acasa: ["cauta", "Caută"], planifica: ["ruta", "Planifică"], trasee: FILE.trasee, iesiri: FILE.iesiri, harti: FILE.harti, istoric: FILE.istoric } as const;
export type FilaLata = keyof typeof FILE_LATE;
export const meniul = (file: Readonly<Record<string, readonly [Icoana, string]>>, acum: string) => Object.entries(file).map(([k, [icoana, nume]]) => `<button data-f="${k}"${k === acum ? ` aria-current="page"` : ""}>${ic(icoana)}<span>${nume}</span></button>`).join("");
