import { copyFileSync, mkdirSync } from "node:fs";
import { defineConfig, type Connect, type Plugin } from "vite";
import { raspunde } from "./server/harti.mjs";

// MapLibre își caută worker-ul la rulare, deci bundler-ul nu îl vede. Îl punem la o cale fixă, în aplicație.
mkdirSync("public/maplibre", { recursive: true });
copyFileSync("node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs", "public/maplibre/maplibre-gl-worker.mjs");

// În browser, hărțile se descarcă de la același server ca pagina, cu același cod ca serverul pentru telefon.
const harti: Connect.NextHandleFunction = (cerere, raspuns) => raspunde(process.env.HARTI ?? "harti", cerere, raspuns);
const serverHarti: Plugin = {
  name: "harti",
  configureServer: (s) => { s.middlewares.use("/harti", harti); },
  configurePreviewServer: (s) => { s.middlewares.use("/harti", harti); },
};

/** Serverul rapoartelor (rapoarte/), pornit separat. Pe site îl leagă Caddy. */
const proxy = { "/api": "http://127.0.0.1:5190" };

export default defineConfig({ plugins: [serverHarti], base: "./", server: { proxy }, preview: { proxy }, build: { target: "es2022", chunkSizeWarningLimit: 2000, rolldownOptions: { input: ["index.html", "loc.html", "iesire.html", "cont.html"] } } });
