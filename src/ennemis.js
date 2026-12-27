// Les machines du mode Assaut : réglages, attaques, et leur forme en 3D (faite de calcul, sans fichier). Même forme que src/robots/*.js.
// cout : poids dans une manche ; des : première manche où elle paraît ; masse : 1 = repoussée normalement ; taille : ombre au sol.
import * as THREE from 'three';
import { mi, solSous, voit, rayon } from './arene.js';
import { H, R, arrondi, sortir, cercle } from './robots/commun.js';
const ROUGE = '#ff5a3c',
  B = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y, z),
  C = (r, h, x = 0, y = 0, z = 0, s = 14, r2 = r) => new THREE.CylinderGeometry(r2, r, h, s).translate(x, y, z),
  S = (r, x = 0, y = 0, z = 0) => new THREE.SphereGeometry(r, 18, 12).translate(x, y, z),
  T = (r, e, x = 0, y = 0, z = 0) => new THREE.TorusGeometry(r, e, 8, 24).rotateX(Math.PI / 2).translate(x, y, z),
  tour = (n, f) => Array.from({ length: n }, (_, i) => f((i / n) * Math.PI * 2, i)),
  /** coups portés à tout ce qui est adverse dans une boule */
  souffle = (S, p, r, d, s, de = p.id, eq) => {
    S.autour(p.x, p.y + mi(p), p.z, r, (q, l) => {
      const o = S.J.get(de);
      if (q === p || (eq === undefined ? !S.ennemi(o || p, q) : q.eq !== eq)) return;
      S.blesse(q, d * (1 - (l / r) * 0.4), de, s, { sec: 1, tous: eq !== undefined });
      const m = Math.max(0.5, H(q.x - p.x, q.z - p.z));
      S.impulsion(q, ((q.x - p.x) / m) * 9, 4, ((q.z - p.z) / m) * 9);
    });
  },
  morsure = (r, d) => (S, p) => {
    if (!S.auth) return;
    let b = null,
      bs = r;
    for (const q of S.vivants())
      if (S.ennemi(p, q)) {
        const l = H(q.x - p.x, (q.y - p.y) * 0.8, q.z - p.z);
        if (l < bs) {
          bs = l;
          b = q;
        }
      }
    if (b) S.blesse(b, d, p.id, 'morsure');
  };
// bases communes à toutes les machines
const machine = (o) => ({
  foe: 1,
  titre: '',
  vit: 1,
  taille: 0.8,
  masse: 1,
  e: ROUGE,
  c: { base: '#343a46', accent: '#e8482c', sombre: '#16181d', metal: '#9aa3a6', lumiere: '#ff5a3c', or: '#ffb52e' },
  icones: {},
  mort: {},
  bot: {},
  ...o,
});
const dard = { cad: 1.7, projectile: 'dard', matiere: ['cran', 2600] };
export const ENNEMIS = {
  puce: machine({
    n: 'Puce',
    hp: 15,
    vit: 0.86,
    ech: 0.5,
    masse: 1.5,
    taille: 0.45,
    cout: 1,
    des: 1,
    pts: 10,
    tir: { cad: 1, contact: 1, lance: morsure(1.55, 6), matiere: ['cran', 3200] },
    bot: { colle: 1, approche: 14, portee: 1.5 },
    forme: () => ({
      corps: [
        [S(0.42).scale(1, 0.62, 1.15).translate(0, 0.46, 0), 'base'],
        [B(0.5, 0.1, 0.62, 0, 0.72, 0.02), 'accent'],
        [B(0.36, 0.09, 0.08, 0, 0.5, -0.47), 'lumiere'],
        [C(0.03, 0.3, -0.12, 0.85, 0.2, 6), 'metal'],
        [C(0.03, 0.3, 0.12, 0.85, 0.2, 6), 'metal'],
      ],
      // deux groupes de pattes qui alternent
      pattes: [0, 1].map((k) => [
        [-1, 1, -1, 1, -1, 1]
          .map((s, i) => [s, (i >> 1) - 1])
          .filter((_, i) => (i + (i >> 1)) % 2 === k)
          .map(([s, z]) =>
            B(0.42, 0.07, 0.08, 0.2, 0, 0)
              .rotateZ(-0.7)
              .rotateY(s < 0 ? Math.PI : 0)
              .translate(s * 0.3, 0.38, z * 0.28),
          ),
        'metal',
      ]),
    }),
    anime(m, p, { t, v, ph }) {
      m.pattes?.forEach((g, i) => {
        g.rotation.x = Math.sin(ph * 5 + i * Math.PI) * 0.35 * v;
        g.position.y = Math.max(0, Math.sin(ph * 5 + i * Math.PI + 1)) * 0.12 * v;
      });
      const a = p.an === 'tir' ? Math.max(0, 1 - p.anT * 4) : 0;
      m.corps.position.z = -a * 0.35;
      m.corps.position.y = Math.sin(t * 9) * 0.02;
      m.corps.rotation.x = a * 0.5;
    },
  }),
  frelon: machine({
    n: 'Frelon',
    hp: 20,
    vit: 0.72,
    ech: 0.6,
    vole: 1,
    masse: 1.6,
    taille: 0.4,
    cout: 1.6,
    des: 2,
    pts: 15,
    tir: { ...dard },
    bot: { garde: 7, haut: 2.6, vtir: 19, portee: 20 },
    forme: () => ({
      corps: [
        [S(0.4).scale(1, 0.75, 1.3).translate(0, 0.9, 0), 'base'],
        [B(0.62, 0.12, 0.3, 0, 0.98, 0.1), 'accent'],
        [B(0.44, 0.13, 0.1, 0, 0.9, -0.48), 'lumiere'],
        [new THREE.ConeGeometry(0.12, 0.42, 10).rotateX(Math.PI).translate(0, 0.5, 0.1), 'metal'],
        [B(1.3, 0.07, 0.1, 0, 1.12, 0), 'sombre'],
      ],
      ailes: [-0.62, 0.62].map((x) => [
        [B(0.62, 0.02, 0.09, 0, 0, 0), B(0.09, 0.02, 0.62, 0, 0, 0)].map((g) => g.translate(0, 0, 0)),
        'metal',
        [x, 1.2, 0],
      ]),
    }),
    anime(m, p, { t, dt, av, la }) {
      m.ailes?.forEach((g, i) => (g.rotation.y += dt * (i ? 34 : -34)));
      m.corps.rotation.set(-av * 0.045, 0, -la * 0.045);
      m.g2.position.y = Math.sin(t * 3.2) * 0.1;
    },
  }),
  meche: machine({
    n: 'Mèche',
    hp: 18,
    vit: 1.02,
    ech: 0.6,
    taille: 0.55,
    cout: 1.8,
    des: 3,
    pts: 15,
    c: { base: '#23262d', accent: '#ffb52e', sombre: '#111317', metal: '#9aa3a6', lumiere: '#ff3b1f' },
    e: '#ff9a2e',
    tir: { cad: 9, contact: 1, lance: () => {}, matiere: ['blanc', 900] },
    a1: { cd: 9, i: 'amorce' },
    bot: { colle: 1, approche: 14, portee: 0, a1: (d) => d < 2.7, sur: 1 },
    /** la mèche allumée, elle saute même si elle rate */
    pas(S, p, dt) {
      if (p.meche > 0 && (p.meche -= dt) <= 0 && S.auth && !p.mort) S.tue(p, null, 'meche');
    },
    /** abattue avant : elle éclate aussi, et ce sont ses voisines qui prennent */
    meurt(S, p, q, s) {
      if (s === 'meche') return;
      S.dit({ k: 'ecl', x: arrondi(p.x), y: arrondi(p.y + 0.6), z: arrondi(p.z), r: 3.4 });
      if (q) souffle(S, p, 3.4, 34, 'boum', q.id, p.eq);
    },
    forme: () => ({
      corps: [
        [S(0.62).translate(0, 0, 0), 'base'],
        [T(0.62, 0.06), 'accent'],
        [T(0.62, 0.06).rotateX(Math.PI / 2), 'accent'],
        [C(0.16, 0.16, 0, 0.62, 0), 'metal'],
        [S(0.13, 0, 0.76, 0), 'lumiere'],
      ],
    }),
    anime(m, p, { t, ph }) {
      const a = p.meche > 0 ? 1 : 0;
      m.corps.position.y = 0.64;
      m.corps.rotation.x = -ph * 1.6;
      m.g2.scale.setScalar(a ? 1 + Math.abs(Math.sin(t * 26)) * 0.35 : 1);
    },
  }),
  sauteur: machine({
    n: 'Sauteur',
    hp: 38,
    vit: 0.62,
    ech: 0.75,
    taille: 0.7,
    cout: 2.6,
    des: 4,
    pts: 25,
    tir: { ...dard, cad: 2.4 },
    a1: { cd: 3.6, i: 'bondir' },
    bot: { approche: 11, vtir: 19, portee: 14, a1: (d) => d < 13 && d > 2, sur: 1 },
    forme: () => ({
      corps: [
        [C(0.46, 0.5, 0, 0.3, 0, 8, 0.36), 'base'],
        [T(0.46, 0.07, 0, 0.16, 0), 'accent'],
        [B(0.4, 0.12, 0.1, 0, 0.38, -0.4), 'lumiere'],
        [C(0.2, 0.16, 0, 0.62, 0), 'metal'],
      ],
      ressort: [
        [
          tour(5, (_, i) => T(0.3 - i * 0.015, 0.045, 0, 0.16 + i * 0.17, 0)).concat([C(0.4, 0.1, 0, 0.05, 0)]),
          'metal',
        ],
      ],
    }),
    anime(m, p, { t, dt }) {
      const c = p.ground ? 0.62 + Math.abs(Math.sin(t * 5)) * 0.25 : 1.25;
      m.k = (m.k ?? 0.8) + (c - (m.k ?? 0.8)) * Math.min(1, dt * 14);
      m.ressort[0].scale.y = m.k;
      m.corps.position.y = 0.95 * m.k;
    },
  }),
  blinde: machine({
    n: 'Blindé',
    hp: 78,
    vit: 0.46,
    ech: 0.95,
    masse: 0.35,
    taille: 1.1,
    cout: 4,
    des: 6,
    pts: 45,
    tir: { cad: 1.5, projectile: 'ecrou', matiere: ['metal', 700] },
    bot: { approche: 8, vtir: 22, portee: 22, face: 1 },
    /** sa plaque arrête presque tout ce qui vient de face */
    encaisse(S, p, d, q, base) {
      if (!base || !q) return d;
      const x = q.x - p.x,
        z = q.z - p.z,
        l = H(x, z) || 1;
      if ((-Math.sin(p.yaw) * x - Math.cos(p.yaw) * z) / l > 0.55) {
        S.fxp({ t: 'pare', id: p.id });
        return d * 0.22;
      }
      return d * 1.15;
    },
    forme: () => ({
      corps: [
        [B(1.1, 0.75, 1.1, 0, 0.8, 0.12), 'base'],
        [B(0.7, 0.4, 0.7, 0, 1.35, 0.15), 'sombre'],
        [B(0.44, 0.1, 0.06, 0, 1.4, -0.22), 'lumiere'],
        [B(0.8, 0.5, 0.12, 0, 0.8, 0.72), 'accent'],
        [C(0.05, 0.5, 0.3, 1.6, 0.3, 6), 'metal'],
        [B(0.26, 0.42, 1.3, -0.6, 0.24, 0.1), 'sombre'],
        [B(0.26, 0.42, 1.3, 0.6, 0.24, 0.1), 'sombre'],
      ],
      plaque: [
        [
          [
            B(1.7, 1.35, 0.14, 0, 0.86, -0.72),
            B(0.16, 1.45, 0.2, -0.5, 0.86, -0.76),
            B(0.16, 1.45, 0.2, 0.5, 0.86, -0.76),
          ],
          'metal',
        ],
      ],
    }),
    anime(m, p, { t, v }) {
      const a = p.an === 'tir' ? Math.max(0, 1 - p.anT * 4) : 0;
      m.corps.position.set(0, Math.sin(t * 30) * 0.012 * v, a * 0.16);
      m.plaque[0].position.z = a * 0.1 + (p.touche > 0 ? 0.08 : 0);
    },
  }),
  tourelle: machine({
    n: 'Tourelle',
    hp: 32,
    vit: 0.6,
    ech: 0.9,
    taille: 0.7,
    cout: 3,
    des: 8,
    pts: 35,
    tir: { cad: 99, contact: 1, lance: () => {}, matiere: ['metal', 2600] },
    a1: { cd: 4.2, i: 'pointe' },
    bot: { approche: 17, portee: 0, a1: (d) => d < 24, sur: 1, pose: 1 },
    forme: () => ({
      corps: [
        [B(0.5, 0.42, 0.7, 0, 1.36, 0.05), 'base'],
        [B(0.56, 0.12, 0.4, 0, 1.6, 0.1), 'accent'],
        [
          C(0.07, 1, 0, 0, 0, 10)
            .rotateX(Math.PI / 2)
            .translate(0, 1.36, -0.75),
          'metal',
        ],
        [S(0.1, 0, 1.36, -1.26), 'lumiere'],
      ],
      pied: [
        [
          [
            C(0.1, 0.5, 0, 0.92, 0),
            ...tour(3, (a) => B(0.09, 0.95, 0.09, 0, 0.42, 0).rotateZ(0.42).translate(0.3, 0, 0).rotateY(a)),
          ],
          'sombre',
        ],
      ],
    }),
    anime(m, p) {
      m.corps.position.y = 1.36 * 0;
      m.corps.rotation.x = 0;
      m.corps.position.z = p.an === 'pointe' && p.anT > 1 && p.anT < 1.4 ? (1.4 - p.anT) * 0.8 : 0;
    },
  }),
  diviseur: machine({
    n: 'Diviseur',
    hp: 46,
    vit: 0.6,
    ech: 0.85,
    taille: 0.9,
    cout: 3,
    des: 7,
    pts: 30,
    tir: { cad: 1.9, projectile: 'ecrou', matiere: ['metal', 1100] },
    bot: { approche: 8, vtir: 22, portee: 18 },
    /** se casse en trois puces */
    meurt(S, p) {
      for (let i = 0; i < 3; i++)
        S.arrive?.('puce', { x: p.x + Math.cos(i * 2.1) * 0.7, y: p.y + 0.2, z: p.z + Math.sin(i * 2.1) * 0.7 }, 1);
    },
    forme: () => ({
      corps: [0, 1, 2]
        .map((i) => [
          [
            B(0.42, 0.42, 0.42, i < 2 ? (i - 0.5) * 0.5 : 0, i < 2 ? 0.5 : 0.98, 0.22),
            B(0.42, 0.42, 0.42, i < 2 ? (i - 0.5) * 0.5 : 0, i < 2 ? 0.5 : 0.98, -0.26),
          ],
          ['base', 'accent', 'sombre'][i],
        ])
        .concat([
          [B(0.22, 0.09, 0.05, 0, 1, -0.5), 'lumiere'],
          [B(0.2, 0.07, 0.05, -0.25, 0.54, -0.5), 'lumiere'],
          [B(0.2, 0.07, 0.05, 0.25, 0.54, -0.5), 'lumiere'],
        ]),
      pieds: [0, 1].map((k) => [[B(0.2, 0.3, 0.36, (k - 0.5) * 0.56, 0.15, 0)], 'metal']),
    }),
    anime(m, p, { t, v, ph }) {
      m.pieds.forEach((g, i) => (g.position.z = Math.sin(ph * 2 + i * Math.PI) * 0.22 * v));
      m.corps.position.y = Math.abs(Math.sin(ph * 2)) * 0.08 * v;
      m.corps.rotation.z = Math.sin(t * 2.4) * 0.05;
    },
  }),
  soudeur: machine({
    n: 'Soudeur',
    hp: 30,
    vit: 0.62,
    ech: 0.65,
    vole: 1,
    masse: 1.4,
    taille: 0.45,
    cout: 3,
    des: 9,
    pts: 35,
    e: '#ff4fb0',
    c: { base: '#3a3446', accent: '#ff4fb0', sombre: '#17141d', metal: '#b0a8bd', lumiere: '#ff7fd0' },
    tir: { ...dard, cad: 3 },
    bot: { garde: 11, haut: 3.4, vtir: 19, portee: 18 },
    /** répare la machine la plus abîmée autour de lui */
    pas(S, p, dt) {
      if (!S.auth || p.mort || (p.soudT = (p.soudT ?? 1) - dt) > 0) return;
      p.soudT = 1;
      let b = null,
        bs = 0.95;
      for (const q of S.vivants())
        if (q !== p && q.eq === p.eq && !q.boss && q.hp / q.max < bs && H(q.x - p.x, q.y - p.y, q.z - p.z) < 9) {
          bs = q.hp / q.max;
          b = q;
        }
      if (b) {
        S.dit({ k: 'soin', id: b.id, hp: Math.min(b.max, Math.round(b.hp + b.max * 0.14)) });
        S.dit({ k: 'lien', c: '#ff4fb0', L: [p, b].map((q) => [arrondi(q.x), arrondi(q.y + mi(q)), arrondi(q.z)]) });
      }
    },
    forme: () => ({
      corps: [
        [T(0.55, 0.13, 0, 0.9, 0), 'base'],
        [S(0.3, 0, 0.9, 0), 'accent'],
        [S(0.13, 0, 0.9, -0.26), 'lumiere'],
        [C(0.07, 0.4, 0, 0.56, 0, 8, 0.12), 'metal'],
      ],
      ailes: [[tour(3, (a) => B(0.5, 0.03, 0.16, 0.62, 0, 0).rotateY(a)), 'metal', [0, 1.06, 0]]],
    }),
    anime(m, p, { t, dt }) {
      m.ailes[0].rotation.y += dt * 11;
      m.g2.position.y = Math.sin(t * 2.3) * 0.12;
      m.corps.rotation.z = Math.sin(t * 1.7) * 0.12;
    },
  }),
  doree: machine({
    n: 'Puce dorée',
    hp: 60,
    vit: 1.02,
    ech: 0.7,
    masse: 0.8,
    taille: 0.6,
    cout: 0,
    des: 99,
    pts: 150,
    e: '#ffd24a',
    c: { base: '#c9921e', accent: '#ffe08a', sombre: '#5a3d08', metal: '#ffd24a', lumiere: '#fff2b8', or: '#ffd24a' },
    tir: { cad: 99, contact: 1, lance: () => {}, matiere: ['metal', 3200] },
    bot: { fuit: 1, portee: 0 },
  }),
};
ENNEMIS.doree.forme = ENNEMIS.puce.forme;
ENNEMIS.doree.anime = ENNEMIS.puce.anime;

// ---------------------------------------------------------------- actions
ENNEMIS.meche.actions = {
  amorce: {
    faire(S, p) {
      p.meche = 0.8;
      S.zone(p, { y0: 'saute', x: p.x, y: p.y, z: p.z, r: 3.1, tel: 0.72, life: 1.1, d: 24, suit: 1 });
    },
    son(A, p, q) {
      A.souffle(0.6, q, 900, 6000, 0.7, 2.5, 'bandpass', 0.4);
      A.grain(0.6, q, 'crepite', 0.7, 3000, { g: 12 });
    },
  },
};
ENNEMIS.sauteur.actions = {
  bondir: {
    faire(S, p) {
      const c = p.bot?.cib;
      if (!S.auth || !c) return;
      const x = c.x + c.vx * 0.35,
        z = c.z + c.vz * 0.35,
        y = solSous(x, z, c.y + 0.4)[0],
        t = 0.95;
      S.impulsion(p, (x - p.x) / t / 0.72, 9.4 + Math.max(0, y - p.y) * 0.9, (z - p.z) / t / 0.72, 1);
      p.libre = t;
      S.dit({
        k: 'zone',
        z: { id: p.id, y0: 'ecrase', x: arrondi(x), y: arrondi(y), z: arrondi(z), r: 2.7, tel: 1, life: 1.35, d: 15 },
      });
    },
    son(A, p, q) {
      A.corps(0.6, q, 120, 420, 0.25, 'triangle', 0.2);
      A.joue('metalM', 0.6, q, 1.4);
    },
  },
};
ENNEMIS.tourelle.actions = {
  pointe: {
    faire(S, p) {
      const c = p.bot?.cib;
      if (S.auth && c)
        S.dit({
          k: 'zone',
          z: { id: p.id, y0: 'laser', c: c.id, x: p.x, y: p.y, z: p.z, r: 1, tel: 1.15, life: 1.4, d: 17 },
        });
    },
    son(A, p, q) {
      A.corps(0.35, q, 500, 1500, 1.1, 'sawtooth', 0.05);
    },
  },
};
/** direction du rayon d'une tourelle : elle suit la cible, puis se fige un instant avant de tirer */
const pointe = (S, z, o) => {
  const c = S.J.get(z.c),
    x = o.x,
    y = o.y + 1.25,
    zz = o.z;
  if (c && (z.t < z.tel - 0.38 || !z.v)) {
    const l = H(c.x - x, c.y + mi(c) - y, c.z - zz) || 1;
    z.v = [(c.x - x) / l, (c.y + mi(c) - y) / l, (c.z - zz) / l];
  }
  const v = z.v || [0, 0, 1],
    r = rayon(x, y, zz, v[0] * 34, v[1] * 34, v[2] * 34),
    l = (r ? r.t : 1) * 34;
  return { x, y, z: zz, v, l };
};
// ---------------------------------------------------------------- tirs
ENNEMIS.frelon.tirs = {
  dard: {
    v: 19,
    d: 6,
    r: 0.2,
    vie: 2.2,
    couleur: '#ff7a4a',
    marque: null,
    trainee: [[1.9, 0.5, 0.2], 0.07],
    trait: [2, 0.6, 0.25],
    forme: ({ E }) => [new THREE.SphereGeometry(0.17, 12, 8).scale(0.8, 0.8, 1.6), E('#ff7a4a', 2.6), 80],
  },
};
ENNEMIS.blinde.tirs = {
  ecrou: {
    v: 22,
    d: 9,
    r: 0.3,
    vie: 2,
    g: 3,
    couleur: '#ffb45c',
    trainee: [[1.7, 0.8, 0.2], 0.1],
    trait: [1.8, 0.8, 0.25],
    forme: ({ G, E }) => [G.c(0.26, 0.2, 6).rotateX(Math.PI / 2), E('#ffb45c', 1.8), 60],
    tourne: (o, b, t) => o.rotateZ(t * 14),
  },
};
// tir des mouches alliées
ENNEMIS.soudeur.tirs = {
  mouchette: {
    v: 34,
    d: 5,
    r: 0.22,
    vie: 0.9,
    guide: 5,
    couleur: '#d9ff7a',
    marque: null,
    trainee: [[1.2, 1.9, 0.5], 0.04],
    trait: [1.3, 2, 0.6],
    forme: ({ E }) => [new THREE.SphereGeometry(0.09, 8, 6).scale(1, 1, 2.2), E('#d9ff7a', 2.4), 60],
  },
};
// ---------------------------------------------------------------- zones
ENNEMIS.meche.zones = {
  saute: {
    partout: 1,
    frappe(S, z, p, l, touche) {
      if (H(l, p.y + mi(p) - z.y - 0.6) < z.r + 0.3) touche(p, 1);
    },
    danger: sortir,
    secoue: 1,
    cree(X, g, z, c, add) {
      cercle(X, g, z, '#ff7a2e', add);
    },
    anime(X, g, z, { S, tel }) {
      const o = S.J.get(z.id);
      if (o && z.t < tel) {
        z.x = o.x;
        z.y = o.y;
        z.z = o.z;
        g.position.set(z.x, solSous(z.x, z.z, z.y + 0.3)[0], z.z);
        X.lueur(z.x, z.y + 0.9, z.z, 0.5, '#ff7a2e', 0.06, 2);
      }
    },
    eclate: (X, z) => explosion(X, z.x, z.y + 0.6, z.z, z.r),
    son: (A, z) => boum(A, z),
  },
};
ENNEMIS.sauteur.zones = {
  ecrase: {
    partout: 1,
    frappe(S, z, p, l, touche) {
      if (l < z.r + 0.3 && Math.abs(p.y - z.y) < 1.1 && touche(p, 1))
        S.impulsion(p, ((p.x - z.x) / (l || 1)) * 7, 6, ((p.z - z.z) / (l || 1)) * 7);
    },
    danger: sortir,
    secoue: 1,
    cree(X, g, z, c, add) {
      cercle(X, g, z, c, add);
    },
    eclate(X, z) {
      X.onde(z.x, z.y, z.z, z.r * 1.4, ROUGE, 0.5, 3);
      X.fumee(z.x, z.y + 0.2, z.z, 8, [0.6, 0.58, 0.52], 0.8, 4, 0.7, 0.3);
      X.lance('tole', z.x, z.y + 0.2, z.z, 6, 5, { p: { s: 0.08 } });
    },
    son(A, z) {
      A.corps(0.8, z, 120, 30, 0.4);
      A.joue('metalL', 0.6, z, 0.7);
    },
  },
};
ENNEMIS.tourelle.zones = {
  laser: {
    partout: 1,
    pas(S, z, o, dt) {
      if (o.mort) {
        z.life = 0;
        return;
      }
      o.stun = Math.max(o.stun, 0.05);
      const q = pointe(S, z, o),
        [dx, dy, dz] = q.v;
      o.yaw = o.inp.yaw = Math.atan2(-dx, -dz);
      if (z.t < z.tel || z.f) return;
      z.f = 1;
      for (const p of S.vivants())
        if (S.ennemi(o, p)) {
          const X = p.x - q.x,
            Y = p.y + mi(p) - q.y,
            Z = p.z - q.z,
            u = X * dx + Y * dy + Z * dz;
          if (
            u > 0 &&
            u < q.l + 0.4 &&
            H(X - dx * u, (Y - dy * u) * 0.65, Z - dz * u) < 0.62 &&
            S.blesse(p, z.d, z.id, 'laser', { esquivable: 1, fort: 1 })
          )
            S.impulsion(p, dx * 8, 3, dz * 8);
        }
    },
    cree(X, g) {
      const m = X.o.dbl('#ff3b1f', 2.2);
      g.r = new THREE.Mesh(
        new THREE.CylinderGeometry(1, 1, 1, 8, 1, true).rotateX(Math.PI / 2).translate(0, 0, 0.5),
        m,
      );
      g.r.frustumCulled = false;
      g.add(g.r);
    },
    anime(X, g, z, { S, tel, t }) {
      const o = S.J.get(z.id);
      if (!o || o.mort) return (g.visible = false);
      const q = pointe(S, z, o),
        feu = z.t >= tel,
        fige = z.t > tel - 0.38;
      g.position.set(q.x, q.y, q.z);
      g.r.lookAt(q.x + q.v[0], q.y + q.v[1], q.z + q.v[2]);
      const w = feu ? 0.16 * Math.max(0, 1 - (z.t - tel) / 0.22) : fige ? 0.035 + 0.015 * Math.sin(t * 70) : 0.014;
      g.r.scale.set(w, w, q.l);
      if (feu && !g.f) {
        g.f = 1;
        X.flash(q.x, q.y, q.z, 4, '#ff5a3c', 2, 0.15);
        const e = [q.x + q.v[0] * q.l, q.y + q.v[1] * q.l, q.z + q.v[2] * q.l];
        X.gerbe(...e, 14, [1, 0.6, 0.3], 7);
      }
    },
    son(A, z) {
      A.corps(0.9, z, 1900, 90, 0.35, 'sawtooth', 0.6);
      A.joue('zap', 0.7, z, 0.8);
      A.souffle(0.6, z, 7000, 400, 0.3, 0.6);
    },
  },
};
// ---------------------------------------------------------------- image et son des explosions, partagés avec les cartes
export function explosion(X, x, y, z, r, c = '#ff8a3c') {
  X.dome(x, y, z, r, c, 0.4);
  X.flash(x, y, z, r * 2.4, c, 3, 0.25);
  X.gerbe(x, y, z, 26, [1, 0.6, 0.25], r * 3.6);
  X.fumee(x, y, z, 9, [0.16, 0.15, 0.15], r * 0.4, 3, 1, 0.5);
  X.onde(x, solSous(x, z, y + 0.2)[0], z, r * 1.2, c, 0.45);
}
export function boum(A, p, v = 1) {
  A.corps(v, p, 190, 26, 0.5);
  A.souffle(v * 0.9, p, 2600, 90, 0.5, 0.5, 'lowpass');
  A.grain(v * 0.7, p, 'crepite', 0.4, 1200, { g: 10 });
}
// ---------------------------------------------------------------- fil des éliminations
ENNEMIS.puce.mort = {
  morsure: 'en le grignotant',
  dard: 'avec un dard',
  ecrou: "d'un écrou",
  meche: 'en sautant',
  saute: "dans l'explosion",
  ecrase: "en l'écrasant",
  laser: 'au rayon',
  boum: "dans l'explosion",
  eclats: 'aux tirs explosifs',
  arcs: 'par la foudre',
  feu: 'par le feu',
  epine: 'sur ses pointes',
  ondesq: 'en esquivant',
  chute: 'en lui tombant dessus',
  mouchette: 'avec ses mouches',
  fort: 'avec son champ de force',
};
export { voit, R };
