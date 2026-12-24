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
| `/api/iesire/chat` | `id`, `dupa` (ultimul `nr` văzut, 0 la început), iar ca să scrii: `om`, `scriere`, `pune: [{id, date}]`, `sterge: [id]`, la organizator și `sef` (`scriere` a ieșirii) | `{ora, mai, mesaje: [{id, nr, ora, om, date}]}`; `date` null = șters; `mai` = mai sunt, cere din nou |

`nr` = ora telefonului, în milisecunde; unul mai mic decât cel păstrat e primit și ignorat. O ieșire ține cel mult 180 de zile de la creare.
Limite: 48 KB ieșirea, 1 KB răspunsul, 60 de răspunsuri, 1.000 de ieșiri deodată, 100 de ieșiri noi pe zi de pe o adresă.
Erori: 400 greșit, 403 alt cod de scriere, 404 nu există sau a expirat, 409 lista de răspunsuri e plină, 415, 413, 429 prea des ori prea multe.

După ieșire, răspunsul unui om poate avea și `fost` (a ajuns sau nu). Aplicațiile mai vechi îl ignoră. Istoricul celor logați cu TTR e separat, în [CONTURI.md](CONTURI.md).

## Chatul

Un mesaj e `{nume, text}`, sigilat cu datele asociate `mesaj:` + `om` + `:` + `id`, deci serverul nu îl poate citi, muta la altul sau repeta. `id` (32 hex) îl face telefonul: trimis de două ori, intră o dată. `ora` și `nr` le pune serverul.

- `om` și `scriere` sunt cele de la răspuns, dar se poate scrie și înainte de a răspunde. Codul cu care un `om` a scris prima dată rămâne al lui, și la răspuns.
- Fiecare își șterge mesajele; organizatorul, cu `sef`, pe oricare. Rămâne doar semnul că s-a șters, ca să dispară și de pe celelalte telefoane.
- Limite: 1.000 de caractere mesajul (5 KB sigilat), 10 într-o cerere, ultimele 1.000 la o ieșire, 60 de oameni, 2.000 de mesaje pe zi și 300 de cereri pe minut de pe o adresă (un grup poate sta pe același Wi-Fi). Se șterge odată cu ieșirea.
- Nu sunt notificări de la server. Cu chatul deschis, telefonul întreabă la 4 secunde după un mesaj și tot mai rar când e liniște, cel mult la 30. Serverul știe câte mesaje sunt, când și de la ce `om`.

Forma lui `date` e `Iesire`, `Raspuns`, respectiv `Mesaj`, din `src/iesire.ts` și `src/chat.ts`.
