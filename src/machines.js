// Assemble et anime les machines de l'Assaut (src/ennemis.js). Même mode d'emploi que Robot dans corps.js.
import * as THREE from 'three';
import { PERSOS } from './robots/index.js';
import { matRobot } from './corps.js';
const MAT = {
  base: [0.6, 0.4, 0],
  accent: [0.7, 0.34, 0.04],
  sombre: [0.3, 0.6, 0],
  metal: [1, 0.26, 0],
  lumiere: [0, 0.4, 1],
  or: [1, 0.2, 0.05],
};
const cache = {};
/** réunit des morceaux [géométrie ou liste, matière] en une seule forme colorée */
function piece(L, c) {
  const pos = [],
    nor = [],
    col = [],
    am = [],
    C = new THREE.Color();
  for (const [g, m] of L)
    for (const h of [g].flat()) {
      const q = h.index ? h.toNonIndexed() : h,
        n = q.attributes.position.count;
      C.set(c[m]);
      pos.push(...q.attributes.position.array);
      nor.push(...q.attributes.normal.array);
      for (let i = 0; i < n; i++) {
        col.push(C.r, C.g, C.b);
        am.push(...MAT[m]);
      }
    }
  const G = new THREE.BufferGeometry();
  for (const [n, a] of [
    ['position', pos],
    ['normal', nor],
    ['color', col],
    ['aM', am],
  ])
    G.setAttribute(n, new THREE.Float32BufferAttribute(a, 3));
  return G;
}
const formes = (k) => {
  if (cache[k]) return cache[k];
  const f = PERSOS[k].forme(),
    r = {};
  for (const n in f)
    r[n] = n === 'corps' ? piece(f[n], PERSOS[k].c) : f[n].map((q) => [piece([q], PERSOS[k].c), q[2] || [0, 0, 0]]);
  return (cache[k] = r);
};
export class Machine {
  constructor(kind) {
    this.kind = kind;
    this.g = new THREE.Group();
    this.g2 = new THREE.Group();
    this.g.add(this.g2);
    const F = formes(kind),
      M = (g, p) => {
        const m = new THREE.Mesh(g, matRobot());
        if (p) m.position.set(...p);
        this.g2.add(m);
        return m;
      };
    for (const n in F) this[n] = n === 'corps' ? M(F[n]) : F[n].map(([g, p]) => M(g, p));
    this.t = Math.random() * 9;
    this.ph = 0;
    this.cour = 0;
    this.enc = 0;
  }
  brise() {
    // une machine démontée disparaît dans l'explosion ; ses morceaux sont des débris
    this.casse = true;
    this.g.visible = false;
  }
  repare() {
    this.casse = null;
  }
  anime(p, dt) {
    if (this.casse) return;
    const c = Math.cos(p.yaw),
      s = Math.sin(p.yaw),
      av = -(p.vx * s + p.vz * c),
      la = p.vx * c - p.vz * s,
      v = Math.hypot(av, la);
    this.t += dt;
    this.ph += (v * dt) / (p.ech || 1);
    this.cour += (Math.min(1, v / 3) - this.cour) * Math.min(1, dt * 10);
    this.enc = Math.max(0, p.touche > 0 ? 1 : this.enc - dt * 9);
    PERSOS[this.kind].anime?.(this, p, { t: this.t, dt, v: this.cour, ph: this.ph, av, la });
    this.g.position.set(p.x, p.y, p.z);
    this.g.rotation.y = p.yaw;
    this.g.scale.set(1 + this.enc * 0.16, 1 - this.enc * 0.14, 1 + this.enc * 0.16).multiplyScalar(p.ech || 1);
  }
}
