// Rulează după `npx cap add android`: pune codul nativ, permisiunile și semnătura probei în proiectul generat.
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";

const rad = new URL("../", import.meta.url);
const cale = (p) => new URL(p, rad);
for (const n of ["Apropiere", "Descarcare", "DescarcarePlugin", "Distribuire", "FisierePlugin", "Indicatii", "MainActivity", "NavigatiePlugin", "NavigatieService", "Paza", "Urmarire"])
  copyFileSync(cale(`native/${n}.java`), cale(`android/app/src/main/java/com/ttr/map/proba/${n}.java`));

function schimba(p, semn, de, cu) {
  const t = readFileSync(cale(p), "utf8");
  if (t.includes(semn)) return;
  const nou = t.replace(de, cu);
  if (nou === t) throw new Error(`${p}: nu găsesc locul de schimbat`);
  writeFileSync(cale(p), nou);
}
for (const n of ["ACCESS_NETWORK_STATE", "ACCESS_COARSE_LOCATION", "ACCESS_FINE_LOCATION", "FOREGROUND_SERVICE", "FOREGROUND_SERVICE_LOCATION", "POST_NOTIFICATIONS", "WAKE_LOCK", "VIBRATE", "REQUEST_IGNORE_BATTERY_OPTIMIZATIONS"])
  schimba("android/app/src/main/AndroidManifest.xml", `permission.${n}"`, "</manifest>", `    <uses-permission android:name="android.permission.${n}" />\n</manifest>`);
schimba("android/app/src/main/AndroidManifest.xml", "NavigatieService", "    </application>",
  `        <service android:name=".NavigatieService" android:exported="false" android:foregroundServiceType="location" />\n    </application>`);
// „Deschide cu” și „Trimite” dintr-un mesaj sau din Fișiere. Multe aplicații nu cunosc tipul GPX și îl dau ca XML sau ca fișier oarecare.
const TIPURI = ["application/gpx+xml", "application/gpx", "application/xml", "text/xml", "application/octet-stream"].map((t) => `<data android:mimeType="${t}" />`).join("");
schimba("android/app/src/main/AndroidManifest.xml", "application/gpx+xml", "        </activity>",
  `            <intent-filter android:label="Hartă: adaugă traseul"><action android:name="android.intent.action.VIEW" /><category android:name="android.intent.category.DEFAULT" /><data android:scheme="content" />${TIPURI}</intent-filter>
            <intent-filter android:label="Hartă: adaugă traseul"><action android:name="android.intent.action.SEND" /><category android:name="android.intent.category.DEFAULT" />${TIPURI}</intent-filter>\n        </activity>`);
// „Deschide în aplicație” din pagina unei ieșiri de grup (iesire.html).
schimba("android/app/src/main/AndroidManifest.xml", "ttrharta", "        </activity>",
  `            <intent-filter><action android:name="android.intent.action.VIEW" /><category android:name="android.intent.category.DEFAULT" /><category android:name="android.intent.category.BROWSABLE" /><data android:scheme="ttrharta" android:host="iesire" /></intent-filter>\n        </activity>`);
// Întoarcerea din TTR, după „Intră cu TTR”.
schimba("android/app/src/main/AndroidManifest.xml", `android:host="cont"`, "        </activity>",
  `            <intent-filter><action android:name="android.intent.action.VIEW" /><category android:name="android.intent.category.DEFAULT" /><category android:name="android.intent.category.BROWSABLE" /><data android:scheme="ttrharta" android:host="cont" /></intent-filter>\n        </activity>`);
// Fără asta, de la Android 11 încolo aplicația nu vede vocea telefonului.
schimba("android/app/src/main/AndroidManifest.xml", "TTS_SERVICE", "</manifest>",
  `    <queries><intent><action android:name="android.intent.action.TTS_SERVICE" /></intent></queries>\n</manifest>`);
const VERSIUNE = "versionCode 24";
schimba("android/app/build.gradle", VERSIUNE, /versionCode \d+/, VERSIUNE);
// Build release, semnat cu cheia de debug: e doar o probă, nu ajunge în magazin.
schimba("android/app/build.gradle", "signingConfig signingConfigs.debug", "        release {\n", "        release {\n            signingConfig signingConfigs.debug\n");
