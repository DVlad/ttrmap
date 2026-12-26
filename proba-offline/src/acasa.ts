import { laSchimbare, subFoaie } from "./lat";
import { LngLatBounds, Marker, type Map as Harta } from "maplibre-gl";
import "./stil.css";
import "./tema";
import { acum } from "./evenimente";
import { cumulat, type Punct } from "./geo";
import { BALEA, deseneaza, monteaza } from "./harta";
import { cereLoc, desface, desfaLinia, eSecret, idLoc, type TraseuTrimis, type Viu } from "./loc";
import { Marcaje } from "./marcaje";
import type { Masiv, Tara } from "./pachet";
import { durata, km } from "./profil";
import type { Raport } from "./raport";
import { Urmarire, type Stare } from "./urmarire";

// Pagina pentru cei de acasă. Secretul e după # și nu ajunge la server; aici se desface ce a sigilat telefonul.
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const esc = (s: string) => s.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`);
const ora = (t: number) => new Date(t).toLocaleString("ro-RO", { ...(new Date(t).toDateString() === new Date().toDateString() ? {} : { weekday: "long" }), hour: "2-digit", minute: "2-digit" });
const linie = (p: readonly Punct[]): GeoJSON.Feature[] => (p.length > 1 ? [{ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: p.map((q) => [q.lon, q.lat]) } }] : []);
const radacina = new URL(".", document.baseURI).href.replace(/\/$/, "");
/** Telefonul trimite la două minute; după atât, tăcerea merită explicată. */
const TACERE = 15 * 60000, INTRE = 30000;

const secret = location.hash.slice(1);
let h: Harta, id = "", nr = 0, decalaj = 0, viu: Viu | null = null, traseu: TraseuTrimis | null = null, stare: Stare | null = null;
let drum: Punct[] = [], dist: number[] = [], om: Marker | null = null, incadrat = false, faraNet = false, gata = false;

const arata = (html: string) => { const e = $("#jos"); if (e.innerHTML !== html) e.innerHTML = html; };
const SALVAMONT = `<div class="rand"><a class="buton" href="tel:0725826668">Sună Salvamont</a><a class="buton" href="tel:112">Sună la 112</a></div>`;
/** Numărul Salvamont e bun doar în România, cu aproximație. */
const ajutor = (l: { lon: number; lat: number }) => (l.lon > 20.2 && l.lon < 29.8 && l.lat > 43.6 && l.lat < 48.3 ? SALVAMONT : `<div class="rand"><a class="buton" href="tel:112">Sună la 112</a></div>`);

function ecran() {
  if (!viu) return;
  const v = viu, nume = traseu?.om ? esc(traseu.om) : "", vechi = Date.now() + decalaj - v.t;
  const cap = v.gata ? `${nume || "Gata,"} a terminat tura` : nume ? `${nume} e pe munte` : "Pe munte, acum";
  const spus = v.gata ? `Ultimul loc e de la ${ora(v.t)}.`
    : vechi > TACERE ? `<b>Fără semnal de la ${ora(v.t)}.</b> Pe munte e obișnuit. Pagina se actualizează singură când telefonul prinde semnal.`
    : `Văzut ${acum(v.t, Date.now() + decalaj)}, la ${ora(v.t)}.`;
  const cifre: [string, string][] = [];
  if (traseu?.p.length && stare && !v.gata) {
    const rest = traseu.timp[traseu.timp.length - 1]! - traseu.timp[stare.i]!;
    if (stare.ajuns) cifre.push(["Pe traseu", "A ajuns la capăt"]);
    else cifre.push(["Mai are", km(dist[dist.length - 1]! - stare.parcurs)], ["Timp rămas", durata(rest / 60)]);
  }
  if (v.b >= 0) cifre.push(["Baterie", `${v.b}%`]);
  const u = [...desfaLinia(v.u), { lon: v.lon, lat: v.lat, ele: 0 }], mers = cumulat(u);
  cifre.push(["A mers", km(mers[mers.length - 1]!)]);
  const pe = traseu?.nume ? `Traseu: ${esc(traseu.nume)}. ` : "";
  const abatut = stare?.afara && !v.gata ? ` E la vreo ${stare.abatere < 1000 ? `${Math.round(stare.abatere / 10) * 10} m` : km(stare.abatere)} de traseul ales.` : "";
  arata(`<h1>${cap}</h1><p>${spus}${abatut}</p>
    <div class="cifre">${cifre.map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join("")}</div>
    <p>${pe}${traseu ? `A pornit la ${ora(traseu.inceput)}.` : ""}${faraNet ? " Acum nu ai tu internet: reîncerc." : ""}</p>
    ${v.gata ? "" : `<h2>Dacă te îngrijorează ceva</h2><p>Spune la telefon ultimul loc: <b>${v.lat.toFixed(5)}, ${v.lon.toFixed(5)}</b>, la ${ora(v.t)}.</p>${ajutor(v)}`}`);
}

function harta() {
  if (!viu) return;
  const u = desfaLinia(viu.u), p: Punct = { lon: viu.lon, lat: viu.lat, ele: 0 };
  deseneaza(h, "urma", linie([...u, p])); deseneaza(h, "traseu", linie(drum));
  if (!om) { const e = document.createElement("div"); e.className = "eu"; e.setAttribute("aria-label", "Locul de acum"); om = new Marker({ element: e }); }
  om.setLngLat([p.lon, p.lat]).addTo(h);
  if (!incadrat) { incadrat = true; incadreaza([...drum, ...u, p]); }
}
function incadreaza(p: readonly Punct[]) {
  const b = new LngLatBounds();
  for (const q of p) b.extend([q.lon, q.lat]);
  h.fitBounds(b, { padding: { top: 50, left: 40, right: 70, bottom: subFoaie($("#jos")) + 30 }, maxZoom: 14, animate: false });
}

function inchis(titlu: string, text: string) {
  gata = true; viu = null; om?.remove(); deseneaza(h, "urma", []); deseneaza(h, "traseu", []);
  arata(`<h1>${titlu}</h1><p>${text}</p>`);
}

async function intreaba() {
  const r = await cereLoc(radacina, "vezi", { id, dupa: nr });
  if (r.status === 410) return inchis("Linkul a fost oprit", "Locul nu se mai vede și a fost șters de pe server.");
  if (r.status === 404) {
    if (viu) return inchis("Linkul a expirat", "Locul a fost șters de pe server.");
    return arata("<h1>Încă nu se vede nimic</h1><p>Fie telefonul nu a avut încă semnal, fie linkul a expirat. Lasă pagina deschisă: se uită singură din nou.</p>");
  }
  if (!r.ok) throw new Error(String(r.status));
  const j = (await r.json()) as { ora: number; primit: number; nr: number; viu: string | null; traseu: string | null };
  decalaj = j.ora - Date.now();
  if (j.traseu) {
    traseu = await desface<TraseuTrimis>(secret, "traseu", j.traseu);
    stare = null; drum = desfaLinia(traseu.p); dist = cumulat(drum);
  }
  if (j.viu) {
    viu = await desface<Viu>(secret, "viu", j.viu); nr = j.nr;
    // Tot drumul de la capăt: la un dus-întors, doar așa se știe pe care dintre sensuri e.
    if (drum.length > 1) { const u = new Urmarire({ puncte: drum, dist, lungime: dist[dist.length - 1]! } as Raport, 50); for (const q of desfaLinia(viu.u)) stare = u.pozitie(q.lon, q.lat, 10); stare = u.pozitie(viu.lon, viu.lat, viu.p); stare = u.pozitie(viu.lon, viu.lat, viu.p); }
  }
}
let merge = false;
async function tura() {
  if (merge || gata) return;
  merge = true;
  try { await intreaba(); faraNet = false; } catch (e) {
    faraNet = true;
    if (e instanceof DOMException && e.name === "OperationError") { gata = true; arata("<h1>Linkul nu e întreg</h1><p>Cere-l din nou și deschide-l exact cum l-ai primit.</p>"); }
    else if (!viu) arata("<h1>Nu ajung la server</h1><p>Verifică internetul. Încerc din nou singur.</p>");
  } finally { merge = false; }
  if (gata) return;
  ecran(); harta();
}

async function porneste() {
  if (!eSecret(secret)) { arata("<h1>Linkul nu e întreg</h1><p>Cere-l din nou și deschide-l exact cum l-ai primit.</p>"); return; }
  id = await idLoc(secret);
  const ia = async <T>(nume: string, altfel: T): Promise<T> => { try { const r = await fetch(`./harti/${nume}`); return r.ok ? ((await r.json()) as T) : altfel; } catch { return altfel; } };
  const [{ masive }, { tari }] = await Promise.all([ia("manifest.json", { masive: [] as Masiv[] }), ia("lume.json", { tari: [] as Tara[] })]);
  if (tari.length) {
    // În altă țară, hărțile stau în lista ei: întâi aflăm unde e.
    await intreaba().catch(() => {});
    gata = false; // un link oprit se spune mai jos, când există și harta
    const unde = [viu, ...drum].filter((x) => !!x);
    const l = tari.filter(({ bbox: [v, s, e, n] }) => unde.some((q) => q.lon >= v && q.lon <= e && q.lat >= s && q.lat <= n));
    masive.push(...(await Promise.all(l.map((t) => ia(`lume-${t.id}.json`, { masive: [] as Masiv[] })))).flatMap((x) => x.masive));
  }
  h = monteaza($("#harta"), {
    metoda: "punte", marcaje: new Marcaje([]), puncte: [], cuCabane: true, curbe: true, centru: BALEA, zoom: 6,
    din: { masive, lume: tari.length > 0, fisier: (nume) => new URL(nume === "romania.pmtiles" ? `./pachete/${nume}` : `./harti/${nume}`, document.baseURI).href },
  });
  new ResizeObserver(() => document.documentElement.style.setProperty("--jos", `${subFoaie($("#jos"))}px`)).observe($("#jos"));
  $("#b-centru").addEventListener("click", () => { if (viu) h.easeTo({ center: [viu.lon, viu.lat], zoom: Math.max(h.getZoom(), 14), padding: { top: 0, left: 0, right: 0, bottom: subFoaie($("#jos")) } }); });
  await new Promise<void>((ok) => { h.once("style.load", () => ok()); });
  await tura();
  setInterval(() => { if (document.visibilityState === "visible") void tura(); }, INTRE);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") void tura(); });
  window.addEventListener("online", () => void tura());
}
laSchimbare(() => document.documentElement.style.setProperty("--jos", `${subFoaie($("#jos"))}px`));
window.addEventListener("hashchange", () => location.reload());
void porneste().catch(() => arata("<h1>Harta nu pornește</h1><p>Reîncarcă pagina.</p>"));
