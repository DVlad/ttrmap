// Indicațiile la intersecții, în Chromium, cu hărțile adevărate. Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-indicatii.mjs [dosar-capturi]
// Vibrația și vocea există doar pe telefon; momentul lor e probat în teste/indicatii.spec.ts.
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const capturi = process.argv[2] ?? join(tmpdir(), "ecran-indicatii"); mkdirSync(capturi, { recursive: true });
const web = await preview({ logLevel: "silent", preview: { port: 0, host: "127.0.0.1", proxy: {} } });
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ro-RO", permissions: ["geolocation"], geolocation: { longitude: 25.5375, latitude: 45.4115, accuracy: 8 } }), p = await c.newPage();
let rau = 0, n = 0;
const sigur = (b, t) => { if (!b) throw new Error(t); };
const pas = async (ce, f) => { try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 5).join("\n    ")}`); } await p.screenshot({ path: join(capturi, `${++n}.png`) }); };
const erori = []; p.on("pageerror", (e) => erori.push(e.message)); p.setDefaultTimeout(10000);
const f = (x, v) => p.locator(`:is(#jos, #sus, #meniu, #lateral) [data-f="${x}"]${v ? `[data-v="${v}"]` : ""}:visible`).first();
const apasa = (s) => p.evaluate((x) => document.querySelector(x).click(), s);
const nav = () => p.evaluate(() => JSON.parse(localStorage.getItem("nav")));
/** Pune GPS-ul pe traseu, cu `inainte` metri înaintea indicației. */
const laMetri = async (la) => {
  const q = await p.evaluate((la) => {
    const l = JSON.parse(localStorage.getItem("nav")).t.segment.puncte, R = 111195; let d = 0;
    for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i], s = Math.hypot((b.lon - a.lon) * Math.cos(a.lat * Math.PI / 180), b.lat - a.lat) * R; if (d + s >= la) { const t = (la - d) / s; return { longitude: a.lon + (b.lon - a.lon) * t, latitude: a.lat + (b.lat - a.lat) * t, accuracy: 8 }; } d += s; }
  }, la);
  await c.setGeolocation(q); await p.waitForTimeout(500);
};
const spreOmu = async () => {
  await f("ruta").click(); await f("capat", "la").click(); await p.locator("#cautTot").fill("omu"); await p.locator('#gasiteTot [data-f="gasit"]', { hasText: "Omu" }).first().click();
  await f("pornesteRuta").click(); await f("cuGps").click(); await f("opreste").waitFor();
};
const opreste = async () => { for (let i = 0; i < 2; i++) await apasa('#jos [data-f="opreste"]'); await p.locator("#probaGps").waitFor(); await f("inapoi").click(); };
try {
  await p.goto(web.resolvedUrls.local[0]); await f("harti").click(); await f("descarca", "bucegi").click(); await f("ruta").waitFor({ timeout: 60000 });
  let t;
  await pas("pornirea face lista de intersecții", async () => { await spreOmu(); const l = (await nav()).indicatii; sigur(l.length > 3, JSON.stringify(l)); t = l.find((x, i) => x.parte && x.semne.length && x.la > 300 && x.la - l[i - 1].la > 100); sigur(t, "nicio intersecție bună de probă"); console.log(`    ${l.length} intersecții; probez: ${t.incotro}, ${t.pe}`); });
  await pas("cu 80 m înainte spune încotro și pe ce marcaj", async () => { for (let d = 300; d < t.la - 80; d += 300) await laMetri(d); await laMetri(t.la - 80); const s = await p.locator(".cotitura").innerText(); sigur(s.includes(`În 80 m, ${t.incotro}`) && s.includes(t.pe), s); sigur(await p.locator(".cotitura p .semn").count() === t.semne.length, "lipsește semnul"); });
  await pas("la intersecție spune acum", async () => { await laMetri(t.la - 5); sigur((await p.locator(".cotitura").innerText()).includes(`Acum, ${t.incotro}`), await p.locator(".cotitura").innerText()); });
  await pas("după colț trece la următoarea sau dispare", async () => { await laMetri(t.la + 20); const s = await p.locator("#sus").innerText(); sigur(!s.includes("Acum"), s); });
  await pas("pagina redeschisă ține minte lista", async () => { sigur((await nav()).indicatii.length > 3, "lista s-a pierdut"); });
  await pas("în afara traseului tace", async () => { for (let i = 0; i < 3; i++) { await c.setGeolocation({ longitude: 25.56 + i * 1e-5, latitude: 45.40, accuracy: 8 }); await p.waitForTimeout(500); } await p.locator("#sus", { hasText: "Ești în afara traseului" }).waitFor(); sigur(await p.locator(".cotitura").count() === 0, "arată cotitura"); });
  await pas("alt drum face altă listă", async () => { const a = JSON.stringify((await nav()).indicatii); await apasa('#sus [data-f="refaDrumul"]'); await p.locator("#mesaj", { hasText: "Drum nou" }).waitFor(); const b = (await nav()).indicatii; sigur(b.length && JSON.stringify(b) !== a, "aceeași listă"); await opreste(); });
  await pas("se pot opri din setări", async () => { await f("inapoi").click().catch(() => {}); await f("istoric").click(); await f("setari").click(); const k = p.locator('[data-c="intersectii"]'); await k.scrollIntoViewIfNeeded(); await p.screenshot({ path: join(capturi, "setari.png") }); sigur(await k.isChecked(), "nu e pornit"); await k.click(); await f("inapoi").click(); await f("acasa").click(); await c.setGeolocation({ longitude: 25.5375, latitude: 45.4115, accuracy: 8 }); await spreOmu(); sigur((await nav()).indicatii.length === 0, "lista nu e goală"); await opreste(); });
  await pas("fără erori în pagină", async () => sigur(!erori.length, erori.join("; ")));
} catch (e) { rau++; console.log(`✗ ${e.message}`); await p.screenshot({ path: join(capturi, "cade.png") }); } finally { await br.close(); await web.close(); }
console.log(rau ? `${rau} greșite` : "Toate au trecut."); process.exit(rau ? 1 : 0);
