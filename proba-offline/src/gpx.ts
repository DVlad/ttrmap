import type { Punct } from "./geo";

const esc = (s: string) => s.replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function scrieGpx(nume: string, puncte: readonly (Punct & { t?: number })[]): string {
  const p = puncte.map((q) => `<trkpt lat="${q.lat.toFixed(6)}" lon="${q.lon.toFixed(6)}"><ele>${q.ele.toFixed(1)}</ele>${q.t ? `<time>${new Date(q.t).toISOString()}</time>` : ""}</trkpt>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="TTR Harta" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>${esc(nume)}</name><trkseg>\n${p.join("\n")}\n</trkseg></trk></gpx>\n`;
}

export function citesteGpx(text: string): { nume: string; puncte: (Punct & { areAlt: boolean })[] } {
  const d = new DOMParser().parseFromString(text, "application/xml");
  if (d.querySelector("parsererror")) throw new Error("Fișierul nu e un GPX valid.");
  let l = [...d.getElementsByTagNameNS("*", "trkpt")];
  if (l.length < 2) l = [...d.getElementsByTagNameNS("*", "rtept")];
  const puncte = l.map((e) => {
    const ele = parseFloat(e.getElementsByTagNameNS("*", "ele")[0]?.textContent ?? "");
    return { lat: parseFloat(e.getAttribute("lat") ?? ""), lon: parseFloat(e.getAttribute("lon") ?? ""), ele: Number.isFinite(ele) ? ele : 0, areAlt: Number.isFinite(ele) };
  }).filter((p) => Math.abs(p.lat) <= 90 && Math.abs(p.lon) <= 180);
  if (puncte.length < 2) throw new Error("Fișierul GPX nu are un traseu.");
  const radacina = d.getElementsByTagNameNS("*", "trk")[0] ?? d.getElementsByTagNameNS("*", "rte")[0];
  return { nume: radacina?.getElementsByTagNameNS("*", "name")[0]?.textContent?.trim().slice(0, 80) || "Traseu importat", puncte };
}
