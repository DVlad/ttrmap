#!/usr/bin/env bash
# Face pachetul pentru /opt/ttrmap: tot ce ajunge pe server, fără hărțile mari din site/harti și site/pachete, care sunt deja acolo.
# Manifestele, fișierele cu puncte și traseele 3D sunt mici, deci vin cu el.
#   deploy/impacheteaza.sh DOSAR      -> DOSAR/ttrmap/ și DOSAR/ttrmap-fara-harti.zip
# Înainte: `npm run build`, APK-ul de release (README, „Aplicația de Android”) și `dotnet publish` în rapoarte/publicat/.
set -euo pipefail
stop() { echo "impacheteaza: $*" >&2; exit 1; }

[ $# = 1 ] || stop "spune dosarul de ieșire: deploy/impacheteaza.sh DOSAR"
rad=$(cd "$(dirname "$0")/.." && pwd)
mkdir -p "$1"; iesire=$(cd "$1" && pwd)
p=$iesire/ttrmap; zip=$iesire/ttrmap-fara-harti.zip
[ ! -e "$p" ] && [ ! -e "$zip" ] || stop "în $iesire e deja un pachet; alege alt dosar sau șterge-l"

apk=$rad/android/app/build/outputs/apk/release/app-release.apk
api=$rad/rapoarte/publicat
[ -f "$rad/dist/index.html" ] || stop "lipsește dist/ (npm run build)"
[ -f "$rad/dist/plimbare/motor.js" ] || stop "lipsește dist/plimbare: fă-l din ../proba-3d (README de acolo), apoi npm run build"
[ ! -e "$rad/dist/trasee3d" ] || stop "dist/ e al APK-ului de probă (TRASEE_IN_APK); refă npm run build fără el"
[ -f "$rad/harti/3d.json" ] || stop "lipsesc traseele 3D din harti/: node construieste.mjs … --trasee, în ../proba-3d"
[ -f "$apk" ] || stop "lipsește APK-ul de release"
[ -f "$api/Rapoarte" ] || stop "lipsește rapoarte/publicat/Rapoarte (dotnet publish)"
[ -f "$api/filme.json" ] || stop "lipsește rapoarte/publicat/filme.json: fă traseele 3D (../proba-3d) înainte de dotnet publish"
unzip -p "$apk" assets/public/index.html | cmp -s - "$rad/dist/index.html" || stop "APK-ul e făcut din alt dist/; refă-l"
file -b "$api/Rapoarte" | grep -q 'ELF 64-bit.*x86-64' || stop "rapoarte/publicat/Rapoarte nu e un program Linux x86-64"

# Se copiază doar ce e numit aici, nu dosare întregi: așa nu ajunge în pachet o bază de date rămasă de la probe.
umask 022
mkdir -p "$p/site/apk" "$p/api"
cp "$rad/deploy/docker-compose.yml" "$rad/deploy/Caddyfile" "$rad/deploy/zapada.sh" "$p/"
cp "$rad/dist/index.html" "$rad/dist/loc.html" "$rad/dist/iesire.html" "$rad/dist/cont.html" "$rad/dist/nume.json" "$rad/dist/dificil.json" "$rad/dist/inchideri.json" "$p/site/"
cp -r "$rad/dist/assets" "$rad/dist/maplibre" "$rad/dist/plimbare" "$p/site/"
cp "$apk" "$p/site/apk/harta.apk"
install -m 755 "$api/Rapoarte" "$p/api/Rapoarte"
install -m 644 "$api/filme.json" "$p/api/filme.json"
find "$api" -maxdepth 1 -name '*.so' -exec install -m 755 -t "$p/api" {} +

rau=$(find "$p" \( -name '*.db*' -o -name '*.sqlite*' -o -name 'date*' -o -name copii \) -print)
[ -z "$rau" ] || stop "nu au ce căuta în pachet: $rau"

(cd "$p" && find . -type f ! -name 'SHA256SUMS*' -printf '%P\n' | LC_ALL=C sort | xargs -d '\n' sha256sum > SHA256SUMS)
mkdir -p "$p/site/harti" "$p/site/pachete"
cp "$rad"/harti/manifest.json "$rad"/harti/*-puncte.json "$p/site/harti/"
# Hărțile schimbate față de cele de pe site, dacă sunt: HARTI="fagaras-graf.bin bucegi-graf.bin".
for f in ${HARTI:-}; do cp "$rad/harti/$f" "$p/site/harti/"; done
# Traseele 3D (../proba-3d) sunt mici: lista și fișierele lor vin toate. Lista se copiază pe server ultima.
cp "$rad"/harti/3d.json "$rad"/harti/3d-*.bin "$p/site/harti/"
cp "$rad/public/pachete/manifest.json" "$p/site/pachete/"
# Hărțile mari nu sunt în pachet, dar lista lor arată dacă cele de pe server sunt cele cu care s-a făcut aplicația.
if [ -f "$rad/harti/manifest.json" ] && [ -f "$rad/public/pachete/manifest.json" ]; then
	{ (cd "$rad" && sha256sum harti/*) ; (cd "$rad/public" && sha256sum pachete/*); } | sed 's|  |  site/|' > "$p/SHA256SUMS.harti"
fi
(cd "$iesire" && zip -qrX "$zip" ttrmap)
echo "$zip"; (cd "$iesire" && sha256sum "${zip##*/}"); du -h "$zip" | cut -f1
