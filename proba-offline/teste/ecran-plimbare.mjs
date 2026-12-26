// Plimbarea 3D deschisă din hartă, în Chromium, pe telefon și pe ecran lat, fără internet după descărcare. Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-plimbare.mjs [telefon|lat] [dosar-capturi]
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const lat = process.argv[2] === "lat", capturi = process.argv[3] ?? join(tmpdir(), "ecran-plimbare"); mkdirSync(capturi, { recursive: true });
const web = await preview({ logLevel: "silent", preview: { port: 0, host: "127.0.0.1", proxy: {} } }), acasa = web.resolvedUrls.local[0];
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const c = await br.newContext({ viewport: lat ? { width: 1440, height: 900 } : { width: 390, height: 844 }, isMobile: !lat, hasTouch: !lat, locale: "ro-RO", timezoneId: "Europe/Bucharest", colorScheme: lat ? "light" : "dark" }), p = await c.newPage();
let rau = 0, n = 0;
const sigur = (b, t) => { if (!b) throw new Error(t); };
const pas = async (ce, f) => { try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 5).join("\n    ")}`); } await p.screenshot({ path: join(capturi, `${lat ? "lat" : "telefon"}-${++n}.jpg`), type: "jpeg", quality: 85, timeout: 90000 }).catch((e) => console.log("    fără captură:", e.message.split("\n")[0])); };
const erori = [], afara = []; p.on("pageerror", (e) => erori.push(e.message)); p.setDefaultTimeout(30000);
await c.route((u) => !u.href.startsWith(acasa), (r) => { if (/^https?:/.test(r.request().url())) afara.push(r.request().url()); return r.abort(); });
const f = (x, v) => p.locator(`:is(#jos, #sus, #meniu, #lateral) [data-f="${x}"]${v ? `[data-v="${v}"]` : ""}:visible`).first();
const cadru = p.frameLocator("#plimbare"), gata = () => cadru.locator("body.gata").waitFor({ timeout: 90000 }), metri = () => cadru.locator("#metri").innerText().then(parseFloat), cutie = (s) => p.locator(s).boundingBox();
const linistita = () => p.waitForFunction(() => window.harta && !window.harta.isMoving(), null, { timeout: 60000 }), deschisa = () => p.locator("#plimbare").count();
/** Sare la un metru cu glisorul din pagina 3D. */
const sari = (m) => cadru.locator("#glis").evaluate((e, v) => { e.value = v; e.dispatchEvent(new Event("input")); }, m);
const pana = async (g, ce) => { for (let i = 0; i < 60; i++) { if (await g()) return; await p.waitForTimeout(500); } throw new Error(ce); };
const locul = () => p.evaluate(() => { const e = document.querySelector(".eu.mers")?.getBoundingClientRect(), q = document.querySelector("#harta").getBoundingClientRect(); return e && { x: e.x + e.width / 2 - q.x, y: e.y + e.height / 2 - q.y, l: q.width, i: q.height }; });
const MIJLOC = [25.4876, 45.4091];
if (!lat) await (await c.newCDPSession(p)).send("Emulation.setSafeAreaInsetsOverride", { insets: { top: 40, bottom: 24 } });
try {
  await p.goto(acasa);
  await f("harti").click(); await f("descarca", "bucegi").click(); await (lat ? p.locator("#cautAcasa") : f("ruta")).waitFor({ timeout: 90000 }); await p.waitForFunction(() => window.harta?.getSource("plimbari"), null, { timeout: 60000 });
  await pas("de departe e doar semnul 3D", async () => { await p.evaluate((x) => window.harta.jumpTo({ center: x, zoom: 11 }), MIJLOC); await p.waitForTimeout(1500); await p.locator(".semn-3d").waitFor(); });
  await pas("de aproape se vede bucata, cu zonele periculoase", async () => { await p.evaluate((x) => window.harta.jumpTo({ center: x, zoom: 15.5 }), MIJLOC); await p.waitForFunction(() => window.harta.queryRenderedFeatures({ layers: ["plimbari"] }).some((q) => q.properties.rau), null, { timeout: 30000 }); await p.waitForTimeout(1500); });
  await pas("semnul deschide fișa", async () => { await p.locator(".semn-3d").click(); await f("plimba").waitFor(); await linistita(); });
  await pas("se deschide plimbarea", async () => { await f("plimba").click(); await gata(); if (lat) { const a = await cutie("#plimbare"), b = await cutie("#harta"); sigur(Math.abs(a.width - b.x) < 2 && b.width > 400, JSON.stringify([a, b])); } });
  if (!lat) await pas("pe telefon harta vine de jos", async () => { await cadru.locator("#cuharta").click(); await p.waitForFunction(() => document.documentElement.classList.contains("cu-harta")); const a = await cutie("#plimbare"), b = await cutie("#harta"); sigur(Math.abs(a.height - b.y) < 2 && b.height > 250, JSON.stringify([a, b])); await pana(async () => await cadru.locator("#cuharta").getAttribute("aria-pressed") === "true", "butonul nu e apăsat"); });
  if (!lat) await pas("butoanele nu intră sub ceas", async () => { const q = await cutie("#plimbare"), b = await cadru.locator("#inapoi").boundingBox(); sigur(b.y - q.y >= 50, JSON.stringify([b, q])); sigur(await cadru.locator("html").evaluate((e) => e.style.getPropertyValue("--jos")) === "0px", "marginea de jos, deși sub ea e harta"); });
  await pas("locul de pe hartă merge cu tine", async () => { await sari(300); await pana(async () => await metri() === 300, "nu a sărit"); await pana(async () => { const q = await locul(); return q && q.x > q.l * 0.2 && q.x < q.l * 0.8 && q.y > q.i * 0.2 && q.y < q.i * 0.8; }, "locul nu se vede pe hartă"); await p.waitForTimeout(1500); });
  await pas("o apăsare pe hartă te duce acolo", async () => {
    await linistita(); const [x, y] = await p.evaluate(async () => { const d = await window.harta.getSource("plimbari").getData(), g = d.features[0].geometry.coordinates[60], q = window.harta.project(g), r = document.querySelector("#harta").getBoundingClientRect(); return [q.x + r.x, q.y + r.y]; });
    if (lat) await p.mouse.click(x, y); else await p.touchscreen.tap(x, y); await pana(async () => Math.abs(await metri() - 240) <= 4, `a rămas la ${await metri()} m`);
  });
  await pas("înapoi închide plimbarea, nu aplicația", async () => { if (lat) await p.keyboard.press("Escape"); else await p.goBack(); await pana(async () => !(await deschisa()), "e tot deschisă"); await f("plimba").waitFor(); sigur((await f("plimba").innerText()).startsWith("Continuă de la 2"), await f("plimba").innerText()); sigur(await cutie("#harta").then((b) => b.y === 0 && b.x === 0), "harta nu a revenit"); sigur(await p.locator(".eu.mers").count() === 0, "a rămas săgeata"); });
  await pas("pe site, fără internet, se întoarce la fișă și spune de ce", async () => { await c.setOffline(true); await f("plimba").click(); await pana(async () => !(await deschisa()), "a rămas cadrul gol"); await p.locator("#mesaj", { hasText: "nu s-a deschis" }).waitFor(); });
  // În aplicația de Android, fișierele vin din APK. Aici le dă testul din dist, cu rețeaua oprită.
  await c.route((u) => u.pathname.startsWith("/plimbare/"), (r) => r.fulfill({ path: join("dist", new URL(r.request().url()).pathname) }));
  await pas("în aplicație continuă de unde ai rămas, fără internet", async () => { await f("plimba").click(); await gata(); sigur(Math.abs(await metri() - 240) <= 4, `${await metri()} m`); await c.setOffline(false); });
  await pas("butonul din pagină te întoarce la hartă", async () => { await cadru.locator("#inapoi").click(); await pana(async () => !(await deschisa()), "e tot deschisă"); });
  await pas("fișa traseului marcat spune că are 3D", async () => {
    await f("inchidePeste").click(); await f("trasee").click(); await p.locator("#caut").fill("Padina"); await p.locator('[data-f="veziMarcat"]', { hasText: "Bușteni" }).first().click(); await f("plimbare").waitFor(); await linistita();
  });
  await pas("fără erori și fără cereri în afară", async () => { const x = afara.filter((u) => !/open-meteo|harta\.ttr/.test(u)); sigur(!erori.length && !x.length, [...erori, ...x].join("; ")); });
} catch (e) { rau++; console.log(`✗ ${e.message}`); await p.screenshot({ path: join(capturi, "cade.png") }).catch(() => {}); } finally { await br.close(); await web.close(); }
console.log(rau ? `${rau} greșite` : "Toate au trecut."); process.exit(rau ? 1 : 0);
