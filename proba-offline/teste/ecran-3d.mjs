// Vederea 3D a traseului, în Chromium, cu hărțile adevărate și fără internet după descărcare. Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-3d.mjs [dosar-capturi]
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const capturi = process.argv[2] ?? join(tmpdir(), "ecran-3d"); mkdirSync(capturi, { recursive: true });
const web = await preview({ logLevel: "silent", preview: { port: 0, host: "127.0.0.1", proxy: {} } }), acasa = web.resolvedUrls.local[0];
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ro-RO", timezoneId: "Europe/Bucharest", permissions: ["geolocation"], geolocation: { longitude: 25.5375, latitude: 45.4115, accuracy: 8 } }), p = await c.newPage();
let rau = 0, n = 0;
const sigur = (b, t) => { if (!b) throw new Error(t); };
const linistita = () => p.waitForFunction(() => window.harta && !window.harta.isMoving() && window.harta.areTilesLoaded(), null, { timeout: 90000 });
const pas = async (ce, f) => { try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 5).join("\n    ")}`); } await p.screenshot({ path: join(capturi, `${++n}.png`), timeout: 90000 }); };
const erori = [], afara = []; p.on("pageerror", (e) => erori.push(e.message)); p.on("console", (m) => { if (/relief3d|terrain/i.test(m.text())) erori.push(m.text()); }); p.setDefaultTimeout(20000);
// Nimic din afara paginii nu ajunge la internet.
await c.route((u) => !u.href.startsWith(acasa), (r) => { if (/^https?:/.test(r.request().url())) afara.push(r.request().url()); return r.abort(); });
const f = (x, v) => p.locator(`:is(#jos, #sus, #meniu, #lateral) [data-f="${x}"]${v ? `[data-v="${v}"]` : ""}:visible`).first();
const stare = () => p.evaluate(() => ({ teren: window.harta.getTerrain(), inclinare: Math.round(window.harta.getPitch()), rotire: Math.round(window.harta.getBearing()), sursa: !!window.harta.getSource("relief3d") }));
const plata = async () => { await linistita(); const s = await stare(); sigur(!s.teren && !s.sursa && s.inclinare === 0 && s.rotire === 0, JSON.stringify(s)); };
/** Traseul întreg e pe partea liberă a ecranului: nici sub foaie, nici în afară. */
const incape = async () => { const r = await p.evaluate(async () => { const h = window.harta, j = document.querySelector("#jos").getBoundingClientRect().top, d = await h.getSource("traseu").getData(), l = d.features.at(-1).geometry.coordinates.map((q) => h.project(q)); return { total: l.length, afara: l.filter((q) => q.x < 0 || q.x > innerWidth || q.y < 0 || q.y > j).length, inalt: Math.round(Math.max(...l.map((q) => q.y)) - Math.min(...l.map((q) => q.y))), lat: Math.round(Math.max(...l.map((q) => q.x)) - Math.min(...l.map((q) => q.x))) }; }); console.log("   ", JSON.stringify(r)); sigur(!r.afara && Math.max(r.inalt, r.lat) > 200, "traseul nu încape bine"); };
const deschide = async (t) => { await f("trasee").click(); await p.locator("#caut").fill(t); await f("veziMarcat").click(); await p.locator("#jos", { hasText: "Detalii" }).waitFor(); };
try {
  await p.goto(acasa);
  for (const m of ["bucegi", "fagaras"]) { await f("harti").click(); await f("descarca", m).click(); await f("ruta").waitFor({ timeout: 90000 }); }
  await pas("fără traseu nu există butonul", async () => sigur(!(await p.locator("#b-3d").isVisible()), "se vede"));
  await pas("traseul se deschide în 2D", async () => { await deschide("Omu"); await p.locator("#b-3d").waitFor(); await plata(); });
  await pas("butonul pornește relieful, văzut dinspre vale", async () => { await p.locator("#b-3d").click(); await linistita(); const s = await stare(); sigur(s.teren?.exaggeration === 1.3 && s.inclinare === 64, JSON.stringify(s)); await incape(); });
  await pas("relieful are înălțimi adevărate", async () => { const v = await p.evaluate(() => window.harta.queryTerrainElevation([25.4567, 45.4458])); sigur(Math.abs(v / 1.3 - 2505) < 60, `la Omu: ${v / 1.3} m`); });
  await pas("înapoi, pe telefon, iese întâi din 3D", async () => { await p.goBack(); await f("detalii").waitFor(); await plata(); await p.locator("#b-3d").click(); await linistita(); sigur((await stare()).teren, "nu a pornit iar"); });
  await pas("butonul revine la harta plată", async () => { await p.locator("#b-3d").click(); await plata(); });
  await pas("acasă, harta e plată", async () => { await f("inapoi").click(); await f("acasa").click(); await plata(); });
  await pas("alt traseu se deschide iar în 2D", async () => { await deschide("Bâlea"); await plata(); });
  await pas("Făgăraș în 3D", async () => { await p.locator("#b-3d").click(); await linistita(); await incape(); });
  await pas("navigarea pornește pe harta plată", async () => { await p.locator("#b-3d").click(); await f("porneste").click(); await f("cuGps").click(); await f("opreste").waitFor(); const s = await stare(); sigur(!s.teren && s.inclinare === 0, JSON.stringify(s)); await p.evaluate(() => { for (let i = 0; i < 2; i++) document.querySelector('#jos [data-f="opreste"]').click(); }); });
  await pas("drumul găsit are și el 3D", async () => {
    await p.goto("about:blank"); await p.goto(acasa); await p.evaluate(() => localStorage.removeItem("nav")); await p.reload();
    await f("ruta").click(); await f("capat", "la").click(); await p.locator("#cautTot").fill("omu"); await p.locator('#gasiteTot [data-f="gasit"]', { hasText: "Omu" }).first().click(); await f("pornesteRuta").waitFor(); await linistita();
    await p.locator("#b-3d").click(); await linistita(); sigur((await stare()).teren, "fără relief"); await incape();
  });
  await pas("fără erori și fără relief din afară", async () => sigur(!erori.length && !afara.some((u) => /tile|terrain|dem/i.test(u)), [...erori, ...afara].join("; ")));
  console.log("cereri în afară:", [...new Set(afara.map((u) => new URL(u).host))].join() || "niciuna");
} catch (e) { rau++; console.log(`✗ ${e.message}`); await p.screenshot({ path: join(capturi, "cade.png") }); } finally { await br.close(); await web.close(); }
console.log(rau ? `${rau} greșite` : "Toate au trecut."); process.exit(rau ? 1 : 0);
