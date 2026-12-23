# Probă offline

O aplicație mică de Android pentru munte, complet fără rețea: harta unui masiv, crearea de trasee pe poteci,
raport cu elevație și navigare pe traseu cu ecranul stins. E separată de aplicația de hartă.

| Unde | Ce face |
| --- | --- |
| `src/graf.ts` | calculează traseul pe telefon (A* pe rețeaua din `date/graf.py`) |
| `src/raport.ts`, `src/profil.ts` | urcare, coborâre, pante, timp (DIN 33466), profil |
| `src/urmarire.ts` și `native/Urmarire.java` | unde ești pe traseu; **aceeași regulă în două limbi, se schimbă împreună** |
| `native/NavigatieService.java` | GPS, urmă și alarmă cu ecranul stins |
| `src/evenimente.ts` și `native/Apropiere.java` | evenimente raportate și avertizarea de apropiere; **și aici regula e în două limbi** |
| `src/main.ts` | ecranele |

Aplicația conține Făgărașul (bază 9,2 MB, relief 5,7 MB, rețeaua de poteci 2,5 MB). La prima pornire îl scrie în memoria permanentă
a telefonului, îl verifică și apoi citește doar de acolo. „Pornește testul”, din Setări, plimbă harta prin cinci locuri
și măsoară cadrele, citirile și așteptarea.

| Ce comparăm | Variante |
| --- | --- |
| Citirea fișierului | prin punte (`Filesystem.readFile`, base64) sau directă (`native/MainActivity.java`) |
| Curbele de nivel | calculate pe telefon din relief, sau oprite |

## Construire

Cere Node 22, Java 21, Android SDK 36 și [`pmtiles`](https://github.com/protomaps/go-pmtiles).

```sh
npm ci
mkdir -p public/pachete
pmtiles extract https://build.protomaps.com/AAAALLZZ.pmtiles public/pachete/fagaras-harta.pmtiles --bbox=24.2,45.3,25.0,45.75 --maxzoom=14
# tile-urile Copernicus GLO-30 N45 E024 și E025; cere rasterio, mercantile, pillow, pmtiles
python date/teren.py --bbox 24.2,45.3,25.0,45.75 --out public/pachete/fagaras-relief.pmtiles E024.tif E025.tif
pmtiles extract https://build.protomaps.com/AAAALLZZ.pmtiles fagaras-z15.pmtiles --bbox=24.2,45.3,25.0,45.75 --maxzoom=15
python date/graf.py --tiles fagaras-z15.pmtiles --out public/pachete/fagaras-graf.bin E024.tif E025.tif   # cere și shapely, mapbox-vector-tile
node date/manifest.mjs
npm test
npm run build
npx cap add android
node native/pregateste.mjs
cd android && ./gradlew assembleRelease
```

## Ce lipsește

- **Serverul pentru evenimente.** Raportările rămân pe telefon, marcate `trimis: false`.
- **Marcajele turistice.** Baza Protomaps are potecile, dar nu și relațiile `osmc:symbol`. `date/Harta.java`
  este profilul Planetiler care le scoate dintr-un extract OSM; e rulat doar pe date sintetice.
- **iOS**, descărcarea reală de pe server și consumul de baterie.
