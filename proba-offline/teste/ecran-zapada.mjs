// Zăpada din satelit, în Chromium, cu hărțile și zăpada adevărate (harti/zapada/); estimarea grosimii e de probă. Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-zapada.mjs [dosar-capturi]
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const capturi = process.argv[2] ?? join(tmpdir(), "ecran-zapada"); mkdirSync(capturi, { recursive: true });
const web = await preview({ logLevel: "silent", preview: { port: 0, host: "127.0.0.1", proxy: {} } }), acasa = web.resolvedUrls.local[0];
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ro-RO", timezoneId: "Europe/Bucharest", permissions: ["geolocation"], geolocation: { longitude: 25.5375, latitude: 45.4115, accuracy: 8 } }), p = await c.newPage();
let rau = 0, n = 0;
const sigur = (b, t) => { if (!b) throw new Error(t); };
const linistita = () => p.waitForFunction(() => window.harta && !window.harta.isMoving() && window.harta.areTilesLoaded(), null, { timeout: 90000 });
const pas = async (ce, f) => { try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 5).join("\n    ")}`); } await p.screenshot({ path: join(capturi, `${++n}.png`), timeout: 90000 }); };
const erori = [], afara = []; p.on("pageerror", (e) => erori.push(e.message)); p.on("console", (m) => { if (/relief3d|terrain|zapada/i.test(m.text())) erori.push(m.text()); }); p.setDefaultTimeout(20000);
const f = (x, v) => p.locator(`:is(#jos, #sus, #meniu, #lateral) [data-f="${x}"]${v ? `[data-v="${v}"]` : ""}:visible`).first();
let semnal = true; const grosimi = [];
await c.route((u) => !u.href.startsWith(acasa), (r) => {
  const u = new URL(r.request().url());
  if (!/^https?:/.test(u.href)) return r.continue();
  if (semnal && u.host === "api.open-meteo.com" && u.searchParams.get("hourly") === "snow_depth") {
    grosimi.push(u); const t = Math.floor(Date.now() / 3600000) * 3600, alt = u.searchParams.get("elevation").split(",").map(Number);
    const l = alt.map((a) => ({ hourly: { time: [t - 3600, t], snow_depth_icon_seamless: [9, a / 10000], snow_depth_ecmwf_ifs025: [9, a / 20000], snow_depth_gfs_seamless: [9, null] } }));
    return r.fulfill({ json: l.length === 1 ? l[0] : l });
  }
  afara.push(u.href); return r.abort();
});
await c.route("**/harti/zapada/**", (r) => (semnal ? r.continue() : r.abort("internetdisconnected")));
const strat = () => p.evaluate(() => { const o = window.harta.getStyle().layers.map((l) => l.id); return { are: o.includes("zapada"), sub: o.indexOf("zapada") > o.indexOf("umbre") && o.indexOf("zapada") < o.indexOf("traseu") }; });
const jos = () => p.locator("#jos").innerText();
/** Ordinea din listă depinde de locul hărții: a doua oară căutăm același nume întreg. */
let ales = "";
const deschide = async (t) => {
  await f("trasee").click(); await p.locator("#caut").fill(t); await f("veziMarcat").waitFor();
  const r = p.locator('#jos [data-f="veziMarcat"]:visible');
  await (ales ? r.filter({ hasText: ales }) : r).first().click(); await p.locator("#jos", { hasText: "Detalii" }).waitFor();
  ales ||= (await p.locator("#jos h1").innerText()).trim();
};
try {
  await p.goto(acasa);
  for (const m of ["fagaras", "bucegi"]) { await f("harti").click(); await f("descarca", m).click(); await f("ruta").waitFor({ timeout: 90000 }); }
  await pas("oprit la început, fără strat și fără dată", async () => { sigur(!(await strat()).are && !(await p.locator("#z-data").isVisible()), "se vede"); });
  await pas("butonul pune zăpada peste relief și sub trasee, cu data la vedere", async () => {
    await f("zapada").click(); await p.locator("#z-data", { hasText: /Zăpad/ }).waitFor(); await p.evaluate(() => window.harta.jumpTo({ center: [24.62, 45.6], zoom: 11.5 })); await linistita();
    const s = await strat(); sigur(s.are && s.sub, JSON.stringify(s)); await p.locator("#z-data", { hasText: /Zăpada văzută pe \d+.*(dec|nov|ian|feb|mar|apr|mai|iun|iul|aug|sept|oct)/ }).waitFor(); console.log("   ", (await p.locator("#z-data").innerText()).replace("\n", " / "));
  });
  await pas("de departe se vede toată țara", async () => { await p.evaluate(() => window.harta.jumpTo({ center: [24.9, 46.3], zoom: 6.6 })); await linistita(); });
  await pas("pe traseu scrie cât e cu zăpadă și din ce zi", async () => { await deschide("Negoiu"); await p.locator("#randZ", { hasText: /\d (dec|nov|ian|feb|mar|apr|mai|iun|iul|aug|sept|oct)/ }).waitFor(); await linistita(); console.log("   ", await p.locator("#randZ").innerText()); });
  await pas("în 3D zăpada stă pe munte", async () => { await p.locator("#b-3d").click(); await linistita(); const s = await p.evaluate(() => ({ t: !!window.harta.getTerrain(), a: window.harta.getPaintProperty("zapada", "raster-brightness-min") })); sigur(s.t && s.a > 0.5, JSON.stringify(s)); });
  await pas("înapoi pe harta plată e iar bleu", async () => { await p.locator("#b-3d").click(); await linistita(); sigur((await p.evaluate(() => window.harta.getPaintProperty("zapada", "raster-brightness-min"))) === 0, "a rămas albă pe harta plată"); });
  await pas("ecranul cu grosimea estimată", async () => {
    await f("zapadaPeTraseu").click(); await p.locator("#jos", { hasText: "Imagini din" }).waitFor(); await p.locator("#jos .lista li").first().waitFor();
    const t = await jos(); sigur(/\d+-\d+ cm/.test(t) && /nu spune că traseul e sigur/.test(t) && /Copernicus/.test(t), t);
    sigur(grosimi.length === 1 && grosimi[0].searchParams.get("latitude").split(",").every((x) => /^\d+\.\d{1,3}$/.test(x)), "cererea de grosime");
  });
  await pas("jos de tot, sursele și avertizarea", async () => { await p.evaluate(() => { document.querySelector("#jos").scrollTop = 1e5; }); });
  await pas("fără semnal, după repornire, zăpada și grosimea rămân", async () => {
    semnal = false; await p.reload(); await p.locator("#z-data", { hasText: /Zăpad/ }).waitFor({ timeout: 40000 });
    await deschide("Negoiu"); await f("zapadaPeTraseu").click(); await p.locator("#jos", { hasText: "Imagini din" }).waitFor(); await p.locator("#jos .lista li").first().waitFor(); await f("inchidePeste").click();
  });
  await pas("butonul o scoate", async () => { await f("zapada").click(); sigur(!(await strat()).are && !(await p.locator("#z-data").isVisible()), "a rămas"); });
  await pas("fără semnal și fără fișier spune de ce", async () => { await p.evaluate(() => caches.delete("zapada")); await p.reload(); await f("ruta").waitFor({ timeout: 40000 }); await f("zapada").click(); await p.locator("#mesaj", { hasText: "nu ai semnal" }).waitFor(); sigur((await p.locator("#b-zapada").getAttribute("aria-pressed")) === "false", "a rămas pornit"); });
  await pas("fără erori și fără alte cereri în afară", async () => sigur(!erori.length && !afara.some((u) => !/ttr\.quest/.test(u)), [...erori, ...afara].join("; ")));
} catch (e) { rau++; console.log(`✗ ${e.message}`); await p.screenshot({ path: join(capturi, "cade.png") }); } finally { await br.close(); await web.close(); }
console.log(rau ? `${rau} greșite` : "Toate au trecut."); process.exit(rau ? 1 : 0);
