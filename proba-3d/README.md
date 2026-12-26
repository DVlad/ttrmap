# Plimbări 3D

Trasee reale, mers la firul ierbii. Sunt trei. Două se leagă la Cabana Caraiman: Jepii Mici, de la cabană până deasupra Buștenilor (3,5 km), și Brâna Mare a Caraimanului, de la Crucea Eroilor la cabană (1,6 km). Al treilea merge pe creasta din vest, de la Refugiul Șaua Bătrâna la Refugiul Șaua Strunga (4,4 km), toamna. Din același cod ies două lucruri:

```sh
node construieste.mjs <builder/frontend> <dosar cu three și esbuild> --aplicatie                       # în ../proba-offline
node construieste.mjs - <dosar cu esbuild> --trasee                                                     # doar traseele de descărcat; builder-ul nu trebuie
node construieste.mjs <builder/frontend> <dosar cu three și esbuild> --pagina jepii-mici iesire.html    # o pagină de sine stătătoare
```

Cu `--aplicatie` scrie `../proba-offline/public/plimbare/` (pagina și motorul, care vin cu aplicația) și, în `../proba-offline/harti/`, `3d.json` (lista pe care o citește harta: linia, zonele periculoase, textele) și câte un `3d-<id>.bin` pe traseu, de descărcat. Niciunul nu intră în repo. Arborii, iarba și forma pietrelor vin din DVlad/builder, care e privat: de aceea motorul construit nu se pune aici.

Traseul e lung, deci lumea se construiește pe măsură ce mergi. `src/felii.ts` face bucățile (blocuri de teren de 64 m, iarba și pietrele pe felii de 16 m), pe alt fir (`src/lucrator.ts`), iar `src/flux.ts` ține în scenă doar ce e la vreo 200 m. Lanțurile, stâncile, apa și arborii se pun o dată, la pornire, și se desenează doar de aproape.

- `src/trasee/<id>.ts`: ce s-a văzut în video, pe metri: felul potecii, lanțuri, hăuri, pereți, stânci, marcaje, zone periculoase. Tipurile sunt în `src/reteta.ts`.
- `src/repere.ts`: ce nu ține de teren: Crucea Eroilor, stânca aplecată peste potecă, panourile galbene, jaloanele. Se pun din rețetă (`crucea`, `surplombe`, `panouri`, `jaloane`).
- `src/refugii.ts`: cupola în dungi și căsuța de lemn de la capete (`refugii`). Terenul de sub ele e îndreptat.
- `date/<id>.json`, făcut de `date/<id>.py` (ce e la fel la toate e în `date/comun.py`): relief Copernicus GLO-30, traseul și râul din OpenStreetMap (pachetul Bucegi), pădurea din harta coroanelor Meta/WRI, culorile din Sentinel-2. Se pornește cu dosarul de lucru: `python3 <id>.py <dosar>`, unde stau `pachete/` din `pachete.zip`, `dem.npz`, `chm.npz` (decupaje ale rasterelor) și `apa.json` (râul). Serpentina de la metrul 770 de pe Jepii Mici lipsește din OpenStreetMap și e pusă din video. Pe Brâna Mare, linia de pe hartă urcă și coboară cu 50 m peste relieful de 30 m, așa că altitudinea potecii e netezită.
- Unde nu e pădure, `scrie` primește și `jnepeni` și `piatra`, citite din poza din satelit: tufele și calcarul alb stau atunci la locul lor adevărat, iar rețeta mai pune din ochi doar stâncile de lângă potecă. `vreme` dă iarba de toamnă și norii, iar `verde` din `bucati` face poteca înierbată.
- Un traseu nou înseamnă un fișier în `src/trasee/`, două în `date/` și o construire cu `--trasee`. Dacă e la peste 3 km de celelalte, își trece originea în `date/comun.py`. Dacă schimbă și motorul, cu `--aplicatie`.

Hăurile de sub zonele cu lanț sunt tăiate în relief de `haul` din `src/teren.ts`; acolo privirea alunecă singură spre vale. Pereții de deasupra potecii sunt puși după video: scurți (`pereti`) sau o faleză lungă, cu platou deasupra (`faleza`).

## Pagina și harta

Harta deschide pagina într-un cadru, cu `?harta&traseu=<id>&la=<metru>`, și vorbesc prin `postMessage`, doar între ele și doar de pe aceeași adresă:

- pagina spune `vreau` (la deschidere; harta îi răspunde cu `traseu`, datele descărcate), `loc` (metrul, longitudinea, latitudinea, încotro te uiți), `gata`, `harta` (butonul „Harta”) și `inchide`;
- harta spune `mergi` (la un metru), `harta` (e la vedere sau nu) și `pauza`.

Aproximări: relieful are 30 m pe punct; tot ce e mai mic e inventat sau pus din ochi după video. Nu e pentru navigat.
