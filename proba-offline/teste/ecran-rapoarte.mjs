// Două telefoane în Chromium, cu aplicația și serverul adevărate. Se pornește de mână, din proba-offline:
//   node teste/ecran-rapoarte.mjs [dosar-capturi]
// Cere rapoarte/publicat, harti/ și Playwright instalat global.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { build, preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const PUB = "rapoarte/publicat", lucru = mkdtempSync(join(tmpdir(), "ecran-")), capturi = process.argv[2] ?? join(tmpdir(), "ecran-rapoarte");
mkdirSync(capturi, { recursive: true });
const liber = () => new Promise((ok) => { const s = createServer().listen(0, "127.0.0.1", () => { const { port } = s.address(); s.close(() => ok(port)); }); });
const nume = existsSync(PUB) && readdirSync(PUB).find((f) => f.endsWith(".runtimeconfig.json"))?.replace(".runtimeconfig.json", "");
const exe = nume ? join(PUB, nume) : existsSync(PUB) && readdirSync(PUB).filter((f) => /^[\w.-]+$/.test(f) && !/\.(dll|json|pdb|so|dbg|md|txt|config)$/.test(f)).map((f) => join(PUB, f))[0];
if (!exe) { console.error("Serverul nu e publicat în rapoarte/publicat."); process.exit(1); }

const API = `http://127.0.0.1:${await liber()}`, date = join(lucru, "date"), dist = join(lucru, "dist"); mkdirSync(date);
const server = existsSync(exe) ? spawn(exe, [], { env: { ...process.env, DATE: date, ASPNETCORE_URLS: API } }) : spawn("dotnet", [`${exe}.dll`], { env: { ...process.env, DATE: date, ASPNETCORE_URLS: API } });
let jurnal = ""; server.stdout.on("data", (b) => { jurnal += b; }); server.stderr.on("data", (b) => { jurnal += b; });
let web, br, rau = 0, bune = 0;
const pas = async (ce, f) => { try { await f(); bune++; console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 4).join("\n    ")}`); } };
const sigur = (b, t) => { if (!b) throw new Error(t); };
try {
  for (let i = 0; ; i++) { try { if ((await fetch(`${API}/api/sanatate`)).ok) break; } catch { /* pornește */ } if (i > 100) throw new Error(`Serverul nu pornește: ${jurnal}`); await new Promise((ok) => setTimeout(ok, 100)); }
  await build({ logLevel: "error", build: { outDir: dist, emptyOutDir: true } });
  web = await preview({ logLevel: "error", build: { outDir: dist }, preview: { port: await liber(), host: "127.0.0.1", strictPort: true, proxy: { "/api": API } } });
  const adresa = web.resolvedUrls.local[0] ?? web.resolvedUrls.network[0];
  br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

  async function telefon(n) {
    const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ro-RO" }), p = await c.newPage();
    p.erori = []; p.on("pageerror", (e) => p.erori.push(e.message)); p.on("dialog", (d) => { p.erori.push(`dialog: ${d.message()}`); void d.dismiss(); });
    p.n = n; p.setDefaultTimeout(15000);
    await p.goto(adresa); await p.locator('[data-f="harti"]').first().click();
    await p.locator('[data-f="descarca"][data-v="bucegi"]').click();
    // După descărcare aplicația se reîncarcă singură, cu ecranul de start.
    await p.locator('#b-raport').waitFor({ timeout: 90000 }); await p.waitForFunction(() => window.harta);
    await p.evaluate(() => window.harta.jumpTo({ center: [25.455, 45.41], zoom: 13 }));
    await p.waitForTimeout(1500);
    return p;
  }
  const poza = (p, ce) => p.screenshot({ path: join(capturi, `${ce}-${p.n}.png`) });
  const jos = (p) => p.locator("#jos").innerText();
  /** Pleacă și revine semnalul: momentul în care aplicația trebuie să sincronizeze singură. */
  const semnal = async (p) => { await p.context().setOffline(true); await p.waitForTimeout(150); await p.context().setOffline(false); };
  const deschideRaportarea = async (p) => { if (await p.locator('[data-f="inchidePeste"]').count()) await p.locator('[data-f="inchidePeste"]').click(); await p.locator('#b-raport').click(); };
  async function raporteaza(p, tip, nota, x = 195, y = 250) {
    await deschideRaportarea(p); await p.locator(`[data-f="tip"][data-v="${tip}"]`).click();
    await p.touchscreen.tap(x, y); await p.locator("#nota").fill(nota); await p.locator('[data-f="salveazaEveniment"]').click();
  }
  const semn = (p, n) => p.locator(`.ev-semn[aria-label="${n}"]`);

  const [a, b] = [await telefon("A"), await telefon("B")];
  const RAU = `<img src=x onerror="alert(1)"> pui & "mamă"`;
  await pas("A raportează din ecran și își vede semnul", async () => { await raporteaza(a, "urs", RAU); await semn(a, "Urs").waitFor(); await a.waitForTimeout(400); await poza(a, "1-raportat"); });
  await pas("B vede semnul și textul, fără ca textul să devină HTML", async () => {
    await a.waitForTimeout(2000); await semnal(b); await semn(b, "Urs").waitFor(); await poza(b, "2-semn");
    await semn(b, "Urs").click(); sigur((await jos(b)).includes(RAU), `text: ${await jos(b)}`); sigur(!(await b.locator("#jos img").count()), "s-a creat un <img>"); await poza(b, "3-foaie");
    console.log(`    foaia lui B: ${JSON.stringify(await jos(b))}`);
  });
  await pas("B confirmă, iar A vede confirmarea", async () => {
    await b.locator('[data-f="maiE"]').click(); await b.waitForTimeout(2500); await semnal(a); await a.waitForTimeout(2500);
    await semn(a, "Urs").click(); sigur(/confirmat/i.test(await jos(a)), `A: ${await jos(a)}`); await poza(a, "4-confirmat"); await a.locator('[data-f="inchidePeste"]').click();
  });
  await pas("B îl ascunde: dispare la B, rămâne la A", async () => {
    await semn(b, "Urs").click(); await b.locator('[data-f="nuMaiE"]').click(); await semn(b, "Urs").waitFor({ state: "detached" }); await b.waitForTimeout(2000);
    await semnal(b); await semnal(a); await b.waitForTimeout(2500); sigur(!(await semn(b, "Urs").count()), "a reapărut la B"); sigur(await semn(a, "Urs").count(), "a dispărut la A"); await poza(b, "5-ascuns");
  });
  await pas("fără net, A raportează; ajunge la B când revine netul", async () => {
    await a.context().setOffline(true); await raporteaza(a, "copac", "Peste potecă", 230, 330); await semn(a, "Copac căzut").waitFor(); await a.waitForTimeout(400); await poza(a, "6-fara-net");
    await a.waitForTimeout(1500); await semnal(b); await b.waitForTimeout(2000); sigur(!(await semn(b, "Copac căzut").count()), "a ajuns fără net?");
    await a.context().setOffline(false); await a.waitForTimeout(3000); await semnal(b); await semn(b, "Copac căzut").waitFor();
  });
  await pas("raport nou cât B scrie un raport: textul, foaia și degetul rămân", async () => {
    await deschideRaportarea(b); await b.locator('[data-f="tip"][data-v="zapada"]').click(); await b.touchscreen.tap(120, 200); await b.locator("#nota").fill("scriu acum");
    await raporteaza(a, "apa", "sec", 260, 200); await a.waitForTimeout(2500); await semnal(b); await b.waitForTimeout(3000); await poza(b, "7-scrie");
    sigur(await b.locator("#nota").inputValue() === "scriu acum", "textul s-a pierdut"); sigur(await b.evaluate(() => document.activeElement?.id === "nota"), "câmpul a pierdut focusul");
    await b.locator('[data-f="salveazaEveniment"]').click(); await semn(b, "Zăpadă, gheață").waitFor(); await semn(b, "Izvor secat").waitFor();
  });
  await pas("raport șters de A cât B îi are foaia deschisă: fără erori", async () => {
    await semn(b, "Copac căzut").click(); await semn(a, "Copac căzut").click(); const st = a.locator('[data-f="stergeEveniment"]'); await st.click(); await st.click();
    await a.waitForTimeout(2500); await semnal(b); await b.waitForTimeout(3000); await poza(b, "8-sters-sub-foaie");
    if (await b.locator('[data-f="maiE"]').count()) await b.locator('[data-f="maiE"]').click(); await b.waitForTimeout(500);
    await semnal(b); await b.waitForTimeout(2000); sigur(!(await semn(b, "Copac căzut").count()), "raportul șters e încă pe hartă la B");
  });
  await pas("raport nou cât B lucrează la un traseu: punctele și harta rămân pe loc", async () => {
    await b.locator('#meniu [data-f="trasee"]').click(); await b.locator('[data-f="nou"]').click(); await b.waitForTimeout(500); await b.touchscreen.tap(130, 180); await b.waitForTimeout(700); await b.touchscreen.tap(250, 300); await b.waitForTimeout(1500);
    const stare = () => b.evaluate(() => ({ r: document.querySelectorAll(".reper").length, c: window.harta.getCenter().toArray().map((x) => x.toFixed(5)).join(), z: window.harta.getZoom().toFixed(3), j: document.querySelector("#jos").scrollTop }));
    await b.evaluate(() => { document.querySelector("#jos").scrollTop = 60; }); const inainte = await stare(); sigur(inainte.r >= 2, `doar ${inainte.r} repere`);
    await raporteaza(a, "caini", "La stână", 330, 130); await a.waitForTimeout(2500); await semnal(b); await semn(b, "Câini de stână").waitFor(); await b.waitForTimeout(500);
    const dupa = await stare(); await poza(b, "9-traseu"); sigur(JSON.stringify(dupa) === JSON.stringify(inainte), `${JSON.stringify(inainte)} → ${JSON.stringify(dupa)}`);
    sigur(await semn(b, "Câini de stână").evaluate((e) => getComputedStyle(e).pointerEvents === "none"), "semnul nou oprește atingerea în editor");
  });
  await pas("după reîncărcare B are aceleași semne", async () => { const n = await b.locator(".ev-semn").count(); await b.reload(); await b.waitForTimeout(4000); const m = await b.locator(".ev-semn").count(); await poza(b, "10-reincarcat"); sigur(n === m, `${n} → ${m}`); });
  await pas("două taburi: niciunul nu pierde raportul celuilalt", async () => {
    const a2 = await a.context().newPage(); await a2.goto(adresa); a2.setDefaultTimeout(15000);
    await a2.locator('#b-raport').waitFor(); await a2.waitForFunction(() => window.harta?.loaded()); await a2.waitForTimeout(2000);
    await a.context().setOffline(true); await a.bringToFront(); await raporteaza(a, "marcaj", "din primul", 150, 380); await semn(a, "Marcaj lipsă").waitFor();
    await a2.bringToFront(); await raporteaza(a2, "inchis", "din al doilea", 280, 420); await semn(a2, "Traseu închis").waitFor(); await a2.close();
    await a.bringToFront(); await a.context().setOffline(false); await a.waitForTimeout(3000); await a.reload();
    await semn(a, "Marcaj lipsă").waitFor(); await semn(a, "Traseu închis").waitFor(); await semnal(b); await semn(b, "Marcaj lipsă").waitFor(); await semn(b, "Traseu închis").waitFor();
  });
  await pas("nicio eroare în pagină", async () => { sigur(!a.erori.length && !b.erori.length, JSON.stringify([a.erori, b.erori])); });
} catch (e) { rau++; console.error(e); } finally {
  await br?.close(); await web?.close(); server.kill(); rmSync(lucru, { recursive: true, force: true });
}
console.log(`${bune} bune, ${rau} rele. Capturi: ${capturi}`);
process.exit(rau ? 1 : 0);
