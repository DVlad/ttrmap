// Lista de hărți, în Chromium, cu hărțile adevărate. Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-harti.mjs [dosar-capturi]
// Cere harti/ și Playwright instalat global.
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const capturi = process.argv[2] ?? join(tmpdir(), "ecran-harti"); mkdirSync(capturi, { recursive: true });
const web = await preview({ logLevel: "error", preview: { port: 0, host: "127.0.0.1", proxy: {} } });
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
let rau = 0, n = 0;
const p = await (await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ro-RO" })).newPage();
const pas = async (ce, f) => { try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 4).join("\n    ")}`); } await p.screenshot({ path: join(capturi, `${++n}.png`) }); };
const sigur = (b, t) => { if (!b) throw new Error(t); };
const erori = []; p.on("pageerror", (e) => erori.push(e.message));
p.setDefaultTimeout(15000);
const jos = () => p.locator("#jos").innerText(), f = (x, v) => p.locator(`:is(#jos, #sus, #meniu, #lateral) [data-f="${x}"]${v ? `[data-v="${v}"]` : ""}:visible`).first();
const gata = async () => { await f("harti").waitFor({ timeout: 90000 }); await p.waitForFunction(() => window.harta?.loaded()); };
const du = async (lon, lat, zoom) => { await p.evaluate((c) => window.harta.jumpTo({ center: [c[0], c[1]], zoom: c[2], padding: { top: 0, bottom: 0, left: 0, right: 0 } }), [lon, lat, zoom]); await p.waitForTimeout(300); await p.waitForFunction(() => window.harta.loaded()); await p.waitForTimeout(300); };
const apasa = async (lon, lat) => { const q = await p.evaluate((c) => window.harta.project(c), [lon, lat]); await p.touchscreen.tap(q.x, q.y); };
try {
  await p.goto(web.resolvedUrls.local[0]); await gata();
  await pas("la prima pornire se văd toate masivele pe harta țării", async () => { await p.waitForTimeout(800); });
  await pas("apăsarea pe un masiv oferă harta lui", async () => { await du(25.5, 45.5, 8); await apasa(25.5, 45.42); await p.locator("h1", { hasText: "Harta de aici" }).waitFor(); sigur(/Bucegi/.test(await jos()), await jos()); });
  await pas("lista întreagă e pe grupe", async () => { await f("harti").click(); await p.locator("h2", { hasText: "Carpații Orientali" }).waitFor(); await p.waitForTimeout(400); sigur((await p.locator(".lista.harti li").count()) === 57, "nu sunt 57"); });
  await pas("căutarea merge fără diacritice", async () => { await p.locator("#cautHarta").fill("hasmas"); sigur((await p.locator(".lista.harti li").count()) === 1 && /Cheile Bicazului/.test(await jos()), await jos()); });
  await pas("„Ia tot” aduce o grupă întreagă, apoi pornește o singură dată", async () => {
    await p.locator("#cautHarta").fill(""); const b = p.locator(".zona", { hasText: "Dealuri" }).locator("button"); await b.scrollIntoViewIfNeeded(); await b.click(); await p.waitForTimeout(150); console.log(`    ${JSON.stringify((await jos()).slice(0, 80))}`);
    await f("ruta").waitFor({ timeout: 90000 }); await p.waitForFunction(() => window.harta?.loaded()); sigur((await p.evaluate(() => JSON.parse(localStorage.puse).length)) === 5, "nu sunt 5");
  });
  await pas("cu 21 de masive pe telefon pornește și caută", async () => {
    await f("harti").click(); await p.waitForTimeout(400); const b = p.locator(".zona", { hasText: "Carpații Meridionali" }).locator("button"); await b.click(); await f("ruta").waitFor({ timeout: 200000 });
    const t = Date.now(); await p.reload(); await f("ruta").waitFor({ timeout: 60000 }); console.log(`    pornire ${Date.now() - t} ms (în browser hărțile se încarcă în memorie, pe telefon nu)`);
    await f("trasee").click(); await p.locator("#caut").fill("refugiu fagaras"); await p.locator('[data-f="loc"]').first().waitFor();
  });
  await pas("un traseu trece din Bucegi în Baiului", async () => {
    await f("trasee").click(); await f("nou").click(); await du(25.55, 45.38, 10.6); await apasa(25.4728, 45.4061); await p.locator(".reper").first().waitFor(); await apasa(25.62, 45.415); await p.locator(".cifre").waitFor(); await p.waitForTimeout(800);
    sigur(!/Linie dreaptă, /.test(await jos()), "linie dreaptă"); console.log(`    ${JSON.stringify((await jos()).slice(0, 70))}`);
  });
  await pas("fără erori în pagină", async () => sigur(!erori.length, erori.join("; ")));
} finally { await br.close(); web.httpServer.close(); }
process.exit(rau ? 1 : 0);
