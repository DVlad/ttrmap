# Probă offline

O aplicație mică de Android pentru munte, complet fără rețea: harta masivelor alese, crearea de trasee pe poteci,
raport cu elevație și navigare pe traseu cu ecranul stins. E separată de aplicația de hartă.

| Unde | Ce face |
| --- | --- |
| `src/graf.ts` | calculează traseul pe telefon (A* pe rețeaua din `date/graf.py`) |
| `src/raport.ts`, `src/profil.ts` | urcare, coborâre, pante, timp (DIN 33466), profil |
| `src/urmarire.ts` și `native/Urmarire.java` | unde ești pe traseu; **aceeași regulă în două limbi, se schimbă împreună** |
| `native/NavigatieService.java` | GPS, urmă, alarmă și jurnal cu ecranul stins |
| `src/nume.ts`, `public/nume.json` | căutarea după vârfuri, lacuri, localități; lista o face `date/nume.py` din aceleași tile-uri ca hărțile |
| `src/gpx.ts`, `src/fisiere.ts`, `native/FisierePlugin.java` | GPX: încărcare, „Deschide cu” din alte aplicații, salvare ca fișier |
| `native/Paza.java` | observă când dispare GPS-ul și când stai pe loc |
| `src/evenimente.ts` și `native/Apropiere.java` | evenimente raportate și avertizarea de apropiere; **și aici regula e în două limbi** |
| `src/indicatii.ts` și `native/Indicatii.java` | ce faci la intersecții: pagina face lista la pornire, telefonul hotărăște când o spune, și cu ecranul stins |
| `src/descarcare.ts`, `native/Descarcare.java`, `server/harti.mjs` | descărcarea masivelor și serverul de unde vin |
| `src/marcaje.ts`, `date/marcaje.py` | marcajele turistice, din relațiile OSM: pe hartă, în raport și în navigare |
| `src/marcate.ts`, `date/linie.py`, `date/sens.py` | traseele marcate gata de mers: bucățile legate, sensul după nume, căutarea |
| `src/puncte.ts`, `date/puncte.py` | cabane, refugii, stâne și izvoare: pe hartă, în căutare și „Pe drum” în raport |
| `src/vreme.ts` | prognoza la pornire, sus și la capăt, direct de la Open-Meteo (gratuit doar necomercial, CC BY 4.0); ultima rămâne pe telefon |
| `src/zapada.ts`, `date/zapada.py` | zăpada văzută din satelit (Sentinel-2, gratuit, fără cont), pe hartă și pe relief, cu ziua imaginii; grosimea estimată pe traseu, din trei modele de la Open-Meteo |
| `src/loc.ts`, `src/distribuie.ts`, `native/Distribuire.java` | locul tău văzut de cei de acasă, sigilat pe telefon; **regulile sunt în două limbi**, înțelegerea cu serverul în `rapoarte/LOCURI.md` |
| `loc.html`, `src/acasa.ts` | pagina pe care o deschid ei din link |
| `src/ruta.ts` | drumul de la un punct la altul: capetele prinse pe aceeași rețea, variantele, refacerea din mers (`traseuNou` în serviciul nativ) |
| `src/greu.ts`, `date/dificil.py`, `date/greu.py` | lanțuri, scări, via ferrata și gradul potecii (SAC), din OpenStreetMap, în `public/dificil.json` |
| `date/inchideri.py` | potecile închise, scrise de mână după anunțurile Salvamont, în `public/inchideri.json`; telefoanele iau singure lista nouă de pe site |
| `src/main.ts` | ecranele |
| `src/stil.css`, `src/tema.ts`, `src/ui.ts`, `src/fonturi/` | stilul TTR („Apus”): culorile temei închise și deschise, cerul din capul ecranelor, meniul, fonturile Manrope și Sora (OFL), doar cu literele de aici |
| `src/iconita.svg`, `native/iconita/` | iconița, pentru browser și pentru Android; **același desen în două forme, se schimbă împreună** |
| `src/an.ts` | „Anul tău pe munte”: turele înregistrate și ieșirile la care ai fost, desenate ca o creastă; profilele lor stau doar pe telefon, în `amprente.json` |
| `src/varfuri.ts` | vârfurile atinse, din `public/nume.json`, la cel mult 75 m de drum; deocamdată doar din România |
| `src/soare.ts` | răsăritul și apusul, calculate pe telefon, și cu cât ajungi înainte de întuneric |
| `src/cadru.ts`, `relief3d` din `src/harta.ts` | vederea 3D a unui traseu, din butonul „3D”: relieful de pe telefon, fără internet, înălțat de 1,3 ori; harta plată rămâne cea obișnuită. Proba: `node teste/ecran-3d.mjs` |
| `src/afis.ts` | afișul unei ture: creasta și trei cifre, fără hartă |

Aplicația vine doar cu harta țării la zoom mic (4,2 MB). Masivele (57, toți munții din România și câteva zone de deal) se descarcă din „Hărți” (5-22 MB fiecare, 750 MB toate): bază, relief,
rețeaua de poteci, marcaje, trasee și puncte (cabane, izvoare). Descărcarea o face codul nativ, direct pe disc: continuă de unde a rămas, verifică amprenta
și abia apoi pune fișierul la locul lui. Un masiv nou înseamnă un rând în `date/masive.json` și o rulare `date/fa.sh`.
„Pornește testul”, din Setări, plimbă harta prin cinci locuri din Făgăraș și măsoară cadrele, citirile și așteptarea.

| Ce comparăm | Variante |
| --- | --- |
| Citirea fișierului | prin punte (`Filesystem.readFile`, base64) sau directă (`native/MainActivity.java`) |
| Curbele de nivel | calculate pe telefon din relief, sau oprite |

## Pe VPS

Site-ul stă la `https://harta.ttr.quest`: aplicația în browser la rădăcină, hărțile în `/harti/`, APK-ul în `/apk/harta.apk`.
Un container Caddy mic (`site`) dă fișierele pe `127.0.0.1:8091` și trimite `/api/` la al doilea container (`api`, rapoartele comune);
Caddy-ul comun al serverului pune https în față. Pe server, în `/opt/ttrmap`, e doar rezultatul: nimic nu se construiește acolo.

| În `/opt/ttrmap` | Ce e |
| --- | --- |
| `docker-compose.yml`, `Caddyfile`, `site/`, `api/`, `SHA256SUMS*` | vin din pachet și se înlocuiesc la fiecare punere |
| `site/harti/`, `site/pachete/` | hărțile; în pachet vin doar fișierele mici (`manifest.json`, `*-puncte.json`, traseele 3D), peste cele de acolo. Restul se copiază separat când se schimbă |
| `date-rapoarte/` | baza de date și copiile ei; **nu se înlocuiește și nu se șterge niciodată** |

Pachetul se face aici, după `npm run build`, APK și `dotnet publish -c Release -r linux-x64 -o publicat` în `rapoarte/`:

```sh
deploy/impacheteaza.sh /tmp/pachet     # -> /tmp/pachet/ttrmap-fara-harti.zip
```

Pe server, ca root, cu zip-ul copiat în `/root`:

```sh
cd /opt/ttrmap
uname -m                                       # trebuie x86_64
ip route | grep 10.231.91.                     # prima dată: trebuie gol (altfel vezi docker-compose.yml, `fata`)
b=backup-$(date +%F-%H%M); mkdir $b
cp -a docker-compose.yml Caddyfile SHA256SUMS site/index.html site/assets site/maplibre site/apk $b/
cp -a site/harti/manifest.json $b/harti-manifest.json; cp -a site/pachete/manifest.json $b/pachete-manifest.json
[ ! -d api ] || cp -a api $b/

unzip -o /root/ttrmap-fara-harti.zip -d /opt
sha256sum -c --quiet SHA256SUMS && sha256sum -c --quiet SHA256SUMS.harti && echo bun
chmod 755 api/Rapoarte
install -d -o 1654 -g 1654 -m 700 date-rapoarte  # utilizatorul fără drepturi din container
docker compose pull
docker compose up -d --force-recreate --wait api # întâi API-ul; dacă nu pornește, site-ul vechi merge mai departe
docker compose up -d --force-recreate site       # o secundă-două de pauză; fără asta rămâne Caddyfile-ul vechi
sleep 3; curl -s https://harta.ttr.quest/api/sanatate   # ok
```

Înapoi la ce era, cu `b` de mai sus: `docker compose rm -sf api`, apoi `cp -a $b/docker-compose.yml $b/Caddyfile $b/SHA256SUMS .`,
`cp -a $b/index.html $b/assets $b/maplibre $b/apk site/`, cele două `manifest.json` la locul lor și `docker compose up -d --force-recreate site`. Dacă în `$b` e și `api/`:
`cp -a $b/api .` înainte de ultima comandă, care devine `docker compose up -d --force-recreate`. `date-rapoarte/` rămâne pe loc.

## Zăpada

`.github/workflows/zapada.yml` rulează zilnic `date/zapada.py` pe calculatoarele GitHub și pune arhiva la release-ul `zapada`. Pe server, `zapada.sh` (vine în pachet) o desface
în `site/harti/zapada/`; are nevoie de un rând în cron, scris la începutul lui. Telefonul ia harta mică a țării și câte un fișier pentru fiecare masiv descărcat când pornești stratul sau deschizi „Zăpada pe traseu”, întreabă de altele cel mult o dată la trei ore și le păstrează pentru munte.

Pentru fiecare loc se arată ultima zi senină din ultimele 40. Regula: indice de zăpadă (NDSI) peste 0,4 și destulă lumină, în afara norilor din clasificarea Sentinel. În umbră adâncă nu se pronunță,
iar sub copaci nu vede. GitHub oprește rulările programate după 60 de zile fără nicio schimbare în repo; se pornesc iar din „Actions”. De pe calculator:

```sh
pip install -r date/zapada-cerinte.txt
python date/zapada.py date/masive.json harti/zapada
```

Proba: `node teste/ecran-zapada.mjs`, cu fișierele în `harti/zapada/`.

## Rapoartele comune

Un program mic (.NET compilat nativ, SQLite) ține rapoartele trimise de toți. Protocolul și regulile: `rapoarte/CONTRACT.md`.
Dacă e oprit, `/api/` răspunde 502, telefoanele păstrează ce au de trimis, iar harta și descărcările merg.

- **Limitele pe IP.** `PROXIURI=2`: Caddy-ul comun scrie în `X-Forwarded-For` adresa clientului (o aruncă pe cea trimisă de el), cel din `site`
  adaugă adresa Caddy-ului comun, deci clientul e al doilea de la coadă. Dacă apare încă un proxy în față (Cloudflare, de exemplu),
  numărul nu ajunge: întâi trebuie spus Caddy-ului comun în cine să aibă încredere. IP-urile nu se scriu în jurnalele din `deploy/`;
  un `log` pus în Caddy-ul comun le-ar scrie.
- **Memorie.** Limita e 128 MB; Caddy lasă cel mult 40 de cereri deodată spre API, restul primesc 503.
- **Administrare**, din `/opt/ttrmap`: `docker compose exec api /app/Rapoarte lista 50`, la fel `sterge ID` și `blocheaza ID` (autorul raportului).

### Copiile

Una pe zi, în `/opt/ttrmap/date-rapoarte/copii/rapoarte-AAAA-LL-ZZ.db`, ultimele 7. **Sunt pe același disc cu baza:** ajută la o greșeală
sau o bază stricată, nu dacă se pierde serverul. Pentru asta trebuie copiate din când în când în altă parte.

Restaurarea pierde ce s-a trimis după copie:

```sh
cd /opt/ttrmap
docker compose stop api
v=rapoarte-inainte-$(date +%F-%H%M); mkdir -m 700 $v
mv date-rapoarte/rapoarte.db* $v/                # și -wal, și -shm: rămase lângă copie, ar strica-o
install -o 1654 -g 1654 -m 600 date-rapoarte/copii/rapoarte-AAAA-LL-ZZ.db date-rapoarte/rapoarte.db
docker compose run --rm api baza-noua            # telefoanele află că lista s-a schimbat și o iau de la zero
docker compose up -d --wait api
```

## Pornire pe calculator

Hărțile nu sunt în repo. Le iei de pe site: `harti/` întreg, iar `romania.pmtiles` și `manifest.json` în `public/pachete/`; sau le faci din nou (mai jos).

```sh
npm ci
npm run dev     # http://localhost:5173, cu hărțile din harti/
npm test
```

De la 900 px lățime (și 500 înălțime), aplicația trece la așezarea de calculator (`src/lat.ts`, clasa `pc` din `src/stil.css`): harta în stânga, panoul cu secțiuni în dreapta, zoom, scară, clic dreapta. Codul ecranelor e același ca pe telefon. Proba: `node teste/ecran-lat.mjs`.

Pe calculator, punctele unui traseu sunt numerotate 1, 2, 3 pe hartă și în lista din panou. Se mută trăgând de ele, de linia traseului sau de rândul din listă și se scot din X. După un drum găsit cu „De la un loc la altul”, următoarea apăsare pe hartă îl continuă punct cu punct.

Potecile închise azi se ocolesc. „Ignoră închiderile”, bifa care apare la planificare când pe lângă drum e ceva închis, arată drumul de vară, cu porțiunile închise în linie întreruptă peste el. Se scoate singură la următoarea pornire, iar un drum refăcut în navigare ocolește mereu.

Pe calculator, cu internet, harta detaliată vine singură, pe bucăți, pentru zona de pe ecran (`vedeDePeNet` din `src/pachet.ts`), direct din fișierele `.pmtiles` de pe server, cu cereri `Range`. Marcajele și traseele unui masiv vin când ajungi la el, iar rețeaua de poteci când planifici pe acolo. Descărcarea rămâne pentru folosirea fără semnal. Pe telefon nu s-a schimbat nimic.

În browser merg toate ecranele. Navigarea o încerci cu „Simulează”; serviciul nativ, cu ecranul stins, există doar pe telefon.

Proba pe telefon: din Setări, „Probează alarma” și stingi ecranul. Pe teren, la sfârșitul turei, „Copiază datele” ia și jurnalul:
când s-a stins ecranul, câte poziții au venit, pauzele, alertele, bateria și repornirile. Jurnalul nu conține locuri.

## Hărțile

```sh
date/fa.sh AAAALLZZ dosar-dem AALLZZ AAAA-LL-ZZ.N   # ce cere și ce face scrie la începutul lui
```

### Hărți din afara României

Bucățile lor se fac separat (sunt mii) și nu intră în `manifest.json`: aplicațiile mai vechi nu știu de ele. Din dosarul cu pachete, `node date/lume.mjs <pachete> <lume-baza.pmtiles> <ieșire> --leaga` scrie `lume.json` (țările), câte un `lume-<țară>.json` (bucățile) și `lume-baza.pmtiles` (lumea la zoom 0–5, 15 MB, tăiată din harta Protomaps). Cu `--alese date/alese-carpati-alpi.txt` intră doar Carpații și Alpii (lista are toate tile-urile din zonă, deci și unele fără pachet). Se pun în `harti/`, lângă celelalte. Fără `lume.json`, aplicația arată doar România. Telefonul ia lista unei țări când o deschizi, iar harta lumii odată cu prima bucată din afară.

În `*-graf.bin`, `pas` din antet înmulțește altitudinile (peste 3.276 m nu încap altfel); aplicația îl știe de la v22, deci bucățile care îl au se pun pe site abia după ea.

În `*-marcaje.json`, `aprox: 1` înseamnă că semnul adevărat nu e cunoscut: traseul se vede mov, fără marcaj. Proba: `HARTI=<ieșire cu tot cu harti/> node teste/ecran-lume.mjs`.

## Aplicația de Android

Cere Java 21 și Android SDK 36.

```sh
npm run build
npx cap add android             # doar prima dată
npx cap sync android
node native/pregateste.mjs
cd android && ./gradlew assembleRelease
```

## Plimbările 3D

Sunt opționale: în aplicație e doar motorul (`public/plimbare/`, vreo 0,25 MB comprimat), iar traseele se descarcă la alegere, ca hărțile, de pe serverul de hărți:

- `harti/3d.json`: lista, cu tot ce trebuie hărții (linia, zonele periculoase, textele, mărimea), cam 3 KB de traseu. Linia e scrisă scurt, doar cu colțurile (`../proba-3d/urma.mjs`), și o reface aplicația, la cel mult jumătate de metru de locul ei. Aplicația o cere la pornire și o ține minte. Fără ea (404) nu se vede nicio plimbare, iar restul merge.
- `harti/3d-<id>.bin`: lumea unui traseu, JSON comprimat, cam 0,3 MB. Pe telefon se ia din fișa traseului sau din „Descărcate” și apoi merge fără internet; pe calculator vine singură când pornești plimbarea.

Dacă harta zonei nu e pe telefon, fișa traseului o cere întâi pe ea (`pasulHartii` din `src/main.ts`): alege singură cele mai puține hărți care acoperă linia, și din alte țări, iar după descărcare revine la traseu. „Continuă fără hartă” sare pasul. Proba: `node teste/ecran-harta-3d.mjs [telefon|lat]`.

Un traseu nou înseamnă deci două fișiere pe server, fără altă versiune de aplicație. Dacă are nevoie de un motor mai nou, cresc `MOTOR` din `src/plimbari.ts` și `motor` din rețetă: aplicațiile vechi nu îl arată. Pe server se copiază întâi fișierele `.bin`, apoi lista.

Ca să încerci pe telefon trasee care nu sunt încă pe server, `TRASEE_IN_APK=1 npm run build` le pune pe toate din `harti/` în APK (vreo 26 MB în plus). Un astfel de `dist/` nu se pune pe site.

Toate se fac din `../proba-3d` (vezi README de acolo) și nu sunt în repo; fără ele, `deploy/impacheteaza.sh` se oprește. O copie gata făcută se poate pune direct în `public/plimbare/` și în `harti/`. Proba: `node teste/ecran-plimbare.mjs [telefon|lat]`.

## Ce lipsește

- **Plimbările 3D** (`src/plimbare.ts`). Sunt zece, de descărcat separat: Jepii Mici (3,5 km), Brâna Mare a Caraimanului (1,6 km), Șaua Bătrâna – Șaua Strunga (4,4 km, fără zone periculoase marcate), Belvedere Valea Gaura – Șaua Polițe (1,2 km, prin pădure, pe marcaj neoficial), Vârful Scara – Refugiul Țigănești (1,6 km, prin Hornul Țigănești), Jepii Mari (5,1 km, de la Cantonul Jepi la Bușteni), Vârful Omu – Telecabina Peștera (7,1 km, pe Culmea Doamnele), Vârful Păpușa – Iezerul Mare (11,6 km, toată culmea Munților Iezer), Refugiul Funduri – Poiana Funduri (2,9 km, în Piatra Craiului) și La Polițe – Muchia Noaghia – Șimon (4 km, prin pădure, fără zone periculoase marcate). Lista are 10–40 KB de traseu și vine toată odată: la câteva zeci de trasee, liniile trebuie mutate în fișierele lor.
- **Ieșiri de grup** (`src/iesire.ts`, `src/iesiri.ts`, pagina `iesire.html`; înțelegerea cu serverul e în `rapoarte/IESIRI.md`). Aplicația află de schimbări doar când e deschisă: nu sunt notificări de la server. Proba: `node teste/ecran-iesire.mjs`.
- **Chatul ieșirii** (`src/chat.ts`: ce e pe telefon și schimbul cu serverul; `src/convorbire.ts`: ecranul, același în aplicație și în `iesire.html`). Mesajele sunt sigilate ca restul ieșirii și se scriu întâi pe telefon, deci pleacă și mai târziu, când e semnal. Cu chatul deschis vin singure în câteva secunde; cu aplicația închisă nu anunță nimeni. Cere și serverul nou (`POST /api/iesire/chat`). Proba: `node teste/ecran-chat.mjs`.
- **Istoricul ieșirilor și „Intră cu TTR”** (`src/cont.ts`, `src/istoric.ts`, pagina `cont.html`; înțelegerea cu serverul și cu TTR e în `rapoarte/CONTURI.md`). Merge și fără cont, doar pe telefon. Serverul cere `TTR_CHEIE`, cheia publică din TTR, în `/opt/ttrmap/.env` (pașii: `docs/PRODUCTION_RELEASE.md` din TTR); fără ea, butonul „Intră cu TTR” nu apare, iar restul merge. Cheia se pune după ce e publicat TTR, apoi `docker compose up -d --force-recreate --wait api`; nu trebuie APK nou. Proba: `node teste/ecran-cont.mjs`; cu un TTR pornit local, `TTR_WEB=http://127.0.0.1:5173`.
- **Trasee marcate întrerupte.** Unde OSM are goluri sau traseul iese din masiv, apare doar partea cea mai lungă, cu mențiune.
- **Drumuri între masive depărtate.** Rețelele masivelor vecine se leagă singure dacă sunt pe telefon; peste o zonă fără hartă traseul e linie dreaptă.
- **Dificultatea.** Circa 2.800 km de poteci au un grad în OSM; pentru restul aplicația spune că nu știe. Închiderile sunt doar cele anunțate și trecute în `date/inchideri.py`: Prahova, Neamț și creasta Pietrei Craiului. Zăpada se vede separat, din satelit, și nu schimbă drumurile găsite.
- **Indicații la intersecții.** Se spun doar unde intersecția e în rețeaua descărcată. Pe linii drepte și în afara hărților de pe telefon nu există.
- **iOS** și consumul de baterie.
