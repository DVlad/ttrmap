// Construiește plimbarea 3D. Motorul e unul singur, iar fiecare traseu e un fișier: date/<id>.json (relief, potecă) plus src/trasee/<id>.ts (rețeta).
//   node construieste.mjs <frontend-ul din DVlad/builder> <dosarul cu node_modules: three, esbuild> --pagina <id> <iesire.html>   o pagină cu tot în ea
//   node construieste.mjs <frontend-ul din DVlad/builder> <dosarul cu node_modules: three, esbuild> --aplicatie                 pentru harta din proba-offline
//   node construieste.mjs - <dosarul cu node_modules: esbuild> --trasee      doar traseele de descărcat, fără motor: aici builder-ul nu trebuie
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import path from "node:path";
import { strange } from "./urma.mjs";
const aici = import.meta.dirname, [builder, pachete] = process.argv.slice(2, 4).map((p) => path.resolve(p)), [fel, id, iesire] = process.argv.slice(4);
const { build } = createRequire(path.join(pachete, "x.js"))("esbuild"), kb = (t) => `${Math.round(t.length / 1000)} KB, comprimat ${Math.round(gzipSync(t, { level: 9 }).length / 1000)} KB`;
const aliasuri = { "@": path.join(builder, "src"), "three/addons": path.join(pachete, "node_modules/three/examples/jsm"), three: path.join(pachete, "node_modules/three") };
const comun = { bundle: true, minify: true, write: false, format: "esm", target: "es2022", logLevel: "warning" };
/** Lucrătorul merge în motor ca text: motorul îl pornește după ce are traseul. */
async function lucrator() { const r = await build({ ...comun, format: "iife", entryPoints: [path.join(aici, "src/lucrator.ts")], alias: aliasuri }); return r.outputFiles[0].text; }
async function motor() {
  const fir = await lucrator();
  const r = await build({ ...comun, entryPoints: [path.join(aici, "src/main.ts")], define: { "import.meta.url": '""', "import.meta.env.DEV": "false" },
    alias: aliasuri,
    // Lumile din builder vin legate de copaci și iarbă, dar aici nu se deschid: datele lor rămân afară.
    plugins: [{ name: "lucrator", setup(b) { b.onResolve({ filter: /^virtual:lucrator$/ }, () => ({ path: "lucrator", namespace: "virtual" })); b.onLoad({ filter: /.*/, namespace: "virtual" }, () => ({ contents: fir, loader: "text" })); } }, { name: "fara-alte-locuri", setup(b) { b.onLoad({ filter: /three[\\/]data[\\/]\w+Near\.ts$/ }, async (a) => ({ contents: readFileSync(a.path, "utf8").replace(/(["'`])[A-Za-z0-9+/=]{400,}\1/g, '""'), loader: "ts" })); } }] });
  return r.outputFiles[0].text;
}
async function traseul(nume) {
  const r = await build({ ...comun, entryPoints: [path.join(aici, `src/trasee/${nume}.ts`)] }), { default: reteta } = await import(`data:text/javascript;base64,${Buffer.from(r.outputFiles[0].text).toString("base64")}`);
  if (reteta.id !== nume) throw new Error(`${nume}.ts are id „${reteta.id}”`);
  return { ...JSON.parse(readFileSync(path.join(aici, `date/${nume}.json`), "utf8")), reteta };
}
/** Ce trebuie hărții ca să deseneze bucata: poteca din 4 în 4 m (din 8 în 8 la cele de peste 8 km), în [lon, lat], strânsă de `urma.mjs`. */
function peHarta({ reteta: r, origine: [lon, lat], s0, poteca, lung }) {
  const b = Buffer.from(poteca, "base64"), a = lung ? new Int32Array(b.buffer, b.byteOffset, b.length / 4) : new Int16Array(b.buffer, b.byteOffset, b.length / 2), pas = r.lungime > 8000 ? 8 : 4, kx = 111320 * Math.cos((lat * Math.PI) / 180), linie = [];
  for (let s = 0; s <= r.lungime; s += pas) { const i = ((s + s0) / 2) * 3; linie.push([+(lon + a[i] / 10 / kx).toFixed(6), +(lat - a[i + 1] / 10 / 111320).toFixed(6)]); }
  return { id: r.id, motor: r.motor ?? 1, nume: r.nume, descriere: r.descriere, lungime: r.lungime, pas, sensuri: r.sensuri.map((x) => x.nume), periculoase: r.periculoase, locuri: r.locuri, urma: strange(linie) };
}
const pagina = (titlu, cautare, fonturi, cod) => readFileSync(path.join(aici, "pagina.html"), "utf8").replace("<!--TITLU-->", titlu).replace("<!--CAUTARE-->", cautare).replace("<!--FONTURI-->", fonturi).replace("<!--COD-->", () => cod);

if (fel === "--pagina") {
  const t = await traseul(id), cod = (await motor()).replaceAll("</script", "<\\/script");
  const html = pagina(`${t.reteta.nume} 3D`, `<meta name="claude:search" content="Plimbare 3D pe traseul ${t.reteta.nume}: ${t.reteta.descriere}. Mergi pe potecă la firul ierbii, te uiți în jur cu degetul și vezi zonele periculoase, cu lanțuri și hăuri.">`,
    `<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;700&family=Sora:wght@600;700&display=swap" rel="stylesheet">`,
    `<script>globalThis.__traseu=${JSON.stringify(t).replaceAll("<", "\\u003c")}</script>\n<script type="module">${cod}</script>`);
  writeFileSync(iesire, html); console.log(iesire, kb(html));
} else if (fel === "--aplicatie" || fel === "--trasee") {
  const app = path.join(aici, "../proba-offline"), harti = path.join(app, "harti"), trasee = [], filme = {};
  // Traseele se descarcă din aplicație: pe serverul de hărți stau lista (3d.json) și câte un fișier comprimat pentru fiecare.
  mkdirSync(harti, { recursive: true }); for (const f of readdirSync(harti)) if (/^3d[-.]/.test(f)) rmSync(path.join(harti, f));
  for (const f of readdirSync(path.join(aici, "src/trasee")).sort()) {
    const t = await traseul(path.basename(f, ".ts")); filme[t.reteta.id] = t.reteta.video;
    // Oricine poate descărca fișierul, iar filmul e doar pentru administratori. „#” și nu gol: aplicațiile vechi pun aici linkul, și așa nu duce nicăieri.
    t.reteta.video = "#"; const b = gzipSync(JSON.stringify(t), { level: 9 }), nume = `3d-${t.reteta.id}.bin`;
    writeFileSync(path.join(harti, nume), b); trasee.push({ ...peHarta(t), fisier: { nume, octeti: b.length, sha256: createHash("sha256").update(b).digest("hex") } }); console.log(nume, `${Math.round(b.length / 1000)} KB`);
  }
  writeFileSync(path.join(harti, "3d.json"), `{"trasee":[\n${trasee.map((t) => JSON.stringify(t)).join(",\n")}\n]}\n`);
  // Lista filmelor o ține serverul de conturi (rapoarte/CONTURI.md, `/api/cont/film`).
  writeFileSync(path.join(app, "rapoarte/filme.json"), `${JSON.stringify(filme, null, 1)}\n`);
  if (fel === "--aplicatie") {
    const d = path.join(app, "public/plimbare"), cod = await motor();
    rmSync(d, { recursive: true, force: true }); mkdirSync(d, { recursive: true });
    for (const f of ["manrope", "sora"]) copyFileSync(path.join(app, `src/fonturi/${f}.woff2`), path.join(d, `${f}.woff2`));
    writeFileSync(path.join(d, "motor.js"), cod); console.log("motor", kb(cod));
    writeFileSync(path.join(d, "index.html"), pagina("Plimbare 3D", "", `<style>@font-face{font-family:Manrope;src:url(./manrope.woff2) format("woff2");font-weight:500 800}@font-face{font-family:Sora;src:url(./sora.woff2) format("woff2");font-weight:600 800}</style>`, `<script type="module">
try {
  if (parent === window) throw new Error("Se deschide din hartă.");
  globalThis.__traseu = await new Promise((ok) => {
    addEventListener("message", function asculta(e) { if (e.source !== parent || e.origin !== location.origin || e.data?.fel !== "traseu") return; removeEventListener("message", asculta); ok(e.data.traseu); });
    parent.postMessage({ fel: "vreau" }, location.origin);
  });
  await import("./motor.js");
} catch (e) { console.error(e); document.querySelector("#spune").textContent = "Nu pot deschide plimbarea. " + (e instanceof TypeError ? "Ai semnal?" : e.message); }
</script>`));
  }
} else throw new Error("spune --pagina <id> <iesire.html>, --aplicatie sau --trasee");
