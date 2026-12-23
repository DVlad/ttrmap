// Serverul de hărți pentru calculatorul de acasă: dă aplicației manifestul și fișierele din dosarul `harti`.
//   node harti.mjs [dosar] [port]
// Nu cere nimic instalat în afară de Node. Aplicația verifică singură amprenta fiecărui fișier.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { networkInterfaces } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

/** Răspunde la /manifest.json și la /<fișier>, cu tot cu cereri de reluare (`Range`). */
export function raspunde(dosar, cerere, raspuns) {
  const nume = new URL(cerere.url, "http://x").pathname.slice(1), cale = join(dosar, nume);
  const gata = (cod, text) => { raspuns.writeHead(cod, { "Content-Type": "text/plain; charset=utf-8", "Access-Control-Allow-Origin": "*" }); raspuns.end(text); };
  if (cerere.method !== "GET" && cerere.method !== "HEAD") return gata(405, "Doar citire.");
  if (nume === "") return gata(200, "Serverul de hărți merge. Scrie adresa asta în aplicație, la Hărți.");
  // Numele nu are voie să conțină „/” sau „..”: de aici ies doar fișierele de hartă.
  if (!/^[a-z0-9-]+\.(pmtiles|bin|json)$/.test(nume) || !existsSync(cale)) return gata(404, "Nu există.");
  const total = statSync(cale).size, r = /^bytes=(\d+)-(\d*)$/.exec(cerere.headers.range ?? "");
  const de = r ? Number(r[1]) : 0, pana = r?.[2] ? Math.min(Number(r[2]), total - 1) : total - 1;
  if (r && (de >= total || pana < de)) return gata(416, "Interval greșit.");
  raspuns.writeHead(r ? 206 : 200, {
    "Content-Type": nume.endsWith(".json") ? "application/json" : "application/octet-stream", "Content-Length": pana - de + 1, "Accept-Ranges": "bytes",
    "Access-Control-Allow-Origin": "*", "Cache-Control": "no-cache", ...(r ? { "Content-Range": `bytes ${de}-${pana}/${total}` } : {}),
  });
  if (cerere.method === "HEAD") return raspuns.end();
  createReadStream(cale, { start: de, end: pana }).on("error", () => raspuns.destroy()).pipe(raspuns);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const aici = fileURLToPath(new URL(".", import.meta.url));
  const dosar = process.argv[2] ?? [join(aici, "harti"), join(aici, "../harti")].find((d) => existsSync(join(d, "manifest.json")));
  const port = Number(process.argv[3] ?? 8137);
  if (!dosar) { console.error("Nu găsesc dosarul harti, cu manifest.json în el."); process.exit(1); }
  const s = createServer((c, r) => { if (c.url !== "/") console.log(new Date().toLocaleTimeString("ro-RO"), c.url, c.headers.range ?? ""); raspunde(dosar, c, r); });
  s.on("error", (e) => { console.error(e.code === "EADDRINUSE" ? `Portul ${port} e ocupat. Poate serverul e deja pornit.` : e.message); process.exit(1); });
  s.listen(port, "0.0.0.0", () => {
    console.log("\nServerul de hărți merge. În aplicație, la Hărți, scrie una dintre adresele de mai jos.");
    console.log("Telefonul trebuie să fie pe același Wi-Fi.\n");
    for (const [nume, l] of Object.entries(networkInterfaces())) for (const a of l ?? []) if (a.family === "IPv4" && !a.internal) console.log(`   ${a.address}${port === 8137 ? "" : `:${port}`}     (${nume})`);
    console.log("\nLasă fereastra deschisă cât descarci. O închizi când ai terminat.\n");
  });
}
