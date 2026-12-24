import { Capacitor, SystemBars, SystemBarsStyle } from "@capacitor/core";

/** Ca în TTR: ce a ales omul, altfel tema telefonului. */
export type Tema = "auto" | "noapte" | "zi";
const deZi = matchMedia("(prefers-color-scheme: light)");
let aleasa: Tema = "auto", peCer = false, peHarta = true;
const eZi = () => aleasa === "zi" || (aleasa === "auto" && deZi.matches);
/** Ora și bateria telefonului: albe pe cer și pe tema închisă, negre pe hartă, care e mereu deschisă la culoare. */
function bara() {
  if (!Capacitor.isNativePlatform()) return;
  const alb = peCer || (!peHarta && !eZi());
  void SystemBars.setStyle({ style: alb ? SystemBarsStyle.Dark : SystemBarsStyle.Light }).catch(() => {});
}
export function puneTema(t: Tema) { aleasa = t; document.documentElement.dataset.tema = eZi() ? "zi" : "noapte"; bara(); }
export function subBara(cer: boolean, harta: boolean) { if (cer !== peCer || harta !== peHarta) { peCer = cer; peHarta = harta; bara(); } }
deZi.addEventListener("change", () => puneTema(aleasa));
puneTema("auto");
