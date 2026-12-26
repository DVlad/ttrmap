// Lucrătorul: construiește bucățile de lume pe alt fir, ca mersul să nu sacadeze. Pornește după ce primește traseul (vezi flux.ts).
import { FAC, type Fel } from "./felii";

const fir = self as unknown as { onmessage: (e: MessageEvent) => void; postMessage: (m: unknown, t: Transferable[]) => void };
const bufere = (v: unknown, o: ArrayBuffer[] = []): ArrayBuffer[] => { if (ArrayBuffer.isView(v)) o.push(v.buffer as ArrayBuffer); else if (v && typeof v === "object") Object.values(v).forEach((x) => bufere(x, o)); return o; };
fir.onmessage = (e) => { const { nr, fel, a } = e.data as { nr: number; fel: Fel; a: never[] }, r = (FAC[fel] as (...a: never[]) => unknown)(...a); fir.postMessage({ nr, r }, bufere(r)); };
fir.postMessage({ nr: -1 }, []);
