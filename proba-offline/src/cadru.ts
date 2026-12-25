import type { Punct } from "./geo";

/** Dreptunghiul de pe ecran în care trebuie să încapă traseul, în pixeli. */
export interface Loc3d { latime: number; inaltime: number; sus: number; jos: number; stanga: number; dreapta: number }
export interface Vedere { lon: number; lat: number; zoom: number }

const M_GRAD = 111320, OCOL = 40075016;
/**
 * De unde privim ca tot traseul să se vadă pe relief. MapLibre știe să încadreze doar o hartă plată: înclinată, partea
 * dinspre tine ar ieși din ecran, iar înălțimile ar muta traseul în sus.
 * `sol`: altitudinea din mijlocul ecranului, pe care se sprijină camera; `inaltare`: de câte ori sunt munții mai înalți.
 */
export function cadru3d(p: readonly Punct[], e: Loc3d, o: { rotire: number; inclinare: number; inaltare: number; sol: number; de?: Vedere; zoomMaxim?: number }): Vedere {
  const pas = Math.max(1, Math.floor(p.length / 300)), l = p.filter((_, i) => i % pas === 0 || i === p.length - 1);
  const lat0 = l.reduce((s, q) => s + q.lat, 0) / l.length, lon0 = l.reduce((s, q) => s + q.lon, 0) / l.length, cos = Math.cos((lat0 * Math.PI) / 180);
  const b = (o.rotire * Math.PI) / 180, t = (o.inclinare * Math.PI) / 180, sb = Math.sin(b), cb = Math.cos(b), st = Math.sin(t), ct = Math.cos(t);
  // La câmpul vizual din MapLibre (36,87°), camera stă la o dată și jumătate înălțimea ecranului.
  const D = 1.5 * e.inaltime, q = l.map((r) => {
    const x = (r.lon - lon0) * M_GRAD * cos, y = (r.lat - lat0) * M_GRAD;
    return { u: x * cb - y * sb, v: x * sb + y * cb, w: ((Number.isFinite(r.ele) ? r.ele : o.sol) - o.sol) * o.inaltare };
  });
  const maxim = o.zoomMaxim ?? 14.5, scara = (z: number) => (512 * 2 ** z) / (OCOL * cos);
  let u0 = 0, v0 = 0, zoom = o.de?.zoom ?? 9;
  if (o.de) { const x = (o.de.lon - lon0) * M_GRAD * cos, y = (o.de.lat - lat0) * M_GRAD; u0 = x * cb - y * sb; v0 = x * sb + y * cb; }
  const lat_ = e.latime - e.stanga - e.dreapta, inalt = e.inaltime - e.sus - e.jos, cx = (e.stanga - e.dreapta) / 2, cy = (e.jos - e.sus) / 2;
  for (let i = 0; i < 80; i++) {
    const s = scara(zoom);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const r of q) {
      const v = (r.v - v0) * s, w = r.w * s, k = D / Math.max(D * 0.15, D + v * st - w * ct);
      const x = (r.u - u0) * s * k, y = (v * ct + w * st) * k;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    u0 += (0.6 * ((x0 + x1) / 2 - cx)) / s; v0 += (0.6 * ((y0 + y1) / 2 - cy)) / s;
    zoom = Math.min(maxim, zoom + 0.5 * Math.log2(Math.min(lat_ / Math.max(1, x1 - x0), inalt / Math.max(1, y1 - y0))));
  }
  return { lon: lon0 + (u0 * cb + v0 * sb) / (M_GRAD * cos), lat: lat0 + (v0 * cb - u0 * sb) / M_GRAD, zoom };
}
