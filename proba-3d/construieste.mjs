// Construiește plimbarea 3D. Motorul e unul singur, iar fiecare traseu e un fișier: date/<id>.json (relief, potecă) plus src/trasee/<id>.ts (rețeta).
//   node construieste.mjs <frontend-ul din DVlad/builder> <dosarul cu node_modules: three, esbuild> --pagina <id> <iesire.html>   o pagină cu tot în ea
//   node construieste.mjs <frontend-ul din DVlad/builder> <dosarul cu node_modules: three, esbuild> --aplicatie                 pentru harta din proba-offline
import { createRequire } from "node:module";
import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import path from "node:path";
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
/** Ce trebuie hărții ca să deseneze bucata: poteca din metru în metru rotund, din 4 în 4 m, în [lon, lat]. */
function peHarta({ reteta: r, origine: [lon, lat], s0, poteca }) {
  const b = Buffer.from(poteca, "base64"), a = new Int16Array(b.buffer, b.byteOffset, b.length / 2), kx = 111320 * Math.cos((lat * Math.PI) / 180), linie = [];
  for (let s = 0; s <= r.lungime; s += 4) { const i = ((s + s0) / 2) * 3; linie.push([+(lon + a[i] / 10 / kx).toFixed(6), +(lat - a[i + 1] / 10 / 111320).toFixed(6)]); }
  return { id: r.id, nume: r.nume, descriere: r.descriere, lungime: r.lungime, pas: 4, sensuri: r.sensuri.map((x) => x.nume), periculoase: r.periculoase, locuri: r.locuri, linie };
}
const pagina = (titlu, cautare, fonturi, cod) => readFileSync(path.join(aici, "pagina.html"), "utf8").replace("<!--TITLU-->", titlu).replace("<!--CAUTARE-->", cautare).replace("<!--FONTURI-->", fonturi).replace("<!--COD-->", () => cod);

if (fel === "--pagina") {
  const t = await traseul(id), cod = (await motor()).replaceAll("</script", "<\\/script");
  const html = pagina(`${t.reteta.nume} 3D`, `<meta name="claude:search" content="Plimbare 3D pe traseul ${t.reteta.nume}: ${t.reteta.descriere}. Mergi pe potecă la firul ierbii, te uiți în jur cu degetul și vezi zonele periculoase, cu lanțuri și hăuri.">`,
    `<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;700&family=Sora:wght@600;700&display=swap" rel="stylesheet">`,
    `<script>globalThis.__traseu=${JSON.stringify(t).replaceAll("<", "\\u003c")}</script>\n<script type="module">${cod}</script>`);
  writeFileSync(iesire, html); console.log(iesire, kb(html));
} else if (fel === "--aplicatie") {
  const app = path.join(aici, "../proba-offline"), d = path.join(app, "public/plimbare"), cod = await motor(), trasee = [];
  rmSync(d, { recursive: true, force: true }); mkdirSync(d, { recursive: true });
  for (const f of readdirSync(path.join(aici, "src/trasee")).sort()) { const t = await traseul(path.basename(f, ".ts")), j = JSON.stringify(t); trasee.push(peHarta(t)); writeFileSync(path.join(d, `${t.reteta.id}.json`), j); console.log(t.reteta.id, kb(j)); }
  for (const f of ["manrope", "sora"]) copyFileSync(path.join(app, `src/fonturi/${f}.woff2`), path.join(d, `${f}.woff2`));
  writeFileSync(path.join(d, "motor.js"), cod); console.log("motor", kb(cod));
  writeFileSync(path.join(d, "index.html"), pagina("Plimbare 3D", "", `<style>@font-face{font-family:Manrope;src:url(./manrope.woff2) format("woff2");font-weight:500 800}@font-face{font-family:Sora;src:url(./sora.woff2) format("woff2");font-weight:600 800}</style>`, `<script type="module">
try {
  const id = new URLSearchParams(location.search).get("traseu") ?? "";
  if (!/^[a-z0-9-]+$/.test(id)) throw new Error("Nu știu ce traseu să deschid.");
  const r = await fetch(\`./\${id}.json\`); if (!r.ok) throw new Error("Traseul nu e aici.");
  globalThis.__traseu = await r.json(); await import("./motor.js");
} catch (e) { console.error(e); document.querySelector("#spune").textContent = "Nu pot deschide plimbarea. " + (e instanceof TypeError ? "Ai semnal?" : e.message); }
</script>`));
  writeFileSync(path.join(app, "src/plimbari.json"), `[\n${trasee.map((t) => JSON.stringify(t)).join(",\n")}\n]\n`);
} else throw new Error("spune --pagina <id> <iesire.html> sau --aplicatie");
