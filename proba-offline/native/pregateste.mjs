// Rulează după `npx cap add android`: pune codul nativ, permisiunile și semnătura probei în proiectul generat.
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";

const rad = new URL("../", import.meta.url);
const cale = (p) => new URL(p, rad);
for (const n of ["Apropiere", "Descarcare", "DescarcarePlugin", "MainActivity", "NavigatiePlugin", "NavigatieService", "Urmarire"])
  copyFileSync(cale(`native/${n}.java`), cale(`android/app/src/main/java/com/ttr/map/proba/${n}.java`));

function schimba(p, semn, de, cu) {
  const t = readFileSync(cale(p), "utf8");
  if (t.includes(semn)) return;
  const nou = t.replace(de, cu);
  if (nou === t) throw new Error(`${p}: nu găsesc locul de schimbat`);
  writeFileSync(cale(p), nou);
}
for (const n of ["ACCESS_NETWORK_STATE", "ACCESS_COARSE_LOCATION", "ACCESS_FINE_LOCATION", "FOREGROUND_SERVICE", "FOREGROUND_SERVICE_LOCATION", "POST_NOTIFICATIONS", "WAKE_LOCK", "VIBRATE"])
  schimba("android/app/src/main/AndroidManifest.xml", `permission.${n}"`, "</manifest>", `    <uses-permission android:name="android.permission.${n}" />\n</manifest>`);
// Serverul de hărți de acasă n-are https. Descarcare.java lasă http doar către adrese din rețeaua locală.
schimba("android/app/src/main/AndroidManifest.xml", "usesCleartextTraffic", "    <application\n", `    <application\n        android:usesCleartextTraffic="true"\n`);
schimba("android/app/src/main/AndroidManifest.xml", "NavigatieService", "    </application>",
  `        <service android:name=".NavigatieService" android:exported="false" android:foregroundServiceType="location" />\n    </application>`);
const VERSIUNE = "versionCode 7";
schimba("android/app/build.gradle", VERSIUNE, /versionCode \d+/, VERSIUNE);
// Build release, semnat cu cheia de debug: e doar o probă, nu ajunge în magazin.
schimba("android/app/build.gradle", "signingConfig signingConfigs.debug", "        release {\n", "        release {\n            signingConfig signingConfigs.debug\n");
