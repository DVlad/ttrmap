import { Marker, type ExpressionSpecification, type GeoJSONSource, type Map as Harta } from "maplibre-gl";
import { peSegment, type Punct } from "./geo";
import { type Plimbare, plimbari, traseul } from "./plimbari";
import { ic } from "./ui";

/**
 * Bucățile de traseu care se pot merge în 3D, la firul ierbii: ce se vede pe hartă și deschiderea. Lista și descărcarea sunt în `plimbari.ts`.
 * Scena e o pagină separată, `plimbare/` (făcută din ../proba-3d), pusă într-un cadru: la închidere pleacă de tot, cu memoria ei cu tot.
 * Pagina are doar motorul; traseul i-l dă harta. Apoi își trimit doar metrul la care ești.
 */
/** Plimbarea în sensul cerut: la întors, metrul 0 e la celălalt capăt. */
export function inSens(p: Plimbare, intors: boolean): Plimbare {
  if (!!p.intors === intors) return p;
  const L = p.lungime;
  // Un loc începe unde se termina înainte. La nume e o marjă de 6 m (vezi `numeleDe`), care trece și ea pe partea cealaltă.
  return { ...p, intors, linie: [...p.linie].reverse(), periculoase: p.periculoase.map(([a, b]): [number, number] => [L - b, L - a]).reverse(), locuri: p.locuri.map((x, i) => ({ nume: x.nume, s: i + 1 < p.locuri.length ? L - p.locuri[i + 1]!.s + 13 : 0 })).reverse() };
}
const bucata = (p: Plimbare, de: number, la: number) => p.linie.slice(Math.floor(de / p.pas), Math.ceil(la / p.pas) + 1);
/** Unde vine pe hartă un metru al plimbării. */
export function loculDe(p: Plimbare, m: number): [lon: number, lat: number] {
  const i = Math.min(p.linie.length - 2, Math.floor(m / p.pas)), [a, b] = [p.linie[i]!, p.linie[i + 1]!], t = m / p.pas - i;
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}
/** Metrul plimbării cel mai apropiat de un loc de pe hartă și la ce distanță e. */
export function metrulDe(p: Plimbare, lon: number, lat: number): { m: number; d: number } {
  let bun = { m: 0, d: Infinity };
  const pct = ([x, y]: [number, number]) => ({ lon: x, lat: y }) as Punct;
  for (let i = 0; i + 1 < p.linie.length; i++) { const { t, d } = peSegment(lon, lat, pct(p.linie[i]!), pct(p.linie[i + 1]!)); if (d < bun.d) bun = { m: Math.round((i + t) * p.pas), d }; }
  return bun;
}
/** 1.234 m, la fel ca în pagina 3D. */
export const cuM = (m: number) => `${m < 1000 ? m : `${Math.floor(m / 1000)}.${String(m % 1000).padStart(3, "0")}`} m`;
/** De la ultimii metri nu mai ai unde merge. */
export const ultimulStart = (p: Plimbare) => p.lungime - 10;
/** Cum se cheamă locul de la un metru, la fel ca în pagina 3D. */
export const numeleDe = (p: Plimbare, m: number) => p.locuri.filter((x) => m >= x.s - 6).at(-1)?.nume ?? "";
export const ePericulos = (p: Plimbare, m: number) => p.periculoase.some(([a, b]) => m >= a && m <= b);
/** Bara glisorului: aceleași culori ca pe hartă. */
export const culorile = (p: Plimbare) => { const max = ultimulStart(p), la = (m: number) => `${Math.min(100, (m / max) * 100).toFixed(1)}%`; return !p.periculoase.length ? "linear-gradient(#ec6a50, #ec6a50)" : `linear-gradient(90deg, ${p.periculoase.map(([a, b]) => `#ec6a50 ${la(a)}, #ffc53d ${la(a)} ${la(b)}, #ec6a50 ${la(b)}`).join(", ")})`; };

/** Semnul de start: îl tragi pe hartă și alunecă pe traseu. */
export function semnStart(h: Harta, p: Plimbare, schimba: (m: number) => void) {
  const e = document.createElement("div"); e.className = "semn-3d start-3d";
  const s = new Marker({ element: e, anchor: "bottom", draggable: true }).setLngLat(p.linie[0]!).addTo(h);
  const pune = (m: number) => { e.textContent = `Start ${cuM(m)}`; s.setLngLat(loculDe(p, m)); };
  s.on("drag", () => { const q = s.getLngLat(), m = Math.min(ultimulStart(p), metrulDe(p, q.lng, q.lat).m); pune(m); schimba(m); });
  document.documentElement.classList.add("alege-start");
  return { p, pune, scoate() { s.remove(); document.documentElement.classList.remove("alege-start"); } };
}

export const metriPericulosi = (p: Plimbare) => p.periculoase.reduce((s, [a, b]) => s + b - a, 0);
/** Plimbările de pe un traseu: cele care merg pe el aproape tot timpul, nu doar îl taie. */
export function pePotecaAsta(l: readonly Punct[]): Plimbare[] {
  return plimbari().filter((p) => {
    // Cele mai multe plimbări sunt în altă parte: după a cincea parte de probe picate, restul nu se mai caută.
    const probe = p.linie.filter((_, i) => i % 12 === 6); let pot = probe.length * 0.2;
    return probe.every(([lon, lat]) => l.some((a, i) => { const b = l[i + 1]; return !!b && peSegment(lon, lat, a, b).d < 35; }) || --pot >= 0);
  });
}

/**
 * Pe hartă: semnul „3D” și o dungă lată pe sub marcaj, coral și galbenă la zonele periculoase, la toate plimbările, și la cele nedescărcate.
 * Dunga e mai lată decât linia potecilor închise, ca să se vadă amândouă. `inchis`: poteca e închisă azi, deci semnul are și un triunghi.
 * `arata` se cheamă la orice schimbare a listei sau a închiderilor.
 */
export function arataPlimbari(h: Harta, deschide: (p: Plimbare) => void) {
  const linie = (id: string, c: [number, number][], rau: boolean): GeoJSON.Feature => ({ type: "Feature", properties: { id, rau }, geometry: { type: "LineString", coordinates: c } });
  h.addSource("plimbari", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
  const rotund = { "line-join": "round", "line-cap": "round" } as const;
  const lat = (plus: number): ExpressionSpecification => ["interpolate", ["linear"], ["zoom"], 10, 9 + plus, 12, 13 + plus, 16, 22 + plus];
  h.addLayer({ id: "plimbari-contur", type: "line", source: "plimbari", minzoom: 10, layout: rotund, paint: { "line-color": "#14171c", "line-width": lat(3) } }, "marcaje");
  h.addLayer({ id: "plimbari", type: "line", source: "plimbari", minzoom: 10, layout: rotund, paint: { "line-color": ["case", ["get", "rau"], "#ffc53d", "#ec6a50"], "line-width": lat(0) } }, "marcaje");
  let semne: Marker[] = [], desenat = "";
  const vad = () => { for (const s of semne) s.getElement().style.display = h.getZoom() < 10 ? "none" : ""; };
  h.on("zoom", vad);
  return {
    arata(laIndemana: (p: Plimbare) => boolean, inchis: (p: Plimbare) => boolean, aleasa = "") {
      const toate = plimbari(), cheie = JSON.stringify([aleasa, ...toate.map((p) => [p.id, p.fisier.sha256, laIndemana(p), inchis(p)])]);
      if (cheie === desenat) return;
      desenat = cheie;
      // Fără harta lumii, harta e ținută pe România (harta.ts). Un traseu din altă țară trebuie totuși să se vadă, fie și fără hartă sub el.
      const tine = h.getMaxBounds();
      if (tine && toate.some((p) => (laIndemana(p) || p.id === aleasa) && !tine.contains(p.linie[0]!))) { h.setMaxBounds(null); h.setMinZoom(2); }
      h.getSource<GeoJSONSource>("plimbari")!.setData({ type: "FeatureCollection", features: toate.flatMap((p) => [linie(p.id, p.linie, false), ...p.periculoase.map(([a, b]) => linie(p.id, bucata(p, a, b), true))]) });
      for (const s of semne) s.remove();
      semne = toate.map((p) => {
        const b = document.createElement("button"), are = laIndemana(p), nu = inchis(p); b.className = `semn-3d${are ? "" : " de-luat"}${nu ? " inchis" : ""}`; b.innerHTML = `${nu ? ic("atentie") : ""}3D${are ? "" : ic("jos")}`; b.setAttribute("aria-label", `${p.nume} în 3D${are ? "" : ", de descărcat"}${nu ? ", potecă închisă acum" : ""}`);
        b.addEventListener("click", (e) => { e.stopPropagation(); deschide(p); });
        return new Marker({ element: b, anchor: "bottom" }).setLngLat(p.linie[0]!).addTo(h);
      });
      vad();
    },
  };
}

export interface Deschisa { /** În sensul în care mergi acum. */ p: Plimbare; /** Metrul la care ești. */ m: number; loc: [number, number]; cuHarta(da?: boolean): void; mergi(lon: number, lat: number): void; inchide(): void }
/** Deschide plimbarea peste hartă. `gata` se cheamă când omul vrea înapoi sau, cu `true`, când pagina sau traseul nu s-au putut deschide. `film`: linkul spre video, null dacă omul nu are voie să îl vadă. */
export function plimba(h: Harta, p: Plimbare, de: number, impartit: boolean, film: () => Promise<string | null>, gata: (cade?: boolean) => void): Deschisa {
  const rad = document.documentElement, cadru = document.createElement("iframe"), sageata = document.createElement("div");
  cadru.id = "plimbare"; cadru.title = `${p.nume} în 3D`; cadru.src = `./plimbare/index.html?harta&traseu=${p.id}&la=${de}${p.intors ? "&intors" : ""}`;
  sageata.className = "eu sens mers";
  const eu = new Marker({ element: sageata, rotationAlignment: "map" }).setLngLat(loculDe(p, de)).addTo(h);
  const spune = (m: Record<string, unknown>) => cadru.contentWindow?.postMessage(m, location.origin);
  let harta = false;
  // Într-un cadru, `env(safe-area-inset-*)` e mereu 0: marginile de sub ceas și de sub bara de jos i le dă harta.
  const margini = () => {
    const s = cadru.contentDocument?.documentElement.style; if (!s) return;
    const m = getComputedStyle(cadru), sub = harta && innerHeight > innerWidth;
    s.setProperty("--sus", m.scrollPaddingTop); s.setProperty("--jos", sub ? "0px" : m.scrollPaddingBottom); s.setProperty("--stanga", m.scrollPaddingLeft);
  };
  const d: Deschisa = {
    p, m: de, loc: loculDe(p, de),
    cuHarta(da = !harta) {
      harta = da; rad.classList.toggle("cu-harta", da); margini(); spune({ fel: "harta", da });
      h.resize(); if (da) h.jumpTo({ center: d.loc, zoom: 16, bearing: 0, pitch: 0, padding: { top: 0, bottom: 0, left: 0, right: 0 } });
    },
    /** Un loc de pe hartă: te duce la cel mai apropiat metru al plimbării, dacă e lângă ea. */
    mergi(lon, lat) {
      const { m, d: departe } = metrulDe(d.p, lon, lat);
      if (departe < 60) spune({ fel: "mergi", m });
    },
    inchide() { removeEventListener("message", asculta); removeEventListener("resize", margini); cadru.remove(); eu.remove(); rad.classList.remove("in-plimbare", "cu-harta"); h.resize(); },
  };
  function asculta(e: MessageEvent) {
    if (e.source !== cadru.contentWindow || e.origin !== location.origin) return;
    const x = e.data as { fel: string; m: number; lon: number; lat: number; spre: number; intors: boolean };
    if (x.fel === "vreau") traseul(p).then((t) => spune({ fel: "traseu", traseu: t }), () => { if (cadru.isConnected) gata(true); });
    else if (x.fel === "inchide") gata();
    else if (x.fel === "harta") d.cuHarta();
    else if (x.fel === "gata") { spune({ fel: "harta", da: harta }); cadru.focus(); void film().then((video) => { if (video) spune({ fel: "film", video }); }); }
    else if (x.fel === "sens") d.p = inSens(d.p, x.intors);
    else if (x.fel === "loc") {
      d.m = x.m; d.loc = [x.lon, x.lat]; eu.setLngLat(d.loc).setRotation(x.spre);
      if (!harta) return;
      // Harta te ține în partea din mijloc, fără să se miște la fiecare pas.
      const q = h.project(d.loc), c = h.getCanvas(), l = c.clientWidth, i = c.clientHeight;
      if (!h.isMoving() && (q.x < l * 0.25 || q.x > l * 0.75 || q.y < i * 0.25 || q.y > i * 0.75)) h.easeTo({ center: d.loc, duration: 700 });
    }
  }
  addEventListener("message", asculta);
  // Pe site, fără internet, în cadru ar rămâne pagina de eroare a browserului, fără niciun buton de întoarcere.
  cadru.addEventListener("load", () => { if (!cadru.contentDocument?.querySelector("#inapoi")) gata(true); else margini(); });
  addEventListener("resize", margini);
  document.body.append(cadru); rad.classList.add("in-plimbare"); d.cuHarta(impartit);
  return d;
}
