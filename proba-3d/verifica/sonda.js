// în pagină: caută spate de suprafață la vedere, stânci pe potecă, bolovani în aer, trepte
async ({ pas, dela, panala }) => {
  const { THREE, scena, cam, r, lume, punct, calca, cota, langa, lung, ap } = __T, rez = { spate: [], drum: [], aer: [], trepte: [] };
  const W = 480, H = 300, rt = new THREE.WebGLRenderTarget(W, H), px = new Uint8Array(W * H * 4), ren = r.render.bind(r); r.render = () => {};
  const mats = new Map(), dupaId = [], desc = (m) => { const g = m.geometry; g.boundingSphere ?? g.computeBoundingSphere(); const c = g.boundingSphere.center.clone(); if (!m.isInstancedMesh) c.applyMatrix4(m.matrixWorld); return `${m.isInstancedMesh ? "I" : "M"}:${g.type}:${m.material.type ?? "arr"}:${m.userData.stanca ? "stanca" : ""}:r${g.boundingSphere.radius.toFixed(1)}@${c.x.toFixed(0)},${c.z.toFixed(0)}`; };
  const mat = (m, fata) => { let q = mats.get(m); if (!q) { const id = dupaId.length + 1; dupaId.push(m); q = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { id: { value: new THREE.Vector3((id & 255) / 255, (id >> 8) / 255, fata ? 1 : 0) } }, vertexShader: "#include <common>\nvoid main(){\n#include <begin_vertex>\n#include <project_vertex>\n}", fragmentShader: "uniform vec3 id; void main(){ gl_FragColor = vec4(id.xy, id.z > 0.5 && !gl_FrontFacing ? 1.0 : 0.0, 1.0); }" }); mats.set(m, q); } return q; };
  const negru = new THREE.Color(0), ray = new THREE.Raycaster(), jos = new THREE.Vector3(), dir = new THREE.Vector3();
  const plin = (m) => { const a = Array.isArray(m.material) ? m.material[0] : m.material; return !(a.transparent || a.alphaTest > 0 || a.side === THREE.BackSide || a.isShaderMaterial); };
  const treceri = [];
  for (let s = dela; s < panala; s += pas) for (const [y, p] of [[0, 0], [1.4, -0.05], [-1.4, -0.05], [3.14, 0]]) treceri.push([s, y, p]);
  for (const [s, y, p] of treceri) {
    await __cadru(s, y, p); const puse = [], ascunse = [], fund = scena.background; scena.updateMatrixWorld();
    const c = []; scena.traverseVisible((m) => { if (m.isMesh || m.isPoints || m.isLine || m.isSprite) c.push(m); });
    for (const m of c) { if (!m.isMesh || !plin(m)) { m.visible = false; ascunse.push(m); } else { const a = Array.isArray(m.material) ? m.material[0] : m.material; puse.push([m, m.material]); m.material = mat(m, a.side === THREE.FrontSide); } }
    const um = r.shadowMap.enabled; r.shadowMap.enabled = false; r.setRenderTarget(rt); r.setClearColor(negru, 1); r.clear(); ren(scena, cam); r.readRenderTargetPixels(rt, 0, 0, W, H, px); r.setRenderTarget(null); r.shadowMap.enabled = um;
    for (const [m, a] of puse) m.material = a; for (const m of ascunse) m.visible = true;
    const n = new Map(); for (let i = 0; i < px.length; i += 4) if (px[i + 2] > 128) { const id = px[i] + px[i + 1] * 256; const e = n.get(id) ?? [0, 0, 0]; e[0]++; e[1] += (i / 4) % W; e[2] += Math.floor(i / 4 / W); n.set(id, e); }
    for (const [id, [k, a, b]] of n) if (k >= 25 && dupaId[id - 1].geometry.boundingSphere.radius < 500) rez.spate.push([s, y, k, Math.round(a / k), H - Math.round(b / k), desc(dupaId[id - 1])]);
    if (y === 0) { // ce lovești mergând
      const l = c.filter((m) => m.isMesh && plin(m) && (m.geometry.boundingSphere?.radius ?? 0) < 200); 
      for (let q = Math.max(0, s - 2); q < Math.min(panala, s + pas); q += 2) { const a = punct(q), b = punct(q + 2), ya = calca(a.x, a.z), yb = calca(b.x, b.z); for (const h of [0.7, 1.5]) { jos.set(a.x, ya + h, a.z); dir.set(b.x - a.x, yb - ya, b.z - a.z); ray.far = dir.length(); ray.near = 0; ray.set(jos, dir.normalize()); for (const m of l) m.material.side === THREE.FrontSide && (m.__f = 1, m.material.side = THREE.DoubleSide); const x = ray.intersectObjects(l, false)[0]; for (const m of l) if (m.__f) { m.material.side = THREE.FrontSide; m.__f = 0; } if (x) rez.drum.push([Math.round(q), h, desc(x.object)]); } }
    }
  }
  if (dela === 0) {
    const v = new THREE.Vector3(), M = new THREE.Matrix4();
    lume.updateMatrixWorld(true);
    for (const [m] of ap()) { if (!m.userData.stanca) continue; const g = m.geometry, P = g.attributes.position, st = Math.max(1, Math.floor(P.count / 400)), n = m.isInstancedMesh ? m.count : 1;
      for (let i = 0; i < n; i++) { if (m.isInstancedMesh) { m.getMatrixAt(i, M); M.premultiply(m.matrixWorld); } else M.copy(m.matrixWorld); let mi = 1e9, X = 0, Z = 0; for (let k = 0; k < P.count; k += st) { v.fromBufferAttribute(P, k).applyMatrix4(M); const d = v.y - cota(v.x, v.z); if (d < mi) { mi = d; X = v.x; Z = v.z; } } if (mi > 0.08) rez.aer.push([+mi.toFixed(2), Math.round(X), Math.round(Z), desc(m)]); } }
    // cojile de stâncă: cât ies din pământ față de cât cere rețeta
    rez.coji = []; const poz = new Map(ap().filter(([m]) => m.userData.stanca && !m.isInstancedMesh).map(([m]) => [m.position.x.toFixed(2) + "," + m.position.z.toFixed(2), m]));
    for (const [s, l, lung, lat, h, fel] of __traseu.reteta.aflorimente ?? []) { const q = langa(s, l), m = poz.get(q.x.toFixed(2) + "," + q.z.toFixed(2)); if (!m) continue; const P = m.geometry.attributes.position; let mx = -9; for (let i = 0; i < P.count; i += 2) mx = Math.max(mx, P.getY(i) + m.position.y - cota(P.getX(i) + m.position.x, P.getZ(i) + m.position.z)); const e = langa(s, l + Math.sign(l) * lat), r1 = cota(e.x, e.z) - cota(q.x, q.z); if (mx > 1.5 * h + 0.5 || mx < 0.12) rez.coji.push([s, l, lung, lat, h, fel ?? "strate", +mx.toFixed(1), +r1.toFixed(1)]); }
    let u = null; for (let s = 0; s <= lung; s += 1) { const p = punct(s), y = calca(p.x, p.z); if (u !== null && Math.abs(y - u) > 0.7) rez.trepte.push([s, +(y - u).toFixed(2)]); u = y; }
  }
  return rez;
}
