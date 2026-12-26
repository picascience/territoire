// Sied, Le Stratège
import * as THREE from 'three';
import { POSES, R, auSol, mur, sortir, cercle } from './commun.js';
/** flèches qui tombent du ciel ; point : où tombe la suivante */
function fleches(X, z, n, point) {
  for (let i = 0; i < n * (0.4 + X.q.dens); i++) {
    const [x, zz] = point();
    X.add.met(x, z.y + 13, zz, 0, -62, 0, { k: 1, r: 0.05, vie: 0.2, c: [0.9, 1.3, 2], f: 0 });
    if (X.tm.length < 40)
      X.tm.push({
        t: 0.2,
        f: () => {
          X.gerbe(x, z.y + 0.1, zz, 2, [0.8, 0.9, 1], 4, { ny: 0.8 });
        },
      });
  }
}
export default {
  n: 'Sied',
  titre: 'Le Stratège',
  hp: 105,
  vit: 0.98,
  taille: 1.02,
  c: { base: '#1c4f9c', accent: '#c9d3dc', sombre: '#14161c', metal: '#a9b2ba', lumiere: '#6fc3ff' },
  e: '#58b4ff',
  tir: {
    n: 'Carreaux',
    d: "Trois carreaux d'acier d'un coup.",
    cad: 0.5,
    recul: 0.9,
    matiere: ['crepite', 2200],
    lance(S, p, d) {
      for (let i = -1; i <= 1; i++)
        S.tire(p, 'carreau', d, { lat: 0.3 + i * 0.1, dw: i * 0.012 || 1e-9, dy: i ? 0 : 0.06 });
    },
    son(A, v, p) {
      A.joue('bois', v * 0.5, p, 1.5);
      A.joue('clic', v * 0.5, p, 1.1);
      for (let i = 0; i < 2; i++) A.souffle(v * 0.4, p, 3400, 900, 0.1 + i * 0.05, 2);
    },
  },
  a1: { n: 'Volée', cd: 9, i: 'volee', d: "Une pluie de flèches sur l'endroit visé." },
  a2: { n: 'Ligne de boucliers', cd: 11, i: 'boucliers', d: 'Un mur qui arrête les tirs adverses, pas les tiens.' },
  ter: {
    jp: '最後の戦線',
    ro: 'Saigo no sensen',
    n: 'La Dernière Ligne',
    d: 'Un champ de bataille où les volées tombent par bandes.',
    contre: 'Cours vers les bandes restées sombres.',
    // lointain : d direction du regard, t temps
    ciel: /* glsl */ `float y=max(d.y,0.);
      vec3 c=mix(vec3(.95,.42,.14),vec3(.12,.17,.32),pow(y,.42));
      vec2 p=d.xz/(y+.12);
      float f=fbm(p*.9+vec2(t*.03,0));
      c=mix(c,vec3(.10,.08,.11),smoothstep(.42,.75,f)*.75*smoothstep(0.,.08,y));
      c+=vec3(1.2,.5,.12)*pow(max(dot(d,normalize(vec3(.4,.05,-1))),0.),24.);
      float hl=.03+.045*fbm(vec2(atan(d.x,d.z)*5.,2.));
      c=mix(vec3(.05,.035,.04),c,smoothstep(hl,hl+.006,d.y));
      return c;`,
    // surfaces : P point, N normale, V vers la caméra, p point à plat, d distance au centre, occ ombre de la chambre
    dom: /* glsl */ `float f=fbm(p*.7),g=mix(.5,vn(p*9.),clamp(1.4-fwidth(p.x+p.y)*9.,0.,1.));
      vec3 c=mix(vec3(.17,.115,.06),vec3(.23,.20,.08),f)*(.65+.6*g);
      c=mix(c,vec3(.09,.055,.035),smoothstep(.5,.62,fbm(p*.23+4.)));
      float s=max(dot(N,normalize(vec3(.4,.35,-1))),0.);
      return c*(vec3(.50,.52,.72)*.8*occ+vec3(2.4,1.15,.45)*(s*.8+.15));`,
    zone: 'bande',
    lampe: 60,
    pas(S, T, cib, Z) {
      const R = S.rnd;
      T.n = 1.25;
      const a = (S.angle = (S.angle || 0) + 1) % 2,
        s = (R() * 2) | 0;
      for (let i = -2; i <= 2; i++)
        if ((i + 2 + s) % 2 === 0)
          Z({
            y0: 'bande',
            a,
            x: T.x + (a ? 0 : i * 5.2),
            z: T.z + (a ? i * 5.2 : 0),
            y: 0,
            r: 2.6,
            tel: 0.85,
            life: 1.5,
            d: 18,
          });
    },
    // prise de la voix pour outils/assets.mjs : fichier, début en s, vitesse, pause la plus longue en s (0.3)
    prise: ['sied-11', 0, 1],
    voix({ c, F, ch }) {
      ch(F('highpass', 330), F('peaking', 1500, 7), F('lowpass', 3600));
      const w = c.createWaveShaper();
      w.curve = Float32Array.from({ length: 257 }, (_, i) => Math.tanh((i / 128 - 1) * 3.5));
      ch(w);
      return { gain: 0.8 };
    },
    decor({ g, r, M, mk, G, fusion }) {
      const bou = fusion([
        G.b(1.5, 2.6, 0.14, 0, 1.4, 0),
        G.c(0.3, 0.3, 14)
          .rotateX(Math.PI / 2)
          .translate(0, 1.6, 0.1),
        G.c(0.05, 4.6, 6).translate(0.95, 2.3, -0.3),
        new THREE.ConeGeometry(0.13, 0.5, 6).translate(0.95, 4.8, -0.3),
      ]);
      for (const [c, s] of [
        ['#2f5f9f', 1],
        ['#8a2f2a', -1],
      ])
        mk(bou, M(c, 0.6, 0.45), 60, (o, i) => {
          o.position.set(((i % 30) - 14.5) * 1.8 + r() * 0.3, 0, s * (24 + ((i / 30) | 0) * 3 + r() * 0.4));
          if (s > 0) o.rotation.y = Math.PI;
        });
      mk(
        fusion([
          G.b(0.3, 0.3, 6, 0, 1.6, 0),
          G.b(5, 0.22, 0.22, 0, 1.9, -2.2),
          G.b(0.3, 2, 0.3, -0.8, 0.8, 1),
          G.b(0.3, 2, 0.3, 0.8, 0.8, 1),
          G.c(0.09, 6, 6)
            .rotateX(Math.PI / 2)
            .translate(0, 1.95, -0.6),
        ]),
        M('#4b3420', 0.1, 0.8),
        10,
        (o, i) => {
          o.position.set(((i % 5) - 2) * 11, 0, i < 5 ? 34 : -34);
          o.rotation.y = i < 5 ? 0 : Math.PI;
        },
      );
      const dr = fusion([G.c(0.07, 9, 6).translate(0, 4.5, 0), G.b(0.05, 2.2, 3.4, 0, 7.6, 1.7)]);
      mk(dr, M('#c9d3dc', 0.1, 0.8), 16, (o, i) => {
        o.position.set(((i % 8) - 3.5) * 7, 0, i < 8 ? 29 : -29);
        o.rotation.y = 1.2 + r() * 0.4;
      });
    },
  },
  corps: {
    ep: 0.33,
    ha: 0.131,
    deploie: [1.62, 0.05, 0.05, 0.5, 1.4, 0.5],
    deux: 1,
    garde: (p, d) => d > 0,
    vue(b, d) {
      if (d > 0) return;
      b.x = 0.35;
      b.a = 1.35;
      b.z = 0.25;
    },
    // le bras gauche tient toujours le bouclier
    apres(B) {
      B.avantG.rotation.x = 1.0;
      B.brasG.rotation.x = 0.45 + B.brasG.rotation.x * 0.3;
    },
  },
  icones: {
    volee:
      '<path d="M5 3v11M12 6v12M19 3v11M2.5 11.5 5 14l2.5-2.5M9.5 15.5 12 18l2.5-2.5M16.5 11.5 19 14l2.5-2.5M4 21.5h16"/>',
    boucliers:
      '<path d="M8 5 2.5 6.5V12c0 4 2.5 6 5.5 7.5 3-1.5 5.5-3.5 5.5-7.5V6.5zM13.5 5.6 16 5l5.5 1.5V12c0 4-2.5 6-5.5 7.5"/>',
    tir: '<path d="M3 21 20 4M14 4h6v6M3 14l9-9M10 21l9-9"/>',
  },
  mort: { carreau: 'au carreau', volee: 'sous une Volée' },
  bot: { vtir: 74, a2: (dist) => dist > 6 },
  actions: {
    volee: {
      pose: POSES.avant,
      faire(S, p, d) {
        const q = S.vise(p, d, 24);
        S.zone(p, { y0: 'volee', x: q.x, y: auSol(q), z: q.z, r: 3.8, tel: 0.5, life: 1.65, tick: 0.14, d: 5.2 });
        return { q };
      },
      son(A, p) {
        for (let i = 0; i < 7; i++) A.joue('lame', 0.25, p, R(1.4, 2), { dans: 0.2 + i * R(0.06, 0.12) });
        A.souffle(0.6, p, 900, 4200, 0.6, 2, 'bandpass', 0.3);
      },
    },
    boucliers: {
      pose: POSES.large,
      faire: (S, p, d) => mur(S, p, d, { hx: 2.4, hz: 0.14, bl: false, life: 5.5, hp: 110 }),
      image(f, { X, S }) {
        const q = S.murs.at(-1);
        if (q) X.fumee(q.cx, q.y0, q.cz, 10, [0.6, 0.58, 0.5], 0.8, 2.5);
      },
      son(A, p, q) {
        for (let i = 0; i < 4; i++) A.joue(i % 2 ? 'metalL' : 'plaqueL', 0.6, q, R(0.6, 0.9), { dans: i * 0.05 });
      },
    },
  },
  murs: {
    est: (m) => !m.bl,
    max: 8,
    forme: ({ G, M, fusion }) => [
      fusion([
        ...[-2, -1, 0, 1, 2].flatMap((i) => [
          G.b(0.9, 2.3, 0.1, i * 0.95, 1.25, 0),
          G.c(0.17, 0.14, 14)
            .rotateX(Math.PI / 2)
            .translate(i * 0.95, 1.4, -0.07),
          G.b(0.94, 0.08, 0.14, i * 0.95, 2.38, 0),
          G.b(0.94, 0.08, 0.14, i * 0.95, 0.14, 0),
        ]),
      ]),
      M('#3f74bd', 0.75, 0.32),
    ],
    place(I, n, m, o) {
      const h = Math.min(1, m.t * 5) * Math.min(1, (m.life - m.t) * 4);
      o.position.set(m.cx, m.y0 - (1 - h) * 2.5, m.cz);
      o.rotation.set(0, Math.atan2(m.s, m.c), 0);
      o.updateMatrix();
      I.setMatrixAt(n++, o.matrix);
      return n;
    },
  },
  tirs: {
    carreau: {
      v: 74,
      g: 4,
      d: 6.6,
      r: 0.28,
      vie: 0.9,
      couleur: '#cfe4ff',
      trainee: [[0.5, 0.7, 1.1], 0.03],
      trait: [0.6, 0.8, 1.1],
      forme: ({ G, M, fusion }) => [
        fusion([
          G.c(0.022, 0.8, 6).rotateX(Math.PI / 2),
          new THREE.ConeGeometry(0.06, 0.2, 6).rotateX(-Math.PI / 2).translate(0, 0, -0.48),
          ...[0, 1, 2].map((i) => G.b(0.012, 0.11, 0.2, 0, 0.06, 0.33).rotateZ(i * 2.094)),
        ]),
        M('#b9c3cc'),
      ],
    },
  },
  zones: {
    volee: {
      dedans: (S, z, p) => p.y > z.y - 2 && p.y < z.y + 5 && S.aciel(p),
      danger: sortir,
      cree: cercle,
      anime(X, g, z, { tel }) {
        if (z.t > tel - 0.3 && z.t < z.life - 0.1)
          fleches(X, z, 1.6, () => {
            const a = R(6.28),
              r = Math.sqrt(R()) * z.r;
            return [z.x + Math.cos(a) * r, z.z + Math.sin(a) * r];
          });
      },
    },
    bande: {
      frappe: (S, z, p, l, touche) => Math.abs(z.a ? p.z - z.z : p.x - z.x) < z.r && touche(p),
      danger(z, p) {
        const e = z.a ? p.z - z.z : p.x - z.x;
        if (Math.abs(e) < z.r + 0.2) return z.a ? [0, Math.sign(e) || 1] : [Math.sign(e) || 1, 0];
      },
      cree(X, g, z, c, add) {
        g.d = add(X.gd.plan, X.sol('#ffb45c', X.F.bande), z.a ? 27 : z.r * 2, 1, z.a ? z.r * 2 : 27);
      },
      anime(X, g, z, { tel }) {
        if (z.t > tel - 0.2 && z.t < tel + 0.25)
          fleches(X, z, 5, () => {
            const l = R(-13, 13),
              w = R(-z.r, z.r);
            return [z.x + (z.a ? l : w), z.z + (z.a ? w : l)];
          });
      },
      son(A, z) {
        for (let i = 0; i < 6; i++) A.joue('lame', 0.3, z, R(1.3, 2), { dans: i * 0.04 });
        A.joue('pierre', 0.6, z, 0.8);
      },
    },
  },
};
