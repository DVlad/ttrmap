import * as maplibregl from "maplibre-gl";
import type { ExpressionSpecification, StyleSpecification } from "maplibre-gl";
import contour from "maplibre-contour";
import { PMTiles, Protocol } from "pmtiles";
import "maplibre-gl/dist/maplibre-gl.css";
import { sursa, type Metoda } from "./pachet";

const HARTA = "fagaras-harta.pmtiles";
const RELIEF = "fagaras-relief.pmtiles";
export const LIMITE: [number, number, number, number] = [24.2, 45.3, 25.0, 45.75];
export const BALEA: [number, number] = [24.6168, 45.604];

maplibregl.setWorkerUrl(new URL("./maplibre/maplibre-gl-worker.mjs", document.baseURI).href);

// Straturile și câmpurile sunt cele din schema Protomaps, de unde vine harta de bază a probei.
const drum: ExpressionSpecification = ["match", ["get", "kind"], ["highway", "major_road", "minor_road"], true, false];
const mare: ExpressionSpecification = ["match", ["get", "kind"], ["highway", "major_road"], true, false];
const poteca: ExpressionSpecification = ["match", ["get", "kind_detail"], ["path", "footway", "steps", "bridleway"], true, false];
const reper: ExpressionSpecification = ["match", ["get", "kind"], ["peak", "alpine_hut", "wilderness_hut", "shelter", "chalet"], true, false];

const GOL: GeoJSON.FeatureCollection = { type: "FeatureCollection", features: [] };
const linieGroasa: ExpressionSpecification = ["interpolate", ["linear"], ["zoom"], 9, 3, 14, 6];

function stil(curbeUrl: string | null): StyleSpecification {
  const h = { source: "harta" } as const;
  const font = { "text-font": ["Roboto", "Noto Sans", "sans-serif"] };
  const halo = { "text-halo-color": "#fbf8ee", "text-halo-width": 1.4 };
  return {
    version: 8,
    // Fără `glyphs`: textul se desenează cu fontul telefonului, deci nu livrăm fonturi.
    sources: {
      harta: { type: "vector", url: `pmtiles://${HARTA}` },
      traseu: { type: "geojson", data: GOL }, urma: { type: "geojson", data: GOL }, cursor: { type: "geojson", data: GOL },
      relief: { type: "raster-dem", tiles: [`pmtiles://${RELIEF}/{z}/{x}/{y}`], encoding: "terrarium", tileSize: 512, minzoom: 8, maxzoom: 11, bounds: LIMITE },
      ...(curbeUrl ? { curbe: { type: "vector" as const, tiles: [curbeUrl], minzoom: 11, maxzoom: 14, bounds: LIMITE } } : {}),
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
      { id: "traseu-contur", type: "line", source: "traseu", layout: { "line-join": "round", "line-cap": "round" }, paint: { "line-color": "#fff", "line-width": ["interpolate", ["linear"], ["zoom"], 9, 5, 14, 10] } },
      { id: "traseu", type: "line", source: "traseu", layout: { "line-join": "round", "line-cap": "round" }, paint: { "line-color": ["coalesce", ["get", "culoare"], "#1a6fd6"], "line-width": linieGroasa } },
      { id: "urma", type: "line", source: "urma", layout: { "line-join": "round" }, paint: { "line-color": "#6a2fb5", "line-width": 3 } },
      { id: "nume-apa", type: "symbol", ...h, "source-layer": "water", filter: ["all", ["has", "name"], ["==", ["geometry-type"], "Point"]], layout: { ...font, "text-field": ["get", "name"], "text-size": 11 }, paint: { "text-color": "#1f5c88", ...halo } },
      { id: "reper-punct", type: "circle", ...h, "source-layer": "pois", filter: reper, paint: { "circle-radius": ["match", ["get", "kind"], "peak", 3, 5], "circle-color": ["match", ["get", "kind"], "peak", "#3a3428", "#b3471f"], "circle-stroke-color": "#fffdf5", "circle-stroke-width": 1.5 } },
      { id: "reper", type: "symbol", ...h, "source-layer": "pois", filter: reper, layout: { ...font, "text-field": ["case", ["has", "elevation"], ["concat", ["coalesce", ["get", "name"], ""], "\n", ["to-string", ["get", "elevation"]], " m"], ["coalesce", ["get", "name"], ""]], "text-size": 11.5, "text-anchor": "top", "text-offset": [0, 0.6], "symbol-sort-key": ["-", 0, ["coalesce", ["get", "elevation"], 0]] }, paint: { "text-color": "#2a261e", ...halo } },
      { id: "cursor", type: "circle", source: "cursor", paint: { "circle-radius": 7, "circle-color": "#15181c", "circle-stroke-color": "#fff", "circle-stroke-width": 3 } },
      { id: "localitate", type: "symbol", ...h, "source-layer": "places", filter: ["==", ["get", "kind"], "locality"], layout: { ...font, "text-field": ["get", "name"], "text-size": 13 }, paint: { "text-color": "#2a261e", ...halo } },
    ],
  };
}

/** Altitudinea din relieful de pe telefon, în metri. 0 în afara hărții. */
export let altitudine: (lon: number, lat: number) => Promise<number> = async () => 0;

/** Toată harta stă aici: primește un element, întoarce harta. Nu știe nimic despre restul aplicației. */
export function monteaza(el: HTMLElement, opt: { metoda: Metoda; curbe: boolean }): maplibregl.Map {
  const protocol = new Protocol({ metadata: false });
  const relief = new PMTiles(sursa(opt.metoda, RELIEF));
  protocol.add(new PMTiles(sursa(opt.metoda, HARTA)));
  protocol.add(relief);
  maplibregl.addProtocol("pmtiles", protocol.tile);

  let curbeUrl: string | null = null;
  // Curbele se calculează pe telefon, din același relief care dă umbrele. Nu ocupă loc în pachet.
  const demManager = new contour.LocalDemManager({
    demUrlPattern: "relief/{z}/{x}/{y}", cacheSize: 40, encoding: "terrarium", minzoom: 8, maxzoom: 11, sparse: true, timeoutMs: 15000,
    getTile: async (url: string) => {
      const [z, x, y] = url.split("/").slice(-3).map(Number) as [number, number, number];
      const t = await relief.getZxy(z, x, y);
      // Forma acestei erori e cea după care biblioteca recunoaște o tile lipsă, la marginea masivului.
      if (!t) throw Object.assign(new Error("Bad response: 404 for relief"), { status: 404 });
      return { data: new Blob([t.data], { type: "image/webp" }) };
    },
  });
  altitudine = async (lon, lat) => {
    const n = 2 ** 11, x = ((lon + 180) / 360) * n, r = (lat * Math.PI) / 180;
    const y = ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * n;
    try {
      const t = await demManager.fetchAndParseTile(11, Math.floor(x), Math.floor(y), new AbortController());
      const px = Math.min(t.width - 1, Math.floor((x % 1) * t.width)), py = Math.min(t.height - 1, Math.floor((y % 1) * t.height));
      return t.data[py * t.width + px] ?? 0;
    } catch { return 0; }
  };
  if (opt.curbe) {
    maplibregl.addProtocol("curbe", async (cerere, anulare) => {
      const [z, x, y] = cerere.url.split("/").slice(-3).map(Number) as [number, number, number];
      const { arrayBuffer } = await demManager.fetchContourTile(z, x, y, {
        levels: z >= 13 ? [20, 100] : [100, 500], contourLayer: "curbe", elevationKey: "ele", levelKey: "level", overzoom: 1,
      }, anulare);
      return { data: arrayBuffer };
    });
    curbeUrl = "curbe://{z}/{x}/{y}";
  }

  return new maplibregl.Map({
    container: el, style: stil(curbeUrl), center: BALEA, zoom: 13.3, minZoom: 8, maxZoom: 17,
    maxBounds: [[LIMITE[0] - 0.3, LIMITE[1] - 0.3], [LIMITE[2] + 0.3, LIMITE[3] + 0.3]],
    attributionControl: false, dragRotate: true, fadeDuration: 100, clickTolerance: 8,
  });
}

export function deseneaza(h: maplibregl.Map, strat: "traseu" | "urma" | "cursor", f: GeoJSON.Feature[]) {
  (h.getSource(strat) as maplibregl.GeoJSONSource | undefined)?.setData({ type: "FeatureCollection", features: f });
}
