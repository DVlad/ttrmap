// Scrie public/pachete/manifest.json: masivele din masive.json, cu fișierele lor, mărimile și amprentele.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const dosar = new URL("../public/pachete/", import.meta.url);
const fisier = (nume) => {
  const date = readFileSync(new URL(nume, dosar));
  return { nume, octeti: date.length, sha256: createHash("sha256").update(date).digest("hex") };
};
const masive = JSON.parse(readFileSync(new URL("masive.json", import.meta.url), "utf8"))
  .map((m) => ({ ...m, fisiere: [`${m.id}-harta.pmtiles`, `${m.id}-relief.pmtiles`, `${m.id}-graf.bin`, `${m.id}-marcaje.json`, `${m.id}-trasee.json`].map(fisier) }));
writeFileSync(new URL("manifest.json", dosar), JSON.stringify({ baza: fisier("romania.pmtiles"), masive }, null, 1) + "\n");
for (const m of masive) console.log(m.nume, (m.fisiere.reduce((s, f) => s + f.octeti, 0) / 1e6).toFixed(1), "MB");
