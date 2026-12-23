import { Capacitor } from "@capacitor/core";
import { Geolocation, type Position } from "@capacitor/geolocation";
import { Marker, type Map as Harta } from "maplibre-gl";
import "./stil.css";
import { BALEA, LIMITE, monteaza } from "./harta";
import { citiri, golesteCitiri, instaleaza, octetiCititi, stergePachet, type Metoda } from "./pachet";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const spune = (t: string) => { $("stare").textContent = t; };
const metoda = (localStorage.getItem("metoda") as Metoda | null) ?? "punte";
const curbe = localStorage.getItem("curbe") !== "nu";
const linii = new Map<string, string>();
const nota = (cheie: string, valoare: string) => {
  linii.set(cheie, valoare);
  $("rezultate").textContent = [...linii].map(([k, v]) => `${k}: ${v}`).join("\n");
};
const percentila = (v: number[], p: number) => [...v].sort((a, b) => a - b)[Math.min(v.length - 1, Math.floor(v.length * p))] ?? 0;
const ms = (v: number) => `${Math.round(v)} ms`;

function retea() {
  $("retea").textContent = navigator.onLine ? "Ai rețea: pune modul avion" : "Fără rețea";
  nota("Rețea", navigator.onLine ? "da" : "nu");
}

/** Prima dată când harta a desenat tot ce avea de desenat. */
const desenata = (h: Harta, maxim = 20000) => new Promise<boolean>((ok) => {
  const t = setTimeout(() => ok(false), maxim);
  h.once("idle", () => { clearTimeout(t); ok(true); });
});

async function tur(h: Harta) {
  const locuri: [string, [number, number], number][] = [
    ["Negoiu", [24.5586, 45.5888], 14], ["Călțun", [24.571, 45.583], 15], ["Moldoveanu", [24.7363, 45.5997], 14],
    ["tot masivul", [24.62, 45.56], 9.5], ["Bâlea Lac", BALEA, 14.5],
  ];
  golesteCitiri();
  const cadre: number[] = [];
  let inainte = 0, misca = false, gata = false;
  const cadru = (t: number) => {
    if (misca && inainte) cadre.push(t - inainte);
    inainte = misca ? t : 0;
    if (!gata) requestAnimationFrame(cadru);
  };
  requestAnimationFrame(cadru);
  const asteptari: number[] = [];
  let rateuri = 0;
  for (const [nume, centru, zoom] of locuri) {
    spune(`Test: ${nume}. Nu atinge ecranul.`);
    const sfarsit = new Promise((ok) => h.once("moveend", ok));
    misca = true;
    h.flyTo({ center: centru, zoom, duration: 4000, essential: true });
    await sfarsit;
    misca = false;
    const t = performance.now();
    if (!(await desenata(h))) rateuri++;
    asteptari.push(performance.now() - t);
  }
  gata = true;
  const medie = cadre.reduce((a, b) => a + b, 0) / cadre.length;
  nota("Mișcare", `${Math.round(1000 / medie)} cadre/s în medie, ${Math.round(1000 / percentila(cadre, 0.95))} în momentele grele`);
  nota("Sacadări peste 100 ms", String(cadre.filter((c) => c > 100).length));
  nota("Hartă completă după oprire", `${ms(percentila(asteptari, 0.5))}, cel mai mult ${ms(Math.max(...asteptari))}`);
  nota("Citiri din fișier", `${citiri.length}, ${(octetiCititi / 1e6).toFixed(1)} MB, mediana ${ms(percentila(citiri, 0.5))}, p95 ${ms(percentila(citiri, 0.95))}`);
  nota("Locuri nedesenate la timp", String(rateuri));
  const memorie = (performance as { memory?: { usedJSHeapSize: number } }).memory;
  if (memorie) nota("Memorie JavaScript", `${Math.round(memorie.usedJSHeapSize / 1e6)} MB`);
  spune("Test gata. Deschide rezultatele și copiază-le.");
  document.querySelector("details")!.open = true;
}

function gps(h: Harta) {
  const punct = document.createElement("div");
  punct.style.cssText = "width:20px;height:20px;border-radius:50%;background:#1a6fd6;border:3px solid #fff;box-shadow:0 0 0 6px #1a6fd640";
  const semn = new Marker({ element: punct });
  let start = 0, primul = true, urmareste = false;
  const primeste = (p: Position | null, eroare?: unknown) => {
    if (!p) { if (eroare) $("gps").textContent = "GPS: încă nu am poziția"; return; }
    const { longitude: x, latitude: y, accuracy } = p.coords;
    const inauntru = x > LIMITE[0] && x < LIMITE[2] && y > LIMITE[1] && y < LIMITE[3];
    $("gps").textContent = `GPS ±${Math.round(accuracy)} m`;
    if (primul) { primul = false; nota("GPS", `prima poziție în ${Math.round((performance.now() - start) / 1000)} s, ±${Math.round(accuracy)} m`); }
    if (inauntru) { semn.setLngLat([x, y]).addTo(h); h.easeTo({ center: [x, y], zoom: Math.max(h.getZoom(), 14) }); }
    else spune(`GPS-ul merge (${y.toFixed(4)}, ${x.toFixed(4)}), dar ești în afara hărții Făgăraș.`);
  };
  $("b-gps").addEventListener("click", async () => {
    if (urmareste) return;
    urmareste = true;
    start = performance.now();
    $("gps").textContent = "GPS: caut sateliți";
    try {
      if (Capacitor.isNativePlatform()) await Geolocation.requestPermissions({ permissions: ["location"] });
      await Geolocation.watchPosition({ enableHighAccuracy: true, timeout: 180000, maximumAge: 0 }, primeste);
    } catch (e) {
      urmareste = false;
      $("gps").textContent = "GPS oprit";
      spune(`Nu am acces la GPS: ${e instanceof Error ? e.message : String(e)}`);
    }
  });
}

async function porneste() {
  window.addEventListener("online", retea);
  window.addEventListener("offline", retea);
  retea();
  nota("Citire", metoda === "punte" ? "prin punte (base64)" : "directă");
  nota("Curbe de nivel", curbe ? "calculate pe telefon" : "oprite");
  $("b-metoda").textContent = metoda === "punte" ? "Treci pe citire directă" : "Treci pe citire prin punte";
  $("b-curbe").textContent = curbe ? "Oprește curbele" : "Pornește curbele";
  $("b-metoda").onclick = () => { localStorage.setItem("metoda", metoda === "punte" ? "direct" : "punte"); location.reload(); };
  $("b-curbe").onclick = () => { localStorage.setItem("curbe", curbe ? "nu" : "da"); location.reload(); };
  $("b-sterge").onclick = async () => { await stergePachet(); location.reload(); };
  $("b-copiaza").onclick = async () => {
    const text = `${$("rezultate").textContent}\n${navigator.userAgent}`;
    try { await navigator.clipboard.writeText(text); spune("Copiat. Lipește-l în conversație."); }
    catch { spune("Nu pot copia automat. Fă o captură de ecran."); }
  };

  const instalare = await instaleaza(spune);
  if (instalare) nota("Instalarea hărții", ms(instalare));
  const t = performance.now();
  const h = monteaza($("harta"), { metoda, curbe });
  let erori = 0;
  h.on("error", (e) => { erori++; nota("Erori hartă", `${erori}, ultima: ${e.error?.message ?? "necunoscută"}`); });
  const prima = (e: { dataType?: string; tile?: unknown }) => {
    if (!e.tile) return;
    h.off("data", prima);
    nota("Prima bucată de hartă", `${ms(performance.now() - t)} de la deschiderea hărții`);
  };
  h.on("data", prima);
  gps(h);
  const ok = await desenata(h);
  nota("Hartă completă", ok ? `${ms(performance.now() - t)} (${ms(performance.now())} de la pornire)` : "nu s-a terminat în 20 s");
  spune(ok ? "Harta e pe telefon." : "Harta nu s-a desenat complet. Trimite rezultatele.");
  $("b-tur").onclick = async () => {
    $<HTMLButtonElement>("b-tur").disabled = true;
    try { await tur(h); } finally { $<HTMLButtonElement>("b-tur").disabled = false; }
  };
  if (import.meta.env.DEV || !Capacitor.isNativePlatform()) Object.assign(window, { harta: h });
}

porneste().catch((e: unknown) => spune(`Nu pot deschide harta: ${e instanceof Error ? e.message : String(e)}`));
