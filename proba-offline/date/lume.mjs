// Catalogul hărților din afara României: lume.json (țările) și câte un lume-<țară>.json (bucățile ei).
//   node date/lume.mjs <dosarul cu pachete> <lume-baza.pmtiles> <dosarul de ieșire> [--leaga] [--alese <fișier>]
// Fiecare pachet e un dosar cu gata.json: {id, nume, tara, bbox, fisiere}. Cu --leaga, fișierele lor apar și ele la ieșire.
import { createHash } from "node:crypto";
import { existsSync, linkSync, mkdirSync, copyFileSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const arg = process.argv.slice(2), k = arg.indexOf("--alese");
// Un id pe rând: doar bucățile astea intră în catalog, chiar dacă în dosar sunt mai multe.
const alese = k < 0 ? null : new Set(readFileSync(arg.splice(k, 2)[1], "utf8").split(/\s+/).filter(Boolean));
const [pachete, baza, iesire, leaga] = arg;
if (!iesire) { console.error("node date/lume.mjs <pachete> <lume-baza.pmtiles> <ieșire> [--leaga] [--alese <fișier>]"); process.exit(1); }
mkdirSync(iesire, { recursive: true });
const nume = new Intl.DisplayNames("ro", { type: "region" });
const amprenta = (b) => ({ octeti: b.length, sha256: createHash("sha256").update(b).digest("hex") });
const pune = (de, n) => { const la = join(iesire, n); rmSync(la, { force: true }); try { linkSync(de, la); } catch { copyFileSync(de, la); } };

const tari = new Map();
let faraTara = 0;
for (const d of readdirSync(pachete).sort()) {
  const g = join(pachete, d, "gata.json");
  if ((alese && !alese.has(d)) || !existsSync(g)) continue; // încă se lucrează la el
  const { id, nume: n, tara, bbox, fisiere } = JSON.parse(readFileSync(g, "utf8"));
  if (!/^[A-Z]{2}$/.test(tara ?? "")) { faraTara++; continue; }
  if (tara === "RO") continue; // România are masivele ei, în manifest.json
  const t = tara.toLowerCase(), l = tari.get(t) ?? tari.set(t, []).get(t);
  l.push({ id, nume: n, bbox, fisiere });
  if (leaga) for (const f of fisiere) pune(join(pachete, d, f.nume), f.nume);
}
const lista = [...tari].map(([id, masive]) => {
  writeFileSync(join(iesire, `lume-${id}.json`), JSON.stringify({ masive }));
  const c = (i, f) => f(...masive.map((m) => m.bbox[i]));
  return { id, nume: nume.of(id.toUpperCase()), bbox: [c(0, Math.min), c(1, Math.min), c(2, Math.max), c(3, Math.max)], bucati: masive.length, octeti: masive.reduce((s, m) => s + m.fisiere.reduce((a, f) => a + f.octeti, 0), 0) };
}).sort((a, b) => a.nume.localeCompare(b.nume, "ro"));
pune(baza, "lume-baza.pmtiles");
writeFileSync(join(iesire, "lume.json"), JSON.stringify({ baza: { nume: "lume-baza.pmtiles", ...amprenta(readFileSync(baza)) }, tari: lista }));
console.log(`${lista.length} țări, ${lista.reduce((s, t) => s + t.bucati, 0)} hărți${faraTara ? `, ${faraTara} fără țară` : ""}`);
