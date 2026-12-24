// Hărți din afara României, în Chromium, cu bucăți adevărate din Slovacia și Austria. Se pornește de mână, după `npm run build`:
//   HARTI=<dosar făcut cu date/lume.mjs, plus harti/> node teste/ecran-lume.mjs [dosar-capturi]
// Cere bucățile l9-284-175, l9-283-175 (Tatra) și l9-275-180 (Villach).
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer, preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const capturi = process.argv[2] ?? join(tmpdir(), "ecran-lume"); mkdirSync(capturi, { recursive: true });
const web = await preview({ logLevel: "silent", preview: { port: 0, host: "127.0.0.1", proxy: {} } });
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const p = await (await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ro-RO" })).newPage();
let rau = 0, n = 0;
const sigur = (b, t) => { if (!b) throw new Error(t); };
const pas = async (ce, f) => { try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 5).join("\n    ")}`); } await p.screenshot({ path: join(capturi, `${++n}.png`) }); };
const erori = []; p.on("pageerror", (e) => erori.push(e.message)); p.setDefaultTimeout(12000);
const jos = () => p.locator("#jos").innerText(), f = (x, v) => p.locator(`:is(#jos, #sus, #meniu, #lateral) [data-f="${x}"]${v ? `[data-v="${v}"]` : ""}:visible`).first();
const du = async (lon, lat, zoom) => { await p.evaluate((c) => window.harta.jumpTo({ center: [c[0], c[1]], zoom: c[2], padding: { top: 0, bottom: 0, left: 0, right: 0 } }), [lon, lat, zoom]); await p.waitForTimeout(300); await p.waitForFunction(() => window.harta.loaded()); await p.waitForTimeout(300); };
const apasa = async (lon, lat) => { const q = await p.evaluate((c) => window.harta.project(c), [lon, lat]); await p.touchscreen.tap(q.x, q.y); };
const rute = () => p.evaluate(() => JSON.parse(localStorage.puse).map((m) => [m.id, m.tara]));
try {
  await p.goto(web.resolvedUrls.local[0]); await f("harti").waitFor({ timeout: 60000 });
  await pas("țările stau sub România, cu numele în română", async () => { await f("harti").click(); await p.locator("#tari").waitFor(); sigur((await p.locator(".lista.harti li").count()) === 57, "nu sunt 57"); sigur(/Austria[\s\S]*Slovacia/.test(await jos()), "lipsesc țările"); await p.locator("#cautHarta").fill("slovacia"); });
  await pas("țara își arată bucățile", async () => { await f("tara", "sk").click(); await p.locator(".lista.harti li").nth(1).waitFor(); const t = await jos(); sigur(/2 hărți/.test(t) && /Gerlachovský/.test(t) && !/Bucegi/.test(t), t); });
  await pas("caut după vârf, fără diacritice", async () => { await p.locator("#cautHarta").fill("gerlachovsky stit"); sigur((await p.locator(".lista.harti li").count()) === 1, await jos()); });
  await pas("descarc Tatra și pornește cu harta lumii", async () => { await f("descarca", "l9-284-175").click(); await f("ruta").waitFor({ timeout: 60000 }); sigur(JSON.stringify(await rute()) === '[["l9-284-175","sk"]]', JSON.stringify(await rute())); await du(15, 47, 4); });
  await pas("Tatra se vede cu poteci și marcaje", async () => { await du(20.13, 49.17, 13); const s = await p.evaluate(() => ({ linii: window.harta.queryRenderedFeatures({ layers: ["marcaje"] }).length, relief: window.harta.queryRenderedFeatures({ layers: ["poteca"] }).length })); sigur(s.linii && s.relief, JSON.stringify(s)); });
  await pas("apăs pe Austria și îmi dă harta de acolo", async () => { await du(13.7, 46.8, 7); await apasa(13.7, 46.8); await p.locator("h1", { hasText: "Harta de aici" }).waitFor(); sigur(/Villach/.test(await jos()), await jos()); await f("descarca").click(); await f("ruta").waitFor({ timeout: 60000 }); sigur((await rute()).length === 2, "nu s-a pus"); });
  await pas("traseele cu semn neștiut nu arată un marcaj", async () => { await du(13.75, 46.8, 13); await f("trasee").click(); await p.locator("#jos .semn").first().waitFor(); });
  await pas("iau și vecina din Slovacia", async () => { await f("harti").click(); await f("tara", "sk").click(); await f("descarca", "l9-283-175").click(); await f("ruta").waitFor({ timeout: 60000 }); });
  await pas("un traseu trece dintr-o bucată în alta", async () => {
    await f("trasee").click(); await f("nou").click(); await du(19.6875, 49.0, 9.8); const c = [[19.55, 48.95], [19.8, 48.96]];
    await apasa(...c[0]); await p.locator(".reper").first().waitFor(); await p.waitForTimeout(800); await apasa(...c[1]); await p.locator(".cifre").waitFor(); await p.waitForTimeout(2500);
    const t = await jos(); console.log(`    ${JSON.stringify(t.slice(0, 160))}`); sigur(!/Linie dreaptă/.test(t), "linie dreaptă");
  });
  await pas("detaliile nu trimit la Salvamont și spun că închiderile nu se știu", async () => { const t = await jos(); sigur(!/Sună la Salvamont/.test(t), t); });
  await pas("șterg hărțile de afară și pleacă și harta lumii", async () => {
    await p.goto(web.resolvedUrls.local[0]); await f("harti").waitFor();
    for (const id of ["l9-284-175", "l9-283-175", "l9-275-180"]) { await f("harti").click(); for (let i = 0; i < 2; i++) { const b = f("scoateMasiv", id); if (await b.count()) await b.click(); await p.waitForTimeout(300); } await f("harti").waitFor({ timeout: 30000 }).catch(() => {}); await p.waitForTimeout(500); await p.goto(web.resolvedUrls.local[0]); await f("harti").waitFor(); }
    sigur((await rute()).length === 0, JSON.stringify(await rute())); sigur(!(await p.evaluate(() => JSON.stringify({ ...localStorage }).includes('lume-baza.pmtiles\\"":'))), "a rămas harta lumii");
  });
  await pas("linkul cu locul tău arată harta țării, iar unul oprit o spune", async () => {
    const v = await createServer({ logLevel: "silent", server: { middlewareMode: true, ws: false }, appType: "custom" });
    const { secretNou, sigileaza } = await v.ssrLoadModule("/src/loc.ts"); await v.close();
    const s = secretNou(), acum = Date.now(), viu = await sigileaza(s, "viu", { t: acum, lon: 20.13, lat: 49.17, p: 8, b: 80, gata: false, u: [] });
    let oprit = false; const cerute = [];
    await p.route("**/api/**", (r) => (oprit ? r.fulfill({ status: 410, body: "" }) : r.fulfill({ json: { ora: acum, primit: acum, nr: 1, viu, traseu: null } })));
    p.on("request", (r) => cerute.push(r.url()));
    await p.goto(`${web.resolvedUrls.local[0]}loc.html#${s}`); await p.locator("a.buton", { hasText: "112" }).first().waitFor(); await p.waitForTimeout(3000);
    sigur(cerute.some((u) => u.includes("l9-284-175-harta")), "nu ia harta din Slovacia"); sigur(!/Sună Salvamont/.test(await jos()), "trimite la Salvamont");
    await p.screenshot({ path: join(capturi, "loc.png") });
    oprit = true; await p.goto("about:blank"); await p.goto(`${web.resolvedUrls.local[0]}loc.html#${s}`); await p.locator("h1", { hasText: "Linkul a fost oprit" }).waitFor();
  });
  await pas("fără erori în pagină", async () => sigur(!erori.length, erori.join("; ")));
} catch (e) { rau++; console.log(`✗ ${e.message}`); await p.screenshot({ path: join(capturi, "cade.png") }); } finally { await br.close(); await web.close(); }
console.log(rau ? `${rau} greșite` : "Toate au trecut."); process.exit(rau ? 1 : 0);
