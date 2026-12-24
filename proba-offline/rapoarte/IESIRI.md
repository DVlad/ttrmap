# Ieșiri de grup: înțelegerea dintre aplicație, pagină și server

Linkul e `https://harta.ttr.quest/iesire.html#SECRET`, cu secret, `id`, cheie și sigilare ca la [locul tău](LOCURI.md). Datele asociate sunt „iesire” sau `raspuns:` + `om`, deci serverul nu poate muta răspunsul unuia la altul.

- `scriere` a ieșirii stă doar pe telefonul organizatorului: cine are linkul poate vedea și răspunde, nu și schimba ieșirea.
- Fiecare om are `om` (32 de caractere hex la întâmplare) și propriul `scriere`, deci își schimbă doar răspunsul lui. Butonul „Deschide în aplicație” le duce din pagină în aplicație, ca omul să nu apară de două ori.

Serverul ține `id`, amprentele codurilor de scriere, orele și bucățile sigilate, în `iesiri.db`, care nu intră în copiile zilnice. Știe câți au răspuns, nu și cine, unde sau când se merge (termenul de ștergere e la 30 de zile după ieșire). Excepția: cine intră cu contul TTR își ține istoricul pe server, cu numele, ziua, sportul și kilometrii ieșirii.
Toate cererile sunt `POST`, JSON.

| Cerere | Trimite | Răspuns |
| --- | --- | --- |
| `/api/iesire/scrie` | `id`, `scriere`, `nr`, `pana` (când se șterge, ms), `date` | `{ora}` |
| `/api/iesire/vezi` | `id`, `dupa` (ultimul `nr` văzut, 0 la început) | `{ora, nr, date, raspunsuri: [{om, nr, date}]}`; `date` lipsește dacă nu s-a schimbat |
| `/api/iesire/raspunde` | `id`, `om`, `scriere`, `nr`, `date` | 200 |
| `/api/iesire/scoate` | `id`, `om`, `scriere` a ieșirii | 200; răspunsul e șters |

`nr` = ora telefonului, în milisecunde; unul mai mic decât cel păstrat e primit și ignorat. O ieșire ține cel mult 180 de zile de la creare.
Limite: 48 KB ieșirea, 1 KB răspunsul, 60 de răspunsuri, 1.000 de ieșiri deodată, 100 de ieșiri noi pe zi de pe o adresă.
Erori: 400 greșit, 403 alt cod de scriere, 404 nu există sau a expirat, 409 lista de răspunsuri e plină, 415, 413, 429 prea des ori prea multe.

După ieșire, răspunsul unui om poate avea și `fost` (a ajuns sau nu). Aplicațiile mai vechi îl ignoră. Istoricul celor logați cu TTR e separat, în [CONTURI.md](CONTURI.md).

Forma lui `date` e `Iesire`, respectiv `Raspuns`, din `src/iesire.ts`.
