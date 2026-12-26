// Pôle, L'Aimant
import * as THREE from 'three';
import { mi } from '../arene.js';
import { H, R, POSES, dir, cercle, esquiver } from './commun.js';
/** un pôle se colle à un mur ou à un robot ; au deuxième, les deux se rejoignent */
function colle(S, o, t, sur) {
  const P = { id: o.id, c: t.c, sur: sur?.id ?? null, x: t.x, y: t.y, z: t.z, t: 0 };
  const a = S.poles.find((q) => q.id === o.id);
  S.fxp({ t: 'colle', c: t.c, x: t.x, y: t.y, z: t.z });
  if (!a) {
    S.poles.push(P);
    return;
  }
  S.poles.push(P);
  if (!S.auth) return;
  const pos = (q) => {
      const s = q.sur != null && S.J.get(q.sur);
      return s && !s.mort ? [s.x, s.y + mi(s), s.z] : [q.x, q.y, q.z];
    },
    A = pos(a),
    B = pos(P),
    va = (q, F, T2) => {
      const s = q.sur != null && S.J.get(q.sur);
      if (!s || s.mort) return;
      const d = [T2[0] - F[0], T2[1] - F[1], T2[2] - F[2]],
        m = Math.max(1, H(...d));
      if (S.blesse(s, a.sur != null && P.sur != null && a.sur !== P.sur ? 25 : 27, o.id, 'poles', { fort: 1 }))
        S.impulsion(s, (d[0] / m) * 23, (d[1] / m) * 20 + 3, (d[2] / m) * 23, 1);
    };
  if (a.sur === P.sur && P.sur != null) {
    const s = S.J.get(P.sur);
    if (s) {
      S.blesse(s, 20, o.id, 'poles');
      S.impulsion(s, 0, 8, 0);
    }
  } else {
    va(a, A, B);
    va(P, B, A);
  }
  S.dit({ k: 'joint', id: o.id, a: A, b: B });
}
export default {
  n: 'Pôle',
  titre: "L'Aimant",
  hp: 98,
  vit: 1,
  taille: 0.98,
  c: {
    base: '#e6e2ee',
    accent: '#6b3fb5',
    sombre: '#17141f',
    metal: '#a7a4b4',
    lumiere: '#c08bff',
    bleu: '#2a6bff',
    rouge: '#ff3b3b',
  },
  e: '#b47bff',
  tir: {
    n: 'Rivets',
    d: 'Des rivets qui courbent un peu vers la cible.',
    cad: 0.27,
    projectile: 'rivet',
    matiere: ['cran', 1700],
    son(A, v, p) {
      A.corps(v * 0.5, p, 900, 140, 0.09, 'sawtooth', 0.6);
      A.joue('metalP', v * 0.5, p, 1.7);
    },
  },
  a1: {
    n: 'Deux pôles',
    cd: 7,
    i: 'poles',
    d: "Pose un pôle, puis l'autre, sur un mur ou un robot : les deux se rejoignent violemment.",
    /** un premier pôle, puis l'autre */
    joue(S, p) {
      if (!S.poles.some((q) => q.id === p.id)) {
        S.agit(p, 'pole', { c: 0 });
        p.c1 = 0.35;
      } else {
        p.c1 = this.cd;
        S.agit(p, 'pole', { c: 1 });
      }
    },
  },
  a2: {
    n: 'Inversion',
    cd: 9,
    i: 'inversion',
    d: 'Pendant une seconde, tout tir qui arrive repart vers son tireur.',
  },
  ter: {
    jp: '大磁界',
    ro: 'Daijikai',
    n: 'Le Grand Aimant',
    d: 'La polarité bascule : tout le monde est soulevé, puis plaqué au sol.',
    contre: "Esquive au moment de l'éclair.",
    // fonctions du décor
    glsl: /* glsl */ `
float dipole(vec2 p,float s){
  vec2 a=p-vec2(s,0),b=p+vec2(s,0);
  return atan(a.y,a.x)-atan(b.y,b.x);
}`,
    // lointain : d direction du regard, t temps
    ciel: /* glsl */ `vec3 c=vec3(.018,.010,.040);
      vec2 p=vec2(atan(d.x,-d.z),d.y*1.6-.25);
      float f=dipole(p,1.);
      float l=pow(.5+.5*cos(f*14.+t*.7),10.);
      vec3 q=mix(vec3(1.1,.12,.16),vec3(.10,.30,1.3),smoothstep(-1.,1.,-p.x));
      c+=l*q*.5*exp(-abs(p.y)*.7);
      c+=q*.05/(.03+min(dot(p-vec2(1,0),p-vec2(1,0)),dot(p+vec2(1,0),p+vec2(1,0))));
      c+=step(.997,h21(floor(d.xy*90.)))*.4;
      return c;`,
    // surfaces : P point, N normale, V vers la caméra, p point à plat, d distance au centre, occ ombre de la chambre
    dom: /* glsl */ `float f=dipole(P.xz*.16,1.);
      float l=pow(.5+.5*cos(f*18.-t*1.2),6.);
      vec3 q=mix(vec3(1.,.12,.16),vec3(.12,.32,1.3),smoothstep(-5.,5.,-P.x));
      float gr=mix(.5,h21(floor(P.xz*7.)),clamp(1.4-fwidth(P.x+P.z)*7.,0.,1.));
      vec3 c=vec3(.03,.024,.05)*(.5+occ)+l*q*(.18+.35*gr)*exp(-d*.02);
      return c+q*.03;`,
    zone: 'bascule',
    lampe: 60,
    pas(S, T, cib, Z) {
      T.n = 2.3;
      Z({ y0: 'bascule', x: T.x, y: T.y, z: T.z, r: T.r, tel: 0.7, life: 1.5, d: 17 });
    },
    // prise de la voix pour outils/assets.mjs : fichier, début en s, vitesse, pause la plus longue en s (0.3)
    prise: ['pole-42', 0, 1],
    voix({ s, ret, osc, sor }) {
      for (const [d, f] of [
        [0.013, 0.31],
        [0.021, 0.47],
      ]) {
        const [r, h] = ret(d, 0.6);
        osc('sine', f * 9, 0.0035, r.delayTime);
        s.connect(r);
        h.connect(sor);
      }
      return { gain: 0.8 };
    },
    decor({ g, r, M, mk, cer, G, fusion }) {
      for (const [c, e, s] of [
        ['#1c46b8', '#0c2a90', 1],
        ['#b81c1c', '#900c0c', -1],
      ])
        mk(fusion([G.b(4, 13, 4, 0, 6.5, 0), G.b(4.6, 1, 4.6, 0, 13, 0)]), M(c, 0.4, 0.3, e), 7, (o, i) => {
          const a = (s > 0 ? 0 : Math.PI) + (i - 3) * 0.42;
          o.position.set(Math.cos(a) * 32, 0, Math.sin(a) * 32);
          o.rotation.y = -a;
          o.scale.y = 0.6 + r() * 0.9;
        });
      g.a = mk(new THREE.IcosahedronGeometry(0.5, 0), M('#8a8794', 1, 0.3), 120, (o, i) => {
        cer(o, i, 120, 16, 50, r() * 22);
        o.rotation.set(r() * 6, r() * 6, 0);
        o.scale.setScalar(0.3 + r() * 1.8);
      });
    },
  },
  corps: { ep: 0.285, ha: 0.122, deploie: [2.95, 0.1, 0.12, 0.1, 0.1, 0.45] },
  icones: {
    poles: '<path d="M5 4v8a7 7 0 0 0 14 0V4h-4.5v8a2.5 2.5 0 0 1-5 0V4zM5 8h4.5M14.5 8H19"/>',
    inversion: '<path d="M4 8h13l-4-4M20 16H7l4 4"/>',
    tir: '<path d="M4 8h5v8H4zM9 12h11M16.5 8.5 20 12l-3.5 3.5"/>',
  },
  mort: { rivet: 'aux rivets', poles: 'entre deux pôles' },
  bot: { vtir: 52, a2: (dist) => dist < 16 },
  /** Inversion : cercle devant le robot */
  aura(X, p) {
    if (!(p.renv > 0)) return;
    const [dx, dy, dz] = dir(p.yaw, p.pitch);
    X.add.met(p.x + dx * 0.9, p.y + 1.2 + dy * 0.9, p.z + dz * 0.9, 0, 0, 0, {
      k: 3,
      r: 0.9 + Math.random() * 0.2,
      vie: 0.07,
      c: [1.2, 0.6, 2.4],
      a: 0.5,
    });
  },
  /** pôles posés */
  image(X, S) {
    for (const q of S.poles) {
      const s = q.sur != null && S.J.get(q.sur),
        x = s ? s.x : q.x,
        y = s ? s.y + mi(s) : q.y,
        z = s ? s.z : q.z;
      if (Math.random() < 0.6) X.lueur(x, y, z, 0.45, q.c ? '#ff3b3b' : '#2a6bff', 0.1, 2);
      if (Math.random() < 0.4) {
        const a = R(6.28);
        X.add.met(x + Math.cos(a), y + R(-0.6, 0.6), z + Math.sin(a), -Math.cos(a) * 4, 0, -Math.sin(a) * 4, {
          k: 1,
          r: 0.02,
          vie: 0.2,
          c: q.c ? [2.4, 0.3, 0.3] : [0.3, 0.7, 2.6],
        });
      }
    }
  },
  actions: {
    pole: {
      pose: POSES.avant,
      faire(S, p, d) {
        S.tire(p, 'pole', d, { lat: d.c ? 0.3 : -0.3, c: d.c });
        return { c: d.c };
      },
      son(A, p, q) {
        A.corps(0.6, q, 300, 760, 0.16, 'square', 0.5);
        A.joue('metalM', 0.5, q, 1.3);
      },
    },
    inversion: {
      pose: POSES.large,
      faire(S, p) {
        p.renv = 1.1;
      },
      son(A, p, q) {
        A.corps(0.6, q, 700, 90, 0.5, 'sawtooth', 0.8);
        A.souffle(0.5, q, 4000, 500, 0.5, 3);
      },
    },
  },
  recus: {
    joint(S, e) {
      S.poles = S.poles.filter((q) => q.id !== e.id);
      S.fxp({ t: 'joint', a: e.a, b: e.b });
    },
  },
  evenements: {
    colle(f, { X, A }) {
      A.joue('metalL', 0.6, f, 1.4);
      X.gerbe(f.x, f.y, f.z, 8, f.c ? [1, 0.2, 0.2] : [0.2, 0.4, 1], 5);
    },
    joint(f, { X, A }) {
      const [a, b] = [f.a, f.b],
        n = 24;
      for (let i = 0; i < n; i++) {
        const u = i / n,
          x = a[0] + (b[0] - a[0]) * u,
          y = a[1] + (b[1] - a[1]) * u,
          z = a[2] + (b[2] - a[2]) * u;
        X.lueur(x, y, z, 0.3, u < 0.5 ? '#2a6bff' : '#ff3b3b', 0.3);
        X.gerbe(x, y, z, 1, [0.8, 0.4, 1], 4);
      }
      const c = { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, z: (a[2] + b[2]) / 2 };
      X.flash(c.x, c.y, c.z, 8, '#b47bff', 3, 0.3);
      A.corps(1, c, 90, 420, 0.18, 'sawtooth', 0.8);
      A.joue('metalL', 1, c, 0.6);
      A.corps(0.9, c, 160, 26, 0.5);
    },
    renvoi(f, { X, A, P }) {
      A.joue('plaqueP', 0.8, P, 1.8);
      A.corps(0.4, P, 500, 1600, 0.08, 'square', 0.5);
      X.lueur(P.x, P.y + 1.3, P.z, 1.2, '#b47bff', 0.15);
    },
  },
  tirs: {
    rivet: {
      v: 52,
      d: 6.6,
      r: 0.3,
      vie: 0.9,
      guide: 1.6,
      couleur: '#b98aff',
      trainee: [[1, 0.4, 2], 0.055],
      trait: [1.1, 0.5, 2.2],
      forme: ({ E }) => [new THREE.CapsuleGeometry(0.07, 0.16, 3, 8).rotateX(Math.PI / 2), E('#b98aff', 2.2)],
    },
    pole: {
      v: 48,
      d: 4,
      r: 0.4,
      vie: 0.9,
      contact: colle,
      couleur: '#c9a6ff',
      trainee: (b) => [b.c ? [2.2, 0.3, 0.3] : [0.2, 0.6, 2.4], 0.1],
      trait: (b) => (b.c ? [2.4, 0.3, 0.3] : [0.2, 0.6, 2.6]),
      teinte: (b) => (b.c ? '#ff3b3b' : '#2a6bff'),
      marque: null,
      forme: ({ E }) => [new THREE.IcosahedronGeometry(0.2, 2), E('#ffffff', 2)],
    },
  },
  zones: {
    bascule: {
      frappe(S, z, p, l, touche) {
        if (!touche(p, 1)) return;
        S.impulsion(p, 0, 12, 0, 1);
        p.chute = 0.42;
      },
      danger: esquiver,
      alerte: (z, ennemi) => ennemi && ['Bascule : esquive !', 0.8],
      cree: (X, g, z, c, add) => cercle(X, g, z, '#b47bff', add),
      eclate(X, z, S) {
        const { x, y, z: w } = z;
        X.flash(x, y + 5, w, 20, '#b47bff', 3, 0.3);
        for (const p of S.J.values())
          if (!p.mort)
            for (let i = 0; i < 16 * X.q.dens; i++)
              X.add.met(p.x + R(-1, 1), p.y + R(2), p.z + R(-1, 1), 0, R(8, 20), 0, {
                k: 1,
                r: 0.03,
                vie: 0.4,
                c: i % 2 ? [2.4, 0.3, 0.3] : [0.3, 0.7, 2.6],
                f: 1,
              });
      },
      son(A) {
        A.corps(0.9, null, 60, 340, 0.4, 'sawtooth', 1);
        A.corps(0.9, null, 300, 28, 0.8);
      },
    },
  },
};
