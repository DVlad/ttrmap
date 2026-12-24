// De la un punct la altul, în Chromium, cu hărțile adevărate. Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-ruta.mjs [dosar-capturi]
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const capturi = process.argv[2] ?? join(tmpdir(), "ecran-ruta"); mkdirSync(capturi, { recursive: true });
const web = await preview({ logLevel: "silent", preview: { port: 0, host: "127.0.0.1", proxy: {} } });
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const BUSTENI = { longitude: 25.5375, latitude: 45.4115, accuracy: 8 };
const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ro-RO", permissions: ["geolocation"], geolocation: BUSTENI }), p = await c.newPage();
let rau = 0, n = 0;
const sigur = (b, t) => { if (!b) throw new Error(t); };
const pas = async (ce, f) => { try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 5).join("\n    ")}`); } await p.screenshot({ path: join(capturi, `${++n}.png`) }); };
const erori = []; p.on("pageerror", (e) => erori.push(e.message)); p.setDefaultTimeout(10000);
const jos = () => p.locator("#jos").innerText(), f = (x, v) => p.locator(`:is(#jos, #sus, #meniu, #lateral) [data-f="${x}"]${v ? `[data-v="${v}"]` : ""}:visible`).first();
const cauta = async (t, rezultat) => { await p.locator("#cautTot").fill(t); await p.locator('#gasiteTot [data-f="gasit"]', { hasText: rezultat }).first().click(); };
const drum = () => f("pornesteRuta").waitFor();
/** Dintr-o mișcare: ecranul de navigare se redesenează la fiecare poziție. */
const apasa = (s) => p.evaluate((x) => document.querySelector(x).click(), s);
try {
  await p.goto(web.resolvedUrls.local[0]); await f("harti").click(); await f("descarca", "bucegi").click(); await f("ruta").waitFor({ timeout: 60000 });
  await pas("cere destinația, cu pornirea de unde ești", async () => { await f("ruta").click(); const t = await p.locator("#sus").innerText(); sigur(/Locul meu/.test(t) && /Alege destinația/.test(t), t); });
  await pas("o caut și drumul se găsește singur, cu variante", async () => { await f("capat", "la").click(); await cauta("omu", "Omu"); await drum(); const t = `${await p.locator("#sus").innerText()} ${await jos()}`; sigur(/Omu/.test(t) && /lungime/.test(t), t); sigur((await p.locator('[data-f="varianta"]').count()) >= 2, "nu sunt variante"); });
  await pas("altă variantă schimbă cifrele", async () => { const a = await p.locator("#jos .cifre").first().innerText(); await f("varianta", "1").click(); sigur((await p.locator("#jos .cifre").first().innerText()) !== a, a); });
  await pas("vremea se deschide pe drumul găsit și mă întorc la el", async () => { await p.route("https://api.open-meteo.com/**", (r) => r.abort()); await f("vremea").click(); await p.locator("h1", { hasText: "Vremea pe traseu" }).waitFor(); await f("inchidePeste").click(); await drum(); });
  await pas("schimb pornirea cu destinația", async () => { await f("schimbaCapete").click(); await drum(); const l = await p.locator('[data-f="capat"]').allInnerTexts(); sigur(/Omu/.test(l[0]) && /Locul meu/.test(l[1]), l.join("|")); await f("schimbaCapete").click(); await drum(); });
  await pas("alt capăt, ales pe hartă", async () => { await f("capat", "de").click(); await f("capatHarta").click(); await p.locator("h1", { hasText: "De unde pleci?" }).waitFor(); await p.waitForTimeout(800); await p.mouse.click(230, 260); await drum(); const l = await p.locator('[data-f="capat"]').allInnerTexts(); sigur(!/Locul meu/.test(l[0]), l[0]); });
  await pas("salvez drumul", async () => { await f("salveazaRuta").click(); await p.locator("#mesaj", { hasText: "Salvat" }).waitFor(); await f("inapoi").click(); await p.locator("#jos", { hasText: "Omu" }).waitFor(); await f("acasa").click(); });
  await pas("„Du-mă aici” dintr-un loc căutat", async () => { await p.locator("#sus .cauta .text").click(); await cauta("sfinxul", "Sfinx").catch(() => cauta("babele", "Babele")); await f("duMa").or(f("duMaLa")).click(); await drum(); });
  await pas("pornesc navigarea spre destinație", async () => { await f("pornesteRuta").click(); await f("cuGps").click(); await f("opreste").waitFor(); await p.locator("#jos", { hasText: "până la capăt" }).waitFor(); });
  await pas("m-am abătut: găsește alt drum, urma rămâne", async () => {
    for (let i = 1; i <= 4; i++) { await c.setGeolocation({ longitude: 25.5375 + i * 0.0001, latitude: 45.4115 - i * 0.0035, accuracy: 8 }); await p.waitForTimeout(500); }
    await p.locator("#sus", { hasText: "Ești în afara traseului" }).waitFor(); await p.screenshot({ path: join(capturi, "abatut.png") }); await apasa('#sus [data-f="refaDrumul"]'); await p.locator("#mesaj", { hasText: "Drum nou" }).waitFor();
    await c.setGeolocation({ longitude: 25.5380, latitude: 45.3975, accuracy: 8 }); await p.waitForTimeout(700); await c.setGeolocation({ longitude: 25.5379, latitude: 45.3975, accuracy: 8 }); await p.waitForTimeout(700);
    sigur(!/în afara/.test(await p.locator("#sus").innerText()), await p.locator("#sus").innerText());
    sigur(await p.evaluate(() => JSON.parse(localStorage.getItem("nav")).t.segment.puncte[0].lat < 45.4), "drumul nou nu e ținut minte");
  });
  await pas("închei tura", async () => { for (let i = 0; i < 2; i++) await apasa('#jos [data-f="opreste"]'); await p.locator("#probaGps").waitFor(); sigur(/Poziții: [5-9]/.test(await jos()), await jos()); await f("inapoi").click(); await f("inapoi").click().catch(() => {}); });
  await pas("de acasă, din oraș, propune de unde să pornesc", async () => {
    await c.setGeolocation({ longitude: 26.1, latitude: 44.43, accuracy: 20 }); await p.goto("about:blank"); await p.goto(web.resolvedUrls.local[0]); await f("ruta").click(); await f("capat", "la").click(); await cauta("omu", "Omu");
    await p.locator("#jos", { hasText: "Ești departe de munte" }).waitFor(); await f("deAici").click(); await drum(); sigur(!/Locul meu/.test(await p.locator("#sus").innerText()), await jos());
  });
  await pas("destinație fără hartă: trimite la descărcare, apoi caută singur", async () => {
    await f("capat", "la").click(); await cauta("moldoveanu", "Moldoveanu"); await p.locator("#jos", { hasText: "nu e pe telefon" }).waitFor(); await f("hartaRuta").click(); await f("descarca").click();
    await p.locator("#jos", { hasText: /nu leagă|Caut drumul|lungime|1 km/ }).waitFor({ timeout: 60000 }); sigur(/Moldoveanu/.test(await p.locator("#sus").innerText()), await jos()); await p.waitForTimeout(3000);
  });
  await pas("fără erori în pagină", async () => sigur(!erori.length, erori.join("; ")));
} catch (e) { rau++; console.log(`✗ ${e.message}`); await p.screenshot({ path: join(capturi, "cade.png") }); } finally { await br.close(); await web.close(); }
console.log(rau ? `${rau} greșite` : "Toate au trecut."); process.exit(rau ? 1 : 0);
