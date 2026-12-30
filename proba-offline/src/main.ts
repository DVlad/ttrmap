import { Capacitor } from "@capacitor/core";
import { Geolocation } from "@capacitor/geolocation";
import { Marker, LngLatBounds, type Map as Harta, type MapMouseEvent } from "maplibre-gl";
import "./stil.css";
import { deseneazaAfisul, trimiteAfisul, type Afis } from "./afis";
import { amprenta, amprente, creasta, eTura, mini, mostre, toateIesirile, type Iesit } from "./an";
import { CULOARE_TRASEU, arataInchise, arataMarcaje, arataMasive, arataPuncte, altitudine, BALEA, deseneaza, estompeaza, INALTARE, monteaza, reiaHarta, relief3d } from "./harta";
import { cadru3d, type Vedere } from "./cadru";
import { azimut, cumulat, metri, peSegment, umpleAltitudini, type Punct } from "./geo";
import { active, acum, doarAici, eMeu, oraLui, raporteaza, sterge as stergeEveniment, TIPURI, treceri, trimiteLaToti, voteaza, type Eveniment, type Tip, type Trecere } from "./evenimente";
import { duRamase, gataTuraLaLink, RADACINA, linkNou, linkul, opresteLinkul, sigileazaTraseul, trimiteLinkul } from "./distribuie";
import { laFisierPrimit, salveazaFisier, trimiteFisier } from "./fisiere";
import { citesteGpx, scrieGpx, type TraseuGpx } from "./gpx";
import { GRADE, GREU, citesteGreu, eIarna, inchideriNoi, inchisAcum, type Bucata, type Greu, type Inchidere, type LinieGrea } from "./greu";
import { FEL, LIBER, Retea, type Preferinte, type Segment } from "./graf";
import { adresaIntrarii, contul, deIntrebat, dinIntoarcere, filmul, iesiDinCont, intrarea, intreabaIntrarea, istoricul, raspundeIstoricul, sAIncheiat, sincronizeazaIstoricul, terminaIntrarea, uitaContul } from "./cont";
import { chatul, necitite } from "./chat";
import { deschideChatul, mesajeNoi, randChat } from "./convorbire";
import { candva, dinLink, facePlan, intoarcere, LITERE, numarati, pana, plina, puncteDin, RASPUNSURI, schimbarea, SPORTURI, suprapus, type Ce, type Iesire, type Plan, type Sport } from "./iesire";
import { adresaIesirii, amFost, chaturiNoi, eTrecuta, iaChatul, iesirea, iesireNoua, iesirile, noteazaIesirile, primesteIesirea, raspunde, schimbaIesirea, scoateIesirea, scoateOmul, tine, tineToate, trimiteMesaj, type Tinuta } from "./iesiri";
import { contulHtml, intrebarea, istoricHtml, peScurt, sigur, suma } from "./istoric";
import { laSchimbare, pc } from "./lat";
import { deSpus, indicatii, langa, urmatoarea, type Indicatie } from "./indicatii";
import { cheia, Marcaje, numeSemn, semnSvg, type PachetMarcaje } from "./marcaje";
import { cauta, marcate, simplu, uneste, type LinieMarcata, type Marcat, type Ordine } from "./marcate";
import { navigatie, type Pozitie, type Pregatire } from "./navigatie";
import { cautaLocuri, cheiaLocului, coordonate, locuriDin, NUME, type Loc, type NumeBrute } from "./nume";
import { acopera, areHarta, areVersiuneNoua, citesteTot, descarcaMasiv, dinTara, FARA_SEMNAL, hartiLa, iaCatalog, iaTara, inMasiv, instalate, laIndemana, masive, octeti, opresteDescarcarea, peTelefon, pregateste, scoateMasiv, stergeTot, tari, vedeDePeNet, type Masiv, type Metoda } from "./pachet";
import { desenata, ms, nota, rezultate, tur } from "./proba";
import { arataPlimbari, culorile, cuM, ePericulos, inSens, metriPericulosi, loculDe, metrulDe, numeleDe, pePotecaAsta, plimba, semnStart, ultimulStart, type Deschisa } from "./plimbare";
import { areVersiuneNoua3d, descarcaPlimbarea, iaPlimbarile, laIndemana3d, peTelefon3d, pregatestePlimbarile, plimbari, scoatePlimbarea, type Plimbare } from "./plimbari";
import { cautaPuncte, FELURI, peDrum, puncte as facePuncte, type PunctBrut, type PunctMunte } from "./puncte";
import { atingeOrizontul, atingeProfil, durata, km, m, orizont, profil, rigla, type Scara } from "./profil";
import { PANTE, raport, type Raport } from "./raport";
import { gaseste, NUME_MOD, type Capat, type Lipsa, type Varianta } from "./ruta";
import { sincronizeaza } from "./sincronizare";
import { fataDeApus, panaLaApus, pornestePana, type Lumina } from "./soare";
import { puneTema, subBara, type Tema } from "./tema";
import { lista, salveaza, sterge, type Reper, type Traseu } from "./trasee";
import { campCauta, cap, cuCer, FILE, FILE_LATE, ic, inchide, lumina, MARCA, mare, meniul, type Fila, type FilaLata } from "./ui";
import { Urmarire, type Stare } from "./urmarire";
import { colectia, varfurileDin, type Atins, type Varf } from "./varfuri";
import { avertizari, cer, ia as iaVremea, laOra, locuriVreme, pastrata, SEMNE, type LocVreme, type Ora, type Prognoza } from "./vreme";
import { aratZapada, grosimePastrata, iaGrosime, iaZapada, intreZile, scrieGrosime, varsta, VECHE, zilePeEcran, type Estimare, type PeTraseu, type Zapada } from "./zapada";

type Mod = "acasa" | "ruta" | "cauta" | "editor" | "vezi" | "nav" | "gata" | "lista" | "trasee" | "harti" | "setari" | "iesiri" | "iesire" | "iesireNoua" | "istoric" | "varfuri";

const $ = <T extends HTMLElement = HTMLElement>(s: string, in_: ParentNode = document) => in_.querySelector<T>(s)!;
const esc = (s: string) => s.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`);
const sus = $("#sus"), jos = $("#jos"), meniu = $("#meniu");

// ---------- setări ----------
const CAMPURI = {
  ramas: "Mai ai", urcare: "De urcat", timp: "Timp rămas", sosire: "Ajungi la", parcurs: "Ai mers", altitudine: "Altitudine", viteza: "Viteză", panta: "Panta acum",
} as const;
type Camp = keyof typeof CAMPURI;
/** Cum se citesc lângă cifră. */
const UNITATI: Record<Camp, string> = { ramas: "până la capăt", urcare: "de urcat", timp: "timp rămas", sosire: "ora sosirii", parcurs: "ai mers", altitudine: "altitudine", viteza: "viteză", panta: "panta acum" };
const setari = {
  pref: { mod: "poteci", faraSosele: false } as Preferinte, ritm: 1, campuri: ["ramas", "urcare", "timp", "altitudine"] as Camp[],
  prag: 50, interval: 3000, vibratii: true, sunet: true, voce: false, intersectii: true, sens: false, aprins: false, om: "", metoda: "punte" as Metoda, curbe: true, zapada: false, tema: "auto" as Tema,
};
try { Object.assign(setari, JSON.parse(localStorage.getItem("setari") ?? "{}")); } catch { /* setări stricate: rămân cele de bază */ }
puneTema(setari.tema);
/** Bifa „Ignoră închiderile”. Nu se ține minte de la o pornire la alta: e pentru privit, iar data viitoare drumul trebuie să ocolească din nou. */
let siInchise = sessionStorage.getItem("siInchise") === "1";
function puneSiInchise(da: boolean) { siInchise = da; if (da) sessionStorage.setItem("siInchise", "1"); else sessionStorage.removeItem("siInchise"); }
/** Preferințele cu care se plănuiește. În navigare se folosesc cele din setări, deci un drum refăcut pe munte ocolește mereu ce e închis. */
const prefPlan = (): Preferinte => ({ ...setari.pref, siInchise });
const tineMinte = () => localStorage.setItem("setari", JSON.stringify(setari));

// ---------- stare ----------
let h: Harta, greu: Greu, graf: Retea, marcaje: Marcaje, locuri: PunctMunte[] = [];
let mod: Mod = "acasa";
let repere: Reper[] = [], istoric: string[] = [], ales = -1, idEditat: string | null = null, numeEditat = "";
let segment: Segment = { puncte: [], fel: [] }, picioare: Segment[] = [], R: Raport | null = null;
let vazut: Traseu | null = null;
let semne: Marker[] = [];

let ceasMesaj = 0;
function mesaj(t: string, cat = 4500) {
  const e = $("#mesaj"); e.textContent = t; e.hidden = false;
  clearTimeout(ceasMesaj); ceasMesaj = window.setTimeout(() => { e.hidden = true; }, cat);
}
const motiv = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** Fila din meniu pe care stă ecranul de acum, dacă e una. */
const fila = (): Fila | null => (mod === "lista" ? "trasee" : mod in FILE && !(mod === "trasee" && caut.aici) && !(mod === "harti" && cautHarti.aici) ? (mod as Fila) : null);
/** Cât din ecran acoperă foaia de jos. */
const inaltJos = () => (pc() ? 0 : innerHeight - jos.getBoundingClientRect().top);
/** Până unde acoperă harta ce stă sus peste ea. */
const josSus = () => (pc() ? 0 : sus.getBoundingClientRect().bottom);
/** În browser, pe calculator: nu mergi cu el pe munte, deci nu pornim de la locul lui și nu înregistrăm. */
const laBirou = () => pc() && !Capacitor.isNativePlatform();
const peEl = () => (laBirou() ? "pe calculator" : "pe telefon");
/** Secțiunea din capul panoului în care se află ecranul de acum. */
function filaLata(): FilaLata {
  if (mod === "ruta" || mod === "editor" || (mod === "cauta" && cautDin !== "acasa")) return "planifica";
  if (mod === "lista" || mod === "trasee" || mod === "vezi") return "trasee";
  if (mod === "iesire" || mod === "iesireNoua" || mod === "iesiri") return "iesiri";
  if (mod === "setari" || mod === "varfuri" || mod === "istoric") return "istoric";
  return mod === "harti" ? "harti" : "acasa";
}
/** `flota`: cartonașe peste hartă, fără foaie sub ele. */
function foaie(html: string, plin = false, flota = false) {
  // În timpul descărcării și peste alte foi nu se schimbă fila.
  const f = peste || descarc ? null : fila();
  jos.innerHTML = html; if (start3d) { start3d.scoate(); start3d = null; } if (aleasa3d) arata3d();
  jos.classList.toggle("plin", plin); jos.classList.toggle("flota", flota); jos.classList.toggle("cu-meniu", plin && !!f);
  jos.classList.toggle("scund", !plin && (mod === "editor" || mod === "nav")); jos.scrollTop = 0;
  potriveste();
  subBara(!!jos.querySelector(".cer"), !plin); masoara();
}
/** Ce se vede în jurul foii: butoanele de pe hartă, data zăpezii și meniul. */
function potriveste() {
  document.documentElement.classList.toggle("pune-punct", asteaptaPunct());
  const plin = jos.classList.contains("plin"), f = peste || descarc ? null : fila();
  $("#lateral").hidden = plin && !pc(); $("#z-data").hidden = !zapada || $("#lateral").hidden || !cuZapada(); $("#mesaj").classList.toggle("peste-meniu", plin && !!f);
  if (pc()) { meniu.hidden = !h || descarc || mod === "nav" || mod === "gata"; meniu.innerHTML = meniul(FILE_LATE, filaLata()); return; }
  meniu.hidden = !f || (!plin && !jos.classList.contains("flota")); if (f) meniu.innerHTML = meniul(FILE, f);
}
const masoara = () => document.documentElement.style.setProperty("--jos", `${pc() || jos.classList.contains("plin") ? 0 : inaltJos()}px`);
new ResizeObserver(masoara).observe(jos);
window.addEventListener("resize", masoara);

// Un singur loc pentru toate apăsările: butoanele poartă data-f="numele funcției".
const fapte: Record<string, (v: string, e: HTMLElement) => unknown> = {};
document.addEventListener("click", (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>("[data-f]");
  if (b) Promise.resolve(fapte[b.dataset.f!]?.(b.dataset.v ?? "", b)).catch((x: unknown) => mesaj(motiv(x)));
});

// Cât timp degetul e pe ecran, navigarea nu redesenează: altfel butonul ar dispărea de sub el și apăsarea s-ar pierde.
let atins = false, amanat = false;
document.addEventListener("pointerdown", () => { atins = true; }, true);
for (const e of ["pointerup", "pointercancel"]) document.addEventListener(e, () => setTimeout(() => { atins = false; if (amanat && mod === "nav" && !peste) nav(); amanat = false; }, 60), true);

// Butonul „înapoi” al telefonului.
let ignora = false;
/** Unde te întorci de la o ieșire deschisă. */
let dinIesiri: Mod = "iesiri";
/** Închide chatul deschis peste pagina ieșirii. */
let inchideChatul: (() => void) | null = null;
function mergi(n: Mod) {
  deschidePanoul();
  inchideChatul?.(); inchideChatul = null;
  if (n === "iesire" && (mod === "acasa" || mod === "iesiri" || mod === "istoric")) dinIesiri = mod;
  if (n === "vezi" && mod !== "vezi") dinVezi = mod === "cauta" || mod === "trasee" || mod === "iesire" || mod === "istoric" ? mod : mod === "iesireNoua" ? dinVezi : "lista";
  if (n !== "harti") { sessionStorage.removeItem("laRuta"); sessionStorage.removeItem("la3d"); }
  peste = null; intreg = false; vazutPeHarta = ""; mod = n; ales = n === "editor" ? ales : -1;
  if (n !== "acasa" && !history.state) history.pushState(1, "");
  if (n === "acasa" && history.state) { ignora = true; history.back(); }
  arata();
}
window.addEventListener("popstate", () => { if (ignora) { ignora = false; return; } if (mod !== "acasa" || peste) inapoi(); });
/** Traseul e deschis pe tot ecranul, cu cerul deasupra, nu în foaia de peste hartă. */
let intreg = false;
fapte.detalii = () => { intreg = true; if (!history.state) history.pushState(1, ""); arata(); };
fapte.acasa = () => mergi("acasa");
/** Unde te întorci de la un traseu deschis. */
let dinVezi: Mod = "lista";
function inapoi() {
  if (inPlimbare) { inchidePlimbarea(); return; }
  if (inchideChatul) { inchideChatul(); inchideChatul = null; if (!history.state) history.pushState(1, ""); refaIesirea(); return; }
  if (peste) { inchidePeste(); return; }
  if (descarc) { if (!history.state) history.pushState(1, ""); void opresteDescarcarea(); return; }
  if (mod === "nav") { if (!history.state) history.pushState(1, ""); mesaj("Navigarea merge în continuare. Ca să o închizi, apasă Oprește."); return; }
  if (in3d) { if (!history.state) history.pushState(1, ""); void fapte.treiD!("", jos); return; }
  if (intreg) { intreg = false; if (!history.state) history.pushState(1, ""); arata(); return; }
  if (mod === "vezi") { mergi(dinVezi); return; }
  if (mod === "iesire") { mergi(dinIesiri); void iesirileNoi().catch(() => {}); return; }
  if (mod === "iesireNoua") { mergi(F?.din ?? "iesiri"); return; }
  if (mod === "setari" || mod === "varfuri") { mergi("istoric"); return; }
  if (mod === "harti" && cautHarti.tara) { if (!history.state) history.pushState(1, ""); fapte.alteTari!("", jos); return; }
  if (mod === "cauta" && cautDin !== "acasa") { mergi(cautDin); return; }
  if (mod === "ruta" && D.alege) { D.alege = null; arata(); return; }
  if (mod === "gata" && !confirmat) { confirmat = true; if (!history.state) history.pushState(1, ""); mesaj("Tura nu e salvată. Încă o dată înapoi ca să renunți la ea."); return; }
  if (mod === "gata") deseneaza(h, "urma", []);
  mergi("acasa");
}
let confirmat = false;
fapte.inapoi = inapoi;

function arata() {
  peste = null;
  sus.innerHTML = "";
  for (const s of semne) s.remove();
  semne = [];
  deseneaza(h, "cursor", []);
  if (mod === "acasa" || mod === "lista" || mod === "trasee" || mod === "harti" || mod === "setari" || mod === "iesiri" || mod === "istoric" || mod === "varfuri" || mod === "iesireNoua") deseneaza(h, "traseu", []);
  if (mod === "cauta" && cautDin !== "editor") deseneaza(h, "traseu", []);
  semneEvenimente();
  estompeaza(h, mod === "vezi" || mod === "iesire" || mod === "nav" || (mod === "ruta" && D.variante.length > 0));
  if (mod === "vezi" || (mod === "nav" && N?.r)) capete(mod === "vezi" ? vazut!.segment.puncte : N!.r!.puncte);
  if (in3d && mod !== "vezi" && mod !== "ruta") { pune3d(false); h.jumpTo({ pitch: 0, bearing: 0 }); }
  $("#b-3d").hidden = !traseulDeVazut().some((p) => areHarta(p.lon, p.lat));
  $("#b-zapada").hidden = !cuZapada() || !laIndemana().length;
  $("#b-raport").hidden = mod !== "acasa" || !laIndemana().length;
  $("#b-cauta").hidden = mod !== "editor" && mod !== "vezi";
  $("#b-vreme").hidden = mod !== "nav" || !N?.r;
  $("#b-acasa").hidden = mod !== "nav" || N!.simulare > 0;
  $("#b-acasa").classList.toggle("pornit", !!linkul());
  ({ acasa, ruta: ecranRuta, cauta: ecranCauta, editor, vezi, nav: () => nav(), gata, lista: () => void ecranLista(), trasee: () => void ecranTrasee(), harti: () => void ecranHarti(), setari: ecranSetari, iesiri: () => void ecranIesiri(), istoric: () => void ecranIstoric(), varfuri: () => void ecranVarfuri(), iesire: ecranIesire, iesireNoua: ecranSchita })[mod]();
}

const linie = (p: readonly Punct[], culoare?: string): GeoJSON.Feature => ({ type: "Feature", properties: culoare ? { culoare } : {}, geometry: { type: "LineString", coordinates: p.map((q) => [q.lon, q.lat]) } });
const punct = (p: Punct): GeoJSON.Feature => ({ type: "Feature", properties: {}, geometry: { type: "Point", coordinates: [p.lon, p.lat] } });
/** Pornirea și capătul traseului. La un dus-întors sunt în același loc, deci rămâne doar pornirea. */
function capete(p: readonly Punct[]) {
  const a = p[0], b = p[p.length - 1];
  if (!a || !b) return;
  for (const [q, t] of metri(a.lon, a.lat, b.lon, b.lat) < 40 ? [[a, "A"] as const] : [[b, "B"] as const, [a, "A"] as const]) {
    const e = document.createElement("div");
    e.className = "reper capat"; e.innerHTML = `<span>${t}</span>`;
    semne.push(new Marker({ element: e }).setLngLat([q.lon, q.lat]).addTo(h));
  }
}
/** Pe ecran lat, jos stau butoanele de straturi. */
const locStraturi = () => (pc() ? 70 : 0);
/** Cât ocupă data zăpezii de deasupra foii, ca să nu acopere capătul traseului. */
const locZ = () => (zapada ? 66 : 0);
function incadreaza(p: readonly Punct[]) {
  if (!p.length) return;
  const b = new LngLatBounds();
  for (const q of p) b.extend([q.lon, q.lat]);
  const padding = { top: Math.max(pc() ? 60 : 90, josSus() + 24), left: 40, right: 84, bottom: Math.min(inaltJos() + 30 + locStraturi() + locZ(), innerHeight * 0.65) };
  if (!in3d) { h.fitBounds(b, { padding, maxZoom: 15, duration: 600, bearing: 0, pitch: 0 }); return; }
  void incadreaza3d(p).catch((x: unknown) => mesaj(motiv(x)));
}

// ---------- vederea 3D ----------
/** Harta plată rămâne cea obișnuită: 3D-ul se cere de fiecare dată și ține doar cât te uiți la traseu. */
let in3d = false;
const traseulDeVazut = (): readonly Punct[] => (mod === "vezi" ? vazut!.segment.puncte : mod === "ruta" ? D.variante[D.care]?.segment.puncte ?? [] : []);
function pune3d(da: boolean) { in3d = da; relief3d(h, da); $("#b-3d").classList.toggle("pornit", da); $("#b-3d").setAttribute("aria-pressed", String(da)); }
const INCLINARE = 64;
async function incadreaza3d(p: readonly Punct[]) {
  // Privim dinspre vale spre creastă, ca urcarea să se vadă în față.
  const vale = p.reduce((a, q) => (q.ele < a.ele ? q : a)), varf = p.reduce((a, q) => (q.ele > a.ele ? q : a));
  const rotire = metri(vale.lon, vale.lat, varf.lon, varf.lat) > 200 ? azimut(vale, varf) : 0;
  const loc = { latime: $("#harta").clientWidth, inaltime: innerHeight, sus: Math.max(110, josSus() + 40), jos: inaltJos() + 40 + locStraturi() + locZ(), stanga: 40, dreapta: 84 };
  // Camera se sprijină pe solul din mijlocul ecranului, iar mijlocul depinde de sol: le potrivim pe rând, din ce în ce mai aproape.
  let c: Vedere | undefined, bun: Vedere | undefined, eroare = Infinity, sol = p.reduce((a, q) => a + q.ele, 0) / p.length;
  for (let i = 0; i < 12 && eroare > 10; i++) {
    c = cadru3d(p, loc, { rotire, inclinare: INCLINARE, inaltare: INALTARE, sol, ...(c ? { de: c } : {}) });
    const a = await altitudine(c.lon, c.lat), d = Number.isFinite(a) ? a - sol : 0;
    if (Math.abs(d) < eroare) { eroare = Math.abs(d); bun = c; }
    sol += d / 2;
  }
  if (in3d) h.easeTo({ center: [bun!.lon, bun!.lat], zoom: bun!.zoom, bearing: rotire, pitch: INCLINARE, padding: { top: 0, bottom: 0, left: 0, right: 0 }, duration: 1200 });
  // Relieful poate veni după ce s-a oprit camera, iar capetele traseului ar rămâne la înălțimea de dinainte.
  h.once("idle", () => { for (const s of semne) s.setLngLat(s.getLngLat()); });
}
/** În 3D rămân pe foaie doar numele, cifrele și profilul: muntele are nevoie de loc. */
function foaie3d(titlu: string, r: Raport) {
  foaie(`${cap(esc(titlu), "treiD")}${cifreTraseu(r)}${profil(r, undefined, semneProfil(treceri(r.puncte, r.dist, evenimente)))}`);
  atingeProfil(jos, r, (q) => deseneaza(h, "cursor", q ? [punct(q)] : []));
}
fapte.treiD = () => {
  pune3d(!in3d); arata(); incadreaza(traseulDeVazut());
  if (in3d) mesaj(`${pc() ? "Rotești și înclini ținând apăsat butonul din dreapta" : "Rotești și înclini cu două degete"}. Munții sunt înălțați de ${String(INALTARE).replace(".", ",")} ori.`);
};
const cifre = (c: [cifra: string, ce: string][]) => `<div class="cifre${c.length > 3 ? " patru" : ""}">${c.map(([a, b]) => `<div><span>${b}</span><b>${a}</b></div>`).join("")}</div>`;
const cifreTraseu = (r: Raport) => cifre([[km(r.lungime), "lungime"], [m(r.urcare), "urcare"], [m(r.coborare), "coborâre"], [durata(r.minute), "timp"]]);
const alegeri = (f: string, l: [string | number, string][], acum: string | number) => `<div class="alege">${l.map(([v, t]) => `<button data-f="${f}" data-v="${v}" aria-pressed="${v === acum}">${t}</button>`).join("")}</div>`;

// ---------- acasă ----------
/** În browser, pe telefon mai ales, spunem de unde se ia aplicația: GPS-ul cu ecranul stins există doar în ea. */
const ANDROID = Capacitor.isNativePlatform() ? "" : `<p><a href="./apk/harta.apk" download>Descarcă aplicația pentru Android</a></p>`;
/** Inițialele din cont sau, fără cont, un om. */
const euSunt = () => { const n = contul()?.nume.trim(); return n ? esc(n.split(/\s+/).slice(0, 2).map((x) => [...x][0]!.toUpperCase()).join("")) : ic("om"); };
function acasa() {
  if (pc()) { acasaLat(); return; }
  sus.innerHTML = `<div class="cauta"><button class="text" data-f="cauta">${MARCA}<span>Caută un vârf, o cabană…</span></button><button class="eu-sunt" data-f="istoric" aria-label="Anul tău, contul și setările">${euSunt()}</button></div>`;
  if (!instalate().length) {
    foaie(`<div class="cartonas"><p>Ai doar harta simplă. Pentru poteci, relief și trasee, descarcă munții în care mergi.</p>${ANDROID}
      <div class="rand"><button class="tare" data-f="harti">Descarcă hărți</button></div></div>`, false, true);
    return;
  }
  const intreb = deIntrebat().find((x) => x.start > Date.now() - 14 * ZI);
  foaie(`${masive().some(areVersiuneNoua) ? `<div class="cartonas"><p style="margin:0">Ai hărți mai noi de luat: <button class="leg" data-f="harti">vezi Descărcate</button></p></div>` : ""}
    ${intreb ? intrebarea(intreb) : laRand ? `<button class="larand" data-f="iesire" data-v="${laRand.id}">${esc(laRand.d.nume)}<small>${candva(laRand.d.start)}. ${numarati(laRand.raspunsuri)}${necititeLa(laRand)}</small>${ic("dreapta")}</button>` : ""}
    <div class="rand"><button class="tare" style="flex:1.25" data-f="ruta">Navighează</button><button class="cu-ic" data-f="inregistreaza"><i style="width:11px;height:11px;border-radius:50%;background:var(--coral)"></i>Înregistrează</button></div>`, false, true);
}
/** Pe ecran lat, panoul are loc și de căutare, și de traseele care se văd acum pe hartă. */
function acasaLat() {
  const are = laIndemana().length > 0, intreb = deIntrebat().find((x) => x.start > Date.now() - 14 * ZI);
  foaie(`<div class="cap">${campCauta("cautAcasa", CE_CAUTI, "", "Caută")}</div>
    ${masive().some(areVersiuneNoua) ? `<p>Ai hărți mai noi de luat: <button class="leg" data-f="harti">vezi Descărcate</button></p>` : ""}
    ${intreb ? intrebarea(intreb) : laRand ? `<button class="larand" data-f="iesire" data-v="${laRand.id}">${esc(laRand.d.nume)}<small>${candva(laRand.d.start)}. ${numarati(laRand.raspunsuri)}${necititeLa(laRand)}</small>${ic("dreapta")}</button>` : ""}
    <div class="rand">${are ? `<button class="tare" data-f="planifica">Planifică un traseu</button>${laBirou() ? "" : `<button data-f="inregistreaza">Înregistrează</button>`}<button data-f="importa">Încarcă GPX</button>` : `<button class="tare" data-f="harti">Descarcă hărți</button>`}</div>
    ${are ? `<h2>Trasee marcate pe hartă</h2><div id="peHarta"></div>` : `<p>Ai doar harta simplă. Pentru poteci, relief și trasee, descarcă munții în care mergi: îi alegi din listă sau apăsând pe ei pe hartă.</p>${ANDROID}`}`, true);
  const camp = $<HTMLInputElement>("#cautAcasa");
  camp.addEventListener("input", () => { cautDin = "acasa"; cautat = camp.value; mergi("cauta"); });
  if (are) void traseePeHarta().catch((x: unknown) => mesaj(motiv(x)));
}
/** Masivele din ce se vede acum, sau `null` cât harta e prea departe ca să le aducem pe toate. Cele descărcate sunt mereu la îndemână. */
function inVedere(): Masiv[] | null {
  const b = h.getBounds(), l = laIndemana().filter(({ bbox: [v, s, e, n] }) => v < b.getEast() && e > b.getWest() && s < b.getNorth() && n > b.getSouth());
  return h.getZoom() >= APROAPE || l.every((m) => peTelefon(m.id)) && l.length ? l : null;
}
const APROAPE = 9.5;
/** Se ține după hartă: o muți, iar lista arată ce trece pe acolo. */
let turaPeHarta = 0;
async function traseePeHarta() {
  if (!pc() || mod !== "acasa" || peste) return;
  const spune = (t: string) => { const e = document.querySelector("#peHarta"); if (e) e.innerHTML = t; };
  const c = h.getCenter(), b = h.getBounds(), aici = inVedere();
  if (!aici) { spune("<p>Apropie harta de munte ca să vezi ce trasee marcate trec pe acolo.</p>"); return; }
  if (!document.querySelector("#peHarta ul")) spune("<p>Se încarcă…</p>");
  const eu = ++turaPeHarta, l = cauta(await toateMarcate(aici), "", "", "aproape", { lon: c.lng, lat: c.lat }).filter((t) => t.puncte.some((p) => b.contains([p.lon, p.lat])));
  if (eu === turaPeHarta) spune(l.length ? `<ul class="lista marcate">${l.slice(0, 15).map(randMarcat).join("")}</ul>${l.length > 15 ? `<div class="rand"><button data-f="trasee">Toate traseele</button></div>` : ""}` : "<p>Niciun traseu marcat aici, în hărțile pe care le avem. Mută harta sau micșoreaz-o.</p>");
}
/** Fără hartă sub ele, punctele s-ar lega în linie dreaptă și traseul s-ar strica. */
function lipsaHarta(l: readonly { lon: number; lat: number }[], doarMasive = false): boolean {
  const p = l.find((q) => !areHarta(q.lon, q.lat) && (!doarMasive || masive().some((m) => inMasiv(m, q.lon, q.lat))));
  if (p) mesaj(unde(p.lon, p.lat));
  return !!p;
}
/** Cu aproximație: hotărăște doar ce text se arată, nu ce merge. */
const inRomania = (lon: number, lat: number) => lon > 20.2 && lon < 29.8 && lat > 43.6 && lat < 48.3;
/** Ce îi spunem omului despre un loc fără hartă detaliată. */
function unde(lon: number, lat: number): string {
  const m = masive().find((x) => inMasiv(x, lon, lat));
  if (!m && !inRomania(lon, lat) && tari().length) return `Harta de acolo nu e ${peEl()}. Caută țara în Descărcate.`;
  return m ? `Harta din ${m.nume} nu e ${peEl()}. O descarci din Descărcate.` : "Locul e în afara masivelor pentru care am hartă.";
}
fapte.nou = async () => { if (lipsaHarta(repere, true)) return; mergi("editor"); if (repere.length) { await calculeaza(); incadreaza(segment.puncte); } };
fapte.lista = () => mergi("lista");
fapte.trasee = () => { caut.aici = null; mergi("trasee"); };
fapte.setari = () => mergi("setari");
fapte.harti = () => { cautHarti.aici = null; cautHarti.tara = ""; mergi("harti"); };
fapte.inregistreaza = async () => { if ((await lipsuri()).length) alegePornirea(null); else await pornesteNav(null, 0); };

/** Traseul ales, cu porțiunile închise azi în linie întreruptă peste el. */
function liniaMea(r: Raport): GeoJSON.Feature[] {
  const b = greu.peTraseu(r.puncte, r.dist).inchise.filter((x) => x.acum).flatMap((x) => x.bucati);
  return [linie(r.puncte), ...b.map(({ de, pana }) => ({ ...linie(r.puncte.filter((_, i) => r.dist[i]! >= de && r.dist[i]! <= pana)), properties: { culoare: CULOARE_TRASEU, inchis: true } }))];
}
/** Bifa apare doar când pe lângă drum e ceva închis azi, sau cât e pusă. */
function bifaInchise(p: readonly { lon: number; lat: number }[]): string {
  if (!p.length) return "";
  const M = 0.03, lon = p.map((q) => q.lon), lat = p.map((q) => q.lat), v = Math.min(...lon) - M, e = Math.max(...lon) + M, s = Math.min(...lat) - M, n = Math.max(...lat) + M;
  if (!siInchise && !greu.inchise().some((l) => l.puncte.some((q) => q.lon > v && q.lon < e && q.lat > s && q.lat < n))) return "";
  return `<label class="comuta">Ignoră închiderile<input type="checkbox" data-c="siInchise" ${siInchise ? "checked" : ""}/></label>${siInchise ? `<p class="nota">Vezi drumul ca vara, doar informativ. Ce e închis azi apare cu linie întreruptă pe traseu.</p>` : ""}`;
}

// ---------- crearea traseului ----------
const memorie = new Map<string, Segment>();
/** Bucățile fără potecă, trase drept de noi. Nu se țin minte pe punct: dacă îl muți pe o potecă, drumul se leagă la loc. */
const drepte = new WeakSet<Segment>();
async function dreapta(a: Reper, b: Reper): Promise<Segment> {
  const n = Math.max(1, Math.min(400, Math.ceil(metri(a.lon, a.lat, b.lon, b.lat) / 30)));
  const puncte = await Promise.all(Array.from({ length: n + 1 }, async (_, i) => {
    const lon = a.lon + ((b.lon - a.lon) * i) / n, lat = a.lat + ((b.lat - a.lat) * i) / n;
    return { lon, lat, ele: await altitudine(lon, lat) };
  }));
  return { puncte: umpleAltitudini(puncte), fel: Array.from({ length: n }, () => LIBER) };
}
let tura = 0;
async function calculeaza() {
  const eu = ++tura, noi: Segment[] = [], retea = await graf.pentru(repere, true);
  let rupt = false;
  for (let i = 1; i < repere.length; i++) {
    const a = repere[i - 1]!, b = repere[i]!, cheie = JSON.stringify([a.lon, a.lat, b.lon, b.lat, b.liber, prefPlan()]);
    let s = memorie.get(cheie);
    if (!s) {
      const drum = b.liber ? null : retea.drum(a, b, 60, prefPlan());
      s = drum ?? (await dreapta(a, b));
      if (!drum && !b.liber) { rupt = true; drepte.add(s); }
      if (memorie.size > 300) memorie.clear();
      memorie.set(cheie, s);
    }
    noi.push(s);
  }
  if (eu !== tura) return;
  picioare = noi;
  segment = { puncte: [], fel: [] };
  for (const s of noi) {
    if (segment.puncte.length) segment.fel.push(s.fel[0] ?? LIBER);
    segment.puncte.push(...s.puncte); segment.fel.push(...s.fel);
  }
  R = segment.puncte.length > 1 ? raport(segment, setari.ritm) : null;
  localStorage.setItem("ciorna", JSON.stringify({ repere, idEditat, numeEditat }));
  if (rupt) mesaj("Nu am găsit potecă până acolo, așa că am tras o linie dreaptă.");
  if (mod === "editor") arata();
}
function schimba(f: () => void) { istoric.push(JSON.stringify(repere)); if (istoric.length > 60) istoric.shift(); f(); return calculeaza(); }
/** Punctul de pe poteca cea mai apropiată sau chiar locul cerut, dacă nu e niciuna prin preajmă. */
async function peRetea(lon: number, lat: number): Promise<Reper> {
  // Raza depinde de zoom: cât un deget, dar cel puțin 60 m.
  const raza = Math.min(400, Math.max(60, (28 * 40075016 * Math.cos((lat * Math.PI) / 180)) / (512 * 2 ** h.getZoom())));
  const l = (await graf.pentru([{ lon, lat }])).prinde(lon, lat, raza)?.punct;
  return { lon: l?.lon ?? lon, lat: l?.lat ?? lat, liber: false };
}

/** Pe calculator punctele sunt numerotate în ordinea drumului, ca în lista din panou. */
const semnul = (i: number, cate: number) => (pc() ? i + 1 : i === 0 ? "A" : i === cate - 1 ? "B" : i);
/** Vârfurile, satele și restul numelor, după ce s-au citit. */
let numeStiute: Loc[] | null = null;
/** Cum se cheamă locul, dacă punctul stă pe ceva cunoscut. */
function numeleLocului(p: Reper): string {
  let bun = 120, nume = "";
  for (const l of [locuri, numeStiute ?? []]) for (const x of l) {
    if (Math.abs(x.lat - p.lat) > 0.002) continue;
    const d = metri(x.lon, x.lat, p.lon, p.lat); if (d < bun) { bun = d; nume = x.nume; }
  }
  return nume;
}
/** Punctele drumului, în ordine: le alegi, le tragi în alt loc din listă sau le scoți. */
function listaPunctelor(): string {
  if (!pc() || !repere.length) return "";
  let i = 0;
  return `<ol class="punctele">${repere.map((p, k) => {
    if (k) i += picioare[k - 1]?.puncte.length ?? 0;
    const j = k ? i - 1 : 0, q = segment.puncte[j], d = R?.dist[j];
    const langa = [d !== undefined && k ? `km ${(d / 1000).toFixed(1).replace(".", ",")}` : "", q && !Number.isNaN(q.ele) ? m(q.ele) : "", k && (p.liber || drepte.has(picioare[k - 1]!)) ? "în linie dreaptă" : ""].filter(Boolean).join(", ");
    return `<li draggable="true" data-i="${k}"${k === ales ? ` class="ales"` : ""}><button data-f="alegePunct" data-v="${k}" aria-pressed="${k === ales}"><b>${k + 1}</b><span>${esc(numeleLocului(p) || "Punct pe hartă")}<small>${langa}</small></span></button><button class="scoate" data-f="scotPunct" data-v="${k}" aria-label="Scoate punctul ${k + 1}">${ic("x")}</button></li>`;
  }).join("")}</ol>`;
}
/** Tragi un rând mai sus sau mai jos, iar drumul se reface în ordinea nouă. */
function mutaCuMausul(l: HTMLElement) {
  let de = -1;
  const randul = (e: Event) => (e.target as HTMLElement).closest<HTMLElement>("li"), curata = () => l.querySelectorAll(".sus, .jos").forEach((x) => x.classList.remove("sus", "jos"));
  l.addEventListener("dragstart", (e) => { const x = randul(e); if (!x) return; de = Number(x.dataset.i); e.dataTransfer!.effectAllowed = "move"; e.dataTransfer!.setData("text/plain", String(de + 1)); });
  l.addEventListener("dragover", (e) => { const x = randul(e); if (de < 0) return; e.preventDefault(); curata(); if (x && Number(x.dataset.i) !== de) x.classList.add(Number(x.dataset.i) < de ? "sus" : "jos"); });
  l.addEventListener("drop", (e) => { const x = randul(e); e.preventDefault(); if (x && de >= 0 && Number(x.dataset.i) !== de) void mutaPunctul(de, Number(x.dataset.i)); de = -1; });
  l.addEventListener("dragend", () => { de = -1; curata(); });
}
const mutaPunctul = (de: number, la: number) => { if (ales >= 0) ales = la; return schimba(() => { repere.splice(la, 0, ...repere.splice(de, 1)); }); };

function editor() {
  felPlan = "editor";
  if (pc() && !numeStiute) { numeStiute = []; void toateNumele().then((l) => { numeStiute = l; if (mod === "editor" && !peste && document.querySelector(".punctele")) arata(); }).catch(() => { numeStiute = null; }); }
  deseneaza(h, "traseu", R ? liniaMea(R) : []);
  repere.forEach((p, i) => {
    const e = document.createElement("div");
    e.className = `reper${i === ales ? " ales" : ""}`;
    e.innerHTML = `<span>${semnul(i, repere.length)}</span>`;
    e.addEventListener("click", (x) => { x.stopPropagation(); ales = ales === i ? -1 : i; arata(); });
    const s = new Marker({ element: e, draggable: true }).setLngLat([p.lon, p.lat]).addTo(h);
    s.on("dragend", () => { const q = s.getLngLat(); ales = -1; if (lipsaHarta([{ lon: q.lng, lat: q.lat }])) { arata(); return; } void peRetea(q.lng, q.lat).then((n) => schimba(() => { repere[i] = { ...n, liber: p.liber }; })).catch((x: unknown) => mesaj(motiv(x))); });
    semne.push(s);
  });
  const p = repere[ales];
  const actiuni = p
    ? `<h2>Punctul ${semnul(ales, repere.length)}</h2><div class="rand" style="margin-top:0"><button class="rau" data-f="stergePunct">Șterge punctul</button>${ales > 0 && !drepte.has(picioare[ales - 1]!) ? `<button data-f="liber">${p.liber ? "Mergi pe poteci" : "Linie dreaptă"}</button>` : ""}</div>${pc() && repere.length > 1 ? `<div class="rand"><button data-f="maiDevreme" ${ales > 0 ? "" : "disabled"}>Mai devreme</button><button data-f="maiTarziu" ${ales < repere.length - 1 ? "" : "disabled"}>Mai târziu</button></div>` : ""}`
    : `${alegeri("pref", [["poteci", "Pe poteci"], ["usor", "Mai ușor"], ["scurt", "Cel mai scurt"]], setari.pref.mod)}${bifaInchise(repere)}`;
  // Uneltele stau sus, ca harta să rămână liberă între ele și raport.
  sus.innerHTML = `${alegePlanul()}<div class="unelte">${repere.length ? `<button data-f="undo" ${istoric.length ? "" : "disabled"}>Anulează</button><button data-f="invers" ${R ? "" : "disabled"}>Inversează</button><button data-f="dusIntors" ${R ? "" : "disabled"}>Dus-întors</button><button class="rau" data-f="goleste">Golește</button>` : `<span class="pastila">${numeEditat ? esc(numeEditat) : "Traseu nou"}</span>`}<button class="x" data-f="inapoi" aria-label="Închide">${ic("x")}</button></div>`;
  foaie(`${listaPunctelor()}${R && pc() && !p ? `<p class="nota">Apasă pe hartă ca să mergi mai departe. Ca să treci prin alt loc, trage de linia traseului sau de un punct.</p>` : ""}${R ? cifreTraseu(R) + profil(R, undefined, semneProfil(treceri(R.puncte, R.dist, evenimente))) : `<p>${repere.length ? "Apasă următorul punct pe hartă." : `Apasă pe hartă de unde pornești. Poți muta orice punct ${pc() ? "trăgând de el" : "cu degetul"}.`}</p>`}
    ${actiuni}
    ${R ? `<div class="rand"><button class="tare" data-f="pastreaza">Salvează</button><button data-f="pornesteCiorna">Pornește</button><button data-f="exportaCiorna">Exportă GPX</button></div>${pericole(R)}${raportate(treceri(R.puncte, R.dist, evenimente))}${pePoteca(R)}${detalii(R)}` : ""}`);
  if (R) atingeProfil(jos, R, (q) => deseneaza(h, "cursor", q ? [punct(q)] : []));
  const l = jos.querySelector<HTMLElement>(".punctele"); if (l) mutaCuMausul(l);
}
/** A câta bucată a drumului trece cel mai aproape de aici. */
function bucataDe(lon: number, lat: number): number {
  let bun = Infinity, unde = 0;
  picioare.forEach((s, k) => { for (let i = 1; i < s.puncte.length; i++) { const { d } = peSegment(lon, lat, s.puncte[i - 1]!, s.puncte[i]!); if (d < bun) { bun = d; unde = k; } } });
  return unde;
}
async function puneIntre(unde: number, lon: number, lat: number) {
  const n = await peRetea(lon, lat); ales = -1;
  return schimba(() => { const liber = repere[unde + 1]!.liber; repere.splice(unde + 1, 0, { ...n, liber }); });
}
/** Pe calculator, linia se trage cu mausul prin alt loc, ca pe celelalte hărți. O apăsare fără mișcare rămâne apăsare. */
function trageDeLinie(e: MapMouseEvent) {
  if (!pc() || mod !== "editor" || peste || e.originalEvent.button !== 0 || !picioare.length || (e.originalEvent.target as HTMLElement).closest(".reper")) return;
  const { x, y } = e.point;
  if (!h.queryRenderedFeatures([[x - 6, y - 6], [x + 6, y + 6]], { layers: ["traseu-contur"] }).length) return;
  e.preventDefault();
  const unde = bucataDe(e.lngLat.lng, e.lngLat.lat); let semn: Marker | null = null;
  const misca = (q: MapMouseEvent) => {
    if (!semn && Math.hypot(q.point.x - x, q.point.y - y) < 8) return;
    if (!semn) { const el = document.createElement("div"); el.className = "reper ales"; el.innerHTML = `<span>${unde + 2}</span>`; semn = new Marker({ element: el }).setLngLat(q.lngLat).addTo(h); }
    semn.setLngLat(q.lngLat);
  };
  const gata = () => {
    h.off("mousemove", misca); removeEventListener("mouseup", gata);
    if (!semn) return;
    const q = semn.getLngLat(); semn.remove();
    if (mod !== "editor" || unde + 1 >= repere.length || lipsaHarta([{ lon: q.lng, lat: q.lat }])) return;
    void puneIntre(unde, q.lng, q.lat).catch((z: unknown) => mesaj(motiv(z)));
  };
  h.on("mousemove", misca); addEventListener("mouseup", gata);
}
async function atingeHarta(lon: number, lat: number, peLinie: boolean) {
  if (ales >= 0) { ales = -1; arata(); return; }
  if (lipsaHarta([{ lon, lat }])) return;
  if (peLinie && picioare.length) { await puneIntre(bucataDe(lon, lat), lon, lat); return; }
  const n = await peRetea(lon, lat);
  void schimba(() => repere.push(n));
}
fapte.pref = (v) => { setari.pref = { ...setari.pref, mod: v as Preferinte["mod"] }; tineMinte(); return calculeaza(); };
fapte.undo = () => { const v = istoric.pop(); if (v) { repere = JSON.parse(v) as Reper[]; ales = -1; return calculeaza(); } };
fapte.stergePunct = () => { const i = ales; ales = -1; return schimba(() => repere.splice(i, 1)); };
fapte.scotPunct = (v) => { ales = -1; return schimba(() => repere.splice(Number(v), 1)); };
fapte.alegePunct = (v) => {
  const i = Number(v), p = repere[i]!, sus = jos.scrollTop; ales = ales === i ? -1 : i; arata(); jos.scrollTop = sus;
  if (ales >= 0 && !h.getBounds().contains([p.lon, p.lat])) h.easeTo({ center: [p.lon, p.lat] });
};
fapte.maiDevreme = () => mutaPunctul(ales, ales - 1);
fapte.maiTarziu = () => mutaPunctul(ales, ales + 1);
fapte.liber = () => { const i = ales; ales = -1; return schimba(() => { repere[i] = { ...repere[i]!, liber: !repere[i]!.liber }; }); };
// Felul unei bucăți stă pe punctul ei de sfârșit, deci la întoarcere se mută cu un loc.
const intors = (l: Reper[]) => l.map((p, i) => ({ ...p, liber: i + 1 < l.length ? l[i + 1]!.liber : false })).reverse();
fapte.invers = () => schimba(() => { repere = intors(repere); });
fapte.dusIntors = () => schimba(() => { repere = [...repere, ...intors(repere).slice(1)]; });
fapte.goleste = () => { ales = -1; idEditat = null; numeEditat = ""; return schimba(() => { repere = []; }); };
fapte.pastreaza = () => {
  const r = R!;
  foaie(`<h1>Salvează traseul</h1><div class="rand"><input id="nume" type="text" maxlength="80" aria-label="Numele traseului" value="${esc(numeEditat || `Traseu de ${km(r.lungime)}`)}" /></div>
    <div class="rand"><button data-f="reia">Înapoi</button><button class="tare" data-f="salveazaTraseu">Salvează</button></div>`);
  $<HTMLInputElement>("#nume").select();
};
fapte.reia = () => arata();
fapte.salveazaTraseu = async () => {
  const nume = $<HTMLInputElement>("#nume").value.trim() || "Traseu", r = R!;
  const t: Traseu = { id: idEditat ?? crypto.randomUUID(), nume, creat: Date.now(), fel: "creat", repere, segment, lungime: r.lungime, urcare: r.urcare, minute: r.minute, pref: setari.pref.mod, siInchise };
  await salveaza(t);
  repere = []; istoric = []; idEditat = null; numeEditat = ""; segment = { puncte: [], fel: [] }; picioare = []; R = null; localStorage.removeItem("ciorna");
  vazut = t; mergi("vezi"); mesaj(`Salvat ${peEl()}.`);
};
fapte.pornesteCiorna = () => alegePornirea({ nume: numeEditat || "Traseu nou", segment });

fapte.exportaCiorna = () => exporta(numeEditat || `Traseu de ${km(R!.lungime)}`, [{ nume: numeEditat || "Traseu nou", puncte: segment.puncte }]);

// ---------- căutarea ----------
let cautDin: Mod = "acasa", cautat = "", gasite: Loc[] = [];
let numele: Promise<Loc[]> | null = null, brute: Promise<NumeBrute> | null = null;
/** Lista cu numele din toată țara, din aplicație. */
function numeBrute(): Promise<NumeBrute> {
  brute ??= fetch("./nume.json").then((r) => { if (!r.ok) throw new Error("Nu pot citi lista de nume."); return r.json() as Promise<NumeBrute>; });
  brute.catch(() => { brute = null; });
  return brute;
}
/** Numele din toată țara se citesc la prima căutare; cele din hărțile descărcate sunt deja în `locuri`. */
function toateNumele(): Promise<Loc[]> {
  numele ??= numeBrute().then((b) => {
    const deAici = locuri.map((p): Loc => ({ nume: p.nume, fel: null, lon: p.lon, lat: p.lat, alt: p.alt, id: p.id, cheie: cheiaLocului(p.nume), felText: FELURI[p.fel].cauta, greu: p.fel === "izvor" ? 40 : 0 }));
    return [...deAici, ...locuriDin(b)];
  });
  numele.catch(() => { numele = null; });
  return numele;
}
/** `ruta`: căutarea alege un capăt al drumului, nu deschide locul. */
fapte.cauta = () => { cautDin = mod === "editor" ? "editor" : "acasa"; mergi("cauta"); };
const pictogramaNume = (l: Loc) => (l.id !== undefined ? pictogramaLoc(locuri[l.id]!) : `<i class="pic" style="background:#475c67"><svg viewBox="0 0 24 24"><path d="${NUME[l.fel!].icon}"/></svg></i>`);
const felul = (l: Loc) => (l.id !== undefined ? FELURI[locuri[l.id]!.fel].nume : NUME[l.fel!].nume);
const CE_CAUTI = "Caută un vârf, o cabană, un traseu";
function ecranCauta() {
  const pt = cautDin === "ruta";
  foaie(`<div class="cap"><div style="flex:1;margin-top:-12px">${campCauta("cautTot", pt ? (D.cauta === "de" ? "De unde pleci?" : "Unde mergi?") : CE_CAUTI, esc(cautat), "Caută")}</div>${inchide("inapoi")}</div>
    ${pt ? `<div class="rand"><button data-f="capatAici">Locul meu</button><button data-f="capatHarta">Alege pe hartă</button></div>` : ""}<div id="gasiteTot"></div>`, true);
  const camp = $<HTMLInputElement>("#cautTot");
  let rand = 0;
  const scrie = async () => {
    const eu = ++rand, text = camp.value, loc = $("#gasiteTot");
    cautat = text;
    if (cheiaLocului(text).length < 2) { gasite = []; loc.innerHTML = "<p>Merge și fără diacritice: „moldoveanu”, „refugiu”. Poți lipi și coordonate, de pildă 45.5996, 24.7362.</p>"; return; }
    const c = h.getCenter(), aici = { lon: c.lng, lat: c.lat }, q = cheiaLocului(text), fix = coordonate(text);
    if (fix) {
      gasite = [{ nume: `${fix.lat.toFixed(5)}, ${fix.lon.toFixed(5)}`, fel: "loc", ...fix, alt: 0, cheie: "", felText: "", greu: 0 }];
      loc.innerHTML = `<ul class="lista ev"><li><button data-f="gasit" data-v="0">${pictogramaNume(gasite[0]!)}<span>${gasite[0]!.nume}<small>Coordonate</small></span></button></li></ul>`;
      return;
    }
    const toateGata = marcateCitite();
    // Traseele din toată țara vin mai încet de pe site: locurile se arată imediat, iar ele apar când sosesc.
    if (!pt && !toateGata) void toateMarcate().then(() => { if (eu === rand && loc.isConnected) void scrie(); }, () => {});
    const [n, marcateToate, ale] = await Promise.all([toateNumele(), pt || !toateGata ? [] : toateMarcate(), pt ? [] : lista()]);
    // Între timp s-a mai scris o literă sau s-a închis căutarea.
    if (eu !== rand || !loc.isConnected) return;
    const cuvinte = q.split(" "), seLeaga = (t: string) => cuvinte.every((x) => cheiaLocului(t).includes(x));
    gasite = cautaLocuri(n, text, aici, 12);
    const alMeu = ale.filter((t) => seLeaga(t.nume)).slice(0, 5), marcat = cauta(marcateToate, text, "", "aproape", aici), masiv = pt ? [] : masive().filter((x) => seLeaga(x.nume)).slice(0, 3);
    loc.innerHTML = [
      alMeu.length ? `<h2>Traseele mele</h2><ul class="lista">${alMeu.map(randTraseu).join("")}</ul>` : "",
      gasite.length ? `<h2>Locuri</h2><ul class="lista ev">${gasite.map((x, i) => `<li><button data-f="gasit" data-v="${i}">${pictogramaNume(x)}<span>${esc(x.nume)}<small>${felul(x)}${x.alt ? `, ${m(x.alt)}` : ""}, la ${km(metri(x.lon, x.lat, aici.lon, aici.lat))} de mijlocul hărții</small></span></button></li>`).join("")}</ul>` : "",
      marcat.length ? `<h2>Trasee marcate</h2><ul class="lista marcate">${marcat.slice(0, 6).map(randMarcat).join("")}</ul>${marcat.length > 6 ? `<div class="rand"><button data-f="toateGasite">Vezi toate cele ${marcat.length}</button></div>` : ""}` : "",
      masiv.length ? `<h2>Hărți</h2><ul class="lista">${masiv.map((x) => `<li><button data-f="hartaGasita" data-v="${x.id}">${esc(x.nume)}<small>${peTelefon(x.id) ? (laBirou() ? "Pe calculator" : "Pe telefon") : "De descărcat"}</small></button></li>`).join("")}</ul>` : "",
    ].join("") + (pt || toateGata ? "" : "<p>Caut și în traseele marcate…</p>") || "<p>Nu am găsit nimic. Cabanele și izvoarele apar doar din hărțile descărcate.</p>";
  };
  camp.addEventListener("input", () => void scrie().catch((x: unknown) => mesaj(motiv(x))));
  camp.addEventListener("keydown", (e) => { if (e.key !== "Enter") return; if (pc()) $("#gasiteTot").querySelector<HTMLElement>("[data-f]")?.click(); else camp.blur(); });
  void scrie().catch((x: unknown) => mesaj(motiv(x)));
  if (!cautat || pc()) { camp.focus(); camp.setSelectionRange(cautat.length, cautat.length); }
}
fapte.toateGasite = () => { Object.assign(caut, { text: cautat, masiv: "", aici: null }); mergi("trasee"); };
fapte.hartaGasita = (id) => { cautHarti.aici = [id]; mergi("harti"); };
fapte.gasit = async (v) => {
  const l = gasite[Number(v)];
  if (!l) return;
  if (cautDin === "ruta" && mod === "cauta") return puneCapat(D.cauta, { nume: l.nume, lon: l.lon, lat: l.lat });
  if (l.id !== undefined) return fapte.loc!(String(l.id), jos);
  const are = areHarta(l.lon, l.lat), aiciTrec = are ? marcaje.la(l.lon, l.lat, 120).map((t) => t.id) : [], alt = l.alt || (are ? await altitudine(l.lon, l.lat) : 0);
  const masivul = are ? null : (await hartiLa(l.lon, l.lat))[0];
  deschide({ pas: "punct" }, `${cap(esc(l.nume), undefined, pictogramaNume(l))}
    <p>${NUME[l.fel!].nume}${alt ? `, la ${m(alt)}` : ""}.</p>${are ? "" : `<p>${unde(l.lon, l.lat)}</p>`}
    <div class="rand">${are ? `${mod === "editor" ? "" : `<button class="tare" data-f="duMa" data-v="${v}">Du-mă aici</button>`}<button data-f="traseuDeLa" data-v="${l.lon},${l.lat}">${repere.length ? "Adaugă la traseu" : "Traseu de aici"}</button>` : masivul ? `<button class="tare" data-f="hartaGasita" data-v="${masivul.id}">Descarcă harta</button>` : ""}${aiciTrec.length ? `<button data-f="trecPeAici" data-v="${aiciTrec.join()}">Trasee pe aici</button>` : ""}</div>`);
  deseneaza(h, "cursor", [{ ...punct({ lon: l.lon, lat: l.lat, ele: 0 }), properties: { inel: true } }]);
  h.easeTo({ center: [l.lon, l.lat], zoom: are ? Math.max(h.getZoom(), 14) : 7.5, padding: { top: 60, bottom: inaltJos(), left: 0, right: 0 } });
};
fapte.traseuDeLa = async (v) => { const [lon, lat] = v.split(",").map(Number) as [number, number]; mergi("editor"); const n = await peRetea(lon, lat); return schimba(() => repere.push(n)); };
fapte.trecPeAici = (v) => { caut.aici = v.split(",").map(Number); mergi("trasee"); };

// ---------- de aici până acolo ----------
/** Drumul cerut. `alege`: capătul care se alege acum pe hartă. `cauta`: cel pentru care e deschisă căutarea. */
const D: { de: Capat | null; la: Capat | null; alege: "de" | "la" | null; cauta: "de" | "la"; variante: Varianta[]; care: number; stare: string; sfat: string } =
  { de: null, la: null, alege: null, cauta: "la", variante: [], care: 0, stare: "", sfat: "" };
const AICI: Capat = { nume: "Locul meu", lon: 0, lat: 0, aici: true };
/** De pe calculator plănuiești de acasă: pornirea se alege, nu e locul în care stai. */
const pornirea = () => (laBirou() ? null : AICI);
function rutaVeche(): { de: Capat | null; la: Capat | null } | null { try { return JSON.parse(localStorage.getItem("ruta") ?? "null") as ReturnType<typeof rutaVeche>; } catch { return null; } }
const tineRuta = () => localStorage.setItem("ruta", JSON.stringify({ de: D.de, la: D.la }));
fapte.ruta = () => { Object.assign(D, { de: pornirea(), la: null, alege: null, variante: [], stare: "", sfat: "" }); mergi("ruta"); };
/** Secțiunea „Planifică”: te întorci la ce aveai început. */
let felPlan: "ruta" | "editor" = "ruta";
fapte.planifica = () => (felPlan === "editor" ? fapte.nou!("", jos) : D.la || D.de ? mergi("ruta") : fapte.ruta!("", jos));
fapte.felPlan = (v) => { felPlan = v as typeof felPlan; return fapte.planifica!("", jos); };
const alegePlanul = () => (pc() ? alegeri("felPlan", [["ruta", "De la un loc la altul"], ["editor", "Punct cu punct"]], mod === "editor" ? "editor" : "ruta") : "");
async function duMa(la: Capat) { Object.assign(D, { de: pornirea(), la, alege: null }); mergi("ruta"); await cautaDrumul(); }
fapte.duMa = (v) => { const l = gasite[Number(v)]!; return duMa({ nume: l.nume, lon: l.lon, lat: l.lat }); };
fapte.duMaLa = (v) => { const p = locuri[Number(v)]!; return duMa({ nume: p.nume, lon: p.lon, lat: p.lat }); };
fapte.capat = (v) => { D.cauta = v as "de" | "la"; cautDin = "ruta"; cautat = ""; mergi("cauta"); };
fapte.capatAici = () => puneCapat(D.cauta, AICI);
fapte.capatHarta = () => { D.alege = D.cauta; mergi("ruta"); };
fapte.schimbaCapete = () => { [D.de, D.la] = [D.la, D.de]; return cautaDrumul(); };
fapte.varianta = (v) => { D.care = Number(v); setari.pref = { ...setari.pref, mod: D.variante[D.care]!.mod }; tineMinte(); arata(); };
fapte.renuntaAlege = () => { D.alege = null; arata(); };
async function puneCapat(care: "de" | "la", c: Capat) {
  // „Locul meu” nu poate fi la ambele capete.
  const altul = care === "de" ? "la" : "de";
  if (c.aici && D[altul]?.aici) D[altul] = null;
  D[care] = c; D.alege = null;
  mergi("ruta");
  await cautaDrumul();
}
/** Ce e sub deget: un loc cunoscut sau doar un punct. */
function capatDinHarta(x: number, y: number, lon: number, lat: number): Capat {
  const l = h.queryRenderedFeatures([[x - 14, y - 14], [x + 14, y + 14]], { layers: ["puncte", "izvoare"] })[0], p = l && locuri[l.properties.id as number];
  if (p) return { nume: p.nume, lon: p.lon, lat: p.lat };
  const v = h.queryRenderedFeatures([[x - 14, y - 14], [x + 14, y + 14]], { layers: ["reper-punct"] })[0];
  if (v?.geometry.type === "Point" && v.properties.name) return { nume: String(v.properties.name), lon: v.geometry.coordinates[0]!, lat: v.geometry.coordinates[1]! };
  return { nume: "Punct pe hartă", lon, lat };
}
let turaRuta = 0;
async function cautaDrumul() {
  const eu = ++turaRuta, spune = (stare: string, sfat = "") => { if (eu !== turaRuta) return; D.stare = stare; D.sfat = sfat; if (mod === "ruta") arata(); };
  D.variante = []; D.care = 0; tineRuta();
  if (!D.de && D.la && laBirou()) { spune("Alege de unde pleci: caută locul sau apasă pe hartă."); spune(D.stare, await deUndePornesti(D.la)); return; }
  if (!D.de || !D.la) { spune(""); return; }
  const iaLocul = async (c: Capat): Promise<Capat> => { if (!c.aici) return c; spune("Caut unde ești…"); return { ...c, ...(await undeSunt(30000)) }; };
  let de: Capat, la: Capat;
  try { de = await iaLocul(D.de); la = await iaLocul(D.la); } catch { spune("Nu am găsit unde ești. Încearcă sub cerul liber sau alege pornirea altfel.", await deUndePornesti(D.de.aici ? D.la : D.de)); return; }
  if (eu !== turaRuta) return;
  for (const [c, celalalt] of [[la, de], [de, la]] as const) {
    if (areHarta(c.lon, c.lat)) continue;
    const masiv = (await hartiLa(c.lon, c.lat))[0];
    if (eu !== turaRuta) return;
    if (masiv) spune(`${c.aici ? "Ești" : `${c.nume} e`} în ${masiv.nume}, iar harta lui nu e ${peEl()}.`, `<div class="rand"><button class="tare" data-f="hartaRuta" data-v="${masiv.id}">Descarcă harta</button></div>`);
    else spune(c.aici ? "Ești departe de munte. Alege de unde începi să mergi pe jos." : `${c.nume} e în afara masivelor pentru care am hartă.`, c.aici ? await deUndePornesti(celalalt) : "");
    return;
  }
  spune("Caut drumul…");
  // Întâi se vede mesajul, apoi pornește calculul, care ține ecranul ocupat.
  await new Promise((ok) => setTimeout(ok, 30));
  const v = await gaseste(await graf.pentru([de, la], true), de, la, prefPlan(), setari.ritm, (a, b) => dreapta({ ...a, liber: true }, { ...b, liber: true }));
  if (eu !== turaRuta) return;
  if (typeof v === "string") { spune(faraDrum(v, de, la), v === "rupt" ? hartiIntre(de, la) : ""); return; }
  D.variante = v;
  spune("");
  if (mod === "ruta") incadreaza(v.flatMap((x) => x.segment.puncte));
}
const faraDrum = (v: Lipsa, de: Capat, la: Capat) => v === "aproape" ? "Ești deja acolo." : v === "rupt" ? `Potecile de ${peEl()} nu leagă cele două locuri.` : `Nu e nicio potecă la mai puțin de 1 km de ${v === "de" ? (de.aici ? "locul tău" : de.nume) : la.nume}.`;
function hartiIntre(a: Capat, b: Capat): string {
  const x0 = Math.min(a.lon, b.lon), x1 = Math.max(a.lon, b.lon), y0 = Math.min(a.lat, b.lat), y1 = Math.max(a.lat, b.lat);
  const l = masive().filter((m) => !laIndemana().some((x) => x.id === m.id) && m.bbox[0] < x1 && m.bbox[2] > x0 && m.bbox[1] < y1 && m.bbox[3] > y0);
  return l.length ? `<p>Poate lipsește harta dintre ele: ${esc(l.map((m) => m.nume).join(", "))}.</p><div class="rand"><button class="tare" data-f="hartaRuta" data-v="${l.map((m) => m.id).join()}">Vezi hărțile</button></div>` : "";
}
/** După descărcare aplicația o ia de la capăt, dar drumul cerut rămâne. */
fapte.hartaRuta = (v) => { sessionStorage.setItem("laRuta", "1"); cautHarti.aici = v.split(","); mergi("harti"); };
let porniri: Loc[] = [];
/** Satele, orașele și gările de unde se poate ajunge pe jos la destinație. */
async function deUndePornesti(la: Capat | null): Promise<string> {
  if (!la || la.aici || !areHarta(la.lon, la.lat)) return "";
  const d = (x: { lon: number; lat: number }) => metri(x.lon, x.lat, la.lon, la.lat);
  porniri = (await toateNumele()).filter((x) => (x.fel === "sat" || x.fel === "oras" || x.fel === "gara") && d(x) < 25000 && d(x) > 300 && areHarta(x.lon, x.lat)).sort((a, b) => d(a) - d(b)).slice(0, 5);
  return porniri.length ? `<h2>Cele mai apropiate de ${esc(la.nume)}</h2><ul class="lista ev">${porniri.map((x, i) => `<li><button data-f="deAici" data-v="${i}">${pictogramaNume(x)}<span>${esc(x.nume)}<small>${felul(x)}, la ${km(d(x))} în linie dreaptă</small></span></button></li>`).join("")}</ul>` : "";
}
fapte.deAici = (v) => { const x = porniri[Number(v)]!; return puneCapat(D.de?.aici || !D.de ? "de" : "la", { nume: x.nume, lon: x.lon, lat: x.lat }); };
const numeRuta = () => `${D.de!.aici ? "" : `${D.de!.nume} – `}${D.la!.nume}`;

function ecranRuta() {
  felPlan = "ruta";
  const v = D.variante[D.care];
  deseneaza(h, "traseu", [...D.variante.filter((x) => x !== v).map((x) => linie(x.segment.puncte, "#8a8f96")), ...(v ? liniaMea(v.r) : [])]);
  for (const k of ["la", "de"] as const) {
    const c = D[k];
    if (!c || c.aici) continue;
    const e = document.createElement("div");
    e.className = "reper"; e.innerHTML = `<span>${semnul(k === "de" ? 0 : 1, 2)}</span>`;
    const s = new Marker({ element: e, draggable: true }).setLngLat([c.lon, c.lat]).addTo(h);
    s.on("dragend", () => { const q = s.getLngLat(); void puneCapat(k, { nume: "Punct pe hartă", lon: q.lng, lat: q.lat }).catch((x: unknown) => mesaj(motiv(x))); });
    semne.push(s);
  }
  if (D.alege) { foaie(`${cap(D.alege === "de" ? "De unde pleci?" : "Unde mergi?", "renuntaAlege")}<p>Apasă locul pe hartă.</p>`); return; }
  const camp = (k: "de" | "la", t: string, gol: string) => `<button data-f="capat" data-v="${k}" aria-label="${t}: ${esc(D[k]?.nume ?? gol)}"><span>${D[k] ? esc(D[k].nume) : `<i>${gol}</i>`}</span></button>`;
  if (v && intreg) {
    ecranIntreg(D.la!.nume, v.r, `<div class="rand"><button class="tare" data-f="pornesteRuta">Pornește</button><button data-f="vremea">Vremea</button><button data-f="salveazaRuta">Salvează</button></div>`);
    return;
  }
  if (v && in3d && !pc()) { foaie3d(D.la!.nume, v.r); return; }
  sus.innerHTML = `${alegePlanul()}<div class="capete"><div>${camp("de", "De unde", "Alege pornirea")}${camp("la", "Unde", "Alege destinația")}</div><button data-f="schimbaCapete" aria-label="Schimbă pornirea cu destinația" ${D.de && D.la ? "" : "disabled"}>${ic("schimba")}</button><button data-f="inapoi" aria-label="Închide">${ic("x")}</button></div>`;
  foaie(`${D.stare ? `<p role="status">${esc(D.stare)}</p>${D.sfat}` : !v ? `<p>${pc() && !D.de ? "Apasă pe hartă de unde pleci, apoi unde vrei să ajungi. Sau caută locurile după nume." : "Caută destinația sau apasă pe hartă unde vrei să ajungi."}</p>` : ""}
    ${v ? `${D.variante.length > 1 ? `<div class="alege variante" style="margin-top:0">${D.variante.map((x, i) => `<button data-f="varianta" data-v="${i}" aria-pressed="${i === D.care}">${NUME_MOD[x.mod]}${greu.peTraseu(x.r.puncte, x.r.dist).inchise.some((y) => y.acum) ? ` <em>închis</em>` : ""}<small>${durata(x.r.minute)}, ${km(x.r.lungime)}</small></button>`).join("")}</div>` : ""}${bifaInchise([D.de!, D.la!, ...D.variante.flatMap((x) => x.segment.puncte)])}
      <div class="cap" style="margin-top:16px">${mare(durata(v.r.minute), "")}${pc() ? "" : butonDetalii}</div>${cifre([[km(v.r.lungime), "lungime"], [m(v.r.urcare), "urcare"], [m(v.r.coborare), "coborâre"]])}
      ${lumina(pornestePana(v.r.minute, capatul(v.r)))}${randZapada(v.r)}${griji(v.r)}${profil(v.r, undefined, semneProfil(treceri(v.r.puncte, v.r.dist, evenimente)))}
      <div class="rand jos-fix"><button class="tare" data-f="pornesteRuta">Pornește</button><button class="icoana" data-f="vremea" aria-label="Vremea pe traseu">${ic("vreme")}</button><button class="icoana" data-f="salveazaRuta" aria-label="Salvează traseul">${ic("stea")}</button></div>${pc() ? restul(v.r) : ""}` : ""}`);
  if (v) atingeProfil(jos, v.r, (q) => deseneaza(h, "cursor", q ? [punct(q)] : []));
}
/** Un capăt de drum, ca punct de editor: pe cea mai apropiată potecă, cu aceeași răbdare ca la căutarea drumului. */
async function peDrumRepere({ lon, lat }: { lon: number; lat: number }): Promise<Reper> {
  const l = (await graf.pentru([{ lon, lat }])).prinde(lon, lat, 1000)?.punct;
  return { lon: l?.lon ?? lon, lat: l?.lat ?? lat, liber: false };
}
/** Al treilea punct pus pe un drum gata găsit: cele două capete devin punctele 1 și 2, iar de aici se merge punct cu punct. */
async function continuaPunctCuPunct(lon: number, lat: number) {
  if (lipsaHarta([{ lon, lat }])) return;
  const p = D.variante[D.care]!.segment.puncte, [a, b] = await Promise.all([p[0]!, p[p.length - 1]!].map(peDrumRepere)), n = await peRetea(lon, lat);
  if (repere.length) { istoric.push(JSON.stringify(repere)); mesaj("Traseul început înainte e încă acolo: apasă de două ori Anulează.", 7000); }
  repere = [a!, b!]; ales = -1; idEditat = null; numeEditat = "";
  mergi("editor"); await schimba(() => repere.push(n));
}
fapte.pornesteRuta = () => alegePornirea({ nume: numeRuta(), segment: D.variante[D.care]!.segment, tinta: D.la! });
fapte.salveazaRuta = async () => {
  const v = D.variante[D.care]!;
  const p = v.segment.puncte, repere = await Promise.all([p[0]!, p[p.length - 1]!].map(peDrumRepere));
  const t: Traseu = { id: crypto.randomUUID(), nume: numeRuta().slice(0, 80), creat: Date.now(), fel: "creat", repere, segment: v.segment, lungime: v.r.lungime, urcare: v.r.urcare, minute: v.r.minute, pref: v.mod, siInchise };
  await salveaza(t); vazut = t; mergi("vezi"); mesaj("Salvat în Traseele mele.");
};
/** În navigare, când te-ai abătut: alt drum de unde ești până la aceeași destinație. */
fapte.refaDrumul = async (_, b) => {
  const n = N!, u = n.urma[n.urma.length - 1], t = n.t;
  if (!u || !t?.tinta) return;
  (b as HTMLButtonElement).disabled = true;
  const de: Capat = { nume: "", lon: u[0], lat: u[1] }, la = t.tinta;
  const v = await gaseste(await graf.pentru([de, la], true), de, la, setari.pref, setari.ritm, (x, y) => dreapta({ ...x, liber: true }, { ...y, liber: true }));
  if (n !== N) return;
  if (typeof v === "string") { mesaj(v === "aproape" ? "Ești deja la destinație." : "Nu am găsit alt drum de aici."); return; }
  const nou: DeMers = { ...t, segment: v[0]!.segment };
  await schimbaDrumul(nou);
};
/** Alt drum în aceeași tură: urma, linkul celor de acasă și alarma merg mai departe pe cel nou. */
async function schimbaDrumul(nou: DeMers) {
  const n = N!, spune = await indicatiiPentru(nou);
  if (n !== N) return;
  await navigatie.traseuNou({ nume: nou.nume, puncte: nou.segment.puncte.flatMap((p) => [p.lon, p.lat]), evenimente: deAnuntat(), indicatii: deSpus(spune) });
  if (n !== N) return;
  const r = raport(nou.segment, setari.ritm);
  Object.assign(n, { t: nou, r, u: new Urmarire(r, n.prag), treceri: treceri(r.puncte, r.dist, evenimente), indicatii: spune, urmareste: true });
  const u = n.urma[n.urma.length - 1];
  n.s = u ? n.u!.pozitie(u[0], u[1], u[2]) : null;
  localStorage.setItem("nav", JSON.stringify({ t: nou, inceput: n.inceput, simulare: n.simulare, prag: n.prag, indicatii: spune }));
  const l = linkul();
  // Cei de acasă trebuie să vadă drumul cel nou.
  if (l) await navigatie.distribuie({ ...l, traseu: await sigileazaTraseul(l, setari.om, nou.nume, n.inceput, r) });
  arata(); if (u) pozitieNoua(); mesaj(`Drum nou: ${km(r.lungime)}, ${durata(r.minute)}.`);
}

// ---------- raportul ----------
function marcajeleDe(r: Raport): string {
  const { semne, fara } = marcaje.peTraseu(r.puncte), kmLa = (v: number) => (v / 1000).toFixed(1).replace(".", ",");
  return semne.length ? `<h2>Ce marcaje urmezi</h2><ul class="lista marcaje">${semne.map((s) => `<li>${semnSvg(s.semn)}<div>${numeSemn(s.semn)}, ${km(s.lungime)}<small>De la km ${kmLa(s.de)} la km ${kmLa(s.pana)}${s.nume.length ? `. ${esc(s.nume.slice(0, 2).join("; "))}` : ""}</small></div></li>`).join("")}</ul>${fara > 100 ? `<p>Fără marcaj: ${km(fara)}.</p>` : ""}` : "<h2>Ce marcaje urmezi</h2><p>Traseul nu trece pe nicio potecă marcată.</p>";
}
const SALVAMONT = `<a href="tel:0725826668">0725 826 668</a>`;
/** Unde e: „km 2,1–3,4; 5,0”. Cel mult patru bucăți. */
function kmPe(b: readonly Bucata[]): string {
  const k = (v: number) => (v / 1000).toFixed(1).replace(".", ","), l = b.map((x) => (k(x.de) === k(x.pana) ? k(x.de) : `${k(x.de)}–${k(x.pana)}`));
  return `km ${l.slice(0, 4).join("; ")}${l.length > 4 ? " și mai departe" : ""}`;
}
const ziua = (s: string | number) => new Date(s).toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" });
/** Ce e închis, cu lanțuri sau expus pe drum. `fara`: cât din drum nu e descris. */
function grijile(r: Raport, atunci?: Date): { o: { titlu: string; text: string; inchis?: boolean }[]; fara: number; acasaLaNoi: boolean } {
  const p = greu.peTraseu(r.puncte, r.dist), o: ReturnType<typeof grijile>["o"] = [], acasaLaNoi = inRomania(r.puncte[0]!.lon, r.puncte[0]!.lat);
  const dinSursa = (ce: Inchidere) => `<small>${/^https:\/\//.test(ce.adresa) ? `<a href="${esc(ce.adresa)}" target="_blank" rel="noopener">${esc(ce.sursa)}</a>` : esc(ce.sursa)}, verificat pe ${ziua(ce.verificat)}</small>`;
  for (const { ce, acum: deAzi, bucati } of p.inchise) {
    const azi = atunci ? inchisAcum(ce, atunci) : deAzi, cap = azi ? (ce.deobicei ? "De obicei închis iarna" : atunci ? "Închis în ziua ieșirii" : "Închis acum") : ce.luni ? "Se închide iarna" : "Se va închide";
    o.push({ titlu: `${cap}: ${esc(ce.nume)}`, text: `${esc(ce.text)} Pe drumul tău: ${kmPe(bucati)}.${dinSursa(ce)}`, inchis: azi });
  }
  for (const { ce, bucati } of p.atentii) o.push({ titlu: esc(ce.nume), text: `${esc(ce.text)} Pe drumul tău: ${kmPe(bucati)}.${dinSursa(ce)}` });
  if (p.ferate.length) o.push({ titlu: "Via ferrata", text: `${kmPe(p.ferate)}. Cere cască, ham și set de via ferrata.` });
  if (p.lanturi.length) o.push({ titlu: "Lanțuri sau cabluri", text: `${kmPe(p.lanturi)}.` });
  if (p.scari.length) o.push({ titlu: "Scări sau trepte de metal", text: `${kmPe(p.scari)}.` });
  if (p.celMaiGreu && p.celMaiGreu.grad >= 3) o.push({ titlu: `Potecă ${GRADE[p.celMaiGreu.grad]}`, text: `${kmPe(p.celMaiGreu.bucati)}. Grad T${p.celMaiGreu.grad} din 6.` });
  const fara = p.peGrad[0]! - (r.peFel[2]! + r.peFel[3]!);
  if (r.maxim > 1800 && eIarna(atunci ?? new Date(), r.puncte[0]!.lat)) o.push({ titlu: "Iarnă peste 1.800 m", text: `Potecile de creastă pot fi închise fără să apară aici. ${acasaLaNoi ? `Sună la Salvamont, ${SALVAMONT}, înainte să pleci.` : "Întreabă la cabană sau la salvatorii montani din zonă înainte să pleci."}` });
  const nemarcat = marcaje.peTraseu(r.puncte).fara - (r.peFel[1]! + r.peFel[2]! + r.peFel[3]!);
  if (nemarcat > 300) o.push({ titlu: "Potecă fără marcaj", text: `Circa ${km(nemarcat)}. Poate fi greu de urmărit sau foarte abruptă.` });
  return { o, fara, acasaLaNoi };
}
/** Tăcerea nu înseamnă că e ușor, deci spune și ce nu știm. */
function pericole(r: Raport, atunci?: Date): string {
  const { o, fara, acasaLaNoi } = grijile(r, atunci);
  return `${o.length ? `<h2>Atenție pe drum</h2><ul class="pericole">${o.map((x) => `<li class="${x.inchis ? "inchis" : ""}"><b>${x.titlu}</b> ${x.text}</li>`).join("")}</ul>` : ""}<p class="nota">${fara > 200 ? `Pentru ${km(Math.min(fara, r.lungime))} din ${km(r.lungime)} nu știm cât de grea e poteca${o.length ? "" : ". Asta nu înseamnă că e ușoară"}. ` : ""}Lanțurile și gradele vin din OpenStreetMap${acasaLaNoi ? ", închiderile din anunțurile Salvamont" : ". Potecile închise în afara României nu le știm"}.</p>`;
}
/** În foaia de peste hartă încap doar titlurile. Ce e închis se vede mereu primul. */
function griji(r: Raport): string {
  const { o } = grijile(r), pe = treceri(r.puncte, r.dist, evenimente), inchise = o.filter((x) => x.inchis);
  const l = [...inchise, ...o.filter((x) => !x.inchis)].map((x) => x.titlu).concat(pe.length ? [`${pe.length === 1 ? "Un raport" : `${pe.length} rapoarte`} pe traseu`] : []);
  return l.length ? `<button class="peScurt${inchise.length ? " inchis" : ""}" data-f="detalii">${ic("atentie")}<span>${l.slice(0, 3).join(". ")}${l.length > 3 ? `. Încă ${l.length - 3}` : ""}</span>${ic("dreapta")}</button>` : "";
}
const capatul = (r: Raport) => r.puncte[r.puncte.length - 1]!;
const butonDetalii = `<button class="mic cu-ic" style="background:none;padding:0;gap:2px" data-f="detalii">Detalii${ic("dreapta")}</button>`;
/** Traseul pe tot ecranul: profilul e orizontul, iar dedesubt stă tot ce știm despre el. */
function ecranIntreg(titlu: string, r: Raport, butoane: string, nota = "") {
  const pe = treceri(r.puncte, r.dist, evenimente);
  foaie(`${cuCer(esc(titlu), `${mare(km(r.lungime).replace(" km", ""), "km")}${orizont(r, semneProfil(pe))}`, { inapoi: pc() ? "Înapoi" : "Harta", creasta: true })}${rigla(r)}
    ${cifre([[m(r.urcare), "urcare"], [m(r.coborare), "coborâre"], [durata(r.minute), "timp, fără pauze"]])}${lumina(pornestePana(r.minute, capatul(r)))}${randZapada(r)}${rand3d(r)}
    ${butoane}${nota}${restul(r)}`, true);
  atingeOrizontul(jos, r, undefined, (q) => deseneaza(h, "cursor", q && pc() ? [punct(q)] : []));
}
const restul = (r: Raport) => `${pericole(r)}${raportate(treceri(r.puncte, r.dist, evenimente))}${pePoteca(r)}${detalii(r)}`;
function detalii(r: Raport): string {
  const bara = (v: number[], c: (i: number) => string) => `<div class="bara">${v.map((x, i) => (x / r.lungime > 0.005 ? `<i style="flex:${x};background:${c(i)}"></i>` : "")).join("")}</div>`;
  const leg = (v: number[], n: (i: number) => string, c: (i: number) => string) => `<ul class="legenda">${v.map((x, i) => (x > 20 ? `<li><i style="background:${c(i)}"></i>${n(i)}, ${km(x)}</li>` : "")).join("")}</ul>`;
  const CF = ["#dca55c", "#8b7650", "#a9a69f", "#475c67", "#8a7fd0"];
  const pn = (i: number) => PANTE[i]!.nume, pc = (i: number) => PANTE[i]!.culoare, fn = (i: number) => FEL[i]!, fc = (i: number) => CF[i]!;
  return `${marcajeleDe(r)}<h2>Cât de abrupt e</h2>${bara(r.pePanta, pc)}${leg(r.pePanta, pn, pc)}<h2>Pe ce mergi</h2>${bara(r.peFel, fc)}${leg(r.peFel, fn, fc)}
    <p>Între ${m(r.minim)} și ${m(r.maxim)}.${r.celMaiAbrupt ? ` Cel mai abrupt: ${Math.abs(Math.round(r.celMaiAbrupt.panta))}% ${r.celMaiAbrupt.panta < 0 ? "la coborâre" : "la urcare"}, la km ${(r.celMaiAbrupt.de / 1000).toFixed(1).replace(".", ",")}.` : ""}</p>
    <p class="nota">Altitudinile vin din relieful cu ochiuri de 30 m, deci pereții și crestele înguste ies mai domoale decât sunt. Timpul e pentru mers fără pauze.</p>`;
}

// ---------- traseele marcate ----------
const caut = { text: "", masiv: "", ordine: "aproape" as Ordine, /** Doar cele de sub deget, când ai apăsat pe o potecă. */ aici: null as number[] | null };
const dinPachet = async <T,>(nume: string) => JSON.parse(new TextDecoder().decode(await citesteTot(nume))) as T;
/** Fiecare masiv se citește o singură dată, abia când îl cere cineva, ca pornirea să rămână rapidă. */
const cititeMarcate = new Map<string, { ritm: number; l: Promise<Marcat[]>; gata: boolean }>();
function marcateDin({ id, nume }: Masiv): Promise<Marcat[]> {
  const are = cititeMarcate.get(id);
  if (are?.ritm === setari.ritm) return are.l;
  const l = Promise.all([dinPachet<PachetMarcaje>(`${id}-marcaje.json`), dinPachet<LinieMarcata[]>(`${id}-trasee.json`)]).then(([semne, linii]) => marcate([{ id, nume, semne, linii }], setari.ritm));
  const x = { ritm: setari.ritm, l, gata: false };
  cititeMarcate.set(id, x);
  l.then(() => { x.gata = true; }, () => { cititeMarcate.delete(id); });
  return l;
}
const marcateCitite = () => laIndemana().every(({ id }) => { const x = cititeMarcate.get(id); return x?.gata && x.ritm === setari.ritm; });
const toateMarcate = async (din: readonly Masiv[] = laIndemana()): Promise<Marcat[]> => uneste(await Promise.all(din.map(marcateDin)));
const profile = new WeakMap<Marcat, string>();
/** Profilul mic se face o singură dată: lista se rescrie la fiecare literă căutată. */
const miniMarcat = (t: Marcat) => { let x = profile.get(t); if (x === undefined) profile.set(t, (x = mini(mostre(t.puncte, 30)))); return x; };
const randMarcat = (t: Marcat) => `<li><button data-f="veziMarcat" data-v="${t.id}">${semnSvg(t.semn)}<span>${esc(t.nume)}<small>${km(t.lungime)}, urcare ${m(t.urcare)}, ${durata(t.minute)}${t.intreg ? "" : ". Doar partea de pe hartă"}</small></span>${miniMarcat(t)}</button></li>`;
/** Capul filei „Trasee”, același pentru cele marcate și pentru ale mele. */
const capTrasee = () => `${cuCer("Trasee", `<div class="rand" style="margin-top:20px"><button class="alb cu-ic" data-f="nou">${ic("plus")}${repere.length ? "Continuă" : "Creează"}</button><button class="cu-ic" data-f="importa">${ic("sus")}Încarcă GPX</button></div>`)}
  <div class="alege" style="margin-top:24px"><button data-f="trasee" aria-pressed="${mod === "trasee"}">Marcate</button><button data-f="lista" aria-pressed="${mod === "lista"}">Ale mele</button></div>`;
/** Peste atâtea masive, butoanele nu mai ajută: masivul se caută după nume. */
const MULTE = 12;
async function ecranTrasee() {
  if (!marcateCitite()) foaie(`${caut.aici ? cap("Pe aici trec", "inapoi") : capTrasee()}<p>Se încarcă…</p>`, !caut.aici);
  const l = await toateMarcate(caut.aici ? laIndemana().filter((x) => peTelefon(x.id) || cititeMarcate.has(x.id) || inVedere()?.some((y) => y.id === x.id)) : undefined);
  if (mod !== "trasee") return;
  if (caut.aici) {
    foaie(`${cap("Pe aici trec", "inapoi")}<ul class="lista marcate">${l.filter((t) => caut.aici!.includes(t.id)).map(randMarcat).join("")}</ul>`);
    return;
  }
  const ale = laIndemana();
  if (!ale.some((x) => x.id === caut.masiv)) caut.masiv = "";
  foaie(`${capTrasee()}${ale.length ? `${campCauta("caut", "Caută un traseu sau o cabană", esc(caut.text), "Caută un traseu, o cabană sau un izvor")}
    ${ale.length > 1 && ale.length <= MULTE ? `<div class="masive">${alegeri("cautMasiv", [["", "Toate"], ...ale.map((x): [string, string] => [x.id, x.nume])], caut.masiv)}</div>` : ""}
    ${alegeri("cautOrdine", [["aproape", "Aproape"], ["scurte", "Scurte întâi"], ["lungi", "Lungi întâi"]], caut.ordine)}
    <div id="gasite"></div>` : `<p>Nu ai niciun masiv ${peEl()}. Descarcă unul din Descărcate.</p>`}`, true);
  if (!ale.length) return;
  const scrieLista = () => {
    const c = h.getCenter(), g = cauta(l, caut.text, caut.masiv, caut.ordine, { lon: c.lng, lat: c.lat });
    const p = cautaPuncte(locuri, caut.text, caut.masiv, { lon: c.lng, lat: c.lat });
    $("#gasite").innerHTML = `${p.length ? `<h2>Locuri${p.length > 8 ? ", cele mai apropiate" : ""}</h2><ul class="lista ev">${p.slice(0, 8).map((x) => randLoc(x, `${m(x.alt)}, la ${km(metri(x.lon, x.lat, c.lng, c.lat))} de mijlocul hărții`)).join("")}</ul>${g.length ? "<h2>Trasee marcate</h2>" : ""}` : ""}${g.length ? `<ul class="lista marcate">${g.map(randMarcat).join("")}</ul>` : p.length ? "" : "<p>Nu am găsit nimic. Poate e în alt masiv: vezi Descărcate.</p>"}`;
  };
  scrieLista();
  $<HTMLInputElement>("#caut").addEventListener("input", (e) => { caut.text = (e.target as HTMLInputElement).value; scrieLista(); });
}
fapte.cautMasiv = (v) => { caut.masiv = v; return ecranTrasee(); };
fapte.cautOrdine = (v) => { caut.ordine = v as Ordine; return ecranTrasee(); };
const NESALVAT = "osm-", DIN_IESIRE = "iesire-";
const nesalvat = () => !!vazut && (vazut.id.startsWith(NESALVAT) || vazut.id.startsWith(DIN_IESIRE));
let marcatVazut: Marcat | null = null;
fapte.veziMarcat = async (id) => {
  marcatVazut = (await toateMarcate()).find((t) => t.id === Number(id)) ?? null;
  if (!marcatVazut) return;
  vazut = { ...(await facTraseu(marcatVazut.nume.slice(0, 120), "marcat", marcatVazut.puncte)), id: `${NESALVAT}${id}` };
  mergi("vezi");
};
/** Pornirea din celălalt capăt. */
fapte.intoarce = async () => { const t = vazut!; vazut = { ...(await facTraseu(t.nume, t.fel, [...t.segment.puncte].reverse())), id: t.id }; arata(); };
fapte.salveazaMarcat = async () => { vazut = { ...vazut!, id: crypto.randomUUID(), creat: Date.now() }; await salveaza(vazut); arata(); mesaj("Salvat în Traseele mele."); };

// ---------- traseele mele ----------
const FEL_TRASEU = { creat: "", importat: ", din GPX", tura: ", tură înregistrată", marcat: ", traseu marcat", grup: ", dintr-o ieșire" };
const randTraseu = (t: Traseu) => `<li><button class="cu-mini" data-f="vezi" data-v="${esc(t.id)}"><span>${esc(t.nume)}<small>${km(t.lungime)}, urcare ${m(t.urcare)}, ${durata(t.minute)}${FEL_TRASEU[t.fel]}</small></span>${mini(mostre(t.segment.puncte, 30))}</button></li>`;
async function ecranLista() {
  foaie(`${capTrasee()}<p>Se încarcă…</p>`, true);
  const l = await lista();
  if (mod !== "lista") return;
  foaie(`${capTrasee()}
    ${l.length ? `<ul class="lista">${l.map(randTraseu).join("")}</ul>${l.length > 1 ? `<div class="rand"><button data-f="exportaToate">Exportă toate</button></div>` : ""}` : "<p>Nu ai niciun traseu salvat. Creează unul pe hartă, salvează unul marcat sau încarcă un GPX.</p>"}`, true);
}
fapte.vezi = async (id) => { vazut = (await lista()).find((t) => t.id === id) ?? null; if (vazut) mergi("vezi"); };
fapte.importa = () => $<HTMLInputElement>("#fisier").click();
$<HTMLInputElement>("#fisier").addEventListener("change", async (e) => {
  const i = e.target as HTMLInputElement, f = i.files?.[0];
  i.value = "";
  if (!f) return;
  if (f.size > 20e6) mesaj("Fișierul e prea mare."); else await incarca(await f.text());
});
/** Salvează traseele dintr-un GPX. Unul singur se și deschide, dacă nu ești în mijlocul unei ture. */
async function incarca(text: string) {
  mesaj("Încarc traseul…", 60000);
  try {
    const g = citesteGpx(text), ale = await lista(), noi: Traseu[] = [];
    let aveam: Traseu | null = null;
    for (const t of g) {
      const puncte = umpleAltitudini(await Promise.all(t.puncte.map(async (p) => ({ lon: p.lon, lat: p.lat, ele: p.areAlt ? p.ele : await altitudine(p.lon, p.lat) }))));
      const a = puncte[0]!, z = puncte[puncte.length - 1]!;
      const la = (x: Punct, y: Punct) => metri(x.lon, x.lat, y.lon, y.lat) < 1;
      const vechi = [...ale, ...noi].find((x) => x.segment.puncte.length === puncte.length && la(x.segment.puncte[0]!, a) && la(x.segment.puncte[puncte.length - 1]!, z));
      if (vechi) { aveam = vechi; continue; }
      const nou = await facTraseu(t.nume, "importat", puncte);
      await salveaza(nou); noi.push(nou);
    }
    const unul = noi.length === 1 ? noi[0]! : noi.length ? null : aveam;
    // O tură abia terminată și nesalvată nu se dă la o parte.
    const ocupat = !!N || (mod === "gata" && !confirmat);
    if (!ocupat) { if (unul && g.length === 1) { vazut = unul; mod = "lista"; mergi("vezi"); } else mergi("lista"); }
    mesaj(!noi.length ? "Îl aveai deja în Traseele mele." : noi.length === 1 ? "Salvat în Traseele mele." : `Am salvat ${noi.length} trasee în Traseele mele.`);
    if (!ocupat && noi.length === 1) lipsaHarta(noi[0]!.segment.puncte);
  } catch (x) { mesaj(`Nu pot încărca fișierul: ${motiv(x)}`, 7000); }
}
/** Pe telefon alegi: îl trimiți cuiva sau îl păstrezi ca fișier. În browser se descarcă direct. */
let deExportat = { nume: "", text: "" };
function exporta(nume: string, l: readonly TraseuGpx[]) {
  deExportat = { nume, text: scrieGpx(l) };
  if (!Capacitor.isNativePlatform()) return fapte.exportSalveaza!("", jos);
  foaie(`<h1>Exportă GPX</h1><p>${esc(nume)}</p><div class="rand"><button data-f="reia">Înapoi</button><button data-f="exportTrimite">Trimite</button><button class="tare" data-f="exportSalveaza">Salvează fișierul</button></div>`);
}
fapte.exportSalveaza = async () => { if (await salveazaFisier(deExportat.nume, deExportat.text)) { arata(); mesaj("Fișierul GPX e salvat."); } };
fapte.exportTrimite = async () => { await trimiteFisier(deExportat.nume, deExportat.text); arata(); };
fapte.exportaToate = async () => exporta("Traseele mele", (await lista()).map((t) => ({ nume: t.nume, puncte: t.segment.puncte })));
async function facTraseu(nume: string, fel: Traseu["fel"], puncte: Punct[]): Promise<Traseu> {
  // Felul drumului se ia de pe rețea, unde traseul trece la cel mult 25 m de ea.
  const retea = await graf.pentru(puncte), s: Segment = { puncte, fel: puncte.slice(1).map((p) => retea.felul(p.lon, p.lat, 25)) };
  const r = raport(s, setari.ritm);
  return { id: crypto.randomUUID(), nume, creat: Date.now(), fel, repere: [], segment: s, lungime: r.lungime, urcare: r.urcare, minute: r.minute };
}
function vezi() {
  const t = vazut!, r = raport(t.segment, setari.ritm), pe = treceri(r.puncte, r.dist, evenimente), nou = nesalvat();
  deseneaza(h, "traseu", liniaMea(r));
  if (intreg || pc()) {
    ecranIntreg(t.nume, r, `<div class="rand"><button class="tare" data-f="porneste">Pornește</button><button data-f="vremea">Vremea</button>${nou ? `<button data-f="salveazaMarcat">Salvează</button>` : t.repere.length ? `<button data-f="modifica">Modifică</button>` : ""}</div>
      ${eTura(t) ? `<div class="rand"><button class="cu-ic" data-f="afisulTurei">${ic("poza")}Afișul turei</button></div>` : ""}
      <div class="rand">${nou ? `<button data-f="intoarce">Din celălalt capăt</button>` : `<button data-f="redenumeste">Redenumește</button>`}<button data-f="gpx">Exportă GPX</button></div>
      ${dinVezi === "iesire" ? "" : `<div class="rand"><button data-f="iesireNoua" data-v="vazut">Fă o ieșire de grup</button></div>`}
      ${nou ? "" : `<div class="rand"><button class="rau" data-f="sterge">Șterge traseul</button></div>`}`,
      nou && t.fel === "marcat" && !marcatVazut?.intreg ? `<p>Pe hartă e doar o parte din traseu: restul e în afara masivului sau lipsește din OpenStreetMap.</p>` : "");
    if (pc() && vazutPeHarta !== t.id) { incadreaza(t.segment.puncte); vazutPeHarta = t.id; }
    return;
  }
  if (in3d) { foaie3d(t.nume, r); return; }
  foaie(`${cap(esc(t.nume), "inapoi")}${cifreTraseu(r)}${lumina(pornestePana(r.minute, capatul(r)))}${randZapada(r)}${rand3d(r)}${griji(r)}${profil(r, undefined, semneProfil(pe))}
    <div class="rand jos-fix"><button class="tare" data-f="porneste">Pornește</button><button data-f="detalii">Detalii</button>${nou ? `<button class="icoana" data-f="salveazaMarcat" aria-label="Salvează traseul">${ic("stea")}</button>` : ""}<button class="icoana" data-f="vremea" aria-label="Vremea pe traseu">${ic("vreme")}</button></div>`);
  atingeProfil(jos, r, (q) => deseneaza(h, "cursor", q ? [punct(q)] : []));
  if (vazutPeHarta !== t.id) incadreaza(t.segment.puncte);
  vazutPeHarta = t.id;
}
/** La întoarcerea din detalii, harta rămâne unde a lăsat-o omul. */
let vazutPeHarta = "";
fapte.gpx = () => exporta(vazut!.nume, [{ nume: vazut!.nume, puncte: vazut!.segment.puncte }]);
fapte.redenumeste = () => {
  foaie(`<h1>Redenumește traseul</h1><div class="rand"><input id="nume" type="text" maxlength="80" aria-label="Numele traseului" value="${esc(vazut!.nume)}" /></div>
    <div class="rand"><button data-f="reia">Înapoi</button><button class="tare" data-f="puneNumele">Salvează</button></div>`);
  $<HTMLInputElement>("#nume").select();
};
fapte.puneNumele = async () => { const nume = $<HTMLInputElement>("#nume").value.trim(); if (nume) { vazut = { ...vazut!, nume }; await salveaza(vazut); } arata(); };
fapte.sterge = async (_, b) => { if (b.dataset.sigur) { await sterge(vazut!.id); mergi("lista"); } else { b.dataset.sigur = "1"; b.textContent = "Sigur ștergi?"; } };
fapte.modifica = async () => { const t = vazut!; if (lipsaHarta(t.repere, true)) return; repere = t.repere.map((p) => ({ ...p })); istoric = []; ales = -1; if (t.pref) { setari.pref = { ...setari.pref, mod: t.pref }; tineMinte(); } puneSiInchise(!!t.siInchise); idEditat = t.id; numeEditat = t.nume; mergi("editor"); await calculeaza(); incadreaza(segment.puncte); };
fapte.porneste = () => alegePornirea(vazut!);

// ---------- navigarea ----------
/** `tinta`: destinația cerută, dacă drumul a fost găsit de aplicație. Doar atunci se poate reface singur. */
interface DeMers { nume: string; segment: Segment; tinta?: Capat; /** Ieșirea de grup și planul din ea. */ iesire?: string; plan?: number }
let dePornit: DeMers | null = null;
let N: { t: DeMers | null; r: Raport | null; u: Urmarire | null; s: Stare | null; urma: Pozitie[]; inceput: number; simulare: number; prag: number; urmareste: boolean; opresc: number; trimisLa: number; treceri: Trecere[]; raspuns: Set<string>; indicatii: Indicatie[] } | null = null;
let eu: Marker | null = null, lacat: WakeLockSentinel | null = null;

const PREGATIRE: Record<keyof Pregatire, { bun: string; rau: string; de: string; buton: string }> = {
  locatie: { bun: "Locația e pornită", rau: "Locația e oprită", de: "Fără ea nu știu unde ești.", buton: "Pornește" },
  baterie: { bun: "Fără restricții de baterie", rau: "Telefonul poate opri GPS-ul", de: "Permite aplicației să meargă fără restricții de baterie.", buton: "Permite" },
  economisire: { bun: "Economisirea bateriei nu încurcă", rau: "Economisirea bateriei e pornită", de: "Oprește GPS-ul când se stinge ecranul.", buton: "Oprește" },
  notificari: { bun: "Notificările sunt pornite", rau: "Notificările sunt oprite", de: "Alarma nu se vede pe ecranul blocat.", buton: "Pornește" },
  volum: { bun: "Alarma are volum", rau: "Volumul alarmei e zero", de: "Simți doar vibrația.", buton: "Schimbă" },
};
/** Ce poate opri GPS-ul sau alarma cu ecranul stins. Volumul contează doar dacă vrei sunet sau voce. */
async function lipsuri(): Promise<(keyof Pregatire)[]> {
  const p = await navigatie.verifica();
  return (Object.keys(PREGATIRE) as (keyof Pregatire)[]).filter((k) => !p[k] && (k !== "volum" || setari.sunet || setari.voce));
}
const randuriLipsa = (l: readonly (keyof Pregatire)[]) => l.map((k) => `<div class="lipsa"><p><b>${PREGATIRE[k].rau}</b><br>${PREGATIRE[k].de}</p><button data-f="repara" data-v="${k}">${PREGATIRE[k].buton}</button></div>`).join("");
/** Umple locul din foaie și îl ține la zi când te întorci din setările telefonului. */
async function arataPregatirea() {
  const l = await lipsuri(), e = document.querySelector<HTMLElement>("#pregatire");
  if (!e) return;
  e.innerHTML = l.length ? randuriLipsa(l) : e.dataset.gol ?? "";
}
fapte.repara = async (v) => { await navigatie.repara({ ce: v as keyof Pregatire }); await arataPregatirea(); };
fapte.probeaza = async () => { await navigatie.probeaza({ vibratii: setari.vibratii, sunet: setari.sunet, voce: setari.voce }); mesaj("Stinge ecranul acum. Alarma vine în 10 secunde.", 9000); };

function alegePornirea(t: DeMers | null) {
  dePornit = t;
  foaie(`<h1>${esc(t?.nume ?? "Înregistrează tura")}</h1><p>${t ? "Pornește când ești pe traseu. De acasă, simularea te plimbă repede pe el și te scoate o dată de pe potecă, ca să vezi alarma." : "Poți porni și așa, dar cu ecranul stins s-ar putea opri."}</p>
    <div id="pregatire"></div>
    <div class="rand"><button data-f="reia">Înapoi</button>${t ? `<button data-f="simuleaza">Simulează</button>` : ""}<button class="tare" data-f="cuGps">${t ? "Cu GPS" : "Pornește"}</button></div>`);
  void arataPregatirea();
}
fapte.cuGps = () => pornesteNav(dePornit, 0);
fapte.simuleaza = () => pornesteNav(dePornit, 20);

/** Fără ele se poate merge, deci o hartă care nu se citește nu oprește pornirea. */
async function indicatiiPentru(t: DeMers | null): Promise<Indicatie[]> {
  if (!t || !setari.intersectii) return [];
  try {
    const p = t.segment.puncte;
    return indicatii(t.segment, (await graf.pentru(p)).rascruci(langa(p)), (lon, lat) => [...new Set(marcaje.la(lon, lat).map(cheia))], numeSemn);
  } catch { return []; }
}
async function pornesteNav(t: DeMers | null, simulare: number) {
  // Un link rămas de la o tură care s-a pierdut nu trebuie să arate tura nouă. Fără așteptare: poate nu e semnal.
  if (linkul()) void opresteLinkul();
  const spune = await indicatiiPentru(t), trimise = evenimente;
  await navigatie.porneste({
    nume: t?.nume ?? "", prag: setari.prag, interval: setari.interval, vibratii: setari.vibratii, sunet: setari.sunet, voce: setari.voce, simulare,
    puncte: t ? t.segment.puncte.flatMap((p) => [p.lon, p.lat]) : [], evenimente: deAnuntat(), indicatii: deSpus(spune),
  });
  const inceput = Date.now();
  localStorage.setItem("nav", JSON.stringify({ t, inceput, simulare, prag: setari.prag, indicatii: spune }));
  intraInNav(t, inceput, simulare, setari.prag, spune);
  // Au venit rapoarte cât telefonul cerea voie pentru GPS.
  if (trimise !== evenimente) await navigatie.evenimente({ lista: deAnuntat() });
}
function intraInNav(t: DeMers | null, inceput: number, simulare: number, prag: number, indicatii: Indicatie[]) {
  const r = t ? raport(t.segment, setari.ritm) : null;
  N = { t, r, u: r ? new Urmarire(r, prag) : null, s: null, urma: [], inceput, simulare, prag, urmareste: true, opresc: 0, trimisLa: 0, treceri: r ? treceri(r.puncte, r.dist, evenimente) : [], raspuns: new Set(), indicatii };
  deseneaza(h, "traseu", t ? [linie(t.segment.puncte)] : []); deseneaza(h, "urma", []);
  mergi("nav");
  if (t) incadreaza(t.segment.puncte);
  void aprinde();
}
async function aprinde() {
  await lacat?.release().catch(() => {}); lacat = null;
  if (mod === "nav" && setari.aprins && document.visibilityState === "visible") lacat = (await navigator.wakeLock?.request("screen").catch(() => null)) ?? null;
}

let trag = false, inca = false;
/** Ia de la telefon pozițiile pe care pagina nu le are. Același drum și pentru cele din timpul ecranului stins. */
async function trage() {
  if (trag) { inca = true; return; }
  trag = true;
  try {
    do {
      inca = false;
      const n: typeof N = N;
      if (!n) return;
      const st = await navigatie.stare({ de: n.urma.length });
      if (n !== N) return;
      n.trimisLa = st.trimisLa;
      if (st.trimisOprit && linkul()) { localStorage.removeItem("loc"); $("#b-acasa").classList.remove("pornit"); mesaj("Linkul pentru cei de acasă s-a oprit. Poți face altul.", 8000); }
      if (peste?.pas === "acasa") stareaLinkului();
      for (const p of st.pozitii) { n.urma.push(p); if (n.u) n.s = n.u.pozitie(p[0], p[1], p[2]); }
      if (st.pozitii.length) pozitieNoua();
      if (st.intrerupt) {
        try { await navigatie.continua(); } catch { await terminaNav(); }
        return;
      }
      if (!st.activ && st.total > 0 && Capacitor.isNativePlatform()) { await terminaNav(); return; }
    } while (inca);
  } finally { trag = false; }
}
function sensul(): number {
  const l = N!.urma, a = l[l.length - 1]!;
  if (a[4] >= 0 && a[3] > 0.7) return a[4];
  for (let i = l.length - 2; i >= 0 && i > l.length - 20; i--) { const b = l[i]!; if (metri(b[0], b[1], a[0], a[1]) > 12) return azimut({ lon: b[0], lat: b[1], ele: 0 }, { lon: a[0], lat: a[1], ele: 0 }); }
  return -1;
}
function pozitieNoua() {
  const n = N!, p = n.urma[n.urma.length - 1]!;
  if (document.visibilityState !== "visible") return;
  arataEu(p[0], p[1], sensul());
  deseneaza(h, "urma", n.urma.length > 1 ? [linie(curata(n.urma))] : []);
  if (n.r && n.s) deseneaza(h, "traseu", [linie(n.r.puncte.slice(0, n.s.i + 2), "#8a8f96"), linie(n.r.puncte.slice(n.s.i))]);
  if (n.urmareste && mod === "nav") {
    const s = sensul();
    h.easeTo({ center: [p[0], p[1]], zoom: Math.max(h.getZoom(), 14), bearing: setari.sens && s >= 0 ? s : 0, padding: { top: pc() ? 0 : 100, bottom: inaltJos(), left: 0, right: 0 }, duration: 700, essential: true });
  }
  if (mod === "nav" && !peste) { if (atins) amanat = true; else nav(); }
}
function arataEu(lon: number, lat: number, s: number) {
  if (!eu) { const e = document.createElement("div"); e.className = "eu"; eu = new Marker({ element: e, rotationAlignment: "map" }); }
  eu.getElement().classList.toggle("sens", s >= 0);
  eu.setLngLat([lon, lat]).setRotation(s >= 0 ? s : 0).addTo(h);
}
let altAici = 0, capVechi = "";
function valoare(c: Camp): string {
  const n = N!, p = n.urma[n.urma.length - 1], { r, s } = n;
  if (c === "viteza") return p && p[3] >= 0 ? `${(p[3] * 3.6).toFixed(1).replace(".", ",")} km/h` : "–";
  if (c === "parcurs" && !r) return km(lungimea(curata(n.urma)));
  if (c === "altitudine" && (!r || !s || s.afara)) return altAici ? m(altAici) : "–";
  if (!r || !s) return "–";
  const ramasMin = r.minute - r.timp[s.i]! / 60;
  switch (c) {
    case "ramas": return km(r.lungime - s.parcurs);
    case "parcurs": return km(s.parcurs);
    case "urcare": return m(Math.max(0, r.urcare - r.urcat[s.i]!));
    case "timp": return durata(ramasMin);
    case "sosire": return new Date(Date.now() + ramasMin * 60000).toLocaleTimeString("ro-RO", { hour: "2-digit", minute: "2-digit" });
    case "altitudine": return m(r.alt[s.i]!);
    case "panta": return `${Math.round(r.panta[s.i]!)}%`;
  }
}
const semneleDe = (lon: number, lat: number, precizie: number) => [...new Set(marcaje.la(lon, lat, Math.min(35, Math.max(15, precizie))).map(cheia))].map(semnSvg).join("");
const cardIndicatie = (i: Indicatie, d: number) => `<div class="cotitura"><svg viewBox="0 0 24 24" aria-hidden="true" style="transform:rotate(${i.grade}deg)"><path d="M12 21V4M5 11l7-7 7 7"/></svg><div><b>${d < 15 ? "Acum" : `În ${Math.round(d / 10) * 10} m`}, ${i.incotro}</b><p>${i.semne.map(semnSvg).join("")}${esc(i.pe)}${i.apoi ? `${i.pe ? ", " : ""}apoi ${i.apoi}` : ""}</p></div></div>`;
function nav() {
  const n = N!, p = n.urma[n.urma.length - 1], s = n.s;
  if (p) void altitudine(p[0], p[1]).then((a) => { altAici = a || 0; });
  const ap = aproape(), u = s && !s.afara && !s.ajuns ? urmatoarea(n.indicatii, s.parcurs) : null;
  const cap = s?.afara
    ? `<div class="alarma" role="alert">Ești în afara traseului<p>La ${m(s.abatere)} de el. Linia roz arată pe unde continuă.</p>${n.t?.tinta ? `<div class="rand"><button data-f="refaDrumul">Găsește alt drum de aici</button></div>` : ""}</div>`
    : (u ? cardIndicatie(u.i, u.d) : "") + (ap ? `<div class="alarma ev" role="alert">${esc(TIPURI[ap.e.tip].nume)} ${ap.d < 20 ? "aici" : `la ${Math.round(ap.d / 10) * 10} m`}<p>${esc(ap.e.nota || `Raportat ${acum(ap.e.confirmat, oraLui(ap.e))}.`)}</p><div class="rand"><button data-f="maiE" data-v="${esc(ap.cheie)}">Mai e</button><button data-f="nuMaiE" data-v="${esc(ap.cheie)}">Nu mai e</button></div></div>`
    : s?.ajuns ? `<div class="pastila">Ai ajuns la capătul traseului</div>`
    : `<span class="pastila">${!p ? "Caut sateliți…" : n.simulare ? "Simulare" : `GPS ±${Math.round(p[2])} m`}${p && !s?.afara ? semneleDe(p[0], p[1], p[2]) : ""}</span>`);
  if (cap !== capVechi || !sus.innerHTML) { sus.innerHTML = cap; capVechi = cap; }
  const [intai, ...rest] = n.r ? setari.campuri : (["parcurs", "altitudine", "viteza"] as Camp[]);
  const ramasMin = n.r && s ? n.r.minute - n.r.timp[s.i]! / 60 : 0, ora = Date.now();
  // La simulare ora nu spune nimic despre drum.
  const apus: Lumina | null = !p || n.simulare || s?.ajuns ? null : n.r ? (s && !s.afara ? fataDeApus(ora + ramasMin * 60000, ora, capatul(n.r)) : null) : panaLaApus({ lon: p[0], lat: p[1] }, ora);
  foaie(`${mare(valoare(intai!), UNITATI[intai!])}${rest.length ? cifre(rest.map((c) => [valoare(c), UNITATI[c]])) : ""}${lumina(apus)}${n.r && s ? `<div class="nav-profil">${profil(n.r, s.parcurs, semneProfil(n.treceri))}</div>` : ""}
    <div class="rand dupa-text"><button class="tare" data-f="raporteaza">Raportează</button><button data-f="urmareste">${n.urmareste ? "Tot traseul" : "Urmărește-mă"}</button><button class="rau" data-f="opreste">${Date.now() - n.opresc < 5000 ? "Sigur oprești?" : "Oprește"}</button></div>${n.t?.iesire ? `<div class="rand"><button class="${n.t.plan === planGrup ? "" : "tare"}" data-f="altPlan">${n.t.plan === planGrup ? "Schimbă planul" : `Grupul e pe planul ${LITERE[planGrup]}`}</button></div>` : ""}`);
  if (n.r) atingeProfil(jos, n.r, (q) => { n.urmareste = false; deseneaza(h, "cursor", q ? [punct(q)] : []); });
}
fapte.urmareste = () => {
  const n = N!; n.urmareste = !n.urmareste; deseneaza(h, "cursor", []);
  if (n.urmareste && n.urma.length) pozitieNoua();
  else { incadreaza(n.r?.puncte ?? curata(n.urma)); nav(); }
};
fapte.opreste = async (_, b) => {
  // Ecranul se redesenează la fiecare poziție, deci întrebarea stă în stare, nu pe buton.
  if (Date.now() - N!.opresc > 5000) { N!.opresc = Date.now(); b.textContent = "Sigur oprești?"; return; }
  await trage(); await terminaNav();
};

/** Urma fără tremuratul GPS-ului când stai pe loc și fără pozițiile foarte imprecise. */
function curata(l: readonly Pozitie[]): (Punct & { t: number })[] {
  const o: (Punct & { t: number })[] = [];
  for (const p of l) {
    if (p[2] > 50) continue;
    const u = o[o.length - 1];
    if (!u || metri(u.lon, u.lat, p[0], p[1]) > Math.max(6, p[2] * 0.7)) o.push({ lon: p[0], lat: p[1], ele: 0, t: p[5] });
  }
  return o;
}
const lungimea = (p: readonly Punct[]) => p.reduce((s, q, i) => (i ? s + metri(p[i - 1]!.lon, p[i - 1]!.lat, q.lon, q.lat) : 0), 0);

let gataTura: { puncte: (Punct & { t: number })[]; nume: string; text: string; r: Raport | null; inceput: number; tinut: number; proba: boolean; iesire?: string } | null = null;
async function terminaNav() {
  const n = N;
  if (!n) return;
  N = null;
  const st = await navigatie.stare({ de: n.urma.length });
  await navigatie.opreste();
  const j = await navigatie.jurnal();
  await gataTuraLaLink(n.urma, st.baterie);
  localStorage.removeItem("nav");
  void lacat?.release().catch(() => {}); lacat = null;
  eu?.remove();
  const puncte = umpleAltitudini(await Promise.all(curata(n.urma).map(async (p) => ({ ...p, ele: await altitudine(p.lon, p.lat) }))));
  let gol = 0;
  for (let i = 1; i < n.urma.length; i++) gol = Math.max(gol, n.urma[i]![5] - n.urma[i - 1]![5]);
  const min = Math.round((Date.now() - n.inceput) / 60000);
  const text = [`Durată: ${min} min`, `Poziții: ${n.urma.length}, cea mai lungă pauză ${Math.round(gol / 1000)} s`, st.baterie >= 0 ? `Baterie: ${st.baterieInceput}% la pornire, ${st.baterie}% acum` : "", n.simulare ? "Simulare, fără GPS" : `GPS la ${setari.interval / 1000} s, mai rar când stai pe loc`,
    j.stins ? `Ecran stins: ${Math.round(j.stins / 60000)} min, ${j.stinsPozitii} poziții, cea mai lungă pauză din mers ${Math.round(j.stinsPauza / 1000)} s` : "",
    Capacitor.isNativePlatform() ? `Alerte: ${j.alerte}` : "", j.text ? `\n${j.text.trim()}` : ""].filter(Boolean).join("\n");
  gataTura = { puncte, text, inceput: n.inceput, tinut: min, proba: n.simulare > 0, ...(n.t?.iesire ? { iesire: n.t.iesire } : {}), nume: `${n.simulare ? "Simulare" : "Tură"} ${new Date(n.inceput).toLocaleDateString("ro-RO", { day: "numeric", month: "long" })}${n.t ? `, ${n.t.nume}` : ""}`.slice(0, 80), r: puncte.length > 1 ? raport({ puncte, fel: puncte.slice(1).map(() => LIBER) }, setari.ritm) : null };
  confirmat = !gataTura.r;
  mergi("gata");
}
function gata() {
  const g = gataTura!;
  deseneaza(h, "traseu", []); deseneaza(h, "urma", g.puncte.length > 1 ? [linie(g.puncte)] : []);
  foaie(`${cap("Tura ta", "inapoi")}
    ${g.r ? cifre([[km(g.r.lungime), "lungime"], [m(g.r.urcare), "urcare"], [m(g.r.coborare), "coborâre"], [m(g.r.maxim), "cel mai sus"]]) + profil(g.r) : "<p>Nu am destule poziții pentru o tură.</p>"}
    ${g.r ? `<div class="rand"><button class="tare" data-f="salveazaTura">Salvează tura</button><button class="cu-ic" data-f="afisulTurei">${ic("poza")}Afișul</button></div>` : ""}
    <pre id="probaGps">${esc(g.text)}</pre>
    <div class="rand">${g.r ? `<button data-f="exportaTura">Exportă GPX</button>` : ""}<button data-f="copiaza" data-v="#probaGps">Copiază datele</button></div>`);
  if (g.r) { atingeProfil(jos, g.r, (q) => deseneaza(h, "cursor", q ? [punct(q)] : [])); incadreaza(g.puncte); }
}
fapte.exportaTura = () => exporta(gataTura!.nume, [{ nume: gataTura!.nume, puncte: gataTura!.puncte }]);
fapte.salveazaTura = async () => { const g = gataTura!; vazut = { ...(await facTraseu(g.nume, "tura", g.puncte.map(({ lon, lat, ele }) => ({ lon, lat, ele })))), creat: g.inceput, tinut: g.tinut, ...(g.proba ? { proba: true } : {}), ...(g.iesire ? { iesire: g.iesire } : {}) }; await salveaza(vazut); deseneaza(h, "urma", []); mergi("vezi"); mesaj("Tura e salvată."); };
fapte.copiaza = async (v) => {
  const text = `${$(v).textContent}\n${navigator.userAgent}`;
  try { await navigator.clipboard.writeText(text); mesaj("Copiat."); } catch { mesaj("Nu pot copia. Fă o captură de ecran."); }
};

// ---------- afișul turei ----------
let afisul: { b: Blob; nume: string } | null = null;
async function ecranAfis(a: Afis) {
  const b = await deseneazaAfisul(a), src = URL.createObjectURL(b);
  afisul = { b, nume: a.nume };
  deschide({ pas: "afis" }, `${cap("Afișul turei")}<img class="afis" src="${src}" alt="${esc(`${a.nume}, ${a.cifre.map((x) => x.join(" ")).join(", ")}`)}" /><p>Arată cum a fost drumul, nu și pe unde ai mers.</p><div class="rand"><button class="tare cu-ic" data-f="trimiteAfisul">${ic("trimite")}Trimite</button></div>`, true);
  $("img.afis").addEventListener("load", () => URL.revokeObjectURL(src), { once: true });
}
const cifreAfis = (r: Raport, tinut?: number): Afis["cifre"] => [[km(r.lungime), "lungime"], [m(r.urcare), "urcare"], tinut ? [durata(tinut), "cu tot cu pauze"] : [m(r.maxim), "cel mai sus"]];
/** „Tură 24 decembrie, Vârful Omu” se numește pe afiș doar „Vârful Omu”: ziua stă sub titlu. */
const titluAfis = (nume: string) => nume.replace(/^(Tură|Simulare) \d+ \p{L}+(, )?/u, "") || "Tura mea";
fapte.afisulTurei = () => {
  if (mod === "iesire") { const g = G!, r = g.r[g.t.d.ales]!; return ecranAfis({ nume: g.t.d.nume, sub: ziua(g.t.d.start), r, cifre: cifreAfis(r) }); }
  const x = mod === "gata" ? { nume: gataTura!.nume, cand: gataTura!.inceput, r: gataTura!.r!, tinut: gataTura!.tinut } : { nume: vazut!.nume, cand: vazut!.creat, r: raport(vazut!.segment, setari.ritm), tinut: vazut!.tinut };
  return ecranAfis({ nume: titluAfis(x.nume), sub: ziua(x.cand), r: x.r, cifre: cifreAfis(x.r, x.tinut) });
};
fapte.trimiteAfisul = async () => { if (await trimiteAfisul(afisul!.b, afisul!.nume) === "descarcat") mesaj("Afișul e descărcat."); };

// ---------- evenimente ----------
let evenimente: Eveniment[] = [];
/** Foaia deschisă peste ecranul curent: raportarea sau un eveniment. Cât e deschisă, navigarea nu o redesenează. */
let peste: { pas: "tip" | "loc" | "formular" | "eveniment" | "punct" | "vreme" | "acasa" | "link" | "adunare" | "plan" | "qr" | "anunt" | "altPlan" | "afis" | "zapada"; tip?: Tip; lon?: number; lat?: number; e?: Eveniment } | null = null;
const semneEv = new Map<string, { cum: string; semn: Marker }>();
const CULORI = ["#475c67", "#e6bb63", "#b33b47"] as const;
const culoare = (t: Tip) => CULORI[TIPURI[t].grav];
const pictograma = (t: Tip, clasa = "") => `<i class="pic g${TIPURI[t].grav} ${clasa}"><svg viewBox="0 0 24 24"><path d="${TIPURI[t].icon}"/></svg></i>`;
const semneProfil = (l: readonly Trecere[]) => l.map((t) => ({ la: t.la, culoare: culoare(t.e.tip) }));
const deAnuntat = () => evenimente.map((e) => ({ id: e.id, lon: e.lon, lat: e.lat, nume: TIPURI[e.tip].nume, nota: e.nota, meu: !!N && eMeu(e) && e.creat >= N.inceput }));

function deschide(p: NonNullable<typeof peste>, html: string, plin = false) {
  deschidePanoul();
  if (!history.state) history.pushState(1, "");
  peste = p; sus.innerHTML = ""; foaie(html, plin); semneEvenimente();
}
function inchidePeste() {
  peste = null; deseneaza(h, "cursor", []);
  if (mod === "acasa") { if (history.state) { ignora = true; history.back(); } } else if (!history.state) history.pushState(1, "");
  // Pe un traseu deschis nu mutăm harta înapoi: omul se uită la locul evenimentului.
  if (mod === "nav") { semneEvenimente(); nav(); } else { const c = { center: h.getCenter(), zoom: h.getZoom(), bearing: h.getBearing() }; arata(); if (mod === "vezi") h.jumpTo(c); }
}
fapte.inchidePeste = inchidePeste;

function semneEvenimente() {
  // Semnele neschimbate rămân pe loc: altfel unul ar dispărea de sub deget când vin rapoarte noi.
  const cum = new Map(evenimente.map((e) => [e.id, `${e.tip} ${e.lon} ${e.lat}`]));
  for (const [id, s] of semneEv) if (cum.get(id) !== s.cum) { s.semn.remove(); semneEv.delete(id); }
  // Când creezi un traseu sau alegi locul unui raport, apăsarea trece prin semn, ca să poți pune un punct chiar acolo.
  const prin = mod === "editor" || peste?.pas === "loc" ? "none" : "";
  for (const e of evenimente) {
    const vechi = semneEv.get(e.id);
    if (vechi) { vechi.semn.getElement().style.pointerEvents = prin; continue; }
    const b = document.createElement("button");
    b.className = "ev-semn"; b.setAttribute("aria-label", TIPURI[e.tip].nume); b.innerHTML = pictograma(e.tip);
    b.style.pointerEvents = prin;
    b.addEventListener("click", (x) => { x.stopPropagation(); if (!ocupat()) vedeEveniment(e.id); });
    semneEv.set(e.id, { cum: cum.get(e.id)!, semn: new Marker({ element: b, anchor: "bottom" }).setLngLat([e.lon, e.lat]).addTo(h) });
  }
}
async function schimbateEvenimente() {
  evenimente = await active();
  if (N) { if (N.r) N.treceri = treceri(N.r.puncte, N.r.dist, evenimente); await navigatie.evenimente({ lista: deAnuntat() }); }
}
/** Ia și trimite rapoarte. Ce aduce apare pe hartă fără să atingă foaia deschisă sau locul hărții. */
let ultima = 0;
async function sincronizare() {
  const r = await sincronizeaza();
  ultima = r.eroare ? 0 : Date.now();
  // Și fără schimbări de la alții: ce era la rând poate a plecat.
  if (r.schimbat) { await schimbateEvenimente().catch(() => {}); improspateaza(); } else evenimente = await active();
  semneEvenimente();
  const e = peste?.pas === "eveniment" && evenimente.find((x) => x.id === peste!.e!.id), s = document.querySelector("#stareEv");
  if (e && s) { peste!.e = e; s.textContent = stareEv(e); }
}
function improspateaza() {
  if (peste) return; // la închidere, ecranul se face oricum din nou
  if (atins) { setTimeout(improspateaza, 200); return; }
  if (mod === "nav") { nav(); return; }
  if (mod !== "vezi" && !(mod === "editor" && R) && !(mod === "ruta" && D.variante.length)) return;
  const y = jos.scrollTop;
  arata();
  jos.scrollTop = y;
}
const raportate = (l: readonly Trecere[]) => `<div id="raportate">${listaRaportate(l)}</div>`;
const listaRaportate = (l: readonly Trecere[]) => l.length ? `<h2>Raportat pe traseu</h2><ul class="lista ev">${l.map((t) => `<li><button data-f="eveniment" data-v="${esc(t.e.id)}">${pictograma(t.e.tip)}<span>${TIPURI[t.e.tip].nume}<small>Km ${(t.la / 1000).toFixed(1).replace(".", ",")}, ${acum(t.e.confirmat, oraLui(t.e))}</small></span></button></li>`).join("")}</ul>` : "";
fapte.eveniment = (id) => { const e = evenimente.find((x) => x.id === id); if (e) { h.easeTo({ center: [e.lon, e.lat], zoom: Math.max(h.getZoom(), 14), padding: { top: 60, bottom: pc() ? 0 : innerHeight * 0.4, left: 0, right: 0 } }); vedeEveniment(id); } };

fapte.raporteaza = () => {
  // Pe traseu știm locul, deci tot raportul încape într-o singură foaie.
  const aici = mod === "nav" && !!N?.urma.length;
  deschide({ pas: "tip" }, `${cap("Ce ai întâlnit?")}
    <div class="tipuri">${(Object.keys(TIPURI) as Tip[]).map((t) => `<button class="g${TIPURI[t].grav}" data-f="tip" data-v="${t}"${aici ? ` aria-pressed="false"` : ""}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${TIPURI[t].icon}"/></svg><span>${TIPURI[t].nume}</span></button>`).join("")}</div>
    ${aici ? `<label class="camp">Câteva cuvinte, dacă ajută<input id="nota" type="text" maxlength="160" placeholder="De pildă: sub cabană, pe stânga" /></label><p class="nota" id="despreTip">Fără semnal, pleacă singur când prinzi rețea. Îl văd toți, fără numele tău.</p>
      <div class="rand jos-fix"><button class="tare" data-f="salveazaEveniment" disabled>Trimite raportul</button></div>` : ""}`);
};
/** Lipim locul de potecă: GPS-ul greșește cu câțiva metri, iar evenimentul e aproape mereu pe ea. Dacă rețeaua nu se poate citi, rămâne unde a apăsat omul. */
async function langaPoteca(lon: number, lat: number) { const l = (await graf.pentru([{ lon, lat }]).catch(() => null))?.prinde(lon, lat, 40)?.punct; return { lon: l?.lon ?? lon, lat: l?.lat ?? lat }; }
const catTine = (t: Tip) => { const z = TIPURI[t].zile; return z ? `Dispare singur după ${z} ${z < 20 ? "" : "de "}zile, dacă nu mai e confirmat.` : "Rămâne până spune cineva că nu mai e."; };
fapte.tip = async (v, b) => {
  const tip = v as Tip, p = N?.urma[N.urma.length - 1];
  if (mod === "nav" && p) {
    const q = await langaPoteca(p[0], p[1]);
    if (!b.isConnected) return;
    peste = { pas: "loc", tip, ...q };
    for (const x of jos.querySelectorAll(".tipuri button")) x.setAttribute("aria-pressed", String(x === b));
    $<HTMLButtonElement>('[data-f="salveazaEveniment"]', jos).disabled = false;
    $("#despreTip").textContent = `Fără semnal, pleacă singur când prinzi rețea. Îl văd toți, fără numele tău. ${catTine(tip)}`;
    deseneaza(h, "cursor", [punct({ ...q, ele: 0 })]);
    return;
  }
  deschide({ pas: "loc", tip }, `${cap(`${TIPURI[tip].nume}: unde?`)}<p>Apasă locul pe hartă.</p>`);
};
async function formular(tip: Tip, lon: number, lat: number) {
  const { lon: x, lat: y } = await langaPoteca(lon, lat);
  const nota = document.querySelector<HTMLInputElement>("#nota")?.value ?? "";
  deschide({ pas: "loc", tip, lon: x, lat: y }, `${cap(TIPURI[tip].nume, undefined, pictograma(tip))}
    <p>Pe locul marcat. Apasă în altă parte pe hartă ca să-l muți.</p>
    <input id="nota" type="text" maxlength="160" placeholder="Detalii, dacă vrei" aria-label="Detalii" value="${esc(nota)}" />
    <p>Îl vede toată lumea care are aplicația, fără numele tău. ${catTine(tip)}</p>
    <div class="rand"><button class="tare" data-f="salveazaEveniment">Trimite raportul</button></div>`);
  deseneaza(h, "cursor", [punct({ lon: x, lat: y, ele: 0 })]);
}
fapte.salveazaEveniment = async () => {
  const p = peste!;
  if (p.pas !== "loc") return; // a doua apăsare, cât se scria prima
  p.pas = "formular";
  let e: Eveniment;
  try { e = await raporteaza({ tip: p.tip!, lon: p.lon!, lat: p.lat!, nota: $<HTMLInputElement>("#nota").value }); } catch (x) { p.pas = "loc"; throw x; }
  await schimbateEvenimente(); inchidePeste(); await trimiteAcum(e.id);
};
/** Trimite și spune dacă a ajuns la ceilalți. */
async function trimiteAcum(id: string) {
  mesaj("Raportat. Se trimite…", 16000);
  await sincronizare();
  const e = evenimente.find((x) => x.id === id);
  mesaj(!e || e.trimis ? "Raportat. Îl văd toți cei cu aplicația." : e.refuz ? stareEv(e) : "Raportat. Se trimite singur când ai semnal.");
}

function stareEv(e: Eveniment): string {
  if (doarAici(e)) return e.refuz === "blocat" ? "Serverul nu mai primește rapoarte de pe telefonul acesta. Îl vezi doar tu." : e.refuz ? "Serverul nu l-a primit. Îl vezi doar tu." : "Îl vezi doar tu.";
  if (!e.trimis) return e.refuz ? "Ai trimis multe rapoarte azi. Se trimite singur mai târziu." : "Așteaptă semnal ca să ajungă la ceilalți.";
  if (e.vot) return e.refuz ? "Ai răspuns de multe ori azi. Răspunsul se trimite singur mai târziu." : "Răspunsul tău așteaptă semnal.";
  return e.refuz ? "Serverul nu a primit răspunsul tău." : eMeu(e) ? "Îl văd toți cei cu aplicația." : "";
}
function vedeEveniment(id: string) {
  const e = evenimente.find((x) => x.id === id);
  if (!e) return;
  deschide({ pas: "eveniment", e }, `${cap(TIPURI[e.tip].nume, undefined, pictograma(e.tip))}
    ${e.nota ? `<p style="font-size:16px;color:inherit">${esc(e.nota)}</p>` : ""}<p>Raportat de ${eMeu(e) ? "tine" : "altcineva"} ${acum(e.creat, oraLui(e))}.${e.da ? ` Confirmat ultima dată ${acum(e.confirmat, oraLui(e))}.` : ""}</p><p id="stareEv">${stareEv(e)}</p>
    <div class="rand"><button data-f="maiE" data-v="${esc(e.id)}">Mai e</button><button data-f="nuMaiE" data-v="${esc(e.id)}">Nu mai e</button>${eMeu(e) ? `<button class="rau" data-f="stergeEveniment" data-v="${esc(e.id)}">Șterge</button>` : ""}</div>
    ${doarAici(e) && !e.refuz ? `<div class="rand"><button data-f="trimiteLaToti" data-v="${esc(e.id)}">Trimite la toți</button></div>` : ""}`);
}
async function vot(v: string, maiE: boolean) {
  // Cu foaia deschisă, raportul se poate termina între timp; răspunsul contează și atunci.
  const id = v.split("#")[0], e = evenimente.find((x) => x.id === id) ?? (peste?.e?.id === id ? peste?.e : undefined);
  if (!e) return;
  // De pe cartonașul din navigare vine trecerea („id#0”): răspunsul ține doar pentru ea.
  if (v.includes("#")) N?.raspuns.add(v);
  await voteaza(e, maiE); await schimbateEvenimente();
  if (peste) inchidePeste(); else { semneEvenimente(); if (mod === "nav") nav(); }
  mesaj(maiE ? "Mulțumesc, rămâne pe hartă." : "L-am scos de pe harta ta.");
  void sincronizare();
}
fapte.maiE = (v) => vot(v, true);
fapte.nuMaiE = (v) => vot(v, false);
fapte.stergeEveniment = async (v, b) => { if (b.dataset.sigur) { await stergeEveniment(v); await schimbateEvenimente(); inchidePeste(); void sincronizare(); } else { b.dataset.sigur = "1"; b.textContent = "Sigur?"; } };

fapte.trimiteLaToti = async (id) => { await trimiteLaToti(id); await schimbateEvenimente(); inchidePeste(); await trimiteAcum(id); };

/** Evenimentul spre care mergi, cel mult 300 m înainte. Cele raportate chiar acum de tine nu te mai avertizează. */
function aproape(): { cheie: string; e: Eveniment; d: number } | null {
  const n = N!, p = n.urma[n.urma.length - 1];
  if (!p) return null;
  const vechi = (e: Eveniment) => !eMeu(e) || Date.now() - e.creat > 600000 || e.creat < n.inceput;
  if (n.r && n.s) {
    if (n.s.afara) return null;
    const t = n.treceri.find((x) => x.la - n.s!.parcurs > -40 && x.la - n.s!.parcurs <= 300 && !n.raspuns.has(x.cheie) && vechi(x.e));
    return t ? { cheie: t.cheie, e: t.e, d: Math.max(0, t.la - n.s.parcurs) } : null;
  }
  if (n.r) return null;
  let bun: ReturnType<typeof aproape> = null;
  for (const e of evenimente) { const d = metri(p[0], p[1], e.lon, e.lat); if (d <= 200 && (!bun || d < bun.d) && !n.raspuns.has(`${e.id}#0`) && vechi(e)) bun = { cheie: `${e.id}#0`, e, d }; }
  return bun;
}

// ---------- cabane, refugii, izvoare ----------
const pictogramaLoc = (p: PunctMunte) => `<i class="pic" style="background:${p.stricat ? "#6d6a62" : FELURI[p.fel].culoare}"><svg viewBox="0 0 24 24"><path d="${FELURI[p.fel].icon}"/></svg></i>`;
const randLoc = (p: PunctMunte, text: string) => `<li><button data-f="loc" data-v="${p.id}">${pictogramaLoc(p)}<span>${esc(p.nume)}<small>${text}${p.stricat ? ". Dezafectat" : ""}</small></span></button></li>`;
/** Ce întâlnești pe traseu, în ordinea mersului. */
function pePoteca(r: Raport): string {
  const l = peDrum(r.puncte, r.dist, locuri), kmLa = (v: number) => (v / 1000).toFixed(1).replace(".", ",");
  return l.length ? `<h2>Pe drum</h2><ul class="lista ev">${l.map(({ p, la, d }) => randLoc(p, `Km ${la.length > 3 ? `${la.slice(0, 3).map(kmLa).join("; ")} și mai departe` : la.map(kmLa).join("; ")}, la ${m(p.alt)}${d > 40 ? `. E la ${Math.round(d / 10) * 10} m de traseu` : ""}`)).join("")}</ul>` : "";
}
const secat = (p: PunctMunte) => evenimente.find((e) => e.tip === "apa" && metri(e.lon, e.lat, p.lon, p.lat) < 60);
function despre(p: PunctMunte): string {
  if (p.fel !== "izvor") return p.stricat ? "E trecut ca dezafectat sau în ruină. Nu te baza pe el." : p.fel === "cabana" ? "Nu știm dacă e deschisă sau dacă are locuri. Verifică înainte să pleci." : p.fel === "stana" ? "Vara pot fi câini." : p.fel === "refugiu" || p.fel === "adapost" ? "Nu știm în ce stare e acum." : "";
  const e = secat(p);
  return `${e ? `Raportat secat ${acum(e.confirmat, oraLui(e))}. ` : ""}${p.potabil === null ? "Nu știm dacă apa e potabilă." : p.potabil ? "Apa e trecută ca potabilă, dar nu e verificată de noi." : "Apa nu e potabilă."}${p.seaca ? " Seacă în unele perioade." : ""}`;
}
function vedeLoc(id: number) {
  const p = locuri[id];
  if (!p) return;
  const fel = FELURI[p.fel].nume;
  deschide({ pas: "punct" }, `${cap(esc(p.nume), undefined, pictogramaLoc(p))}
    <p>${p.nume === fel ? "" : `${fel}, `}${p.nume === fel ? "La" : "la"} ${m(p.alt)}.</p><p>${despre(p)}</p>
    <div class="rand">${mod === "acasa" || mod === "trasee" || mod === "cauta" ? `<button class="tare" data-f="duMaLa" data-v="${id}">Du-mă aici</button><button data-f="traseuLa" data-v="${id}">${repere.length ? "Adaugă la traseu" : "Traseu de aici"}</button>` : ""}${p.fel === "izvor" && !secat(p) ? `<button data-f="izvorSecat" data-v="${id}">E secat</button>` : ""}</div>`);
  deseneaza(h, "cursor", [{ ...punct({ lon: p.lon, lat: p.lat, ele: 0 }), properties: { inel: true } }]);
}
fapte.loc = (v) => { const p = locuri[Number(v)]; if (p) { if (N) N.urmareste = false; vedeLoc(p.id); h.easeTo({ center: [p.lon, p.lat], zoom: Math.max(h.getZoom(), 14), padding: { top: 60, bottom: inaltJos(), left: 0, right: 0 } }); } };
fapte.traseuLa = async (v) => { const p = locuri[Number(v)]!; mergi("editor"); const n = await peRetea(p.lon, p.lat); return schimba(() => repere.push(n)); };
fapte.izvorSecat = (v) => { const p = locuri[Number(v)]!; return formular("apa", p.lon, p.lat); };

// ---------- plimbarea în 3D ----------
let inPlimbare: Deschisa | null = null;
/** Încotro mergi pe fiecare plimbare: `true` = întors, de la coadă la cap. */
const intors3d = new Map<string, boolean>();
/** De unde pornește fiecare plimbare: metrul ales pe hartă sau cel la care ai rămas, cât e aplicația deschisă. */
const porneste3d = new Map<string, number>();
let start3d: ReturnType<typeof semnStart> | null = null;
/** Mută startul fișei deschise. */
let alege3d: (m: number) => void = () => {};
/** Aduce startul în partea de hartă care se vede. */
let vezi3d = () => {};
/** Plimbarea, în sensul ales ultima oară. */
const plimbarea = (id: string) => inSens(plimbari().find((x) => x.id === id)!, intors3d.get(id) ?? false);
/** Închiderile de azi de pe poteca unei plimbări. Se țin minte până vine altă listă sau altă zi. */
let inchise3d: { cheie: string; pe: Map<string, { ce: Inchidere[]; oParte: boolean }> } = { cheie: "", pe: new Map() };
function inchiseLa(p: Plimbare): { ce: Inchidere[]; /** Sub jumătate din traseu. */ oParte: boolean } {
  const cheie = `${greu.i.v} ${new Date().toDateString()}`;
  if (inchise3d.cheie !== cheie) inchise3d = { cheie, pe: new Map() };
  let l = inchise3d.pe.get(p.id);
  if (!l) {
    const x = greu.peTraseu(p.linie.map(([lon, lat]) => ({ lon, lat, ele: 0 })), p.linie.map((_, i) => i * p.pas)).inchise.filter((y) => y.acum);
    inchise3d.pe.set(p.id, (l = { ce: x.map((y) => y.ce), oParte: x.flatMap((y) => y.bucati).reduce((t, b) => t + b.pana - b.de, 0) < p.lungime / 2 }));
  }
  return l;
}
/** Pe fișa plimbării: 3D-ul se poate vedea oricând, poteca nu se poate merge oricând. */
function avertisment3d(p: Plimbare): string {
  const { ce: l, oParte } = inchiseLa(p), cu = (d: boolean) => l.filter((x) => !!x.deobicei === d).map((x) => esc(x.nume)).join(", ");
  return l.length ? `<button class="peScurt inchis" data-f="deCeInchis" data-v="${p.id}">${ic("atentie")}<span>${[[`Închis acum${oParte ? " pe o bucată" : ""}`, cu(false)], [`De obicei închis iarna${oParte ? " pe o bucată" : ""}`, cu(true)]].filter(([, n]) => n).map((x) => x.join(": ")).join(". ")}. Traseul îl poți vedea în 3D, dar nu pleca pe el.</span>${ic("dreapta")}</button>` : "";
}
fapte.deCeInchis = (v) => mesaj(inchiseLa(plimbarea(v)).ce.map((x) => `${x.nume}: ${x.text} ${x.sursa}, verificat pe ${ziua(x.verificat)}.`).join(" "), 9000);
/** Ce se vede pe hartă: toate plimbările. `aleasa` e cea cu fișa deschisă, dacă nu e la îndemână. */
let strat3d: ReturnType<typeof arataPlimbari> | null = null, aleasa3d = "";
function arata3d(aleasa = "") { aleasa3d = aleasa; strat3d?.arata(laIndemana3d, (p) => inchiseLa(p).ce.length > 0, aleasa); }
const dinOchi = (p: Plimbare) => `Făcută după un video și după relief. ${p.periculoase.length ? "Adâncimile" : "Stâncile"} sunt puse din ochi: nu e pentru orientare pe munte.`;
/** Plimbările la care ai ales să mergi mai departe fără harta zonei. */
const faraHarta3d = new Set<string>();
/** Locurile plimbării, din 20 în 20 de puncte, care nu au harta detaliată sub ele. */
const faraHartaSub = (p: Plimbare) => p.linie.filter(([lon, lat], i) => (i % 20 === 0 || i === p.linie.length - 1) && !areHarta(lon, lat));
/** Întâi harta zonei, apoi 3D-ul. Fără internet nu mai cere harta la un traseu care se poate porni deja. */
const cereHarta3d = (p: Plimbare) => !faraHarta3d.has(p.id) && !(laIndemana3d(p) && !navigator.onLine) && faraHartaSub(p).length > 0;
const inCatalog = ([lon, lat]: readonly [number, number]) => masive().some((m) => inMasiv(m, lon, lat));
/** Hărțile care lipsesc de sub plimbare. Lista altei țări se aduce abia acum, dacă trebuie. `null`: nu a venit, deci nu se știe. */
async function hartiSub3d(p: Plimbare): Promise<Masiv[] | null> {
  const l = faraHartaSub(p), straine = l.filter((q) => !inCatalog(q));
  if (straine.length && !tari().length) await iaCatalog().catch(() => {});
  // Capetele și mijlocul ajung: listele vin pe țări, iar o plimbare are câțiva kilometri.
  for (const i of new Set([0, straine.length >> 1, straine.length - 1])) if (straine[i]) await hartiLa(...straine[i]);
  const gasite = acopera(l, masive()), neaduse = !tari().length || tari().some((t) => !dinTara(t.id) && l.some(([x, y]) => !inCatalog([x, y]) && x > t.bbox[0] && x < t.bbox[2] && y > t.bbox[1] && y < t.bbox[3]));
  return gasite.length || !neaduse ? gasite : null;
}
/** Pasul dinaintea 3D-ului: harta zonei. După descărcare aplicația o ia de la capăt și revine la fișa plimbării. */
function pasulHartii(p: Plimbare, titlu: string) {
  deschide({ pas: "punct" }, `${titlu}<p>Ia întâi harta zonei, cu poteci, relief și marcaje. Fără ea, în jurul traseului vezi doar harta simplă.</p>
    <ol class="pasi"><li class="acum"><b>Harta zonei</b><small id="harta3d" role="status">Caut harta…</small></li><li><b>Traseul în 3D</b><small>${mb(p.fisier.octeti)}${peTelefon3d(p.id) ? `, ${peEl()}` : ""}</small></li></ol>
    <div class="rand"><button data-f="fara3d">Continuă fără hartă</button><button class="tare" data-f="harta3d" disabled>Descarcă harta</button></div>`);
  arata3d(p.id);
  const stare = $("#harta3d"), buton = $<HTMLButtonElement>("#jos [data-f=harta3d]");
  const scrie = (l: readonly Masiv[]) => {
    const cat = mb(l.reduce((s, m) => s + octeti(m), 0));
    stare.textContent = `${l.map((m) => m.nume).join(", ")}, ${cat}`; buton.textContent = l.length > 1 ? "Descarcă hărțile" : "Descarcă harta"; buton.disabled = false;
    fapte.harta3d = () => { const id = l.map((m) => m.id); sessionStorage.setItem("la3d", p.id); cautHarti.aici = id; mergi("harti"); return fapte.descarca!(id.join(), jos); };
  };
  fapte.fara3d = () => { faraHarta3d.add(p.id); vedePlimbarea(plimbarea(p.id)); };
  const lipsa = faraHartaSub(p);
  if (lipsa.every(inCatalog)) { scrie(acopera(lipsa, masive())); return; }
  void hartiSub3d(p).then((l) => {
    if (!stare.isConnected) return;
    if (!l) { stare.textContent = "Nu ajung la serverul de hărți. Ai internet?"; buton.textContent = "Mai caută"; buton.disabled = false; fapte.harta3d = () => pasulHartii(p, titlu); }
    // Nu e nicio hartă pentru zona asta: pasul nu are rost.
    else if (l.length) scrie(l); else void fapte.fara3d!("", jos);
  });
}
function vedePlimbarea(p: Plimbare, de?: number) {
  const z = p.periculoase.length, max = ultimulStart(p), titlu = `${cap(`${esc(p.nume)} în 3D`)}<p>${esc(p.descriere)}. ${z ? `${z === 1 ? "O zonă periculoasă" : `${z} zone periculoase`}, cu galben: ${cuM(metriPericulosi(p))} din ${cuM(p.lungime)}` : `${cuM(p.lungime)}, nicio zonă periculoasă marcată`}.</p>${avertisment3d(p)}`;
  start3d?.scoate(); start3d = null;
  if (cereHarta3d(p)) { if (de !== undefined) porneste3d.set(p.id, de); pasulHartii(p, titlu); return; }
  if (!laIndemana3d(p)) {
    deschide({ pas: "punct" }, `${titlu}<p>Mergi pe potecă la firul ierbii și vezi dinainte ${z ? "locurile expuse" : "cum arată drumul"}. După descărcare merge și fără semnal, iar din Descărcate îl ștergi oricând.</p>
      <div class="rand"><button class="tare" data-f="descarca3d" data-v="${p.id}">Descarcă, ${mb(p.fisier.octeti)}</button></div><p class="nota">${dinOchi(p)}</p>`);
    arata3d(p.id); return;
  }
  deschide({ pas: "punct" }, `${titlu}
    ${alegeri("sens3d", p.sensuri.map((t, i): [number, string] => [i, esc(t)]), p.intors ? 1 : 0)}
    <label class="start" for="start3d"><span>Start</span><b></b></label>
    <input type="range" id="start3d" min="0" max="${max}" step="1" style="--bara:${culorile(p)}">
    <div class="pasi3d"><button data-f="pas3d" data-v="-10" aria-label="Startul cu 10 m înapoi">−10 m</button><button data-f="pas3d" data-v="10" aria-label="Startul cu 10 m înainte">+10 m</button>${z ? `<button data-f="pas3d" data-v="zona">${ic("atentie")}Zona următoare</button>` : ""}</div>
    <p class="nota">Sau apasă direct pe traseu, pe hartă.</p>
    <div class="rand"><button class="tare" data-f="plimba" data-v="${p.id}"></button></div>
    <p class="nota">${dinOchi(p)}</p>`);
  const bara = $<HTMLInputElement>("#start3d");
  const pune = (m: number) => {
    porneste3d.set(p.id, m); bara.value = String(m);
    const loc = `${cuM(m)}, ${numeleDe(p, m)}`, rau = ePericulos(p, m);
    $("#jos .start b").innerHTML = `${rau ? ic("atentie") : ""}${esc(loc)}`; bara.setAttribute("aria-valuetext", rau ? `${loc}, zonă periculoasă` : loc);
    $("#jos [data-f=plimba]").textContent = m ? `Pornește de la ${cuM(m)}` : "Pornește de la început";
    if (z) $<HTMLButtonElement>("#jos [data-v=zona]").disabled = !p.periculoase.some(([a]) => a - 5 > m);
  };
  const s = start3d = semnStart(h, p, pune), la = (m: number) => { m = Math.max(0, Math.min(max, m)); s.pune(m); pune(m); };
  // Traseul e lung: dacă startul iese de pe harta care se vede, harta vine după el.
  const vezi = () => { const c = loculDe(p, porneste3d.get(p.id) ?? 0), q = h.project(c), e = h.getCanvas(); if (q.x < 40 || q.x > e.clientWidth - 40 || q.y < 100 || q.y > e.clientHeight - inaltJos() - 20) h.easeTo({ center: c, padding: { top: 90, left: 0, right: 0, bottom: inaltJos() }, duration: 400 }); };
  bara.addEventListener("input", () => { la(Number(bara.value)); vezi(); });
  fapte.pas3d = (v) => { const m = porneste3d.get(p.id) ?? 0, z = p.periculoase.find(([a]) => a - 5 > m); la(v === "zona" ? (z ? z[0] - 5 : m) : m + Number(v)); vezi(); };
  // Startul rămâne în același loc de pe munte. Dacă erai la început, treci la începutul celălalt.
  fapte.sens3d = (v) => { const i = v === "1", m = porneste3d.get(p.id) ?? 0; if (i === !!p.intors) return; intors3d.set(p.id, i); vedePlimbarea(inSens(p, i), m ? p.lungime - m : 0); $(`#jos [data-f=sens3d][data-v="${v}"]`).focus(); vezi3d(); };
  alege3d = la; vezi3d = vezi; la(de ?? porneste3d.get(p.id) ?? 0);
}
/** Pe fișa unui traseu: bucata lui care se vede și în 3D. */
const rand3d = (r: Raport) => pePotecaAsta(r.puncte).map((p) => `<button class="peScurt ninge" data-f="plimbare" data-v="${p.id}">${ic("cub")}<span>${esc(p.descriere)}, în 3D</span>${ic("dreapta")}</button>`).join("");
fapte.plimbare = (v) => { const p = plimbarea(v), b = new LngLatBounds(); vedePlimbarea(p); for (const q of p.linie) b.extend(q); h.fitBounds(b, { padding: { top: 90, left: 50, right: 80, bottom: inaltJos() + 40 }, maxZoom: 16, duration: 600 }); };
fapte.plimba = (v) => {
  const p = plimbarea(v);
  start3d?.scoate(); start3d = null;
  if (!history.state) history.pushState(1, "");
  // Pe ecran lat încap amândouă, una lângă alta. Pe telefon, harta vine de jos, din butonul „Harta”.
  inPlimbare = plimba(h, p, porneste3d.get(p.id) ?? 0, pc(), () => filmul(RADACINA, p.id), (cade) => { inapoi(); if (cade) mesaj(`Plimbarea nu s-a deschis. ${Capacitor.isNativePlatform() ? "Șterge traseul din Descărcate și ia-l din nou." : "Verifică internetul și încearcă din nou."}`); });
};
let iau3d: Promise<void> | null = null;
/** Din fișă sau din Descărcate. E mic, deci se descarcă pe loc, fără ecran separat și fără repornirea hărții. */
fapte.descarca3d = async (id, b) => {
  if (iau3d) { mesaj("Se descarcă deja un traseu. Încearcă imediat după."); return; }
  // Din Descărcate, fără harta zonei: fișa o cere întâi pe ea.
  if (b.closest(".harti") && !peTelefon3d(id) && cereHarta3d(plimbarea(id))) { await fapte.arata3d!(id, jos); return; }
  const buton = b as HTMLButtonElement, era = b.innerHTML, dinLista = !!b.closest(".harti"), spune = (n: number) => { b.textContent = dinLista ? `${n}%` : `Se descarcă, ${n}%`; };
  buton.disabled = true; spune(0);
  try { await (iau3d = descarcaPlimbarea(id, spune)); } catch (e) { buton.disabled = false; b.innerHTML = era; throw e; } finally { iau3d = null; }
  if (!b.isConnected) { arata3d(aleasa3d === id ? "" : aleasa3d); return; }
  arata3d(); if (dinLista) randHarti(""); else vedePlimbarea(plimbarea(id));
};
fapte.scoate3d = async (id, b) => { if (b.dataset.sigur) { await scoatePlimbarea(id); arata3d(); randHarti(""); } else { b.dataset.sigur = "1"; b.textContent = "Sigur?"; } };
fapte.arata3d = (id) => { mergi("acasa"); void fapte.plimbare!(id, jos); };
function inchidePlimbarea() {
  const { p, m: la, loc, inchide: scoate } = inPlimbare!;
  inPlimbare = null; scoate(); if (!history.state) history.pushState(1, "");
  intors3d.set(p.id, !!p.intors); vedePlimbarea(p, la < ultimulStart(p) ? la : 0); h.jumpTo({ center: loc, zoom: Math.max(h.getZoom(), 15), padding: { top: 60, bottom: inaltJos(), left: 0, right: 0 } });
}

// ---------- cei de acasă ----------
let ceasLink = 0;
function ecranLink() {
  deschide({ pas: "acasa" }, `${cap("Cei de acasă")}${linkul()
    ? `<p>Cine are linkul vede unde ești, pe unde ai mers, cât mai ai și câtă baterie. Se stinge singur la 12 ore după ce termini tura.</p><p id="linkStare"></p>
      <div class="rand"><button class="rau" data-f="opresteLink">Oprește</button><button class="tare" data-f="trimiteLink">Trimite linkul</button></div>`
    : `<p>Faci un link și îl trimiți cui vrei. Cine îl are vede pe hartă unde ești, cât timp ai semnal. Nici serverul nu poate citi locul: cheia e doar în link.</p>
      <input id="om" type="text" maxlength="40" placeholder="Cum te cheamă? (dacă vrei)" aria-label="Cum te cheamă" value="${esc(setari.om)}">
      <div class="rand"><button class="tare" data-f="faLink">Fă linkul și trimite-l</button></div>`}`);
  stareaLinkului();
  // Când stai pe loc nu vin poziții, dar confirmarea de la server trebuie să se vadă.
  clearInterval(ceasLink); ceasLink = window.setInterval(() => { if (peste?.pas === "acasa") void trage(); else clearInterval(ceasLink); }, 2000);
}
fapte.acasaLink = ecranLink;
function stareaLinkului() {
  const e = document.querySelector("#linkStare");
  if (e) e.textContent = N?.trimisLa ? `Locul a ajuns ultima oară la ei ${acum(N.trimisLa)}.` : "Încă nu am ajuns la server. Trimit imediat ce am GPS și semnal.";
}
async function trimiteLink() { const l = linkul(); if (l && (await trimiteLinkul(l, setari.om)) === "copiat") mesaj("Am copiat linkul. Lipește-l într-un mesaj."); }
fapte.trimiteLink = trimiteLink;
fapte.faLink = async (_, b) => {
  const n = N!;
  setari.om = $<HTMLInputElement>("#om").value.trim(); tineMinte();
  (b as HTMLButtonElement).disabled = true;
  await navigatie.distribuie(await linkNou(setari.om, n.t?.nume ?? "", n.inceput, n.r));
  n.trimisLa = 0;
  $("#b-acasa").classList.add("pornit"); ecranLink();
  await trimiteLink();
};
fapte.opresteLink = async () => {
  await navigatie.nuMaiDistribui();
  const gata = opresteLinkul();
  $("#b-acasa").classList.remove("pornit"); inchidePeste(); mesaj("Opresc linkul…", 25000);
  mesaj(await gata ? "Nu te mai vede nimeni." : "Nu mai trimit nimic. Ultimul loc dispare de pe pagină când ai semnal.", 7000);
};

// ---------- vremea ----------
/** `plecare`: pornirea aleasă sau, când navighezi, cea care se potrivește cu locul în care ai ajuns. */
let V: { l: LocVreme[]; p: Prognoza | null; plecare: number; nav: boolean; dela: number; eroare: string; cere: boolean } | null = null;
const ZI = 86400000, laMiezul = (t: number) => new Date(t).setHours(0, 0, 0, 0);
fapte.vremea = async () => {
  const deNav = mod === "nav", r = deNav ? N!.r! : mod === "ruta" ? D.variante[D.care]!.r : mod === "iesire" ? G!.r[G!.care]! : raport(vazut!.segment, setari.ritm);
  const l = locuriVreme(r);
  let plecare: number, dela = 0;
  if (deNav) {
    // Ce ai trecut nu mai contează: orele se numără de unde ești acum.
    const facut = N!.s ? r.timp[N!.s.i]! : 0;
    plecare = Date.now() - facut * 1000;
    // Prognoza se ține pe traseul întreg, ca să fie găsită și fără semnal; doar afișarea sare ce ai trecut.
    dela = l.findIndex((x, i) => i === l.length - 1 || x.dupa >= facut);
  } else {
    // Seara te interesează mâine dimineață.
    const a = new Date(), azi8 = new Date().setHours(8, 0, 0, 0);
    plecare = a.getHours() < 8 ? azi8 : a.getHours() < 14 ? new Date().setHours(a.getHours() + 1, 0, 0, 0) : new Date(azi8).setDate(a.getDate() + 1);
    // La o ieșire contează ora ei, cât ajunge prognoza până acolo.
    if (G && (mod === "iesire" || vazut?.id.startsWith(DIN_IESIRE)) && G.t.d.start > Date.now() && G.t.d.start < laMiezul(Date.now()) + 7 * ZI) plecare = G.t.d.start;
  }
  V = { l, p: pastrata(l), plecare, nav: deNav, dela, eroare: "", cere: false };
  // O prognoză de sub o oră e la fel de bună; modelele se refac din câteva în câteva ore.
  if (!V.p || Date.now() - V.p.luata > 3600000) await reiaVremea(); else ecranVreme();
};
async function reiaVremea() {
  const v = V!;
  v.cere = true; v.eroare = ""; ecranVreme();
  try { v.p = await iaVremea(v.l); } catch (e) { v.eroare = !navigator.onLine || e instanceof TypeError || (e as Error).name === "TimeoutError" ? "Nu ai semnal." : motiv(e); }
  v.cere = false;
  if (V === v && peste?.pas === "vreme") ecranVreme();
}
fapte.reiaVremea = reiaVremea;
fapte.ziVreme = (v) => { const p = new Date(V!.plecare), z = new Date(Number(v)); z.setHours(p.getHours(), 0, 0, 0); V!.plecare = z.getTime(); ecranVreme(); };
fapte.oraVreme = (v) => { V!.plecare = Math.min(laMiezul(V!.plecare) + 23 * 3600000, Math.max(laMiezul(V!.plecare), V!.plecare + Number(v) * 3600000)); ecranVreme(); };
const grade = (v: number) => `${Math.round(v) || 0}°`.replace("-", "\u2212");
const ceas = (t: number) => new Date(t).toLocaleTimeString("ro-RO", { hour: "2-digit", minute: "2-digit" });
function ecranVreme() {
  const { plecare, nav: deNav, dela, eroare, cere } = V!, l = V!.l.slice(dela), p = V!.p && { ...V!.p, ore: V!.p.ore.slice(dela) }, zile = Array.from({ length: 7 }, (_, i) => new Date().setHours(0, 0, 0, 0) + i * ZI + 43200000).map(laMiezul);
  const ora = (o: Ora, aici: boolean) => `<div${aici ? ` class="aici"` : ""}><span>${ceas(o.t)}</span><svg viewBox="0 0 24 24" role="img" aria-label="${cer(o).text}"><path d="${SEMNE[cer(o).semn]}"/></svg><b>${grade(o.temp)}</b><span>${o.zapada > 0 ? `${o.zapada.toFixed(1).replace(".", ",")} cm` : o.ploaie > 0 ? `${o.ploaie.toFixed(1).replace(".", ",")} mm` : o.sansa !== null && o.sansa >= 10 ? `${o.sansa}%` : "uscat"}</span><span>${Math.round(o.rafala ?? o.vant)} km/h</span></div>`;
  const loc = (x: LocVreme, i: number) => {
    const t = plecare + x.dupa * 1000, o = laOra(p!.ore[i]!, t), cand = deNav || i ? `Ajungi pe la ${ceas(t)}` : `Pleci la ${ceas(t)}`;
    const deAratat = p!.ore[i]!.filter((h) => h.t >= t - 2 * 3600000 - 1 && h.t <= t + 7 * 3600000);
    return `<h2>${x.nume}, ${m(x.alt)}</h2><p>${o ? `${cand}: ${cer(o).text.toLowerCase()}, ${grade(o.temp)}${o.simtit !== null && Math.abs(o.simtit - o.temp) >= 3 ? `, se simt ${grade(o.simtit)}` : ""}.` : `${cand}, dar prognoza nu ajunge până atunci.`}</p>${deAratat.length ? `<div class="vreme">${deAratat.map((h) => ora(h, h === o)).join("")}</div>` : ""}`;
  };
  const griji = p ? avertizari(l, p, plecare) : [], y = peste?.pas === "vreme" ? jos.scrollTop : 0;
  deschide({ pas: "vreme" }, `${cap("Vremea pe traseu")}
    ${deNav ? "" : `<div class="zile">${zile.map((z, i) => `<button data-f="ziVreme" data-v="${z}" aria-pressed="${z === laMiezul(plecare)}">${i === 0 ? "Azi" : i === 1 ? "Mâine" : new Date(z).toLocaleDateString("ro-RO", { weekday: "short", day: "numeric" })}</button>`).join("")}</div>
    <div class="rand"><button data-f="oraVreme" data-v="-1" aria-label="Pleci cu o oră mai devreme">−</button><p style="flex:2;text-align:center;align-self:center;margin:0">Pleci la <b>${ceas(plecare)}</b></p><button data-f="oraVreme" data-v="1" aria-label="Pleci cu o oră mai târziu">+</button></div>`}
    ${eroare ? `<p>${eroare}${p ? " Vezi prognoza luată mai devreme." : " Deschide vremea înainte să pleci, cât ai internet: rămâne pe telefon."}</p>` : ""}
    ${griji.length ? `<ul class="grija">${griji.map((g) => `<li>${g}</li>`).join("")}</ul>` : ""}
    ${p ? l.map(loc).join("") : cere ? "<p>Iau prognoza…</p>" : ""}
    ${p ? `<p>Luată ${new Date(p.luata).toLocaleString("ro-RO", { weekday: "long", hour: "2-digit", minute: "2-digit" })}. Pe munte vremea se schimbă repede: uită-te din nou înainte să pleci.</p>` : ""}
    <div class="rand"><button data-f="reiaVremea" ${cere ? "disabled" : ""}>${cere ? "Se încarcă…" : "Actualizează"}</button></div>
    <p class="nota">Sub temperatură: precipitații într-o oră sau șansa lor, apoi rafalele. Prognoza e calculată pentru altitudinea fiecărui loc. Date: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo.com</a>, CC BY 4.0. Pentru prognoză trimitem doar coordonatele acestor locuri, rotunjite la vreo 100 m.</p>`, true);
  jos.scrollTop = y;
  for (const e of jos.querySelectorAll<HTMLElement>(".vreme, .zile")) { const a = e.querySelector<HTMLElement>('.aici, [aria-pressed="true"]'); if (a) e.scrollLeft = a.offsetLeft - e.offsetLeft - 90; }
}

// ---------- zăpada ----------
/** Ecranele cu hartă pe care are rost: la navigare sunt deja destule butoane, iar stratul rămâne oricum. */
const CU_ZAPADA: ReadonlySet<Mod> = new Set<Mod>(["acasa", "vezi", "ruta", "editor", "nav"]);
const cuZapada = () => pc() || CU_ZAPADA.has(mod);
/** Masivele a căror zăpadă o cerem: cele descărcate și, de pe site, doar cele prin care treci. */
const cerute = new Set<string>();
function masiveleZapezii(p: readonly Punct[] = []): string[] {
  for (const m of instalate()) cerute.add(m.id);
  for (const m of (setari.zapada && inVedere()) || []) cerute.add(m.id);
  for (const m of laIndemana()) if (!cerute.has(m.id) && p.some((q) => inMasiv(m, q.lon, q.lat))) cerute.add(m.id);
  return [...cerute];
}
/** Stratul de pe hartă, cât e pornit. */
let zapada: Zapada | null = null;
async function pornesteZapada() {
  const z = await iaZapada(masiveleZapezii());
  if (!setari.zapada) return;
  zapada = z; aratZapada(h, z); butonZapada();
  await dataZapezii();
}
function butonZapada() { $("#b-zapada").classList.toggle("pornit", setari.zapada); $("#b-zapada").setAttribute("aria-pressed", String(setari.zapada)); $("#z-data").hidden = !zapada || $("#lateral").hidden || !cuZapada(); }
fapte.zapada = async () => {
  setari.zapada = !setari.zapada; tineMinte(); butonZapada();
  if (!setari.zapada) { zapada = null; aratZapada(h, null); butonZapada(); return; }
  mesaj("Aduc zăpada văzută din satelit…", 60000);
  try { await pornesteZapada(); $("#mesaj").hidden = true; } catch (e) { setari.zapada = false; tineMinte(); butonZapada(); throw e; }
};
let turaZ = 0;
/** Data imaginilor din ce se vede acum pe ecran: fiecare loc are ultima lui zi senină. */
async function dataZapezii() {
  const z = zapada, eu = ++turaZ;
  if (!z) return;
  const l = await zilePeEcran(h, z);
  if (eu !== turaZ || z !== zapada) return;
  $("#z-data").innerHTML = `${ic("fulg")}<span>${l ? `${l.zapada ? "Zăpada văzută" : "Fără zăpadă la vedere"} pe ${intreZile([l.cele])}` : "Zăpada nu se știe aici"}<small>${!l ? "Nori sau zonă neacoperită" : l.veche !== l.cele ? `Pe alocuri mai veche, până la ${intreZile([l.veche])}` : "Din satelit, Copernicus Sentinel-2"}</small></span>`;
}
/** Ce s-a văzut pe traseu. `cheie`: același traseu nu se socotește de două ori. */
const pentruZapada = (r: Raport) => `${r.puncte.length},${r.lungime.toFixed(0)},${r.puncte[0]!.lon},${r.puncte[0]!.lat}`;
let peDrumZ: { cheie: string; o: PeTraseu | null } = { cheie: "", o: null };
const procent = (o: PeTraseu) => Math.round((100 * o.zapada) / Math.max(1, o.zapada + o.fara + o.nestiut));
function scurtZapada(o: PeTraseu | null): string {
  if (!o) return "Zăpada pe traseu";
  if (o.zapada + o.fara < 0.2 * (o.zapada + o.fara + o.nestiut)) return "Zăpada pe traseu: norii au acoperit zona";
  const p = procent(o), zile = intreZile(o.zile);
  // O imagine veche fără zăpadă nu are voie să sune ca „e curat acum”.
  return p ? `Zăpadă pe ${p}% din traseu, văzută ${intreZile(o.zileZapada)}` : varsta(o.zile[0]!) > VECHE ? `Fără zăpadă la vedere pe ${zile} De atunci nu se știe` : `Fără zăpadă la vedere pe ${zile}`;
}
/** Rândul din foaia traseului. Se umple după ce se citește fișierul de pe telefon; nu cere nimic de pe internet cât stratul e oprit. */
function randZapada(r: Raport): string {
  const cheie = pentruZapada(r);
  if (peDrumZ.cheie !== cheie) {
    peDrumZ = { cheie, o: null };
    if (zapada) void zapada.peTraseu(r.puncte, r.dist).then((o) => { if (peDrumZ.cheie !== cheie) return; peDrumZ.o = o; const e = document.querySelector("#randZ"); if (e) e.textContent = scurtZapada(o); }).catch(() => {});
  }
  return `<button class="peScurt ninge" data-f="zapadaPeTraseu">${ic("fulg")}<span id="randZ">${scurtZapada(peDrumZ.o)}</span>${ic("dreapta")}</button>`;
}
let Z: { l: LocVreme[]; o: PeTraseu | null; g: Estimare | null; eroareZ: string; eroareG: string; cere: boolean } | null = null;
fapte.zapadaPeTraseu = async () => {
  const r = mod === "ruta" ? D.variante[D.care]!.r : raport(vazut!.segment, setari.ritm), l = locuriVreme(r);
  const z: NonNullable<typeof Z> = { l, o: null, g: grosimePastrata(l), eroareZ: "", eroareG: "", cere: true };
  Z = z;
  ecranZapada();
  await Promise.all([
    iaZapada(masiveleZapezii(r.puncte)).then((x) => x.peTraseu(r.puncte, r.dist)).then((o) => { z.o = o; peDrumZ = { cheie: pentruZapada(r), o }; }, (e: unknown) => { z.eroareZ = motiv(e); }),
    z.g && Date.now() - z.g.luata < 3600000 ? null : iaGrosime(l).then((g) => { z.g = g; }, (e: unknown) => { z.eroareG = !navigator.onLine || e instanceof TypeError || (e as Error).name === "TimeoutError" ? "Nu ai semnal." : motiv(e); }),
  ]);
  z.cere = false;
  if (Z === z && peste?.pas === "zapada") ecranZapada();
};
function ecranZapada() {
  const { l, o, g, eroareZ, eroareG, cere } = Z!, bucata = (v: number, culoare: string, ce: string) => (v > 20 ? { v, culoare, ce } : null);
  const b = o ? [bucata(o.zapada, "#7abef0", "cu zăpadă"), bucata(o.fara, "#a8a48f", "fără zăpadă la vedere"), bucata(o.nestiut, "#d9d6cf", "nu se știe, nori")].filter((x) => x !== null) : [];
  const vechi = o?.zile.length ? varsta(o.zile[0]!) : 0;
  deschide({ pas: "zapada" }, `${cap("Zăpada pe traseu")}
    <h2>Văzută din satelit</h2>
    ${o ? `<p><b>${o.zile.length ? `Imagini din ${intreZile(o.zile)}` : "Nicio imagine senină în ultimele săptămâni"}</b>${vechi > VECHE ? ` Cea mai veche are ${vechi} zile, deci poate s-a schimbat.` : ""}</p>
      <div class="bara">${b.map((x) => `<i style="flex:${x.v};background:${x.culoare}"></i>`).join("")}</div><ul class="legenda" style="grid-template-columns:1fr">${b.map((x) => `<li><i style="background:${x.culoare}"></i>${x.ce}, ${km(x.v)}</li>`).join("")}</ul>
      ${o.zapada && !setari.zapada ? `<div class="rand"><button data-f="zapadaPeHarta">Arat-o pe hartă</button></div>` : ""}` : `<p>${cere ? "Caut în imagini…" : eroareZ}</p>`}
    <h2>Cât de groasă ar fi</h2>
    ${eroareG ? `<p>${eroareG}${g ? " Vezi estimarea luată mai devreme." : ""}</p>` : ""}
    ${g ? `<ul class="lista">${l.map((x, i) => `<li style="display:flex;justify-content:space-between;gap:12px;padding:12px 0"><span>${x.nume}, ${m(x.alt)}</span><b>${scrieGrosime(g.l[i] ?? null)}</b></li>`).join("")}</ul>
      <p>Estimare luată ${new Date(g.luata).toLocaleString("ro-RO", { weekday: "long", hour: "2-digit", minute: "2-digit" })}. Cele două cifre sunt cel mai mic și cel mai mare dintre trei modele meteo.</p>` : cere ? "<p>Iau estimarea…</p>" : ""}
    <ul class="grija"><li>E doar informativ și nu spune că traseul e sigur. Vântul adună zăpada în văi și sub creste, unde poate fi mult mai mare decât scrie aici.</li></ul>
    ${inRomania(l[0]!.lon, l[0]!.lat) ? `<div class="rand"><a class="buton" href="https://www.meteoromania.ro/Upload-Produse/nivologie/nivologie.pdf" target="_blank" rel="noopener">Riscul de avalanșă, la ANM</a></div>` : ""}
    <p class="nota">Satelitul trece la câteva zile, nu vede prin nori și nici sub copaci, deci în pădure poate fi zăpadă unde scrie „fără zăpadă la vedere”. Conține date Copernicus Sentinel modificate. Grosimea: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo.com</a>, CC BY 4.0, pe pătrate de câțiva kilometri; pentru ea trimitem doar coordonatele acestor ${l.length === 1 ? "loc" : "locuri"}, rotunjite la vreo 100 m.</p>`, true);
}
fapte.zapadaPeHarta = async () => { inchidePeste(); if (!setari.zapada) await fapte.zapada!("", jos); };
fapte.despreZapada = () => mesaj("Bleu e zăpada văzută din satelit în ultima zi senină din fiecare loc; mai șters, dacă imaginea are peste 10 zile. Hașurat: norii l-au acoperit mereu. Sub copaci nu se vede. E informativ, nu arată dacă un traseu e sigur.", 12000);

// ---------- ieșiri de grup ----------
/** Ieșirea deschisă: ce e ținut pe telefon și, pentru fiecare plan, traseul și raportul în ritmul omului. `vreme`: null = nu se știe încă. */
let G: { t: Tinuta; trasee: Traseu[]; r: Raport[]; care: number; vreme: (string[] | null)[]; stare: string } | null = null;
/** Ieșirea la rând, pentru ecranul de început. */
let laRand: Tinuta | null = null;
/** Planul pe care e grupul acum, cât navighezi într-o ieșire. */
let planGrup = 0;
async function cautaLaRand() { laRand = (await iesirile()).find((t) => !t.d.anulata && !t.expirata && t.eu.ce !== "nu" && Date.now() < t.d.start + 12 * 3600000 && t.d.start < Date.now() + 14 * ZI) ?? null; }
/** Timpul e socotit pentru mers pe jos: la alergare și la bicicletă ar minți. */
const cuTimp = (s: Sport) => s === "drumetie" || s === "schi";
const scurtPlan = (p: { lungime: number; urcare: number; minute: number }, s: Sport) => `${km(p.lungime)}, urcare ${m(p.urcare)}${cuTimp(s) ? `, ${durata(p.minute)}` : ""}`;
const necititeLa = (t: Tinuta) => { const n = necitite(chatul(t.id), t.eu.om); return n ? `. <b class="noi">${mesajeNoi(n)}</b>` : ""; };
const randIesire = (t: Tinuta) => `<li><button class="cu-mini" data-f="iesire" data-v="${t.id}"><span>${esc(t.d.nume)}<small>${candva(t.d.start)}${t.d.anulata ? ". Anulată" : t.expirata ? ". Linkul a expirat" : `. ${numarati(t.raspunsuri)}`}${necititeLa(t)}</small></span>${mini(mostre(puncteDin(t.d.planuri[t.d.ales]!), 30))}</button></li>`;
async function ecranIesiri() {
  const l = await iesirile();
  if (mod !== "iesiri" || peste) return;
  const noi = l.filter((t) => !eTrecuta(t.d)), vechi = l.filter((t) => eTrecuta(t.d)).reverse();
  foaie(`${cuCer("Ieșiri", `<div class="rand" style="margin-top:20px"><button class="alb cu-ic" data-f="iesireNoua">${ic("plus")}Fă o ieșire</button><button data-f="amLink">Am un link</button></div>`)}
    <div style="padding-top:24px">${noi.length ? `<ul class="lista">${noi.map(randIesire).join("")}</ul>` : `<p>Alegi traseul și rezervele, trimiți linkul, iar lumea răspunde. Toți au planurile pe telefon, și fără semnal.</p>`}</div>${vechi.length ? `<h2>Trecute</h2><ul class="lista">${vechi.map(randIesire).join("")}</ul>` : ""}`, true);
}
fapte.iesiri = async () => { mergi("iesiri"); await iesirileNoi(); };
/** Ce am strâns până acum, cu ultimele profile și vârfuri făcute. */
let strans: Iesit[] = [];
/** Profilul și vârfurile fiecărei ieșiri se fac o dată și rămân pe telefon, și după ce scoți ieșirea din listă. */
async function strange() {
  const [trasee, ale, a] = await Promise.all([lista(), iesirile(), amprente.lista()]), is = istoricul(), are = new Set(a.map((x) => x.id));
  const deFacut = [
    ...trasee.filter((t) => eTura(t) && !are.has(t.id)).map((t) => ({ id: t.id, p: t.segment.puncte })),
    ...is.filter((x) => x.stare === "fost" && !are.has(x.id)).flatMap((x) => { const d = ale.find((t) => t.id === x.id)?.d; return d ? [{ id: x.id, p: puncteDin(d.planuri[d.ales]!) }] : []; }),
  ];
  const raman = new Set([...trasee.map((t) => t.id), ...is.map((x) => x.id)]);
  if (deFacut.length || a.some((x) => !raman.has(x.id))) {
    const v = deFacut.length ? varfurileDin(await numeBrute()) : [], noi = deFacut.map((x) => amprenta(x.id, x.p, v));
    await amprente.schimba((l) => [...l.filter((x) => raman.has(x.id)), ...noi]);
  }
  strans = toateIesirile(is, trasee, await amprente.lista());
}
const atinse = (): Atins[] => strans.flatMap((x) => x.v.map(([nume, lon, lat, alt]) => ({ nume, lon, lat, alt, cand: x.start })));
const cateVarfuri = (l: readonly Varf[]) => new Set(l.map((v) => `${v.nume}|${v.lon}|${v.lat}`)).size;
async function ecranIstoric() {
  await strange();
  const aici = new Set((await iesirile()).map((t) => t.id));
  if (mod !== "istoric" || peste) return;
  // La început de an, până la prima ieșire, rămâne creasta anului trecut.
  const acest = new Date().getFullYear(), an = strans[0] ? Math.min(acest, new Date(strans[0].start).getFullYear()) : acest, l = strans.filter((x) => new Date(x.start).getFullYear() === an), L = 390, H = 110;
  const c = creasta(l, L, H), v = cateVarfuri(atinse()), luna = (t: number) => new Date(t).toLocaleDateString("ro-RO", { month: "short" }).replace(".", "");
  let ultima = -99, scrisa = "";
  const luni = c.mijloc.map(({ x, start }) => { const p = Math.min(94, Math.max(6, (x / L) * 100)), t = luna(start); if (p - ultima < 9 || t === scrisa) return ""; ultima = p; scrisa = t; return `<span style="left:${p.toFixed(1)}%">${t}</span>`; }).join("");
  const y = jos.scrollTop;
  foaie(`${cuCer(an === acest ? "Anul tău pe munte" : `${an} pe munte`, `${mare(Math.round(suma(l, (x) => x.urcare)).toLocaleString("ro-RO"), "m urcați")}<p>${l.length ? `${peScurt(l)} în ${an}` : "Aici îți crește creasta, ieșire cu ieșire."}</p>
      <div class="orizont" style="height:${H + 46}px"><svg viewBox="0 -14 ${L} ${H + 46}" preserveAspectRatio="none" role="img" aria-label="Ieșirile din ${an}, una după alta, ca o creastă"><path style="fill:var(--fond)" d="${c.d}L${L} ${H + 40}L0 ${H + 40}Z"/><path fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round" vector-effect="non-scaling-stroke" d="${c.d}"/></svg></div>`, { creasta: true })}
    <div class="creasta"><div class="luni" style="margin-top:-32px">${luni}</div></div>
    ${istoricHtml(strans, (id) => aici.has(id), an)}
    <h2>Colecția ta</h2><ul class="lista"><li><button class="cu-mini" data-f="varfuri">${ic("varf")}<span>Vârfurile tale<small>${v === 0 ? "Încă niciunul" : v === 1 ? "Un vârf" : `${v} vârfuri`}</small></span>${ic("dreapta")}</button></li></ul>
    ${contulHtml()}
    <h2>Aplicația</h2><ul class="lista"><li><button class="cu-mini" data-f="setari">${ic("reglaje")}<span>Setări<small>Alarmă, ecran stins, ritm de mers, aspect</small></span>${ic("dreapta")}</button></li></ul>`, true);
  jos.scrollTop = y;
}
fapte.varfuri = () => mergi("varfuri");
async function ecranVarfuri() {
  await strange();
  const toate = varfurileDin(await numeBrute()), ale = atinse();
  if (mod !== "varfuri" || peste) return;
  const g = colectia(ale, toate, masive().filter((x) => !x.tara)), n = g.reduce((s, x) => s + x.varfuri.length, 0), sus = g.flatMap((x) => x.varfuri).sort((a, b) => b.alt - a.alt)[0];
  foaie(`${cuCer("Vârfurile tale", `${mare(String(n), n === 1 ? "vârf" : "vârfuri")}<p>${sus ? `Cel mai sus: ${esc(sus.nume)}${sus.alt ? `, ${m(sus.alt)}` : ""}` : "Primul te așteaptă."}</p>`, { inapoi: "Tu" })}
    <div style="padding-top:8px">${g.map((x) => `<div class="cap"><h2>${esc(x.nume)}</h2><p style="margin:22px 0 0">${x.varfuri.length} din ${x.din}</p></div><ul class="lista varfuri">${x.varfuri.map((v) => `<li>${ic("varf")}<span>${esc(v.nume)}<small>${v.alt ? `${m(v.alt)}, ` : ""}${ziua(v.cand)}</small></span></li>`).join("")}</ul>`).join("")}
    ${n ? "" : `<p style="padding-top:20px">Un vârf intră aici când treci pe el într-o tură înregistrată și salvată sau într-o ieșire de grup la care ai fost.</p>`}
    <p class="nota">Se pun la cel mult 75 m de drumul tău. La ieșirile fără tură înregistrată mă iau după traseul din plan. Numele vin din OpenStreetMap, deocamdată doar din România.</p></div>`, true);
}
/** Întâi pe telefon, apoi, cu cont, la server. */
async function istoriculNou() { await noteazaIesirile(); await sincronizeazaIstoricul(RADACINA); }
fapte.istoric = async () => { mergi("istoric"); void intreabaIntrarea(RADACINA).then((nou) => (nou ? ecranIstoric() : undefined)); await istoriculNou().catch((e: unknown) => { if (contul() && !faraSemnal(e)) throw e; }); await ecranIstoric(); };
async function fost(id: string, da: boolean) {
  if (await iesirea(id)) { await amFost(id, da); await noteazaIesirile(); if (G?.t.id === id) G.t = (await iesirea(id))!; } else raspundeIstoricul(id, da);
  mesaj(da ? "Ți-am trecut-o în istoric." : "Am scos-o din istoric.");
  if (mod === "istoric") await ecranIstoric(); else if (mod === "iesire") refaIesirea(); else if (mod === "acasa") arata();
  void iesirileNoi().catch(() => {});
}
fapte.amFost = (v) => fost(v, true);
fapte.nuAmFost = (v) => fost(v, false);
// Doar din istoricul meu; ce știe organizatorul rămâne.
fapte.uitaIesirea = async (v, b) => { if (!sigur(b)) return; raspundeIstoricul(v, false); await ecranIstoric(); void sincronizeazaIstoricul(RADACINA).catch(() => {}); };
// În aplicație adresa se deschide în browserul telefonului, iar întoarcerea vine prin ttrharta://cont.
fapte.intraCuTtr = async () => { location.href = await adresaIntrarii(Capacitor.isNativePlatform() ? "app" : "web"); };
const cuSemnal = async (f: () => Promise<void>) => { try { await f(); } catch (e) { throw faraSemnal(e) ? new Error("Nu ajung la server. Încearcă din nou când ai semnal.") : e; } };
fapte.iesiDinCont = async () => { await cuSemnal(() => iesiDinCont(RADACINA)); await noteazaIesirile(); await ecranIstoric(); };
fapte.uitaContul = async (_, b) => { if (!sigur(b)) return; await cuSemnal(() => uitaContul(RADACINA)); mesaj("Am șters istoricul din cont."); await ecranIstoric(); };
async function intoarcereaDinTtr(b: { bilet: string; stare: string }) {
  try { await terminaIntrarea(RADACINA, b); } catch (e) { mesaj(faraSemnal(e) ? "Nu ajung la server. Apasă din nou „Intră cu TTR”." : motiv(e), 7000); return; }
  await istoriculNou().catch(() => {});
  mesaj(`Ești intrat ca ${contul()?.nume ?? ""}.`);
  // Cine e pe traseu rămâne pe traseu.
  if (!N && !(mod === "gata" && !confirmat)) { if (mod === "istoric") await ecranIstoric(); else mergi("istoric"); }
}
fapte.amLink = async () => {
  deschide({ pas: "link" }, `${cap("Am primit un link")}<p>Lipește linkul ieșirii, cum l-ai primit în mesaj.</p>
    <input id="link" type="text" autocomplete="off" placeholder="https://harta.ttr.quest/iesire.html#…" aria-label="Linkul ieșirii"><div class="rand"><button class="tare" data-f="deschideLink">Deschide</button></div>`);
};
fapte.deschideLink = () => primeste($<HTMLInputElement>("#link").value);
async function primeste(s: string) {
  const b = dinIntoarcere(s);
  if (b) { await intoarcereaDinTtr(b); return; }
  const l = dinLink(s);
  if (!l) { mesaj("Linkul nu e întreg. Copiază-l din nou, cu tot cu ce e după #."); return; }
  mesaj("Aduc ieșirea…", 25000);
  let id: string;
  try { id = await primesteIesirea(l); } catch (e) { mesaj(faraSemnal(e) ? "Nu ai semnal. Deschide linkul din nou când ai." : motiv(e), 7000); return; }
  await cautaLaRand();
  // Cine e pe traseu rămâne pe traseu; ieșirea e deja în listă.
  if (N || (mod === "gata" && !confirmat)) { mesaj("Ieșirea e pe telefon, în Ieșiri."); return; }
  await deschideIesirea(id); mesaj("Planurile sunt pe telefon.");
}
const faraSemnal = (e: unknown) => !navigator.onLine || e instanceof TypeError || (e as Error).name === "TimeoutError";

fapte.iesire = (id) => deschideIesirea(id);
async function deschideIesirea(id: string) {
  const t = await iesirea(id);
  if (!t) return;
  const g = await cuTrasee(t); G = g; g.care = t.d.ales;
  mergi("iesire");
  void vremeaPlanurilor(g).catch(() => {});
  await improspateazaIesirea();
}
async function cuTrasee(t: Tinuta): Promise<NonNullable<typeof G>> {
  const trasee = await Promise.all(t.d.planuri.map(async (p, i): Promise<Traseu> => ({ ...(await facTraseu(p.nume || `Planul ${LITERE[i]}`, "grup", puncteDin(p))), id: `${DIN_IESIRE}${i}` })));
  return { t, trasee, r: trasee.map((x) => raport(x.segment, setari.ritm)), care: 0, vreme: t.d.planuri.map(() => null), stare: "" };
}
/** Trimite și ia schimbările ieșirii deschise. Ce are omul scris în câmpul cu numele rămâne. */
async function improspateazaIesirea() {
  const id = G!.t.id;
  let stare = "", veche: Tinuta | null = null;
  try { veche = await tine(id); } catch (e) { stare = faraSemnal(e) ? "Fără semnal: vezi ce era pe telefon. Ce ai schimbat pleacă singur când revine." : motiv(e); }
  const t = await iesirea(id);
  await cautaLaRand();
  void istoriculNou().catch(() => {});
  if (!t || G?.t.id !== id) return;
  if (t.nr !== G.t.nr) { const care = t.d.ales === G.t.d.ales ? Math.min(G.care, t.d.planuri.length - 1) : t.d.ales, g = await cuTrasee(t); if (G?.t.id !== id) return; G = { ...g, care }; void vremeaPlanurilor(G).catch(() => {}); }
  G.t = t; G.stare = stare;
  if (!stare) void iaChatul(t).then(refaRandChat).catch(() => {});
  if (veche) mesaj(schimbarea(veche.d, t.d), 9000);
  refaIesirea();
}
function refaIesirea() {
  if (mod !== "iesire" || peste) return;
  const nume = document.querySelector<HTMLInputElement>("#numeEu"), scrie = nume && document.activeElement === nume, v = nume?.value, y = jos.scrollTop;
  arata(); jos.scrollTop = y;
  const nou = document.querySelector<HTMLInputElement>("#numeEu");
  if (nou && v !== undefined) { nou.value = v; if (scrie) nou.focus(); }
}
/** Schimbările de la organizatori. Se uită la pornire, când revine semnalul și din când în când. */
async function iesirileNoi() {
  const l = await tineToate();
  await chaturiNoi();
  await cautaLaRand();
  await istoriculNou().catch(() => {});
  for (const { veche, noua } of l) mesaj(schimbarea(veche.d, noua.d), 12000);
  const eu = N?.t?.iesire && (await iesirea(N.t.iesire));
  if (eu && eu.d.ales !== planGrup) { planGrup = eu.d.ales; if (mod === "nav" && !peste && !atins) nav(); }
  if (mod === "iesiri") { if (!peste) await ecranIesiri(); } else if (mod === "istoric") { if (!jos.querySelector("[data-sigur]")) await ecranIstoric(); } else if (mod === "acasa" && !peste) arata();
  else if (mod === "iesire" && G) { const t = await iesirea(G.t.id); if (t && t.nr === G.t.nr) { G.t = t; refaIesirea(); } else if (t) await improspateazaIesirea(); }
}
/** Ce spune prognoza despre fiecare plan, la ora ieșirii. */
async function vremeaPlanurilor(g: NonNullable<typeof G>) {
  const { start } = g.t.d;
  if (start < Date.now() - 6 * 3600000 || start > Date.now() + 7 * ZI) return;
  for (const [i, r] of g.r.entries()) {
    const l = locuriVreme(r);
    let p = pastrata(l);
    if (!p || Date.now() - p.luata > 3600000) p = await iaVremea(l).catch(() => p);
    if (p && laOra(p.ore[0]!, start)) g.vreme[i] = avertizari(l, p, start);
  }
  if (G === g) refaIesirea();
}
const inchisAtunci = (r: Raport, t: number) => greu.peTraseu(r.puncte, r.dist).inchise.some((x) => inchisAcum(x.ce, new Date(t)));

function ecranIesire() {
  const { t, trasee, r, care, vreme, stare } = G!, { d, eu } = t, al = !!t.scriere, p = d.planuri[care]!, rv = r[care]!, trecut = eTrecuta(d), v = vreme[care], intreb = intrarea(t.id), aFost = (da: boolean) => t.raspunsuri.filter((x) => x.fost === da).map((x) => esc(x.nume)).join(", ");
  deseneaza(h, "traseu", [...trasee.filter((_, i) => i !== care).map((x) => linie(x.segment.puncte, "#8a8f96")), linie(trasee[care]!.segment.puncte)]);
  const e = document.createElement("div");
  e.className = "reper capat"; e.innerHTML = `<span class="adunare"><svg viewBox="0 0 24 24"><path d="M6 21V4M6 4h11l-3 4 3 4H6"/></svg></span>`;
  semne.push(new Marker({ element: e }).setLngLat([d.loc.lon, d.loc.lat]).addTo(h));
  const buton = (f: string, text: string, clasa = "") => `<button class="${clasa}" data-f="${f}">${text}</button>`;
  const lista = (["vin", "poate", "nu"] as const).map((c) => [c, t.raspunsuri.filter((x) => x.ce === c)] as const).filter(([, l]) => l.length);
  const lipsa = !d.anulata && trasee.some((x) => x.segment.puncte.some((q) => !areHarta(q.lon, q.lat)));
  // Toate planurile la aceeași scară, ca să se vadă care e mai blând.
  const scara: Scara = { minim: Math.min(...r.map((x) => x.minim)), maxim: Math.max(...r.map((x) => x.maxim)) }, raspund = !d.anulata && !trecut && !t.expirata;
  foaie(`${cuCer(esc(d.nume), `<p>${candva(d.start)}<br>${d.unde ? esc(d.unde) : SPORTURI[d.sport]}${d.om ? `, cu ${esc(d.om)}` : ""}</p>
      ${raspund ? `<div class="rand" role="group" aria-label="Vii?" style="gap:8px;margin-top:18px">${Object.entries(RASPUNSURI).map(([k, x]) => `<button data-f="raspund" data-v="${k}" aria-pressed="${k === eu.ce}">${x}</button>`).join("")}</div>` : ""}${orizont(rv, [], scara)}`, { inapoi: dinIesiri === "acasa" ? "Harta" : dinIesiri === "istoric" ? "Tu" : "Ieșiri", creasta: true })}
    ${d.anulata ? `<ul class="grija"><li>Ieșirea s-a anulat.</li></ul>` : ""}${stare ? `<p role="status">${esc(stare)}</p>` : t.expirata ? `<p>Linkul a expirat. Planurile rămân aici până le scoți.</p>` : ""}
    ${randChat(chatul(t.id), eu.om)}
    ${intreb?.stare === "vin" && sAIncheiat(intreb) && !d.anulata ? intrebarea(intreb) : eu.fost === false ? `<p>Ai spus că nu ai fost. <button class="leg" data-f="amFost" data-v="${t.id}">Am fost totuși</button></p>` : ""}
    ${al && aFost(true) ? `<p><b>Au fost:</b> ${aFost(true)}</p>` : ""}${al && aFost(false) ? `<p><b>Nu au ajuns:</b> ${aFost(false)}</p>` : ""}
    ${d.planuri.length > 1 ? `<div class="alege variante" style="margin-top:4px">${d.planuri.map((x, i) => `<button data-f="planul" data-v="${i}" aria-pressed="${i === care}">Planul ${LITERE[i]}${i === d.ales ? " ✓" : ""}${inchisAtunci(r[i]!, d.start) ? " <em>închis</em>" : vreme[i]?.length ? " <em>vreme</em>" : ""}<small>${km(x.lungime)}${cuTimp(d.sport) ? `, ${durata(r[i]!.minute)}` : ""}</small></button>`).join("")}</div>
      <p>${care === d.ales ? `Mergem pe planul ${LITERE[care]}.` : `Rezervă${p.cand ? `: ${esc(p.cand)}` : ""}.`}</p>` : ""}
    <h2>${esc(p.nume)}</h2>${cuTimp(d.sport) ? cifreTraseu(rv) : cifre([[km(rv.lungime), "lungime"], [m(rv.urcare), "urcare"], [m(rv.coborare), "coborâre"], [m(rv.maxim), "cel mai sus"]])}
    ${cuTimp(d.sport) && !trecut && !d.anulata ? lumina(fataDeApus(d.start + rv.minute * 60000, d.start, capatul(rv))) : ""}
    ${v?.length ? `<ul class="grija">${v.map((x) => `<li>${x}</li>`).join("")}</ul>` : v ? `<p>Vremea: nimic de semnalat la ora ieșirii.</p>` : d.start > Date.now() + 7 * ZI ? `<p>Prognoza apare cu cel mult 7 zile înainte.</p>` : ""}
    <div class="rand">${buton("pornestePlanul", "Pornește", "tare")}${buton("vedePlanul", "Vezi traseul")}<button class="icoana" data-f="vremea" aria-label="Vremea pe traseu">${ic("vreme")}</button></div>
    ${eu.fost ? `<div class="rand"><button class="cu-ic" data-f="afisulTurei">${ic("poza")}Afișul ieșirii</button></div>` : ""}
    ${al && care !== d.ales && !d.anulata && !trecut ? `<div class="rand"><button data-f="treciPe" data-v="${care}">Trecem toți pe planul ${LITERE[care]}</button></div>` : ""}
    ${lipsa ? `<ul class="pericole" style="margin-top:12px"><li><b>Îți lipsește harta</b> Ia-o de acasă, pe Wi-Fi: planurile merg și fără ea, dar vezi doar linia lor.<div class="rand">${buton("hartaIesirii", "Vezi ce hartă lipsește")}</div></li></ul>` : ""}
    ${pericole(rv, new Date(d.start))}
    ${d.aduci ? `<h2>Ce luați</h2><p class="randuri">${esc(d.aduci)}</p>` : ""}${d.conduce || d.inchide ? `<p>${d.conduce ? `Conduce: <b>${esc(d.conduce)}</b>. ` : ""}${d.inchide ? `Încheie grupul: <b>${esc(d.inchide)}</b>.` : ""}</p>` : ""}
    <h2>Cine vine${d.locuri ? `, din ${d.locuri} locuri` : ""}</h2>
    ${!raspund ? "" : `<input id="numeEu" type="text" maxlength="40" placeholder="Cum te cheamă?" aria-label="Cum te cheamă" value="${esc(eu.nume || setari.om || contul()?.nume || "")}">
      ${eu.netrimis ? `<p>Răspunsul tău așteaptă semnal.</p>` : plina(d, t.raspunsuri, eu.om) && eu.ce !== "vin" ? `<p>S-au ocupat locurile. Poți răspunde „Poate”, în caz că se eliberează unul.</p>` : ""}`}
    ${lista.length ? lista.map(([c, l]) => `<p><b>${RASPUNSURI[c]}${l.length > 1 ? `, ${l.length}` : ""}:</b> ${l.map((x) => (al && x.om !== eu.om ? `<button class="leg" data-f="scoateOm" data-v="${x.om}" aria-label="Scoate-l pe ${esc(x.nume)} din listă">${esc(x.nume)}</button>` : esc(x.nume))).join(", ")}</p>`).join("") : "<p>Încă nu a răspuns nimeni.</p>"}
    ${t.expirata ? "" : `<div class="rand">${d.anulata ? "" : buton("codQr", "Cod QR") + buton("trimiteIesirea", "Trimite linkul", "tare")}</div>`}
    <div class="rand">${al && !d.anulata && !trecut ? `${buton("modificaIesirea", "Modifică")}${buton("anuleazaIesirea", "Anulează ieșirea", "rau")}` : buton("scoateIesirea", "Scoate de pe telefon", "rau")}</div>
    <p class="nota">Ieșirea e sigilată: serverul nu știe pe unde mergeți și cine vine. Oricine are linkul o vede, cu tot cu numele din listă și chatul. Se șterge de pe server la 30 de zile după ea.${contul() ? " În istoricul tău de pe server rămân numele ieșirii, ziua, sportul, kilometrii, urcarea și dacă ai fost." : ""}</p>`, true);
  atingeOrizontul(jos, rv, scara);
}
/** Doar rândul chatului: redesenată toată, pagina ar putea lua un buton de sub deget. */
function refaRandChat() {
  const e = mod === "iesire" && !peste && G ? jos.querySelector<HTMLElement>(".rand-chat") : null;
  if (e) e.outerHTML = randChat(chatul(G!.t.id), G!.t.eu.om);
}
fapte.chat = () => {
  const { t } = G!;
  inchideChatul?.();
  if (!history.state) history.pushState(1, "");
  inchideChatul = deschideChatul({ radacina: RADACINA, id: t.id, secret: t.secret, titlu: t.d.nume, eu: { om: t.eu.om, scriere: t.eu.scriere, sef: t.scriere }, nume: t.eu.nume, propus: setari.om || contul()?.nume || "", pana: pana(t.d), inapoi, spune: mesaj });
};
fapte.planul = (v) => { G!.care = Number(v); const y = jos.scrollTop; refaIesirea(); jos.scrollTop = y; };
fapte.vedePlanul = () => { vazut = G!.trasee[G!.care]!; mergi("vezi"); };
fapte.pornestePlanul = () => { const g = G!; planGrup = g.t.d.ales; alegePornirea(demersul(g, g.care)); };
const demersul = (g: NonNullable<typeof G>, i: number): DeMers => ({ nume: `${g.t.d.nume}, planul ${LITERE[i]}`, segment: g.trasee[i]!.segment, iesire: g.t.id, plan: i });
fapte.raspund = async (v) => {
  const { t } = G!, nume = $<HTMLInputElement>("#numeEu").value.trim();
  if (!nume) { $("#numeEu").focus(); mesaj("Scrie întâi cum te cheamă, ca să știe organizatorul."); return; }
  if (v === "vin" && t.eu.ce !== "vin" && plina(t.d, t.raspunsuri, t.eu.om)) { mesaj("S-au ocupat locurile."); return; }
  if (!setari.om) { setari.om = nume; tineMinte(); }
  await raspunde(t.id, nume, v as Ce); G!.t = (await iesirea(t.id))!; refaIesirea();
  await improspateazaIesirea();
  if (!G?.t.eu.netrimis) mesaj("Am trimis răspunsul.");
};
fapte.treciPe = async (v, b) => {
  if (!b.dataset.sigur) { b.dataset.sigur = "1"; b.textContent = `Sigur trecem pe ${LITERE[Number(v)]}? Îi anunț pe toți`; return; }
  await schimbaIesirea(G!.t.id, (d) => ({ ...d, ales: Number(v) }));
  await improspateazaIesirea(); anunta("plan");
};
/** Aplicația celorlalți află singură, dar abia când o deschid. Un mesaj ajunge mai sigur. */
function anunta(fel: "plan" | "anulata") {
  deschide({ pas: "anunt" }, `<h1>${fel === "plan" ? `Trecem pe planul ${LITERE[G!.t.d.ales]}` : "Ieșirea e anulată"}</h1><p>${G!.t.netrimis ? "Nu ai semnal: schimbarea pleacă singură când revine." : "Schimbarea se vede deja în link."} Aplicația îi anunță doar când o deschid, deci scrie-le și pe grup.</p>
    <div class="rand"><button data-f="inchidePeste">Mai târziu</button><button class="tare" data-f="trimiteIesirea" data-v="${fel}">Scrie-le pe grup</button></div>`);
}
fapte.trimiteIesirea = async (v) => { if (await trimiteMesaj(G!.t, (v || "invita") as "invita" | "plan" | "anulata") === "copiat") mesaj("Am copiat mesajul cu linkul. Lipește-l pe grup."); if (peste?.pas === "anunt") inchidePeste(); };
fapte.codQr = async () => {
  const { generate } = await import("lean-qr"), c = generate(adresaIesirii(G!.t));
  let cale = "";
  for (let y = 0; y < c.size; y++) for (let x = 0; x < c.size; x++) if (c.get(x, y)) cale += `M${x + 4} ${y + 4}h1v1h-1z`;
  deschide({ pas: "qr" }, `${cap(esc(G!.t.d.nume))}<p>Cine scanează codul vede ieșirea și poate răspunde.</p>
    <svg class="qr" viewBox="0 0 ${c.size + 8} ${c.size + 8}" role="img" aria-label="Codul QR al ieșirii" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${c.size + 8}v${c.size + 8}H0z"/><path d="${cale}"/></svg>`, true);
};
fapte.anuleazaIesirea = async (_, b) => {
  if (!b.dataset.sigur) { b.dataset.sigur = "1"; b.textContent = "Sigur o anulezi?"; return; }
  await schimbaIesirea(G!.t.id, (d) => ({ ...d, anulata: true })); await improspateazaIesirea(); anunta("anulata");
};
fapte.scoateIesirea = async (_, b) => { if (b.dataset.sigur) { await scoateIesirea(G!.t.id); G = null; await cautaLaRand(); mergi("iesiri"); } else { b.dataset.sigur = "1"; b.textContent = "Sigur o scoți?"; } };
fapte.scoateOm = async (v, b) => { if (b.dataset.sigur) { await scoateOmul(G!.t, v); G!.t = (await iesirea(G!.t.id))!; refaIesirea(); } else { b.dataset.sigur = "1"; b.textContent = `Îl scot pe ${b.textContent}?`; } };
fapte.hartaIesirii = async () => {
  const id = new Set<string>();
  // Un punct din douăzeci ajunge: o hartă are câțiva kilometri.
  for (const x of G!.trasee) for (const [i, q] of x.segment.puncte.entries()) if ((i % 20 === 0 || i === x.segment.puncte.length - 1) && !areHarta(q.lon, q.lat)) for (const y of await hartiLa(q.lon, q.lat)) id.add(y.id);
  if (!id.size) { mesaj("Nu am hartă pentru locul acesta."); return; }
  cautHarti.aici = [...id]; mergi("harti");
};

/** Ieșirea care se scrie acum. Textele stau aici, nu în pagină: ecranul se închide cât alegi pe hartă. */
interface Schita { id: string | null; nume: string; sport: Sport; zi: string; ora: string; loc: { lon: number; lat: number } | null; unde: string; aduci: string; conduce: string; inchide: string; locuri: string; om: string; planuri: Plan[]; ales: number; din: Mod }
let F: Schita | null = null;
const ziuaLui = (t: number) => { const d = new Date(t), z = (n: number) => String(n).padStart(2, "0"); return { zi: `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`, ora: `${z(d.getHours())}:${z(d.getMinutes())}` }; };
/** Sâmbăta care vine, la 8. */
const sambata = () => { const d = new Date(); d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7)); return ziuaLui(d.setHours(8, 0, 0, 0)); };
const planDin = (nume: string, s: Segment, cand = "") => facePlan(nume, raport(s, setari.ritm), [], cand);
fapte.iesireNoua = (v) => {
  const a = v === "vazut" ? vazut! : null;
  F = { id: null, nume: a?.nume.slice(0, 80) ?? "", sport: "drumetie", ...sambata(), loc: null, unde: "", aduci: "", conduce: setari.om, inchide: "", locuri: "", om: setari.om, planuri: a ? [planDin(a.nume, a.segment)] : [], ales: 0, din: a ? "vezi" : "iesiri" };
  mergi("iesireNoua");
};
fapte.modificaIesirea = () => { const { t } = G!, { d } = t; F = { ...d, ...ziuaLui(d.start), id: t.id, locuri: d.locuri ? String(d.locuri) : "", planuri: d.planuri.map((p) => ({ ...p })), din: "iesire" }; mergi("iesireNoua"); };
function ecranSchita() {
  const f = F!, camp = (k: keyof Schita, eticheta: string, max: number, loc = "", tip = "text") => `<label class="camp">${eticheta}<input data-g="${k}" type="${tip}" ${tip === "text" ? `maxlength="${max}"` : ""} ${tip === "number" ? `inputmode="numeric" min="1" max="60"` : ""} placeholder="${loc}" value="${esc(String(f[k] ?? ""))}"></label>`;
  foaie(`${cap(f.id ? "Modifică ieșirea" : "Ieșire nouă", "inapoi")}
    <h2>Planurile</h2>${f.planuri.map((p, i) => `<div class="plan"><div class="cap"><div><b>${LITERE[i]}. ${esc(p.nume)}</b><small>${scurtPlan(p, f.sport)}</small></div><button class="mic rau" data-f="scoatePlan" data-v="${i}">Scoate</button></div>${i ? `<input type="text" data-cand="${i}" maxlength="200" placeholder="Când trecem pe el? De pildă: dacă bate vântul pe creastă" aria-label="Când trecem pe planul ${LITERE[i]}" value="${esc(p.cand)}">` : ""}</div>`).join("")}
    ${f.planuri.length < 3 ? `<div class="rand"><button class="${f.planuri.length ? "" : "tare"}" data-f="adaugaPlan">${f.planuri.length ? `Adaugă planul ${LITERE[f.planuri.length]}, de rezervă` : "Alege traseul"}</button></div>` : ""}
    <h2>Ieșirea</h2>${camp("nume", "Cum se numește", 80, "Tura de sâmbătă")}
    <label class="camp">Sportul<select data-g="sport">${Object.entries(SPORTURI).map(([k, v]) => `<option value="${k}" ${k === f.sport ? "selected" : ""}>${v}</option>`).join("")}</select></label>
    <div class="rand" style="margin:0">${camp("zi", "Ziua", 0, "", "date")}${camp("ora", "Ora întâlnirii", 0, "", "time")}</div>
    ${camp("unde", "Unde vă întâlniți", 200, "Parcarea de la telecabină")}
    <div class="rand"><p style="flex:2;margin:0;align-self:center">${f.loc ? "Locul e pus pe hartă." : "Pe hartă: la pornirea din planul A."}</p><button data-f="adunare">Alt loc</button></div>
    <h2>Dacă vrei</h2><label class="camp">Ce să ia fiecare<textarea data-g="aduci" rows="3" maxlength="500" placeholder="Bocanci, 2 l de apă, frontală, colțari">${esc(f.aduci)}</textarea></label>
    ${camp("om", "Cine organizează", 40, "Numele tău")}<div class="rand" style="margin:0">${camp("conduce", "Cine conduce", 40)}${camp("inchide", "Cine merge ultimul", 40)}</div>${camp("locuri", "Câte locuri sunt", 0, "Fără limită", "number")}
    <p class="nota">Numele și planurile le vede oricine are linkul. Serverul nu le poate citi.</p>
    <div class="rand"><button class="tare" data-f="gataIesirea">${f.id ? "Salvează" : "Fă ieșirea"}</button></div>`, true);
}
jos.addEventListener("input", (e) => {
  const i = e.target as HTMLInputElement;
  if (!F || mod !== "iesireNoua") return;
  if (i.dataset.g) (F as unknown as Record<string, string>)[i.dataset.g] = i.value;
  if (i.dataset.cand) F.planuri[Number(i.dataset.cand)]!.cand = i.value;
});
const pastreazaSchita = () => { const y = jos.scrollTop; ecranSchita(); jos.scrollTop = y; };
fapte.scoatePlan = (v) => { const i = Number(v), f = F!; f.planuri.splice(i, 1); f.ales = f.ales === i ? 0 : f.ales > i ? f.ales - 1 : f.ales; pastreazaSchita(); };
fapte.adunare = () => {
  const p = F!.planuri[0];
  deschide({ pas: "adunare" }, `${cap("Unde vă întâlniți?")}<p>Apasă locul pe hartă.</p>`);
  if (p) { const l = puncteDin(p); deseneaza(h, "traseu", [linie(l)]); incadreaza(l); }
};
let propuse: { nume: string; cand: string; ia: () => Segment }[] = [];
fapte.adaugaPlan = async () => {
  const f = F!, cuTitlu = (x: string) => `${cap(f.planuri.length ? `Planul ${LITERE[f.planuri.length]}` : "Alege traseul")}${x}`;
  propuse = [];
  deschide({ pas: "plan" }, cuTitlu("<p>Caut trasee potrivite…</p>"), true);
  await new Promise((ok) => setTimeout(ok, 30));
  const rand = (nume: string, detalii: string, ia: () => Segment, cand = "") => `<li><button data-f="iaPlan" data-v="${propuse.push({ nume, cand, ia }) - 1}">${esc(nume)}<small>${detalii}</small></button></li>`;
  const spus = (s: Segment) => { const r = raport(s, setari.ritm); return scurtPlan(r, f.sport); };
  const a = f.planuri[0] && puncteDin(f.planuri[0]), rez = a ? await rezerve(f.planuri[0]!, a) : [], ale = await lista(), langa = a?.[0] ?? { lon: h.getCenter().lng, lat: h.getCenter().lat };
  const marcat = laIndemana().length ? cauta(await toateMarcate(), "", "", "aproape", langa).slice(0, 8) : [];
  if (F !== f || peste?.pas !== "plan") return;
  const bloc = (t: string, l: string[]) => (l.length ? `<h2>${t}</h2><ul class="lista">${l.join("")}</ul>` : "");
  deschide({ pas: "plan" }, cuTitlu(`${bloc("Rezerve pentru planul A", rez.map((x) => rand(x.nume, spus(x.segment), () => x.segment, x.cand)))}
    ${bloc("Traseele mele", ale.map((t) => rand(t.nume, scurtPlan(t, f.sport), () => t.segment)))}
    ${bloc("Trasee marcate din apropiere", marcat.map((t) => rand(t.nume, scurtPlan(t, f.sport), () => ({ puncte: t.puncte, fel: t.puncte.slice(1).map(() => LIBER) }))))}
    <p>Alt traseu? Creează-l pe hartă sau încarcă un GPX în Traseele mele, apoi întoarce-te aici.</p>`), true);
};
/** Rezerve făcute pe loc: alte drumuri între aceleași capete și întoarcerea din drum. */
async function rezerve(p: Plan, a: Punct[]): Promise<{ nume: string; cand: string; segment: Segment }[]> {
  const o: { nume: string; cand: string; segment: Segment }[] = [], x = a[0]!, y = a[a.length - 1]!, s: Segment = { puncte: a, fel: a.slice(1).map(() => LIBER) }, r = raport(s, setari.ritm), inel = metri(x.lon, x.lat, y.lon, y.lat) < 300;
  if (!inel && areHarta(x.lon, x.lat) && areHarta(y.lon, y.lat)) {
    const v = await gaseste(await graf.pentru([x, y], true), { nume: "", ...x }, { nume: "", ...y }, { ...setari.pref, mod: "usor" }, setari.ritm, (q, z) => dreapta({ ...q, liber: true }, { ...z, liber: true })).catch(() => "rupt" as const);
    if (typeof v !== "string") for (const w of v) if (w.r.lungime < r.lungime * 1.6 && [a, ...o.map((z) => z.segment.puncte)].every((z) => suprapus(w.segment.puncte, z) < 0.7)) o.push({ nume: `${p.nume}, ${w.mod === "usor" ? "mai ușor" : w.mod === "scurt" ? "pe scurt" : "pe altă potecă"}`, cand: w.mod === "usor" ? "dacă e prea greu planul A" : "dacă nu se poate pe planul A", segment: w.segment });
  }
  const jum = Math.floor(a.length / 2), dusIntors = inel && suprapus(a.slice(jum), a.slice(0, jum + 1)) > 0.8;
  o.push({ nume: `${p.nume}, întoarcere din drum`, cand: "dacă se strică vremea", segment: intoarcere(s, r.dist, dusIntors ? 0.25 : inel ? 1 / 3 : 0.5) });
  // Ce e deja în listă nu se mai propune.
  return o.filter((z) => F!.planuri.every((q) => q.nume !== z.nume));
}
fapte.iaPlan = (v) => { const x = propuse[Number(v)]!, f = F!; f.planuri.push(planDin(x.nume, x.ia(), x.cand)); f.nume ||= x.nume.slice(0, 80); inchidePeste(); };
/** Pe scurt, pentru cine deschide linkul fără aplicație. */
function atentiiScurte(p: Plan, zi: Date): string[] {
  const l = puncteDin(p), g = greu.peTraseu(l, cumulat(l));
  return [...g.inchise.filter((x) => inchisAcum(x.ce, zi)).map((x) => `Închis: ${x.ce.nume}`), ...(g.ferate.length ? ["Via ferrata"] : []), ...(g.lanturi.length ? ["Lanțuri sau cabluri"] : []), ...(g.celMaiGreu && g.celMaiGreu.grad >= GREU ? [`Potecă ${GRADE[g.celMaiGreu.grad]}`] : [])].slice(0, 4).map((x) => x.slice(0, 120));
}
fapte.gataIesirea = async (_, b) => {
  const f = F!, start = new Date(`${f.zi}T${f.ora}`).getTime(), nume = f.nume.trim(), locuri = Math.min(60, Math.max(0, Math.round(Number(f.locuri) || 0)));
  if (!f.planuri.length) throw new Error("Alege întâi traseul.");
  if (!nume) throw new Error("Dă-i un nume ieșirii.");
  if (!Number.isFinite(start)) throw new Error("Alege ziua și ora.");
  if (start < Date.now() && !f.id) throw new Error("Ziua și ora au trecut deja.");
  if (start > Date.now() + 140 * ZI) throw new Error("Cel mult cu 140 de zile înainte.");
  (b as HTMLButtonElement).disabled = true;
  const q = puncteDin(f.planuri[0]!)[0]!, t = (x: string) => x.trim();
  const d: Iesire = { v: 1, nume, sport: f.sport, om: t(f.om), start, loc: f.loc ?? { lon: q.lon, lat: q.lat }, unde: t(f.unde), aduci: t(f.aduci), conduce: t(f.conduce), inchide: t(f.inchide), locuri, planuri: f.planuri.map((p) => ({ ...p, cand: t(p.cand), atentii: atentiiScurte(p, new Date(start)) })), ales: f.ales, anulata: false };
  if (d.om && !setari.om) { setari.om = d.om; tineMinte(); }
  let id = f.id;
  if (id) await schimbaIesirea(id, () => d); else id = (await iesireNoua(d)).id;
  const noua = !f.id; F = null;
  await deschideIesirea(id);
  mesaj(G?.t.netrimis ? "Salvat pe telefon. Linkul merge după ce ai semnal." : noua ? "Ieșirea e gata. Trimite linkul pe grup." : "Salvat. Schimbările se văd deja în link.", 8000);
};

/** În timpul turei: alt plan, fără să se rupă tura. Merge și fără semnal, planurile fiind pe telefon. */
fapte.altPlan = async () => {
  const id = N?.t?.iesire, t = id ? await iesirea(id) : null;
  if (!t || !N?.t) { mesaj("Ieșirea nu mai e pe telefon."); return; }
  const acum = N.t.plan, al = !!t.scriere;
  deschide({ pas: "altPlan" }, `${cap("Schimbă planul")}
    <ul class="lista">${t.d.planuri.map((p, i) => `<li><button data-f="iaAltPlan" data-v="${i}" ${i === acum ? "disabled" : ""}>${LITERE[i]}. ${esc(p.nume)}${i === t.d.ales ? " (grupul)" : ""}<small>${scurtPlan(p, t.d.sport)}${i === acum ? ". Pe el ești acum" : p.cand ? `<br>${esc(p.cand)}` : ""}</small></button></li>`).join("")}</ul>
    <p>${al ? "Îl schimbi pentru tot grupul. Cei fără semnal nu află singuri: spune-le." : "Îl schimbi doar pentru tine. Spune-i celui care conduce."}</p>`);
};
fapte.iaAltPlan = async (v) => {
  const n = N!, i = Number(v), t = await iesirea(n.t!.iesire!);
  if (!t) return;
  const g = await cuTrasee(t);
  if (n !== N) return;
  if (t.scriere && i !== t.d.ales) { await schimbaIesirea(t.id, (d) => ({ ...d, ales: i })); planGrup = i; void tineToate(); }
  inchidePeste();
  await schimbaDrumul(demersul(g, i));
  mesaj(`Mergi pe planul ${LITERE[i]}: ${km(g.r[i]!.lungime)}.${t.scriere ? " Grupul îl vede în link când ai semnal." : ""}`, 8000);
};

// ---------- hărți ----------
const mb = (o: number) => `${(o / 1e6).toFixed(1).replace(".", ",")} MB`;
let descarc = false;
/** `aici`: doar masivele de sub deget, când ai apăsat pe hartă unde nu ai încă una. `tara`: bucățile unei țări, în locul listei României. */
const cautHarti = { text: "", aici: null as string[] | null, tara: "" };
/** Peste atât, „Ia tot” ar umple telefonul. */
const PREA_MULT = 1.5e9, PE_ECRAN = 60;
const marime = (o: number) => (o < 1e9 ? mb(o) : `${(o / 1e9).toFixed(1).replace(".", ",")} GB`);
/** `stare`: ce se știe despre serverul de hărți. Lista se vede și fără el, din catalogul aplicației. */
function randHarti(stare: string) {
  const ale = instalate(), toate = masive(), noi = toate.filter(areVersiuneNoua), y = jos.scrollTop, { aici } = cautHarti, tara = tari().find((t) => t.id === cautHarti.tara);
  const ia = (l: readonly Masiv[], t: string) => `<button class="mic tare" data-f="descarca" data-v="${esc(l.map((m) => m.id).join())}">${t}</button>`;
  const iaTot = (e: readonly Masiv[]) => { const o = e.reduce((s, m) => s + octeti(m), 0); return e.length > 1 && o < PREA_MULT ? `<button class="mic" data-f="descarca" data-v="${esc(e.map((m) => m.id).join())}">Ia tot, ${mb(o)}</button>` : ""; };
  const rand = (m: Masiv) => {
    const v = `data-v="${esc(m.id)}"`, scoate = `<button class="mic rau" data-f="scoateMasiv" ${v}>Șterge</button>`;
    return `<li><div><b>${esc(m.nume)}</b><small>${mb(octeti(m))}${peTelefon(m.id) ? `, ${peEl()}` : ""}</small></div>${!peTelefon(m.id) ? `<button class="icoana" data-f="descarca" ${v} aria-label="Descarcă ${esc(m.nume)}">${ic("jos")}</button>` : areVersiuneNoua(m) ? ia([m], "Actualizează") + scoate : `<button class="mic" data-f="arataMasiv" ${v}>Arată</button>${scoate}`}</li>`;
  };
  const rand3 = (p: Plimbare) => {
    const v = `data-v="${p.id}"`, scoate = `<button class="mic rau" data-f="scoate3d" ${v}>Șterge</button>`;
    return `<li><div><b>${esc(p.nume)}</b><small>${mb(p.fisier.octeti)}${peTelefon3d(p.id) ? `, ${peEl()}` : ""}</small></div>${!peTelefon3d(p.id) ? `<button class="icoana" data-f="descarca3d" ${v} aria-label="Descarcă ${esc(p.nume)} în 3D">${ic("jos")}</button>` : areVersiuneNoua3d(p) ? `<button class="mic tare" data-f="descarca3d" ${v}>Actualizează</button>${scoate}` : `<button class="mic" data-f="arata3d" ${v}>Arată</button>${scoate}`}</li>`;
  };
  const randuri = (l: readonly Masiv[]) => `<ul class="lista harti">${l.map(rand).join("")}</ul>`;
  if (aici) { foaie(`${cap("Harta de aici", "inapoi")}${randuri(toate.filter((m) => aici.includes(m.id)))}<div class="rand"><button data-f="harti">Toate hărțile</button></div>`); return; }
  const ale3 = plimbari().filter((p) => peTelefon3d(p.id)), [cat, ce] = marime(ale.reduce((s, m) => s + octeti(m), 0) + ale3.reduce((s, p) => s + p.fisier.octeti, 0)).split(" ");
  foaie(`${tara ? cuCer(esc(tara.nume), "", { inapoi: "Descărcate" }) : cuCer("Descărcate", ale.length || ale3.length ? `${mare(cat!, `${ce} ${peEl()}`)}<p>Merg și fără semnal.</p>` : "")}
    <p style="padding-top:20px">${tara ? `${tara.bucati === 1 ? "O hartă" : `${tara.bucati}${tara.bucati % 100 > 0 && tara.bucati % 100 < 20 ? "" : " de"} hărți`}, ${marime(tara.octeti)} în total. Primele sunt cele mai apropiate de locul de pe hartă.` : `${ale.length ? "" : `Nu ai niciun masiv ${peEl()}. ${laIndemana().length ? "Cu internet, harta se vede și așa: descarcă doar ce vrei să ai fără semnal. " : "După ce îl descarci, merge fără semnal. "}`}Le poți alege și apăsând pe hartă.`}</p>
    <p id="server" role="status">${esc(stare)}</p>
    ${campCauta("cautHarta", tara ? "Caută un oraș sau un vârf" : "Caută un masiv, un traseu 3D sau o țară", esc(cautHarti.text))}
    <div id="hartile"></div><p class="nota">Traseele și evenimentele tale rămân și dacă ștergi harta.</p>`, true);
  const scrie = () => {
    const c = simplu(cautHarti.text).split(/[^a-z0-9]+/).filter(Boolean), seLeaga = (t: string) => { const x = simplu(t); return c.every((q) => x.includes(q)); };
    if (tara) {
      const mijloc = h.getCenter(), d = (m: Masiv) => metri(mijloc.lng, mijloc.lat, (m.bbox[0] + m.bbox[2]) / 2, (m.bbox[1] + m.bbox[3]) / 2);
      const ei = dinTara(tara.id) ?? [], l = ei.filter((m) => seLeaga(m.nume)).map((m) => ({ m, d: d(m) })).sort((a, b) => a.d - b.d).map((x) => x.m);
      $("#hartile").innerHTML = !ei.length ? "" : l.length ? `${c.length ? "" : `<div class="cap zona"><h2>Hărți</h2>${iaTot(l.filter((m) => !peTelefon(m.id)))}</div>`}${randuri(l.slice(0, PE_ECRAN))}${l.length > PE_ECRAN ? `<p>Încă ${l.length - PE_ECRAN}. Caută după oraș sau vârf ca să le vezi.</p>` : ""}` : "<p>Nu am găsit nicio hartă cu numele ăsta.</p>";
      return;
    }
    // Bucățile din alte țări stau în lista țării lor; aici, doar cele de pe telefon.
    const l = toate.filter((m) => (!m.tara || peTelefon(m.id)) && seLeaga(`${m.nume} ${m.zona ?? ""}`)), pe = l.filter((m) => peTelefon(m.id)), rest = l.filter((m) => !peTelefon(m.id));
    const alte = tari().filter((t) => seLeaga(t.nume)), in3 = plimbari().filter((p) => seLeaga(`${p.nume} ${p.descriere} 3D`));
    $("#hartile").innerHTML = ((pe.length ? `<div class="cap zona"><h2>${laBirou() ? "Pe calculator" : "Pe telefon"}</h2>${noi.length > 1 ? ia(noi, "Actualizează tot") : ""}</div>${randuri(pe)}` : "") + (in3.length ? `<div class="cap zona"><h2>Trasee în 3D</h2></div><ul class="lista harti">${in3.map(rand3).join("")}</ul>` : "") + [...new Set(rest.map((m) => m.zona ?? "Alte hărți"))].map((z) => {
      const e = rest.filter((m) => (m.zona ?? "Alte hărți") === z);
      return `<div class="cap zona"><h2>${esc(z)}</h2>${c.length ? "" : iaTot(e)}</div>${randuri(e)}`;
    }).join("") + (alte.length ? `<div class="cap zona" id="tari"><h2>Alte țări</h2></div><ul class="lista">${alte.map((t) => `<li><button data-f="tara" data-v="${t.id}"><span>${esc(t.nume)}<small>${t.bucati === 1 ? "O hartă" : `${t.bucati} hărți`}, ${marime(t.octeti)}</small></span></button></li>`).join("")}</ul>` : "")) || "<p>Nu am găsit niciun masiv, niciun traseu 3D și nicio țară cu numele ăsta.</p>";
  };
  scrie(); jos.scrollTop = y;
  $<HTMLInputElement>("#cautHarta").addEventListener("input", (e) => { cautHarti.text = (e.target as HTMLInputElement).value; scrie(); });
}
fapte.tara = async (id) => {
  Object.assign(cautHarti, { tara: id, text: "" });
  randHarti(dinTara(id) ? "" : "Aduc lista…"); jos.scrollTop = 0;
  let stare = "";
  try { await iaTara(id); } catch (e) { stare = motiv(e); }
  if (mod === "harti" && !descarc && cautHarti.tara === id) { arataMasive(h); randHarti(stare); }
};
fapte.alteTari = () => { Object.assign(cautHarti, { tara: "", text: "" }); randHarti(""); $("#tari")?.scrollIntoView(); };
async function ecranHarti() {
  randHarti("Caut hărți noi…");
  let stare = "";
  const in3 = iaPlimbarile().then(() => arata3d(aleasa3d), () => {});
  try { await iaCatalog(); } catch (e) { stare = motiv(e); }
  await in3;
  if (mod !== "harti" || descarc || cautHarti.tara) return;
  const scrii = document.activeElement?.id === "cautHarta";
  randHarti(stare);
  if (scrii) { const c = $<HTMLInputElement>("#cautHarta"); c.focus(); c.setSelectionRange(c.value.length, c.value.length); }
}
const masivul = (id: string) => masive().find((m) => m.id === id)!;
const cadruMasiv = (m: Masiv): Cadru => [(m.bbox[0] + m.bbox[2]) / 2, (m.bbox[1] + m.bbox[3]) / 2, 11];
type Cadru = [lon: number, lat: number, zoom: number];
const tineCadrul = (c: Cadru) => localStorage.setItem("cadru", JSON.stringify(c));
fapte.arataMasiv = (id) => { const [lon, lat, zoom] = cadruMasiv(masivul(id)); mergi("acasa"); h.jumpTo({ center: [lon, lat], zoom, bearing: 0, padding: { top: 0, bottom: 0, left: 0, right: 0 } }); };
// Harta își deschide pachetele o singură dată, la pornire, deci după o schimbare o luăm de la capăt.
fapte.descarca = async (v) => {
  const l = v.split(",").map(masivul);
  if (descarc) return;
  descarc = true;
  foaie(`${cuCer("Se descarcă", `<p id="ce"></p>`)}<p id="stare" role="status" style="padding-top:28px">Pornesc descărcarea…</p><progress id="bara" max="100" value="0" aria-label="Cât s-a descărcat"></progress>
    <p class="nota">Lasă aplicația deschisă. Dacă se întrerupe, data viitoare continuă de unde a rămas.</p><div class="rand"><button data-f="inapoi">Oprește</button></div>`, true);
  let gata = 0;
  try {
    await iau3d?.catch(() => {});
    for (const m of l) {
      $("#ce").textContent = `${m.nume}${l.length > 1 ? ` (${gata + 1} din ${l.length})` : ""}`;
      $<HTMLProgressElement>("#bara").value = 0;
      await descarcaMasiv(m.id, (p) => { $("#stare").textContent = `${p}% din ${mb(octeti(m))}`; $<HTMLProgressElement>("#bara").value = p; });
      gata++;
    }
  } catch (e) {
    descarc = false;
    if (!gata) { const la3d = sessionStorage.getItem("la3d"); if (la3d) void fapte.arata3d!(la3d, jos); else randHarti(""); throw e; }
    sessionStorage.setItem("mesaj", `${gata} din ${l.length} hărți sunt ${peEl()}. ${motiv(e)}`);
  }
  h.off("moveend", tineLocul); tineCadrul(cadruMasiv(l[Math.max(0, gata - 1)]!)); location.reload();
};
fapte.scoateMasiv = async (id, b) => { if (b.dataset.sigur) { await scoateMasiv(masivul(id)); location.reload(); } else { b.dataset.sigur = "1"; b.textContent = "Sigur?"; } };
const tineLocul = () => { const c = h.getCenter(); tineCadrul([c.lng, c.lat, h.getZoom()]); };
function cadrulVechi(): Cadru {
  try { const c = JSON.parse(localStorage.getItem("cadru") ?? "null") as Cadru | null; if (c?.length === 3 && c.every(Number.isFinite)) return c; } catch { /* cadru stricat */ }
  return peTelefon("fagaras") ? [...BALEA, 13.3] : [25, 45.9, 5.8];
}

// ---------- setări ----------
function ecranSetari() {
  const comuta = (k: "vibratii" | "sunet" | "voce" | "intersectii" | "sens" | "aprins" | "curbe", t: string) => `<label class="comuta">${t}<input type="checkbox" data-c="${k}" ${setari[k] ? "checked" : ""}/></label>`;
  foaie(`${cuCer("Setări", "", { inapoi: "Tu" })}
    <h2 style="padding-top:12px">Aspect</h2>${alegeri("tema", [["auto", laBirou() ? "Automat" : "Ca telefonul"], ["noapte", "Închis"], ["zi", "Deschis"]], setari.tema)}
    <h2>Ce vezi când mergi (alege patru)</h2><div class="alege" style="flex-wrap:wrap">${(Object.keys(CAMPURI) as Camp[]).map((c) => `<button style="flex:1 0 40%" data-f="camp" data-v="${c}" aria-pressed="${setari.campuri.includes(c)}">${CAMPURI[c]}</button>`).join("")}</div>
    <h2>Ritmul tău</h2>${alegeri("ritm", [[0.8, "Lejer"], [1, "Normal"], [1.3, "Rapid"]], setari.ritm)}
    <h2>Alarma sună când ieși de pe traseu cu</h2>${alegeri("prag", [[30, "30 m"], [50, "50 m"], [100, "100 m"]], setari.prag)}
    <div style="margin-top:12px">${comuta("vibratii", "Vibrație")}${comuta("sunet", "Sunet")}${comuta("voce", "Voce în română, dacă telefonul o are")}</div>
    <h2>La intersecții</h2>${comuta("intersectii", "Spune-mi încotro s-o iau")}<p>Cu 80 m înainte și încă o dată la intersecție, și cu ecranul stins. Două vibrații scurte înseamnă stânga, trei dreapta, una înainte.</p>
    <h2>Cu ecranul stins</h2><div id="pregatire" data-gol="<p>Telefonul e pregătit: GPS-ul și alarma pot merge cu ecranul stins.</p>"></div>
    <div class="rand"><button data-f="probeaza">Probează alarma</button></div>
    <h2>GPS</h2>${alegeri("interval", [[1000, "Precis, 1 s"], [3000, "Normal, 3 s"], [10000, "Economic, 10 s"]], setari.interval)}
    <div style="margin-top:12px">${comuta("sens", "Rotește harta în sensul de mers")}${comuta("aprins", "Ține ecranul aprins")}<label class="comuta">Ocolește șoselele<input type="checkbox" data-c="faraSosele" ${setari.pref.faraSosele ? "checked" : ""}/></label>${comuta("curbe", "Curbe de nivel")}</div>
    ${ANDROID}<h2>Proba hărții</h2><pre id="rezultate">${esc(rezultate())}</pre>
    <div class="rand"><button data-f="tur">Pornește testul</button><button data-f="copiaza" data-v="#rezultate">Copiază rezultatele</button></div>
    <div class="rand"><button data-f="metoda">${setari.metoda === "punte" ? "Treci pe citire directă" : "Treci pe citire prin punte"}</button><button class="rau" data-f="stergeTot">Șterge toate hărțile</button></div>
    <p class="nota">© OpenStreetMap contributors (ODbL), prin Protomaps și Overture Maps Foundation. Relief: produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018, provided under COPERNICUS by the European Union and ESA; all rights reserved. Relieful din afara României: <a href="https://mapterhorn.com/attribution/" target="_blank" rel="noopener">© Mapterhorn</a> și sursele lui.</p>`, true);
  void arataPregatirea();
}
const pastreazaLocul = (f: () => void) => { const y = jos.scrollTop; f(); tineMinte(); ecranSetari(); jos.scrollTop = y; };
fapte.camp = (v) => {
  const c = v as Camp, are = setari.campuri.includes(c);
  if (are && setari.campuri.length === 1) return;
  // Al cincilea ales îl scoate pe cel mai vechi.
  pastreazaLocul(() => { setari.campuri = are ? setari.campuri.filter((x) => x !== c) : [...setari.campuri, c].slice(-4); });
};
fapte.ritm = (v) => pastreazaLocul(() => { setari.ritm = Number(v); if (segment.puncte.length > 1) R = raport(segment, setari.ritm); });
fapte.tema = (v) => pastreazaLocul(() => { setari.tema = v as Tema; puneTema(setari.tema); });
fapte.prag = (v) => pastreazaLocul(() => { setari.prag = Number(v); });
fapte.interval = (v) => pastreazaLocul(() => { setari.interval = Number(v); });
jos.addEventListener("change", (e) => {
  const i = e.target as HTMLInputElement, c = i.dataset.c;
  if (!c) return;
  if (c === "siInchise") { puneSiInchise(i.checked); void (mod === "editor" ? calculeaza() : cautaDrumul()).catch((x: unknown) => mesaj(motiv(x))); return; }
  if (c === "faraSosele") setari.pref = { ...setari.pref, faraSosele: i.checked };
  else (setari as unknown as Record<string, boolean>)[c] = i.checked;
  tineMinte();
  if (c === "curbe") location.reload();
});
fapte.metoda = () => { setari.metoda = setari.metoda === "punte" ? "direct" : "punte"; tineMinte(); location.reload(); };
fapte.stergeTot = async (_, b) => { if (b.dataset.sigur) { await stergeTot(); await caches.delete("zapada").catch(() => {}); location.reload(); } else { b.dataset.sigur = "1"; b.textContent = "Sigur le ștergi?"; } };
fapte.tur = async () => { if (!peTelefon("fagaras")) { mesaj("Testul se plimbă prin Făgăraș. Descarcă-l întâi, din Descărcate."); return; } mergi("acasa"); foaie(`<p id="t">Test…</p>`); await tur(h, (t) => { const e = document.querySelector("#t"); if (e) e.textContent = t; }); mergi("setari"); $("#rezultate").scrollIntoView(); };

// ---------- unde sunt ----------
async function undeSunt(timeout: number) {
  if (Capacitor.isNativePlatform()) await Geolocation.requestPermissions({ permissions: ["location"] });
  const { coords: c } = await Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout, maximumAge: 20000 });
  arataEu(c.longitude, c.latitude, -1);
  return { lon: c.longitude, lat: c.latitude, precizie: c.accuracy };
}
$("#b-centru").addEventListener("click", async () => {
  if (N) { N.urmareste = true; if (N.urma.length) pozitieNoua(); return; }
  mesaj("Caut sateliți…", 60000);
  try {
    const { lon, lat, precizie } = await undeSunt(60000), are = areHarta(lon, lat);
    h.easeTo({ center: [lon, lat], zoom: are ? Math.max(h.getZoom(), 14) : 8 });
    mesaj(`Ești aici, ±${Math.round(precizie)} m.${are ? "" : ` ${unde(lon, lat)}`}`);
  } catch (e) { mesaj(`Nu am găsit poziția: ${motiv(e)}`); }
});

// ---------- pe ecran lat: zoom, panoul, clic dreapta ----------
$("#b-plus").addEventListener("click", () => h.zoomIn());
$("#b-minus").addEventListener("click", () => h.zoomOut());
function panoul(inchis: boolean) {
  const b = $("#b-panou");
  document.documentElement.classList.toggle("panou-inchis", inchis);
  b.setAttribute("aria-expanded", String(!inchis)); b.setAttribute("aria-label", inchis ? "Arată panoul" : "Ascunde panoul");
  // Fără așteptare: cine deschide panoul încadrează apoi harta în locul rămas.
  h?.resize();
}
function deschidePanoul() { if (document.documentElement.classList.contains("panou-inchis")) panoul(false); }
$("#b-panou").addEventListener("click", () => panoul(!document.documentElement.classList.contains("panou-inchis")));
/** Pe ecran lat, harta se vede și lângă ecrane care pe telefon o acoperă. Unele nu trebuie întrerupte de o apăsare pe ea. */
const ocupat = () => descarc || !!inPlimbare || !!inchideChatul || (pc() && !peste && (mod === "iesireNoua" || mod === "setari"));
/** Pe hartă se poate căuta: apăsarea pe o potecă sau pe un masiv deschide ce e acolo. */
const rasfoim = () => !peste && (mod === "acasa" || (pc() && (mod === "trasee" || mod === "lista" || mod === "harti" || (mod === "cauta" && cautDin === "acasa"))));
const dreaptaMeniu = $("#dreapta");
let aici: Capat | null = null;
const inchideMeniul = () => { dreaptaMeniu.hidden = true; };
function deschideMeniul(x: number, y: number, c: Capat) {
  aici = c;
  const are = areHarta(c.lon, c.lat), rand = (f: string, i: Parameters<typeof ic>[0], t: string) => `<button role="menuitem" data-f="${f}">${ic(i)}${t}</button>`;
  dreaptaMeniu.innerHTML = `<p><b>${esc(c.nume)}</b>${c.lat.toFixed(5)}, ${c.lon.toFixed(5)}</p>${rand("aiciCe", "cauta", "Ce e aici")}${are ? `${rand("aiciDe", "om", "Pleacă de aici")}${rand("aiciLa", "tinta", "Mergi până aici")}${rand("aiciPunct", "plus", repere.length ? "Adaugă la traseu" : "Traseu punct cu punct")}` : ""}`;
  dreaptaMeniu.hidden = false;
  const loc = $("#harta").getBoundingClientRect();
  dreaptaMeniu.style.left = `${Math.min(x, loc.width - dreaptaMeniu.offsetWidth - 8)}px`; dreaptaMeniu.style.top = `${Math.min(y, loc.height - dreaptaMeniu.offsetHeight - 8)}px`;
  dreaptaMeniu.querySelector("button")!.focus({ preventScroll: true });
}
document.addEventListener("pointerdown", (e) => { if (!dreaptaMeniu.contains(e.target as Node)) inchideMeniul(); }, true);
dreaptaMeniu.addEventListener("click", inchideMeniul);
dreaptaMeniu.addEventListener("keydown", (e) => {
  const l = [...dreaptaMeniu.querySelectorAll("button")], i = l.indexOf(document.activeElement as HTMLButtonElement), pas = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
  if (pas) { e.preventDefault(); l[(i + pas + l.length) % l.length]!.focus(); }
});
function ceEAici(c: Capat) {
  gasite = [{ nume: c.nume, fel: "loc", lon: c.lon, lat: c.lat, alt: 0, cheie: "", felText: "", greu: 0 }];
  return fapte.gasit!("0", jos);
}
fapte.aiciCe = () => { if (mod === "cauta") cautDin = "acasa"; return ceEAici(aici!); };
/** Din afara planificării, un drum deja întreg nu se amestecă în cel nou. */
const dinMeniu = (care: "de" | "la") => { if (mod !== "ruta" && D.de && D.la) D.de = D.la = null; return puneCapat(care, aici!); };
fapte.aiciDe = () => dinMeniu("de");
fapte.aiciLa = () => dinMeniu("la");
fapte.aiciPunct = () => mod === "ruta" && D.variante.length ? continuaPunctCuPunct(aici!.lon, aici!.lat) : fapte.traseuDeLa!(`${aici!.lon},${aici!.lat}`, jos);
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || !h || (!pc() && !inPlimbare)) return;
  if (!dreaptaMeniu.hidden) { inchideMeniul(); return; }
  if (mod !== "acasa" || peste) inapoi();
});
/** Cu mausul peste un traseu din listă, îl vezi pe hartă înainte să-l deschizi. */
document.addEventListener("pointerover", (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-f="veziMarcat"]');
  if (!b || e.pointerType !== "mouse" || !rasfoim() || b.contains(e.relatedTarget as Node | null)) return;
  void toateMarcate().then((l) => { const t = l.find((x) => x.id === Number(b.dataset.v)); if (t && b.isConnected && b.matches(":hover") && rasfoim()) deseneaza(h, "traseu", [linie(t.puncte)]); }).catch(() => {});
});
document.addEventListener("pointerout", (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-f="veziMarcat"]');
  if (b && e.pointerType === "mouse" && !b.contains(e.relatedTarget as Node | null) && rasfoim()) deseneaza(h, "traseu", []);
});
/** Harta așteaptă un punct: o apăsare îl pune acolo, orice s-ar afla sub ea. */
const asteaptaPunct = () => (peste ? peste.pas === "loc" || peste.pas === "adunare" : mod === "editor" || (mod === "ruta" && (!!D.alege || !D.de || !D.la || (laBirou() && !!D.variante.length))));
/** Săgeata mausului spune dacă apăsarea pune un punct sau deschide un loc. */
function cursorul(x: number, y: number) {
  h.getCanvas().style.cursor = asteaptaPunct() ? "crosshair" : !ocupat() && h.queryRenderedFeatures([[x - 6, y - 6], [x + 6, y + 6]], { layers: ["puncte", "izvoare", "plimbari", ...(rasfoim() && h.getZoom() >= 11 ? ["marcaje"] : [])] }).length ? "pointer" : "";
}
laSchimbare(() => {
  inchideMeniul(); if (!h) return;
  h.resize();
  if (descarc || peste || inPlimbare || inchideChatul || mod === "iesireNoua" || mod === "setari" || mod === "gata") { potriveste(); masoara(); return; }
  if (mod === "nav") capVechi = "";
  arata();
});

// ---------- pornirea ----------
/** Potecile grele din România vin în aplicație; ale celorlalte țări, cu harta fiecăreia. */
async function greleDeAfara(): Promise<LinieGrea[]> {
  const l = instalate().flatMap((m) => m.fisiere.filter((f) => f.nume === `${m.id}-dificil.json`));
  return (await Promise.all(l.map((f) => dinPachet<{ linii: LinieGrea[] }>(f.nume)))).flatMap((x) => x.linii);
}
/** Ce s-a închis sau s-a deschis între timp. Fără semnal rămâne lista de pe telefon. */
async function inchideriDePeSite() {
  if (!(await inchideriNoi(greu.i.v).catch(() => false))) return;
  greu = await citesteGreu(await greleDeAfara());
  arataInchise(h, greu.inchise()); arata3d(aleasa3d);
  await graf.noteaza();
  if (mod === "ruta" && D.variante.length) await cautaDrumul();
}
const marcajeAduse = new Map<string, Promise<void>>();
/** Marcajele unor masive, o singură dată fiecare. De pe site vin când ajungi la ele, cu harta sau cu un traseu. */
async function aduceMarcaje(l: readonly Masiv[]) {
  const noi = l.filter((m) => !marcajeAduse.has(m.id));
  for (const { id } of noi) {
    const p = dinPachet<PachetMarcaje>(`${id}-marcaje.json`).then((x) => marcaje.adauga([x]));
    marcajeAduse.set(id, p); p.catch(() => { marcajeAduse.delete(id); });
  }
  await Promise.all(l.map((m) => marcajeAduse.get(m.id)));
  if (noi.length && h?.getSource("marcaje")) arataMarcaje(h, marcaje);
  return noi.length > 0;
}
async function aduceVederea() {
  const l = inVedere() ?? [];
  if (await aduceMarcaje(l)) improspateaza();
  if (zapada && l.some((m) => !cerute.has(m.id))) await pornesteZapada();
}
/** Cabanele și izvoarele de pe site, după hartă, ca pornirea să nu le aștepte. Cele descărcate sunt primele, deci își păstrează numerele. */
async function aducePunctele() {
  const l = laIndemana().filter((m) => m.fisiere.some((f) => f.nume === `${m.id}-puncte.json`));
  if (l.every((m) => peTelefon(m.id))) return;
  const brute = await Promise.all(l.map(async ({ id, nume }) => ({ id, nume, l: await dinPachet<PunctBrut[]>(`${id}-puncte.json`).catch(() => []) })));
  locuri = facePuncte(brute); numele = null; arataPuncte(h, locuri);
}
async function porneste() {
  foaie(`<p id="stare">Pornesc…</p>`);
  nota("Rețea", navigator.onLine ? "da" : "nu");
  nota("Citire", setari.metoda === "punte" ? "prin punte (base64)" : "directă");
  nota("Curbe de nivel", setari.curbe ? "calculate pe telefon" : "oprite");
  vedeDePeNet(laBirou());
  const mutare = await pregateste();
  await pregatestePlimbarile();
  if (mutare) nota("Mutarea hărții țării", ms(mutare));
  let t = performance.now();
  greu = await citesteGreu(await greleDeAfara());
  graf = new Retea(laIndemana().map((m) => ({ bbox: m.bbox, ia: async () => (await Promise.all([citesteTot(`${m.id}-graf.bin`), aduceMarcaje([m])]))[0] })), () => ({ ...greu.deOcolit(), marcata: (lon, lat) => marcaje.la(lon, lat).length > 0, iarna: eIarna(new Date(), h ? h.getCenter().lat : cadrulVechi()[1]) }));
  marcaje = new Marcaje([]);
  await aduceMarcaje(instalate());
  const cuPuncte = instalate().filter((m) => m.fisiere.some((f) => f.nume === `${m.id}-puncte.json`));
  locuri = facePuncte(await Promise.all(cuPuncte.map(async ({ id, nume }) => ({ id, nume, l: await dinPachet<PunctBrut[]>(`${id}-puncte.json`) }))));
  nota("Marcaje și puncte", ms(performance.now() - t));
  t = performance.now();
  const [lon, lat, zoom] = cadrulVechi();
  h = monteaza($("#harta"), { marcaje, puncte: locuri, cuCabane: cuPuncte.length < instalate().length, metoda: setari.metoda, curbe: setari.curbe, centru: [lon, lat], zoom });
  h.on("moveend", tineLocul); h.on("moveend", () => void dataZapezii()); h.on("moveend", () => void aduceVederea().catch(() => {}));
  let erori = 0, spus = 0;
  h.on("error", (e) => {
    if (e.error?.message.includes(FARA_SEMNAL) && Date.now() - spus > 30000) { spus = Date.now(); mesaj(FARA_SEMNAL); }
    erori++; nota("Erori hartă", `${erori}, ultima: ${e.error?.message ?? "necunoscută"}`);
  });
  addEventListener("online", () => { if (laIndemana().every((m) => peTelefon(m.id))) return; reiaHarta(h); void aduceVederea().catch(() => {}); void aducePunctele().catch(() => {}); if (mod === "acasa") void traseePeHarta().catch(() => {}); });
  void desenata(h).then((ok) => nota("Hartă completă", ok ? `${ms(performance.now() - t)} (${ms(performance.now())} de la pornire)` : "nu s-a terminat în 20 s"));
  await new Promise<void>((ok) => { if (h.isStyleLoaded()) ok(); else h.once("load", () => ok()); });
  arataInchise(h, greu.inchise());
  strat3d = arataPlimbari(h, (p) => { if (!ocupat()) fapte.plimbare!(p.id, jos); }); arata3d();
  const noi3d = () => void iaPlimbarile().then(() => arata3d(aleasa3d)).catch(() => {});
  noi3d(); addEventListener("online", noi3d);
  void aduceVederea().catch(() => {}); void aducePunctele().catch(() => {});
  if (setari.zapada) void pornesteZapada().catch(() => {});
  h.on("click", (e) => {
    if (inPlimbare) { inPlimbare.mergi(e.lngLat.lng, e.lngLat.lat); return; }
    if ((e.originalEvent.target as HTMLElement).closest(".reper, .ev-semn, .start-3d") || ocupat()) return;
    if (peste?.pas === "adunare") { F!.loc = { lon: Math.round(e.lngLat.lng * 1e5) / 1e5, lat: Math.round(e.lngLat.lat * 1e5) / 1e5 }; inchidePeste(); return; }
    if (peste?.pas === "loc") { void formular(peste.tip!, e.lngLat.lng, e.lngLat.lat); return; }
    const { x, y } = e.point;
    if (mod === "ruta" && !peste) {
      if (laBirou() && !D.alege && D.variante.length) { void continuaPunctCuPunct(e.lngLat.lng, e.lngLat.lat).catch((z: unknown) => mesaj(motiv(z))); return; }
      // Pe telefon, cu ambele capete alese, o apăsare din greșeală nu trebuie să schimbe drumul.
      const care = D.alege ?? (laBirou() && !D.de ? "de" : !D.la ? "la" : !D.de ? "de" : null);
      if (care) void puneCapat(care, capatDinHarta(x, y, e.lngLat.lng, e.lngLat.lat)).catch((z: unknown) => mesaj(motiv(z)));
      return;
    }
    // Când creezi un traseu, apăsarea pune un punct, chiar și pe o cabană.
    if (mod !== "editor" && (!peste || peste.pas === "punct")) {
      const z = h.getZoom() < 11 ? undefined : h.queryRenderedFeatures([[x - 12, y - 12], [x + 12, y + 12]], { layers: ["plimbari"] })[0];
      const q = z && (!peste || start3d) ? plimbari().find((p) => p.id === z.properties.id) : undefined;
      if (q) {
        const p3 = plimbarea(q.id), { m: la } = metrulDe(p3, e.lngLat.lng, e.lngLat.lat);
        if (start3d?.p.id === q.id) { alege3d(la); return; }
        vedePlimbarea(p3, la);
        // Fișa urcă de jos: locul ales trebuie să rămână la vedere.
        const sub = y - (h.getCanvas().clientHeight - inaltJos() - 24); if (!pc() && sub > 0) h.panBy([0, sub], { duration: 300 });
        return;
      }
      const l = h.queryRenderedFeatures([[x - 14, y - 14], [x + 14, y + 14]], { layers: ["puncte", "izvoare"] });
      if (l.length) { vedeLoc(l[0]!.properties.id as number); return; }
    }
    if (rasfoim()) {
      const nume = h.queryRenderedFeatures([[x - 10, y - 10], [x + 10, y + 10]], { layers: ["inchise"] })[0]?.properties.nume as string | undefined, ce = nume && greu.inchise().find((i) => i.date.nume === nume)?.date;
      if (ce) mesaj(`${ce.nume}: ${ce.text}`, 9000);
      const l = h.getZoom() < 11 ? [] : marcaje.la(e.lngLat.lng, e.lngLat.lat, (14 * 40075016 * Math.cos((e.lngLat.lat * Math.PI) / 180)) / (512 * 2 ** h.getZoom()));
      if (l.length) { caut.aici = l.map((t) => t.id); mergi("trasee"); return; }
      if (!areHarta(e.lngLat.lng, e.lngLat.lat)) {
        void hartiLa(e.lngLat.lng, e.lngLat.lat).then((m) => { if (m.length && rasfoim()) { cautHarti.aici = m.map((x) => x.id); mergi("harti"); } });
      }
    }
    if (mod !== "editor" || peste) return;
    atingeHarta(e.lngLat.lng, e.lngLat.lat, h.queryRenderedFeatures([[x - 12, y - 12], [x + 12, y + 12]], { layers: ["traseu-contur"] }).length > 0).catch((x: unknown) => mesaj(motiv(x)));
  });
  // Apăsarea lungă, ca în alte hărți: ce e aici și cum ajung.
  h.on("contextmenu", (e) => {
    e.originalEvent.preventDefault();
    const { lng: lon, lat } = e.lngLat, c = capatDinHarta(e.point.x, e.point.y, lon, lat);
    if (pc()) { if (!ocupat() && !peste && mod !== "nav" && mod !== "gata" && mod !== "iesireNoua") deschideMeniul(e.point.x, e.point.y, c); return; }
    if (mod === "acasa" && !peste && !ocupat()) void Promise.resolve(ceEAici(c)).catch((x: unknown) => mesaj(motiv(x)));
  });
  h.on("mousedown", trageDeLinie);
  let cadru = 0;
  h.on("mousemove", (e) => { if (!pc() || cadru) return; cadru = requestAnimationFrame(() => { cadru = 0; cursorul(e.point.x, e.point.y); }); });
  h.on("movestart", inchideMeniul);
  h.on("moveend", () => void traseePeHarta().catch(() => {}));
  h.on("dragstart", () => { if (N?.urmareste && mod === "nav") { N.urmareste = false; if (!peste) nav(); } });
  await navigatie.addListener("pozitie", () => void trage());
  await navigatie.addListener("oprit", ({ motiv: x }) => { if (x !== "notificare") mesaj(`Navigarea s-a oprit: ${x}`, 9000); void trage().then(terminaNav); });
  await navigatie.addListener("revenit", () => void arataPregatirea());
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && N) { void trage().then(() => { if (N?.urma.length) pozitieNoua(); }); void aprinde(); } });

  const ramas = sessionStorage.getItem("mesaj");
  if (ramas) { sessionStorage.removeItem("mesaj"); mesaj(ramas, 9000); }
  evenimente = await active();
  try { const c = JSON.parse(localStorage.getItem("ciorna") ?? "null") as { repere: Reper[]; idEditat: string | null; numeEditat: string } | null; if (c) ({ repere, idEditat, numeEditat } = c); } catch { /* ciornă stricată */ }
  // Dacă pagina a fost închisă în timpul navigării, serviciul a mers mai departe: intrăm înapoi în ea.
  const veche = localStorage.getItem("nav"), st = await navigatie.stare({ de: 0 });
  await cautaLaRand().catch(() => {});
  if (veche && (st.activ || st.total || st.intrerupt)) { const v = JSON.parse(veche) as { t: DeMers | null; inceput: number; simulare: number; prag: number; indicatii?: Indicatie[] }; intraInNav(v.t, v.inceput, v.simulare, v.prag, v.indicatii ?? []); planGrup = v.t?.iesire ? ((await iesirea(v.t.iesire))?.d.ales ?? v.t.plan ?? 0) : 0; await trage(); }
  else {
    localStorage.removeItem("nav");
    // După ce ai descărcat harta care lipsea, drumul cerut se caută din nou.
    const r = sessionStorage.getItem("laRuta") ? rutaVeche() : null;
    if (r) { D.de = r.de; D.la = r.la; mergi("ruta"); void cautaDrumul().catch((x: unknown) => mesaj(motiv(x))); } else arata();
    // La fel și plimbarea 3D a cărei hartă tocmai a venit.
    const la3d = sessionStorage.getItem("la3d"); sessionStorage.removeItem("la3d");
    if (la3d && plimbari().some((p) => p.id === la3d)) { void fapte.plimbare!(la3d, jos); if (!ramas) mesaj(`Harta zonei e ${peEl()}. Acum ${laIndemana3d(plimbarea(la3d)) ? "poți porni în 3D" : "ia traseul în 3D"}.`); }
  }
  if (!Capacitor.isNativePlatform()) Object.assign(window, { harta: h });
  // Pe Android, filtrul după extensie lasă fișierele .gpx gri în lista de ales.
  else $("#fisier").removeAttribute("accept");
  await laFisierPrimit((t) => void incarca(t), (l) => void primeste(l), (x) => mesaj(`Nu pot încărca fișierul: ${x}`, 7000));

  // Rapoartele comune vin după hartă. Fără semnal nu se întâmplă nimic: încearcă iar când revine.
  const vad = () => document.visibilityState === "visible";
  const iesiri = () => void iesirileNoi().catch(() => {});
  window.addEventListener("online", () => { iesiri(); void sincronizare(); void duRamase(); void inchideriDePeSite(); });
  void inchideriDePeSite();
  document.addEventListener("visibilitychange", () => { if (vad() && Date.now() - ultima > 30000) { void sincronizare(); iesiri(); } });
  // Cu grupul pe traseu, planul nou trebuie să ajungă repede.
  setInterval(() => { if (vad() && N?.t?.iesire) iesiri(); }, 120000);
  // Pe pagina ieșirii, câte mesaje noi sunt. Cu chatul deschis se ocupă el.
  setInterval(() => { if (vad() && mod === "iesire" && G && !inchideChatul) void iaChatul(G.t).then(refaRandChat).catch(() => {}); }, 60000);
  // Din pagina ieșirii, în browser: iPhone-ul nu are încă aplicația.
  if (/^#(iesire|cont)\//.test(location.hash)) { const l = location.hash.replace("#", "ttrharta://"); history.replaceState(history.state, "", location.pathname); void primeste(l); }
  iesiri();
  setInterval(() => { void duRamase(); if (vad()) void sincronizare(); }, 600000);
  void duRamase();
  void sincronizare();
}
porneste().catch((e: unknown) => foaie(`<p>Nu pot deschide harta: ${esc(motiv(e))}</p><div class="rand"><button class="rau" data-f="stergeTot">Șterge hărțile și ia-o de la capăt</button></div>`));
