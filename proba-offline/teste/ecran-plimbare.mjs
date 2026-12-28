// Plimbările 3D, în Chromium: pe telefon se descarcă la alegere și merg fără internet, pe ecran lat vin singure de pe site. Cere harti/3d.json (../proba-3d). Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-plimbare.mjs [telefon|lat] [dosar-capturi]      cu DOAR="al doilea|prin horn" rulează doar pașii care au vorbele astea în nume
import { mkdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const lat = process.argv[2] === "lat", capturi = process.argv[3] ?? join(tmpdir(), "ecran-plimbare"); mkdirSync(capturi, { recursive: true });
const web = await preview({ logLevel: "silent", preview: { port: 0, host: "127.0.0.1", proxy: {} } }), acasa = web.resolvedUrls.local[0];
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const c = await br.newContext({ viewport: lat ? { width: 1200, height: 750 } : { width: 390, height: 844 }, isMobile: !lat, hasTouch: !lat, locale: "ro-RO", timezoneId: "Europe/Bucharest", colorScheme: lat ? "light" : "dark" }), p = await c.newPage();
let rau = 0, n = 0;
const sigur = (b, t) => { if (!b) throw new Error(t); };
const pas = async (ce, f) => { if (process.env.DOAR && !new RegExp(process.env.DOAR).test(ce)) return; try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 5).join("\n    ")}`); } await p.screenshot({ path: join(capturi, `${lat ? "lat" : "telefon"}-${++n}.jpg`), type: "jpeg", quality: 85, timeout: 90000 }).catch((e) => console.log("    fără captură:", e.message.split("\n")[0])); };
const erori = [], afara = []; p.on("pageerror", (e) => erori.push(e.message)); p.setDefaultTimeout(30000);
await c.route((u) => !u.href.startsWith(acasa), (r) => { if (/^https?:/.test(r.request().url())) afara.push(r.request().url()); return r.abort(); });
const f = (x, v) => p.locator(`:is(#jos, #sus, #meniu, #lateral) [data-f="${x}"]${v ? `[data-v="${v}"]` : ""}:visible`).first();
const cadru = p.frameLocator("#plimbare"), gata = () => cadru.locator("body.gata").waitFor({ timeout: 90000 }), metri = () => cadru.locator("#metri").innerText().then((t) => parseInt(t.replace(".", ""))), cutie = (s) => p.locator(s).boundingBox();
const linistita = () => p.waitForFunction(() => window.harta && !window.harta.isMoving(), null, { timeout: 60000 }), deschisa = () => p.locator("#plimbare").count();
/** Sare la un metru cu glisorul din pagina 3D. */
const sari = (m) => cadru.locator("#glis").evaluate((e, v) => { e.value = v; e.dispatchEvent(new Event("input")); }, m);
const pana = async (g, ce) => { for (let i = 0; i < 60; i++) { if (await g()) return; await p.waitForTimeout(500); } throw new Error(ce); };
const locul = () => p.evaluate(() => { const e = document.querySelector(".eu.mers")?.getBoundingClientRect(), q = document.querySelector("#harta").getBoundingClientRect(); return e && { x: e.x + e.width / 2 - q.x, y: e.y + e.height / 2 - q.y, l: q.width, i: q.height }; });
const semn = (nume) => p.locator(`.semn-3d[aria-label^="${nume} în 3D"]`), plimbari = JSON.parse(readFileSync("harti/3d.json", "utf8")).trasee;
const toateId = plimbari.map((x) => x.id).sort().join();
/** Câte plimbări au dungă pe hartă. */
const dungi = () => p.evaluate(async () => (await window.harta.getSource("plimbari").getData()).features.filter((x) => !x.properties.rau).map((x) => x.properties.id).sort().join());
/** Unde vine pe ecran un metru de pe Jepii Mici. */
const peEcran = (m) => p.evaluate(async ([m, id]) => { const d = await window.harta.getSource("plimbari").getData(), q = window.harta.project(d.features.find((x) => x.properties.id === id && !x.properties.rau).geometry.coordinates[m / 4]), r = document.querySelector("#harta").getBoundingClientRect(); return [q.x + r.x, q.y + r.y]; }, [m, "jepii-mici"]);
const apasa = ([x, y]) => (lat ? p.mouse.click(x, y) : p.touchscreen.tap(x, y)), start = async () => parseInt((await p.locator("#jos .start b").innerText()).replace(".", "")), aproape = async (m, cat = 4) => pana(async () => Math.abs(await start() - m) <= cat, `startul e la ${await start()} m, nu la ${m}`);
const MIJLOC = [25.4876, 45.4091];
if (!lat) await (await c.newCDPSession(p)).send("Emulation.setSafeAreaInsetsOverride", { insets: { top: 40, bottom: 24 } });
try {
  await p.goto(acasa);
  await f("harti").click(); await f("descarca", "bucegi").click(); await (lat ? p.locator("#cautAcasa") : f("ruta")).waitFor({ timeout: 90000 }); await p.waitForFunction(() => window.harta?.getSource("plimbari"), null, { timeout: 60000 });
  await pas("de departe se vede semnul 3D", async () => { await p.evaluate((x) => window.harta.jumpTo({ center: x, zoom: 11 }), MIJLOC); await p.waitForTimeout(1500); await semn("Jepii Mici").waitFor(); await semn("Brâna Mare a Caraimanului").waitFor(); });
  await pas("cât alegi destinația, semnele 3D nu stau în cale", async () => {
    const loc = await semn("Jepii Mici").boundingBox(); await f(lat ? "planifica" : "ruta").click(); await f("capat", "la").waitFor(); sigur(!await semn("Jepii Mici").isVisible(), "semnul a rămas pe hartă");
    if (lat) await apasa([loc.x - 60, loc.y + 60]); await apasa([loc.x + loc.width / 2, loc.y + loc.height / 2]); await p.waitForTimeout(700); sigur(!await f("plimba").count() && !await f("descarca3d").count(), "s-a deschis traseul 3D");
    await pana(async () => !(await f("capat", "la").getAttribute("aria-label")).includes("Alege"), await f("capat", "la").getAttribute("aria-label"));
    await f("inapoi").click(); await semn("Jepii Mici").waitFor(); await p.evaluate((x) => window.harta.jumpTo({ center: x, zoom: 11 }), MIJLOC); await p.waitForTimeout(500);
  });
  if (!lat) await pas("și nedescărcate, plimbările se văd pe hartă, iar fișa spune cât ocupă", async () => {
    sigur(await dungi() === toateId, await dungi()); sigur(await p.locator(".semn-3d.de-luat").count() === plimbari.length, "semnele nu spun că sunt de descărcat");
    await semn("Jepii Mici").click(); await f("descarca3d", "jepii-mici").waitFor(); sigur((await f("descarca3d").innerText()) === "Descarcă, 0,3 MB", await f("descarca3d").innerText());
    await linistita(); await p.waitForTimeout(800); await p.screenshot({ path: join(capturi, "telefon-de-luat.jpg"), type: "jpeg", quality: 85 }); await f("inchidePeste").click();
  });
  // Închiderile de iarnă de pe Jepii Mici țin din noiembrie până în iunie (public/inchideri.json).
  if (new Date().getMonth() > 9 || new Date().getMonth() < 6) await pas("iarna, semnul și fișa spun că poteca e închisă, iar dunga rămâne sub linia de închis", async () => {
    sigur((await semn("Jepii Mici").getAttribute("aria-label")).includes("potecă închisă acum"), "semnul nu spune"); sigur(!(await semn("UTMB 1: Chamonix – Les Houches").getAttribute("aria-label")).includes("închisă"), "spune și unde nu e");
    await semn("Jepii Mici").click(); sigur((await f("deCeInchis").innerText()).startsWith("Închis acum: Jepii Mici"), await f("deCeInchis").innerText()); await f("deCeInchis").click(); await p.locator("#mesaj", { hasText: "Salvamont Prahova" }).waitFor();
    sigur(await p.evaluate(() => { const l = window.harta.getStyle().layers.map((x) => x.id); return l.indexOf("plimbari") < l.indexOf("inchise-contur"); }), "dunga acoperă linia de închis"); await f("inchidePeste").click();
  });
  if (!lat) await pas("fără internet spune de ce nu se descarcă, apoi se descarcă pe loc", async () => {
    await semn("Jepii Mici").click(); await c.setOffline(true); await f("descarca3d").click(); await p.locator("#mesaj", { hasText: "Ai internet?" }).waitFor(); sigur((await f("descarca3d").innerText()) === "Descarcă, 0,3 MB" && await f("descarca3d").isEnabled(), "butonul nu și-a revenit");
    await c.setOffline(false); await f("descarca3d").click(); await f("plimba").waitFor();  sigur(await p.locator(".semn-3d.de-luat").count() === plimbari.length - 1, "semnul nu s-a schimbat"); await f("inchidePeste").click();
  });
  if (lat) await pas("pe calculator nu trebuie descărcate", async () => { await pana(async () => await dungi() === toateId, await dungi()); sigur(await p.locator(".semn-3d.de-luat").count() === 0, "cere descărcare"); });
  await pas("de aproape se vede bucata, cu zonele periculoase", async () => { await p.evaluate((x) => window.harta.jumpTo({ center: x, zoom: 15.5 }), MIJLOC); await p.waitForFunction(() => window.harta.queryRenderedFeatures({ layers: ["plimbari"] }).some((q) => q.properties.rau), null, { timeout: 30000 }); await p.waitForTimeout(1500); });
  await pas("semnul deschide fișa", async () => { await semn("Jepii Mici").click(); await f("plimba").waitFor(); await linistita(); });
  await pas("butoanele mută startul din 10 în 10 m și la zona periculoasă următoare", async () => { await f("pas3d", "10").click(); sigur(await start() === 10, `${await start()}`); await f("pas3d", "zona").click(); await f("pas3d", "zona").click(); sigur(await start() === 281, `${await start()}`); await f("pas3d", "-10").click(); sigur(await start() === 271, `${await start()}`); });
  await pas("sensul: startul rămâne în același loc, metrii și zonele se întorc", async () => {
    const loc = () => cutie(".start-3d"), sens = (v) => f("sens3d", v).click(), apasat = () => f("sens3d", "1").getAttribute("aria-pressed");
    await linistita(); const a = await loc(); await sens("1"); await linistita(); const b = await loc(); sigur((await p.locator("#jos .start b").innerText()).startsWith("3.277 m"), await p.locator("#jos .start b").innerText()); sigur(await apasat() === "true", "Urcare nu e apăsat"); sigur(Math.abs(a.y - b.y) < 3 && Math.abs(a.x + a.width / 2 - b.x - b.width / 2) < 3, JSON.stringify([a, b]));
    await p.locator("#start3d").evaluate((e) => { e.value = 0; e.dispatchEvent(new Event("input")); }); sigur((await p.locator("#jos .start b").innerText()) === "0 m, Drumul forestier", await p.locator("#jos .start b").innerText()); await f("pas3d", "zona").click(); sigur(await start() === 3548 - 2915 - 5, `${await start()}`); await linistita();
  });
  await pas("de la început, sensul te mută la celălalt capăt", async () => { await p.locator("#start3d").evaluate((e) => { e.value = 0; e.dispatchEvent(new Event("input")); }); await f("sens3d", "0").click(); sigur((await p.locator("#jos .start b").innerText()) === "0 m, Cabana Caraiman", await p.locator("#jos .start b").innerText()); await linistita(); const s = await cutie(".start-3d"); sigur(s.x > 0 && s.y > 40, JSON.stringify(s)); });
  await pas("startul de la capătul de jos rămâne pe harta care se vede", async () => { await p.evaluate((x) => window.harta.jumpTo({ center: x, zoom: 16 }), MIJLOC); await p.locator("#start3d").evaluate((e) => { e.value = 3400; e.dispatchEvent(new Event("input")); }); await p.waitForTimeout(700); await linistita(); const s = await cutie(".start-3d"), j = await cutie("#jos"); sigur(s.y > 60 && (lat || s.y + s.height <= j.y), JSON.stringify([s, j])); await p.evaluate((x) => window.harta.jumpTo({ center: x, zoom: 16, padding: { top: 60, bottom: 380, left: 0, right: 0 } }), MIJLOC); await linistita(); });
  await pas("o apăsare pe traseu alege startul", async () => { await apasa(await peEcran(120)); await aproape(120); sigur((await p.locator(".start-3d").innerText()) === `Start ${await start()} m`, "semnul nu spune la fel"); });
  await pas("semnul de start se trage pe traseu", async () => {
    const a = await cutie(".start-3d"), [x0, y0] = await peEcran(120), [x, y] = await peEcran(320), de = [a.x + a.width / 2, a.y + a.height / 2], la = [de[0] + x - x0, de[1] + y - y0];
    if (lat) { await p.mouse.move(...de); await p.mouse.down(); for (let i = 1; i <= 8; i++) await p.mouse.move(de[0] + ((la[0] - de[0]) * i) / 8, de[1] + ((la[1] - de[1]) * i) / 8); await p.mouse.up(); }
    else { const s = await c.newCDPSession(p), d = (type, q) => s.send("Input.dispatchTouchEvent", { type, touchPoints: q ? [{ x: q[0], y: q[1] }] : [] }); await d("touchStart", de); for (let i = 1; i <= 8; i++) { await d("touchMove", [de[0] + ((la[0] - de[0]) * i) / 8, de[1] + ((la[1] - de[1]) * i) / 8]); await p.waitForTimeout(40); } await d("touchEnd"); }
    await aproape(320, 8); sigur(await p.locator("#jos .start svg").count() === 1, "nu spune că e zonă periculoasă");
  });
  await pas("glisorul alege metrul exact", async () => { await p.locator("#start3d").focus(); await p.locator("#start3d").evaluate((e) => { e.value = 172; e.dispatchEvent(new Event("input")); }); await p.keyboard.press("ArrowRight"); sigur(await start() === 173, `${await start()}`); sigur((await f("plimba").innerText()) === "Pornește de la 173 m", await f("plimba").innerText()); });
  await pas("se deschide plimbarea, de la metrul ales", async () => { await f("plimba").click(); await gata(); sigur(await metri() === 173, `a pornit de la ${await metri()} m`); if (lat) { const a = await cutie("#plimbare"), b = await cutie("#harta"); sigur(Math.abs(a.width - b.x) < 2 && b.width > 400, JSON.stringify([a, b])); } });
  if (!lat) await pas("pe telefon harta vine de jos", async () => { await cadru.locator("#cuharta").click(); await p.waitForFunction(() => document.documentElement.classList.contains("cu-harta")); const a = await cutie("#plimbare"), b = await cutie("#harta"); sigur(Math.abs(a.height - b.y) < 2 && b.height > 250, JSON.stringify([a, b])); await pana(async () => await cadru.locator("#cuharta").getAttribute("aria-pressed") === "true", "butonul nu e apăsat"); });
  if (!lat) await pas("butoanele nu intră sub ceas", async () => { const q = await cutie("#plimbare"), b = await cadru.locator("#inapoi").boundingBox(); sigur(b.y - q.y >= 50, JSON.stringify([b, q])); sigur(await cadru.locator("html").evaluate((e) => e.style.getPropertyValue("--jos")) === "0px", "marginea de jos, deși sub ea e harta"); });
  await pas("locul de pe hartă merge cu tine", async () => { await sari(300); await pana(async () => await metri() === 300, "nu a sărit"); await pana(async () => { const q = await locul(); return q && q.x > q.l * 0.2 && q.x < q.l * 0.8 && q.y > q.i * 0.2 && q.y < q.i * 0.8; }, "locul nu se vede pe hartă"); await p.waitForTimeout(1500); });
  await pas("o apăsare pe hartă te duce acolo", async () => {
    await linistita(); await apasa(await peEcran(240)); await pana(async () => Math.abs(await metri() - 240) <= 4, `a rămas la ${await metri()} m`);
  });
  await pas("te întorci din mers, iar harta știe", async () => {
    const m0 = await metri(), mare = () => cadru.locator("#metri").innerText().then((x) => parseInt(x.replace(".", ""))); await cadru.locator("#sens").click(); await pana(async () => await mare() === 3548 - m0, `scrie ${await mare()} m`);
    sigur((await cadru.locator("#bucata").innerText()) === "De la Bușteni la Cabana Caraiman" && (await cadru.locator("#sens").innerText()) === "Coboară de aici", await cadru.locator("#sens").innerText());
    await cadru.locator("#mers").click(); await pana(async () => await mare() > 3548 - m0 + 1, "nu merge în sus"); await cadru.locator("#mers").evaluate((e) => e.click()); /* fără placă video, un cadru din mers ține peste o secundă și apăsarea adevărată expiră */ await p.screenshot({ path: join(capturi, `${lat ? "lat" : "telefon"}-urcare.jpg`), type: "jpeg", quality: 85 });
    await linistita(); await apasa(await peEcran(300)); await pana(async () => Math.abs(await mare() - 3248) <= 5, `apăsat la 300 m de cabană, scrie ${await mare()} m`);
    await cadru.locator("#sens").click(); await pana(async () => Math.abs(await mare() - 300) <= 5, `nu s-a întors, ${await mare()} m`); await sari(240); await pana(async () => await mare() === 240, "nu a sărit înapoi");
    await cadru.locator("#sens").click(); await pana(async () => await mare() === 3308, "nu urcă");
  });
  await pas("la închidere, fișa ține sensul din plimbare", async () => {
    if (lat) await p.keyboard.press("Escape"); else await p.goBack(); await pana(async () => !(await deschisa()), "e tot deschisă"); sigur((await f("plimba").innerText()) === "Pornește de la 3.308 m", await f("plimba").innerText()); sigur(await f("sens3d", "1").getAttribute("aria-pressed") === "true", "fișa e pe Coborâre");
    await f("plimba").click(); await gata(); sigur((await cadru.locator("#metri").innerText()) === "3.308 m", await cadru.locator("#metri").innerText()); await cadru.locator("#sens").click(); await pana(async () => await metri() === 240, "nu coboară");
  });
  await pas("înapoi închide plimbarea, nu aplicația", async () => { if (lat) await p.keyboard.press("Escape"); else await p.goBack(); await pana(async () => !(await deschisa()), "e tot deschisă"); await f("plimba").waitFor(); sigur((await f("plimba").innerText()).startsWith("Pornește de la 2"), await f("plimba").innerText()); sigur(await cutie("#harta").then((b) => b.y === 0 && b.x === 0), "harta nu a revenit"); sigur(await p.locator(".eu.mers").count() === 0, "a rămas săgeata"); });
  await pas("pe site, fără internet, se întoarce la fișă și spune de ce", async () => { await c.setOffline(true); await f("plimba").click(); await pana(async () => !(await deschisa()), "a rămas cadrul gol"); await p.locator("#mesaj", { hasText: "nu s-a deschis" }).waitFor(); });
  if (lat) await pas("și pe calculator se poate descărca, din Descărcate", async () => { await c.setOffline(false); await f("harti").click(); await f("descarca3d", "jepii-mici").click(); await f("arata3d", "jepii-mici").click(); await f("plimba").waitFor(); await linistita(); await c.setOffline(true); });
  // În aplicația de Android, motorul vine din APK. Aici le dă testul din dist, cu rețeaua oprită.
  await c.route((u) => u.pathname.startsWith("/plimbare/"), (r) => r.fulfill({ path: join("dist", new URL(r.request().url()).pathname) }));
  await pas("în aplicație continuă de unde ai rămas, fără internet", async () => { await f("plimba").click(); await gata(); sigur(Math.abs(await metri() - 240) <= 4, `${await metri()} m`); await c.setOffline(false); });
  await pas("butonul din pagină te întoarce la hartă", async () => { await cadru.locator("#inapoi").click(); await pana(async () => !(await deschisa()), "e tot deschisă"); });
  await pas("apăsat direct pe traseu, fișa se deschide cu startul acolo", async () => {
    await f("inchidePeste").click(); await pana(async () => await p.locator(".start-3d").count() === 0, "a rămas semnul de start"); await p.evaluate((x) => window.harta.jumpTo({ center: x, zoom: 16.5, padding: { top: 0, bottom: 0, left: 0, right: 0 } }), MIJLOC); await linistita();
    await apasa(await peEcran(200)); await f("plimba").waitFor(); await aproape(200); await linistita(); const s = await cutie(".start-3d"), j = await cutie("#jos"); sigur(lat || s.y + s.height <= j.y, "startul e sub fișă");
  });
  await pas("fișa traseului marcat spune că are 3D", async () => {
    await f("inchidePeste").click(); await f("trasee").click(); await p.locator("#caut").fill("Padina"); await p.locator('[data-f="veziMarcat"]', { hasText: "Bușteni" }).first().click(); await f("plimbare").waitFor(); await linistita();
  });
  await pas("al doilea traseu are fișa și lumea lui", async () => {
    await p.goto(acasa); await p.waitForFunction(() => window.harta?.getSource?.("plimbari"), null, { timeout: 60000 }); await f("harti").click(); await p.locator("#server", { hasText: /^$/ }).waitFor({ state: "attached" }); await p.locator("#cautHarta").fill("brana"); await p.screenshot({ path: join(capturi, `${lat ? "lat" : "telefon"}-descarcate.jpg`), type: "jpeg", quality: 85 }); await f("descarca3d", "brana-mare").click(); await f("arata3d", "brana-mare").click(); await f("plimba").waitFor();
    sigur((await p.locator("#jos .start b").innerText()) === "0 m, Crucea Eroilor", await p.locator("#jos .start b").innerText()); sigur((await f("sens3d", "1").innerText()) === "Spre Cruce", await f("sens3d", "1").innerText()); await linistita(); await p.screenshot({ path: join(capturi, `${lat ? "lat" : "telefon"}-brana-fisa.jpg`), type: "jpeg", quality: 85 });
    for (let i = 0; i < 3; i++) await f("pas3d", "zona").click(); const zona = plimbari.find((x) => x.id === "brana-mare").periculoase[2][0] - 5; sigur(await start() === zona, `${await start()} m, nu ${zona}`);
    await f("plimba").click(); await gata(); sigur(await metri() === zona, `${await metri()} m`); sigur((await cadru.locator("h1").innerText()) === "Brâna Mare a Caraimanului" && (await cadru.locator("#sens").innerText()) === "Spre Cruce de aici", await cadru.locator("header").innerText()); await sari(996); await pana(async () => await metri() === 996, "nu a sărit");
    if (!lat) { await cadru.locator("#cuharta").click(); await pana(async () => await cadru.locator("#cuharta").getAttribute("aria-pressed") === "true", "nu vine harta"); } await p.waitForTimeout(2500);
  });
  await pas("un traseu fără zone periculoase o spune și pe fișă, și în 3D", async () => {
    await p.goto(acasa); await p.waitForFunction(() => window.harta?.getSource?.("plimbari"), null, { timeout: 60000 }); await f("harti").click(); await p.locator("#server", { hasText: /^$/ }).waitFor({ state: "attached" }); await p.locator("#cautHarta").fill("strunga"); await f("descarca3d", "batrana-strunga").click(); await f("arata3d", "batrana-strunga").click(); await f("plimba").waitFor();
    sigur((await p.locator("#jos").innerText()).includes("4.400 m, nicio zonă periculoasă marcată"), await p.locator("#jos").innerText()); sigur(await f("pas3d", "zona").count() === 0, "are butonul de zonă"); sigur(await p.locator("#start3d").evaluate((e) => getComputedStyle(e).getPropertyValue("--bara")) === "linear-gradient(#ec6a50, #ec6a50)", "bara nu are culoare");
    await linistita(); await p.screenshot({ path: join(capturi, `${lat ? "lat" : "telefon"}-strunga-fisa.jpg`), type: "jpeg", quality: 85 }); await p.locator("#start3d").evaluate((e) => { e.value = 440; e.dispatchEvent(new Event("input")); }); await f("plimba").click(); await gata(); await pana(async () => await metri() === 440, "nu pornește de la 440 m");
    sigur((await cadru.locator("#risc").innerText()) === "Nicio zonă periculoasă marcată pe traseul ăsta", await cadru.locator("#risc").innerText()); sigur(!(await cadru.locator("#sari").isVisible()) && !(await cadru.locator("#av svg").first().isVisible()), "arată semnul de pericol"); await p.waitForTimeout(2500); await p.screenshot({ path: join(capturi, `${lat ? "lat" : "telefon"}-strunga-3d.jpg`), type: "jpeg", quality: 85 });
    await p.goto(acasa); await p.waitForFunction(() => window.harta?.getSource?.("plimbari"), null, { timeout: 60000 }); await f("harti").click(); const sterge = f("scoate3d", "batrana-strunga"); await sterge.click(); await sterge.click(); await f("descarca3d", "batrana-strunga").waitFor();
  });
  await pas("traseul prin pădure pornește în amândouă sensurile", async () => {
    await p.goto(acasa); await p.waitForFunction(() => window.harta?.getSource?.("plimbari"), null, { timeout: 60000 }); await f("harti").click(); await p.locator("#server", { hasText: /^$/ }).waitFor({ state: "attached" }); await p.locator("#cautHarta").fill("valea gaura"); await f("descarca3d", "belvedere-polite").click(); await f("arata3d", "belvedere-polite").click(); await f("plimba").waitFor();
    await linistita(); await p.waitForTimeout(800); await p.screenshot({ path: join(capturi, `${lat ? "lat" : "telefon"}-polite-fisa.jpg`), type: "jpeg", quality: 85 }); await f("pas3d", "zona").click(); sigur(await start() === 71, `${await start()}`);
    await f("plimba").click(); await gata(); await pana(async () => await metri() === 71, "nu pornește de la 71 m"); sigur((await cadru.locator("#sens").innerText()) === "Spre belvedere de aici", await cadru.locator("#sens").innerText()); await p.waitForTimeout(2500); await p.screenshot({ path: join(capturi, `${lat ? "lat" : "telefon"}-polite-3d.jpg`), type: "jpeg", quality: 85 });
    await cadru.locator("#sens").click(); await pana(async () => (await cadru.locator("#sens").innerText()) === "Spre Polițe de aici", "nu se întoarce"); await sari(300); await p.waitForTimeout(2500); await p.screenshot({ path: join(capturi, `${lat ? "lat" : "telefon"}-polite-intors.jpg`), type: "jpeg", quality: 85 });
    await p.goto(acasa); await p.waitForFunction(() => window.harta?.getSource?.("plimbari"), null, { timeout: 60000 }); await f("harti").click(); const sterge = f("scoate3d", "belvedere-polite"); await sterge.click(); await sterge.click(); await f("descarca3d", "belvedere-polite").waitFor();
  });
  await pas("traseul prin horn pornește în amândouă sensurile", async () => {
    await p.goto(acasa); await p.waitForFunction(() => window.harta?.getSource?.("plimbari"), null, { timeout: 60000 }); await f("harti").click(); await p.locator("#server", { hasText: /^$/ }).waitFor({ state: "attached" }); await p.locator("#cautHarta").fill("hornul"); await f("descarca3d", "scara-tiganesti").click(); await f("arata3d", "scara-tiganesti").click(); await f("plimba").waitFor();
    await linistita(); await p.waitForTimeout(800); await p.screenshot({ path: join(capturi, `${lat ? "lat" : "telefon"}-scara-fisa.jpg`), type: "jpeg", quality: 85 }); await f("pas3d", "zona").click(); sigur(await start() === 205, `${await start()}`);
    await f("plimba").click(); await gata(); await pana(async () => await metri() === 205, "nu pornește de la 205 m"); sigur((await cadru.locator("#sens").innerText()) === "Spre vârf de aici", await cadru.locator("#sens").innerText()); await p.waitForTimeout(2500); await p.screenshot({ path: join(capturi, `${lat ? "lat" : "telefon"}-scara-3d.jpg`), type: "jpeg", quality: 85 });
    await cadru.locator("#sens").click(); await pana(async () => (await cadru.locator("#sens").innerText()) === "Spre refugiu de aici", "nu se întoarce"); await sari(400); await p.waitForTimeout(2500); await p.screenshot({ path: join(capturi, `${lat ? "lat" : "telefon"}-scara-intors.jpg`), type: "jpeg", quality: 85 });
    await p.goto(acasa); await p.waitForFunction(() => window.harta?.getSource?.("plimbari"), null, { timeout: 60000 }); await f("harti").click(); const sterge = f("scoate3d", "scara-tiganesti"); await sterge.click(); await sterge.click(); await f("descarca3d", "scara-tiganesti").waitFor();
  });
  await pas("Jepii Mari pornește de la cabluri, în amândouă sensurile", async () => {
    await p.goto(acasa); await p.waitForFunction(() => window.harta?.getSource?.("plimbari"), null, { timeout: 60000 }); await f("harti").click(); await p.locator("#server", { hasText: /^$/ }).waitFor({ state: "attached" }); await p.locator("#cautHarta").fill("jepii mari"); await f("descarca3d", "jepii-mari").click(); await f("arata3d", "jepii-mari").click(); await f("plimba").waitFor();
    await linistita(); await p.waitForTimeout(800); await p.screenshot({ path: join(capturi, `${lat ? "lat" : "telefon"}-mari-fisa.jpg`), type: "jpeg", quality: 85 }); await f("pas3d", "zona").click(); sigur(await start() === 551, `${await start()}`);
    await f("plimba").click(); await gata(); await pana(async () => await metri() === 551, "nu pornește de la 551 m"); sigur((await cadru.locator("#sens").innerText()) === "Urcă de aici", await cadru.locator("#sens").innerText()); await p.waitForTimeout(2500); await p.screenshot({ path: join(capturi, `${lat ? "lat" : "telefon"}-mari-3d.jpg`), type: "jpeg", quality: 85 });
    await cadru.locator("#sens").click(); await pana(async () => (await cadru.locator("#sens").innerText()) === "Coboară de aici", "nu se întoarce"); await sari(4400); await p.waitForTimeout(2500); await p.screenshot({ path: join(capturi, `${lat ? "lat" : "telefon"}-mari-intors.jpg`), type: "jpeg", quality: 85 });
    await p.goto(acasa); await p.waitForFunction(() => window.harta?.getSource?.("plimbari"), null, { timeout: 60000 }); await f("harti").click(); const sterge = f("scoate3d", "jepii-mari"); await sterge.click(); await sterge.click(); await f("descarca3d", "jepii-mari").waitFor();
  });
  // [id, ce se caută în Descărcate, butonul la dus, butonul la întors, metrul de la întors, câte zone periculoase]
  for (const [id, cauta, dus, intors, la, zone] of [["omu-pestera", "doamnele", "Urcă de aici", "Coboară de aici", 3400, 5], ["papusa-iezer", "iezer", "Spre Păpușa de aici", "Spre Iezer de aici", 240, 2], ["funduri-poiana", "funduri", "Urcă de aici", "Coboară de aici", 2790, 1], ["noaghia-simon", "noaghia", "Spre Polițe de aici", "Spre Șimon de aici", 700, 0], ["clincea-bran", "clincea", "Urcă de aici", "Coboară de aici", 600, 2]])
    await pas(`${id} pornește în amândouă sensurile`, async () => {
      const nume = `${lat ? "lat" : "telefon"}-${id}`, poza = (x) => p.screenshot({ path: join(capturi, `${nume}-${x}.jpg`), type: "jpeg", quality: 85 }), t = plimbari.find((x) => x.id === id), de = zone ? Math.max(0, t.periculoase[0][0] - 5) : 600; sigur(t.periculoase.length === zone, `${t.periculoase.length} zone`);
      await p.goto(acasa); await p.waitForFunction(() => window.harta?.getSource?.("plimbari"), null, { timeout: 60000 }); await f("harti").click(); await p.locator("#server", { hasText: /^$/ }).waitFor({ state: "attached" }); await p.locator("#cautHarta").fill(cauta); await f("descarca3d", id).click();
      // Pe telefon e doar harta Bucegi: la cele din afara ei vine întâi pasul cu harta zonei (vezi ecran-harta-3d.mjs).
      if (!lat && ["papusa-iezer", "funduri-poiana"].includes(id)) { await f("fara3d").click(); await f("descarca3d", id).click(); } else await f("arata3d", id).click(); await f("plimba").waitFor();
      const text = await p.locator("#jos").innerText(); sigur(text.includes(zone === 1 ? "O zonă periculoasă, cu galben" : zone ? `${zone} zone periculoase, cu galben` : "nicio zonă periculoasă marcată"), text); await linistita(); await p.waitForTimeout(800); await poza("fisa"); sigur(await p.evaluate(() => window.harta.queryRenderedFeatures({ layers: ["plimbari"] }).length) > 0, "traseul nu se vede pe hartă");
      if (de) { if (zone) await f("pas3d", "zona").click(); else await p.locator("#start3d").evaluate((e, m) => { e.value = m; e.dispatchEvent(new Event("input")); }, de); } sigur(await start() === de, `${await start()}, nu ${de}`);
      await f("plimba").click(); await gata(); await pana(async () => await metri() === de, `nu pornește de la ${de} m`); sigur((await cadru.locator("#sens").innerText()) === dus, await cadru.locator("#sens").innerText()); await p.waitForTimeout(2500); await poza("3d");
      await cadru.locator("#sens").click(); await pana(async () => (await cadru.locator("#sens").innerText()) === intors, "nu se întoarce"); await sari(la); await p.waitForTimeout(2500); await poza("intors");
      await p.goto(acasa); await p.waitForFunction(() => window.harta?.getSource?.("plimbari"), null, { timeout: 60000 }); await f("harti").click(); const sterge = f("scoate3d", id); await sterge.click(); await sterge.click(); await f("descarca3d", id).waitFor();
    });
  await pas("șters din Descărcate, pleacă de pe telefon și după repornire", async () => {
    await p.goto(acasa); await p.waitForFunction(() => window.harta?.getSource?.("plimbari"), null, { timeout: 60000 }); await f("harti").click(); await p.locator("#server", { hasText: /^$/ }).waitFor({ state: "attached" }); const sterge = f("scoate3d", "jepii-mici"); await sterge.click(); sigur((await sterge.innerText()) === "Sigur?", await sterge.innerText()); await sterge.click(); await f("descarca3d", "jepii-mici").waitFor(); sigur(await f("scoate3d", "brana-mare").count() === 1, "a plecat și celălalt");
    const are = () => p.evaluate(async () => (await (await caches.open("harti")).keys()).map((x) => new URL(x.url).pathname).filter((x) => x.includes("3d-")).join()); sigur(await are() === "/3d-brana-mare.bin", await are());
    await p.goto(acasa); await p.waitForFunction(() => window.harta?.getSource?.("plimbari"), null, { timeout: 60000 }); if (!lat) await pana(async () => await p.locator(".semn-3d:not(.de-luat)").count() === 1, "semnele nu s-au schimbat");
  });
  await pas("fără erori și fără cereri în afară", async () => { const x = afara.filter((u) => !/open-meteo|harta\.ttr/.test(u)); sigur(!erori.length && !x.length, [...erori, ...x].join("; ")); });
} catch (e) { rau++; console.log(`✗ ${e.message}`); await p.screenshot({ path: join(capturi, "cade.png") }).catch(() => {}); } finally { await br.close(); await web.close(); }
console.log(rau ? `${rau} greșite` : "Toate au trecut."); process.exit(rau ? 1 : 0);
