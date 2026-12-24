# Rapoartele comune: înțelegerea dintre aplicație și server

O singură cerere, ca să coste cât mai puțin semnal pe munte: `POST /api/sincronizeaza`. Trimite ce s-a strâns pe telefon și ia ce s-a schimbat.
Timpii sunt milisecunde Unix. JSON, UTF-8. `GET /api/sanatate` răspunde `200 ok`.

## Cererea

```json
{
  "telefon": "uuid v4, secret, făcut pe telefon la prima folosire",
  "acum": 1798041068641,
  "baza": "", "dupa": 0,
  "rapoarte": [{ "id": "uuid", "tip": "copac", "lon": 25.44, "lat": 45.41, "nota": "", "creat": 1798041000000 }],
  "voturi": [{ "id": "uuid", "maiE": true, "la": 1798041000000 }],
  "sterse": ["uuid"]
}
```

`baza` și `dupa` vin din ultimul răspuns; la început sunt goale. Cel mult 50 de elemente în fiecare listă și 64 KB în total.

## Răspunsul

```json
{
  "ora": 1798041068700, "baza": "id-ul bazei", "seq": 42, "capat": false, "mai": false,
  "refuzate": [{ "id": "uuid", "motiv": "limita" }],
  "rapoarte": [{ "id": "uuid", "tip": "copac", "lon": 25.44, "lat": 45.41, "nota": "", "creat": 0, "confirmat": 0, "da": 0, "nu": 0, "gata": false, "meu": true }]
}
```

- `ora` = ceasul serverului. Expirarea rapoartelor altora se socotește pe el, nu pe ceasul telefonului.
- Ce ai trimis și nu apare în `refuzate` e primit. O cerere repetată (răspuns pierdut) nu schimbă nimic.
- `motiv`: `limita` (încearcă mai târziu), `gresit` (nu se mai trimite), `blocat` (nu se mai trimite).
- `rapoarte`: tot ce s-a schimbat după `dupa`, în ordinea `seq`, cel mult 500. `mai: true` = mai sunt, cere iar cu noul `seq`.
- `capat: true` = lista începe de la zero (prima oară, altă `baza`, `dupa` mai mare decât `seq`-ul serverului sau prea vechi). Conține doar rapoartele active. Telefonul uită ce avea de la server și nu mai apare în lista completă. `capat` e adevărat pe prima pagină; paginile următoare sunt cereri obișnuite.
- `gata: true` = s-a terminat (șters de autor sau „nu mai e”). `meu` = trimis de telefonul acesta.
- Erori: 400 cerere greșită, 415 dacă nu e `Content-Type: application/json`, 413 prea mare, 429 prea des, 5xx. La orice eroare telefonul păstrează tot și încearcă mai târziu.

## Reguli

- **Fără conturi.** Serverul păstrează doar SHA-256 din `telefon`. Codul nu apare în adrese, jurnale sau răspunsuri. IP-ul nu se scrie nicăieri, stă doar în memorie, pentru limite.
- **Ceasul telefonului:** serverul adună `ora lui - acum` la toți timpii primiți, apoi îi ține între „acum 30 de zile” și „acum”.
- **Un vot pe telefon la un raport;** contează cel mai nou după `la`. Un vot pentru un raport necunoscut e primit și ignorat.
- `confirmat` = cel mai nou dintre `creat` și voturile „mai e”. `da` = voturi „mai e”. `nu` = voturi „nu mai e” mai noi decât `confirmat`.
- `gata` când `nu` ≥ 2, când autorul spune „nu mai e” după `confirmat`, sau când autorul îl șterge. Ștergerea e definitivă; în rest, un „mai e” mai nou îl readuce.
- **Doar autorul șterge.** Altcineva care încearcă primește `gresit`.
- Expirare, în zile de la `confirmat`: urs 2, caini 2, zapada 7, rupta 60, copac 60, inchis 0, marcaj 0, apa 30, altceva 14. 0 = nu expiră. Aceleași valori ca `TIPURI` din `src/evenimente.ts`.
- Validare: tip cunoscut, lon 20–30, lat 43,5–48,5, `nota` cel mult 160 de caractere (se taie), fără caractere de control.
- Limite: 30 de rapoarte și 200 de voturi pe telefon în 24 h; pe IP, 300 de rapoarte și 1000 de voturi în 24 h și 60 de cereri pe minut. O bază de peste 100 MB răspunde `limita` la orice raport sau vot nou.
- Rapoartele terminate sau expirate de peste 90 de zile se șterg; cine are `dupa` mai vechi decât ultimul șters primește `capat`.
- CORS doar pentru `https://localhost` (aplicația Android). Site-ul e pe aceeași origine.

## Pe telefon

- Un raport nou se vede imediat și se trimite singur când e net. Cele făcute cu v3–v9 rămân doar pe telefon până când omul apasă „Trimite la toți”: nu a știut că le publică.
- „Nu mai e” îl ascunde pe telefonul tău chiar dacă pentru ceilalți rămâne; reapare dacă îl confirmă cineva după tine.
- Rapoartele altora, venite în timpul turei, trebuie anunțate ca oricare altele. Doar cele făcute de tine acum nu te avertizează.
