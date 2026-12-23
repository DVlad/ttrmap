// Scrie public/pachete/manifest.json din fișierele .pmtiles de lângă el.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const dosar = new URL("../public/pachete/", import.meta.url);
const fisiere = readdirSync(dosar).filter((n) => n.endsWith(".pmtiles")).sort().map((nume) => {
  const date = readFileSync(new URL(nume, dosar));
  return { nume, octeti: date.length, sha256: createHash("sha256").update(date).digest("hex") };
});
const versiune = createHash("sha256").update(fisiere.map((f) => f.sha256).join()).digest("hex").slice(0, 12);
writeFileSync(new URL("manifest.json", dosar), JSON.stringify({ versiune, fisiere }, null, 2) + "\n");
console.log(versiune, fisiere.map((f) => `${f.nume} ${(f.octeti / 1e6).toFixed(1)} MB`).join(", "));
