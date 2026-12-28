// Pasul cu harta zonei, dinaintea unui traseu 3D, în Chromium. Cere în harti/ hărțile Bucegi și traseele 3D (../proba-3d). Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-harta-3d.mjs [telefon|lat] [dosar-capturi]
// Traseul din Alpi primește o hartă de probă: fișierele Pietrei Craiului, puse sub altă țară. Se verifică pașii, nu desenul ei.
import { mkdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const lat = process.argv[2] === "lat", capturi = process.argv[3] ?? join(tmpdir(), "ecran-harta-3d"); mkdirSync(capturi, { recursive: true });
const web = await preview({ logLevel: "silent", preview: { port: 0, host: "127.0.0.1", proxy: {} } }), acasa = web.resolvedUrls.local[0];
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const c = await br.newContext({ viewport: lat ? { width: 1200, height: 750 } : { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: !lat, hasTouch: !lat, locale: "ro-RO", timezoneId: "Europe/Bucharest", colorScheme: lat ? "light" : "dark" });
const p = await c.newPage(), erori = []; p.on("pageerror", (e) => erori.push(e.message)); p.setDefaultTimeout(30000);
let rau = 0, faraTara = false;
const sigur = (b, t) => { if (!b) throw new Error(t); };
const poza = (n) => p.screenshot({ path: join(capturi, `${lat ? "lat" : "telefon"}-${n}.jpg`), type: "jpeg", quality: 88, timeout: 90000 });
const pas = async (ce, f) => { try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 5).join("\n    ")}`); await poza(`rau-${rau}`).catch(() => {}); } };
const f = (x, v) => p.locator(`:is(#jos, #sus, #meniu, #lateral) [data-f="${x}"]${v ? `[data-v="${v}"]` : ""}:visible`).first();
const pornita = () => p.waitForFunction(() => window.harta?.getSource?.("plimbari"), null, { timeout: 90000 });
const linistita = async () => { await p.waitForFunction(() => window.harta && !window.harta.isMoving(), null, { timeout: 60000 }); await p.waitForTimeout(1200); };
const dinLista = async (cauta, id) => { await f("harti").click(); await p.locator("#server", { hasText: /^$/ }).waitFor({ state: "attached" }); await p.locator("#cautHarta").fill(cauta); await f("descarca3d", id).click(); };
const puse = () => p.evaluate(() => JSON.parse(localStorage.getItem("puse") ?? "[]").map((m) => m.id).join());

const manifest = JSON.parse(readFileSync("harti/manifest.json", "utf8")), model = manifest.masive.find((m) => m.id === "craiului"), bbox = [6.68, 45.58, 7.03, 46.07];
const bucata = { id: "l10-proba", nume: "Mont Blanc", bbox, fisiere: model.fisiere.map((x) => ({ ...x, nume: x.nume.replace("craiului", "l10-proba") })) }, baza = { nume: "lume-baza.pmtiles", octeti: manifest.baza.octeti, sha256: manifest.baza.sha256 };
const mic = (o) => ({ body: JSON.stringify(o), contentType: "application/json" });
await c.route((u) => !u.href.startsWith(acasa), (r) => r.abort());
await c.route("**/harti/lume.json", (r) => r.fulfill(mic({ baza, tari: [{ id: "fr", nume: "Franța", bbox: [5, 44, 8, 47], bucati: 1, octeti: 1e7 }] })));
await c.route("**/harti/lume-fr.json", (r) => (faraTara ? r.abort() : r.fulfill(mic({ masive: [bucata] }))));
await c.route("**/harti/lume-baza.pmtiles", (r) => r.fulfill({ path: "public/pachete/romania.pmtiles" }));
await c.route("**/harti/l10-proba-*", (r) => r.fulfill({ path: `harti/${new URL(r.request().url()).pathname.split("/").pop().replace("l10-proba", "craiului")}` }));
try {
  await p.goto(acasa); await pornita();
  if (!lat) {
    await pas("din Descărcate, traseul 3D cere întâi harta zonei", async () => {
      await dinLista("jepii mici", "jepii-mici"); await f("harta3d").waitFor(); sigur((await f("harta3d").innerText()) === "Descarcă harta", await f("harta3d").innerText());
      sigur((await p.locator("#harta3d").innerText()) === "Bucegi, 6,6 MB", await p.locator("#harta3d").innerText()); sigur(!await f("descarca3d").count(), "se poate lua 3D-ul fără să alegi"); await linistita(); await poza("1-pasul-hartii");
    });
    await pas("fără internet rămâi la pas, cu motivul", async () => { await c.setOffline(true); await f("harta3d").click(); await p.locator("#mesaj", { hasText: "Ai internet?" }).waitFor(); await f("harta3d").waitFor(); await c.setOffline(false); });
    await pas("oprită din drum, descărcarea te întoarce la pas", async () => {
      let lasa; const poarta = new Promise((ok) => { lasa = ok; }), tine = async (r) => { await poarta; await r.abort(); }; await c.route("**/harti/bucegi-harta.pmtiles", tine);
      await f("harta3d").click(); await p.locator("#stare", { hasText: /Pornesc|%/ }).waitFor(); await p.waitForTimeout(1500); await f("inapoi").click(); await f("harta3d").waitFor(); lasa(); await c.unroute("**/harti/bucegi-harta.pmtiles", tine); sigur(await puse() === "", await puse());
    });
    await pas("după hartă se deschide singur pasul 3D", async () => {
      await f("harta3d").click(); await f("descarca3d", "jepii-mici").waitFor({ timeout: 90000 }); sigur(await puse() === "bucegi", await puse()); await p.locator("#mesaj", { hasText: "Harta zonei e pe telefon. Acum ia traseul în 3D." }).waitFor(); await linistita(); await poza("2-pasul-3d");
      await f("descarca3d").click(); await f("plimba").waitFor(); await linistita(); await poza("3-gata");
    });
    await pas("cu harta pe telefon, alt traseu de acolo se ia direct din listă", async () => { await f("inchidePeste").click(); await dinLista("brana", "brana-mare"); await f("arata3d", "brana-mare").waitFor(); sigur(await puse() === "bucegi", await puse()); });
    await pas("„Continuă fără hartă” duce la traseu și nu mai întreabă", async () => {
      await dinLista("iezer", "papusa-iezer"); await f("harta3d").waitFor(); sigur((await p.locator("#harta3d").innerText()).startsWith("Iezer-Păpușa, "), await p.locator("#harta3d").innerText()); await f("fara3d").click(); await f("descarca3d", "papusa-iezer").click(); await f("plimba").waitFor(); sigur(await puse() === "bucegi", await puse());
    });
    await pas("un traseu descărcat deja cere harta la următoarea pornire, dar fără internet pornește", async () => {
      await p.reload(); await pornita(); await f("harti").click(); await p.locator("#server", { hasText: /^$/ }).waitFor({ state: "attached" }); await f("arata3d", "papusa-iezer").click(); await f("harta3d").waitFor(); sigur((await p.locator(".pasi").innerText()).includes("pe telefon"), await p.locator(".pasi").innerText());
      await f("inchidePeste").click(); await f("harti").click(); await c.setOffline(true); await f("arata3d", "papusa-iezer").click(); await f("plimba").waitFor(); await c.setOffline(false); await f("inchidePeste").click();
    });
  }
  else await pas("în România, cu internet, harta se vede deja: niciun pas în plus", async () => { await f("harti").click(); await p.locator("#server", { hasText: /^$/ }).waitFor({ state: "attached" }); await p.locator("#cautHarta").fill("jepii mici"); await f("descarca3d", "jepii-mici").click(); await f("arata3d", "jepii-mici").click(); await f("plimba").waitFor(); await f("inchidePeste").click(); });
  await pas("în Alpi, dacă lista țării nu vine, se poate căuta iar", async () => {
    faraTara = true; await p.evaluate(() => window.harta.jumpTo({ center: [6.87, 45.83], zoom: 11 })); await linistita(); await p.locator('.semn-3d[aria-label^="UTMB 1 "], .semn-3d[aria-label^="UTMB 1:"], .semn-3d[aria-label*="UTMB 1"]').first().evaluate((e) => e.click());
    await p.locator("#harta3d", { hasText: "Nu ajung la serverul de hărți" }).waitFor(); sigur((await f("harta3d").innerText()) === "Mai caută", await f("harta3d").innerText()); faraTara = false; await f("harta3d").click(); await p.locator("#harta3d", { hasText: "Mont Blanc, " }).waitFor(); await linistita(); await poza("4-alpi");
  });
  await pas("după harta din Alpi revine la același traseu", async () => { await f("harta3d").click(); await f(lat ? "plimba" : "descarca3d").waitFor({ timeout: 90000 }); sigur((await puse()).endsWith("l10-proba"), await puse()); await linistita(); await poza("5-alpi-gata"); });
  if (erori.length) { rau++; console.log("✗ erori în pagină:", erori.slice(0, 5)); }
} finally { await br.close(); await web.close(); }
console.log(rau ? `${rau} rele` : `Toate bune. Capturi în ${capturi}`); process.exit(rau ? 1 : 0);
