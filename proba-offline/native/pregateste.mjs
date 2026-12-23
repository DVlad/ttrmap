// Rulează după `npx cap add android`: pune codul nativ, permisiunile și semnătura probei în proiectul generat.
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";

const rad = new URL("../", import.meta.url);
const cale = (p) => new URL(p, rad);
copyFileSync(cale("native/MainActivity.java"), cale("android/app/src/main/java/com/ttr/map/proba/MainActivity.java"));

function schimba(p, semn, de, cu) {
  const t = readFileSync(cale(p), "utf8");
  if (t.includes(semn)) return;
  if (!t.includes(de)) throw new Error(`${p}: nu găsesc locul de schimbat`);
  writeFileSync(cale(p), t.replace(de, cu));
}
schimba("android/app/src/main/AndroidManifest.xml", "ACCESS_FINE_LOCATION", "</manifest>",
  ["ACCESS_NETWORK_STATE", "ACCESS_COARSE_LOCATION", "ACCESS_FINE_LOCATION"]
    .map((n) => `    <uses-permission android:name="android.permission.${n}" />\n`).join("") + "</manifest>");
// Build release, semnat cu cheia de debug: e doar o probă, nu ajunge în magazin.
schimba("android/app/build.gradle", "signingConfig signingConfigs.debug", "        release {\n", "        release {\n            signingConfig signingConfigs.debug\n");
