// Hornurile: văi adânci, în V, care pornesc de lângă potecă, între doi pereți; și zidurile de stâncă de-a lungul potecii.
// Aici e doar relieful (fără three, merge și în lucrător): tăietura, umerii de deasupra și ce e pe fund. Pereții se desenează în pereti.ts.
import { type Reteta, reteta } from "./reteta";
import { langa, lerp, punct, smooth, zgomot } from "./teren";

/** Un perete de stâncă, din punct în punct: piciorul, direcția spre munte, cota buzei și cât iese buza în afară. */
export interface Zid { p: { x: number; z: number; nx: number; nz: number; sus: number; buza: number }[]; x0: number; x1: number; z0: number; z1: number; /** de unde începe panta de pe relief și unde e sus, în metri de la picior: stâncă desenată o acoperă */ a: number; b: number; fel: "calcar" | "conglomerat"; pas: number; k: number }
export interface Horn { x: number; z: number; y: number; ax: number; az: number; fund: [number, number][]; lung: number; ziduri: Zid[]; zapada: [number, number, number, number, number][]; jnepeni: { x: number; z: number; h: number }[]; k: number }
type Colt = [x: number, z: number, sus: number, buza: number];

/** Curbă rotundă prin puncte, din `pas` în `pas` metri; `parte` = pe ce parte a mersului e stânca (+1 = la stânga). */
function zid(c: Colt[], parte: 1 | -1, pas: number, a: number, b: number, fel: Zid["fel"], k: number): Zid {
  const des: Colt[] = [];
  for (let i = 0; i < c.length - 1; i++) {
    const p = c[Math.max(0, i - 1)]!, q = c[i]!, r = c[i + 1]!, w = c[Math.min(c.length - 1, i + 2)]!, n = Math.max(1, Math.ceil(Math.hypot(r[0] - q[0], r[1] - q[1]) / pas));
    for (let j = 0; j < n + (i === c.length - 2 ? 1 : 0); j++) { const t = j / n, f = (e: 0 | 1) => q[e] + 0.5 * t * (r[e] - p[e] + t * (2 * p[e] - 5 * q[e] + 4 * r[e] - w[e] + t * (3 * (q[e] - r[e]) + w[e] - p[e]))), s = t * t * (3 - 2 * t); des.push([f(0), f(1), lerp(q[2], r[2], s), lerp(q[3], r[3], s)]); }
  }
  const p = des.map((q, i) => { const u = des[Math.max(0, i - 2)]!, v = des[Math.min(des.length - 1, i + 2)]!, l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1; return { x: q[0], z: q[1], nx: ((v[1] - u[1]) / l) * parte, nz: (-(v[0] - u[0]) / l) * parte, sus: q[2], buza: q[3] }; });
  const M = 24; return { p, a, b, fel, pas, k, x0: Math.min(...p.map((q) => q.x)) - M, x1: Math.max(...p.map((q) => q.x)) + M, z0: Math.min(...p.map((q) => q.z)) - M, z1: Math.max(...p.map((q) => q.z)) + M };
}

let gata: { hornuri: Horn[]; ziduri: Zid[] } | null = null;
/** Hornurile și zidurile din rețetă, în metrii scenei (o singură dată). */
export function hornurile() {
  if (gata) return gata;
  const hornuri = (reteta.hornuri ?? []).map((h, k): Horn => {
    const o = langa(h.s, h.lateral), p = o.p, m = Math.sign(h.lateral) * p.sus, c = Math.cos(h.spre), s = Math.sin(h.spre);
    // axa: de-a curmezișul potecii, spre partea hornului, întoarsă cu `spre` înainte; `b` = la dreapta celui care se uită în horn
    const ax = m * p.tz * c + p.tx * s, az = -m * p.tx * c + p.tz * s, bx = -az, bz = ax, colt = (l: NonNullable<Reteta["hornuri"]>[number]["stanga"]): Colt[] => l.map(([t, w, sus, buza = 0]) => [o.x + ax * t + bx * w, o.z + az * t + bz * w, p.y + sus, buza]);
    return { x: o.x, z: o.z, y: p.y, ax, az, fund: h.fund, lung: h.fund.at(-1)![0], ziduri: [zid(colt(h.stanga), 1, 0.36, 1.3, 3.3, "calcar", k * 2 + 1), zid(colt(h.dreapta), -1, 0.36, 1.3, 3.3, "calcar", k * 2 + 2)], zapada: h.zapada ?? [], jnepeni: (h.jnepeni ?? []).map(([t, w, inalt]) => ({ x: o.x + ax * t + bx * w, z: o.z + az * t + bz * w, h: inalt })), k };
  });
  const ziduri = (reteta.ziduri ?? []).map(({ fel, puncte }, k) => zid(puncte.map(([s, l, sus, buza = 0]): Colt => { const q = langa(s, l); return [q.x, q.z, q.p.y + sus, buza]; }), (Math.sign(puncte[0]![1]) * punct(puncte[0]![0]).sus) as 1 | -1, 0.09, 0.5, 1.7, fel, 50 + k));
  return (gata = { hornuri, ziduri });
}

/** Unde e locul față de un perete: `e` = metri în munte de la picior (− = în față), cota buzei și cât mai ține peretele la capete. */
function fata(q: Zid, x: number, z: number): { e: number; sus: number; tine: number } | null {
  if (x < q.x0 || x > q.x1 || z < q.z0 || z > q.z1) return null;
  let d2 = 1e9, o = 0, sus = 0, tot = 0; for (let i = 0; i < q.p.length; i++) { const c = q.p[i]!, e = (c.x - x) ** 2 + (c.z - z) ** 2, w = 1 / (e + 1.5) ** 2; sus += w * c.sus; tot += w; if (e < d2) { d2 = e; o = i; } } // cota buzei e o medie a celor din jur, ca umărul să nu se rupă la cotituri
  const c = q.p[o]!, rx = x - c.x, rz = z - c.z, e = rx * c.nx + rz * c.nz, capat = o === 0 || o === q.p.length - 1 ? Math.abs(rx * c.nz - rz * c.nx) : 0;
  return { e, sus: sus / tot, tine: 1 - smooth(0.5, 5, capat) };
}
const pe = (l: [number, number][], t: number) => { let i = 1; while (i < l.length - 1 && t > l[i]![0]) i++; const a = l[i - 1]!, b = l[i]!; return a[1] + ((b[1] - a[1]) * (t - a[0])) / (b[0] - a[0]); };

export interface Taiat { y: number; sta: number; albie: number; zapada: number; /** cât din ce era pe jos înainte (stâncă, calcar la zi) nu se mai vede: 0–1 */ k: number }
/** Relieful după tăierea hornurilor și a zidurilor; null unde nu ating locul. `d` = metri până la potecă, `yp` = cota ei acolo. */
export function taiat(x: number, z: number, y0: number, d: number, yp: number): Taiat | null {
  const { hornuri, ziduri } = hornurile(), poteca = smooth(1.3, 4, d); let y = y0, sta = 0, albie = 0, zapada = 0, k = 0, atins = false;
  /** În spatele peretelui rămâne umărul lui, la cota buzei, nu tăietura. */
  const spate = (q: Zid, natural: number, tare: number) => {
    const f = fata(q, x, z); if (!f || f.e <= q.a || f.tine <= 0) return;
    const s = smooth(q.a, q.b, f.e) * f.tine, inalt = smooth(1.4, 3.4, f.sus - y); y = lerp(y, natural + (f.sus - natural) * (1 - smooth(q.b, q.b + 17, f.e)) * f.tine * tare, s); sta *= 1 - s; albie *= 1 - s; zapada *= 1 - s; k = Math.max(k, s * (1 - smooth(q.b + 1, q.b + 6, f.e)));
    sta = Math.max(sta, smooth(q.a - 0.5, q.a, f.e) * (1 - smooth(q.b - 1, q.b - 0.2, f.e)) * f.tine * inalt); // sub stânca desenată nu crește iarbă
  };
  for (const h of hornuri) {
    const rx = x - h.x, rz = z - h.z, t = rx * h.ax + rz * h.az, w = -rx * h.az + rz * h.ax; if (t < -4 || t > h.lung || Math.abs(w) > 52) continue;
    // fundul în V, puțin șerpuit; spre capătul de jos se pierde în versant
    atins = true; const natural = y, a = Math.abs(w - 1.5 * zgomot(t * 0.13, h.k * 7.7) * smooth(4, 14, t)), m = zgomot(x * 0.4, z * 0.4), aspru = smooth(3, 9, t) * (0.55 * zgomot(x * 0.33, z * 0.33) + 0.22 * zgomot(x * 0.9, z * 0.9));
    y = lerp(y, Math.min(y, h.y + pe(h.fund, t) + 0.74 * (Math.sqrt(a * a + 2.2) - 1.48) + aspru + 40 * smooth(0.72 * h.lung, h.lung, t)), poteca);
    const taie = smooth(0.2, 1.5, natural - y), fir = smooth(4, 9, t) * (1 - smooth(1.6, 4.6, a + 1.6 * m)); let poale = 0, gros = 0;
    for (const q of h.ziduri) { const f = fata(q, x, z); if (f && f.e > -4 && f.e < 2) poale = Math.max(poale, smooth(-3.6, -0.8, f.e + m) * f.tine * smooth(3, 6.5, f.sus - y)); } // grohotișul de la piciorul pereților
    k = Math.max(k, taie); albie = Math.max(albie, taie * Math.max(fir, 0.85 * poale)); sta = Math.max(sta, taie * (1 - fir) * 0.8 * smooth(0.12, 0.4, zgomot(x * 0.21 + 3, z * 0.21) * 0.8 + 0.3 * m) * smooth(5, 10, t));
    for (const [t0, t1, w0, w1, strat] of h.zapada) { const e = Math.min(t - t0, t1 - t, w - w0, w1 - w) + 0.7 * zgomot(x * 0.35, z * 0.35) + 0.25 * zgomot(x * 1.2, z * 1.2); zapada = Math.max(zapada, smooth(-0.1, 0.35, e)); gros = Math.max(gros, strat * smooth(0, 1.6, e)); }
    y += gros; albie *= 1 - zapada; sta *= 1 - zapada; for (const q of h.ziduri) spate(q, natural, poteca * smooth(3, 16, d));
  }
  for (const q of ziduri) {
    const f = fata(q, x, z); if (!f || f.tine <= 0 || f.e < -5) continue; atins = true; const natural = y, m = zgomot(x * 0.8, z * 0.8);
    y = lerp(y, Math.min(y, yp + 0.22 * Math.max(0, d - 0.6) + 0.12 * m), f.tine * (1 - smooth(q.a, q.b, f.e))); // în fața zidului pământul e la nivelul potecii, cu puțin grohotiș la picior
    k = Math.max(k, f.tine * smooth(-1.6, 0, f.e)); albie = Math.max(albie, 0.42 * f.tine * smooth(-1, -0.2, f.e + 0.4 * m)); spate(q, natural, 1);
  }
  return atins ? { y, sta, albie, zapada, k } : null;
}
