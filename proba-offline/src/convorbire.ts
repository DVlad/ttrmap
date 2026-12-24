import { amCitit, areDeTrimis, chatul, curat, MAX_TEXT, necitite, reincearca, schimbaMesaje, scrieMesaj, stergeMesaj, type Chat, type DeTrimis, type EuChat, type Mesaj } from "./chat";
import { ic } from "./ui";

// Ecranul chatului, același în aplicație și în pagina din link. Stă peste tot restul, ca ce se redesenează dedesubt să nu îl atingă.

const esc = (s: string) => s.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`);
const ora = (t: number) => new Date(t).toLocaleTimeString("ro-RO", { hour: "2-digit", minute: "2-digit" });
const ziua = (t: number) => new Date(t).toDateString();
function numeZi(t: number): string {
  if (ziua(t) === ziua(Date.now())) return "Azi";
  if (ziua(t) === ziua(Date.now() - 86400000)) return "Ieri";
  return new Date(t).toLocaleDateString("ro-RO", { weekday: "long", day: "numeric", month: "long" });
}
/** Adresele devin linkuri, restul rămâne text. Punctul de la sfârșit e al propoziției. */
export const cuLinkuri = (s: string) => s.split(/(https?:\/\/[^\s<>"]*[^\s<>".,;:!?)'])/).map((x, i) => (i % 2 ? `<a href="${esc(x)}" target="_blank" rel="noopener noreferrer">${esc(x)}</a>` : esc(x))).join("");

/** Rândul din pagina ieșirii: ultimul mesaj și câte nu ai citit. */
export function randChat(c: Chat, om: string): string {
  const u: Mesaj | DeTrimis | undefined = c.deTrimis[c.deTrimis.length - 1] ?? c.mesaje[c.mesaje.length - 1], n = necitite(c, om);
  const al = u && (!("om" in u) || u.om === om) ? "Tu" : u ? esc(u.nume) : "";
  return `<ul class="lista rand-chat"><li><button class="cu-mini" data-f="chat">${ic("chat")}<span>Chat<small>${u ? `${al}: ${esc(u.text)}` : "Vorbiți despre ieșire"}</small></span>${n ? `<b class="necitite" aria-label="${n === 1 ? "un mesaj necitit" : `${n} mesaje necitite`}">${n > 99 ? "99+" : n}</b>` : ic("dreapta")}</button></li></ul>`;
}
export const mesajeNoi = (n: number) => (n === 1 ? "Un mesaj nou" : `${n} mesaje noi`);

export interface Deschis {
  radacina: string; id: string; secret: string; titlu: string; eu: EuChat;
  /** `nume`: cum s-a semnat în listă. `propus`: ce punem în câmp când încă nu a scris nimic. */
  nume: string; propus: string;
  /** Când serverul șterge ieșirea. */
  pana: number;
  /** A apăsat „înapoi”. */
  inapoi: () => void;
  spune: (t: string) => void;
}
/** Ce a rămas scris și netrimis când a închis chatul. */
const ciorne = new Map<string, string>();
const RAR = 30000, DES = 4000;

/** Deschide chatul peste ecran. Întoarce ce îl închide. */
export function deschideChatul(o: Deschis): () => void {
  const el = document.createElement("section"), { id, eu } = o, inceput = chatul(id).citit;
  el.id = "chat"; el.setAttribute("aria-label", `Chat, ${o.titlu}`);
  const semnat = o.nume || chatul(id).nume || "";
  el.innerHTML = `<header class="cer"><button class="inapoi" data-c="inapoi">${ic("stanga")}Ieșirea</button><h1>${esc(o.titlu)}</h1></header>
    <div class="mesaje" role="log" aria-label="Mesajele"></div>
    <button class="noi cu-ic" data-c="jos" hidden>${ic("coboara")}Mesaje noi</button>
    <footer><p class="stare" role="status" hidden></p>
      ${semnat ? "" : `<input type="text" class="nume" maxlength="40" autocomplete="name" placeholder="Cum te cheamă?" aria-label="Cum te cheamă" value="${esc(o.propus)}">`}
      <div class="scrie"><textarea rows="1" maxlength="${MAX_TEXT}" placeholder="Scrie un mesaj" aria-label="Mesajul tău" enterkeyhint="enter"></textarea><button class="tare icoana" data-c="trimite" aria-label="Trimite">${ic("trimite")}</button></div></footer>`;
  const ia = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!, lista = ia(".mesaje"), camp = ia<HTMLTextAreaElement>("textarea"), noi = ia(".noi"), stare = ia(".stare");
  let ales = "", scris = "", inchis = false, ceas = 0, pas = DES, vazut = 0, sigur = false;

  /** Primul mesaj necitit la deschidere. Cele venite cu chatul deschis nu mai au nevoie de linie. */
  let linia = "";
  const cautaLinia = () => { if (!linia && inceput > 0) linia = chatul(id).mesaje.find((x) => x.nr > inceput && x.om !== eu.om)?.id ?? ""; };
  let prima = true;

  const laCapat = () => lista.scrollHeight - lista.scrollTop - lista.clientHeight < 60;
  const laSfarsit = () => { lista.scrollTop = lista.scrollHeight; noi.hidden = true; };
  function bula(x: Mesaj | DeTrimis, meu: boolean, prima: boolean): string {
    const pleaca = !("nr" in x), oprit = pleaca && x.oprit, sterg = meu || !!eu.sef;
    return `<div class="mes${meu ? " meu" : ""}${prima ? " prima" : ""}" data-c="mes" data-m="${x.id}" tabindex="0">${prima && !meu ? `<b>${esc(x.nume)}</b>` : ""}<p>${cuLinkuri(x.text)}</p><small>${oprit ? "Nu s-a trimis" : pleaca ? (navigator.onLine ? "Se trimite…" : "Pleacă când ai semnal") : ora(x.ora)}</small></div>${ales === x.id ? `<div class="fapte${meu ? " meu" : ""}">${oprit ? `<button class="mic" data-c="iar">Încearcă din nou</button>` : ""}<button class="mic" data-c="copiaza">Copiază</button>${sterg ? `<button class="mic rau" data-c="sterge">${sigur ? "Sigur îl ștergi la toți?" : "Șterge"}</button>` : ""}</div>` : ""}`;
  }
  function deseneaza(jos = laCapat()) {
    const c = chatul(id), toate: (Mesaj | DeTrimis)[] = [...c.mesaje, ...c.deTrimis];
    let html = toate.length ? "" : `<p class="gol">Încă nu a scris nimeni. Întreabă, propune, anunță că întârzii.</p>`, inainte: { ora: number; om: string } | null = null;
    for (const x of toate) {
      const om = "om" in x ? x.om : eu.om, meu = om === eu.om;
      if (!inainte || ziua(inainte.ora) !== ziua(x.ora)) { html += `<h2>${numeZi(x.ora)}</h2>`; inainte = null; }
      if (x.id === linia) { html += `<h2 class="de-aici">Mesaje noi</h2>`; inainte = null; }
      html += bula(x, meu, !inainte || inainte.om !== om || x.ora - inainte.ora > 300000);
      inainte = { ora: x.ora, om };
    }
    if (html !== scris) { const y = lista.scrollTop; lista.innerHTML = scris = html; lista.scrollTop = y; }
    const ultim = c.mesaje.filter((x) => x.om !== eu.om).at(-1)?.nr ?? 0;
    if (jos) laSfarsit(); else if (ultim > vazut) noi.hidden = false;
    vazut = Math.max(vazut, ultim);
    if (document.visibilityState === "visible") amCitit(id);
  }
  function spuneStarea(t: string) { stare.textContent = t; stare.hidden = !t; }

  /** Des cât se vorbește, tot mai rar când e liniște. */
  async function tura() {
    clearTimeout(ceas);
    if (inchis || document.visibilityState !== "visible") return;
    const inainte = chatul(id).nr;
    try {
      const este = await schimbaMesaje(o.radacina, o.secret, id, eu);
      spuneStarea(este ? "" : Date.now() > o.pana ? "Chatul s-a șters de pe server. Aici a rămas ce era pe telefon." : "Ieșirea nu a ajuns încă la server. Ce scrii pleacă singur după ea.");
    } catch (e) {
      spuneStarea(e instanceof Error && !(e instanceof TypeError) && e.name !== "TimeoutError" && navigator.onLine ? e.message : areDeTrimis(chatul(id)) ? "Fără semnal. Mesajele pleacă singure când revine." : "Fără semnal. Vezi ce era pe telefon.");
      pas = Math.max(pas, 10000);
    }
    if (inchis) return;
    pas = chatul(id).nr > inainte ? DES : Math.min(RAR, pas * 1.25);
    if (prima) { prima = false; cautaLinia(); }
    deseneaza();
    clearTimeout(ceas); ceas = window.setTimeout(() => void tura(), pas);
  }
  const acum = () => { pas = DES; void tura(); };
  const inalt = () => { const jos = laCapat(); camp.style.height = "auto"; camp.style.height = `${Math.min(camp.scrollHeight, 140)}px`; if (jos) laSfarsit(); };
  function trimite() {
    const text = curat(camp.value), n = el.querySelector<HTMLInputElement>(".nume"), nume = (n ? n.value : semnat || chatul(id).nume || "").trim();
    if (!text) { camp.focus(); return; }
    if (!nume) { n!.focus(); o.spune("Scrie întâi cum te cheamă."); return; }
    if (Date.now() > o.pana) { o.spune("Chatul ieșirii s-a închis."); return; }
    scrieMesaj(id, nume, text); n?.remove();
    camp.value = ""; ciorne.delete(id); inalt(); camp.focus(); deseneaza(true); acum();
  }

  el.addEventListener("click", (e) => {
    const t = e.target as HTMLElement, b = t.closest<HTMLElement>("[data-c]"), c = b?.dataset.c;
    if (!b || t.closest("a")) return;
    const m = () => { const { mesaje, deTrimis } = chatul(id); return [...mesaje, ...deTrimis].find((x) => x.id === ales); };
    if (c === "inapoi") o.inapoi();
    else if (c === "trimite") trimite();
    else if (c === "jos") laSfarsit();
    // Cine selectează text nu vrea butoanele.
    else if (c === "mes") { if (getSelection()?.isCollapsed === false) return; const jos = laCapat(); ales = ales === b.dataset.m ? "" : b.dataset.m!; sigur = false; deseneaza(jos); }
    else if (c === "copiaza") { const x = m(); ales = ""; if (x) void navigator.clipboard.writeText(x.text).then(() => o.spune("Am copiat mesajul."), () => o.spune("Nu am putut copia.")); deseneaza(); }
    else if (c === "iar") { reincearca(id, ales); ales = ""; deseneaza(); acum(); }
    else if (c === "sterge") { if (!sigur) { sigur = true; deseneaza(); return; } stergeMesaj(id, ales); ales = ""; deseneaza(); acum(); }
  });
  lista.addEventListener("scroll", () => { if (laCapat()) noi.hidden = true; }, { passive: true });
  camp.addEventListener("input", () => { ciorne.set(id, camp.value); inalt(); });
  // Pe calculator Enter trimite; pe telefon e rând nou, iar trimiterea are butonul ei.
  el.addEventListener("keydown", (e) => {
    if (e.key === "Escape") o.inapoi();
    else if (e.key === "Enter" && e.target === camp && !e.shiftKey && !e.isComposing && matchMedia("(pointer: fine)").matches) { e.preventDefault(); trimite(); }
    else if (e.key === "Enter" && (e.target as HTMLElement).dataset.c === "mes") (e.target as HTMLElement).click();
  });
  // Tastatura nu micșorează pagina: fără asta, câmpul ar rămâne sub ea.
  const vv = window.visualViewport;
  const incape = () => { if (!vv) return; const jos = laCapat(); el.style.height = `${vv.height}px`; el.style.transform = `translateY(${vv.offsetTop}px)`; el.classList.toggle("tastatura", innerHeight - vv.height > 120); if (jos) laSfarsit(); };
  vv?.addEventListener("resize", incape); vv?.addEventListener("scroll", incape);
  const vad = () => { if (document.visibilityState === "visible") acum(); };
  document.addEventListener("visibilitychange", vad); window.addEventListener("online", vad);

  document.querySelector("#mesaj")!.before(el); document.body.classList.add("cu-chat");
  camp.value = ciorne.get(id) ?? ""; cautaLinia(); inalt(); incape(); deseneaza(true);
  const aici = lista.querySelector<HTMLElement>(".de-aici");
  if (aici) { lista.scrollTop = aici.offsetTop - 12; noi.hidden = laCapat(); }
  void tura();
  return () => {
    if (inchis) return;
    inchis = true; clearTimeout(ceas); amCitit(id); el.remove(); document.body.classList.remove("cu-chat");
    vv?.removeEventListener("resize", incape); vv?.removeEventListener("scroll", incape);
    document.removeEventListener("visibilitychange", vad); window.removeEventListener("online", vad);
  };
}
