# Probă offline

O aplicație mică de Android pentru munte, complet fără rețea: harta masivelor alese, crearea de trasee pe poteci,
raport cu elevație și navigare pe traseu cu ecranul stins. E separată de aplicația de hartă.

| Unde | Ce face |
| --- | --- |
| `src/graf.ts` | calculează traseul pe telefon (A* pe rețeaua din `date/graf.py`) |
| `src/raport.ts`, `src/profil.ts` | urcare, coborâre, pante, timp (DIN 33466), profil |
| `src/urmarire.ts` și `native/Urmarire.java` | unde ești pe traseu; **aceeași regulă în două limbi, se schimbă împreună** |
| `native/NavigatieService.java` | GPS, urmă și alarmă cu ecranul stins |
| `src/evenimente.ts` și `native/Apropiere.java` | evenimente raportate și avertizarea de apropiere; **și aici regula e în două limbi** |
| `src/descarcare.ts`, `native/Descarcare.java`, `server/harti.mjs` | descărcarea masivelor și serverul de unde vin |
| `src/marcaje.ts`, `date/marcaje.py` | marcajele turistice, din relațiile OSM: pe hartă, în raport și în navigare |
| `src/marcate.ts`, `date/linie.py`, `date/sens.py` | traseele marcate gata de mers: bucățile legate, sensul după nume, căutarea |
| `src/main.ts` | ecranele |

Aplicația vine doar cu harta țării la zoom mic (4,2 MB). Masivele se descarcă din „Hărți”, câte unul (7-19 MB): bază, relief,
rețeaua de poteci, marcaje și trasee. Descărcarea o face codul nativ, direct pe disc: continuă de unde a rămas, verifică amprenta
și abia apoi pune fișierul la locul lui. Un masiv nou înseamnă un rând în `date/masive.json` și o rulare `date/fa.sh`.
„Pornește testul”, din Setări, plimbă harta prin cinci locuri din Făgăraș și măsoară cadrele, citirile și așteptarea.

| Ce comparăm | Variante |
| --- | --- |
| Citirea fișierului | prin punte (`Filesystem.readFile`, base64) sau directă (`native/MainActivity.java`) |
| Curbele de nivel | calculate pe telefon din relief, sau oprite |

## Serverul de hărți

Pe calculator, în aceeași rețea cu telefonul. Cere doar Node 22:

```sh
node server/harti.mjs     # sau server/porneste.bat, pe Windows
```

Arată adresa de scris în aplicație, la „Hărți”. Dă fișierele din `harti/`, care nu sunt în repo: ia dosarul din `server-harti.zip`
sau fă-l din nou (mai jos). Aplicația acceptă http doar către adrese din rețeaua locală; un server de pe internet are nevoie de https.

## Pornire pe calculator

`public/pachete` (harta țării și catalogul) vine tot din `server-harti.zip`, dosarul `pentru-cod`.

```sh
npm ci
npm run dev     # http://localhost:5173, cu hărțile din harti/
npm test
```

În browser merg toate ecranele. Navigarea o încerci cu „Simulează”; serviciul nativ, cu ecranul stins, există doar pe telefon.

## Hărțile

```sh
date/fa.sh AAAALLZZ dosar-dem AALLZZ AAAA-LL-ZZ.N   # ce cere și ce face scrie la începutul lui
```

## Aplicația de Android

Cere Java 21 și Android SDK 36.

```sh
npm run build
npx cap add android             # doar prima dată
npx cap sync android
node native/pregateste.mjs
cd android && ./gradlew assembleRelease
```

## Ce lipsește

- **Serverul pentru evenimente.** Raportările rămân pe telefon, marcate `trimis: false`.
- **Trasee marcate întrerupte.** Unde OSM are goluri sau traseul iese din masiv, apare doar partea cea mai lungă, cu mențiune.
- **Drumuri între masive.** Fiecare masiv are rețeaua lui; între ele traseul e linie dreaptă.
- **iOS** și consumul de baterie.
