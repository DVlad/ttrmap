# pag.sh <id>: pagina de probă (motorul din repo + mânere de audit)
R=$(cd "$(dirname "$0")/../.." && pwd); O=${O:-/tmp/verifica/pag}; mkdir -p $O; T=$(mktemp -d /tmp/pg-XXXX); cp -r $R/proba-3d/src $R/proba-3d/*.mjs $R/proba-3d/pagina.html $T/; mkdir $T/date; cp $R/proba-3d/date/$1.json $T/date/
python3 - $T/src/main.ts <<'P'
import sys
p=sys.argv[1];t=open(p).read();a='  if (proba) { Object.assign(globalThis, { __cadru'
assert t.count(a)==1
t=t.replace(a,'  if (proba) Object.assign(globalThis, { __T: { THREE, scena, cam, r, lume, punct, calca, cota: calcaCota, langa, lung: LUNGIME, ap: () => apropiate(lume), cod } });\n'+a).replace('import { calca, clamp,','import { cota as calcaCota, langa, calca, clamp,')
open(p,'w').write(t)
P
node $T/construieste.mjs ${BUILDER:?dosarul frontend din DVlad/builder} ${PACHETE:?dosarul cu three și esbuild} --pagina $1 $O/$1.html | cut -c1-200; rm -r $T
