// Locul văzut de cei de acasă: un telefon și o pagină deschisă din link, în Chromium, cu serverul adevărat. Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-loc.mjs [dosar-capturi]
// Cere rapoarte/publicat, harti/ și Playwright instalat global.
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const capturi = process.argv[2] ?? join(tmpdir(), "ecran-loc"), date = mkdtempSync(join(tmpdir(), "loc-")); mkdirSync(capturi, { recursive: true });
const liber = () => new Promise((ok) => { const s = createServer().listen(0, "127.0.0.1", () => { const { port } = s.address(); s.close(() => ok(port)); }); });
const API = `http://127.0.0.1:${await liber()}`;
const server = spawn("rapoarte/publicat/Rapoarte", [], { env: { ...process.env, DATE: date, ASPNETCORE_URLS: API }, stdio: "ignore" });
const web = await preview({ logLevel: "silent", preview: { port: 0, host: "127.0.0.1", proxy: { "/api": API } } }), adresa = web.resolvedUrls.local[0];
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
let rau = 0, n = 0; const erori = [], cereri = [];
const sigur = (b, t) => { if (!b) throw new Error(t); };
const ecran = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ro-RO", timezoneId: "Europe/Bucharest" };
const c = await br.newContext({ ...ecran, permissions: ["geolocation", "clipboard-read", "clipboard-write"], geolocation: { longitude: 25.53806, latitude: 45.41507, accuracy: 6 } });
const p = await c.newPage(), a = await (await br.newContext(ecran)).newPage();
const pas = async (ce, f) => { try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 5).join("\n    ")}`); } n++; await p.screenshot({ path: join(capturi, `${n}-telefon.png`) }); await a.screenshot({ path: join(capturi, `${n}-acasa.png`) }); };
for (const x of [p, a]) { x.setDefaultTimeout(10000); x.on("pageerror", (e) => erori.push(e.message)); }
p.on("request", (r) => { if (r.url().includes("/api/loc/")) cereri.push(r.postData()); });
a.on("request", (r) => { cereri.push(r.url() + (r.postData() ?? "")); });
const f = (x) => p.locator(`:is(#jos, #sus, #meniu, #lateral) [data-f="${x}"]:visible`).first(), acasa = (t) => a.locator("#jos", { hasText: t }).waitFor();
// Dintr-o mișcare: ecranul de navigare se redesenează la fiecare poziție.
const apasa = (x) => p.evaluate((s) => document.querySelector(s).click(), x);
const revad = () => a.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
let link = "";
try {
  for (let i = 0; i < 100; i++) { try { if ((await fetch(`${API}/api/sanatate`)).ok) break; } catch { /* pornește */ } await new Promise((ok) => setTimeout(ok, 100)); }
  await p.goto(adresa); await p.evaluate(() => { Object.defineProperty(navigator, "share", { value: undefined }); });
  await f("harti").click(); await p.locator('[data-f="descarca"][data-v="bucegi"]').click(); await f("trasee").waitFor({ timeout: 60000 });
  await p.evaluate(() => { Object.defineProperty(navigator, "share", { value: undefined }); });
  await f("trasee").click(); await p.locator("#caut").fill("Omu"); await f("veziMarcat").click();
  // Pornim din primul punct al traseului.
  await f("porneste").click(); await f("cuGps").click(); await f("opreste").waitFor();
  await pas("butonul apare în navigare, iar linkul se face și se copiază", async () => {
    await p.locator("#b-acasa").click(); await p.locator("#om").fill("Ana <b>"); await f("faLink").click(); await p.locator("#linkStare").waitFor();
    link = await p.evaluate(() => navigator.clipboard.readText()); sigur(/\/loc\.html#[\w-]{22}$/.test(link), link);
    await p.locator("#linkStare", { hasText: "Locul a ajuns" }).waitFor();
  });
  await pas("cei de acasă văd locul, numele și traseul", async () => { await a.goto(link); await acasa("Ana <b> e pe munte"); await acasa("Traseu: "); await a.locator(".eu").waitFor(); sigur(/Mai are/.test(await a.locator("#jos").innerText()), await a.locator("#jos").innerText()); await a.waitForTimeout(2500); });
  await pas("secretul, numele și locul nu ajung la server", async () => {
    const s = link.split("#")[1], tot = cereri.join("\n") + readdirSync(date).filter((x) => x.startsWith("locuri")).map((x) => readFileSync(join(date, x), "latin1")).join("");
    sigur(cereri.length > 3 && tot.length > 1000, "nu am ce căuta"); for (const x of [s, "Ana", "25.538", "Omu"]) sigur(!tot.includes(x), `am găsit ${x}`);
  });
  await pas("pagina arată că telefonul tace", async () => {
    await a.clock.install({ time: Date.now() }); await a.reload(); await acasa("Ana"); await a.clock.setFixedTime(Date.now() + 3600000);
    // Ora serverului hotărăște, nu ceasul celui de acasă: o oră mutată pe calculator nu înseamnă tăcere.
    await revad(); await a.waitForTimeout(800); sigur(!/Fără semnal/.test(await a.locator("#jos").innerText()), "ceasul greșit a contat");
  });
  await pas("după o oră de tăcere, spune că nu e semnal", async () => {
    await a.route("**/api/loc/vezi", async (r) => { const x = await r.fetch(), j = await x.json(); await r.fulfill({ response: x, json: { ...j, ora: j.ora + 3600000 } }); });
    await revad(); await acasa("Fără semnal de la"); await a.unroute("**/api/loc/vezi"); await revad(); await acasa("Văzut acum");
  });
  await pas("terminarea turei se vede acasă", async () => { await apasa('#jos [data-f="inchidePeste"]'); await f("opreste").waitFor(); await apasa('#jos [data-f="opreste"]'); await apasa('#jos [data-f="opreste"]'); await p.locator("#probaGps").waitFor(); await p.waitForFunction(() => localStorage.getItem("locRamase") === "[]"); await a.goto("about:blank"); await a.goto(link); await acasa("a terminat tura"); });
  await pas("oprit de pe telefon, dispare pentru toți", async () => {
    await f("inapoi").click(); await p.goto(adresa); await p.evaluate(() => { Object.defineProperty(navigator, "share", { value: undefined }); });
    await f("inregistreaza").click(); await p.waitForTimeout(500); if (await f("cuGps").count()) await f("cuGps").click(); await f("opreste").waitFor();
    await p.locator("#b-acasa").click(); await f("faLink").click(); await p.locator("#linkStare", { hasText: "Locul a ajuns" }).waitFor(); link = await p.evaluate(() => navigator.clipboard.readText());
    await a.goto("about:blank"); await a.goto(link); await acasa("Ana"); await f("opresteLink").click(); await p.locator("#mesaj", { hasText: "Nu te mai vede nimeni" }).waitFor();
    await revad(); await acasa("Linkul a fost oprit"); sigur((await a.locator(".eu").count()) === 0, "punctul a rămas");
  });
  await pas("oprit fără semnal, se șterge când revine", async () => {
    await p.locator("#b-acasa").click(); await f("faLink").click(); await p.locator("#linkStare", { hasText: "Locul a ajuns" }).waitFor(); link = await p.evaluate(() => navigator.clipboard.readText());
    await c.setOffline(true); await f("opresteLink").click(); await p.locator("#mesaj", { hasText: "dispare de pe pagină când ai semnal" }).waitFor();
    await a.goto("about:blank"); await a.goto(link); await acasa("Ana"); await c.setOffline(false); await p.waitForFunction(() => localStorage.getItem("locRamase") === "[]"); await revad(); await acasa("Linkul a fost oprit");
  });
  await pas("link tăiat, link necunoscut", async () => { await a.goto("about:blank"); await a.goto(link.slice(0, -3)); await acasa("Linkul nu e întreg"); await a.goto("about:blank"); await a.goto(link.slice(0, -22) + "A".repeat(22)); await acasa("Încă nu se vede nimic"); });
  await pas("fără erori în pagini", async () => sigur(!erori.length, erori.join("; ")));
} catch (e) { rau++; console.log(`✗ ${e.message}`); await p.screenshot({ path: join(capturi, "cade.png") }); } finally { await br.close(); await web.close(); server.kill(); rmSync(date, { recursive: true, force: true }); }
console.log(rau ? `${rau} greșite` : "Toate au trecut."); process.exit(rau ? 1 : 0);
