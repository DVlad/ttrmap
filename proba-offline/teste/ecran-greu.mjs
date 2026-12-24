// Lanțuri, grade și închideri de iarnă, în Chromium, cu hărțile adevărate. Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-greu.mjs [dosar-capturi]
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const capturi = process.argv[2] ?? join(tmpdir(), "ecran-greu"); mkdirSync(capturi, { recursive: true });
const web = await preview({ logLevel: "silent", preview: { port: 0, host: "127.0.0.1", proxy: {} } });
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const BUSTENI = { longitude: 25.5375, latitude: 45.4115, accuracy: 8 };
const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ro-RO", permissions: ["geolocation"], geolocation: BUSTENI }), p = await c.newPage();
let rau = 0, n = 0;
const sigur = (b, t) => { if (!b) throw new Error(t); };
const pas = async (ce, f) => { try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 5).join("\n    ")}`); } await p.screenshot({ path: join(capturi, `${++n}.png`) }); };
const erori = []; p.on("pageerror", (e) => erori.push(e.message)); p.setDefaultTimeout(10000);
await p.clock.setFixedTime(new Date("2026-12-24T09:00:00"));
const jos = () => p.locator("#jos").innerText(), f = (x, v) => p.locator(`:is(#jos, #sus, #meniu, #lateral) [data-f="${x}"]${v ? `[data-v="${v}"]` : ""}:visible`).first();
const cauta = async (t, rezultat) => { await p.locator("#cautTot").fill(t); await p.locator('#gasiteTot [data-f="gasit"]', { hasText: rezultat }).first().click(); };
const drum = () => f("pornesteRuta").waitFor();
/** Dintr-o mișcare: ecranul de navigare se redesenează la fiecare poziție. */
const apasa = (s) => p.evaluate((x) => document.querySelector(x).click(), s);
try {
  await p.goto(web.resolvedUrls.local[0]); await f("harti").click(); await f("descarca", "bucegi").click(); await f("ruta").waitFor({ timeout: 60000 });
  await pas("potecile închise se văd pe hartă", async () => { await p.evaluate(() => window.harta.jumpTo({ center: [25.49, 45.42], zoom: 12 })); await p.waitForTimeout(2500); sigur((await p.evaluate(() => window.harta.queryRenderedFeatures({ layers: ["inchise"] }).length)) > 3, "nu se văd"); });
  await pas("iarna, drumul spre Omu nu trece pe nimic închis", async () => { await f("ruta").click(); await f("capat", "la").click(); await cauta("omu", "Omu"); await drum(); await f("detalii").click(); const t = await jos(); sigur(/Atenție pe drum/.test(t) && /Iarnă peste 1.800 m/.test(t) && !/Închis acum/.test(t), t.slice(0, 900)); });
  await pas("pe Babele – Omu spune că poate fi închisă", async () => { await c.setGeolocation({ longitude: 25.4749, latitude: 45.4050, accuracy: 8 }); await p.goto("about:blank"); await p.goto(web.resolvedUrls.local[0]); await f("ruta").click(); await f("capat", "la").click(); await cauta("omu", "Omu"); await drum(); await f("detalii").click(); const t = await jos(); sigur(/Babele – Omu poate fi închisă iarna/.test(t) && !/Închis acum/.test(t), t.slice(0, 900)); await p.locator("#jos").evaluate((e) => e.scrollTo(0, 330)); });
  await pas("de pe o potecă închisă, spune ce e închis și cine zice", async () => { await c.setGeolocation({ longitude: 25.4960, latitude: 45.4075, accuracy: 8 }); await p.goto("about:blank"); await p.goto(web.resolvedUrls.local[0]); await f("ruta").click(); await f("capat", "la").click(); await cauta("bușteni", "Bușteni"); await drum(); await f("detalii").click(); const t = await jos(); sigur(/Închis acum: Jepii Mici/.test(t) && /Salvamont Prahova/.test(t) && /lanțuri/.test(t), t.slice(0, 900)); await p.locator("#jos").evaluate((e) => e.scrollTo(0, 330)); });
  await pas("vara, aceeași potecă nu mai e închisă", async () => { await p.clock.setFixedTime(new Date("2027-08-10T09:00:00")); await p.goto("about:blank"); await p.goto(web.resolvedUrls.local[0]); await f("ruta").click(); await f("capat", "la").click(); await cauta("omu", "Omu"); await drum(); await f("detalii").click(); const t = await jos(); sigur(!/Închis acum|Iarnă peste/.test(t), t.slice(0, 900)); });
  await pas("o listă mai nouă de pe site se ia singură", async () => {
    await p.route("**/inchideri.json", async (r) => { const x = await (await r.fetch()).json(); await r.fulfill({ json: { v: "2027-08-09", linii: x.linii.filter((l) => l.nume === "Valea Cerbului").map((l) => ({ ...l, luni: undefined, de: "2027-08-01", nume: "Probă nouă" })) } }).catch(() => {}); });
    await p.evaluate(() => window.dispatchEvent(new Event("online"))); await p.waitForFunction(() => localStorage.getItem("inchideri")?.includes("Probă nouă"));
    await p.unrouteAll({ behavior: "ignoreErrors" }); await p.goto("about:blank"); await p.goto(web.resolvedUrls.local[0]); await f("ruta").waitFor(); await p.evaluate(() => window.harta.jumpTo({ center: [25.48, 45.44], zoom: 12 })); await p.waitForTimeout(2500);
    sigur((await p.evaluate(() => [...new Set(window.harta.queryRenderedFeatures({ layers: ["inchise"] }).map((x) => x.properties.nume))].join())) === "Probă nouă", "lista veche");
  });
  await pas("fără erori în pagină", async () => sigur(!erori.length, erori.join("; ")));
} catch (e) { rau++; console.log(`✗ ${e.message}`); await p.screenshot({ path: join(capturi, "cade.png") }); } finally { await br.close(); await web.close(); }
console.log(rau ? `${rau} greșite` : "Toate au trecut."); process.exit(rau ? 1 : 0);
