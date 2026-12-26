// Remplace un seul robot dans robots.glb, sans toucher aux autres. Le jeu charge toujours un fichier unique, de même poids.
const lis = (b) => {
  const n = b.readUInt32LE(12);
  return { j: JSON.parse(b.subarray(20, 20 + n).toString('utf8')), bin: b.subarray(20 + n + 8) };
};
export function remplace(base, seul, nom) {
  const A = lis(base),
    B = lis(seul),
    du = (o) => o.name.split('-')[0] === nom;
  if (!B.j.nodes.length || !B.j.nodes.every(du)) throw new Error(`le fichier exporté ne contient pas seulement ${nom}`);
  // à la place de l'ancien robot, ou rangé par ordre alphabétique s'il est nouveau
  let i = A.j.nodes.findIndex(du);
  if (i < 0) i = A.j.nodes.findIndex((o) => o.name.split('-')[0] > nom);
  if (i < 0) i = A.j.nodes.length;
  const garde = A.j.nodes.map((o) => [A, o]).filter(([, o]) => !du(o)),
    avant = A.j.nodes.slice(0, i).filter((o) => !du(o)).length,
    N = [...garde.slice(0, avant), ...B.j.nodes.map((o) => [B, o]), ...garde.slice(avant)];
  const J = { ...A.j, nodes: [], meshes: [], accessors: [], bufferViews: [] },
    morceaux = [];
  // deux morceaux identiques ne sont rangés qu'une fois, comme le fait Blender
  const deja = new Map();
  let pos = 0;
  const accesseur = (S, k) => {
    const a = { ...S.j.accessors[k] },
      v = { ...S.j.bufferViews[a.bufferView] },
      d = S.bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength),
      vide = -d.length & 3;
    const { bufferView: _, ...info } = a,
      cle = JSON.stringify([info, v.target]) + d.toString('latin1');
    if (deja.has(cle)) return deja.get(cle);
    a.bufferView = J.bufferViews.push({ ...v, byteOffset: pos }) - 1;
    morceaux.push(d, Buffer.alloc(vide));
    pos += d.length + vide;
    deja.set(cle, J.accessors.push(a) - 1);
    return deja.get(cle);
  };
  for (const [S, o] of N) {
    const m = S.j.meshes[o.mesh];
    J.meshes.push({
      ...m,
      primitives: m.primitives.map((p) => ({
        ...p,
        attributes: Object.fromEntries(Object.entries(p.attributes).map(([n, k]) => [n, accesseur(S, k)])),
        indices: accesseur(S, p.indices),
      })),
    });
    J.nodes.push({ ...o, mesh: J.meshes.length - 1 });
  }
  J.scenes = [{ ...A.j.scenes[0], nodes: J.nodes.map((_, k) => k) }];
  J.buffers = [{ byteLength: pos }];
  let t = Buffer.from(JSON.stringify(J));
  t = Buffer.concat([t, Buffer.alloc(-t.length & 3, 32)]);
  const e = Buffer.alloc(20),
    f = Buffer.alloc(8);
  e.write('glTF', 0);
  e.writeUInt32LE(2, 4);
  e.writeUInt32LE(28 + t.length + pos, 8);
  e.writeUInt32LE(t.length, 12);
  e.write('JSON', 16);
  f.writeUInt32LE(pos, 0);
  f.write('BIN\0', 4);
  return Buffer.concat([e, t, f, ...morceaux]);
}
