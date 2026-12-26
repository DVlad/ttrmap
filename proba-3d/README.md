# Plimbări 3D

Bucăți de traseu real, mers la firul ierbii. Prima e Jepii Mici, 500 m de la Cabana Caraiman spre Bușteni. Din același cod ies două lucruri:

```sh
node construieste.mjs <builder/frontend> <dosar cu three și esbuild> --aplicatie                       # în ../proba-offline
node construieste.mjs <builder/frontend> <dosar cu three și esbuild> --pagina jepii-mici iesire.html    # o pagină de sine stătătoare
```

Cu `--aplicatie` scrie `../proba-offline/public/plimbare/` (pagina, motorul, un fișier de date pe traseu; nu intră în repo) și `../proba-offline/src/plimbari.json` (lista pe care o citește harta: linia, zonele periculoase, textele; intră în repo). Arborii, iarba și forma pietrelor vin din DVlad/builder, care e privat: de aceea motorul construit nu se pune aici.

- `src/trasee/<id>.ts`: ce s-a văzut în video, pe metri: felul potecii, lanțuri, hăuri, pereți, stânci, marcaje, zone periculoase. Tipurile sunt în `src/reteta.ts`.
- `date/<id>.json`, făcut de `date/bake.py`: relief Copernicus GLO-30, traseul din OpenStreetMap (pachetul Bucegi), arborii din harta coroanelor Meta/WRI, culorile din Sentinel-2. Citește și scrie în `/tmp/w`: `pachete/` din `pachete.zip`, `dem.npz` și `chm.npz` (decupaje ale rasterelor).
- Un traseu nou înseamnă un fișier în `src/trasee/`, unul în `date/` și încă o construire cu `--aplicatie`.

Hăurile de sub zonele cu lanț sunt tăiate în relief de `haul` din `src/teren.ts`; acolo privirea alunecă singură spre vale.

## Pagina și harta

Harta deschide pagina într-un cadru, cu `?harta&traseu=<id>&la=<metru>`, și vorbesc prin `postMessage`, doar între ele și doar de pe aceeași adresă:

- pagina spune `loc` (metrul, longitudinea, latitudinea, încotro te uiți), `gata`, `harta` (butonul „Harta”) și `inchide`;
- harta spune `mergi` (la un metru), `harta` (e la vedere sau nu) și `pauza`.

Aproximări: relieful are 30 m pe punct; tot ce e mai mic e inventat sau pus din ochi după video. Nu e pentru navigat.
