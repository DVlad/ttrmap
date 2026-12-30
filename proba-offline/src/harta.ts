import type { Punct } from "./geo";
import * as maplibregl from "maplibre-gl";
import type { ExpressionSpecification, StyleSpecification } from "maplibre-gl";
import contour from "maplibre-contour";
import { PMTiles, type Source } from "pmtiles";
import "maplibre-gl/dist/maplibre-gl.css";
import { imagine, type Marcaje } from "./marcaje";
import { desenPuncte, FELURI, imaginePunct, type Fel, type PunctMunte } from "./puncte";
import { alb3d, tileZapada } from "./zapada";
import { areLumea, BAZA_LUMII, doarDePeNet, FARA_SEMNAL, laIndemana, masive, peTelefon, sursa, type Masiv, type Metoda } from "./pachet";

/** Harta țării, la zoom mic. Peste ea vin masivele de pe telefon. */
const BAZA = "romania.pmtiles";
const ZOOM_BAZA = 7;
/** Harta lumii are mai puțin detaliu decât a țării: altfel ar fi cât câteva masive. */
const ZOOM_LUME = 5;
export const BALEA: [number, number] = [24.6168, 45.604];

maplibregl.setWorkerUrl(new URL("./maplibre/maplibre-gl-worker.mjs", document.baseURI).href);

// Straturile și câmpurile sunt cele din schema Protomaps, de unde vine harta de bază a probei.
const drum: ExpressionSpecification = ["match", ["get", "kind"], ["highway", "major_road", "minor_road"], true, false];
const mare: ExpressionSpecification = ["match", ["get", "kind"], ["highway", "major_road"], true, false];
const poteca: ExpressionSpecification = ["match", ["get", "kind_detail"], ["path", "footway", "steps", "bridleway"], true, false];
/** Hărțile descărcate înainte de fișierele cu puncte au cabanele doar în tile-uri. */
const reper = (cuCabane: boolean): ExpressionSpecification => ["match", ["get", "kind"], ["peak", ...(cuCabane ? ["alpine_hut", "wilderness_hut", "shelter", "chalet"] : [])], true, false];

const GOL: GeoJSON.FeatureCollection = { type: "FeatureCollection", features: [] };
const linieGroasa: ExpressionSpecification = ["interpolate", ["linear"], ["zoom"], 9, 4, 14, 7];
/** Traseul ales. Nicio potecă marcată nu are culoarea asta, deci nu se confundă cu banda albastră sau roșie de sub el. */
export const CULOARE_TRASEU = "#d6127c";
const latime = (z9: number, z14: number): ExpressionSpecification => ["interpolate", ["linear"], ["zoom"], 9, z9, 14, z14];

/** Marginile masivelor, ca să se vadă de departe unde e harta detaliată și unde se poate aduce. */
const contururi = (): GeoJSON.FeatureCollection => ({
  type: "FeatureCollection",
  features: masive().map(({ id, nume, bbox: [v, s, e, n] }) => ({
    type: "Feature", properties: { nume, are: peTelefon(id), net: doarDePeNet(id) }, geometry: { type: "Polygon", coordinates: [[[v, s], [e, s], [e, n], [v, n], [v, s]]] },
  })),
});

function stil(curbeUrl: string | null, marcaje: GeoJSON.FeatureCollection, puncte: GeoJSON.FeatureCollection, cuCabane: boolean): StyleSpecification {
  const h = { source: "harta" } as const;
  const font = { "text-font": ["Roboto", "Noto Sans", "sans-serif"] };
  const halo = { "text-halo-color": "#fbf8ee", "text-halo-width": 1.4 };
  return {
    version: 8,
    // Fără `glyphs`: textul se desenează cu fontul telefonului, deci nu livrăm fonturi.
    sources: {
      harta: { type: "vector", tiles: ["harta://{z}/{x}/{y}"], maxzoom: 14, sparse: true },
      marcaje: { type: "geojson", data: marcaje, tolerance: 0.2 },
      puncte: { type: "geojson", data: puncte },
      masive: { type: "geojson", data: contururi() },
      traseu: { type: "geojson", data: GOL }, urma: { type: "geojson", data: GOL }, cursor: { type: "geojson", data: GOL },
      relief: { type: "raster-dem", tiles: ["relief://{z}/{x}/{y}"], encoding: "terrarium", tileSize: 512, minzoom: 8, maxzoom: 11 },
      ...(curbeUrl ? { curbe: { type: "vector" as const, tiles: [curbeUrl], minzoom: 11, maxzoom: 14 } } : {}),
    },
    layers: [
      { id: "fond", type: "background", paint: { "background-color": "#f2ecd9" } },
      { id: "teren", type: "fill", ...h, "source-layer": "landuse", filter: ["match", ["get", "kind"], ["forest", "wood", "scrub", "grassland", "meadow", "grass", "bare_rock", "scree", "residential"], true, false], paint: { "fill-antialias": false, "fill-color": ["match", ["get", "kind"], ["forest", "wood"], "#c6d6a8", "scrub", "#d5ddb2", ["bare_rock", "scree"], "#ddd8cc", "residential", "#e3dacb", "#e6e8c4"] } },
      { id: "umbre", type: "hillshade", source: "relief", paint: { "hillshade-exaggeration": 0.45, "hillshade-shadow-color": "#4b4436", "hillshade-highlight-color": "#fffdf5", "hillshade-accent-color": "#6b6350" } },
      ...(curbeUrl ? [
        { id: "curbe", type: "line" as const, source: "curbe", "source-layer": "curbe", paint: { "line-color": "#8d6b3d", "line-opacity": 0.45, "line-width": ["match", ["get", "level"], 1, 1.1, 0.5] as ExpressionSpecification } },
        { id: "curbe-nume", type: "symbol" as const, source: "curbe", "source-layer": "curbe", minzoom: 13, filter: [">", ["get", "level"], 0] as ExpressionSpecification, layout: { ...font, "symbol-placement": "line" as const, "text-size": 10, "text-field": ["to-string", ["get", "ele"]] as ExpressionSpecification }, paint: { "text-color": "#7a5a30", ...halo } },
      ] : []),
      { id: "apa", type: "fill", ...h, "source-layer": "water", filter: ["==", ["geometry-type"], "Polygon"], paint: { "fill-color": "#8fbbd9" } },
      { id: "curs-apa", type: "line", ...h, "source-layer": "water", filter: ["match", ["get", "kind"], ["river", "stream", "canal"], true, false], paint: { "line-color": "#6ea3c8", "line-width": ["match", ["get", "kind"], "river", 1.8, 0.8] } },
      { id: "drum-contur", type: "line", ...h, "source-layer": "roads", filter: drum, layout: { "line-cap": "round" }, paint: { "line-color": "#a08a63", "line-width": ["interpolate", ["linear"], ["zoom"], 9, ["case", mare, 2.4, 0.8], 15, ["case", mare, 9, 6]] } },
      { id: "drum", type: "line", ...h, "source-layer": "roads", filter: drum, layout: { "line-cap": "round" }, paint: { "line-color": ["case", mare, "#f3cf84", "#fffaf0"], "line-width": ["interpolate", ["linear"], ["zoom"], 9, ["case", mare, 1.4, 0.4], 15, ["case", mare, 7, 4.4]] } },
      { id: "forestier", type: "line", ...h, "source-layer": "roads", filter: ["==", ["get", "kind_detail"], "track"], paint: { "line-color": "#8b7650", "line-width": 1.2, "line-dasharray": [5, 2] } },
      { id: "poteca-contur", type: "line", ...h, "source-layer": "roads", filter: poteca, paint: { "line-color": "#fffdf5", "line-opacity": 0.8, "line-width": 4 } },
      { id: "poteca", type: "line", ...h, "source-layer": "roads", filter: poteca, paint: { "line-color": "#a8431f", "line-width": 1.8, "line-dasharray": [3, 1.2] } },
      { id: "marcaje", type: "line", source: "marcaje", filter: ["has", "culoare"], minzoom: 10, layout: { "line-join": "round" }, paint: { "line-color": ["get", "culoare"], "line-opacity": 0.85, "line-width": ["interpolate", ["linear"], ["zoom"], 10, 1.2, 14, 2.6], "line-offset": ["interpolate", ["linear"], ["zoom"], 10, ["*", ["get", "loc"], 1.2], 14, ["*", ["get", "loc"], 3]] } },
      { id: "masive", type: "line", source: "masive", maxzoom: 10.5, filter: ["!", ["get", "net"]], paint: { "line-color": ["case", ["get", "are"], "#2f6b3a", "#8a8577"], "line-width": ["case", ["get", "are"], 1.8, 1], "line-opacity": ["case", ["get", "are"], 1, 0.6], "line-dasharray": [3, 2] } },
      { id: "traseu-umbra", type: "line", source: "traseu", layout: { "line-join": "round", "line-cap": "round" }, paint: { "line-color": "#15181c", "line-opacity": 0.45, "line-blur": 2, "line-width": latime(9, 16) } },
      { id: "traseu-contur", type: "line", source: "traseu", layout: { "line-join": "round", "line-cap": "round" }, paint: { "line-color": "#fff", "line-width": latime(7, 12) } },
      { id: "traseu", type: "line", source: "traseu", layout: { "line-join": "round", "line-cap": "round" }, paint: { "line-color": ["coalesce", ["get", "culoare"], CULOARE_TRASEU], "line-width": linieGroasa } },
      { id: "traseu-inchis", type: "line", source: "traseu", filter: ["has", "inchis"], layout: { "line-join": "round" }, paint: { "line-color": "#14171c", "line-width": latime(3, 6), "line-dasharray": [1.2, 1.2] } },
      { id: "traseu-sens", type: "symbol", source: "traseu", filter: ["!", ["has", "culoare"]], minzoom: 11, layout: { "symbol-placement": "line", "symbol-spacing": 90, "icon-image": "sens", "icon-allow-overlap": true, "icon-ignore-placement": true, "icon-padding": 0 } },
      { id: "urma", type: "line", source: "urma", layout: { "line-join": "round" }, paint: { "line-color": "#15181c", "line-width": 2.5 } },
      { id: "semne", type: "symbol", source: "marcaje", filter: ["has", "semne"], minzoom: 12, layout: { "symbol-placement": "line", "symbol-spacing": 170, "icon-image": ["get", "semne"], "icon-rotation-alignment": "viewport", "icon-pitch-alignment": "viewport", "icon-size": ["interpolate", ["linear"], ["zoom"], 12, 0.75, 15, 1] } },
      { id: "nume-apa", type: "symbol", ...h, "source-layer": "water", filter: ["all", ["has", "name"], ["==", ["geometry-type"], "Point"]], layout: { ...font, "text-field": ["get", "name"], "text-size": 11 }, paint: { "text-color": "#1f5c88", ...halo } },
      { id: "reper-punct", type: "circle", ...h, "source-layer": "pois", filter: reper(cuCabane), paint: { "circle-radius": ["match", ["get", "kind"], "peak", 3, 5], "circle-color": ["match", ["get", "kind"], "peak", "#3a3428", "#b3471f"], "circle-stroke-color": "#fffdf5", "circle-stroke-width": 1.5 } },
      { id: "reper", type: "symbol", ...h, "source-layer": "pois", filter: reper(cuCabane), layout: { ...font, "text-field": ["case", ["has", "elevation"], ["concat", ["coalesce", ["get", "name"], ""], "\n", ["to-string", ["get", "elevation"]], " m"], ["coalesce", ["get", "name"], ""]], "text-size": 11.5, "text-anchor": "top", "text-offset": [0, 0.6], "symbol-sort-key": ["-", 0, ["coalesce", ["get", "elevation"], 0]] }, paint: { "text-color": "#2a261e", ...halo } },
      ...(["izvoare", "puncte"] as const).map((id) => ({
        id, type: "symbol" as const, source: "puncte", minzoom: id === "puncte" ? 10.5 : 12.5, filter: [id === "puncte" ? "!=" : "==", ["get", "fel"], "izvor"] as ExpressionSpecification,
        layout: { ...font, "icon-image": ["get", "semn"] as ExpressionSpecification, "icon-size": ["interpolate", ["linear"], ["zoom"], 11, 0.7, 14, 1] as ExpressionSpecification, "icon-allow-overlap": true, "text-field": ["step", ["zoom"], "", id === "puncte" ? 12 : 14, ["get", "scris"]] as ExpressionSpecification, "text-size": 11.5, "text-anchor": "top" as const, "text-offset": [0, 1.1] as [number, number], "text-optional": true, "symbol-sort-key": ["get", "rang"] as ExpressionSpecification },
        paint: { "text-color": id === "puncte" ? "#2a261e" : "#1f5c88", ...halo },
      })),
      { id: "cursor", type: "circle", source: "cursor", paint: { "circle-radius": ["case", ["has", "inel"], 17, 7], "circle-opacity": ["case", ["has", "inel"], 0, 1], "circle-color": "#15181c", "circle-stroke-color": ["case", ["has", "inel"], "#15181c", "#fff"], "circle-stroke-width": 3 } },
      { id: "localitate", type: "symbol", ...h, "source-layer": "places", filter: ["==", ["get", "kind"], "locality"], layout: { ...font, "text-field": ["get", "name"], "text-size": 13 }, paint: { "text-color": "#2a261e", ...halo } },
      { id: "masive-nume", type: "symbol", source: "masive", maxzoom: 9.5, layout: { ...font, "text-field": ["get", "nume"], "text-size": ["interpolate", ["linear"], ["zoom"], 6, 11, 8, 14], "text-padding": 1, "symbol-sort-key": ["case", ["get", "are"], 0, 1] }, paint: { "text-color": ["case", ["get", "are"], "#1f5229", "#5f5b50"], ...halo, "text-halo-width": 2 } },
    ],
  };
}

/** Altitudinea din relieful de pe telefon, în metri. NaN în afara hărții. */
export let altitudine: (lon: number, lat: number) => Promise<number> = async () => NaN;

const lonTile = (x: number, z: number) => (x / 2 ** z) * 360 - 180;
const latTile = (y: number, z: number) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / 2 ** z))) * 180) / Math.PI;

/** PMTiles ține minte și o citire căzută, așa că după o pană de internet masivul ar rămâne gol. La eroare, arhiva se deschide din nou. */
function arhiva(deschide: () => Source | string) {
  let a = new PMTiles(deschide());
  return {
    async getZxy(z: number, x: number, y: number) {
      const cu = a;
      try { return await cu.getZxy(z, x, y); } catch (e) {
        if (a === cu) a = new PMTiles(deschide());
        throw e instanceof TypeError ? new Error(FARA_SEMNAL) : e;
      }
    },
  };
}

/** Toată harta stă aici: primește un element, întoarce harta. Nu știe nimic despre restul aplicației. */
export function monteaza(el: HTMLElement, opt: { metoda: Metoda; marcaje: Marcaje; puncte: readonly PunctMunte[]; /** Cabanele se iau din tile-uri: un masiv de pe telefon nu are încă fișierul cu puncte. */ cuCabane: boolean; curbe: boolean; centru: [number, number]; zoom: number; /** De unde vin hărțile, dacă nu de pe telefon. */ din?: { /** Harta lumii e pe server. */ lume?: boolean; masive: readonly Masiv[]; fisier: (nume: string) => Source | string } }): maplibregl.Map {
  const fisier = opt.din?.fisier ?? ((nume: string) => sursa(opt.metoda, nume)), baza = new PMTiles(fisier(BAZA)), lume = (opt.din ? opt.din.lume : areLumea()) ? new PMTiles(fisier(BAZA_LUMII)) : null;
  const pachete = (opt.din?.masive ?? laIndemana()).map((m) => ({
    bbox: m.bbox, harta: arhiva(() => fisier(`${m.id}-harta.pmtiles`)), relief: arhiva(() => fisier(`${m.id}-relief.pmtiles`)),
  }));
  /** O tile e aceeași în orice pachet care o are, deci o luăm din primul. Tilele de la margine sunt întregi. */
  async function tile(ce: "harta" | "relief", z: number, x: number, y: number): Promise<ArrayBuffer> {
    if (ce === "harta" && z <= ZOOM_BAZA) {
      const t = await baza.getZxy(z, x, y) ?? (z <= ZOOM_LUME ? await lume?.getZxy(z, x, y) : undefined);
      if (t) return t.data;
    }
    {
      const vest = lonTile(x, z), est = lonTile(x + 1, z), nord = latTile(y, z), sud = latTile(y + 1, z);
      for (const p of pachete) {
        if (p.bbox[0] > est || p.bbox[2] < vest || p.bbox[1] > nord || p.bbox[3] < sud) continue;
        const t = await p[ce].getZxy(z, x, y);
        if (t) return t.data;
      }
    }
    // Forma acestei erori e cea după care și MapLibre, și curbele recunosc o tile lipsă. Cu `sparse`, MapLibre pune atunci harta țării, mărită.
    throw Object.assign(new Error("Bad response: 404"), { status: 404 });
  }
  const zxy = (url: string) => url.split("/").slice(-3).map(Number) as [number, number, number];
  for (const ce of ["harta", "relief"] as const) maplibregl.addProtocol(ce, async ({ url }) => ({ data: await tile(ce, ...zxy(url)) }));

  maplibregl.addProtocol("zapada", ({ url }) => tileZapada(url));

  let curbeUrl: string | null = null;
  // Curbele se calculează pe telefon, din același relief care dă umbrele. Nu ocupă loc în pachet.
  const demManager = new contour.LocalDemManager({
    demUrlPattern: "relief/{z}/{x}/{y}", cacheSize: 40, encoding: "terrarium", minzoom: 8, maxzoom: 11, sparse: true, timeoutMs: 15000,
    getTile: async (url: string) => ({ data: new Blob([await tile("relief", ...zxy(url))], { type: "image/webp" }) }),
  });
  altitudine = async (lon, lat) => {
    const n = 2 ** 11, x = ((lon + 180) / 360) * n, r = (lat * Math.PI) / 180;
    const y = ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * n;
    try {
      const t = await demManager.fetchAndParseTile(11, Math.floor(x), Math.floor(y), new AbortController());
      const px = Math.min(t.width - 1, Math.floor((x % 1) * t.width)), py = Math.min(t.height - 1, Math.floor((y % 1) * t.height));
      return t.data[py * t.width + px] ?? NaN;
    } catch { return NaN; }
  };
  if (opt.curbe) {
    maplibregl.addProtocol("curbe", async (cerere, anulare) => {
      const [z, x, y] = zxy(cerere.url);
      const { arrayBuffer } = await demManager.fetchContourTile(z, x, y, {
        levels: z >= 13 ? [20, 100] : [100, 500], contourLayer: "curbe", elevationKey: "ele", levelKey: "level", overzoom: 1,
      }, anulare);
      return { data: arrayBuffer };
    });
    curbeUrl = "curbe://{z}/{x}/{y}";
  }

  const desen = opt.marcaje.desen();
  const h = new maplibregl.Map({
    container: el, style: stil(curbeUrl, desen.linii, desenPuncte(opt.puncte), opt.cuCabane), center: opt.centru, zoom: opt.zoom, minZoom: lume ? 2 : 5.5, maxZoom: 17,
    // Fără harta lumii, în afara României n-ar fi decât un fond gol.
    ...(lume ? {} : { maxBounds: [[19.2, 42.8], [30.8, 49]] as [[number, number], [number, number]] }),
    attributionControl: false, dragRotate: true, fadeDuration: 100, clickTolerance: 8,
  });
  h.addControl(new maplibregl.ScaleControl({ maxWidth: 110 }), "bottom-left");
  h.on("error", tineCazute);
  h.once("style.load", () => {
    h.addImage("sens", sageata(), { pixelRatio: 2 });
    for (const s of desen.semne) h.addImage(s, imagine(s.split("+")), { pixelRatio: 2 });
    for (const f of Object.keys(FELURI) as Fel[]) for (const stricat of [false, true]) h.addImage(`${f}${stricat ? "-stricat" : ""}`, imaginePunct(f, stricat), { pixelRatio: 2 });
  });
  return h;
}

/** De câte ori sunt munții mai înalți în 3D decât în realitate: la scara ei, pe un ecran mic, creasta pare turtită. */
export const INALTARE = 1.3;
/** Relieful în 3D, din aceleași fișiere ca umbrele, deci și fără internet. Sursa e separată, cum cere MapLibre, și există doar cât se vede. */
export function relief3d(h: maplibregl.Map, da: boolean) {
  if (da === !!h.getTerrain()) return;
  if (da) {
    h.addSource("relief3d", h.getStyle().sources.relief!);
    h.setMaxPitch(75);
    h.setSky({ "sky-color": "#7fb0d6", "horizon-color": "#e6eef2", "fog-color": "#e9ebe2", "fog-ground-blend": 0.6, "horizon-fog-blend": 0.6, "sky-horizon-blend": 0.7, "atmosphere-blend": 0 });
    h.setTerrain({ source: "relief3d", exaggeration: INALTARE });
  } else {
    h.setTerrain(null); h.removeSource("relief3d");
    if (h.getPitch() > 60) h.setPitch(60);
    h.setMaxPitch(60);
  }
  alb3d(h, da);
}

/** Vârful de săgeată de pe traseu: arată încotro mergi. */
function sageata(): ImageData {
  const c = document.createElement("canvas"); c.width = c.height = 22;
  const g = c.getContext("2d")!;
  g.strokeStyle = "#fff"; g.lineWidth = 3.5; g.lineCap = g.lineJoin = "round"; g.stroke(new Path2D("M8 4.500l6.500 6.500L8 17.500"));
  return g.getImageData(0, 0, 22, 22);
}

/** Potecile închise azi, peste marcaje și sub traseul ales. */
export function arataInchise(h: maplibregl.Map, linii: readonly { puncte: readonly Punct[]; date: { nume: string } }[]) {
  const date: GeoJSON.FeatureCollection = { type: "FeatureCollection", features: linii.map((l) => ({ type: "Feature", properties: { nume: l.date.nume }, geometry: { type: "LineString", coordinates: l.puncte.map((p) => [p.lon, p.lat]) } })) };
  const s = h.getSource("inchise") as maplibregl.GeoJSONSource | undefined;
  if (s) { s.setData(date); return; }
  h.addSource("inchise", { type: "geojson", data: date });
  h.addLayer({ id: "inchise-contur", type: "line", source: "inchise", minzoom: 10, layout: { "line-join": "round" }, paint: { "line-color": "#fff", "line-width": 7, "line-opacity": 0.9 } }, "traseu-contur");
  h.addLayer({ id: "inchise", type: "line", source: "inchise", minzoom: 10, layout: { "line-join": "round" }, paint: { "line-color": "#14171c", "line-width": 4, "line-dasharray": [1.2, 1.2] } }, "traseu-contur");
}

/** A venit lista unei țări: se văd și marginile bucăților ei. */
export const arataMasive = (h: maplibregl.Map) => (h.getSource("masive") as maplibregl.GeoJSONSource | undefined)?.setData(contururi());

/** Bucățile care nu au putut veni, pe surse. Se cer din nou cu numele lor: fără nume, MapLibre le lasă pe cele căzute să aștepte la nesfârșit. */
const cazute = new Map<string, { z: number; x: number; y: number }[]>();
function tineCazute(e: maplibregl.ErrorEvent & { sourceId?: string; tile?: maplibregl.Tile }) {
  if (!e.sourceId || !e.tile || !e.error.message.includes(FARA_SEMNAL)) return;
  const l = cazute.get(e.sourceId) ?? []; if (!l.length) cazute.set(e.sourceId, l);
  const { z, x, y } = e.tile.tileID.canonical; l.push({ z, x, y });
}
/** A revenit internetul. */
export function reiaHarta(h: maplibregl.Map) {
  const l = [...cazute]; cazute.clear();
  for (const [s, ce] of l) if (h.getSource(s)) h.refreshTiles(s, ce);
}
/** Au venit marcaje noi de pe site: liniile și semnele lor. */
export function arataMarcaje(h: maplibregl.Map, m: Marcaje) {
  const d = m.desen();
  for (const s of d.semne) if (!h.hasImage(s)) h.addImage(s, imagine(s.split("+")), { pixelRatio: 2 });
  (h.getSource("marcaje") as maplibregl.GeoJSONSource).setData(d.linii);
}
export const arataPuncte = (h: maplibregl.Map, l: readonly PunctMunte[]) => (h.getSource("puncte") as maplibregl.GeoJSONSource).setData(desenPuncte(l));

/** Cu un traseu ales, celelalte marcaje se estompează, ca să se vadă care e al tău. */
export function estompeaza(h: maplibregl.Map, da: boolean) {
  h.setPaintProperty("marcaje", "line-opacity", da ? 0.4 : 0.85);
  h.setPaintProperty("semne", "icon-opacity", da ? 0.6 : 1);
}

export function deseneaza(h: maplibregl.Map, strat: "traseu" | "urma" | "cursor", f: GeoJSON.Feature[]) {
  (h.getSource(strat) as maplibregl.GeoJSONSource | undefined)?.setData({ type: "FeatureCollection", features: f });
}
