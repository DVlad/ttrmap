// node construieste.mjs <dosarul frontend din DVlad/builder> <dosarul cu node_modules: three, esbuild> <iesire.html>
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import path from "node:path";
const [builder, pachete, iesire] = process.argv.slice(2).map((p) => path.resolve(p));
const { build } = createRequire(path.join(pachete, "x.js"))("esbuild");
const r = await build({ entryPoints: [path.join(import.meta.dirname, "src/main.ts")], bundle: true, minify: true, write: false, format: "esm", target: "es2022", loader: { ".json": "json" }, alias: { "@": path.join(builder, "src"), "three/addons": path.join(pachete, "node_modules/three/examples/jsm"), three: path.join(pachete, "node_modules/three") }, define: { "import.meta.url": '""', "import.meta.env.DEV": "false" }, metafile: true, plugins: [{ name: "fara-alte-locuri", setup(b) { b.onLoad({ filter: /three[\\/]data[\\/]\w+Near\.ts$/ }, async (a) => ({ contents: readFileSync(a.path, "utf8").replace(/(["'`])[A-Za-z0-9+/=]{400,}\1/g, '""'), loader: "ts" })); } }], logLevel: "warning" });
const cod = r.outputFiles[0].text.replaceAll("</script", "<\\/script"), html = readFileSync(path.join(import.meta.dirname, "pagina.html"), "utf8").replace("/*COD*/", () => cod);
writeFileSync(iesire, html);
const o = Object.entries(Object.values(r.metafile.outputs)[0].inputs).sort((a, b) => b[1].bytesInOutput - a[1].bytesInOutput);
console.log("html", html.length, "gzip", gzipSync(html, { level: 9 }).length); console.log(o.slice(0, 14).map(([k, v]) => `${v.bytesInOutput} ${k.slice(-60)}`).join("\n"));
