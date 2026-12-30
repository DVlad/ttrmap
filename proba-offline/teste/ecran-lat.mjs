// Așezarea de pe calculator: panoul din dreapta, planificarea, meniul la clic dreapta, zoomul, în Chromium. Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-lat.mjs [dosar-capturi] [zi|noapte]
import { existsSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const capturi = process.argv[2] ?? join(tmpdir(), "ecran-lat"), tema = process.argv[3] ?? "zi"; mkdirSync(capturi, { recursive: true });
const web = await preview({ logLevel: "error", preview: { port: 0, host: "127.0.0.1", proxy: {} } });
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const c = await br.newContext({ viewport: { width: 1440, height: 900 }, locale: "ro-RO", timezoneId: "Europe/Bucharest", colorScheme: tema === "zi" ? "light" : "dark" });
await c.route("**/api/**", (r) => r.abort());
// Doar masivele ale căror hărți sunt în dosarul local: restul ar da 404.
const HARTI = process.env.HARTI ?? "harti";
await c.route("**/manifest.json", async (r) => { const x = await r.fetch(), l = await x.json(); l.masive = l.masive.filter((m) => existsSync(join(HARTI, `${m.id}-harta.pmtiles`))); await r.fulfill({ response: x, json: l }); });
const cereri = []; c.on("request", (q) => { if (q.url().includes("/harti/")) cereri.push([q.url().split("/harti/")[1], q.headers().range ?? ""]); });
const p = await c.newPage(), erori = []; p.on("pageerror", (e) => erori.push(e.message)); p.setDefaultTimeout(8000);
let rau = 0, n = 0; const sigur = (b, t) => { if (!b) throw new Error(t); };
const f = (x, v) => p.locator(`[data-f="${x}"]${v ? `[data-v="${v}"]` : ""}:visible`).first(), fila = (x) => p.locator(`#meniu [data-f="${x}"]`);
const poza = async (nume) => { await p.waitForTimeout(800); await p.screenshot({ path: join(capturi, `${String(++n).padStart(2, "0")}-${nume}.png`) }); };
const pas = async (ce, g) => { try { await g(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 4).join("\n    ")}`); await p.screenshot({ path: join(capturi, `gresit-${rau}.png`) }); } };
const are = (t) => p.locator("#jos", { hasText: t }).waitFor(), cutie = (s) => p.locator(s).boundingBox();
const activa = () => p.locator("#meniu [aria-current]").innerText();
/** Unde se vede pe ecran un loc de pe hartă. */
const peEcran = (lon, lat) => p.evaluate(([x, y]) => { const q = window.harta.project([x, y]); return [q.x, q.y]; }, [lon, lat]);
const traseu = () => p.evaluate(async () => (await window.harta.getSource("traseu").getData()).features?.length ?? 0);
const OMU = [25.4567, 45.4458], BUSTENI = [25.5379, 45.4087];

try {
  await p.goto(web.resolvedUrls.local[0]);
  await pas("fără nimic descărcat: harta detaliată și panoul, unul lângă altul", async () => {
    await are("Trasee marcate pe hartă"); const h = await cutie("#harta"), q = await cutie("#panou");
    sigur(h.width === 1020 && q.x === 1020 && q.height === 900, JSON.stringify([h, q])); sigur((await p.locator("#meniu button").allInnerTexts()).join() === "Caută,Planifică,Trasee,Ieșiri,Descărcate,Tu", "secțiuni");
    await p.evaluate(() => window.harta.jumpTo({ center: [25.5, 45.42], zoom: 12 })); await p.locator("#peHarta [data-f=veziMarcat]").first().waitFor({ timeout: 60000 }); await p.waitForFunction(() => window.harta.loaded() && window.harta.queryRenderedFeatures({ layers: ["forestier"] }).length > 0, null, { timeout: 40000 }); await poza("acasa");
    const intregi = cereri.filter(([n, r]) => n.endsWith(".pmtiles") && !r); sigur(!intregi.length, `hărți cerute întregi: ${intregi.join(" ")}`);
    sigur(!cereri.some(([n]) => n.startsWith("retezat-") && !n.endsWith("puncte.json")), `a cerut și Retezatul: ${cereri.filter(([n]) => n.startsWith("retezat-")).join(" ")}`);
  });
  await pas("de departe spune să te apropii", async () => { await p.evaluate(() => window.harta.jumpTo({ center: [25, 45.6], zoom: 7 })); await p.locator("#peHarta", { hasText: "Apropie harta" }).waitFor(); await poza("departe"); await p.evaluate(() => window.harta.jumpTo({ center: [25.5, 45.42], zoom: 12 })); await p.locator("#peHarta [data-f=veziMarcat]").first().waitFor(); });
  await pas("cu mausul pe un traseu din listă, se vede pe hartă", async () => { await p.locator("#peHarta [data-f=veziMarcat]").nth(1).hover(); await p.waitForTimeout(300); sigur(await traseu() === 1, "nu e desenat"); await p.mouse.move(500, 400); await p.waitForTimeout(200); sigur(await traseu() === 0, "a rămas desenat"); });
  await pas("lista se ține după hartă", async () => {
    const lista = () => p.locator("#peHarta").innerText(), l = await lista(); await p.evaluate(() => window.harta.jumpTo({ center: [25.44, 45.36], zoom: 13.5 })); await p.waitForTimeout(500);
    sigur(await lista() !== l, "aceeași listă"); await p.evaluate(() => window.harta.jumpTo({ center: [24, 47], zoom: 12 })); await are("Niciun traseu marcat aici"); await p.evaluate(() => window.harta.jumpTo({ center: [25.5, 45.42], zoom: 12 }));
  });
  await pas("butoanele de zoom", async () => { const z = () => p.evaluate(() => window.harta.getZoom()), a = await z(); await p.locator("#b-plus").click(); await p.waitForTimeout(700); sigur(Math.abs(await z() - a - 1) < 0.01, "plus"); await p.locator("#b-minus").click(); await p.waitForTimeout(700); sigur(Math.abs(await z() - a) < 0.01, "minus"); });
  await pas("căutarea pornește din prima literă, Enter deschide primul loc", async () => { await p.locator("#cautAcasa").click(); await p.keyboard.type("babele", { delay: 40 }); sigur(await p.locator("#cautTot").inputValue() === "babele", await p.locator("#cautTot").inputValue()); await p.locator("#gasiteTot [data-f=gasit]").first().waitFor(); await poza("cautare"); await p.keyboard.press("Enter"); await f("inchidePeste").waitFor(); await poza("loc"); });
  await pas("Escape te întoarce", async () => { await p.keyboard.press("Escape"); await p.locator("#cautTot").waitFor(); await p.keyboard.press("Escape"); await p.locator("#cautAcasa").waitFor(); });
  await pas("planificarea, cu două apăsări pe hartă", async () => {
    await p.evaluate(() => window.harta.jumpTo({ center: [25.5, 45.42], zoom: 12 })); await fila("planifica").click(); await are("de unde pleci"); await poza("planifica");
    await p.mouse.click(...(await peEcran(...BUSTENI))); await p.waitForTimeout(600); await p.mouse.click(...(await peEcran(...OMU))); await f("pornesteRuta").waitFor({ timeout: 20000 }); sigur(await activa() === "Planifică", await activa()); await are("Ce marcaje urmezi"); await p.waitForTimeout(700); await poza("ruta");
  });
  await pas("bifa „Ignoră închiderile”: drumul de vară, cu ce e închis la vedere, apoi înapoi", async () => {
    const bifa = p.locator('[data-c="siInchise"]'), inchise = () => p.evaluate(async () => (await window.harta.getSource("traseu").getData()).features.filter((x) => x.properties.inchis).length), t = await p.locator(".cifre").first().innerText();
    sigur(!(await bifa.isChecked()) && await inchise() === 0, "pusă din start"); await bifa.check(); await are("doar informativ"); await are("Închis acum"); sigur(await inchise() > 0, "nu se văd porțiunile închise"); sigur(await p.locator(".cifre").first().innerText() !== t, "același drum"); await p.waitForTimeout(700); await poza("ignora-inchiderile");
    await f("salveazaRuta").click(); await f("modifica").click(); await p.locator(".punctele li").nth(1).waitFor(); sigur(await bifa.isChecked() && await inchise() > 0, "traseul salvat a uitat bifa"); await poza("ignora-editor"); await bifa.uncheck(); await p.waitForFunction(async () => !(await window.harta.getSource("traseu").getData()).features.some((x) => x.properties.inchis)); await f("goleste").click(); await f("felPlan", "ruta").click(); await fila("planifica").click(); await p.locator(".alege.variante, .cap").first().waitFor();
    if (await bifa.isChecked()) { await bifa.uncheck(); } await f("schimbaCapete").click(); await f("pornesteRuta").waitFor(); await f("schimbaCapete").click(); await f("pornesteRuta").waitFor(); sigur(await inchise() === 0, "nu s-a întors la ocolire");
  });
  await pas("mausul pe profil arată locul", async () => { const q = await cutie(".profil"); await p.mouse.move(q.x + 200, q.y + 40); sigur((await p.locator(".citit").innerText()).startsWith("Km "), await p.locator(".citit").innerText()); });
  await pas("alte secțiuni nu pierd drumul", async () => { await fila("trasee").click(); await fila("planifica").click(); await f("pornesteRuta").waitFor(); });
  await pas("3D, cu panoul întreg", async () => { await p.locator("#b-3d").click(); await p.waitForFunction(() => window.harta.loaded() && !window.harta.isMoving(), null, { timeout: 40000 }); await poza("3d"); await f("pornesteRuta").waitFor(); await p.locator("#b-3d").click(); await p.waitForTimeout(800); });
  const BABELE = [25.47191, 45.4064], numere = () => p.locator(".maplibregl-marker.reper").evaluateAll((l) => l.map((e) => e.innerText.trim()).join()), randuri = () => p.locator(".punctele li span").evaluateAll((l) => l.map((e) => e.firstChild.textContent));
  await pas("al treilea punct pe un drum găsit: 1, 2, 3 și lista lor", async () => { await p.evaluate(() => window.harta.jumpTo({ center: [25.5, 45.42], zoom: 12, pitch: 0, bearing: 0 })); await p.waitForTimeout(600); sigur(await numere() === "2,1", await numere()); await p.mouse.click(...(await peEcran(...BABELE))); await p.locator(".punctele li").nth(2).waitFor({ timeout: 20000 }); sigur(await numere() === "1,2,3", await numere()); sigur((await randuri())[1].includes("Omu") && (await randuri())[2].includes("Babele"), (await randuri()).join("|")); await poza("trei-puncte"); });
  await pas("alegi un punct din listă și îl muți mai devreme", async () => { const a = await randuri(); await f("alegePunct", "2").click(); await p.locator(".reper.ales", { hasText: "3" }).waitFor(); await poza("punct-ales"); await f("maiDevreme").click(); await p.waitForFunction((x) => document.querySelectorAll(".punctele li span")[1]?.firstChild.textContent === x, a[2]); });
  await pas("tragi un rând în listă", async () => { const a = await randuri(); await p.locator(".punctele li").nth(2).dragTo(p.locator(".punctele li").nth(1)); await p.waitForFunction((x) => document.querySelectorAll(".punctele li span")[1]?.firstChild.textContent === x, a[2]); });
  await pas("tragi de linie prin alt loc: punct nou între ele", async () => {
    const [x, y] = await p.evaluate(async () => { const g = (await window.harta.getSource("traseu").getData()).features[0].geometry.coordinates, q = window.harta.project(g[Math.floor(g.length / 5)]); return [q.x, q.y]; }), c = await p.evaluate(() => window.harta.getCenter().toArray());
    await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 30, y - 25, { steps: 5 }); await p.mouse.up(); await p.locator(".punctele li").nth(3).waitFor(); sigur(await numere() === "1,2,3,4", await numere()); sigur(String(await p.evaluate(() => window.harta.getCenter().toArray())) === String(c), "s-a mișcat harta");
  });
  await pas("tragi de un punct, apoi îl scoți, apoi Anulează", async () => {
    const q = await p.locator(".maplibregl-marker.reper").nth(3).boundingBox(); await p.mouse.move(q.x + 22, q.y + 22); await p.mouse.down(); await p.mouse.move(q.x + 62, q.y + 62, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(700); sigur(await numere() === "1,2,3,4", await numere());
    await f("scotPunct", "1").click(); await p.waitForFunction(() => document.querySelectorAll(".punctele li").length === 3); await f("undo").click(); await p.waitForFunction(() => document.querySelectorAll(".punctele li").length === 4); await poza("patru-puncte");
  });
  await pas("un punct dus unde nu e potecă, apoi înapoi pe potecă: linia dreaptă dispare", async () => {
    const drept = () => p.locator(".punctele", { hasText: "linie dreaptă" }).count(), trage = async (a, b) => { const q = await p.locator(".maplibregl-marker.reper", { hasText: "4" }).boundingBox(); sigur(Math.hypot(q.x + 22 - a[0], q.y + 22 - a[1]) < 40, "punctul 4 nu e acolo"); await p.mouse.move(q.x + 22, q.y + 22); await p.mouse.down(); await p.mouse.move(...b, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(900); };
    if (await drept()) { await f("scotPunct", "1").click(); await p.waitForFunction(() => document.querySelectorAll(".punctele li").length === 3); await p.mouse.click(...(await peEcran(...BABELE))); await p.waitForFunction(() => document.querySelectorAll(".punctele li").length === 4); }
    sigur(!(await drept()), "era deja"); const q = await p.locator(".maplibregl-marker.reper", { hasText: "4" }).boundingBox(), acasa = [q.x + 22, q.y + 22], gol = [690, 235]; await trage(acasa, gol); sigur(await drept(), "a găsit potecă"); await trage(gol, acasa); sigur(!(await drept()), "a rămas dreaptă");
  });
  await pas("salvat, traseul se modifică din nou, cu punctele lui", async () => { const a = await randuri(); await f("pastreaza").click(); await f("salveazaTraseu").click(); await f("modifica").click(); await p.locator(".punctele li").nth(3).waitFor(); sigur((await randuri()).join() === a.join(), (await randuri()).join()); await f("goleste").click(); await f("felPlan", "ruta").click(); });
  await pas("un drum salvat din „De la un loc la altul” se poate modifica", async () => { await f("salveazaRuta").click(); await f("modifica").click(); await p.locator(".punctele li").nth(1).waitFor(); sigur(await numere() === "1,2", await numere()); sigur(!(await p.locator(".punctele", { hasText: "linie dreaptă" }).count()), "linie dreaptă"); await f("goleste").click(); await f("felPlan", "ruta").click(); });
  await pas("punct cu punct", async () => { await p.evaluate(() => window.harta.jumpTo({ center: [25.5, 45.42], zoom: 12, pitch: 0, bearing: 0 })); await f("felPlan", "editor").click(); await are("Apasă pe hartă de unde pornești"); await p.mouse.click(...(await peEcran(...BUSTENI))); await are("următorul punct"); await p.mouse.click(...(await peEcran(...OMU))); await f("pastreaza").waitFor({ timeout: 20000 }); await poza("punct-cu-punct"); await f("goleste").click(); await f("felPlan", "ruta").click(); });
  await pas("clic dreapta: de aici, până aici", async () => {
    await fila("acasa").click(); await p.evaluate(() => window.harta.jumpTo({ center: [25.5, 45.42], zoom: 12 })); await p.waitForTimeout(500);
    await p.mouse.click(...(await peEcran(...OMU)), { button: "right" }); await p.locator("#dreapta").waitFor(); await poza("clic-dreapta"); await f("aiciLa").click(); await p.waitForTimeout(1500);
    await p.mouse.click(...(await peEcran(...BUSTENI)), { button: "right" }); await f("aiciDe").click(); await f("pornesteRuta").waitFor({ timeout: 20000 });
  });
  await pas("meniul stă în hartă și se închide", async () => { await fila("acasa").click(); await p.mouse.click(1000, 860, { button: "right" }); const q = await cutie("#dreapta"); sigur(q.x + q.width <= 1020 && q.y + q.height <= 900, JSON.stringify(q)); await p.keyboard.press("Escape"); sigur(!(await p.locator("#dreapta").isVisible()), "a rămas"); });
  await pas("descarcă, cu harta la vedere, ca să meargă și fără semnal", async () => {
    await fila("harti").click(); await are("harta se vede și așa"); await f("descarca", "bucegi").waitFor(); await poza("descarcate"); await f("descarca", "bucegi").click();
    await are("Trasee marcate pe hartă"); await p.waitForFunction(() => window.harta?.loaded(), null, { timeout: 60000 }); await p.evaluate(() => window.harta.jumpTo({ center: [25.5, 45.42], zoom: 12 })); await p.locator("#peHarta [data-f=veziMarcat]").first().waitFor();
    cereri.length = 0; await p.evaluate(() => window.harta.jumpTo({ center: [25.46, 45.4], zoom: 13 })); await p.waitForTimeout(2500); const n = cereri.filter(([x]) => x.startsWith("bucegi-")); sigur(!n.length, `tot de pe net: ${n.join(" ")}`);
  });
  await pas("traseul marcat, cu tot ce știm, lângă hartă", async () => { await fila("trasee").click(); await f("veziMarcat").click(); await p.locator(".cer .orizont").waitFor(); sigur(await activa() === "Trasee", await activa()); await poza("traseu"); });
  await pas("panoul se ascunde și revine singur", async () => {
    await p.locator("#b-panou").click(); await p.waitForTimeout(300); sigur((await cutie("#harta")).width === 1440, "harta nu s-a lărgit"); sigur(await p.evaluate(() => window.harta.getCanvas().clientWidth) === 1440, "pânza"); await poza("fara-panou");
    await p.locator("#b-panou").click(); await p.waitForTimeout(300); sigur((await cutie("#harta")).width === 1020, "nu a revenit");
  });
  for (const x of ["iesiri", "istoric"]) await pas(`secțiunea ${x}`, async () => { await fila(x).click(); await p.waitForTimeout(300); await poza(x); });
  await pas("ieșirea nouă nu se pierde la o apăsare pe hartă", async () => { await fila("iesiri").click(); await f("iesireNoua").click(); const t = await p.locator("#jos").innerText(); await p.mouse.click(500, 450); await p.waitForTimeout(400); sigur(await p.locator("#jos").innerText() === t, "s-a schimbat"); await poza("iesire-noua"); });
  await pas("simularea", async () => { await fila("trasee").click(); await f("veziMarcat").click(); await f("porneste").click(); await f("simuleaza").click(); await f("opreste").waitFor(); await p.waitForTimeout(2500); sigur(!(await p.locator("#meniu").isVisible()), "meniul"); await poza("navigare"); await f("opreste").click(); await f("opreste").click(); await p.locator("#probaGps").waitFor(); await p.keyboard.press("Escape"); await p.keyboard.press("Escape"); await p.locator("#cautAcasa").waitFor(); });
  await pas("fereastra îngustată trece la foaia de telefon și înapoi", async () => { await p.setViewportSize({ width: 390, height: 844 }); await f("ruta").waitFor(); sigur((await cutie("#harta")).width === 390, "harta"); sigur(!(await p.locator("#b-plus").isVisible()), "zoom"); await poza("ingust"); await p.setViewportSize({ width: 1024, height: 700 }); await p.locator("#cautAcasa").waitFor(); await poza("1024"); });
  await pas("fără semnal: ce e descărcat merge, restul spune de ce nu", async () => {
    await c.setOffline(true); await p.evaluate(() => window.harta.jumpTo({ center: [25.5, 45.42], zoom: 12 })); await p.locator("#peHarta [data-f=veziMarcat]").first().waitFor();
    await p.evaluate(() => window.harta.jumpTo({ center: [22.9, 45.36], zoom: 12 })); await p.locator("#peste, #mesaj, #jos", { hasText: "semnal" }).first().waitFor(); await poza("fara-semnal");
    const detaliu = () => p.evaluate(() => window.harta.queryRenderedFeatures({ layers: ["curs-apa", "forestier"] }).length); sigur(await detaliu() === 0, "harta a venit de undeva");
    await c.setOffline(false); await p.waitForFunction(() => window.harta.queryRenderedFeatures({ layers: ["curs-apa", "forestier"] }).length > 0, null, { timeout: 20000 }); await p.locator("#peHarta [data-f=veziMarcat]").first().waitFor(); await poza("semnal-revenit");
  });
  await pas("fără erori în pagină", async () => sigur(!erori.length, erori.join("; ")));
} finally { await br.close(); await web.close(); }
console.log(rau ? `${rau} greșite` : "Toate au trecut."); process.exit(rau ? 1 : 0);
