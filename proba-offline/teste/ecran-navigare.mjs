// Pregătirea pentru ecranul stins și raportul turei, în Chromium. Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-navigare.mjs [dosar-capturi]
// GPS-ul, alarma și jurnalul adevărate există doar pe telefon.
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const capturi = process.argv[2] ?? join(tmpdir(), "ecran-navigare"); mkdirSync(capturi, { recursive: true });
const web = await preview({ logLevel: "error", preview: { port: 0, host: "127.0.0.1", proxy: {} } });
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
let rau = 0, n = 0;
const sigur = (b, t) => { if (!b) throw new Error(t); };
const ctx = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ro-RO", geolocation: { longitude: 25.45, latitude: 45.44 }, permissions: ["geolocation"] });
const p = await ctx.newPage();
const pas = async (ce, f) => { try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 4).join("\n    ")}`); } await p.screenshot({ path: join(capturi, `${++n}.png`) }); };
const erori = []; p.on("pageerror", (e) => erori.push(e.message));
p.setDefaultTimeout(6000);
const jos = () => p.locator("#jos").innerText(), f = (x, v) => p.locator(`:is(#jos, #sus, #meniu, #lateral) [data-f="${x}"]${v ? `[data-v="${v}"]` : ""}:visible`).first();
try {
  await p.goto(web.resolvedUrls.local[0]);
  await f("harti").click(); await f("descarca", "bucegi").click(); await f("inregistreaza").waitFor({ timeout: 60000 });
  await p.evaluate(() => { window.probaPregatire = { baterie: false, notificari: false, volum: false }; });
  await pas("înregistrarea arată ce poate opri GPS-ul", async () => { await f("inregistreaza").click(); await p.locator(".lipsa").first().waitFor(); sigur((await p.locator(".lipsa").count()) === 3, await jos()); });
  await pas("ce rezolvi dispare din listă", async () => { await f("repara", "baterie").click(); await p.waitForFunction(() => document.querySelectorAll(".lipsa").length === 2); });
  await pas("pornește și cu lipsuri", async () => { await f("cuGps").click(); await f("opreste").waitFor(); });
  await pas("raportul turei", async () => { await p.waitForTimeout(1500); await f("opreste").click(); await f("opreste").click(); await p.locator("#probaGps").waitFor(); sigur(/Poziții: \d/.test(await jos()), await jos()); });
  await pas("fără lipsuri pornește direct", async () => { await p.evaluate(() => { window.probaPregatire = {}; }); await f("inapoi").click(); await f("inregistreaza").click(); await f("opreste").waitFor(); await f("opreste").click(); await f("opreste").click(); await p.locator("#probaGps").waitFor(); await f("inapoi").click(); });
  await pas("setările spun că telefonul e pregătit", async () => { await f("istoric").click(); await f("setari").click(); await p.locator("h2", { hasText: "Cu ecranul stins" }).scrollIntoViewIfNeeded(); await p.waitForFunction(() => /Telefonul e pregătit/.test(document.querySelector("#pregatire")?.textContent ?? "")); });
  await pas("fără erori în pagină", async () => sigur(!erori.length, erori.join("; ")));
} finally { await br.close(); await web.close(); }
console.log(rau ? `${rau} greșite` : "Toate au trecut."); process.exit(rau ? 1 : 0);
