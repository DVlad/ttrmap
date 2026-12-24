// O ieșire de grup: telefonul organizatorului, un om care răspunde din pagină și unul cu aplicația, în Chromium, cu serverul adevărat.
// Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-iesire.mjs [dosar-capturi]
// Cere rapoarte/publicat, harti/ și Playwright instalat global.
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const capturi = process.argv[2] ?? join(tmpdir(), "ecran-iesire"), date = mkdtempSync(join(tmpdir(), "iesire-")); mkdirSync(capturi, { recursive: true });
const liber = () => new Promise((ok) => { const s = createServer().listen(0, "127.0.0.1", () => { const { port } = s.address(); s.close(() => ok(port)); }); });
const API = `http://127.0.0.1:${await liber()}`;
const server = spawn("rapoarte/publicat/Rapoarte", [], { env: { ...process.env, DATE: date, ASPNETCORE_URLS: API }, stdio: "ignore" });
const web = await preview({ logLevel: "silent", preview: { port: 0, host: "127.0.0.1", proxy: { "/api": API } } }), adresa = web.resolvedUrls.local[0];
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
let rau = 0, n = 0; const erori = [], cereri = [];
const sigur = (b, t) => { if (!b) throw new Error(t); };
const ecran = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ro-RO", timezoneId: "Europe/Bucharest", permissions: ["geolocation", "clipboard-read", "clipboard-write"], geolocation: { longitude: 25.5375, latitude: 45.4115, accuracy: 6 } };
/** Prognoză inventată: vânt tare la peste 2.000 m, ca planul de creastă să fie avertizat. */
const prognoza = (r) => {
  const u = new URL(r.request().url()), alt = u.searchParams.get("elevation").split(",").map(Number), t0 = Math.floor(Date.now() / 3600000) * 3600 - 86400, time = Array.from({ length: 24 * 8 }, (_, i) => t0 + i * 3600), tot = (v) => time.map(() => v);
  const l = alt.map((a) => ({ hourly: { time, temperature_2m: tot(2), apparent_temperature: tot(-2), precipitation: tot(0), precipitation_probability: tot(5), snowfall: tot(0), weather_code: tot(1), wind_speed_10m: tot(20), wind_gusts_10m: tot(a > 2000 ? 85 : 25), visibility: tot(20000), is_day: tot(1) } }));
  return r.fulfill({ json: l.length > 1 ? l : l[0], headers: { "access-control-allow-origin": "*" } });
};
const om = async (peste = {}) => {
  const c = await br.newContext({ ...ecran, ...peste }), p = await c.newPage();
  await c.addInitScript(() => Object.defineProperty(navigator, "share", { value: undefined }));
  await p.route("https://api.open-meteo.com/**", prognoza);
  p.setDefaultTimeout(12000); p.on("pageerror", (e) => erori.push(e.message)); p.on("request", (r) => { if (!r.url().includes("open-meteo")) cereri.push(r.url() + (r.url().includes("/api/") ? r.postData() ?? "" : "")); });
  return { c, p, f: (x, v) => p.locator(`:is(#jos, #sus, #meniu, #lateral) [data-f="${x}"]${v !== undefined ? `[data-v="${v}"]` : ""}:visible`).first(), jos: () => p.locator("#jos").innerText(), are: (t) => p.locator("#jos", { hasText: t }).first().waitFor(), zice: (t) => p.locator("#mesaj", { hasText: t }).waitFor(), apasa: (x) => p.evaluate((s) => document.querySelector(s).click(), x), lipit: () => p.evaluate(() => navigator.clipboard.readText()) };
};
const org = await om(), dan = await om(), ema = await om({ userAgent: "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/140 Mobile Safari/537.36" });
const toti = { org, dan, ema };
const pas = async (ce, f) => { n++; try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 6).join("\n    ")}`); } for (const [k, x] of Object.entries(toti)) if (x.p.url() !== "about:blank") await x.p.screenshot({ path: join(capturi, `${String(n).padStart(2, "0")}-${k}.png`) }); };
const revad = (x) => x.p.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
const iaBucegi = async (x) => { await x.f("harti").click(); await x.f("descarca", "bucegi").click(); await x.f("ruta").waitFor({ timeout: 60000 }); };
let link = "";
try {
  for (let i = 0; i < 100; i++) { try { if ((await fetch(`${API}/api/sanatate`)).ok) break; } catch { /* pornește */ } await new Promise((ok) => setTimeout(ok, 100)); }
  await org.p.goto(adresa); await iaBucegi(org);
  await pas("din drumul găsit fac o ieșire, cu planul A deja pus", async () => {
    await org.f("ruta").click(); await org.f("capat", "la").click(); await org.p.locator("#cautTot").fill("omu"); await org.p.locator('#gasiteTot [data-f="gasit"]', { hasText: "Omu" }).first().click();
    await org.f("salveazaRuta").click(); await org.f("detalii").click(); await org.f("iesireNoua").click(); await org.are("A. "); await org.are("Adaugă planul B");
  });
  await pas("rezervele se propun singure, planurile B și C intră din listă", async () => {
    await org.f("adaugaPlan").click(); await org.are("Rezerve pentru planul A"); await org.are("Trasee marcate din apropiere");
    await org.p.screenshot({ path: join(capturi, "rezerve.png") });
    await org.f("iaPlan", "0").click(); await org.are("B. "); await org.f("adaugaPlan").click(); await org.are("Trasee marcate din apropiere"); sigur(!/întoarcere din drum/.test(await org.jos()), "propune din nou ce e deja în listă"); await org.p.locator('[data-f="iaPlan"]', { hasText: "Urlătoarea" }).click(); await org.are("C. ");
    sigur((await org.f("adaugaPlan").count()) === 0, "se poate pune și al patrulea plan");
  });
  await pas("locul întâlnirii se alege pe hartă, iar ce am scris rămâne", async () => {
    await org.p.locator('[data-g="nume"]').fill("Omu <b>cu gașca</b>"); await org.p.locator('[data-g="unde"]').fill("Gara Bușteni"); await org.p.locator('[data-cand="1"]').fill("dacă bate vântul pe creastă");
    await org.f("adunare").click(); await org.are("Apasă locul pe hartă"); await org.p.waitForTimeout(900); await org.p.mouse.click(200, 300); await org.are("Locul e pus pe hartă");
    sigur((await org.p.locator('[data-g="nume"]').inputValue()) === "Omu <b>cu gașca</b>" && (await org.p.locator('[data-cand="1"]').inputValue()).startsWith("dacă bate"), "s-a pierdut textul");
    await org.p.locator('[data-g="aduci"]').fill("Colțari\nFrontală"); await org.p.locator('[data-g="om"]').fill("Ana-Maria"); await org.p.locator('[data-g="locuri"]').fill("2");
    const m = new Date(Date.now() + 2 * 86400000), z = (x) => String(x).padStart(2, "0"); await org.p.locator('[data-g="zi"]').fill(`${m.getFullYear()}-${z(m.getMonth() + 1)}-${z(m.getDate())}`);
  });
  await pas("ieșirea se face, cu vremea și închiderile pe fiecare plan", async () => { await org.f("gataIesirea").click(); await org.zice("Trimite linkul pe grup"); await org.are("Mergem pe planul A"); await org.are("Rafale de 85 km/h"); const t = await org.jos(); sigur(/Omu <b>cu gașca<\/b>/.test(t) && /Ana/.test(t) && !/Îți lipsește harta/.test(t), t); });
  await pas("linkul și codul QR", async () => {
    await org.f("trimiteIesirea").click(); await org.zice("Am copiat"); const t = await org.lipit(); link = t.match(/http\S+/)[0]; sigur(/\/iesire\.html#[\w-]{22}$/.test(link) && /Ne întâlnim: Gara Bușteni/.test(t), t);
    await org.f("codQr").click(); await org.p.locator(".qr").waitFor(); await org.p.screenshot({ path: join(capturi, "qr.png") }); await org.f("inchidePeste").click();
  });
  await pas("Dan deschide pagina și vede planurile, pe hartă", async () => { await dan.p.goto(link); await dan.are("Omu <b>cu gașca</b>"); await dan.are("Mergem pe planul A"); await dan.p.locator(".adunare").waitFor(); sigur(/doar pentru Android/.test(await dan.jos()), "nu spune de iPhone"); await dan.p.waitForTimeout(2500); });
  await pas("fără nume nu poate răspunde, cu nume da", async () => { await dan.p.locator('[data-r="vin"]').click(); await dan.zice("Scrie întâi"); await dan.p.locator("#numeEu").fill("Dan Ionescu"); await dan.p.locator('[data-r="vin"]').click(); await dan.are("Vin, 2:"); await dan.p.reload(); await dan.are("Vin, 2:"); sigur((await dan.p.locator('[data-r="vin"]').getAttribute("aria-pressed")) === "true", "a uitat cine e"); });
  await pas("traseul se ia ca GPX", async () => { const d = dan.p.waitForEvent("download"); await dan.p.locator("[data-gpx]").click(); const x = readFileSync(await (await d).path(), "utf8"); sigur(/<gpx/.test(x) && x.split("<trkpt").length > 100, x.slice(0, 200)); });
  await pas("locurile s-au ocupat: al treilea poate doar „Poate”", async () => { await ema.p.goto(link); await ema.are("S-au ocupat locurile"); await ema.p.locator("#numeEu").fill("Ema Radu"); await ema.p.locator('[data-r="vin"]').click(); await ema.zice("S-au ocupat"); await ema.p.locator('[data-r="poate"]').click(); await ema.are("Poate: Ema"); });
  await pas("din pagină în aplicație, Ema rămâne același om", async () => {
    const h = await ema.p.locator('a[href^="ttrharta:"]').getAttribute("href"); await ema.p.goto(`${adresa}#${h.replace("ttrharta://", "")}`); await ema.are("Mergem pe planul A");
    sigur((await ema.p.locator('[data-f="raspund"][data-v="poate"]').getAttribute("aria-pressed")) === "true", "nu știe răspunsul"); await ema.are("Îți lipsește harta"); sigur(!ema.p.url().includes("iesire/"), ema.p.url());
    await ema.f("hartaIesirii").click(); await ema.are("Harta de aici"); await ema.f("descarca", "bucegi").click(); await ema.p.locator(".larand").waitFor({ timeout: 60000 }); await ema.p.locator(".larand").click(); await ema.are("Mergem pe planul A"); await ema.p.waitForTimeout(500); sigur(!/Îți lipsește harta/.test(await ema.jos()), "tot lipsește harta");
  });
  await pas("organizatoarea vede răspunsurile", async () => { await revad(org); await org.f("inapoi").click(); await org.are("2 vin, 1 poate"); await org.f("iesire").click(); await org.are("Poate: Ema"); });
  await pas("Ema pornește pe planul A, apoi rămâne fără semnal", async () => { await ema.f("pornestePlanul").click(); await ema.f("cuGps").click(); await ema.f("altPlan").waitFor(); sigur(/Schimbă planul/.test(await ema.jos()), await ema.jos()); });
  await pas("Ana trece pe planul B: află și pagina, și cine navighează", async () => {
    await org.f("planul", "1").click(); await org.f("treciPe").click(); await org.f("treciPe").click(); await org.are("Trecem pe planul B"); await org.p.screenshot({ path: join(capturi, "anunt.png") }); await org.f("trimiteIesirea").click(); await org.zice("Am copiat"); sigur(/trecem pe planul B/.test(await org.lipit()), await org.lipit());
    await org.are("Mergem pe planul B"); await revad(dan); await dan.zice("Trecem pe planul B"); await dan.are("Mergem pe planul B");
    await ema.p.evaluate(() => window.dispatchEvent(new Event("online"))); await ema.zice("trecem pe planul B"); await ema.p.locator('#jos [data-f="altPlan"]', { hasText: "Grupul e pe planul B" }).waitFor();
  });
  await pas("Ema trece pe alt plan în timpul turei, fără semnal", async () => {
    await ema.c.setOffline(true); await ema.apasa('#jos [data-f="altPlan"]'); await ema.are("doar pentru tine"); await ema.p.screenshot({ path: join(capturi, "alt-plan.png") }); await ema.f("iaAltPlan", "1").click(); await ema.zice("Mergi pe planul B"); await ema.p.locator('#jos [data-f="altPlan"]', { hasText: "Schimbă planul" }).waitFor();
    sigur(await ema.p.evaluate(() => JSON.parse(localStorage.getItem("nav")).t.plan === 1), "planul nou nu e ținut minte"); await ema.c.setOffline(false);
    await ema.apasa('#jos [data-f="opreste"]'); await ema.apasa('#jos [data-f="opreste"]'); await ema.p.locator("#probaGps").waitFor();
  });
  await pas("Ana schimbă ora fără semnal; pleacă singură când revine", async () => {
    await org.c.setOffline(true); await org.f("modificaIesirea").click(); await org.p.locator('[data-g="ora"]').fill("07:15"); await org.f("gataIesirea").click(); await org.zice("Linkul merge după ce ai semnal"); await org.are("Fără semnal"); await org.are("07:15"); await org.are("Mergem pe planul B");
    await org.c.setOffline(false); await org.p.evaluate(() => window.dispatchEvent(new Event("online"))); await dan.p.waitForTimeout(1200); await revad(dan); await dan.are("07:15");
  });
  await pas("Dan se răzgândește, Ana scoate pe cineva din listă", async () => { await dan.p.locator('[data-r="nu"]').click(); await dan.are("Nu vin: Dan"); await org.f("inapoi").click(); await org.f("iesire").click(); await org.are("Nu vin: Dan"); await org.f("scoateOm").click(); await org.f("scoateOm").click(); await org.p.waitForTimeout(700); sigur((await org.p.locator('[data-f="scoateOm"]').count()) === 1, await org.jos()); });
  await pas("anulată: se vede la toți", async () => { await org.f("anuleazaIesirea").click(); await org.f("anuleazaIesirea").click(); await org.are("Ieșirea e anulată"); await org.f("inchidePeste").click(); await org.are("Ieșirea s-a anulat"); await revad(dan); await dan.are("Ieșirea s-a anulat"); sigur((await dan.p.locator("[data-r]").count()) === 0, "încă se poate răspunde"); });
  await pas("secretul, numele și locurile nu ajung la server", async () => {
    const tot = cereri.filter((x) => !x.startsWith("blob:")).map((x) => x.replace(/#.*?(?=\{|$)/, "")).join("\n") + readdirSync(date).filter((x) => x.startsWith("iesiri")).map((x) => readFileSync(join(date, x), "latin1")).join("");
    sigur(tot.length > 20000, "nu am ce căuta"); for (const x of [link.split("#")[1], "Ana-Maria", "Dan Ionescu", "Ema Radu", "Bușteni", "gașca"]) sigur(!tot.includes(x), `am găsit ${x}`);
  });
  await pas("linkul lipit de mână, tăiat și necunoscut", async () => {
    await ema.p.goto(adresa); await ema.f("iesiri").click(); await ema.f("amLink").click(); await ema.p.locator("#link").fill(link.slice(0, -2)); await ema.f("deschideLink").click(); await ema.zice("nu e întreg"); await ema.p.locator("#link").fill(link.slice(0, -22) + "A".repeat(22)); await ema.f("deschideLink").click(); await ema.zice("nu mai există");
    await dan.p.goto("about:blank"); await dan.p.goto(link.slice(0, -3)); await dan.are("Linkul nu e întreg"); await dan.p.goto("about:blank"); await dan.p.goto(link.slice(0, -22) + "A".repeat(22)); await dan.are("Ieșirea nu se vede");
  });
  await pas("fără erori în pagini", async () => sigur(!erori.length, erori.join("; ")));
} catch (e) { rau++; console.log(`✗ ${e.message}`); await org.p.screenshot({ path: join(capturi, "cade.png") }); } finally { await br.close(); await web.close(); server.kill(); rmSync(date, { recursive: true, force: true }); }
console.log(rau ? `${rau} greșite` : "Toate au trecut."); process.exit(rau ? 1 : 0);
