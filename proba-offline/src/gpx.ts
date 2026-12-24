import type { Punct } from "./geo";

const esc = (s: string) => s.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`);
export interface TraseuGpx { nume: string; puncte: readonly (Punct & { t?: number })[] }

export function scrieGpx(trasee: readonly TraseuGpx[]): string {
  const trk = trasee.map(({ nume, puncte }) => {
    const p = puncte.map((q) => `<trkpt lat="${q.lat.toFixed(6)}" lon="${q.lon.toFixed(6)}"><ele>${q.ele.toFixed(1)}</ele>${q.t ? `<time>${new Date(q.t).toISOString()}</time>` : ""}</trkpt>`);
    return `<trk><name>${esc(nume)}</name><trkseg>\n${p.join("\n")}\n</trkseg></trk>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="TTR Harta" xmlns="http://www.topografix.com/GPX/1/1">${trk.join("\n")}</gpx>\n`;
}

export interface GpxCitit { nume: string; puncte: (Punct & { areAlt: boolean })[] }
/** Fiecare `trk` e un traseu. Rutele (`rte`) contează doar când fișierul nu are urme: unele aplicații scriu același traseu în ambele feluri. */
export function citesteGpx(text: string): GpxCitit[] {
  const d = new DOMParser().parseFromString(text.replace(/^\uFEFF/, ""), "application/xml");
  if (d.querySelector("parsererror") || d.documentElement.localName !== "gpx") throw new Error("Fișierul nu e un GPX valid.");
  const ale = (e: Element | Document, n: string) => [...e.getElementsByTagNameNS("*", n)];
  const din = (fel: string, punct: string) => ale(d, fel).map((e): GpxCitit => ({
    // Doar numele traseului, nu al vreunui punct din el.
    nume: [...e.children].find((x) => x.localName === "name")?.textContent?.trim().slice(0, 80) || "Traseu importat",
    puncte: ale(e, punct).map((q) => {
      const ele = parseFloat(ale(q, "ele")[0]?.textContent ?? "");
      return { lat: parseFloat(q.getAttribute("lat") ?? ""), lon: parseFloat(q.getAttribute("lon") ?? ""), ele: Number.isFinite(ele) ? ele : 0, areAlt: Number.isFinite(ele) };
    }).filter((p) => Math.abs(p.lat) <= 90 && Math.abs(p.lon) <= 180),
  })).filter((t) => t.puncte.length > 1);
  const l = din("trk", "trkpt");
  const o = l.length ? l : din("rte", "rtept");
  if (!o.length) throw new Error(ale(d, "wpt").length ? "Fișierul are doar puncte, nu un traseu." : "Fișierul GPX nu are un traseu.");
  return o;
}
