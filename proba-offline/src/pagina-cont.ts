import "./stil.css";
import "./tema";
import { toateIesirile } from "./an";
import { adresaIntrarii, dinIntoarcere, euIn, iesiDinCont, intreabaIntrarea, istoricul, raspundeIstoricul, sincronizeazaIstoricul, terminaIntrarea, tineMinteEu, uitaContul } from "./cont";
import { trimiteRaspunsul } from "./iesire";
import { cuCer } from "./ui";
import { contulHtml, istoricHtml, sigur } from "./istoric";

// Istoricul în browser, pentru iPhone și calculator. Tot aici se întoarce omul din TTR.
const $ = (s: string) => document.querySelector<HTMLElement>(s)!;
const radacina = new URL(".", document.baseURI).href.replace(/\/$/, "");
const motiv = (e: unknown) => (e instanceof TypeError || (e as Error).name === "TimeoutError" ? "Nu ajung la server. Încearcă din nou." : (e as Error).message);
let ceas = 0;
function mesaj(t: string) { const e = $("#mesaj"); e.textContent = t; e.hidden = false; clearTimeout(ceas); ceas = window.setTimeout(() => { e.hidden = true; }, 7000); }
const arata = () => { $("#jos").innerHTML = `${cuCer("Istoricul meu", "<p>Ieșirile de grup la care ai fost.</p>")}<div style="padding-top:20px">${istoricHtml(toateIesirile(istoricul(), [], []), (id) => !!euIn(id)?.secret)}${contulHtml()}</div><p><a href="./">Harta</a></p>`; };
const ia = async () => { await intreabaIntrarea(radacina); return sincronizeazaIstoricul(radacina).then(arata, (e: unknown) => { arata(); mesaj(motiv(e)); }); };

/** Și organizatorul află, dacă am răspuns din browserul ăsta. */
async function fost(id: string, da: boolean) {
  raspundeIstoricul(id, da); arata();
  const eu = euIn(id);
  if (eu?.secret && eu.ce) {
    const nou = { ...eu, fost: da, nr: Math.max(Date.now(), eu.nr + 1) };
    // 404: ieșirea nu mai e pe server.
    if ((await trimiteRaspunsul(radacina, eu.secret, nou, { nume: eu.nume, ce: eu.ce, fost: da }).catch(() => null))?.ok) tineMinteEu(id, nou);
  }
  await ia();
}
const fapte: Record<string, (v: string) => unknown> = {
  amFost: (v) => fost(v, true), nuAmFost: (v) => fost(v, false),
  uitaIesirea: async (v) => { raspundeIstoricul(v, false); arata(); await ia(); },
  iesire: (v) => { location.href = `./iesire.html#${euIn(v)!.secret}`; },
  intraCuTtr: async () => { location.href = await adresaIntrarii("web"); },
  iesiDinCont: async () => { await iesiDinCont(radacina); arata(); },
  uitaContul: async () => { await uitaContul(radacina); arata(); mesaj("Am șters istoricul din cont."); },
};
document.addEventListener("click", (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>("[data-f]");
  if (b && sigur(b)) Promise.resolve(fapte[b.dataset.f!]?.(b.dataset.v ?? "")).catch((x: unknown) => mesaj(motiv(x)));
});

async function porneste() {
  const b = dinIntoarcere(location.href);
  if (!b) { arata(); await ia(); return; }
  // Biletul nu rămâne în istoricul browserului.
  history.replaceState(null, "", location.pathname);
  try {
    const { inapoi } = await terminaIntrarea(radacina, b);
    if (inapoi) { await sincronizeazaIstoricul(radacina).catch(() => {}); location.replace(inapoi); return; }
    await ia();
  } catch (e) { arata(); mesaj(motiv(e)); }
}
window.addEventListener("hashchange", () => { if (dinIntoarcere(location.href)) location.reload(); });
void porneste();
