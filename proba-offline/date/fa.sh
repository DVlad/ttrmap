#!/usr/bin/env bash
# Face toate pachetele din date/masive.json în harti/, iar harta țării în public/pachete.
#   date/fa.sh AAAALLZZ dosar-dem AALLZZ AAAA-LL-ZZ.N
# AAAALLZZ e ziua unui build Protomaps (se păstrează circa o săptămână). În dosar-dem stau tile-urile Copernicus
# GLO-30, câte unul pe grad: tot ce atinge tile-urile de zoom 8 ale masivelor, adică N45-N46, E022-E026.
# Ultimele două sunt versiunile din care se iau marcajele: planeta OSM și Overture. Vezi date/marcaje.py.
# Cere pmtiles (go-pmtiles), jq și un Python cu rasterio, mercantile, pillow, pmtiles, shapely, mapbox-vector-tile,
# osmium, pyarrow, fsspec, aiohttp, requests.
set -euo pipefail
cd "$(dirname "$0")/.."
sursa="https://build.protomaps.com/$1.pmtiles"; dem=$2; py=${PYTHON:-python3}
lucru=date/lucru; mkdir -p public/pachete harti "$lucru"
pmtiles extract "$sursa" public/pachete/romania.pmtiles --bbox=20.2,43.5,29.8,48.4 --maxzoom=7
jq -r '.[] | "\(.id) \(.bbox | join(","))"' date/masive.json | while read -r id bbox; do
  pmtiles extract "$sursa" "$lucru/$id.pmtiles" --bbox="$bbox" --maxzoom=15 < /dev/null
  pmtiles extract "$lucru/$id.pmtiles" "harti/$id-harta.pmtiles" --maxzoom=14 < /dev/null
  "$py" date/teren.py --bbox "$bbox" --out "harti/$id-relief.pmtiles" "$dem"/*.tif
  "$py" date/graf.py --tiles "$lucru/$id.pmtiles" --out "harti/$id-graf.bin" "$dem"/*.tif
done
"$py" date/marcaje.py --planeta "$3" --overture "$4" "$dem"/*.tif
"$py" date/puncte.py --overture "$4" "$dem"/*.tif
node date/manifest.mjs
