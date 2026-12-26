import { Marker, type ExpressionSpecification, type Map as Harta } from "maplibre-gl";
import { metri, peSegment, type Punct } from "./geo";
import lista from "./plimbari.json";

/**
 * Bucățile de traseu care se pot merge în 3D, la firul ierbii. Scena e o pagină separată, `plimbare/` (făcută din ../proba-3d), pusă într-un
 * cadru: la închidere pleacă de tot, cu memoria ei cu tot. Cele două își trimit doar metrul la care ești.
 */
export interface Plimbare { id: string; nume: string; descriere: string; lungime: number; /** Din câți în câți metri sunt punctele din `linie`. */ pas: number; periculoase: [number, number][]; linie: [lon: number, lat: number][] }
export const plimbari = lista as unknown as readonly Plimbare[];

const bucata = (p: Plimbare, de: number, la: number) => p.linie.slice(Math.floor(de / p.pas), Math.ceil(la / p.pas) + 1);
export const metriPericulosi = (p: Plimbare) => p.periculoase.reduce((s, [a, b]) => s + b - a, 0);
/** Plimbările de pe un traseu: cele care merg pe el aproape tot timpul, nu doar îl taie. */
export function pePotecaAsta(l: readonly Punct[]): Plimbare[] {
  return plimbari.filter((p) => {
    const probe = p.linie.filter((_, i) => i % 12 === 6);
    return probe.filter(([lon, lat]) => l.some((a, i) => { const b = l[i + 1]; return !!b && peSegment(lon, lat, a, b).d < 35; })).length >= probe.length * 0.8;
  });
}

/** Pe hartă: o dungă lată pe sub marcaj, coral și galbenă la zonele periculoase, ca să rămână la vedere și marcajul, și închiderea de iarnă; plus semnul „3D”. */
export function arataPlimbari(h: Harta, deschide: (p: Plimbare) => void) {
  const linie = (nr: number, c: [number, number][], rau: boolean): GeoJSON.Feature => ({ type: "Feature", properties: { nr, rau }, geometry: { type: "LineString", coordinates: c } });
  h.addSource("plimbari", { type: "geojson", data: { type: "FeatureCollection", features: plimbari.flatMap((p, nr) => [linie(nr, p.linie, false), ...p.periculoase.map(([a, b]) => linie(nr, bucata(p, a, b), true))]) } });
  const rotund = { "line-join": "round", "line-cap": "round" } as const;
  const lat = (plus: number): ExpressionSpecification => ["interpolate", ["linear"], ["zoom"], 12, 9 + plus, 16, 19 + plus];
  h.addLayer({ id: "plimbari-contur", type: "line", source: "plimbari", minzoom: 12, layout: rotund, paint: { "line-color": "#14171c", "line-width": lat(3) } }, "marcaje");
  h.addLayer({ id: "plimbari", type: "line", source: "plimbari", minzoom: 12, layout: rotund, paint: { "line-color": ["case", ["get", "rau"], "#ffc53d", "#ec6a50"], "line-width": lat(0) } }, "marcaje");
  const semne = plimbari.map((p) => {
    const b = document.createElement("button"); b.className = "semn-3d"; b.textContent = "3D"; b.setAttribute("aria-label", `${p.nume} în 3D`);
    b.addEventListener("click", (e) => { e.stopPropagation(); deschide(p); });
    return new Marker({ element: b, anchor: "bottom" }).setLngLat(p.linie[0]!).addTo(h);
  });
  const vad = () => { for (const s of semne) s.getElement().style.display = h.getZoom() < 10 ? "none" : ""; };
  h.on("zoom", vad); vad();
}

export interface Deschisa { p: Plimbare; /** Metrul la care ești. */ m: number; loc: [number, number]; cuHarta(da?: boolean): void; mergi(lon: number, lat: number): void; inchide(): void }
/** Deschide plimbarea peste hartă. `gata` se cheamă când omul vrea înapoi sau, cu `true`, când pagina nu s-a putut deschide. */
export function plimba(h: Harta, p: Plimbare, de: number, impartit: boolean, gata: (cade?: boolean) => void): Deschisa {
  const rad = document.documentElement, cadru = document.createElement("iframe"), sageata = document.createElement("div");
  cadru.id = "plimbare"; cadru.title = `${p.nume} în 3D`; cadru.src = `./plimbare/index.html?harta&traseu=${p.id}&la=${de}`;
  sageata.className = "eu sens mers";
  const eu = new Marker({ element: sageata, rotationAlignment: "map" }).setLngLat(p.linie[Math.round(de / p.pas)]!).addTo(h);
  const spune = (m: Record<string, unknown>) => cadru.contentWindow?.postMessage(m, location.origin);
  let harta = false;
  // Într-un cadru, `env(safe-area-inset-*)` e mereu 0: marginile de sub ceas și de sub bara de jos i le dă harta.
  const margini = () => {
    const s = cadru.contentDocument?.documentElement.style; if (!s) return;
    const m = getComputedStyle(cadru), sub = harta && innerHeight > innerWidth;
    s.setProperty("--sus", m.scrollPaddingTop); s.setProperty("--jos", sub ? "0px" : m.scrollPaddingBottom); s.setProperty("--stanga", m.scrollPaddingLeft);
  };
  const d: Deschisa = {
    p, m: de, loc: p.linie[Math.round(de / p.pas)]!,
    cuHarta(da = !harta) {
      harta = da; rad.classList.toggle("cu-harta", da); margini(); spune({ fel: "harta", da });
      h.resize(); if (da) h.jumpTo({ center: d.loc, zoom: 16, bearing: 0, pitch: 0, padding: { top: 0, bottom: 0, left: 0, right: 0 } });
    },
    /** Un loc de pe hartă: te duce la cel mai apropiat metru al plimbării, dacă e lângă ea. */
    mergi(lon, lat) {
      let m = -1, bun = 60;
      p.linie.forEach(([x, y], i) => { const q = metri(lon, lat, x, y); if (q < bun) { bun = q; m = i * p.pas; } });
      if (m >= 0) spune({ fel: "mergi", m });
    },
    inchide() { removeEventListener("message", asculta); removeEventListener("resize", margini); cadru.remove(); eu.remove(); rad.classList.remove("in-plimbare", "cu-harta"); h.resize(); },
  };
  function asculta(e: MessageEvent) {
    if (e.source !== cadru.contentWindow || e.origin !== location.origin) return;
    const x = e.data as { fel: string; m: number; lon: number; lat: number; spre: number };
    if (x.fel === "inchide") gata();
    else if (x.fel === "harta") d.cuHarta();
    else if (x.fel === "gata") { spune({ fel: "harta", da: harta }); cadru.focus(); }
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
