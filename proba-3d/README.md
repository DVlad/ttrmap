# Plimbări 3D

Trasee reale, mers la firul ierbii. Cele din România sunt unsprezece. Două se leagă la Cabana Caraiman: Jepii Mici, de la cabană până deasupra Buștenilor (3,5 km), și Brâna Mare a Caraimanului, de la Crucea Eroilor la cabană (1,6 km). Al treilea merge pe creasta din vest, de la Refugiul Șaua Bătrâna la Refugiul Șaua Strunga (4,4 km), toamna. Al patrulea e prin pădurea de sub vârful Lancia, de la belvederea din Valea Gaura la Șaua Polițe (1,2 km), pe marcaj neoficial. Al cincilea coboară de pe Vârful Scara prin Hornul Țigănești, pe la Turnurile Țigănești, până la Refugiul Țigănești (1,6 km), cu prima zăpadă de toamnă. Al șaselea e Jepii Mari, de la Cantonul Jepi la Bușteni (5,1 km), cu zona cu cabluri dintre metrii 556 și 920. Al șaptelea coboară de la Vârful Omu pe Culmea Doamnele la Telecabina Peștera (7,1 km), pe lângă cinci hornuri. Al optulea ține toată culmea Munților Iezer, de pe Păpușa pe Iezerul Mare (11,6 km). Al nouălea e în Piatra Craiului, din Șaua Funduri, pe la refugiu, în Poiana Funduri (2,9 km). Al zecelea coboară prin pădure de sub Șaua Polițe, pe Muchia Noaghia, spre Șimon (4 km), primăvara devreme. Al unsprezecelea coboară de la Refugiul Țigănești pe Culmea Clincea, pe banda roșie, până la baza pârtiei Bran-Zănoaga (6,8 km), toamna; pe pârtie linia e drumul de lângă teleschi, din poza din satelit. Din același cod ies două lucruri:

```sh
node construieste.mjs <builder/frontend> <dosar cu three și esbuild> --aplicatie                       # în ../proba-offline
node construieste.mjs - <dosar cu esbuild> --trasee                                                     # doar traseele de descărcat; builder-ul nu trebuie
node construieste.mjs <builder/frontend> <dosar cu three și esbuild> --pagina jepii-mici iesire.html    # o pagină de sine stătătoare
```

Cu `--aplicatie` scrie `../proba-offline/public/plimbare/` (pagina și motorul, care vin cu aplicația) și, în `../proba-offline/harti/`, `3d.json` (lista pe care o citește harta: linia, strânsă de `urma.mjs`, zonele periculoase, textele) și câte un `3d-<id>.bin` pe traseu, de descărcat. Niciunul nu intră în repo. Arborii, iarba și forma pietrelor vin din DVlad/builder, care e privat: de aceea motorul construit nu se pune aici.

Traseul e lung, deci lumea se construiește pe măsură ce mergi. `src/felii.ts` face bucățile (blocuri de teren de 64 m, iarba și pietrele pe felii de 16 m), pe alt fir (`src/lucrator.ts`), iar `src/flux.ts` ține în scenă doar ce e la vreo 200 m. Lanțurile, stâncile, apa și arborii se pun o dată, la pornire, și se desenează doar de aproape.

- `src/trasee/<id>.ts`: ce s-a văzut în video, pe metri: felul potecii, lanțuri, hăuri, pereți, stânci, marcaje, zone periculoase. Tipurile sunt în `src/reteta.ts`.
- `src/repere.ts`: ce nu ține de teren: Crucea Eroilor, stânca aplecată peste potecă, panourile galbene, jaloanele. Se pun din rețetă (`crucea`, `surplombe`, `panouri`, `jaloane`).
- `src/refugii.ts`: cupola în dungi și căsuța de lemn de la capete (`refugii`). Terenul de sub ele e îndreptat.
- `date/<id>.json`, făcut de `date/<id>.py` (ce e la fel la toate e în `date/comun.py`): relief Copernicus GLO-30, traseul și râul din OpenStreetMap (pachetul Bucegi), pădurea din harta coroanelor Meta/WRI, culorile din Sentinel-2. Se pornește cu dosarul de lucru: `python3 <id>.py <dosar>`, unde stau `pachete/` din `pachete.zip`, `dem.npz`, `chm.npz` (decupaje ale rasterelor) și `apa.json` (râul). Serpentina de la metrul 770 de pe Jepii Mici lipsește din OpenStreetMap și e pusă din video. Pe Brâna Mare, linia de pe hartă urcă și coboară cu 50 m peste relieful de 30 m, așa că altitudinea potecii e netezită.
- Unde nu e pădure, `scrie` primește și `jnepeni` și `piatra`, citite din poza din satelit: tufele și calcarul alb stau atunci la locul lor adevărat, iar rețeta mai pune din ochi doar stâncile de lângă potecă. `vreme` dă iarba de toamnă și norii, iar `verde` din `bucati` face poteca înierbată.
- Unde poteca nu e pe nicio hartă (Belvedere – Șaua Polițe), linia e trasă pe curba de nivel între două capete cunoscute și potrivită pe ce se vede în video și în harta coroanelor: văiugi, muchii, luminișuri. E aproximativă, la zeci de metri.
- `molidis` din rețetă face pădurea bătrână de molid: trunchiuri dese, ace și mușchi pe jos, umbră cu pete de soare. `semn.faraFond` pictează semnul direct pe scoarță, `semn.aDoua` îl alternează cu al doilea marcaj, iar `semnStalpi` pune alt semn pe săgeți.
- `turnuri` din rețetă pune stânci înalte, una lângă alta ca pereții unui horn sau răzlețe (`src/turnuri.ts`): de ele se prind lanțurile întinse pe piatră. Un turn nu are voie să calce poteca; dacă o calcă, se văd cioburi în aer. Felul `colt` e pentru stânci colțuroase, ca Turnurile Țigănești, iar `perete` pentru pereți mari cu zăpadă. `coasta` ridică versantul de deasupra potecii acolo unde relieful de 30 m îl turtește într-o coamă. `vreme.zapada` albește versanții de departe, iar felul `zapada` din `fete` pune petice lângă potecă. `steag` e steagul cu tăbliță de pe vârf.
- `hornuri` din rețetă taie văi adânci, în V, care pornesc de lângă potecă, între doi pereți: relieful e în `src/hornuri.ts` (fundul, umerii, grohotișul, zăpada), iar stânca desenată din aproape în `src/pereti.ts`. Fundul trebuie să coboare cam cu 0,65–0,8 m la metru văzut de pe potecă; mai lin ascunde adâncul, mai repede îl ascunde buza. `ziduri` pune la fel un perete de-a lungul potecii, din calcar sau din conglomerat cu pietre rotunde. Peste ele nu se mai pune `hauri`. `brauriZare` îndreaptă brâurile de iarbă de pe munții de departe, care pe unii versanți ies ca un grătar.
- `aflorimente` pune stânca la zi a munților de șist (`src/aflorimente.ts`): colți în straturi crăpate, cu fața ruptă spre vale și spatele pierdut în pantă, și blocuri mari (`bloc`). Cei de cel puțin 2,4 m se văd până la vreun kilometru, deci rup și linia crestelor. `pajisti` spune ce versanți sunt de iarbă, deși de departe poza și panta îi fac de grohotiș.
- `src/constructii.ts`: ce au ridicat oamenii pe Jepii Mari: cantonul cu acoperiș roșu, coliba, stâlpul telecabinei, dalele, panoul cu închiderea de iarnă, buștenii și țeava de peste potecă (`refugii`, `piloni`, `dale`, `avize`, `peste`). `rugina` face cablurile ruginite, pe stâlpi roșu cu alb. `jnepenis` dă înălțimea coridorului de jnepeni.
- `taie` din `scrie` (`date/comun.py`) corectează relieful de 30 m unde versantul din video cade mai drept decât îl arată el. Folosit la zona cu cabluri de pe Jepii Mari.
- `primavara` din rețetă (`src/primavara.ts`) face pădurea de la începutul primăverii: pe cote, câți dintre arbori sunt fagi fără frunze, cu covor de frunze ruginii pe jos, și unde trece iarba de la uscată la crudă. `pamantGalben` face pământul ocru, ca pe un drum forestier, `santuri` sapă șanțurile spălate de ape, iar o săgeată de pe stâlp poate avea semnul ei. Folosite pe Muchia Noaghia.
- Un traseu nou înseamnă un fișier în `src/trasee/`, două în `date/` și o construire cu `--trasee`. Dacă e la peste 3 km de celelalte, își trece originea în `date/comun.py`. Dacă schimbă și motorul, cu `--aplicatie`.

Hăurile de sub zonele cu lanț sunt tăiate în relief de `haul` din `src/teren.ts`; acolo privirea alunecă singură spre vale. Pereții de deasupra potecii sunt puși după video: scurți (`pereti`) sau o faleză lungă, cu platou deasupra (`faleza`).

## Tura Mont Blanc (UTMB), pe secțiuni

Bucla întreagă, 172 km, în 31 de secțiuni de 3,6–8,3 km (`utmb-01` … `utmb-31`), fiecare descărcată separat (0,5–1 MB, cam 21 MB toate). Capetele se leagă: aceeași poziție, cotă și împrejurimi. Făcute după trei filme neîntrerupte, pe care scriu kilometrii și altitudinea.

- `date/utmb.py`: tabelul secțiunilor (`SECTIUNI`: filmul, de la ce metru până la ce metru), ce e la fel la toate și prima schiță (`python3 date/utmb.py schita NN`). `date/utmb/linie-<film>.json` e linia potrivită pe potecile din OpenStreetMap, `osm-<film>.json` casele, apele și felul drumului, `film-<film>.json` secunda din film pentru fiecare metru.
- Unde linia nu trecea pe unde merge filmul, `date/utmb-NN.py` o trage din nou înainte de `sectiune()`. La 31, `mutat` (`src/mutat.ts`) scoate un capăt pe unde filmul nu trece.
- **TDS** (`tds-01` … `tds-26`, 120 km): partea din traseul TDS care nu e deja în UTMB, după alte două filme; `linie-4.json`, `osm-4.json`. Începe la capătul lui `utmb-13` și se întoarce în buclă la `utmb-06`, apoi la `utmb-02`. `fara_inceput` și `fara_sfarsit` din `utmb.py` scurtează capetele pe unde filmul merge înapoi pe unde a venit.
- Câmpuri apărute la TDS: `firePiloni` (firele dintre doi stâlpi din `piloni`), `beton` la o creastă (barajul).
- Relieful e adevărat, nu cel de 30 m: `date/relief_fin.py` ia dalele Mapterhorn (circa 3 m); aproape de potecă rămâne la 5 m (`fin` în date), mai departe la 15 m.
- Rețetele cer motorul 3 (`motor: 3`): aplicațiile cu motorul 2 nu le arată.
- Surse de trecut lângă hartă: relief Mapterhorn (IGN, swisstopo, regiunile italiene), © contribuitorii OpenStreetMap, Copernicus Sentinel-2, harta coroanelor Meta/WRI; la 30, coroanele din LiDAR HD, IGN.

## Verificarea

`verifica/` caută singur defectele de desen, pe paginile de probă ale traseelor (`pag.sh <id>`): `sonda.cjs` găsește suprafețele văzute pe dos (stânci goale), pietrele care stau în aer, treptele din potecă și stâncile care ies din pământ mai mult decât cere rețeta; `crengi.js` spune unde crengile acoperă ecranul. Copacul vinovat se scoate cu `faraArbori` din rețetă. `foi.cjs <id>` face foi cu capturi din 200 în 200 m, în amândouă sensurile.

## Pagina și harta

Harta deschide pagina într-un cadru, cu `?harta&traseu=<id>&la=<metru>`, și vorbesc prin `postMessage`, doar între ele și doar de pe aceeași adresă:

- pagina spune `vreau` (la deschidere; harta îi răspunde cu `traseu`, datele descărcate), `loc` (metrul, longitudinea, latitudinea, încotro te uiți), `gata`, `harta` (butonul „Harta”) și `inchide`;
- harta spune `mergi` (la un metru), `harta` (e la vedere sau nu), `pauza` și `film` (linkul pentru „Vezi în video”, doar când omul e administrator în TTR).

Linkul filmului nu e în fișierele de descărcat (`3d-<id>.bin`): `construieste.mjs` îl scrie separat, în `../proba-offline/rapoarte/filme.json`, iar serverul îl dă doar administratorilor (`/api/cont/film`). Un traseu nou cere și lista nouă pe server, în `api/filme.json`; nu trebuie repornit nimic. Pagina de probă (`--pagina`) arată linkul mereu. Proba: `node teste/ecran-film.mjs`, din `proba-offline`.

Aproximări: relieful are 30 m pe punct (la UTMB, 5 m lângă potecă); tot ce e mai mic e inventat sau pus din ochi după video. Nu e pentru navigat.
