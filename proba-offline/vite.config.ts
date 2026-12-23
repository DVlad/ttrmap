import { copyFileSync, mkdirSync } from "node:fs";
import { defineConfig } from "vite";

// MapLibre își caută worker-ul la rulare, deci bundler-ul nu îl vede. Îl punem la o cale fixă, în aplicație.
mkdirSync("public/maplibre", { recursive: true });
copyFileSync("node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs", "public/maplibre/maplibre-gl-worker.mjs");

export default defineConfig({ base: "./", build: { target: "es2022", chunkSizeWarningLimit: 2000, rolldownOptions: { output: { codeSplitting: false } } } });
