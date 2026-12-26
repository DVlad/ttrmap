import { laSchimbare, subFoaie } from "./lat";
import { LngLatBounds, Marker, type Map as Harta } from "maplibre-gl";
import "./stil.css";
import "./tema";
import { salveazaFisier } from "./fisiere";
import type { Punct } from "./geo";
import { scrieGpx } from "./gpx";
import { BALEA, deseneaza, monteaza } from "./harta";
import { adresaIntrarii, areNetrimise, contul, dinIesire, euIn, intrarea, intreabaIntrarea, noteaza, sAIncheiat, sePoateIntra, sincronizeazaIstoricul, tineMinteEu, type Eu } from "./cont";
import { candva, iaIesirea, LITERE, omNou, pana, plina, puncteDin, RASPUNSURI, SPORTURI, trimiteRaspunsul, type Ce, type Iesire, type RaspunsVenit } from "./iesire";
import { chatul, schimbaMesaje } from "./chat";
import { deschideChatul, randChat } from "./convorbire";
import { intrebarea } from "./istoric";
import { eSecret, idLoc, secretNou } from "./loc";
import { Marcaje } from "./marcaje";
import type { Masiv, Tara } from "./pachet";
import { durata, km, m } from "./profil";

// Pagina unei ieșiri de grup, pentru cine nu are aplicația. Secretul e după # și nu ajunge la server.
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const esc = (s: string) => s.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`);
const radacina = new URL(".", document.baseURI).href.replace(/\/$/, ""), secret = location.hash.slice(1), INTRE = 60000;
const eAndroid = /Android/i.test(navigator.userAgent);
let h: Harta, nr = 0, d: Iesire | null = null, raspunsuri: RaspunsVenit[] = [], care = 0, faraNet = false, gata = false, semn: Marker | null = null, id = "";

let eu: Eu = { om: omNou(), scriere: secretNou() + secretNou(), nr: 0, nume: "", ce: null };
const tineMinte = () => tineMinteEu(id, (eu = { ...eu, secret }));
/** Istoricul merge și fără cont, în browserul ăsta. */
const inIstoric = (mereu: boolean) => { if (d) noteaza([dinIesire(id, d, eu, false)]); if (mereu || areNetrimise()) void sincronizeazaIstoricul(radacina).catch(() => {}); };

let ceas = 0;
function mesaj(t: string) { const e = $("#mesaj"); e.textContent = t; e.hidden = false; clearTimeout(ceas); ceas = window.setTimeout(() => { e.hidden = true; }, 5000); }
const spune = (titlu: string, text: string) => { $("#jos").innerHTML = `<h1>${titlu}</h1><p>${text}</p>`; };

function ecran() {
  if (!d) return;
  const { planuri, ales, sport, loc } = d, p = planuri[care]!, timp = sport === "drumetie" || sport === "schi", trecut = Date.now() > d.start + 2 * 86400000;
  const cont = contul(), intreb = intrarea(id), camp = document.querySelector<HTMLInputElement>("#numeEu"), nume = camp?.value ?? (eu.nume || cont?.nume || ""), scrie = !!camp && document.activeElement === camp, y = $("#jos").scrollTop;
  const lista = (Object.keys(RASPUNSURI) as Ce[]).map((c) => [c, raspunsuri.filter((x) => x.ce === c)] as const).filter(([, l]) => l.length);
  $("#jos").innerHTML = `<h1>${esc(d.nume)}</h1><p><b>${candva(d.start)}</b><br>${SPORTURI[sport]}${d.om ? `, cu ${esc(d.om)}` : ""}${d.unde ? `<br>Ne întâlnim: ${esc(d.unde)}` : ""}</p>
    ${d.anulata ? `<ul class="grija"><li>Ieșirea s-a anulat.</li></ul>` : ""}${faraNet ? "<p>Nu ai internet acum. Vezi ce era înainte.</p>" : ""}
    ${randChat(chatul(id), eu.om)}
    ${!d.anulata && intreb?.stare === "vin" && sAIncheiat(intreb) ? intrebarea(intreb) : eu.fost === false ? `<p>Ai spus că nu ai fost. <button class="leg" data-f="amFost">Am fost totuși</button></p>` : ""}
    ${d.anulata || trecut ? "" : `<h2>Vii?</h2><input id="numeEu" type="text" maxlength="40" autocomplete="name" placeholder="Cum te cheamă?" aria-label="Cum te cheamă" value="${esc(nume)}">
      <div class="alege">${(Object.keys(RASPUNSURI) as Ce[]).map((c) => `<button data-r="${c}" aria-pressed="${c === eu.ce}">${RASPUNSURI[c]}</button>`).join("")}</div>${plina(d, raspunsuri, eu.om) && eu.ce !== "vin" ? "<p>S-au ocupat locurile. Poți răspunde „Poate”, în caz că se eliberează unul.</p>" : ""}`}
    ${lista.map(([c, l]) => `<p><b>${RASPUNSURI[c]}${l.length > 1 ? `, ${l.length}` : ""}:</b> ${l.map((x) => esc(x.nume)).join(", ")}</p>`).join("")}${d.locuri ? `<p>Locuri: ${d.locuri}.</p>` : ""}
    <h2>${planuri.length > 1 ? "Planurile" : "Traseul"}</h2>
    ${planuri.length > 1 ? `<div class="alege variante">${planuri.map((x, i) => `<button data-p="${i}" aria-pressed="${i === care}">Planul ${LITERE[i]}${i === ales ? " ✓" : ""}<small>${km(x.lungime)}</small></button>`).join("")}</div><p>${care === ales ? `Mergem pe planul ${LITERE[care]}.` : `Rezervă${p.cand ? `: ${esc(p.cand)}` : ""}.`}</p>` : ""}
    <p><b>${esc(p.nume)}</b><br>${km(p.lungime)}, urcare ${m(p.urcare)}${timp ? `, ${durata(p.minute)} fără pauze` : ""}</p>
    ${p.atentii.length ? `<ul class="pericole">${p.atentii.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    <div class="rand"><button data-gpx>Ia traseul (GPX)</button><a class="buton" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${loc.lat.toFixed(5)},${loc.lon.toFixed(5)}">Locul întâlnirii</a></div>
    ${d.aduci ? `<h2>Ce luați</h2><p class="randuri">${esc(d.aduci)}</p>` : ""}${d.conduce || d.inchide ? `<p>${d.conduce ? `Conduce: <b>${esc(d.conduce)}</b>. ` : ""}${d.inchide ? `Încheie grupul: <b>${esc(d.inchide)}</b>.` : ""}</p>` : ""}
    <h2>Pe traseu, fără semnal</h2>${eAndroid ? `<p>Aplicația ține planurile și harta pe telefon și te avertizează când ieși de pe traseu.</p><div class="rand"><a class="buton" href="./apk/harta.apk" download>Ia aplicația</a><a class="buton" href="ttrharta://iesire/${secret}/${eu.om}/${eu.scriere}">Deschide în aplicație</a></div>` : `<p>Ia fișierele GPX cât ai internet și deschide-le în aplicația ta de hărți. Aplicația noastră e deocamdată doar pentru Android.</p>`}
    <h2>Istoricul tău</h2>${cont ? `<p>Ești intrat ca <b>${esc(cont.nume)}</b>. <a href="./cont.html">Vezi la ce ieșiri ai fost</a></p>` : !sePoateIntra() ? `<p><a href="./cont.html">Vezi la ce ieșiri ai fost</a></p>` : `<p>Dacă vrei să ții minte la ce ieșiri ai fost, intră cu contul TTR. Poți răspunde și fără.</p><div class="rand"><button data-f="intraCuTtr">Intră cu TTR</button><a class="buton" href="./cont.html">Vezi istoricul</a></div>`}
    <p class="nota">Oricine are linkul vede ieșirea, numele din listă și chatul. Serverul nu le poate citi și le șterge la 30 de zile după ieșire.${cont ? " În istoricul tău ține separat numele ieșirii, ziua, sportul, kilometrii, urcarea și dacă ai fost." : ""}</p>`;
  $("#jos").scrollTop = y;
  if (scrie) { const c = document.querySelector<HTMLInputElement>("#numeEu"); c?.focus(); c?.setSelectionRange(c.value.length, c.value.length); }
}
const linie = (p: readonly Punct[], culoare?: string): GeoJSON.Feature => ({ type: "Feature", properties: culoare ? { culoare } : {}, geometry: { type: "LineString", coordinates: p.map((q) => [q.lon, q.lat]) } });
function harta(incadreaza: boolean) {
  if (!d || !h) return;
  const l = d.planuri.map(puncteDin);
  deseneaza(h, "traseu", [...l.filter((_, i) => i !== care).map((p) => linie(p, "#8a8f96")), linie(l[care]!)]);
  if (!semn) { const e = document.createElement("div"); e.className = "reper capat"; e.innerHTML = `<span class="adunare"><svg viewBox="0 0 24 24"><path d="M6 21V4M6 4h11l-3 4 3 4H6"/></svg></span>`; semn = new Marker({ element: e }); }
  semn.setLngLat([d.loc.lon, d.loc.lat]).addTo(h);
  if (!incadreaza) return;
  const b = new LngLatBounds();
  for (const p of l) for (const q of p) b.extend([q.lon, q.lat]);
  h.fitBounds(b, { padding: { top: 40, left: 40, right: 40, bottom: subFoaie($("#jos")) + 24 }, maxZoom: 15, animate: false });
}

async function intreaba() {
  const v = await iaIesirea(radacina, secret, nr);
  if (!v) { if (!d) return spune("Ieșirea nu se vede", "Fie telefonul organizatorului nu a avut încă semnal, fie ieșirea a trecut de mult. Lasă pagina deschisă: se uită singură din nou."); gata = true; return; }
  raspunsuri = v.raspunsuri;
  const al = raspunsuri.find((x) => x.om === eu.om);
  if (al && al.nr >= eu.nr) Object.assign(eu, { nume: al.nume, ce: al.ce, nr: al.nr, fost: al.fost }); else if (!al && eu.ce) eu.ce = null;
  // Chatul vine după răspunsuri: dacă nu merge, restul paginii tot se vede.
  await schimbaMesaje(radacina, secret, id, eu).catch(() => {});
  if (!v.d) return;
  if (d && d.ales !== v.d.ales) mesaj(`Trecem pe planul ${LITERE[v.d.ales]}.`);
  if (!d || d.ales !== v.d.ales || !v.d.planuri[care]) care = v.d.ales;
  d = v.d; nr = v.nr; document.title = d.nume;
}
let merge = false;
async function tura(prima = false) {
  if (merge || gata) return;
  merge = true;
  const vechi = nr;
  try { await intreaba(); faraNet = false; } catch (e) {
    faraNet = true;
    if (e instanceof DOMException && e.name === "OperationError") { gata = true; spune("Linkul nu e întreg", "Cere-l din nou și deschide-l exact cum l-ai primit."); }
    else if (!d) spune("Nu ajung la server", "Verifică internetul. Încerc din nou singur.");
  } finally { merge = false; }
  if (!d) return;
  inIstoric(prima); ecran(); if (prima || vechi !== nr) harta(prima || !vechi);
}
let inchideChatul: (() => void) | null = null;
function deschide() {
  if (!d || inchideChatul) return;
  // „Înapoi” al telefonului închide chatul, nu pagina.
  history.pushState(1, "");
  inchideChatul = deschideChatul({ radacina, id, secret, titlu: d.nume, eu, nume: eu.nume, propus: document.querySelector<HTMLInputElement>("#numeEu")?.value.trim() || contul()?.nume || "", pana: pana(d), inapoi: () => history.back(), spune: mesaj });
}
window.addEventListener("popstate", () => {
  if (!inchideChatul) return;
  inchideChatul(); inchideChatul = null;
  // Numele scris în chat e bun și la răspuns.
  const camp = document.querySelector<HTMLInputElement>("#numeEu");
  if (camp && !camp.value.trim()) camp.value = chatul(id).nume ?? "";
  ecran();
});
async function raspunde(ce: Ce, fost?: boolean) {
  const nume = (document.querySelector<HTMLInputElement>("#numeEu")?.value ?? eu.nume).trim();
  if (!nume) { $("#numeEu").focus(); mesaj("Scrie întâi cum te cheamă."); return; }
  if (ce === "vin" && eu.ce !== "vin" && plina(d!, raspunsuri, eu.om)) { mesaj("S-au ocupat locurile."); return; }
  const nou: Eu = { ...eu, nume, ce, fost, nr: Math.max(Date.now(), eu.nr + 1) };
  const r = await trimiteRaspunsul(radacina, secret, nou, { nume, ce, fost }).catch(() => null);
  if (!r?.ok) { mesaj(!r ? "Nu ai internet. Încearcă din nou." : r.status === 409 ? "Lista e plină. Scrie-i organizatorului." : "Nu am putut trimite. Încearcă din nou."); return; }
  eu = nou; tineMinte(); mesaj(fost === undefined ? "Am trimis răspunsul." : fost ? "Ți-am trecut-o în istoric." : "Am notat că nu ai fost."); await tura(); ecran();
}
document.addEventListener("click", (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>("[data-r], [data-p], [data-gpx], [data-f]");
  if (!b || !d) return;
  if (b.dataset.f === "chat") deschide();
  else if (b.dataset.r) void raspunde(b.dataset.r as Ce);
  else if (b.dataset.f === "intraCuTtr") void adresaIntrarii("web", `./iesire.html#${secret}`).then((a) => { location.href = a; });
  else if (b.dataset.f) void raspunde(eu.ce!, b.dataset.f === "amFost");
  else if (b.dataset.p) { care = Number(b.dataset.p); ecran(); harta(false); }
  else { const p = d.planuri[care]!; void salveazaFisier(`${d.nume} ${LITERE[care]}`, scrieGpx([{ nume: `${d.nume}, planul ${LITERE[care]}: ${p.nume}`, puncte: puncteDin(p) }])); }
});

async function porneste() {
  if (!eSecret(secret)) { spune("Linkul nu e întreg", "Cere-l din nou și deschide-l exact cum l-ai primit."); return; }
  id = await idLoc(secret);
  eu = euIn(id) ?? eu; tineMinte();
  void intreabaIntrarea(radacina).then((nou) => { if (nou && d) ecran(); });
  // Textul nu așteaptă harta.
  await tura();
  const ia = async <T>(nume: string, altfel: T): Promise<T> => { try { const r = await fetch(`./harti/${nume}`); return r.ok ? ((await r.json()) as T) : altfel; } catch { return altfel; } };
  const [{ masive }, { tari }] = await Promise.all([ia("manifest.json", { masive: [] as Masiv[] }), ia("lume.json", { tari: [] as Tara[] })]);
  if (d) {
    const { lon, lat } = d.loc, l = tari.filter(({ bbox: [v, s, e, n] }) => lon >= v && lon <= e && lat >= s && lat <= n);
    masive.push(...(await Promise.all(l.map((t) => ia(`lume-${t.id}.json`, { masive: [] as Masiv[] })))).flatMap((x) => x.masive));
  }
  h = monteaza($("#harta"), {
    metoda: "punte", marcaje: new Marcaje([]), puncte: [], cuCabane: true, curbe: true, centru: d ? [d.loc.lon, d.loc.lat] : BALEA, zoom: d ? 11 : 6,
    din: { masive, lume: tari.length > 0, fisier: (nume) => new URL(nume === "romania.pmtiles" ? `./pachete/${nume}` : `./harti/${nume}`, document.baseURI).href },
  });
  new ResizeObserver(() => document.documentElement.style.setProperty("--jos", `${subFoaie($("#jos"))}px`)).observe($("#jos"));
  await new Promise<void>((ok) => { h.once("style.load", () => ok()); });
  harta(true);
  const vad = () => { if (document.visibilityState === "visible") void tura(); };
  setInterval(vad, INTRE); document.addEventListener("visibilitychange", vad); window.addEventListener("online", vad);
}
laSchimbare(() => document.documentElement.style.setProperty("--jos", `${subFoaie($("#jos"))}px`));
window.addEventListener("hashchange", () => location.reload());
void porneste().catch(() => { if (d) mesaj("Harta nu pornește. Reîncarcă pagina."); else spune("Pagina nu pornește", "Reîncarcă pagina."); });
