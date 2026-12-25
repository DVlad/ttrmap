// Hărțile, pentru `npm run dev` și `npm run preview`. Pe VPS le dă Caddy, vezi deploy/.
import { createReadStream, existsSync, statSync } from "node:fs";
import { join } from "node:path";

/** Răspunde la /manifest.json și la /<fișier>, cu tot cu cereri de reluare (`Range`). */
export function raspunde(dosar, cerere, raspuns) {
  const nume = new URL(cerere.url, "http://x").pathname.slice(1), cale = join(dosar, nume);
  const gata = (cod, text) => { raspuns.writeHead(cod, { "Content-Type": "text/plain; charset=utf-8", "Access-Control-Allow-Origin": "*" }); raspuns.end(text); };
  if (cerere.method !== "GET" && cerere.method !== "HEAD") return gata(405, "Doar citire.");
  // Numele nu are voie să conțină „..” sau alt dosar decât „zapada/”: de aici ies doar fișierele de hartă.
  if (!/^(zapada\/)?[a-z0-9-]+\.(pmtiles|bin|json)$/.test(nume) || !existsSync(cale)) return gata(404, "Nu există.");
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
