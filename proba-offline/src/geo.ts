export interface Punct { lon: number; lat: number; ele: number }

const R = 6371008.8;
const RAD = Math.PI / 180;

/** Distanța în metri. Aproximarea plană e sub 0,1% la mărimea unui masiv și mult mai ieftină decât haversine. */
export function metri(aLon: number, aLat: number, bLon: number, bLat: number): number {
  const x = (bLon - aLon) * RAD * Math.cos(((aLat + bLat) / 2) * RAD);
  const y = (bLat - aLat) * RAD;
  return Math.hypot(x, y) * R;
}

/** Cel mai apropiat loc de pe segmentul ab: `t` între 0 și 1 și distanța până la el. */
export function peSegment(lon: number, lat: number, a: Punct, b: Punct): { t: number; d: number } {
  const k = Math.cos(lat * RAD);
  const bx = (b.lon - a.lon) * k, by = b.lat - a.lat, px = (lon - a.lon) * k, py = lat - a.lat;
  const l2 = bx * bx + by * by;
  const t = l2 ? Math.max(0, Math.min(1, (px * bx + py * by) / l2)) : 0;
  return { t, d: Math.hypot(px - bx * t, py - by * t) * RAD * R };
}

/**
 * De câte ori trece traseul la cel mult `prag` metri de un loc: la ce distanță de start e cel mai aproape și cât de aproape.
 * Pe dus-întors, același loc apare de două ori. Aceeași regulă ca în native/Apropiere.java.
 */
export function trecePe(puncte: readonly Punct[], dist: readonly number[], lon: number, lat: number, prag: number): { la: number; d: number }[] {
  const r: { la: number; d: number }[] = [];
  let min = Infinity, la = 0;
  const inchide = () => { if (min < Infinity) r.push({ la, d: min }); min = Infinity; };
  for (let i = 0; i < puncte.length - 1; i++) {
    const { t, d } = peSegment(lon, lat, puncte[i]!, puncte[i + 1]!);
    if (d > prag) inchide(); else if (d < min) { min = d; la = dist[i]! + (dist[i + 1]! - dist[i]!) * t; }
  }
  inchide();
  return r;
}

export const intre = (a: Punct, b: Punct, t: number): Punct => ({ lon: a.lon + (b.lon - a.lon) * t, lat: a.lat + (b.lat - a.lat) * t, ele: a.ele + (b.ele - a.ele) * t });

export function azimut(a: Punct, b: Punct): number {
  return (Math.atan2((b.lon - a.lon) * Math.cos(a.lat * RAD), b.lat - a.lat) / RAD + 360) % 360;
}

export function cumulat(p: readonly Punct[]): number[] {
  const d = [0];
  for (let i = 1; i < p.length; i++) d.push(d[i - 1]! + metri(p[i - 1]!.lon, p[i - 1]!.lat, p[i]!.lon, p[i]!.lat));
  return d;
}

/** Pune altitudini acolo unde lipsesc (NaN), drept între vecinii care le au. Dacă nu are niciunul, rămâne 0. */
export function umpleAltitudini<T extends Punct>(p: T[]): T[] {
  let u = -1;
  for (let i = 0; i <= p.length; i++) {
    if (i < p.length && !Number.isFinite(p[i]!.ele)) continue;
    const a = p[u]?.ele ?? p[i]?.ele ?? 0, b = p[i]?.ele ?? a;
    for (let k = u + 1; k < i; k++) p[k]!.ele = a + ((b - a) * (k - u)) / (i - u);
    u = i;
  }
  return p;
}
