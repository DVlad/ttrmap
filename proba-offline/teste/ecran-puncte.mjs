// Cabanele, refugiile și izvoarele, în Chromium, cu hărțile adevărate. Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-puncte.mjs [dosar-capturi]
// Cere harti/ și Playwright instalat global.
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const capturi = process.argv[2] ?? join(tmpdir(), "ecran-puncte"); mkdirSync(capturi, { recursive: true });
const web = await preview({ logLevel: "error", preview: { port: 0, host: "127.0.0.1", proxy: {} } });
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
let rau = 0;
const pas = async (ce, f) => { try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 4).join("\n    ")}`); } await p.screenshot({ path: join(capturi, `${++n}.png`) }); };
const sigur = (b, t) => { if (!b) throw new Error(t); };
let n = 0;
const p = await (await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ro-RO" })).newPage();
const erori = [], luate = [];
p.on("pageerror", (e) => erori.push(e.message)); p.on("request", (r) => { if (r.url().includes("/harti/")) luate.push(r.url().split("/").pop()); });
p.setDefaultTimeout(15000);
const jos = () => p.locator("#jos").innerText(), f = (x, v) => p.locator(`:is(#jos, #sus, #meniu, #lateral) [data-f="${x}"]${v ? `[data-v="${v}"]` : ""}:visible`).first();
const gata = async () => { await f("ruta").waitFor({ timeout: 90000 }); await p.waitForFunction(() => window.harta?.loaded()); };
const du = async (lon, lat, zoom) => { await p.evaluate((c) => window.harta.jumpTo({ center: [c[0], c[1]], zoom: c[2], padding: { top: 0, bottom: 0, left: 0, right: 0 } }), [lon, lat, zoom]); await p.waitForTimeout(400); await p.waitForFunction(() => window.harta.loaded()); await p.waitForTimeout(300); };
const mijloc = async () => { const b = await p.locator("#harta").boundingBox(); await p.touchscreen.tap(b.width / 2, b.height / 2); };
const vazute = (strat) => p.evaluate((s) => window.harta.queryRenderedFeatures({ layers: [s] }).map((x) => x.properties.scris), strat);
try {
  await p.goto(web.resolvedUrls.local[0]);
  await f("harti").click(); await f("descarca", "bucegi").click(); await gata();
  const puncte = await p.evaluate(async () => (await (await caches.open((await caches.keys())[0])).match("/bucegi-puncte.json")).json());
  const omu = puncte.find((x) => x.n === "Cabana Omu"), izvor = puncte.find((x) => x.t === "izvor" && x.p === 1);
  await pas("cabanele se văd pe hartă, iar izvoarele abia de aproape", async () => { await du(...omu.c, 12.2); sigur((await vazute("puncte")).some((x) => x.startsWith("Cabana Omu")), "nu văd Omu"); sigur(!(await vazute("izvoare")).length, "izvoare prea devreme"); });
  await pas("fiecare cabană apare o singură dată", async () => { await du(...omu.c, 14); sigur(!(await p.evaluate(() => window.harta.queryRenderedFeatures({ layers: ["reper-punct"] }).some((x) => x.properties.kind !== "peak"))), "cabane și din tile-uri"); });
  await pas("apăsarea pe cabană deschide detaliile", async () => { await mijloc(); sigur(/Cabana Omu/.test(await jos()) && /2\.?507 m/.test(await jos()), await jos()); });
  await pas("de la cabană pornește un traseu", async () => { await f("traseuLa").click(); await p.locator(".reper").waitFor(); sigur(/următorul punct/.test(await jos()), await jos()); });
  await pas("căutarea găsește refugii, după fel", async () => { await p.locator('#sus [data-f="goleste"]').click(); await p.locator('#sus [data-f="inapoi"]').click(); await f("trasee").click(); await p.locator("#caut").fill("refugiu"); sigur(/Refugiul Țigănești/.test(await jos()), await jos()); });
  await pas("din căutare la loc și înapoi la căutare", async () => { await p.locator('[data-f="loc"]').first().click(); await p.waitForTimeout(900); sigur(/Refugiu/.test(await jos()), await jos()); await p.screenshot({ path: join(capturi, "6-loc.png") }); await f("inchidePeste").click(); await p.locator("#caut").waitFor(); });
  await pas("traseul marcat spune ce e pe drum", async () => { await p.locator("#caut").fill("Omu"); await p.locator('[data-f="veziMarcat"]').first().click(); await f("detalii").click(); await p.locator("h2", { hasText: /^Pe drum$/ }).waitFor(); await p.locator("h2", { hasText: /^Pe drum$/ }).scrollIntoViewIfNeeded(); console.log(`    ${JSON.stringify((await jos()).match(/Pe drum[\s\S]{0,300}/)?.[0])}`); });
  await pas("izvorul spune dacă e potabil și se poate raporta secat", async () => {
    await f("inapoi").click(); await f("inapoi").click(); await f("acasa").click(); await gata(); await du(...izvor.c, 15); await mijloc(); sigur(/potabilă/.test(await jos()), await jos()); await p.screenshot({ path: join(capturi, "8-izvor.png") });
    await f("izvorSecat").click(); await f("salveazaEveniment").click(); await p.locator('.ev-semn[aria-label="Izvor secat"]').waitFor(); await du(izvor.c[0], izvor.c[1] , 15); await p.locator('.ev-semn').evaluate((e) => { e.style.display = "none"; }); await p.locator("#mesaj").waitFor({ state: "hidden" }); await mijloc(); sigur(/Raportat secat acum/.test(await jos()), await jos()); await f("inchidePeste").click();
  });
  await pas("o hartă descărcată înainte merge ca până acum și se completează doar cu fișierul nou", async () => {
    await p.evaluate(async () => {
      const l = JSON.parse(localStorage.puse); l[0].fisiere = l[0].fisiere.filter((x) => !x.nume.includes("puncte")); localStorage.puse = JSON.stringify(l);
      const s = JSON.parse(localStorage.scrise); delete s["bucegi-puncte.json"]; localStorage.scrise = JSON.stringify(s);
      await (await caches.open((await caches.keys())[0])).delete("/bucegi-puncte.json");
    });
    await p.reload(); await gata(); await du(...omu.c, 14); sigur(await p.evaluate(() => JSON.stringify(window.harta.getFilter("reper-punct")).includes("alpine_hut") && !window.harta.queryRenderedFeatures({ layers: ["puncte", "izvoare"] }).length), "harta veche nu mai arată cabanele din tile-uri");
    await p.screenshot({ path: join(capturi, "9-veche.png") });
    luate.length = 0; await p.locator(".leg").click(); await f("descarca", "bucegi").click(); await gata(); await p.waitForTimeout(500);
    sigur(luate.filter((x) => x !== "manifest.json" && x !== "lume.json").join() === "bucegi-puncte.json", `a luat ${luate}`); sigur(!(await p.locator(".leg").count()), "încă cere actualizare"); await du(...omu.c, 13);
  });
  await pas("fără erori în pagină", async () => sigur(!erori.length, erori.join("; ")));
} finally { await br.close(); web.httpServer.close(); }
process.exit(rau ? 1 : 0);
