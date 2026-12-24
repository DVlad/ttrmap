// Ecranele în stilul TTR, „Anul tău pe munte”, vârfurile, afișul și cursa cu apusul, în Chromium. Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-design.mjs [dosar-capturi] [zi|noapte]
// Trimiterea afișului prin foaia de partajare există doar pe telefon; aici se descarcă.
import { mkdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const capturi = process.argv[2] ?? join(tmpdir(), "ecran-design"), tema = process.argv[3] ?? "noapte"; mkdirSync(capturi, { recursive: true });
const web = await preview({ logLevel: "error", preview: { port: 0, host: "127.0.0.1", proxy: {} } });
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ro-RO", timezoneId: "Europe/Bucharest", colorScheme: tema === "zi" ? "light" : "dark", geolocation: { longitude: 25.5379, latitude: 45.4087 }, permissions: ["geolocation"] });
const p = await c.newPage(), erori = []; p.on("pageerror", (e) => erori.push(e.message)); p.setDefaultTimeout(8000);
await p.clock.setFixedTime(new Date("2026-12-24T09:10:00+02:00"));
let rau = 0, n = 0; const sigur = (b, t) => { if (!b) throw new Error(t); };
const f = (x, v) => p.locator(`:is(#jos, #sus, #meniu, #lateral) [data-f="${x}"]${v ? `[data-v="${v}"]` : ""}:visible`).first(), jos = () => p.locator("#jos").innerText();
const poza = async (nume) => { await p.waitForTimeout(700); await p.screenshot({ path: join(capturi, `${String(++n).padStart(2, "0")}-${nume}.png`) }); };
const pas = async (ce, g) => { try { await g(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 4).join("\n    ")}`); await p.screenshot({ path: join(capturi, `gresit-${rau}.png`) }); } };
const are = (t) => p.locator("#jos", { hasText: t }).waitFor();

/** O tură înregistrată pe un traseu marcat adevărat, cu ora ei. */
const marcate = JSON.parse(readFileSync("harti/bucegi-trasee.json", "utf8"));
try {
  await p.goto(web.resolvedUrls.local[0]);
  await pas("fără hărți, spune ce lipsește", async () => { await f("harti").waitFor({ timeout: 60000 }); await are("Descarcă hărți"); await poza("fara-harti"); });
  await pas("cele cinci file", async () => { sigur((await p.locator("#meniu button").allInnerTexts()).join() === "Hartă,Trasee,Ieșiri,Descărcate,Tu", await p.locator("#meniu").innerText()); });
  await pas("Tu, la început", async () => { await f("istoric").click(); await are("creasta"); await poza("tu-gol"); await f("varfuri").click(); await are("Primul te așteaptă"); await poza("varfuri-gol"); });
  await pas("Descărcate", async () => { await f("inapoi").click(); await f("harti").click(); await f("descarca", "bucegi").waitFor(); await poza("descarcate"); await f("descarca", "bucegi").click(); await f("ruta").waitFor({ timeout: 60000 }); await p.waitForFunction(() => window.harta?.loaded()); await poza("harta"); });
  await pas("Trasee", async () => { await f("trasee").click(); await p.locator("[data-f=veziMarcat]").first().waitFor(); await poza("trasee"); await p.locator("#caut").fill("Omu"); await f("veziMarcat").click(); await are("Detalii"); await p.waitForTimeout(900); await poza("traseu"); });
  await pas("traseul întreg și apusul", async () => { await f("detalii").click(); await p.locator(".cer .orizont").waitFor(); sigur(/apune la 16:|apus|lumina zilei/.test(await jos()), await jos()); await poza("traseu-intreg"); await p.locator("#jos").evaluate((e) => e.scrollTo(0, 700)); await poza("traseu-intreg-jos"); });
  await pas("Unde mergi", async () => {
    await f("inapoi").click(); await f("inapoi").click(); await f("acasa").click(); await f("ruta").click(); await f("capat", "la").click(); await poza("alege");
    await p.locator("#cautTot").fill("omu"); await p.locator('#gasiteTot [data-f="gasit"]', { hasText: "Omu" }).first().click(); await f("pornesteRuta").waitFor({ timeout: 20000 }); await p.waitForTimeout(900); await poza("ruta"); await f("detalii").click(); await poza("ruta-intreg"); await f("inapoi").click();
  });
  await pas("navigarea", async () => { await p.clock.setFixedTime(new Date()); await f("pornesteRuta").click(); await poza("pornire"); await f("cuGps").click(); await f("opreste").waitFor(); await p.waitForTimeout(1500); await poza("navigare"); await are("apus"); });
  await pas("raportarea", async () => { await f("raporteaza").click(); await poza("raportare"); await f("tip").click(); await poza("raportare-aleasa"); await p.locator('#jos [data-f="inchidePeste"]').click(); await f("opreste").click(); await f("opreste").click(); await p.locator("#probaGps").waitFor(); await poza("gata"); await p.clock.setFixedTime(new Date("2026-12-24T09:10:00+02:00")); });
  await pas("Creează", async () => { await f("inapoi").click(); await f("inapoi").click().catch(() => {}); await f("trasee").click(); await f("nou").click(); await poza("creeaza"); await f("inapoi").click(); });
  await pas("Ieșiri", async () => { await f("iesiri").click(); await poza("iesiri"); await f("iesireNoua").click(); await poza("iesire-noua"); await f("inapoi").click(); });

  await pas("anul, cu turele înregistrate", async () => {
    const t = marcate.trasee ?? marcate;
    sigur(t.length > 10, JSON.stringify(Object.keys(marcate)));
    await f("trasee").click();
    const ture = [["Bușteni", "2026-02-14"], ["Omu", "2026-05-02"], ["Babele", "2026-06-20"], ["Omu", "2026-08-09"], ["Jepi", "2026-10-11"], ["Omu", "2026-11-28"]];
    for (const [i, [cauta]] of ture.entries()) { await p.locator("#caut").fill(cauta); await p.locator("[data-f=veziMarcat]").nth(cauta === "Omu" ? i % 3 : 0).click(); await f("salveazaMarcat").click(); await f("inapoi").click(); await p.locator("#caut").waitFor(); }
    // Pe telefon e un fișier; în browser, Capacitor îl ține în IndexedDB.
    await p.evaluate((zile) => new Promise((ok, nu) => { const d = indexedDB.open("Disc"); d.onerror = nu; d.onsuccess = () => { const m = d.result.transaction("FileStorage", "readwrite"), o = m.objectStore("FileStorage"), r = o.get("/DATA/trasee.json"); r.onsuccess = () => { const x = r.result, l = JSON.parse(x.content); l.forEach((t, i) => { t.fel = "tura"; t.creat = Date.parse(`${zile[i % zile.length]}T08:00:00+02:00`); t.tinut = 300 + i * 20; }); x.content = JSON.stringify(l); o.put(x); }; m.oncomplete = () => { d.result.close(); ok(); }; m.onerror = nu; }; }), ture.map((x) => x[1]));
    await p.reload(); await f("istoric").click(); await are("m urcați"); await p.locator(".cer svg").waitFor(); await poza("tu"); await p.locator("#jos").evaluate((e) => e.scrollTo(0, 9999)); await poza("tu-jos");
    await f("varfuri").click(); await are("Bucegi"); await are("Omu"); await poza("varfuri"); await f("inapoi").click();
  });
  await pas("afișul", async () => { await p.locator('#jos [data-f="vezi"]').first().click(); await f("detalii").click(); await f("afisulTurei").click(); await p.locator("img.afis").waitFor(); await poza("afis"); const [d] = await Promise.all([p.waitForEvent("download"), f("trimiteAfisul").click()]); await d.saveAs(join(capturi, "afis.png")); });
  await pas("tema se alege din Setări", async () => { await p.locator('#jos [data-f="inchidePeste"]').click(); await f("inapoi").click(); await f("inapoi").click(); await f("setari").click(); await poza("setari"); await f("tema", "zi").click(); sigur((await p.evaluate(() => document.documentElement.dataset.tema)) === "zi", "nu s-a schimbat"); await f("tema", "auto").click(); });
  await pas("fără erori în pagină", async () => sigur(!erori.length, erori.join("; ")));
} finally { await br.close(); await web.close(); }
console.log(rau ? `${rau} greșite` : "Toate au trecut."); process.exit(rau ? 1 : 0);
