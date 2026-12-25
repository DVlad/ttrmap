// Chatul unei ieșiri: organizatoarea în aplicație, doi oameni în pagina din link, în Chromium, cu serverul adevărat.
// Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-chat.mjs [dosar-capturi]
// Cere rapoarte/publicat, harti/ și Playwright instalat global.
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const capturi = process.argv[2] ?? join(tmpdir(), "ecran-chat"), date = mkdtempSync(join(tmpdir(), "chat-")); mkdirSync(capturi, { recursive: true });
const liber = () => new Promise((ok) => { const s = createServer().listen(0, "127.0.0.1", () => { const { port } = s.address(); s.close(() => ok(port)); }); });
const API = `http://127.0.0.1:${await liber()}`;
const server = spawn("rapoarte/publicat/Rapoarte", [], { env: { ...process.env, DATE: date, ASPNETCORE_URLS: API }, stdio: "ignore" });
const web = await preview({ logLevel: "silent", preview: { port: 0, host: "127.0.0.1", proxy: { "/api": API } } }), adresa = web.resolvedUrls.local[0];
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
let rau = 0, n = 0, link = ""; const erori = [], cereri = [];
const sigur = (b, t) => { if (!b) throw new Error(t); };
const om = async (peste = {}) => {
  const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ro-RO", timezoneId: "Europe/Bucharest", permissions: ["geolocation", "clipboard-read", "clipboard-write"], geolocation: { longitude: 25.5375, latitude: 45.4115, accuracy: 6 }, ...peste }), p = await c.newPage();
  await c.addInitScript(() => Object.defineProperty(navigator, "share", { value: undefined }));
  await p.route("https://api.open-meteo.com/**", (r) => r.abort());
  p.setDefaultTimeout(12000); p.on("pageerror", (e) => erori.push(e.message)); p.on("request", (r) => { if (r.url().includes("/api/")) cereri.push(r.url() + (r.postData() ?? "")); });
  return {
    c, p, f: (x, v) => p.locator(`:is(#jos, #sus, #meniu, #lateral) [data-f="${x}"]${v !== undefined ? `[data-v="${v}"]` : ""}:visible`).first(), are: (t) => p.locator("#jos", { hasText: t }).first().waitFor(), zice: (t) => p.locator("#mesaj", { hasText: t }).waitFor(),
    buton: (x) => p.locator(`#chat [data-c="${x}"]`), scrie: async (t) => { await p.locator("#chat textarea").fill(t); await p.locator('#chat [data-c="trimite"]').click(); },
    mes: (t) => p.locator(".mes", { hasText: t }).first(), cate: () => p.locator(".mes").count(), inchis: () => p.locator("#chat").waitFor({ state: "detached" }),
    revad: () => p.evaluate(() => document.dispatchEvent(new Event("visibilitychange"))),
  };
};
const ana = await om({ colorScheme: "dark" }), dan = await om({ colorScheme: "light" }), ema = await om({ viewport: { width: 1100, height: 800 }, isMobile: false, hasTouch: false }), toti = { ana, dan, ema };
const pas = async (ce, f) => { n++; try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 6).join("\n    ")}`); } for (const [k, x] of Object.entries(toti)) if (x.p.url() !== "about:blank") await x.p.screenshot({ path: join(capturi, `${String(n).padStart(2, "0")}-${k}.png`) }); };
try {
  for (let i = 0; i < 100; i++) { try { if ((await fetch(`${API}/api/sanatate`)).ok) break; } catch { /* pornește */ } await new Promise((ok) => setTimeout(ok, 100)); }
  await ana.p.goto(adresa); await ana.f("harti").click(); await ana.f("descarca", "bucegi").click(); await ana.f("ruta").waitFor({ timeout: 60000 });
  await pas("Ana face ieșirea și scrie prima", async () => {
    await ana.f("ruta").click(); await ana.f("capat", "la").click(); await ana.p.locator("#cautTot").fill("omu"); await ana.p.locator('#gasiteTot [data-f="gasit"]', { hasText: "Omu" }).first().click();
    await ana.f("salveazaRuta").click(); await ana.f("detalii").click(); await ana.f("iesireNoua").click(); await ana.p.locator('[data-g="nume"]').fill("Omu cu gașca"); await ana.p.locator('[data-g="om"]').fill("Ana-Maria");
    await ana.f("gataIesirea").click(); await ana.zice("Trimite linkul pe grup"); await ana.are("Vin: Ana-Maria"); await ana.are("Vorbiți despre ieșire"); await ana.f("trimiteIesirea").click(); await ana.zice("Am copiat"); link = (await ana.p.evaluate(() => navigator.clipboard.readText())).match(/http\S+/)[0];
    await ana.f("chat").click(); await ana.p.locator(".gol").waitFor(); sigur((await ana.p.locator("#chat .nume").count()) === 0, "o întreabă cum o cheamă");
    await ana.p.screenshot({ path: join(capturi, "gol.png") });
    await ana.scrie("Ne vedem la 7 fix, la gară."); await ana.p.locator(".mes.meu small", { hasText: /^\d\d:\d\d$/ }).waitFor();
  });
  if (!link) throw new Error("Fără ieșire nu are rost restul.");
  await pas("Dan vede în pagină că are un mesaj necitit și răspunde", async () => {
    await dan.p.goto(link); await dan.p.locator(".necitite", { hasText: "1" }).waitFor(); await dan.are("Ana-Maria: Ne vedem la 7 fix"); await dan.p.screenshot({ path: join(capturi, "rand-pagina.png") });
    await dan.f("chat").click(); await dan.mes("la 7 fix").waitFor(); await dan.scrie("Vin și eu"); await dan.zice("Scrie întâi"); sigur((await dan.cate()) === 1, "a plecat fără nume");
    await dan.p.locator("#chat .nume").fill("Dan <i>Ionescu</i>"); await dan.scrie("Vin și eu\nAm pus traseul aici: https://ttr.quest/a. <b>ok?</b>"); await dan.mes("Vin și eu").waitFor(); sigur((await dan.p.locator("#chat .nume").count()) === 0, "îl mai întreabă o dată");
  });
  await pas("cu chatul deschis, Ana primește singură, cu tot cu link", async () => {
    await ana.mes("Vin și eu").waitFor(); const x = ana.mes("Vin și eu"), t = await x.innerText(); sigur(t.includes("Dan <i>Ionescu</i>") && t.includes("<b>ok?</b>"), t); sigur((await x.locator("a").getAttribute("href")) === "https://ttr.quest/a", "linkul");
  });
  await pas("înapoi închide doar chatul, iar numele a rămas și la răspuns", async () => {
    await dan.p.goBack(); await dan.inchis(); sigur((await dan.p.locator("#numeEu").inputValue()) === "Dan <i>Ionescu</i>", "numele"); sigur((await dan.p.locator(".necitite").count()) === 0, "încă necitite"); await dan.are("Tu: Vin și eu");
    await ana.p.goBack(); await ana.inchis(); await ana.are("Dan <i>Ionescu</i>: Vin și eu"); await ana.f("chat").click(); await ana.buton("inapoi").click(); await ana.inchis(); await ana.are("Cine vine");
  });
  await pas("Ema scrie de pe calculator, cu Enter; Ana vede în listă și pe hartă", async () => {
    await ema.p.goto(link); await ema.f("chat").click(); await ema.p.locator("#chat .nume").fill("Ema Radu"); await ema.p.locator("#chat textarea").fill("Eu întârzii"); await ema.p.keyboard.press("Shift+Enter"); await ema.p.keyboard.type("10 minute"); await ema.p.keyboard.press("Enter"); await ema.mes("10 minute").waitFor(); await ema.scrie("Greșit"); await ema.mes("Greșit").waitFor();
    await ana.f("inapoi").click(); await ana.are("2 mesaje noi"); await ana.p.screenshot({ path: join(capturi, "lista.png") }); await ana.f("acasa").click(); await ana.p.locator(".larand", { hasText: "2 mesaje noi" }).waitFor();
  });
  await pas("mesajele necitite sunt sub o linie", async () => { await ana.p.locator(".larand").click(); await ana.p.locator(".necitite", { hasText: "2" }).waitFor(); await ana.p.screenshot({ path: join(capturi, "iesire.png") }); await ana.f("chat").click(); await ana.p.locator(".de-aici").waitFor(); });
  await pas("Ema își șterge mesajul, organizatoarea pe al lui Dan, Dan nu le poate atinge pe ale altora", async () => {
    await ema.mes("Greșit").click(); await ema.buton("sterge").click(); await ema.buton("sterge").click(); await ana.p.locator(".mes", { hasText: "Greșit" }).waitFor({ state: "detached" });
    await dan.f("chat").click(); await dan.mes("la 7 fix").click(); await dan.buton("copiaza").waitFor(); sigur((await dan.buton("sterge").count()) === 0, "Dan poate șterge"); await dan.p.screenshot({ path: join(capturi, "fapte.png") }); await dan.buton("copiaza").click(); await dan.zice("Am copiat"); sigur((await dan.p.evaluate(() => navigator.clipboard.readText())) === "Ne vedem la 7 fix, la gară.", "copiatul");
    await ana.p.locator(".mes p", { hasText: "Vin și eu" }).click({ position: { x: 5, y: 8 } }); await ana.buton("sterge").click(); await ana.buton("sterge").click(); await dan.p.locator(".mes", { hasText: "Vin și eu" }).waitFor({ state: "detached", timeout: 20000 });
  });
  await pas("fără semnal, mesajul așteaptă, și dacă închizi pagina", async () => {
    await dan.c.setOffline(true); await dan.scrie("Scris în tunel"); await dan.p.locator(".mes small", { hasText: "Pleacă când ai semnal" }).waitFor(); await dan.p.locator("#chat .stare", { hasText: "Fără semnal" }).waitFor(); await dan.p.screenshot({ path: join(capturi, "fara-semnal.png") });
    await dan.c.setOffline(false); await dan.p.goto("about:blank"); await dan.p.goto(link); await dan.are("Scris în tunel"); await ana.mes("Scris în tunel").waitFor({ timeout: 35000 });
  });
  await pas("când citești mai sus, mesajele noi nu te mută", async () => {
    for (let i = 0; i < 25; i++) { await ema.p.locator("#chat textarea").fill(`Mesajul ${i}`); await ema.p.keyboard.press("Enter"); }
    await ana.mes("Mesajul 24").waitFor({ timeout: 35000 }); await ana.p.waitForTimeout(300); const lista = ana.p.locator("#chat .mesaje"); await lista.evaluate((e) => { e.scrollTop = 0; }); await ana.p.waitForTimeout(200);
    await ema.scrie("Ultimul"); await ana.buton("jos").waitFor({ timeout: 35000 }); sigur((await lista.evaluate((e) => e.scrollTop)) < 5, "s-a mutat"); await ana.p.screenshot({ path: join(capturi, "mai-sus.png") });
    await ana.buton("jos").click(); await ana.buton("jos").waitFor({ state: "hidden" }); sigur(await lista.evaluate((e) => e.scrollHeight - e.scrollTop - e.clientHeight < 3), "nu a coborât");
  });
  await pas("cu tastatura deschisă, câmpul rămâne la vedere", async () => {
    await ana.p.setViewportSize({ width: 390, height: 480 }); await ana.p.locator("#chat textarea").fill("Un mesaj mai lung, pe mai multe rânduri, ca să văd cum crește câmpul când scrii mult."); await ana.p.waitForTimeout(300);
    const b = await ana.p.locator("#chat textarea").boundingBox(), l = await ana.p.locator("#chat .mesaje").boundingBox(); sigur(b.y + b.height <= 480 && b.height > 60 && l.height > 100, JSON.stringify([b, l])); await ana.p.screenshot({ path: join(capturi, "tastatura.png") });
    await ana.p.setViewportSize({ width: 390, height: 844 }); await ana.buton("inapoi").click(); await ana.f("chat").click(); sigur((await ana.p.locator("#chat textarea").inputValue()).startsWith("Un mesaj mai lung"), "s-a pierdut ce scriam"); await ana.p.locator("#chat textarea").fill("");
  });
  await pas("din pagină în aplicație, Dan rămâne același om și în chat", async () => {
    const [om, cod] = await dan.p.evaluate(() => { const e = JSON.parse(localStorage.getItem(Object.keys(localStorage).find((x) => x.startsWith("iesire-")))); return [e.om, e.scriere]; });
    await dan.p.goto(`${adresa}#iesire/${link.split("#")[1]}/${om}/${cod}`); await dan.are("Cine vine"); await dan.f("chat").click(); await dan.p.locator(".mes.meu", { hasText: "Scris în tunel" }).waitFor();
  });
  await pas("ieșirea anulată: chatul merge mai departe", async () => { await ana.buton("inapoi").click(); await ana.f("anuleazaIesirea").click(); await ana.f("anuleazaIesirea").click(); await ana.f("inchidePeste").click(); await ana.f("chat").click(); await ana.scrie("Plouă, amânăm"); await dan.mes("Plouă, amânăm").waitFor({ timeout: 35000 }); });
  await pas("ce s-a scris nu ajunge citibil la server", async () => {
    const tot = cereri.map((x) => x.replace(/#.*?(?=\{|$)/, "")).join("\n") + readdirSync(date).filter((x) => x.startsWith("iesiri")).map((x) => readFileSync(join(date, x), "latin1")).join("");
    sigur(tot.length > 20000 && tot.includes("iesire/chat"), "nu am ce căuta"); for (const x of [link.split("#")[1], "Ana-Maria", "Ionescu", "Ema Radu", "Ne vedem", "tunel", "Mesajul"]) sigur(!tot.includes(x), `am găsit ${x}`);
  });
  await pas("fără erori în pagini", async () => sigur(!erori.length, erori.join("; ")));
} catch (e) { rau++; console.log(`✗ ${e.message}`); await ana.p.screenshot({ path: join(capturi, "cade.png") }); } finally { await br.close(); await web.close(); server.kill(); rmSync(date, { recursive: true, force: true }); }
console.log(rau ? `${rau} greșite` : "Toate au trecut."); process.exit(rau ? 1 : 0);
