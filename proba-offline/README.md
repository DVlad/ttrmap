# Probă offline

O aplicație mică de Android care răspunde la o singură întrebare: **merge bine harta unui masiv, fără
nicio rețea, pe un telefon obișnuit?** E separată de aplicația de hartă și se șterge fără urmări.

Aplicația conține Făgărașul (bază 9,2 MB, relief 5,7 MB). La prima pornire îl scrie în memoria permanentă
a telefonului, îl verifică și apoi citește doar de acolo. „Pornește testul” plimbă harta prin cinci locuri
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
node date/manifest.mjs
npm run build
npx cap add android
node native/pregateste.mjs
cd android && ./gradlew assembleRelease
```

## Ce lipsește

- **Marcajele turistice.** Baza Protomaps are potecile, dar nu și relațiile `osmc:symbol`. `date/Harta.java`
  este profilul Planetiler care le scoate dintr-un extract OSM; e rulat doar pe date sintetice.
- **iOS**, descărcarea reală de pe server și consumul de baterie.
