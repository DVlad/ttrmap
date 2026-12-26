# Proba 3D: Jepii Mici, primii 500 m

O pagină de sine stătătoare, separată de aplicația hărții. Cam 1 MB, 0,4 MB comprimat, cu tot cu motorul 3D.

- `date/bake.py` face `date/jepii.json`: relief Copernicus GLO-30, traseul din OpenStreetMap (pachetul Bucegi), arborii din harta coroanelor Meta/WRI, culorile din Sentinel-2. Citește și scrie în `/tmp/w`: `pachete/` din `pachete.zip`, `dem.npz` și `chm.npz` (decupaje ale rasterelor).
- `src/reteta.ts` e ce s-a văzut în video, pe metri: felul potecii, lanțuri, stânci, marcaje. Un traseu nou înseamnă alte date și altă rețetă. Doi pereți sunt în `src/teren.ts` (`PERETI`).
- Arborii, iarba și forma pietrelor vin din DVlad/builder, la construire: `node construieste.mjs <builder/frontend> <dosar cu three și esbuild> <iesire.html>`.

Hăurile de sub zonele cu lanț sunt în `HAURI` (rețetă), tăiate în relief de `haul` din `src/teren.ts`; acolo privirea alunecă singură spre vale.

Zonele periculoase de pe profil sunt `PERICULOASE` (rețetă): lanț sau hău lângă potecă, văzute în video.

Aproximări: relieful are 30 m pe punct; tot ce e mai mic e inventat sau pus din ochi după video. Nu e pentru navigat.
