import { Capacitor } from "@capacitor/core";
import { Directory, Filesystem } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";
import { linia, straturi } from "./profil";
import type { Raport } from "./raport";

// Afișul unei ture: creasta ei sub cerul de apus. Se desenează pe telefon și nu arată pe unde ai mers, doar cum a fost drumul.
export interface Afis { nume: string; sub: string; r: Raport; cifre: [cifra: string, ce: string][] }
const L = 1080, H = 1350, MARGINE = 84, SORA = "Sora, Roboto, sans-serif", MANROPE = "Manrope, Roboto, sans-serif", PAMANT = "#0d0f12", PANTE = ["#2fbeac", "#deb848", "#f08a3c", "#ea4a7e"];

/** Rândurile unui titlu, cel mult `cate`; ce nu încape se termină cu „…”. */
export function randuri(text: string, lat: number, cate: number, masoara: (t: string) => number): string[] {
  const taie = (t: string) => { let x = t; while (x && masoara(`${x}…`) > lat) x = x.slice(0, -1); return `${x.trimEnd()}…`; };
  const o: string[] = [];
  for (const c of text.split(/\s+/).filter(Boolean)) {
    const u = o[o.length - 1];
    if (u !== undefined && masoara(`${u} ${c}`) <= lat) o[o.length - 1] = `${u} ${c}`; else o.push(c);
  }
  const l = o.slice(0, cate);
  if (o.length > cate) l[cate - 1] = taie(`${l[cate - 1]} ${o[cate]}`);
  return l.map((x) => (masoara(x) > lat ? taie(x) : x));
}
export async function deseneazaAfisul({ nume, sub, r, cifre }: Afis): Promise<Blob> {
  // Fonturile din CSS nu se încarcă singure pentru un desen.
  await Promise.all([`800 90px ${SORA}`, `600 38px ${MANROPE}`].map((f) => document.fonts.load(f, "aăîșț0"))).catch(() => {});
  const c = document.createElement("canvas"); c.width = L; c.height = H;
  const g = c.getContext("2d")!, SUS = 590, JOS = 960;
  g.fillStyle = "#2b1642"; g.fillRect(0, 0, L, H);
  for (const [x, y, raza, culoare] of [[640, -60, 900, "75,47,184"], [990, 900, 760, "194,54,122"], [110, 940, 760, "226,116,46"]] as const) {
    const f = g.createRadialGradient(x, y, 0, x, y, raza);
    f.addColorStop(0, `rgba(${culoare},.95)`); f.addColorStop(1, `rgba(${culoare},0)`); g.fillStyle = f; g.fillRect(0, 0, L, H);
  }
  g.strokeStyle = "rgba(255,255,255,.16)"; g.lineWidth = 2;
  for (const raza of [190, 300]) { g.beginPath(); g.arc(L - 130, 110, raza, 0, 7); g.stroke(); }

  const p = linia(r, L, SUS, JOS, 300), contur = new Path2D(`M${p.map(([x, y]) => `${x} ${y}`).join("L")}`), sol = new Path2D(contur);
  sol.lineTo(L, H); sol.lineTo(0, H); sol.closePath();
  g.fillStyle = PAMANT; g.fill(sol);
  for (const s of straturi(p, 1080)) { g.fillStyle = PANTE[s.treapta]!; g.fill(new Path2D(s.d)); }
  const f = g.createLinearGradient(0, SUS, 0, 1060);
  f.addColorStop(0, "rgba(13,15,18,0)"); f.addColorStop(0.5, "rgba(13,15,18,.4)"); f.addColorStop(1, PAMANT); g.fillStyle = f; g.fill(sol);
  g.strokeStyle = "#fff"; g.lineWidth = 10; g.lineJoin = g.lineCap = "round"; g.stroke(contur);

  const scrie = (t: string, x: number, y: number, font: string, culoare = "#fff", spatiu = "0px") => { g.font = font; g.fillStyle = culoare; g.letterSpacing = spatiu; g.fillText(t, x, y); };
  g.font = `800 84px ${SORA}`; g.letterSpacing = "-2.5px";
  const titlu = randuri(nume, L - 2 * MARGINE, 3, (t) => g.measureText(t).width);
  titlu.forEach((t, i) => scrie(t, MARGINE, 176 + i * 96, `800 84px ${SORA}`, "#fff", "-2.5px"));
  scrie(sub, MARGINE, 176 + titlu.length * 96 - 24, `600 38px ${MANROPE}`);
  const lat = (L - 2 * MARGINE) / cifre.length;
  g.font = `800 76px ${SORA}`; g.letterSpacing = "-2px";
  const marime = Math.min(76, Math.floor((76 * (lat - 44)) / Math.max(...cifre.map(([t]) => g.measureText(t).width))));
  cifre.forEach(([t, ce], i) => { scrie(t, MARGINE + i * lat, 1146, `800 ${marime}px ${SORA}`, "#fff", "-2px"); scrie(ce, MARGINE + i * lat, 1196, `600 32px ${MANROPE}`, "#a3abb3"); });
  g.save(); g.translate(MARGINE, 1262); g.scale(1.1, 1.1); g.translate(-3, -16); g.strokeStyle = "#fff"; g.lineWidth = 5.5; g.stroke(new Path2D("M6 44 13 32l6 7 8-17c4-8 10-5 12 4 2 11 7 18 16 18")); g.fillStyle = "#ec6a50"; g.beginPath(); g.arc(58, 44, 4.5, 0, 7); g.fill(); g.restore();
  scrie("harta.ttr.quest", MARGINE + 88, 1290, `700 30px ${MANROPE}`, "#a3abb3");
  return new Promise((ok, nu) => c.toBlob((b) => (b ? ok(b) : nu(new Error("Nu am putut face afișul."))), "image/png"));
}

const FISIER = "afis.png";
/** Pe telefon deschide lista de aplicații; în browser îl trimite sau, dacă nu se poate, îl descarcă. */
export async function trimiteAfisul(b: Blob, nume: string): Promise<"trimis" | "descarcat"> {
  if (Capacitor.isNativePlatform()) {
    const data = await new Promise<string>((ok, nu) => { const f = new FileReader(); f.onload = () => ok((f.result as string).split(",", 2)[1] ?? ""); f.onerror = () => nu(f.error); f.readAsDataURL(b); });
    const { uri } = await Filesystem.writeFile({ path: FISIER, directory: Directory.Cache, data });
    await Share.share({ title: nume, files: [uri] }).catch((e: unknown) => { if (!/cancel/i.test(String(e))) throw e; });
    return "trimis";
  }
  const files = [new File([b], FISIER, { type: "image/png" })];
  if (navigator.canShare?.({ files })) { await navigator.share({ files, title: nume }).catch((e: unknown) => { if ((e as Error).name !== "AbortError") throw e; }); return "trimis"; }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(b); a.download = FISIER; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  return "descarcat";
}
