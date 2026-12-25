#!/bin/sh
# Aduce pe server zăpada făcută zilnic de .github/workflows/zapada.yml. Se pune în cron, la trei ore:
#   40 */3 * * * /opt/ttrmap/zapada.sh
# Ce e deja pe server rămâne la loc dacă arhiva nouă nu vine întreagă. Fără nimic nou, nu se descarcă nimic.
set -eu
tinta=${1:-/opt/ttrmap/site/harti/zapada}
lucru=$tinta.lucru
arhiva=$tinta.tar.gz
trap 'rm -rf "$lucru" "$arhiva.nou"' EXIT
rm -rf "$lucru"; mkdir -p "$tinta" "$lucru"
set -- -fsSL --retry 3 --max-time 300 -R -o "$arhiva.nou"
[ ! -f "$arhiva" ] || set -- "$@" -z "$arhiva"
curl "$@" "${ZAPADA:-https://github.com/DVlad/ttrmap/releases/download/zapada/zapada.tar.gz}"
[ -s "$arhiva.nou" ] || exit 0
# Doar fișierele pe care le știm, fără dosare și fără legături.
tar xzf "$arhiva.nou" -C "$lucru" --strip-components=1 --no-same-owner --wildcards 'zapada/*.pmtiles' zapada/lista.json
for f in "$lucru"/*.pmtiles; do [ "$(head -c 7 "$f")" = PMTiles ] || { echo "zapada: ${f##*/} nu e PMTiles" >&2; exit 1; }; done
[ -s "$lucru/lista.json" ] || { echo "zapada: lipsește lista" >&2; exit 1; }
chmod 644 "$lucru"/*
mv "$lucru"/*.pmtiles "$tinta/"
mv "$lucru/lista.json" "$tinta/"
mv "$arhiva.nou" "$arhiva"
