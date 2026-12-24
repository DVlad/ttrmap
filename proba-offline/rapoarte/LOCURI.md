# Locul tău, văzut de cei de acasă: înțelegerea dintre aplicație, pagină și server

Linkul e `https://harta.ttr.quest/loc.html#SECRET`. `SECRET` = 16 octeți la întâmplare, base64url (22 de caractere). Partea de după `#` nu pleacă din browser.

- `id` = primele 32 de caractere hex din SHA-256(`"ttr-loc-id:" + SECRET`).
- cheia = SHA-256(`"ttr-loc-cheie:" + SECRET`), pentru AES-256-GCM.
- sigilat = base64(iv de 12 octeți + text cifrat + semnătura de 16 octeți), cu „viu” sau „traseu” ca date asociate.
- `scriere` = alt cod, făcut la întâmplare pe telefon și ținut doar acolo. Cine are linkul poate vedea, nu și scrie sau opri.

Serverul ține doar `id`, SHA-256 din `scriere`, orele și cele două bucăți sigilate. Nu știe cine, unde sau pe ce traseu.
Totul stă în `locuri.db`, care nu intră în copiile zilnice. Toate cererile sunt `POST`, JSON.

| Cerere | Trimite | Răspuns |
| --- | --- | --- |
| `/api/loc/scrie` | `id`, `scriere`, `nr`, `ore`, `viu`, uneori `traseu` | `{ora, cere}`; `cere: true` = serverul nu are traseul, trimite-l data viitoare |
| `/api/loc/vezi` | `id`, `dupa` (ultimul `nr` văzut, 0 la început) | `{ora, primit, nr, viu, traseu}`; `viu` lipsește dacă nu s-a schimbat, `traseu` vine la început și când s-a schimbat după `dupa` |
| `/api/loc/opreste` | `id`, `scriere` | 200; ce se vedea e șters pe loc |

`nr` = ora telefonului la trimitere, în milisecunde; unul mai mic decât cel păstrat e primit și ignorat. `ore` (1–48) = cât mai rămâne linkul după trimiterea asta; în total cel mult 14 zile.
Erori: 400 greșit, 403 alt cod de scriere, 404 nu există (încă) sau a expirat, 410 oprit, 415, 413, 429 prea des ori prea multe linkuri (100 pe zi de pe o adresă).

`viu`: `{"t": ora poziției, "lon", "lat", "p": precizia, "b": bateria %, "gata": bool, "u": urma}`. `traseu`: `{"om", "nume", "inceput", "p": linia, "alt": m, "timp": secunde de la pornire}`.
Liniile sunt `[lon, lat, dlon, dlat, …]` în sutimi de miime de grad. Regula urmei e în două limbi, `src/loc.ts` și `native/Distribuire.java`: se schimbă împreună.
