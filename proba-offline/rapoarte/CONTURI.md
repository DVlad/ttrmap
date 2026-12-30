# Contul TTR în hartă și istoricul ieșirilor

Contul e opțional: fără el, harta, ieșirile și răspunsurile merg ca înainte, iar istoricul stă doar pe telefon. Cu el, istoricul se vede pe orice telefon și în browser.

Harta nu vede niciodată parola, emailul sau tokenurile TTR. Primește un bilet semnat de TTR, valabil 2 minute, și face din el propria cheie.

## Drumul

1. Harta face `dovada` (43 de caractere base64url la întâmplare) și `stare`, le ține minte și deschide
   `https://ttr.quest/connect/map?challenge=<base64url(SHA-256(dovada))>&state=<stare>&target=app|web`.
2. Omul e logat în TTR (sau se loghează atunci) și apasă „Continuă”. TTR trimite browserul la una din cele două adrese din configurația lui, nu la una primită în link:
   `ttrharta://cont/<bilet>/<stare>` sau `https://harta.ttr.quest/cont.html#bilet=<bilet>&stare=<stare>`.
3. Harta verifică `stare` și trimite `bilet` și `dovada` la `/api/cont/intra`. Un bilet furat din link nu folosește fără `dovada`, care nu a plecat de pe telefon.

Biletul: `base64url(JSON) + "." + base64url(semnătura)`. Semnătura e ECDSA P-256 cu SHA-256, 64 de octeți (r și s), peste prima parte ca ASCII. Cheia privată e doar la TTR (`MapLink__PrivateKey`), cea publică la hartă (`TTR_CHEIE`), amândouă DER în base64 (PKCS#8, respectiv SubjectPublicKeyInfo). Serverul hărții nu are nevoie de internet: verifică singur.

| Câmp | `scop: "intra"` | `scop: "sterge"` |
| --- | --- | --- |
| `cont` | 32 hex la întâmplare, făcut de TTR doar pentru hartă; nu e id-ul din TTR | la fel |
| `pana` | ora expirării, ms | la fel |
| `nume` | numele afișat în TTR | |
| `provocare` | `challenge` de la pasul 1 | |
| `id` | 32 hex; un bilet merge o singură dată | |
| `admin` | `true` la administratorii din TTR; la ceilalți lipsește | |

## Cererile

Toate sunt `POST`, JSON, cu aceleași limite pe adresă ca restul. În plus, `GET /api/cont` spune `da` dacă serverul are `TTR_CHEIE` și `nu` altfel. Aplicația și paginile arată „Intră cu TTR” doar la `da`, deci cheia se pune după ce pagina din TTR e publicată.

| Cerere | Trimite | Răspuns |
| --- | --- | --- |
| `/api/cont/intra` | `bilet`, `dovada` | `{cheie, nume}` |
| `/api/cont/istoric` | `cheie`, `pune: [Intrare]` (cel mult 100) | `{nume, istoric: [Intrare]}`, tot istoricul contului |
| `/api/cont/film` | `cheie`, `traseu` | `{video}`, filmul după care e făcut un traseu 3D; 403 dacă nu e administrator, 404 dacă traseul nu are film |
| `/api/cont/iesi` | `cheie` | 200; cheia nu mai merge |
| `/api/cont/uita` | `cheie` | 200; contul din hartă dispare, cu tot istoricul și toate cheile |
| `/api/cont/sterge` | `bilet` cu `scop: "sterge"`, de la TTR | 200; ca `uita`, iar contul nu mai poate intra niciodată |

`Intrare`: `id` (al ieșirii), `nr`, `stare`, `nume`, `start`, `sport`, `lungime`, `urcare`, `minute`, `organizator`.

- `stare`: `vin` (a răspuns „Vin” sau „Poate” și nu a spus încă dacă a fost), `fost`, `nu` (nu a fost, s-a răzgândit sau a scos-o din istoric). La `nu` serverul păstrează doar `id` și `nr`, ca alt telefon să nu o pună la loc.
- `nr` = ora ultimului răspuns, în ms. Unul mai mic decât cel păstrat e primit și ignorat.

Erori: 400 greșit, 401 cheia, biletul sau dovada nu sunt bune, 410 contul TTR a fost șters, 429 prea des ori istoricul e plin (2.000), 503 serverul nu are `TTR_CHEIE`.

## Ce știe serverul

Despre cei logați: numele, dacă sunt administratori în TTR (se află la fiecare intrare; cine nu mai e pierde dreptul la următoarea), și pentru fiecare ieșire a lor numele, ziua, sportul, lungimea, urcarea și dacă au fost. Restul ieșirii (traseul, locul, ceilalți) rămâne sigilat ca în [IESIRI.md](IESIRI.md). Istoricul îl vede doar contul lui. Organizatorul vede cine a fost din răspunsurile sigilate ale ieșirii, nu din conturi; tehnic, le poate citi oricine are linkul, ca pe „Vin”.

Datele stau în `conturi.db`, cu copie zilnică în `copii/conturi-AAAA-LL-ZZ.db`, ținută cât copiile rapoartelor. Ce s-a șters mai există în copii până se rotesc. Cheile se țin ca amprentă și mor după 180 de zile fără folosire.

Când cineva își șterge contul TTR, TTR ține minte doar `cont` și trimite `sterge` până primește 200.
