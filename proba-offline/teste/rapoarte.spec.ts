import { randomUUID } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { bun, comanda, fara, ipNou, pierdut, poarta, puneTelefoane, raspunde, realFetch, Server, stergeCopia, Telefon } from "./telefon";

// Clientul adevărat, pe telefoane simulate, cu serverul adevărat. Scris după rapoarte/CONTRACT.md.
const lipsa = !comanda();

const ORA = 3600000, ZI = 24 * ORA;
let s: Server;
const telefon = (d: Partial<Telefon> = {}, server = s) => Object.assign(new Telefon(server), d).porneste();
/** O cerere scrisă de mână, fără clientul nostru. */
async function cere(corp: any = {}, server = s, ip = ipNou()) {
  const r = await realFetch(`${server.adresa}/api/sincronizeaza`, {
    method: "POST", headers: { "Content-Type": "application/json", "X-Forwarded-For": ip },
    body: JSON.stringify({ telefon: randomUUID(), acum: Date.now(), baza: "", dupa: 0, rapoarte: [], voturi: [], sterse: [], ...corp }),
  });
  if (!r.ok) throw new Error(`${r.status}: ${await r.text()}`);
  return r.json() as Promise<any>;
}
/** Tot ce arată serverul unui telefon nou. */
async function peServer(server = s) {
  const telefonul = randomUUID(), toate: any[] = [];
  let r = await cere({ telefon: telefonul }, server); toate.push(...r.rapoarte);
  while (r.mai) { r = await cere({ telefon: telefonul, baza: r.baza, dupa: r.seq }, server); toate.push(...r.rapoarte); }
  return new Map(toate.map((e) => [e.id, e]));
}
const raportNou = (d: any = {}) => ({ id: randomUUID(), tip: "copac", lon: 25.4, lat: 45.4, nota: "", creat: Date.now(), ...d });
const bine = async (...t: Telefon[]) => { for (const x of t) expect((await x.sincronizeaza()).eroare).toBeNull(); };
const pauza = (ms: number) => new Promise((ok) => setTimeout(ok, ms));
/** Un raport al lui A, ajuns la toți. */
async function comun(a: Telefon, ...altii: Telefon[]) { const e = await a.raporteaza(); await bine(a, ...altii); await pauza(3); return e.id as string; }

if (lipsa) process.stderr.write("\nSar peste testele rapoartelor: serverul nu e publicat în rapoarte/publicat (dotnet publish).\n");
describe.skipIf(lipsa)(`rapoartele comune${lipsa ? " (sărite: serverul nu e publicat în rapoarte/publicat)" : ""}`, { timeout: 60000 }, () => {
  beforeAll(async () => { s = new Server(); await s.porneste(); }, 30000);
  afterAll(async () => { vi.unstubAllGlobals(); await s?.inchide(); stergeCopia(); });
  beforeEach(puneTelefoane);

  describe("drumul unui raport", () => {
    it("făcut fără semnal, ajunge la B abia după ce au avut semnal amândoi", async () => {
      const a = await telefon({ retea: fara }), b = await telefon();
      const e = await a.raporteaza({ tip: "urs", lon: 25.5, lat: 45.42, nota: "La izvor" });
      expect(await a.active()).toHaveLength(1);
      expect((await a.sincronizeaza()).eroare).toBeTruthy();
      await bine(b); expect(await b.gaseste(e.id)).toBeUndefined();
      a.retea = bun; await bine(a);
      expect(await b.gaseste(e.id)).toBeUndefined();
      expect(await b.sincronizeaza()).toEqual({ schimbat: true, eroare: null });
      expect(await b.gaseste(e.id)).toMatchObject({ tip: "urs", lon: 25.5, lat: 45.42, nota: "La izvor" });
      expect(await b.sincronizeaza()).toEqual({ schimbat: false, eroare: null });
      expect((await a.active()).filter((x) => x.id === e.id)).toHaveLength(1);
      await b.porneste(); expect(await b.gaseste(e.id)).toBeTruthy();
    });

    it("răspuns pierdut după ce serverul a lucrat: nimic dublat, nimic numărat de două ori", async () => {
      const a = await telefon(), b = await telefon(), id = await comun(a, b);
      b.retea = pierdut; const e = await b.raporteaza({ nota: "o dată" }); await b.voteaza(id, true);
      expect((await b.sincronizeaza()).eroare).toBeTruthy(); expect((await b.sincronizeaza()).eroare).toBeTruthy();
      await b.porneste(); b.retea = bun; await bine(b, a);
      expect((await b.active()).filter((x) => x.nota === "o dată")).toHaveLength(1);
      expect([...(await peServer()).values()].filter((x) => x.nota === "o dată")).toHaveLength(1);
      expect(await a.gaseste(id)).toMatchObject({ da: 1, nu: 0 }); expect(await b.gaseste(id)).toMatchObject({ da: 1 });
      expect(await a.gaseste(e.id)).toBeTruthy();
    });

    it.each([
      ["serverul e oprit", fara], ["500", raspunde(500, "")], ["429", raspunde(429, "{}")], ["413", raspunde(413, "{}")], ["400", raspunde(400, "{}")],
      ["pagină HTML cu 200", raspunde(200, "<html>Conectează-te la Wi-Fi</html>", "text/html")], ["JSON gol", raspunde(200, "{}")], ["null", raspunde(200, "null")],
      ["răspuns tăiat", raspunde(200, `{"baza":"x","seq":9,"capat":true,"rapo`)],
    ])("%s: totul rămâne la rând și pleacă mai târziu", async (_, retea) => {
      const a = await telefon(), b = await telefon(), v = await comun(a, b), d = (await b.raporteaza()).id; await bine(b, a);
      b.retea = retea;
      const e = await b.raporteaza(); await b.voteaza(v, true); await b.sterge(d);
      for (let i = 0; i < 2; i++) { const r = await b.sincronizeaza(); expect(r.eroare).toBeTruthy(); }
      const vad = async () => (await b.active()).map((x) => x.id).filter((x) => [e.id, v, d].includes(x)).sort();
      expect(await vad()).toEqual([e.id, v].sort());
      await b.porneste(); expect(await vad()).toEqual([e.id, v].sort());
      b.retea = bun; await bine(b, a);
      expect(await a.gaseste(e.id)).toBeTruthy(); expect(await a.gaseste(d)).toBeUndefined(); expect(await a.gaseste(v)).toMatchObject({ da: 1 });
    });

    it("serverul nu răspunde deloc: renunță singur în cel mult 45 s", async () => {
      const a = await telefon({ retea: () => new Promise(() => {}) }); const e = await a.raporteaza();
      expect((await a.sincronizeaza()).eroare).toBeTruthy();
      a.retea = bun; await bine(a); expect((await peServer()).has(e.id)).toBe(true);
    }, 45000);
  });

  describe("în timp ce o cerere e pe drum", () => {
    it("raport, vot și ștergere noi nu se pierd", async () => {
      const a = await telefon(), b = await telefon(), v = await comun(a, b), r1 = await b.raporteaza(), p = poarta();
      b.retea = p.retea; const mers = b.sincronizeaza(); await p.ajuns;
      const r2 = await b.raporteaza(); await b.voteaza(v, true); await b.sterge(r1.id);
      p.lasa(); await mers; b.retea = bun;
      expect(await b.gaseste(r1.id)).toBeUndefined(); expect(await b.gaseste(r2.id)).toBeTruthy();
      await b.porneste(); await bine(b, a);
      expect(await a.gaseste(r2.id)).toBeTruthy(); expect(await a.gaseste(r1.id)).toBeUndefined(); expect(await a.gaseste(v)).toMatchObject({ da: 1 });
      expect(await b.gaseste(r1.id)).toBeUndefined();
    });

    it("schimbi votul cât primul e pe drum: contează ultimul", async () => {
      const a = await telefon(), b = await telefon(), v = await comun(a, b), p = poarta();
      await b.voteaza(v, true); b.retea = p.retea; const mers = b.sincronizeaza(); await p.ajuns; await pauza(3);
      await b.voteaza(v, false); p.lasa(); await mers; b.retea = bun;
      expect(await b.gaseste(v)).toBeUndefined();
      await bine(b, a); expect(await b.gaseste(v)).toBeUndefined(); expect(await a.gaseste(v)).toMatchObject({ da: 0, nu: 1 });
    });

    it("două sincronizări pornite deodată nu dublează nimic", async () => {
      const a = await telefon(), e = await a.raporteaza();
      for (const r of await Promise.all([a.sincronizeaza(), a.sincronizeaza(), a.sincronizeaza()])) expect(r.eroare).toBeNull();
      expect((await a.active()).filter((x) => x.id === e.id)).toHaveLength(1);
    });
  });

  describe("voturile", () => {
    it("„mai e” al lui B se vede la A", async () => {
      const a = await telefon(), b = await telefon(), id = await comun(a, b), inainte = (await a.gaseste(id)).confirmat;
      await b.voteaza(id, true); await bine(b, a);
      expect(await a.gaseste(id)).toMatchObject({ da: 1, nu: 0 }); expect((await a.gaseste(id)).confirmat).toBeGreaterThan(inainte);
    });

    it("un „nu mai e” ascunde doar la cel care l-a spus, două la toți", async () => {
      const a = await telefon(), b = await telefon(), c = await telefon(), d = await telefon(), id = await comun(a, b, c, d);
      await b.voteaza(id, false); expect(await b.gaseste(id)).toBeUndefined();
      await bine(b, a, d, b); expect(await a.gaseste(id)).toMatchObject({ nu: 1 }); expect(await d.gaseste(id)).toBeTruthy(); expect(await b.gaseste(id)).toBeUndefined();
      await b.porneste(); expect(await b.gaseste(id)).toBeUndefined();
      await c.voteaza(id, false); await bine(c, a, d, b);
      for (const t of [a, b, c, d]) expect(await t.gaseste(id)).toBeUndefined();
      expect((await peServer()).has(id)).toBe(false);
    });

    it("„nu mai e” spus de autor îl termină pentru toți", async () => {
      const a = await telefon(), b = await telefon(), id = await comun(a, b);
      await a.voteaza(id, false); expect(await a.gaseste(id)).toBeUndefined(); await bine(a, b);
      expect(await b.gaseste(id)).toBeUndefined();
    });

    it("un „mai e” mai nou îl readuce la toți", async () => {
      const a = await telefon(), b = await telefon(), d = await telefon(), id = await comun(a, b, d);
      await a.voteaza(id, false); await bine(a, b); expect(await b.gaseste(id)).toBeUndefined();
      await pauza(5); await d.voteaza(id, true); await bine(d, a, b); // D nu aflase că s-a terminat
      for (const t of [a, b, d]) expect(await t.gaseste(id)).toMatchObject({ da: 1 });
    });

    it("ce ai ascuns reapare când îl confirmă altcineva după tine", async () => {
      const a = await telefon(), b = await telefon(), c = await telefon(), id = await comun(a, b, c);
      await b.voteaza(id, false); await bine(b); expect(await b.gaseste(id)).toBeUndefined();
      await pauza(5); await c.voteaza(id, true); await bine(c, b); expect(await b.gaseste(id)).toBeTruthy();
    });

    it("un „mai e” de dinainte de „nu mai e” al tău, sosit târziu, nu îl readuce la tine", async () => {
      const a = await telefon(), b = await telefon(), c = await telefon(), id = await comun(a, b, c);
      await c.voteaza(id, true); await pauza(5); await b.voteaza(id, false); await bine(b, c, b);
      expect(await b.gaseste(id)).toBeUndefined();
    });
  });

  describe("ștergerea", () => {
    it("autorul șterge: dispare la toți, definitiv", async () => {
      const a = await telefon(), b = await telefon(), c = await telefon(), id = await comun(a, b, c);
      await a.sterge(id); await bine(a, b); expect(await b.gaseste(id)).toBeUndefined();
      await pauza(5); await c.voteaza(id, true); await bine(c, a, b);
      for (const t of [a, b, c]) expect(await t.gaseste(id)).toBeUndefined();
    });

    it("șters înainte să plece: nu ajunge niciodată la alții", async () => {
      const a = await telefon({ retea: fara }), e = await a.raporteaza(); await a.sterge(e.id);
      a.retea = bun; await bine(a, a); expect((await peServer()).has(e.id)).toBe(false); expect(await a.gaseste(e.id)).toBeUndefined();
    });

    it("șters când nu se știe dacă a ajuns la server: dispare și de acolo", async () => {
      const a = await telefon({ retea: pierdut }), b = await telefon(), e = await a.raporteaza(); await a.sincronizeaza();
      await bine(b); expect(await b.gaseste(e.id)).toBeTruthy();
      await a.sterge(e.id); await a.porneste(); a.retea = bun; await bine(a, b);
      expect(await b.gaseste(e.id)).toBeUndefined(); expect(await a.gaseste(e.id)).toBeUndefined();
    });

    it("altcineva nu poate șterge", async () => {
      const a = await telefon(), id = await comun(a);
      expect((await cere({ sterse: [id] })).refuzate).toEqual([{ id, motiv: "gresit" }]); expect((await peServer()).has(id)).toBe(true);
    });
  });

  describe("rapoartele din versiunile vechi", () => {
    const vechi = (d: any = {}) => ({ ...raportNou({ nota: "secret", creat: Date.now() - ORA }), confirmat: Date.now() - ORA, da: 0, nu: 0, gata: false, trimis: false, ...d });
    it("rămân doar pe telefon până la „Trimite la toți”", async () => {
      const a = await telefon(), l = [vechi(), vechi(), vechi({ da: 2, confirmat: Date.now() - 1000 }), vechi({ gata: true, nu: 1 })];
      a.disc.set("evenimente.json", JSON.stringify(l)); await a.porneste();
      expect(await a.active()).toHaveLength(3);
      await bine(a); await a.voteaza(l[0]!.id, true); await bine(a); await a.voteaza(l[1]!.id, false); await bine(a); await a.porneste(); await bine(a);
      for (const e of l) expect(JSON.stringify(a.cereri)).not.toContain(e.id);
      const inca = new Set((await a.active()).map((e) => e.id)); expect(l.filter((e) => inca.has(e.id))).toEqual([l[0], l[2]]);
      await a.trimiteLaToti(l[0]!.id); await bine(a);
      const p = await peServer(); expect(p.has(l[0]!.id)).toBe(true); for (const e of l.slice(1)) expect(p.has(e.id)).toBe(false);
      await a.sterge(l[2]!.id); await bine(a); expect(await a.gaseste(l[2]!.id)).toBeUndefined();
    });
    it("rămân și când serverul trimite lista de la capăt", async () => {
      const a = await telefon(), e = vechi(); a.disc.set("evenimente.json", JSON.stringify([e])); await a.porneste();
      await bine(a); a.memorie.delete("rapoarte"); await a.porneste(); await bine(a); expect(await a.gaseste(e.id)).toBeTruthy();
    });
  });

  describe("cantități mari", () => {
    it("peste 50 la rând: pleacă pe bucăți, iar ce trece de limită așteaptă pe telefon", async () => {
      const x = randomUUID(), y = randomUUID(), l = Array.from({ length: 60 }, () => raportNou({ tip: "marcaj" }));
      await cere({ telefon: x, rapoarte: l.slice(0, 30) }); await cere({ telefon: y, rapoarte: l.slice(30) });
      const a = await telefon(); await bine(a); a.retea = fara; await pauza(3);
      for (const e of l) await a.voteaza(e.id, true);
      const ale: string[] = []; for (let i = 0; i < 55; i++) ale.push((await a.raporteaza({ nota: `r${i}` })).id);
      a.retea = bun; for (let i = 0; i < 4; i++) await a.sincronizeaza();
      for (const c of a.cereri) for (const k of ["rapoarte", "voturi", "sterse"]) expect(c[k].length).toBeLessThanOrEqual(50);
      const p = await peServer(); expect(l.filter((e) => p.get(e.id)?.da === 1)).toHaveLength(60); expect(ale.filter((i) => p.has(i))).toHaveLength(30);
      const am = new Set((await a.active()).map((e) => e.id)); expect(ale.filter((i) => am.has(i))).toHaveLength(55);
    });

    it("peste 500 pe server: ajung toate, o singură dată", async () => {
      const t = new Server(); await t.porneste();
      try {
        const id: string[] = [];
        for (let i = 0; i < 40; i++) { const l = Array.from({ length: 30 }, () => raportNou()); id.push(...l.map((e) => e.id)); expect((await cere({ rapoarte: l }, t)).refuzate).toEqual([]); }
        const a = await telefon({}, t); await bine(a); for (let i = 0; i < 3; i++) await bine(a);
        expect((await a.active()).map((e) => e.id).sort()).toEqual(id.sort());
        await a.porneste(); expect(await a.active()).toHaveLength(1200);
      } finally { await t.inchide(); }
    });
  });

  describe("baza serverului", () => {
    it("înlocuită cu una goală: telefonul uită rapoartele altora și păstrează ce nu a trimis", async () => {
      const t = new Server(); await t.porneste();
      try {
        const a = await telefon({}, t), b = await telefon({}, t), id = await comun(a, b); b.retea = fara; const e = await b.raporteaza(); b.retea = bun;
        await t.opreste(); for (const f of readdirSync(t.dosar)) rmSync(join(t.dosar, f), { recursive: true }); await t.porneste();
        await bine(b); expect(await b.gaseste(id)).toBeUndefined(); expect(await b.gaseste(e.id)).toBeTruthy(); expect((await peServer(t)).has(e.id)).toBe(true);
      } finally { await t.inchide(); }
    });

    it("restaurată dintr-o copie mai veche: telefonul ajunge la ce știe serverul", async () => {
      const t = new Server(), copie = `${t.dosar}-copie`; await t.porneste();
      try {
        const a = await telefon({}, t), b = await telefon({}, t), vechi = await comun(a, b);
        await t.opreste(); mkdirSync(copie); cpSync(t.dosar, copie, { recursive: true }); await t.porneste();
        const nou = await comun(a, b); expect(await b.gaseste(nou)).toBeTruthy();
        await t.opreste(); rmSync(t.dosar, { recursive: true }); cpSync(copie, t.dosar, { recursive: true }); await t.porneste();
        await bine(b); expect(await b.gaseste(vechi)).toBeTruthy(); expect(await b.gaseste(nou)).toBeUndefined();
        const dupa = await comun(a, b); expect(await b.gaseste(dupa)).toBeTruthy();
      } finally { await t.inchide(); rmSync(copie, { recursive: true, force: true }); }
    });
  });

  it("restaurată dintr-o copie veche și depășită între timp: după `baza-noua` telefonul ia lista corectă", async () => {
    const t = new Server(), copie = `${t.dosar}-copie`; await t.porneste();
    try {
      const a = await telefon({}, t), b = await telefon({}, t); await comun(a, b);
      await t.opreste(); cpSync(t.dosar, copie, { recursive: true }); await t.porneste();
      const pierdut = await comun(a, b);
      await t.opreste(); rmSync(t.dosar, { recursive: true }); cpSync(copie, t.dosar, { recursive: true }); t.ruleaza("baza-noua"); await t.porneste();
      const l = Array.from({ length: 5 }, () => raportNou()); await cere({ rapoarte: l }, t); await bine(b);
      expect(await b.gaseste(pierdut)).toBeUndefined(); for (const e of l) expect(await b.gaseste(e.id)).toBeTruthy();
    } finally { await t.inchide(); rmSync(copie, { recursive: true, force: true }); }
  });

  it("aplicația oprită după orice scriere: nimic pierdut, nimic dublat", async () => {
    for (let n = 0; n < 14; n++) {
      const a = await telefon(), b = await telefon(), v = await comun(a, b), venit = await a.raporteaza(); await bine(a);
      b.retea = fara; const e = await b.raporteaza(); await b.voteaza(v, true); b.retea = bun;
      b.viata = n; await Promise.race([b.sincronizeaza(), pauza(400)]); const intreg = b.viata > 0;
      await b.porneste(); await bine(b, a);
      for (const id of [venit.id, e.id, v]) expect((await b.active()).filter((x) => x.id === id), `B, oprit după ${n} scrieri`).toHaveLength(1);
      expect(await a.gaseste(e.id), `A, oprit după ${n} scrieri`).toBeTruthy(); expect((await a.gaseste(v)).da).toBe(1);
      if (intreg) { expect(n).toBeGreaterThan(3); return; }
    }
    throw new Error("Sincronizarea nu s-a terminat nici după 14 scrieri.");
  });

  describe("ceasul greșit al telefonului", () => {
    it.each([["cu 3 zile înainte", 3 * ZI], ["cu 400 de zile în urmă", -400 * ZI]])("%s: raportul ajunge la ceilalți cu ora bună", async (_, decalaj) => {
      const a = await telefon({ decalaj }), b = await telefon(), e = await a.raporteaza({ tip: "urs" }); await bine(a, b);
      expect(Math.abs((await b.gaseste(e.id)).creat - Date.now())).toBeLessThan(5000);
      expect(await a.gaseste(e.id)).toBeTruthy();
    });
    it.each([["înainte", 5 * ZI], ["în urmă", -5 * ZI]])("5 zile %s: „nu mai e” ascunde, iar o confirmare de după îl readuce", async (_, decalaj) => {
      const a = await telefon(), b = await telefon({ decalaj }), c = await telefon(), id = await comun(a, b, c);
      await b.voteaza(id, false); expect(await b.gaseste(id)).toBeUndefined(); await bine(b, b); expect(await b.gaseste(id)).toBeUndefined();
      await pauza(20); await c.voteaza(id, true); await bine(c, b); expect(await b.gaseste(id)).toBeTruthy();
    });
    const vedeUrsul = (decalaj: number) => async () => {
      const a = await telefon(), b = await telefon({ decalaj }), e = await a.raporteaza({ tip: "urs" }); await bine(a, b); expect(await b.gaseste(e.id)).toBeTruthy();
    };
    it("ceasul lui B e cu 3 zile în urmă: vede și el ursul raportat acum de A", vedeUrsul(-3 * ZI));
    it("ceasul lui B e cu 3 zile înainte: vede și el ursul raportat acum de A", vedeUrsul(3 * ZI));
    it("ursul de alaltăieri nu mai apare, cel de ieri da", async () => {
      const a = await telefon({ decalaj: -49 * ORA, retea: fara }), b = await telefon(), e = await a.raporteaza({ tip: "urs" });
      a.decalaj = -25 * ORA; const f = await a.raporteaza({ tip: "urs" }); a.decalaj = 0; a.retea = bun; await bine(a, b);
      expect(await b.gaseste(e.id)).toBeUndefined(); expect(await b.gaseste(f.id)).toBeTruthy();
    });
  });

  describe("refuzurile", () => {
    const refuza = (motiv: string) => async (f: () => Promise<Response>, init: RequestInit) => {
      const c = JSON.parse(init.body as string), r = await (await f()).json() as any;
      return Response.json({ ...r, rapoarte: [], refuzate: c.rapoarte.map((x: any) => ({ id: x.id, motiv })) });
    };
    it.each(["gresit", "blocat"])("%s: nu se mai trimite niciodată", async (motiv) => {
      const a = await telefon({ retea: refuza(motiv) }), e = await a.raporteaza(); await a.sincronizeaza();
      a.cereri.length = 0; await a.sincronizeaza(); await a.porneste(); await a.sincronizeaza();
      expect(a.cereri.flatMap((c) => c.rapoarte).map((x) => x.id)).not.toContain(e.id);
    });
    it("limita: rămâne pe telefon și pleacă mai târziu", async () => {
      const a = await telefon({ retea: refuza("limita") }), e = await a.raporteaza(); await a.sincronizeaza();
      expect(await a.gaseste(e.id)).toBeTruthy(); await a.porneste(); a.cereri.length = 0; a.retea = bun; await a.sincronizeaza();
      expect(a.cereri.flatMap((c) => c.rapoarte).map((x) => x.id)).toContain(e.id);
    });
    it("autor blocat pe server: rapoartele lui dispar la toți, iar cele noi nu mai ajung", async () => {
      const a = await telefon(), b = await telefon(), id = await comun(a, b);
      s.ruleaza("blocheaza", id); const e = await a.raporteaza(); await a.sincronizeaza(); await bine(b);
      expect(await b.gaseste(id)).toBeUndefined(); expect(await b.gaseste(e.id)).toBeUndefined();
      a.cereri.length = 0; await a.sincronizeaza(); expect(a.cereri.flatMap((c) => c.rapoarte)).toEqual([]);
    });
    it("serverul chiar refuză: loc care nu există pe Pământ și al 31-lea raport", async () => {
      const x = randomUUID(), rau = raportNou({ lon: 190 }), l = Array.from({ length: 31 }, () => raportNou());
      expect((await cere({ rapoarte: [rau] })).refuzate).toEqual([{ id: rau.id, motiv: "gresit" }]);
      expect((await cere({ telefon: x, rapoarte: l })).refuzate).toEqual([{ id: l[30]!.id, motiv: "limita" }]);
      expect((await cere({ telefon: x, rapoarte: l.slice(0, 30) })).refuzate).toEqual([]);
    });
  });

  describe("date rele", () => {
    it("text rău: ajunge ca text simplu, tăiat la 160, fără caractere de control", async () => {
      const a = await telefon(), b = await telefon(), note = [`<img src=x onerror=alert(1)>"'&`, "'); DROP TABLE rapoarte;--", "a\u0000b\u001b[31m\u007fc", "x".repeat(159) + "🐻🐻", "y".repeat(5000)];
      const id: string[] = []; for (const nota of note) id.push((await a.raporteaza({ nota })).id);
      await bine(a, b); const g = async (i: number) => (await b.gaseste(id[i]!)).nota as string;
      expect(await g(0)).toBe(note[0]); expect(await g(1)).toBe(note[1]);
      expect(await g(2)).not.toMatch(/[\u0000-\u001f\u007f]/);
      for (const i of [3, 4]) { expect((await g(i)).length).toBeLessThanOrEqual(161); expect((await g(i)).isWellFormed()).toBe(true); expect(await g(i)).not.toContain("\ufffd"); }
    });

    it("elemente stricate de la server: cele bune intră, aplicația merge și după repornire", async () => {
      const buna = { ...raportNou(), confirmat: Date.now(), da: 0, nu: 0, gata: false, meu: false };
      const rele = [null, 5, "x", {}, { ...buna, id: 7 }, { ...buna, id: randomUUID(), tip: "balaur" }, { ...buna, id: randomUUID(), tip: "__proto__" }, { ...buna, id: randomUUID(), tip: "constructor" },
        { ...buna, id: randomUUID(), lon: "25" }, { ...buna, id: randomUUID(), lat: null }, { ...buna, id: randomUUID(), lat: 1e9 }, { ...buna, id: randomUUID(), nota: { a: 1 } }, { ...buna, id: randomUUID(), confirmat: "ieri" }];
      const a = await telefon({ retea: raspunde(200, JSON.stringify({ baza: "b", seq: 3, capat: true, mai: false, refuzate: [null, { id: 3 }], rapoarte: [...rele, buna] })) });
      await a.sincronizeaza(); expect((await a.active()).map((e) => e.id)).toEqual([buna.id]);
      await a.porneste(); expect((await a.active()).map((e) => e.id)).toEqual([buna.id]);
    });

    it("`mai: true` fără sfârșit nu blochează aplicația", async () => {
      const a = await telefon({ retea: raspunde(200, JSON.stringify({ baza: "b", seq: 3, capat: false, mai: true, refuzate: [], rapoarte: [] })) });
      await a.sincronizeaza(); expect(a.cereri.length).toBeLessThan(200);
    });
  });

  it("codul telefonului: uuid v4, păstrat, și niciodată întors de server sau scris în jurnal", async () => {
    const a = await telefon(), b = await telefon(); await comun(a, b); const cod = a.memorie.get("telefon")!;
    expect(cod).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    await a.porneste(); await bine(a); expect(a.memorie.get("telefon")).toBe(cod);
    expect(JSON.stringify([...(await peServer()).values()])).not.toContain(cod); expect(s.jurnal).not.toContain(cod);
    for (const f of readdirSync(s.dosar, { withFileTypes: true, recursive: true })) if (f.isFile()) expect(readFileSync(join(f.parentPath, f.name)).includes(cod), f.name).toBe(false);
  });

  it("aceleași tipuri și zile de expirare în server și în aplicație", async () => {
    const { TIPURI } = await vi.importActual<any>("../src/evenimente");
    const surse = (readdirSync("rapoarte", { recursive: true }) as string[]).filter((f) => f.endsWith(".cs") && !/(^|\/)(bin|obj|publicat|teste?|tests?)\//i.test(f)).map((f) => readFileSync(join("rapoarte", f), "utf8")).join("\n");
    const pe: Record<string, number> = {};
    for (const m of surse.matchAll(/\[?"([a-z]+)"\]?\s*(?:=|,|=>)\s*(\d+)\b/g)) pe[m[1]!] ??= Number(m[2]);
    expect(pe).toMatchObject(Object.fromEntries(Object.entries<any>(TIPURI).map(([k, v]) => [k, v.zile])));
  });
});
