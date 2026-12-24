import { azimut, cumulat, intre, metri, peSegment, trecePe, type Punct } from "./geo";
import { FEL, LIBER, type Rascruce, type Segment } from "./graf";
import { laDistanta } from "./raport";

/** Ce faci la o intersecție, la `la` metri de start. `parte`: -1 stânga, 1 dreapta, 0 înainte. `apoi` e următoarea, dacă vine imediat. */
export interface Indicatie { la: number; parte: -1 | 0 | 1; incotro: string; pe: string; semne: string[]; /** Unghiul săgeții de pe ecran. */ grade: number; apoi: string; lon: number; lat: number }
/** Ce primește telefonul, ca să o spună cu ecranul stins. */
export interface DeSpus { la: number; parte: number; text: string }

/** Cât privim înainte și înapoi ca să știm direcția. Mai puțin prinde zigzagul potecii, mai mult prinde curba următoare. */
const PAS = 25;
/** Intersecții la mai puțin de atât sunt una singură: OSM desenează des o răscruce din două-trei noduri. */
const LIPITE = 15;
/** Dacă a doua vine în mai puțin de atât, se spune odată cu prima. */
const APOI = 40;
/** De la cât se arată pe ecran. Telefonul o spune la 80 m și încă o dată la intersecție (native/Indicatii.java). */
export const ARATA = 300;

const intoarce = (de: number, spre: number) => ((spre - de + 540) % 360) - 180;
const mare = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
export const textul = (i: Indicatie) => `${mare(i.incotro)}${i.pe ? `, ${i.pe}` : ""}${i.apoi ? `, apoi ${i.apoi}` : ""}`;
export const deSpus = (l: readonly Indicatie[]): DeSpus[] => l.map((i) => ({ la: Math.round(i.la), parte: i.parte, text: textul(i) }));

/**
 * Intersecțiile de pe traseu unde ai putea greși drumul. Se tace unde poteca merge firesc mai departe
 * și cealaltă pleacă clar în altă parte: prea multe anunțuri ajung să nu mai fie ascultate.
 *
 * Lucrează pe forma traseului, nu pe muchiile din rețea, ca să meargă și pentru un GPX sau un traseu marcat.
 */
export function indicatii(s: Segment, rascruci: readonly Rascruce[], semneLa: (lon: number, lat: number) => string[], numeSemn: (k: string) => string): Indicatie[] {
  const p = s.puncte;
  if (p.length < 2) return [];
  const dist = cumulat(p), L = dist[dist.length - 1]!;
  const loc = (d: number) => { const i = Math.min(laDistanta(dist, Math.max(0, d)), p.length - 2), l = dist[i + 1]! - dist[i]!; return intre(p[i]!, p[i + 1]!, l ? Math.max(0, Math.min(1, (d - dist[i]!) / l)) : 0); };
  const felLa = (d: number) => s.fel[Math.min(laDistanta(dist, Math.max(0, d)), s.fel.length - 1)] ?? LIBER;

  let treceri = rascruci.flatMap((r) => trecePe(p, dist, r.punct.lon, r.punct.lat, 15).map(({ la, d }) => ({ r, la, d })));
  if (!treceri.length) return [];
  // Drumul găsit de aplicație trece exact prin noduri. Unul înregistrat trece pe lângă ele.
  const exact = treceri.map((t) => t.d).sort((a, b) => a - b)[treceri.length >> 1]! < 1, aproape = exact ? 4 : 10;
  if (exact) treceri = treceri.filter((t) => t.d < 3);
  treceri = treceri.filter((t) => t.la > LIPITE && t.la < L - LIPITE && felLa(t.la - 3) !== LIBER && felLa(t.la + 3) !== LIBER).sort((a, b) => a.la - b.la);

  /** E ramura chiar traseul? Doar bucata din jur contează: la întors, cealaltă potecă poate fi cea pe care ai urcat. */
  const eTraseul = (q: Punct, de: number, pana: number) => {
    for (let i = laDistanta(dist, Math.max(0, de)); i < p.length - 1 && dist[i]! <= pana; i++) if (peSegment(q.lon, q.lat, p[i]!, p[i + 1]!).d <= aproape) return true;
    return false;
  };
  /** Marcajele care țin și după colț, nu cele pe care doar le traversezi. */
  const semne = (a: number, b: number) => { const x = loc(a), y = loc(b), l = semneLa(y.lon, y.lat); return semneLa(x.lon, x.lat).filter((k) => l.includes(k)); };

  const o: Indicatie[] = [];
  for (let i = 0; i < treceri.length; ) {
    let j = i + 1;
    while (j < treceri.length && treceri[j]!.la - treceri[j - 1]!.la < LIPITE) j++;
    const grup = treceri.slice(i, j), de = grup[0]!.la, pana = grup[grup.length - 1]!.la;
    i = j;
    const A = loc(de), B = loc(pana), vii = azimut(loc(de - PAS), A), t = intoarce(vii, azimut(B, loc(pana + PAS)));
    const alte = grup.flatMap((g) => g.r.ramuri).filter((q) => !eTraseul(q.punct, de - 2 * PAS, pana + 2 * PAS)).map((q) => ({ fel: q.fel, t: intoarce(vii, azimut(q.din, q.punct)) }));
    if (!alte.length) continue;
    const m = Math.abs(t), inainte = semne(de - 15, de - 45), dupa = semne(pana + 25, pana + 60), fel = felLa(pana + 10), felVechi = felLa(de - 10);
    const greseala = alte.some((x) => Math.abs(x.t) < m + (m < 45 ? 40 : 60));
    // Drept înainte, dar marcajul sau drumul pe care veneai o ia în altă parte.
    const seSchimba = (inainte.length > 0 && !inainte.some((k) => dupa.includes(k))) || (fel !== felVechi && alte.some((x) => x.fel === felVechi && Math.abs(x.t) < 120));
    if (!greseala && !seSchimba) continue;
    let grade = m >= 30 ? Math.round(t) : 0, parte: -1 | 0 | 1 = 0, incotro = "înainte";
    const nume = (x: number) => (x < 0 ? "la stânga" : "la dreapta");
    if (m >= 165) incotro = "întoarce-te";
    else if (m >= 30) { parte = t < 0 ? -1 : 1; incotro = m < 55 ? `ușor ${nume(t)}` : m > 130 ? `strâns ${nume(t)}` : nume(t); }
    else {
      const furca = alte.filter((x) => Math.abs(x.t) < 50), st = furca.some((x) => x.t < t), dr = furca.some((x) => x.t > t);
      if (st !== dr) { parte = st ? 1 : -1; grade = parte * 25; incotro = st ? "ține dreapta" : "ține stânga"; }
    }
    const pe = dupa.length ? `pe ${dupa.slice(0, 2).map((k) => numeSemn(k).toLowerCase()).join(" și ")}` : fel === LIBER ? "" : `pe ${FEL[fel]!.toLowerCase()}${fel === 0 && inainte.length ? " fără marcaj" : ""}`;
    o.push({ la: de, parte, incotro, pe, semne: dupa.slice(0, 2), grade, apoi: "", lon: A.lon, lat: A.lat });
  }
  for (let i = 0; i < o.length - 1; i++) if (o[i + 1]!.la - o[i]!.la < APOI) o[i]!.apoi = o[i + 1]!.incotro;
  return o;
}

/** Următoarea indicație și câți metri mai sunt, sau null dacă e departe. Rămâne pe ecran încă zece metri după colț. */
export function urmatoarea(l: readonly Indicatie[], parcurs: number): { i: Indicatie; d: number } | null {
  const i = l.find((x) => x.la > parcurs - 10);
  return i && i.la - parcurs <= ARATA ? { i, d: Math.max(0, i.la - parcurs) } : null;
}

/** Celulele prin care trece traseul, ca să nu căutăm intersecții în tot masivul. */
export function langa(p: readonly Punct[]): (lon: number, lat: number) => boolean {
  const C = 0.001, c = new Set<number>(), k = (x: number, y: number) => x * 1000000 + y;
  p.forEach((q, i) => {
    const u = p[i + 1] ?? q, n = Math.ceil(metri(q.lon, q.lat, u.lon, u.lat) / 50) || 1;
    for (let j = 0; j < n; j++) { const z = intre(q, u, j / n), x = Math.floor(z.lon / C), y = Math.floor(z.lat / C); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) c.add(k(x + a, y + b)); }
  });
  return (lon, lat) => c.has(k(Math.floor(lon / C), Math.floor(lat / C)));
}
