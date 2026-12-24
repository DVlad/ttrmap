import { AsyncLocalStorage } from "node:async_hooks";
import { type ChildProcess, execFileSync, spawn } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { vi } from "vitest";

// ---------- serverul adevărat ----------
const PUBLICAT = "rapoarte/publicat";
/** Comanda care pornește serverul publicat, sau null dacă nu a fost publicat. */
export function comanda(): string[] | null {
  if (!existsSync(PUBLICAT)) return null;
  const nume = readdirSync(PUBLICAT).find((f) => f.endsWith(".runtimeconfig.json"))?.replace(".runtimeconfig.json", "");
  if (nume) return existsSync(join(PUBLICAT, nume)) ? [join(PUBLICAT, nume)] : ["dotnet", join(PUBLICAT, `${nume}.dll`)];
  const singur = readdirSync(PUBLICAT).find((f) => /^[\w.-]+$/.test(f) && !/\.(dll|json|pdb|so|dbg|md|txt|config)$/.test(f));
  return singur ? [join(PUBLICAT, singur)] : null;
}
const portLiber = () => new Promise<number>((ok) => { const s = createServer().listen(0, "127.0.0.1", () => { const { port } = s.address() as { port: number }; s.close(() => ok(port)); }); });

/** O copie de o singură dată, ca o publicare făcută în timpul testelor să nu schimbe serverul la mijloc. */
let copie: string[] | null = null;
function programul(): string[] {
  if (copie) return copie;
  const c = comanda(); if (!c) throw new Error("Serverul nu e publicat.");
  const dosar = mkdtempSync(join(tmpdir(), "server-")); cpSync(PUBLICAT, dosar, { recursive: true });
  dosarCopie = dosar;
  return (copie = c.map((x) => x.replace(PUBLICAT, dosar)));
}
let dosarCopie = "";
export function stergeCopia() { if (dosarCopie) rmSync(dosarCopie, { recursive: true, force: true }); copie = null; dosarCopie = ""; }

export class Server {
  dosar = mkdtempSync(join(tmpdir(), "rapoarte-"));
  adresa = ""; jurnal = "";
  private p: ChildProcess | null = null;
  async porneste() {
    const [exe, ...arg] = programul();
    this.adresa ||= `http://127.0.0.1:${await portLiber()}`;
    const p = this.p = spawn(exe!, arg, { env: { ...process.env, DATE: this.dosar, ASPNETCORE_URLS: this.adresa, PROXIURI: "1" } });
    for (const s of [p.stdout, p.stderr]) s!.on("data", (b: Buffer) => { this.jurnal += b; });
    for (let i = 0; i < 150; i++) {
      if (p.exitCode !== null) break;
      try { if ((await realFetch(`${this.adresa}/api/sanatate`)).ok) return; } catch { /* încă pornește */ }
      await new Promise((ok) => setTimeout(ok, 100));
    }
    throw new Error(`Serverul nu a pornit:\n${this.jurnal}`);
  }
  /** O subcomandă a serverului, ca cea dată de mână pe VPS. */
  ruleaza(...arg: string[]) { const [exe, ...a] = programul(); return execFileSync(exe!, [...a, ...arg], { env: { ...process.env, DATE: this.dosar }, encoding: "utf8" }); }
  async opreste() {
    const p = this.p; this.p = null;
    if (!p || p.exitCode !== null) return;
    await new Promise((ok) => { p.once("exit", ok); p.kill("SIGTERM"); });
  }
  async inchide() { await this.opreste(); rmSync(this.dosar, { recursive: true, force: true }); }
}

// ---------- telefoanele ----------
export const realFetch = globalThis.fetch;
const RealDate = globalThis.Date;
const al = new AsyncLocalStorage<Telefon>();
const eu = () => { const t = al.getStore(); if (!t) throw new Error("Cod de telefon rulat în afara unui telefon."); return t; };

type Retea = (trimite: () => Promise<Response>, init: RequestInit) => Promise<Response>;
export const bun: Retea = (f) => f();
export const fara: Retea = async () => { throw new TypeError("Failed to fetch"); };
/** Serverul a primit și a lucrat, dar răspunsul s-a pierdut pe drum. */
export const pierdut: Retea = async (f) => { await (await f()).text(); throw new TypeError("Failed to fetch"); };
export const raspunde = (cod: number, corp: string, tip = "application/json"): Retea => async () => new Response(corp, { status: cod, headers: { "Content-Type": tip } });
/** Ține răspunsul până chemi `lasa`. `ajuns` se împlinește când serverul a terminat de lucrat. */
export function poarta() {
  let lasa = () => {}, sosit = () => {};
  const p = new Promise<void>((ok) => { lasa = ok; }), ajuns = new Promise<void>((ok) => { sosit = ok; });
  const retea: Retea = async (f) => { const r = await f(); sosit(); await p; return r; };
  return { retea, lasa, ajuns };
}

export class Telefon {
  disc = new Map<string, string>();
  memorie = new Map<string, string>();
  cereri: any[] = [];
  retea: Retea = bun;
  /** Cu cât greșește ceasul telefonului, în ms. */
  decalaj = 0;
  /** După câte scrieri permanente moare aplicația. Infinity = trăiește. */
  viata = Infinity;
  ev: any; sinc: any;
  constructor(public server: Server, public ip = ipNou()) {}
  in<T>(f: () => T): T { return al.run(this, f); }
  /** O pornire nouă a aplicației, cu discul și memoria de dinainte. */
  async porneste() {
    this.viata = Infinity;
    vi.resetModules();
    const { disc } = this, t = this;
    const citeste = (p: string) => { const b = disc.get(p); if (b === undefined) throw new Error(`'${p}' does not exist.`); return b; };
    vi.doMock("@capacitor/core", () => ({ Capacitor: { isNativePlatform: () => true, getPlatform: () => "android" }, registerPlugin: () => ({}) }));
    vi.doMock("@capacitor/filesystem", () => ({
      Directory: { Data: "DATA" }, Encoding: { UTF8: "utf8" },
      Filesystem: {
        readFile: async ({ path }: any) => ({ data: citeste(path) }),
        writeFile: async ({ path, data }: any) => { await t.scrie(); disc.set(path, data); },
        deleteFile: async ({ path }: any) => { citeste(path); await t.scrie(); disc.delete(path); },
        rename: async ({ from, to }: any) => { const b = citeste(from); await t.scrie(); disc.set(to, b); disc.delete(from); },
        stat: async ({ path }: any) => ({ size: citeste(path).length }),
      },
    }));
    const cale = "../src/sincronizare";
    await this.in(async () => { this.ev = await import("../src/evenimente"); this.sinc = await import(/* @vite-ignore */ cale); });
    return this;
  }
  /** După moarte, o scriere nu se mai termină niciodată, ca într-o aplicație oprită de sistem. */
  private async scrie() { if (this.viata-- <= 0) await new Promise(() => {}); }
  scrieMemorie(f: () => void) { if (this.viata-- > 0) f(); }

  sincronizeaza = (): Promise<{ schimbat: boolean; eroare: string | null }> => this.in(() => this.sinc.sincronizeaza());
  active = (): Promise<any[]> => this.in(() => this.ev.active());
  raporteaza = async (d: any = {}) => {
    const inainte = new Set((await this.active()).map((e) => e.id));
    await this.in(() => this.ev.raporteaza({ tip: "copac", lon: 25.44, lat: 45.41, nota: "", ...d }));
    return (await this.active()).find((e) => !inainte.has(e.id)) as any;
  };
  gaseste = async (id: string) => (await this.active()).find((e) => e.id === id);
  voteaza = async (id: string, maiE: boolean) => { const e = await this.gaseste(id); if (!e) throw new Error("Telefonul nu are raportul."); await this.in(() => this.ev.voteaza(e, maiE)); };
  sterge = (id: string) => this.in(() => this.ev.sterge(id));
  trimiteLaToti = (id: string) => this.in(() => this.ev.trimiteLaToti(id));
}

let n = 0;
/** Fiecare telefon vine de la altă adresă, ca limitele pe IP să nu lege testele între ele. */
export const ipNou = () => `10.${(++n >> 16) & 255}.${(n >> 8) & 255}.${n & 255}`;

/** Memoria, rețeaua și ceasul sunt globale în pagină: le îndreptăm spre telefonul care rulează acum. */
export function puneTelefoane() {
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => eu().memorie.get(k) ?? null,
    setItem: (k: string, v: string) => eu().scrieMemorie(() => eu().memorie.set(k, String(v))),
    removeItem: (k: string) => eu().scrieMemorie(() => eu().memorie.delete(k)),
  });
  vi.stubGlobal("navigator", { get onLine() { return eu().retea !== fara; } });
  vi.stubGlobal("document", { baseURI: "https://localhost/", visibilityState: "visible", addEventListener() {}, removeEventListener() {} });
  vi.stubGlobal("location", new URL("https://localhost/"));
  vi.stubGlobal("fetch", (u: string | URL | Request, init: RequestInit = {}) => {
    const t = al.getStore();
    if (!t) return realFetch(u, init);
    if (typeof init.body === "string") t.cereri.push(JSON.parse(init.body));
    const cale = new URL(u instanceof Request ? u.url : String(u), "https://localhost/").pathname;
    const trimite = () => realFetch(t.server.adresa + cale, { ...init, headers: { ...Object.fromEntries(new Headers(init.headers)), "X-Forwarded-For": t.ip } });
    const oprit = new Promise<never>((_, nu) => { const s = init.signal; if (s?.aborted) nu(s.reason); else s?.addEventListener("abort", () => nu(s.reason)); });
    oprit.catch(() => {});
    return Promise.race([t.retea(trimite, init), oprit]);
  });
  vi.stubGlobal("Date", class extends RealDate {
    constructor(...a: any[]) { if (a.length) super(...(a as [number])); else super(RealDate.now() + (al.getStore()?.decalaj ?? 0)); }
    static now() { return RealDate.now() + (al.getStore()?.decalaj ?? 0); }
  });
}
