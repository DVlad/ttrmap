// Căutarea, salvarea traseelor și GPX, în Chromium, cu hărțile adevărate. Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-cautare.mjs [dosar-capturi]
// „Deschide cu” și „Salvează fișierul” de pe Android nu se pot proba aici.
import { mkdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const capturi = process.argv[2] ?? join(tmpdir(), "ecran-cautare"); mkdirSync(capturi, { recursive: true });
const web = await preview({ logLevel: "silent", preview: { port: 0, host: "127.0.0.1", proxy: {} } });
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const p = await (await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ro-RO" })).newPage();
let rau = 0, n = 0;
const sigur = (b, t) => { if (!b) throw new Error(t); };
const pas = async (ce, f) => { try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 4).join("\n    ")}`); } await p.screenshot({ path: join(capturi, `${++n}.png`) }); };
const erori = []; p.on("pageerror", (e) => erori.push(e.message)); p.setDefaultTimeout(8000);
const jos = () => p.locator("#jos").innerText(), f = (x, v) => p.locator(`:is(#jos, #sus, #meniu, #lateral) [data-f="${x}"]${v ? `[data-v="${v}"]` : ""}:visible`).first();
const scrie = async (t, asteapta) => { await p.locator("#cautTot").fill(t); await p.locator("#gasiteTot", { hasText: asteapta }).waitFor(); };
const adu = (nume, text) => p.locator("#fisier").setInputFiles({ name: nume, mimeType: "application/octet-stream", buffer: Buffer.from(text) });
const descarcat = async (b) => { const [d] = await Promise.all([p.waitForEvent("download"), b.click()]); return { nume: d.suggestedFilename(), text: readFileSync(await d.path(), "utf8") }; };
const pct = (l) => l.map(([y, x, e]) => `<trkpt lat="${y}" lon="${x}">${e ? `<ele>${e}</ele>` : ""}</trkpt>`).join("");
const gpx = (x) => `\uFEFF<?xml version="1.0"?><gpx version="1.1" xmlns="http://www.topografix.com/GPX/1/1">${x}</gpx>`;
const trk = (nume, l) => `<trk>${nume ? `<name>${nume}</name>` : ""}<trkseg>${pct(l)}</trkseg></trk>`;
try {
  await p.goto(web.resolvedUrls.local[0]);
  await f("harti").waitFor({ timeout: 60000 });
  await pas("fără hărți, căutarea găsește vârful și trimite la hartă", async () => {
    await p.locator("#sus .cauta .text").click(); await scrie("moldoveanu", "Moldoveanu"); await p.screenshot({ path: join(capturi, "0-fara.png") });
    await f("gasit", "0").click(); await f("hartaGasita", "fagaras").waitFor(); await f("inchidePeste").click(); await p.locator("#cautTot").waitFor(); sigur((await p.locator("#cautTot").inputValue()) === "moldoveanu", "a uitat ce căutam"); await f("inapoi").click();
  });
  await f("harti").click(); await f("descarca", "bucegi").click(); await f("ruta").waitFor({ timeout: 60000 }); await p.waitForFunction(() => window.harta?.loaded());
  await pas("fila Trasee are crearea, GPX și traseele mele", async () => { await f("trasee").click(); sigur(/Creează[\s\S]*Încarcă GPX[\s\S]*Ale mele/.test(await jos()), await jos()); await f("acasa").click(); });
  await pas("un singur câmp găsește vârf, cabană și trasee", async () => { await p.locator("#sus .cauta .text").click(); await scrie("omu", "Trasee marcate"); const t = await jos(); sigur(/Vârful Omu/.test(t) && /Cabana Omu/.test(t), t); });
  await pas("vârful se deschide pe hartă, cu traseele de acolo", async () => { await p.locator('[data-f="gasit"]', { hasText: "Vârful Omu" }).first().click(); await f("trecPeAici").waitFor(); sigur(/2\.?50\d m/.test(await jos()), await jos()); await p.waitForTimeout(1200); await p.waitForFunction(() => window.harta.loaded()); });
  await pas("de la vârf pornește un traseu, iar căutarea din editor adaugă al doilea punct", async () => {
    await f("traseuDeLa").click(); await p.locator(".reper").waitFor(); await p.locator("#b-cauta").click(); await scrie("malaiesti", "Cabana Mălăiești");
    await p.locator('[data-f="gasit"]', { hasText: "Cabana Mălăiești" }).first().click(); await f("traseuLa").click(); await f("pastreaza").waitFor(); sigur((await p.locator(".reper").count()) === 2, "nu are două puncte");
  });
  await pas("traseul nesalvat se exportă", async () => { const d = await descarcat(f("exportaCiorna")); sigur(d.nume.endsWith(".gpx") && (d.text.match(/<trkpt/g) ?? []).length > 20, d.nume); });
  await pas("se salvează, se redenumește și apare în listă", async () => {
    await f("pastreaza").click(); await p.locator("#nume").fill("Omu, Mălăiești"); await f("salveazaTraseu").click(); await f("detalii").click(); await f("redenumeste").click(); await p.locator("#nume").fill("Tura de vară & \"proba\""); await f("puneNumele").click();
    await p.locator("h1", { hasText: "Tura de vară" }).waitFor(); await p.screenshot({ path: join(capturi, "7-traseu.png") }); await f("inapoi").click(); await f("inapoi").click(); await p.locator(".lista", { hasText: "Tura de vară" }).waitFor();
  });
  let scos = "";
  await pas("exportat și încărcat la loc, e recunoscut", async () => { await f("vezi").click(); await f("detalii").click(); const d = await descarcat(f("gpx")); scos = d.text; sigur(d.nume === "tura-de-vara-proba.gpx", d.nume); await adu("x.gpx", scos); await p.locator("#mesaj", { hasText: "Îl aveai deja" }).waitFor(); });
  await pas("un GPX nou se salvează și se deschide", async () => { await f("inapoi").click(); await adu("x.gpx", gpx(`<wpt lat="45.4" lon="25.4"><name>Punct</name></wpt>${trk("De la prieteni", [[45.40, 25.45, 1900], [45.41, 25.455, 1950], [45.42, 25.46, 2100]])}`)); await p.locator("h1", { hasText: "De la prieteni" }).waitFor(); await f("inapoi").click(); });
  await pas("un GPX cu două trasee le aduce pe amândouă", async () => { await adu("x.gpx", gpx(trk("Ziua 1", [[45.3, 25.5], [45.31, 25.51]]) + trk("", [[45.32, 25.5], [45.33, 25.51]]))); await p.locator("#mesaj", { hasText: "Am salvat 2 trasee" }).waitFor(); sigur((await p.locator('[data-f="vezi"]').count()) === 4, await jos()); });
  await pas("fișierele greșite spun de ce", async () => { await adu("x.gpx", "nu e xml"); await p.locator("#mesaj", { hasText: "nu e un GPX valid" }).waitFor(); await adu("x.gpx", gpx(`<wpt lat="45" lon="25"/>`)); await p.locator("#mesaj", { hasText: "doar puncte" }).waitFor(); });
  await pas("toate se exportă într-un fișier", async () => { const d = await descarcat(f("exportaToate")); sigur((d.text.match(/<trk>/g) ?? []).length === 4, "nu sunt patru"); });
  await pas("căutarea găsește și traseele mele", async () => { await f("acasa").click(); await p.locator("#sus .cauta .text").click(); await scrie("tura vara", "Traseele mele"); await f("vezi").click(); await p.locator("h1", { hasText: "Tura de vară" }).waitFor(); await f("inapoi").click(); await p.locator("#cautTot").waitFor(); });
  await pas("coordonatele merg", async () => { await scrie("45.4456, 25.4563", "Coordonate"); await f("gasit", "0").click(); await f("traseuDeLa").waitFor(); });
  await pas("fără erori în pagină", async () => sigur(!erori.length, erori.join("; ")));
} finally { await br.close(); await web.close(); }
console.log(rau ? `${rau} greșite` : "Toate au trecut."); process.exit(rau ? 1 : 0);
