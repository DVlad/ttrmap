// Linia unui traseu, scrisă scurt pentru lista hărții (3d.json). Rămân doar colțurile: între ele, punctele vin la distanțe egale, deci aplicația
// le reface pe toate (`desfa` din proba-offline/src/plimbari.ts), la cel mult `ABATERE` metri de locul lor. Zece trasee: 15 KB în loc de 220.
const CIFRE = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_", ABATERE = 0.5;

/** Colțurile păstrate: tot punctul cel mai depărtat de linia dreaptă dintre vecini, până când niciunul nu mai e departe. */
function colturi(l) {
  const ky = 111320, kx = ky * Math.cos((l[0][1] * Math.PI) / 180), da = new Set([0, l.length - 1]), rest = [[0, l.length - 1]];
  while (rest.length) {
    const [a, b] = rest.pop(); let max = ABATERE, care = -1;
    for (let i = a + 1; i < b; i++) { const t = (i - a) / (b - a), d = Math.hypot((l[a][0] + (l[b][0] - l[a][0]) * t - l[i][0]) * kx, (l[a][1] + (l[b][1] - l[a][1]) * t - l[i][1]) * ky); if (d > max) { max = d; care = i; } }
    if (care > 0) { da.add(care); rest.push([a, care], [care, b]); }
  }
  return [...da].sort((a, b) => a - b);
}
/** Fiecare colț: al câtelea punct e, lon și lat în milionimi de grad, ca diferență față de colțul dinainte, cu semnul în ultimul bit, în cifre de câte 5 biți. */
export function strange(linie) {
  let t = "", de = [0, 0, 0];
  for (const i of colturi(linie)) {
    const c = [i, Math.round(linie[i][0] * 1e6), Math.round(linie[i][1] * 1e6)];
    c.forEach((x, k) => { const d = x - de[k]; let n = d < 0 ? -2 * d - 1 : 2 * d; do { t += CIFRE[(n % 32) + (n > 31 ? 32 : 0)]; n = Math.floor(n / 32); } while (n); });
    de = c;
  }
  return t;
}
