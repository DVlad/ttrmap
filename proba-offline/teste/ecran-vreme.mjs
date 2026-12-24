// Vremea pe traseu, în Chromium, cu un server de prognoză de probă. Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-vreme.mjs [dosar-capturi]
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const capturi = process.argv[2] ?? join(tmpdir(), "ecran-vreme"); mkdirSync(capturi, { recursive: true });
const web = await preview({ logLevel: "silent", preview: { port: 0, host: "127.0.0.1", proxy: {} } });
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const p = await (await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ro-RO", timezoneId: "Europe/Bucharest" })).newPage();
let rau = 0, n = 0, merge = true; const cereri = [];
const sigur = (b, t) => { if (!b) throw new Error(t); };
const pas = async (ce, f) => { try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 4).join("\n    ")}`); } await p.screenshot({ path: join(capturi, `${++n}.png`) }); };
const erori = []; p.on("pageerror", (e) => erori.push(e.message)); p.setDefaultTimeout(8000);
await p.route("https://api.open-meteo.com/**", (r) => {
  if (!merge) return r.abort("internetdisconnected");
  const u = new URL(r.request().url()), alt = u.searchParams.get("elevation").split(",").map(Number), zero = Math.floor(Date.now() / 86400000) * 86400;
  cereri.push(u);
  const loc = (a) => { const h = (f) => Array.from({ length: 168 }, (_, i) => f(i % 24, i)); return { latitude: 45, longitude: 25, elevation: a, hourly: { time: h((_, i) => zero + i * 3600), temperature_2m: h((o) => 14 - a / 150 + 5 * Math.sin((o - 7) / 4)), apparent_temperature: h((o) => 8 - a / 120 + 5 * Math.sin((o - 7) / 4)), precipitation: h((o) => (o > 12 && o < 16 ? 1.4 : 0)), precipitation_probability: h((o) => (o > 10 ? 40 : 5)), snowfall: h(() => 0), weather_code: h((o) => (o === 14 ? 95 : o > 12 && o < 16 ? 80 : o > 9 ? 2 : 0)), wind_speed_10m: h(() => 20), wind_gusts_10m: h(() => (a > 2000 ? 72 : 25)), visibility: h(() => 20000), is_day: h((o) => (o > 4 && o < 15 ? 1 : 0)) } }; };
  return r.fulfill({ json: alt.length === 1 ? loc(alt[0]) : alt.map(loc) });
});
const jos = () => p.locator("#jos").innerText(), f = (x, v) => p.locator(`:is(#jos, #sus, #meniu, #lateral) [data-f="${x}"]${v ? `[data-v="${v}"]` : ""}:visible`).first();
const deschis = () => p.locator("h1", { hasText: "Vremea pe traseu" }).waitFor();
try {
  await p.goto(web.resolvedUrls.local[0]); await f("harti").click(); await f("descarca", "bucegi").click(); await f("ruta").waitFor({ timeout: 60000 });
  await f("trasee").click(); await p.locator("#caut").fill("Omu"); await f("veziMarcat").click();
  await pas("prognoza la pornire și sus, cu orele de sosire", async () => { await f("vremea").click(); await p.locator(".vreme").first().waitFor(); const t = await jos(); sigur(/Pornire/.test(t) && /Ajungi pe la/.test(t) && (await p.locator(".vreme .aici").count()) === (await p.locator(".vreme").count()), t); });
  await pas("trimite doar puncte rotunjite", async () => { sigur(cereri.length === 1, `${cereri.length} cereri`); sigur(cereri[0].searchParams.get("latitude").split(",").every((x) => /^\d+\.\d{3}$/.test(x)), cereri[0].search); });
  await pas("alt ceas de plecare mută sosirea și avertizările", async () => { const a = await jos(); await f("oraVreme", "-1").click(); await f("oraVreme", "-1").click(); sigur((await jos()) !== a, "nu s-a schimbat nimic"); await p.locator('[data-f="ziVreme"]').nth(2).click(); sigur((await p.locator('[data-f="ziVreme"]').nth(2).getAttribute("aria-pressed")) === "true", "ziua"); sigur(/Rafale de 72/.test(await jos()), await jos()); });
  await pas("înapoi la traseu, apoi din nou fără altă cerere", async () => { await f("inchidePeste").click(); await f("vremea").click(); await deschis(); sigur(cereri.length === 1, "a cerut iar"); });
  await pas("fără semnal rămâne prognoza de dinainte", async () => { merge = false; await f("reiaVremea").click(); await p.locator("#jos", { hasText: "Nu ai semnal" }).waitFor(); sigur((await p.locator(".vreme").count()) >= 2, "a dispărut"); await f("inchidePeste").click(); });
  await pas("din navigare se deschide de pe hartă și nu e acoperită de poziții", async () => { await f("porneste").click(); await f("simuleaza").click(); await f("raporteaza").waitFor(); await p.waitForTimeout(2500); await p.locator("#b-vreme").click(); await deschis(); await p.waitForTimeout(2500); await deschis(); sigur((await p.locator(".vreme").count()) === 1, await jos()); sigur((await p.locator('[data-f="ziVreme"]').count()) === 0, "zile în navigare"); sigur((await p.locator("#jos").boundingBox()).height > 800, "nu umple ecranul"); });
  // Oprirea se apasă dintr-o mișcare: ecranul se redesenează la fiecare poziție.
  await pas("înapoi în navigare", async () => { await f("inchidePeste").click(); await f("opreste").waitFor(); for (let i = 0; i < 2; i++) await p.evaluate(() => document.querySelector('#jos [data-f="opreste"]').click()); await p.locator("#probaGps").waitFor(); });
  await pas("un traseu nou, fără semnal, spune ce e de făcut", async () => { merge = false; await p.evaluate(() => localStorage.removeItem("vreme")); await f("salveazaTura").click(); await f("vremea").click(); await p.locator("#jos", { hasText: "înainte să pleci, cât ai internet" }).waitFor(); });
  await pas("fără erori în pagină", async () => sigur(!erori.length, erori.join("; ")));
} finally { await br.close(); await web.close(); }
console.log(rau ? `${rau} greșite` : "Toate au trecut."); process.exit(rau ? 1 : 0);
