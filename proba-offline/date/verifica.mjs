// Verifică pachetele înainte să ajungă pe site: amprente, semne cunoscute de aplicație și altitudinile rețelei față de cele ale cabanelor.
//   node date/verifica.mjs <dosarul cu pachete> [fișier cu id-uri]
// Iese cu 1 dacă ceva nu e bun.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const [pachete, alese] = process.argv.slice(2);
const vrute = alese ? new Set(readFileSync(alese, "utf8").split(/\s+/).filter(Boolean)) : null;
const FORME = new Set(["banda", "triunghi", "cruce", "punct", "cerc"]), CULORI = new Set(["red", "blue", "yellow", "green", "white", "black", "orange", "purple", "brown"]);
let bucati = 0, total = 0, rau = 0, sus = [];
const gresit = (t) => { rau++; console.log(`GREȘIT ${t}`); };
for (const id of readdirSync(pachete).sort()) {
  const g = join(pachete, id, "gata.json");
  if ((vrute && !vrute.has(id)) || !existsSync(g)) continue;
  const j = JSON.parse(readFileSync(g, "utf8"));
  if (j.tara === "RO") continue;
  bucati++;
  const f = {};
  for (const { nume, octeti, sha256 } of j.fisiere) {
    const b = readFileSync(join(pachete, id, nume)); total += octeti; f[nume.slice(id.length + 1)] = b;
    if (b.length !== octeti || createHash("sha256").update(b).digest("hex") !== sha256) gresit(`${nume}: altă amprentă`);
  }
  for (const n of ["harta.pmtiles", "relief.pmtiles", "graf.bin", "marcaje.json", "trasee.json", "puncte.json", "dificil.json"]) if (!f[n]) gresit(`${id}: lipsește ${n}`);
  for (const t of JSON.parse(f["marcaje.json"]).trasee) if (!FORME.has(t.forma) || !CULORI.has(t.culoare)) gresit(`${id}: semn necunoscut ${t.forma}-${t.culoare}`);
  // Rețeaua, citită ca în src/graf.ts.
  const b = f["graf.bin"], cap = JSON.parse(b.subarray(4, 128).toString()), pas = cap.pas ?? 1, n = cap.puncte;
  if (b.subarray(0, 4).toString() !== "TTRG") gresit(`${id}: rețea stricată`);
  if (!cap.muchii) { console.log(`${id}: fără drumuri`); continue; }
  const lon = 128 + cap.muchii * 12 + 4, lat = lon + n * 4, ele = lat + n * 4;
  let maxim = -1e9;
  const celule = new Map();
  for (let i = 0; i < n; i++) {
    const x = b.readInt32LE(lon + i * 4), y = b.readInt32LE(lat + i * 4), e = (b.readInt16LE(ele + i * 2) * pas) / 10;
    if (e > maxim) maxim = e;
    const k = Math.floor(x / 500) * 1e6 + Math.floor(y / 500), l = celule.get(k);
    if (l) l.push(x, y, e); else celule.set(k, [x, y, e]);
  }
  // Cabanele au altitudinea din relief sau din OpenStreetMap: la sub 30 m de potecă trebuie să fie aproape la fel.
  const dif = [];
  for (const p of JSON.parse(f["puncte.json"])) {
    if (!p.e) continue;
    const [px, py] = p.c.map((v) => v * 1e6), cos = Math.cos((py / 1e6) * Math.PI / 180);
    let d = 30, bun = null;
    for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) {
      const l = celule.get((Math.floor(px / 500) + u) * 1e6 + Math.floor(py / 500) + v) ?? [];
      for (let q = 0; q < l.length; q += 3) { const m = Math.hypot((l[q] - px) * cos, l[q + 1] - py) * 0.111; if (m < d) { d = m; bun = l[q + 2]; } }
    }
    if (bun !== null) dif.push(Math.abs(bun - p.e));
  }
  dif.sort((a, c) => a - c);
  const mijloc = dif[dif.length >> 1] ?? 0;
  if (mijloc > 25) gresit(`${id}: altitudinile diferă cu ${mijloc.toFixed(0)} m față de cabane (${dif.length})`);
  if (pas !== 1) { sus.push(id); console.log(`${id} ${j.nume}: pas ${pas}, cel mai sus drum ${maxim.toFixed(0)} m, față de cabane ${mijloc.toFixed(1)} m (${dif.length} locuri)`); if (maxim < 3276 || maxim > 4811) gresit(`${id}: maximul nu are sens`); }
  else if (maxim > 3277) gresit(`${id}: peste limită fără pas`);
}
console.log(`${bucati} bucăți, ${(total / 1e9).toFixed(2)} GB, ${sus.length} cu pas, ${rau} greșeli`);
process.exit(rau ? 1 : 0);
