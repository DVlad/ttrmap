// „Vezi în video” din plimbarea 3D: îl vede doar administratorul din TTR. Server adevărat, bilete semnate aici, plimbarea deschisă în Chromium.
// Cere harti/3d.json și rapoarte/publicat (../proba-3d, apoi `dotnet publish`, vezi README). Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-film.mjs [dosar-capturi]
import { spawn } from "node:child_process";
import { createHash, generateKeyPairSync, randomBytes, sign } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const capturi = process.argv[2] ?? join(tmpdir(), "ecran-film"), date = mkdtempSync(join(tmpdir(), "film-")), chei = generateKeyPairSync("ec", { namedCurve: "P-256" }); mkdirSync(capturi, { recursive: true });
const liber = () => new Promise((ok) => { const s = createServer().listen(0, "127.0.0.1", () => { const { port } = s.address(); s.close(() => ok(port)); }); });
const API = `http://127.0.0.1:${await liber()}`, TRASEU = "jepii-mici", film = JSON.parse(readFileSync("rapoarte/publicat/filme.json", "utf8"))[TRASEU];
const server = spawn("rapoarte/publicat/Rapoarte", [], { env: { ...process.env, DATE: date, ASPNETCORE_URLS: API, TTR_CHEIE: chei.publicKey.export({ type: "spki", format: "der" }).toString("base64") }, stdio: "ignore" });
const web = await preview({ logLevel: "silent", preview: { port: 0, host: "127.0.0.1", proxy: { "/api": API } } }), adresa = web.resolvedUrls.local[0];
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
let rau = 0; const sigur = (b, t) => { if (!b) throw new Error(t); }, pas = async (ce, f) => { try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 5).join("\n    ")}`); } };

/** Intră în cont cum o face harta, cu un bilet ca al lui TTR. */
async function intra(nume, peste) {
  const dovada = randomBytes(32).toString("base64url"), b = { scop: "intra", cont: randomBytes(16).toString("hex"), pana: Date.now() + 120000, nume, provocare: createHash("sha256").update(dovada).digest("base64url"), id: randomBytes(16).toString("hex"), ...peste };
  const p = Buffer.from(JSON.stringify(b)).toString("base64url"), bilet = `${p}.${sign("sha256", Buffer.from(p), { key: chei.privateKey, dsaEncoding: "ieee-p1363" }).toString("base64url")}`;
  const r = await fetch(`${API}/api/cont/intra`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ bilet, dovada }) }); sigur(r.ok, `intrarea: ${r.status}`); return r.json();
}
/** Deschide plimbarea ca omul ăsta și spune ce link are jos. */
async function deschide(cine, cont, inainte) {
  const c = await br.newContext({ viewport: { width: 1200, height: 750 }, locale: "ro-RO", timezoneId: "Europe/Bucharest" }), p = await c.newPage(), erori = []; p.on("pageerror", (e) => erori.push(e.message)); p.setDefaultTimeout(60000);
  await c.route((u) => !u.href.startsWith(adresa), (r) => r.abort()); if (cont) await c.addInitScript((x) => localStorage.setItem("cont", JSON.stringify(x)), cont); if (inainte) await inainte(c);
  let raspuns = 0; p.on("response", (r) => { if (r.url().endsWith("/api/cont/film")) raspuns = r.status(); });
  await p.goto(adresa); await p.waitForFunction(() => window.harta?.getSource?.("plimbari"), null, { timeout: 60000 });
  await p.evaluate(() => window.harta.jumpTo({ center: [25.4876, 45.4091], zoom: 11 })); await p.locator('.semn-3d[aria-label^="Jepii Mici în 3D"]').click(); await p.locator('[data-f="plimba"]:visible').click();
  const cadru = p.frameLocator("#plimbare"), link = cadru.locator("#clipa"); await cadru.locator("body.gata").waitFor({ timeout: 90000 });
  if (cont) for (let i = 0; i < 60 && !raspuns; i++) await p.waitForTimeout(250); await p.waitForTimeout(1500);
  const r = { vede: await link.isVisible(), text: await link.textContent(), href: await link.getAttribute("href"), raspuns, sens: await cadru.locator("#sens").isVisible(), erori };
  await p.screenshot({ path: join(capturi, `${cine}.jpg`), type: "jpeg", quality: 85, timeout: 90000 }); await c.close(); return r;
}
try {
  for (let i = 0; i < 100; i++) { try { if ((await fetch(`${API}/api/sanatate`)).ok) break; } catch { /* pornește */ } await new Promise((ok) => setTimeout(ok, 100)); }
  await pas("fișierele de descărcat nu au niciun film în ele", async () => {
    const l = readFileSync("harti/3d.json", "utf8"); sigur(!/youtu/.test(l), "lista"); for (const t of JSON.parse(l).trasee) sigur(!/youtu/.test(gunzipSync(readFileSync(`harti/${t.fisier.nume}`)).toString()), t.id);
  });
  await pas("vizitatorul nu vede linkul și nici nu întreabă serverul", async () => { const r = await deschide("vizitator"); sigur(!r.vede && r.raspuns === 0 && r.sens && !r.erori.length, JSON.stringify(r)); });
  await pas("cine e logat, dar nu e administrator, nu îl vede", async () => { const r = await deschide("logat", await intra("Dan")); sigur(!r.vede && r.raspuns === 403 && !r.erori.length, JSON.stringify(r)); });
  await pas("administratorul îl vede, la secunda la care e", async () => { const r = await deschide("administrator", await intra("Ana", { admin: true })); sigur(r.vede && r.raspuns === 200 && r.href.startsWith(`${film}?t=`) && /^Vezi în video, \d+:\d\d$/.test(r.text) && !r.erori.length, JSON.stringify(r)); });
  await pas("un traseu descărcat mai demult, cu filmul în el, tot nu îl arată", async () => {
    const r = await deschide("traseu-vechi", null, (c) => c.addInitScript((t) => { if (window === top) return; const tine = window.addEventListener.bind(window); window.addEventListener = (ce, f, o) => tine(ce, ce === "message" ? (e) => { if (e.data?.fel === "traseu") e.data.traseu.reteta.video = t; return f(e); } : f, o); }, film)); sigur(!r.vede && !r.erori.length, JSON.stringify(r));
  });
} catch (e) { rau++; console.log(`✗ ${e.message}`); } finally { await br.close(); await web.close(); server.kill(); rmSync(date, { recursive: true, force: true }); }
console.log(rau ? `${rau} greșite` : "Toate au trecut."); process.exit(rau ? 1 : 0);
