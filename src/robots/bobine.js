// Bobine, L'Électrique
import * as THREE from 'three';
import { HAUT, HPLI, RAYON, RPLI, SALLE, solSous, plafondSur, pousse, voit, mi } from '../arene.js';
import { H, R, POSES, arrondi, clamp, dir, boule, sortir, rejoindre, cercle, solZone } from './commun.js';
const tonnerre = (A, z, partout) => {
  A.grain(1.2, partout ? null : z, 'cran', 0.4, 4200, { g: 14 });
  A.corps(1, z, 170, 24, 0.8, 'sine', 0.3);
  A.souffle(1, z, 7000, 120, 1.1, 0.5, 'lowpass');
};
export default {
  n: 'Bobine',
  titre: "L'Électrique",
  hp: 98,
  vit: 1.05,
  taille: 0.97,
  c: { base: '#2d3038', accent: '#c4722e', sombre: '#121319', metal: '#b9bec6', lumiere: '#f4f04a' },
  e: '#f4f04a',
  tir: {
    n: 'Arcs',
    d: "Un éclair très rapide qui saute sur l'adversaire d'à côté.",
    cad: 0.23,
    projectile: 'arc',
    matiere: ['cran', 4200],
    son(A, v, p) {
      A.joue('zap', v * 0.28, p, R(1.2, 2.2));
      A.corps(v * 0.3, p, 1900, 160, 0.06, 'sawtooth', 1.4);
    },
  },
  a1: { n: 'Foudre', cd: 8, i: 'foudre', d: "La foudre tombe sur l'endroit visé." },
  a2: { n: "Saut d'arc", cd: 6, i: 'arcsaut', d: 'Tu disparais et tu réapparais plus loin, là où tu regardes.' },
  ter: {
    jp: '雷の檻',
    ro: 'Kaminari no ori',
    n: 'La Cage de Foudre',
    d: "L'orage frappe partout, sauf dans un cercle qui change de place.",
    contre: 'Cours dans le cercle clair.',
    // lointain : d direction du regard, t temps
    ciel: /* glsl */ `vec2 p=d.xz/(abs(d.y)+.2);
      float f=fbm(p*.8+t*.06),g=fbm(p*2.1-t*.1);
      vec3 c=mix(vec3(.018,.020,.045),vec3(.13,.13,.20),f*g*2.2);
      c+=vec3(.55,.50,.22)*exp(-abs(d.y)*9.)*.35;
      float a=atan(d.x,d.z)*2.2;
      for(int i=0;i<3;i++){
        float s=floor(t*.55+float(i)*.37),q=fract(t*.55+float(i)*.37),x=h21(vec2(s,i))*13.8-6.9,w=a-x-(fbm(vec2(d.y*7.,s))-.5)*1.1;
        c+=vec3(2.4,2.2,1.)*exp(-abs(w)*(38.+d.y*40.))*exp(-q*7.)*smoothstep(0.,.05,d.y);
        c+=vec3(.5,.46,.3)*exp(-abs(a-x)*1.4)*exp(-q*5.)*f*.5;
      }
      return c;`,
    // surfaces : P point, N normale, V vers la caméra, p point à plat, d distance au centre, occ ombre de la chambre
    dom: /* glsl */ `vec2 g=abs(fract(p*.35)-.5);
      float j=smoothstep(.47,.49,max(g.x,g.y));
      vec3 c=vec3(.055,.056,.075)*(.5+.8*occ)*(.7+.6*fbm(p*2.));
      vec2 id=floor(p*.35);
      float tour=length(fract(p*.35)-.5),on=step(.62,h21(id+floor(t*.8)));
      for(int i=0;i<3;i++)c+=tr_(tour-.12-float(i)*.08,.008)*mix(vec3(.45,.19,.06),vec3(2.,1.8,.5),on);
      return c+j*vec3(.30,.13,.04)*(1.+on);`,
    zone: 'cage',
    lampe: 80,
    pas(S, T, cib, Z) {
      const R = S.rnd;
      T.n = 1.75;
      const a = R() * 6.28,
        d = R() * T.r * 0.55;
      Z({
        y0: 'cage',
        x: clamp(T.x + Math.cos(a) * d, -SALLE.x + 2, SALLE.x - 2),
        y: T.y,
        z: clamp(T.z + Math.sin(a) * d, -SALLE.z + 2, SALLE.z - 2),
        r: 3.3,
        tel: 1.2,
        life: 1.6,
        d: 17,
      });
    },
    // prise de la voix pour outils/assets.mjs : fichier, début en s, vitesse, pause la plus longue en s (0.3)
    prise: ['bobine-6', 0, 1],
    voix({ c, F, osc, ch }) {
      const g = c.createGain();
      g.gain.value = 0.66;
      osc('square', 47, 0.34, g.gain);
      osc('sawtooth', 7.3, 0.12, g.gain);
      ch(g, F('peaking', 2400, 8, 2));
    },
    decor({ g, r, M, mk, cer, X, G, fusion }) {
      const to = [
        G.c(2.2, 0.7, 24).translate(0, 0.35, 0),
        G.c(0.75, 9, 20).translate(0, 5, 0),
        new THREE.TorusGeometry(2.1, 0.62, 12, 36).rotateX(Math.PI / 2).translate(0, 9.8, 0),
        new THREE.SphereGeometry(0.7, 20, 14).translate(0, 10.6, 0),
      ];
      for (let i = 0; i < 16; i++)
        to.push(new THREE.TorusGeometry(0.84, 0.07, 6, 24).rotateX(Math.PI / 2).translate(0, 1.2 + i * 0.5, 0));
      mk(fusion(to), M('#a8612c', 0.95, 0.28), 16, (o, i) => {
        cer(o, i, 16, 20, 46);
        o.scale.setScalar(0.7 + r() * 0.8);
      });
      g.tours = [];
      const m = new THREE.Matrix4(),
        I = g.children[0];
      for (let i = 0; i < 16; i++) {
        I.getMatrixAt(i, m);
        g.tours.push([m.elements[12], 9.8 * m.elements[5], m.elements[14]]);
      }
      mk(G.b(0.16, 0.16, 34, 0, 0, 0), M('#24262e', 0.8, 0.5), 14, (o, i) => {
        cer(o, i, 14, 24, 50, 12 + r() * 9);
        o.rotation.y = r() * 6;
      });
      // éclairs d'une tour à l'autre
      g.chaque = (t, dt) => {
        if (Math.random() >= dt * 7) return;
        const a = g.tours[R(16) | 0],
          b = g.tours[R(16) | 0],
          o = X.decoG.position;
        if (a !== b && Math.hypot(a[0] - b[0], a[2] - b[2]) < 30)
          X.eclair([a[0] + o.x, a[1], a[2] + o.z], [b[0] + o.x, b[1], b[2] + o.z], [2.4, 2.2, 1], 0.09, 0.22);
      };
    },
  },
  corps: { ep: 0.27, ha: 0.11875, deploie: [3.05, 0.02, 0.08, 0.5, 1.7, 0.4] },
  icones: {
    foudre: '<path d="M13.5 2 5 13.5h6L9.5 22 19 10h-6.5z"/>',
    arcsaut: '<path d="M4 19c0-9 5-13 13-13M13 2l4 4-4 4M4 15v4M20 19h.01M16 19h.01M12 19h.01"/>',
    tir: '<path d="M2 12h5l3-6 4 12 3-6h5"/>',
  },
  mort: { arc: "d'un arc électrique", foudre: 'par la Foudre' },
  bot: { vtir: 92, a2: (dist, p) => dist > 9 || p.hp < 40 },
  actions: {
    foudre: {
      pose: POSES.avant,
      faire(S, p, d) {
        const q = S.vise(p, d, 26);
        S.zone(p, { y0: 'foudre', x: q.x, y: q.y, z: q.z, r: 2.4, tel: 0.55, life: 0.95, d: 30 });
        return { q };
      },
      son(A, p) {
        A.grain(0.8, p, 'cran', 0.5, 3200, { g: 12 });
        A.corps(0.4, p, 90, 900, 0.5, 'sawtooth', 1.2);
      },
    },
    arcsaut: {
      pose: {
        corps(b, p, d) {
          b.x = 0.3;
          b.a = 2;
          b.z = d * -0.2;
        },
        vue: POSES.touche.vue,
      },
      faire(S, p, d) {
        const [dx, dy, dz] = dir(d.w, clamp(d.q, -0.6, 0.7)),
          de = { x: p.x, y: p.y, z: p.z };
        if (p.own) {
          const h = p.pl ? HPLI : HAUT,
            r = p.pl ? RPLI : RAYON;
          for (let i = 0; i < 28; i++) {
            const n = { x: p.x + dx * 0.3, y: p.y + dy * 0.3, z: p.z + dz * 0.3 },
              x = n.x,
              z = n.z,
              g = solSous(x, z, n.y + 0.2)[0];
            if (n.y < g) n.y = g;
            if (n.y + h > plafondSur(x, z, n.y + h * 0.6) || (pousse(n, r, h) && H(n.x - x, n.z - z) > 0.02)) break;
            p.x = x;
            p.y = n.y;
            p.z = z;
          }
          p.vx = dx * 9;
          p.vz = dz * 9;
          p.vy = Math.max(1, dy * 7);
          p.ground = false;
        }
        p.inv = 0.2;
        return { de };
      },
      image(f, { X, vue, P, e, m }) {
        const c = [3, 2.7, 1];
        X.eclair([f.de.x, f.de.y + 0.9, f.de.z], [P.x, P.y + 0.9, P.z], c, 0.06, 0.25);
        X.lueur(f.de.x, f.de.y + 0.9, f.de.z, 1.3, e, 0.2);
        X.gerbe(P.x, P.y + 0.9, P.z, 16, [1, 0.9, 0.4], 8);
        if (m) {
          vue.ab = 0.8;
          vue.yl = undefined;
        }
      },
      son(A, p, q) {
        A.joue('phase', 0.5, q, R(0.7, 1.1));
        A.grain(1, q, 'cran', 0.22, 5000);
      },
    },
  },
  recus: {
    arcs: (S, e) => S.fxp({ t: 'arcs', a: e.a, b: e.b }),
  },
  evenements: {
    arcs(f, { X, A }) {
      X.eclair(f.a, f.b, [3, 2.7, 1], 0.035, 0.16);
      A.grain(0.5, { x: f.b[0], y: f.b[1], z: f.b[2] }, 'cran', 0.16, 4600);
    },
  },
  tirs: {
    arc: {
      v: 92,
      d: 10.6,
      r: 0.3,
      vie: 0.42,
      /** l'éclair saute sur l'adversaire d'à côté */
      apres(S, o, t, cible) {
        let b = null,
          bs = 5;
        for (const p of S.vivants())
          if (p !== cible && S.ennemi(o, p)) {
            const l = H(p.x - cible.x, p.y - cible.y, p.z - cible.z);
            if (l < bs && voit(cible, p, 1)) {
              bs = l;
              b = p;
            }
          }
        if (b) {
          S.dit({
            k: 'arcs',
            a: [cible.x, cible.y + mi(cible), cible.z].map(arrondi),
            b: [b.x, b.y + mi(b), b.z].map(arrondi),
          });
          S.blesse(b, t.d * 0.55, t.id, 'arc');
        }
      },
      couleur: '#fff27a',
      trait: [2.6, 2.4, 0.8],
      forme: ({ E }) => [new THREE.OctahedronGeometry(0.07).scale(0.6, 0.6, 9), E('#fff27a', 3.2), 60],
      impact(X, e) {
        for (let i = 0; i < 3; i++)
          X.eclair(
            [e.x, e.y, e.z],
            [e.x + R(-0.9, 0.9), e.y + R(-0.5, 0.9), e.z + R(-0.9, 0.9)],
            [2.6, 2.4, 0.9],
            0.018,
            0.1,
            0,
          );
      },
      son: (A, e) => A.grain(0.35, e, 'cran', 0.12, 5200),
    },
  },
  zones: {
    foudre: {
      partout: 1,
      frappe: (S, z, p, l, touche) => boule(z, p, l) && touche(p, 1),
      danger: sortir,
      cree: (X, g, z, c, add) => cercle(X, g, z, c, add, solZone(z)),
      anime(X, g, z, { tel }) {
        if (z.t < tel && Math.random() < 0.6)
          X.eclair(
            [z.x + R(-z.r, z.r), z.y + 5, z.z + R(-z.r, z.r)],
            [z.x + R(-1, 1), z.y + 0.1, z.z + R(-1, 1)],
            [1, 0.9, 0.35],
            0.012,
            0.08,
            0,
          );
      },
      eclate(X, z, S, t) {
        const { x, y, z: w } = z;
        X.onde(x, solSous(x, w, y + 0.3)[0], w, z.r * 1.6, '#f4f04a', 0.45);
        X.colonne(x, y - 0.3, w, 1.1, 14, '#fff2a0', 0.35, { i: 3 });
        for (let i = 0; i < 3; i++)
          X.eclair(
            [x + R(-2, 2), y + 14, w + R(-2, 2)],
            [x + R(-0.4, 0.4), y, w + R(-0.4, 0.4)],
            [3.4, 3.1, 1.3],
            0.07,
            0.28,
          );
        X.flash(x, y + 1.5, w, 11, '#fff2a0', 4.5, 0.3);
        X.anneau(x, y + 0.2, w, z.r * 1.2, '#f4f04a', 0.3, 2.4);
        X.gerbe(x, y + 0.2, w, 34, [1, 0.9, 0.4], 12);
        const h = solSous(x, w, y + 0.3)[0];
        X.marque(x, h, w, 0, 1, 0, 1.5, 0, 0, t);
      },
      son: (A, z) => tonnerre(A, z),
    },
    cage: {
      frappe: (S, z, p, l, touche) => l > z.r && touche(p, 1),
      danger: rejoindre,
      alerte: (z, ennemi) => ennemi && ['Cours dans le cercle clair !', 0.9],
      cree(X, g, z, c, add) {
        g.d = add(
          X.gd.disque,
          X.sol(
            '#ffd23a',
            'k=smoothstep(.1222,.125,r)*(1.-smoothstep(.42,.55,r))*(.05+.30*u*step(.55,fract((w.x-w.z)*.45+t*1.4)))+(1.-smoothstep(.0,.004,abs(r-.1222)))*.9;',
          ),
          27,
          1,
          27,
        );
      },
      eclate(X, z) {
        const { x, y, z: w } = z;
        for (let i = 0; i < 9; i++) {
          const a = R(6.28),
            r = R(4.6, 12);
          X.eclair(
            [x + Math.cos(a) * r, y + 14, w + Math.sin(a) * r],
            [x + Math.cos(a) * r, y + 0.1, w + Math.sin(a) * r],
            [3, 2.7, 1],
            0.05,
            0.25,
          );
        }
        X.flash(x, y + 5, w, 20, '#fff2a0', 2.6, 0.3);
      },
      son: (A, z) => tonnerre(A, z, 1),
    },
  },
};
