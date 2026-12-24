// „Intră cu TTR” și istoricul ieșirilor: telefonul organizatorului și un om în browser, în Chromium, cu serverul adevărat.
// Se pornește de mână, din proba-offline, după `npm run build`:
//   node teste/ecran-cont.mjs [dosar-capturi]
// Cere rapoarte/publicat, harti/ și Playwright instalat global. Fără altceva, pagina din TTR e una de probă, cu bilete semnate aici.
// Cu un TTR pornit local, trece prin pagina lui adevărată: TTR_WEB=http://127.0.0.1:5173 (vite cu VITE_API_BASE=/api) și TTR_CHEIE=<cheia publică>;
// backendul lui are MapLink__PrivateKey și MapLink__SiteUrl=http://127.0.0.1:4190.
import { spawn } from "node:child_process";
import { generateKeyPairSync, randomBytes, sign } from "node:crypto";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { preview } from "vite";

const { chromium } = createRequire(join(process.execPath, "../../lib/node_modules/x.js"))("playwright");
const { TTR_WEB, TTR_CHEIE } = process.env, chei = TTR_WEB ? null : generateKeyPairSync("ec", { namedCurve: "P-256" });
const capturi = process.argv[2] ?? join(tmpdir(), "ecran-cont"), date = mkdtempSync(join(tmpdir(), "cont-")); mkdirSync(capturi, { recursive: true });
const liber = () => new Promise((ok) => { const s = createServer().listen(0, "127.0.0.1", () => { const { port } = s.address(); s.close(() => ok(port)); }); });
const API = `http://127.0.0.1:${await liber()}`;
const server = spawn("rapoarte/publicat/Rapoarte", [], { env: { ...process.env, DATE: date, ASPNETCORE_URLS: API, TTR_CHEIE: chei ? chei.publicKey.export({ type: "spki", format: "der" }).toString("base64") : TTR_CHEIE }, stdio: "ignore" });
const web = await preview({ logLevel: "silent", preview: { port: TTR_WEB ? 4190 : 0, strictPort: !!TTR_WEB, host: "127.0.0.1", proxy: { "/api": API } } }), adresa = web.resolvedUrls.local[0];
const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
let rau = 0, n = 0; const erori = [], ZI = 86400000;
const sigur = (b, t) => { if (!b) throw new Error(t); };

// ---------- TTR ----------
const conturi = { ana: { cont: randomBytes(16).toString("hex"), nume: "Ana Pop" }, dan: { cont: randomBytes(16).toString("hex"), nume: "Dan Ionescu" } };
const bilet = (x) => { const p = Buffer.from(JSON.stringify(x)).toString("base64url"); return `${p}.${sign("sha256", Buffer.from(p), { key: chei.privateKey, dsaEncoding: "ieee-p1363" }).toString("base64url")}`; };
const biletIntrare = (cine, provocare) => bilet({ scop: "intra", ...conturi[cine], pana: Date.now() + 120000, provocare, id: randomBytes(16).toString("hex") });
const parola = "Browser-test-pass-42";
/** Pagina din TTR: a lui adevărată sau una cu un singur buton. */
async function ttr(c, cine) {
  await c.route("https://ttr.quest/**", async (r) => {
    const u = new URL(r.request().url());
    // Mesajele în direct ale lui TTR nu contează aici și ar ține pagina ocupată.
    if (u.pathname.startsWith("/hubs/")) return r.abort();
    if (TTR_WEB) { const raspuns = await r.fetch({ url: TTR_WEB + u.pathname + u.search, headers: { ...r.request().headers(), origin: TTR_WEB } }); return r.fulfill({ response: raspuns }); }
    const q = u.searchParams; sigur(u.pathname === "/connect/map" && q.get("target") === "web", u.href);
    return r.fulfill({ contentType: "text/html", body: `<a data-testid="connect-map-continue" href="${adresa}cont.html#bilet=${biletIntrare(cine, q.get("challenge"))}&stare=${q.get("state")}">Continuă</a>` });
  });
}
/** Prima dată omul se loghează în TTR; apoi e deja logat. */
async function prinTtr(p, cine) {
  await p.waitForURL("https://ttr.quest/**");
  const continua = p.getByTestId("connect-map-continue"), email = p.locator("#login-email");
  await continua.or(email).first().waitFor({ timeout: 40000 });
  if (await email.count()) {
    await p.screenshot({ path: join(capturi, `ttr-login-${cine}.png`) });
    await email.fill(conturi[cine].email); await p.locator("#login-password").fill(parola); await p.locator("#login-password").press("Enter");
    await continua.waitFor({ timeout: 40000 });
  }
  await p.screenshot({ path: join(capturi, `ttr-${cine}.png`) });
  await continua.click(); await p.waitForURL(`${adresa}**`);
}
if (TTR_WEB) for (const x of Object.values(conturi)) {
  const u = `h${randomBytes(6).toString("hex")}`; x.email = `${u}@example.com`; const [firstName, lastName] = x.nume.split(" ");
  const r = await fetch(`${TTR_WEB}/api/auth/register`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: x.email, password: parola, username: u, acceptedTerms: true, firstName, lastName }) });
  if (!r.ok) throw new Error(`TTR nu face contul: ${r.status} ${await r.text()}`);
  x.token = (await r.json()).token;
}

const om = async (cine) => {
  const c = await br.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ro-RO", timezoneId: "Europe/Bucharest", permissions: ["geolocation", "clipboard-read", "clipboard-write"], geolocation: { longitude: 25.5375, latitude: 45.4115, accuracy: 6 } }), p = await c.newPage();
  await c.addInitScript(() => Object.defineProperty(navigator, "share", { value: undefined })); await ttr(c, cine);
  await c.route("https://api.open-meteo.com/**", (r) => r.abort());
  p.setDefaultTimeout(12000); p.on("pageerror", (e) => { if (!p.url().startsWith("https://ttr.quest")) erori.push(e.message); });
  return { c, p, cine, f: (x, v) => p.locator(`#jos [data-f="${x}"]${v !== undefined ? `[data-v="${v}"]` : ""}`).first(), jos: () => p.locator("#jos").innerText(), are: (t) => p.locator("#jos", { hasText: t }).first().waitFor(), zice: (t) => p.locator("#mesaj", { hasText: t }).waitFor() };
};
const org = await om("ana"), dan = await om("dan"), altul = await om("dan"), toti = { org, dan, altul };
const pas = async (ce, f) => { n++; try { await f(); console.log(`✓ ${ce}`); } catch (e) { rau++; console.log(`✗ ${ce}\n    ${String(e.message).split("\n").slice(0, 6).join("\n    ")}`); } for (const [k, x] of Object.entries(toti)) if (x.p.url() !== "about:blank") await x.p.screenshot({ path: join(capturi, `${String(n).padStart(2, "0")}-${k}.png`) }); if (rau) throw new Error("Pașii următori pornesc de aici, deci mă opresc."); };
/** Ceasul telefoanelor sare după ieșire. */
const treceTimpul = async (zile) => { for (const x of Object.values(toti)) await x.c.addInitScript((d) => { if (location.hostname === "ttr.quest") return; const D = Date, acum = D.now.bind(D); globalThis.Date = class extends D { constructor(...a) { if (a.length) super(...a); else super(acum() + d); } static now() { return acum() + d; } }; }, zile * ZI); };
const cont = (p) => p.evaluate(() => JSON.parse(localStorage.getItem("cont") ?? "null"));
const cere = (ce, x) => fetch(`${API}/api/cont/${ce}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(x) });
let link = "";
try {
  for (let i = 0; i < 100; i++) { try { if ((await fetch(`${API}/api/sanatate`)).ok) break; } catch { /* pornește */ } await new Promise((ok) => setTimeout(ok, 100)); }
  await pas("fără cont, istoricul spune ce e și ce se poate", async () => {
    await org.p.goto(adresa);
    // Cât timp serverul nu are cheia lui TTR, butonul lipsește; apare singur după aceea.
    await org.c.route("**/api/cont", (r) => r.fulfill({ body: "nu" }));
    await org.f("iesiri").click(); await org.f("istoric").click(); await org.are("Aici apar ieșirile de grup"); await org.are("În curând"); await org.p.goto(`${adresa}cont.html`); await org.are("În curând"); await org.p.waitForTimeout(300);
    sigur(!(await org.f("intraCuTtr").count()), "butonul apare prea devreme"); await org.c.unroute("**/api/cont");
    await org.p.goto(adresa); await org.f("iesiri").click(); await org.f("istoric").click(); await org.f("intraCuTtr").waitFor(); await org.are("Merge totul și fără cont"); await org.f("inapoi").click(); await org.f("amLink").waitFor();
  });
  await pas("Ana face o ieșire, fără cont", async () => {
    await org.f("inapoi").click(); await org.f("harti").click(); await org.f("descarca", "bucegi").click(); await org.f("trasee").waitFor({ timeout: 60000 });
    await org.f("ruta").click(); await org.f("capat", "la").click(); await org.p.locator("#cautTot").fill("omu"); await org.p.locator('#gasiteTot [data-f="gasit"]', { hasText: "Omu" }).first().click();
    await org.f("salveazaRuta").click(); await org.f("iesireNoua").click(); await org.p.locator('[data-g="nume"]').fill("Omu cu gașca"); await org.p.locator('[data-g="om"]').fill("Ana"); await org.p.locator('[data-g="unde"]').fill("Gara Bușteni"); await org.f("gataIesirea").click(); await org.zice("Trimite linkul");
    await org.f("trimiteIesirea").click(); await org.zice("Am copiat"); link = (await org.p.evaluate(() => navigator.clipboard.readText())).match(/http\S+/)[0];
  });
  await pas("ieșirea ajunge la Dan", async () => {
    await dan.p.goto(link); await dan.are("Omu cu gașca"); await dan.are("Poți răspunde și fără");
    await dan.p.locator("#numeEu").fill("Dan"); await dan.p.locator('[data-r="vin"]').click(); await dan.are("Vin, 2:");
  });
  await pas("Dan intră cu TTR și se întoarce în ieșire", async () => {
    await dan.f("intraCuTtr").click(); await prinTtr(dan.p, "dan"); await dan.are("Ești intrat ca Dan Ionescu"); sigur(dan.p.url() === link, dan.p.url());
    const c = await cont(dan.p), r = await (await cere("istoric", { cheie: c.cheie, pune: [] })).json(); sigur(r.nume === "Dan Ionescu" && r.istoric.length === 1 && r.istoric[0].stare === "vin", JSON.stringify(r));
  });
  await pas("biletul nu rămâne în adresă și nu merge a doua oară, nici dintr-un link străin", async () => {
    await altul.p.goto(`${adresa}cont.html#bilet=abc.def&stare=${"A".repeat(22)}`); await altul.zice("nu a pornit de aici"); sigur(!altul.p.url().includes("bilet"), altul.p.url()); sigur(!(await cont(altul.p)), "a intrat");
  });
  await treceTimpul(9);
  await pas("după ieșire, pagina îl întreabă pe Dan; organizatoarea află", async () => {
    await dan.p.reload(); await dan.are("Ai fost la „Omu cu gașca”?"); await dan.f("amFost").click(); await dan.zice("în istoric");
    await org.p.goto(adresa); await org.are("Ai fost la „Omu cu gașca”?"); await org.f("amFost").click(); await org.zice("în istoric"); await org.f("iesiri").click(); await org.p.locator('#jos [data-f="iesire"]').first().click(); await org.p.locator("#jos", { hasText: /Au fost:.*Dan/ }).waitFor();
  });
  await pas("Ana intră cu TTR din aplicație, iar ieșirea veche urcă în cont", async () => {
    await org.f("inapoi").click(); await org.f("istoric").click(); await org.are("O ieșire, "); await org.f("intraCuTtr").click(); await prinTtr(org.p, "ana"); await org.are("Ești intrat ca Ana Pop"); await org.are("Ai organizat-o tu");
    const r = await (await cere("istoric", { cheie: (await cont(org.p)).cheie, pune: [] })).json(); sigur(r.istoric[0]?.stare === "fost" && r.istoric[0].organizator && r.istoric[0].nume === "Omu cu gașca", JSON.stringify(r));
  });
  await pas("pe alt telefon, Dan își vede istoricul", async () => { await altul.p.goto(`${adresa}cont.html`); await altul.f("intraCuTtr").click(); await prinTtr(altul.p, "dan"); await altul.are("Omu cu gașca"); await altul.are("O ieșire, "); sigur(!/Ana/.test(await altul.jos()), "se văd și alții"); });
  if (!TTR_WEB) await pas("întoarcerea în aplicație prin ttrharta://cont", async () => {
    await altul.f("iesiDinCont").click(); await altul.f("intraCuTtr").waitFor(); await altul.p.goto(adresa); await altul.f("iesiri").click(); await altul.f("istoric").click(); await altul.are("intri cu TTR");
    await altul.p.evaluate(async () => { localStorage.setItem("contInceput", JSON.stringify({ dovada: "d".repeat(43), stare: "s".repeat(22), inapoi: "" })); });
    const h = Buffer.from(await crypto.subtle.digest("SHA-256", Buffer.from("d".repeat(43)))).toString("base64url");
    await altul.p.goto("about:blank"); await altul.p.goto(`${adresa}#cont/${biletIntrare("dan", h)}/${"s".repeat(22)}`); await altul.zice("Ești intrat ca Dan Ionescu"); await altul.are("Omu cu gașca"); sigur(!altul.p.url().includes("cont/"), altul.p.url());
  });
  else await altul.p.goto(adresa).then(async () => { await altul.f("iesiri").click(); await altul.f("istoric").click(); await altul.are("Omu cu gașca"); });
  await pas("scoasă pe un telefon, dispare și de pe celălalt", async () => { await altul.f("uitaIesirea").click(); await altul.are("Sigur o scoți?"); await altul.f("uitaIesirea").click(); await altul.are("Aici apar ieșirile"); await altul.p.waitForTimeout(500); await dan.p.goto(`${adresa}cont.html`); await dan.p.waitForTimeout(500); await dan.are("Aici apar ieșirile"); await dan.p.goto(link); await dan.are("Istoricul tău"); await dan.p.goto(`${adresa}cont.html`); await dan.p.waitForTimeout(500); await dan.are("Aici apar ieșirile"); });
  await pas("Ana șterge tot; la reintrare nu se umple la loc", async () => {
    const { cheie } = await cont(org.p); await org.p.goto(adresa); await org.f("iesiri").click(); await org.f("istoric").click(); await org.f("uitaContul").click(); await org.are("Sigur ștergi"); await org.f("uitaContul").click(); await org.zice("Am șters istoricul"); sigur((await cere("istoric", { cheie, pune: [] })).status === 401, "cheia încă merge");
    await org.f("intraCuTtr").click(); await prinTtr(org.p, "ana"); await org.are("Ești intrat ca Ana Pop"); await org.are("Aici apar ieșirile");
  });
  if (TTR_WEB) await pas("contul TTR șters", async () => {
    const r = await fetch(`${TTR_WEB}/api/account/delete`, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${conturi.dan.token}` }, body: JSON.stringify({ password: parola, confirmEmail: conturi.dan.email }) }); if (!r.ok) throw new Error(`${r.status} ${await r.text()}`);
  });
  await pas("fără erori în pagini", async () => sigur(!erori.length, erori.join("; ")));
} catch (e) { rau++; console.log(`✗ ${e.message}`); } finally { await br.close(); await web.close(); server.kill(); rmSync(date, { recursive: true, force: true }); }
console.log(rau ? `${rau} greșite` : "Toate au trecut."); process.exit(rau ? 1 : 0);
