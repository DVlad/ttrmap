#!/usr/bin/env bash
# Face toate pachetele din date/masive.json în harti/, iar harta țării în public/pachete.
#   date/fa.sh AAAALLZZ dosar-dem AALLZZ AAAA-LL-ZZ.N
# AAAALLZZ e ziua unui build Protomaps (se păstrează circa o săptămână). În dosar-dem stau tile-urile Copernicus
# GLO-30, câte unul pe grad: tot ce atinge tile-urile de zoom 8 ale masivelor, adică N43-N48, E020-E029.
# Ultimele două sunt versiunile din care se iau marcajele: planeta OSM și Overture. Vezi date/marcaje.py.
# Cere pmtiles (go-pmtiles), jq și un Python cu rasterio, mercantile, pillow, pmtiles, shapely, mapbox-vector-tile,
# osmium, pyarrow, fsspec, aiohttp, requests.
set -euo pipefail
cd "$(dirname "$0")/.."
sursa="https://build.protomaps.com/$1.pmtiles"; dem=$2; py=${PYTHON:-python3}
lucru=date/lucru; mkdir -p public/pachete harti "$lucru"
pmtiles extract "$sursa" public/pachete/romania.pmtiles --bbox=20.2,43.5,29.8,48.4 --maxzoom=7
jq -r '.[] | "\(.id) \(.bbox | join(","))"' date/masive.json > "$lucru/masive.txt"
unul() {
  sursa=$1 lucru=$2 py=$3 dem=$4 id=$5 bbox=$6
  exec > "$lucru/$id.log" 2>&1
  pmtiles extract "$sursa" "$lucru/$id.pmtiles" --bbox="$bbox" --maxzoom=15 < /dev/null
  pmtiles extract "$lucru/$id.pmtiles" "harti/$id-harta.pmtiles" --maxzoom=14 < /dev/null
  "$py" date/teren.py --bbox "$bbox" --out "harti/$id-relief.pmtiles" "$dem"/*.tif
  "$py" date/graf.py --tiles "$lucru/$id.pmtiles" --out "harti/$id-graf.bin" "$dem"/*.tif
}
export -f unul
# Câte trei deodată. Dacă unul nu iese, motivul e în date/lucru/<id>.log.
xargs -P 3 -L 1 bash -euo pipefail -c 'unul "$@"' _ "$sursa" "$lucru" "$py" "$dem" < "$lucru/masive.txt"
"$py" date/marcaje.py --planeta "$3" --overture "$4" "$dem"/*.tif
# Potecile marcate rămân în rețea și dacă au access=no, deci rețeaua se face din nou, acum că știm marcajele.
cut -d' ' -f1 "$lucru/masive.txt" | xargs -P 3 -I{} "$py" date/graf.py --tiles "$lucru/{}.pmtiles" --out "harti/{}-graf.bin" --marcate "harti/{}-marcaje.json" "$dem"/*.tif
"$py" date/dificil.py --planeta "$3"
"$py" date/greu.py --planeta "$3" --overture "$4"
"$py" date/inchideri.py
"$py" date/puncte.py --overture "$4" "$dem"/*.tif
"$py" date/nume.py
node date/manifest.mjs
