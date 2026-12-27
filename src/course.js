// Mode Course : des anneaux à passer dans l'ordre, contre la montre et contre le fantôme de son meilleur passage. Seul, sans image.
import { chemin, graphe, Bot } from './bot.js';
import { H } from './robots/commun.js';
import { K, mi } from './arene.js';
/** arrêts en mètres : x, hauteur, z. Chacun est posé sur le point de passage le plus proche. or, argent, bronze en secondes (tests/course.mjs) */
export const CIRCUITS = [
  {
    n: 'Le tour du tapis',
    d: 'Au ras du sol, pour se chauffer.',
    or: 11,
    L: [
      [0.2, 0, 1.35],
      [-0.95, 0, 1.2],
      [-1.2, 0, 0.55],
      [-0.75, 0, -0.35],
      [0, 0, -0.55],
      [0.75, 0, -0.5],
      [0.75, 0, 0.5],
      [0.7, 0, 1.15],
    ],
    de: [0.75, 0, 0.9],
  },
  {
    n: 'Sous le lit',
    d: 'On se plie, on glisse, on ressort par le tiroir.',
    or: 21,
    L: [
      [-0.75, 0, -0.2],
      [-0.94, 0, -1.1],
      [-0.56, 0, -1.3],
      [0, 0, -1.1],
      [0.19, 0, -1.31],
      [0.0, 0, -0.55],
      [0.75, 0, -0.56],
      [1.31, 0.05, -0.56],
      [0.75, 0, -0.2],
      [0.38, 0.52, 0],
    ],
    de: [-0.5, 0, 0.6],
  },
  {
    n: 'Les hauteurs',
    d: 'Bureau, fauteuil, étagère, fenêtre. Ne regarde pas en bas.',
    or: 44,
    L: [
      [0.94, 0.38, -0.19],
      [0.94, 0.74, -0.38],
      [0.1, 1.2, 0],
      [-1.13, 0.83, 0.1],
      [-1.13, 0.74, -0.7],
      [-1.2, 0.95, -1.3],
      [-0.38, 0.8, -1.69],
      [0.56, 0.8, -1.69],
      [1.31, 0.8, -1.69],
      [0.94, 0.74, -0.5],
      [0.38, 0.52, 0],
      [0, 0, 1.2],
    ],
    de: [0.6, 0, 0.6],
  },
  {
    n: 'Le grand tour',
    d: 'Du dessous du lit au sommet de l’étagère. Le vrai défi.',
    or: 60,
    L: [
      [-0.38, 0.62, 0.4],
      [-1.13, 0.74, 0.38],
      [-1.13, 0.95, -1.13],
      [-0.56, 0, -1.31],
      [0.19, 0, -1.5],
      [0, 0, -0.55],
      [0.38, 0.52, 0],
      [0.1, 1.2, 0.1],
      [0.94, 0.74, 0],
      [1.31, 1.18, 0.2],
      [1.13, 2.01, 1.2],
      [0.4, 0, 1.4],
      [-0.95, 0, 1.2],
      [-0.19, 0.5, -1.13],
      [0.56, 0.8, -1.69],
      [0.94, 0.47, -1.2],
      [0.7, 0, 0.5],
    ],
    de: [0.2, 0, 1.2],
  },
];
export const MEDAILLES = [
  ['or', 1],
  ['argent', 1.25],
  ['bronze', 1.7],
];
export const medaille = (c, t) => MEDAILLES.find(([, k]) => t <= CIRCUITS[c].or * k)?.[0] || '';
const noeud = ([x, y, z]) => {
  let b = null,
    bs = 1e9;
  for (const n of graphe()) {
    if (!n.v.length) continue;
    const d = H(n.x - x * K, (n.y - y * K) * 2, n.z - z * K);
    if (d < bs) {
      bs = d;
      b = n;
    }
  }
  return b;
};
/** prépare la course c : S.co3 = { c, i anneau attendu, L anneaux [x, y, z, yaw], t, trace } */
export function prepareCourse(S, c) {
  const C = CIRCUITS[c],
    N = C.L.map(noeud),
    d = noeud(C.de),
    L = N.map((n, i) => {
      const a = N[i - 1] || d,
        b = N[i + 1] || n;
      return [n.x, n.y + (n.pl ? 0.55 : 1.05), n.z, Math.atan2(b.x - a.x, b.z - a.z)];
    });
  S.co3 = { c, i: 0, L, N, t: -3, trace: [], de: d };
}
export function place(S, p) {
  const C = S.co3,
    r = C.L[0];
  S.pose(p, C.de.x, C.de.y + 0.05, C.de.z);
  p.yaw = p.inp.yaw = Math.atan2(-(r[0] - p.x), -(r[2] - p.z));
  C.i = 0;
  C.t = -3;
  C.trace = [];
  C.fini = 0;
}
/** rend 'anneau', 'fin', ou rien */
export function pasCourse(S, p, dt) {
  const C = S.co3;
  if (C.fini) return;
  const t0 = C.t;
  C.t += dt;
  if (C.t < 0) {
    p.stun = Math.max(p.stun, 0.03);
    if (Math.ceil(t0) !== Math.ceil(C.t)) return Math.ceil(C.t) > -3 && 'compte';
    return;
  }
  if (t0 < 0) return 'depart';
  if ((C.trace.length < C.t * 12) | 0) C.trace.push(...[p.x, p.y, p.z, p.yaw].map((v) => Math.round(v * 50)));
  while (C.trace.length / 4 < C.t * 12) C.trace.push(...[p.x, p.y, p.z, p.yaw].map((v) => Math.round(v * 50)));
  const r = C.L[C.i];
  if (H(p.x - r[0], (p.y + mi(p) - r[1]) * 0.85, p.z - r[2]) > 1.5) return;
  C.i++;
  if (C.i < C.L.length) return 'anneau';
  C.fini = 1;
  return 'fin';
}
/** place du fantôme à l'instant t : [x, y, z, yaw] */
export function fantome(g, t) {
  const n = g.length / 4,
    u = Math.max(0, t * 12),
    i = Math.min(n - 1, u | 0),
    j = Math.min(n - 1, i + 1),
    f = Math.min(1, u - i),
    v = (k) => {
      const a = g[i * 4 + k],
        b = g[j * 4 + k];
      let d = b - a;
      if (k === 3) d = Math.atan2(Math.sin(d / 50), Math.cos(d / 50)) * 50;
      return (a + d * f) / 50;
    };
  return [v(0), v(1), v(2), v(3)];
}
/** robot qui court le circuit, pour mesurer les temps et vérifier que chaque anneau s'atteint */
export class Coureur extends Bot {
  pense(S, p, dt) {
    const C = S.co3;
    if (C.fini) return;
    const n = C.N[C.i];
    this.t = 9;
    this.droit = 0; // monte bien droit, sans se cogner sous les meubles
    this.cib = null;
    this.vu = this.pres = false;
    if (n !== this.but || (!this.ch.length && p.ground)) {
      this.but = n;
      this.va(p, n);
      if (!this.ch.length) this.ch = [n];
    }
    if (p.vy > 1) this.bloc = 0; // une longue montée n'est pas un blocage
    super.pense(S, p, dt);
    p.inp.tir = false;
  }
}
export { chemin };
