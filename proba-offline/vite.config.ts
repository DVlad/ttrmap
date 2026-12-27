import { copyFileSync, mkdirSync, readdirSync } from "node:fs";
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

/** `TRASEE_IN_APK=1 npm run build`: APK de probă, cu traseele 3D din harti/ în el. Nu se pune pe site. */
const TRASEE_IN_APK = process.env.TRASEE_IN_APK === "1";
const traseeInApk: Plugin = {
  name: "trasee-in-apk",
  writeBundle() {
    if (!TRASEE_IN_APK) return;
    mkdirSync("dist/trasee3d", { recursive: true });
    for (const f of readdirSync("harti")) if (/^3d(-.*\.bin|\.json)$/.test(f)) copyFileSync(`harti/${f}`, `dist/trasee3d/${f}`);
  },
};

/** Serverul rapoartelor (rapoarte/), pornit separat. Pe site îl leagă Caddy. */
const proxy = { "/api": "http://127.0.0.1:5190" };

export default defineConfig({ plugins: [serverHarti, traseeInApk], define: { TRASEE_IN_APK: JSON.stringify(TRASEE_IN_APK) }, base: "./", server: { proxy }, preview: { proxy }, build: { target: "es2022", chunkSizeWarningLimit: 2000, rolldownOptions: { input: ["index.html", "loc.html", "iesire.html", "cont.html"] } } });
