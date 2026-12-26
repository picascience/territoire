// Piston, Le Cogneur
import * as THREE from 'three';
import { SALLE, solSous, voit } from '../arene.js';
import { R, POSES, clamp, dir, onde, ondeImage, sortir, cercle } from './commun.js';
/** coup de poing devant soi. k : 1 normal, plus pour la Frappe parfaite */
function poing(S, p, d, k) {
  if (!S.auth) return;
  const [dx, dy, dz] = dir(d.w, d.q);
  let best = null,
    bs = 9;
  S.autour(
    p.x + dx * 1.8,
    p.y + (p.pl ? 0.5 : 1.2) + dy * 1.8,
    p.z + dz * 1.8,
    k > 1 ? 2.8 : 2.4,
    (q, l) => {
      if (S.ennemi(p, q) && l < bs && voit(p, q, 1)) {
        bs = l;
        best = q;
      }
    },
    p,
  );
  if (best && S.blesse(best, 19.5 * k, p.id, k > 1 ? 'parfait' : 'poing', { fort: k > 1 })) {
    S.impulsion(best, dx * 6 * k, 2.5 * k, dz * 6 * k);
    if (k > 1) S.dit({ k: 'ral', f: 0.12, d: 0.16 });
  }
}
const bruitPoing = (A, e) => {
  A.joue('poing', 0.9, e);
  A.joue('metalL', 0.7, e, 0.8);
};
export default {
  n: 'Piston',
  titre: 'Le Cogneur',
  hp: 142,
  vit: 1.05,
  taille: 1.06,
  c: { base: '#c96a12', accent: '#2b2d30', sombre: '#17181a', metal: '#8d9296', lumiere: '#ffd24a' },
  e: '#ffb12e',
  tir: {
    n: 'Coups de piston',
    d: "Des poings énormes. Réappuie pile quand l'anneau se ferme : Frappe parfaite.",
    cad: 0.46,
    recul: 0.5,
    contact: 1,
    matiere: ['brun', 420],
    // Frappe parfaite : réappuyer entre debut et fin (s après le coup)
    rythme: { parfait: 'parfait', debut: 0.38, fin: 0.56, max: 0.75, montre: 0.6 },
    lance: (S, p, d) => poing(S, p, d, 1),
    son(A, v, p) {
      A.souffle(v * 0.9, p, 700, 160, 0.14, 0.8, 'lowpass');
      A.joue('clic', v * 0.5, p, 0.8);
    },
  },
  a1: { n: 'Poing-grappin', cd: 6, i: 'grappin', d: "Ton poing part et te tire jusqu'à ce qu'il touche." },
  a2: { n: 'Onde de choc', cd: 8, i: 'onde', d: 'Tu frappes le sol et tout le monde décolle.' },
  ter: {
    jp: '鋼鉄の大圧搾',
    ro: 'Kōtetsu no daiassaku',
    n: 'La Grande Presse',
    d: "D'énormes presses tombent là où sont les adversaires.",
    contre: 'Sors du cercle avant la chute.',
    // lointain : d direction du regard, t temps
    ciel: /* glsl */ `vec3 c=mix(vec3(.10,.045,.012),vec3(.012,.012,.015),smoothstep(-.05,.5,d.y));
      vec2 p=d.xz/(abs(d.y)+.25);
      vec2 g=abs(fract(p*1.3)-.5);
      c+=smoothstep(.47,.49,max(g.x,g.y))*vec3(.10,.09,.08);
      c+=vec3(1.,.42,.08)*exp(-abs(d.y+.02)*16.)*.45*(.8+.2*sin(t*3.));
      c+=step(.985,h21(floor(p*7.)))*vec3(1.,.5,.1)*.35;
      return c;`,
    // surfaces : P point, N normale, V vers la caméra, p point à plat, d distance au centre, occ ombre de la chambre
    dom: /* glsl */ `vec2 g=abs(fract(p*.42)-.5);
      float j=smoothstep(.45,.475,max(g.x,g.y));
      vec2 v=abs(fract(p*.42)-.5)-.40;
      float riv=1.-smoothstep(.02,.03,length(v));
      vec3 c=vec3(.075,.072,.07)*(.45+.8*occ)*(.75+.5*fbm(p*1.7));
      c=mix(c,vec3(.55,.19,.03)*(.7+.5*sin(t*2.+floor(p.x*.42)*2.)),j*.75);
      return c+riv*.10;`,
    zone: 'presse',
    lampe: 90,
    pas(S, T, cib, Z) {
      T.n = 1.15;
      for (const p of cib) {
        const q = {
          x: clamp(p.x + p.vx * 0.35, -SALLE.x + 1, SALLE.x - 1),
          z: clamp(p.z + p.vz * 0.35, -SALLE.z + 1, SALLE.z - 1),
        };
        Z({ y0: 'presse', x: q.x, y: solSous(q.x, q.z, p.y + 0.4)[0], z: q.z, r: 2.3, tel: 0.8, life: 1.35, d: 21 });
      }
    },
    // prise de la voix pour outils/assets.mjs : fichier, début en s, vitesse, pause la plus longue en s (0.3)
    prise: ['piston-6', 0, 1.06],
    voix({ c, F, ch, plus }) {
      ch(F('lowshelf', 260, 8));
      const w = c.createWaveShaper();
      w.curve = Float32Array.from({ length: 257 }, (_, i) => Math.tanh((i / 128 - 1) * 2.4));
      ch(w);
      plus(0.028, 0.35, 0.35);
      return { rate: 0.82, gain: 0.95 };
    },
    decor({ g, r, M, mk, cer, G, gd }) {
      g.p = mk(gd.presse, M('#4a4641', 0.9, 0.4), 30, (o, i) => {
        cer(o, i, 30, 21, 48);
        o.scale.setScalar(2 + r() * 2);
      });
      g.pp = [];
      const m = new THREE.Matrix4();
      for (let i = 0; i < 30; i++) {
        g.p.getMatrixAt(i, m);
        g.pp.push([m.elements[12], m.elements[14], m.elements[0], r() * 6]);
      }
      mk(G.b(5, 24, 5, 0, 12, 0), M('#2a2725', 0.85, 0.5), 18, (o, i) => cer(o, i, 18, 50, 62));
      mk(
        G.b(0.5, 24, 0.5, 0, 12, 0),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.9, 0.15) }),
        18,
        (o, i) => cer(o, i, 18, 44, 48),
      );
      g.chaque = (t) => {
        const m = new THREE.Matrix4();
        g.pp.forEach(([x, z, s, p], i) => {
          const h = Math.max(0, Math.sin(t * 1.6 + p)) ** 0.4 * 9;
          m.makeScale(s, s, s).setPosition(x, h, z);
          g.p.setMatrixAt(i, m);
        });
        g.p.instanceMatrix.needsUpdate = true;
      };
    },
  },
  corps: {
    ep: 0.378,
    ha: 0.141,
    deploie: [0.95, 0.1, 0.25, 0.95, 0.1, 0.25],
    elan: 0.55,
    repos: [0.55, 1.25],
    tir(b, k, act) {
      if (!act) return;
      b.x += k * 1.0;
      b.a -= k * 1.2;
    },
    vue(b) {
      b.x = 0.62;
      b.a = 1.2;
    },
    vueTir(b, p, act, d) {
      if (!act) return;
      const e = Math.sin(Math.min(1, p.anT / 0.2) * Math.PI);
      b.x += e * 0.95;
      b.a -= e * 1.05;
      b.y += d * e * 0.28;
    },
  },
  icones: {
    grappin: '<path d="M3 21l8-8M11 7.5 16.5 13M9 11c-1-4 2-8 6-8M13 15c4 1 8-2 8-6M12.5 11.5 17 7"/>',
    onde: '<path d="M12 3v9M8.5 8.5 12 12l3.5-3.5M7 16.5c1.5-1.5 8.5-1.5 10 0M3 20.5c3-3.5 15-3.5 18 0"/>',
    tir: '<path d="M4 8h9a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4H4zM8 8v4M12 8v4M20 7v10"/>',
  },
  mort: { poing: 'au poing', parfait: 'par une Frappe parfaite', grappin: 'au grappin', onde: "par l'Onde de choc" },
  bot: {
    approche: 1.8,
    colle: 1,
    portee: 3.4,
    a1: (dist) => dist < 20 && dist > 3,
    coup(p, i, { pret, dist, L }) {
      if (pret && p.coupT > 0.42 && p.coupT < 0.5 && dist < 3.4 && R() < L.tech * 0.09) i.np++;
    },
  },
  objets: ({ G, M, fusion }) => ({
    presse: fusion([
      G.c(1, 1.1, 40).translate(0, 0.55, 0),
      G.c(0.86, 0.3, 40).translate(0, 1.25, 0),
      G.c(0.42, 16, 24).translate(0, 9.3, 0),
      ...[0, 1, 2, 3, 4, 5].map((i) =>
        G.c(0.09, 0.3, 8).translate(Math.cos(i * 1.047) * 0.68, 1.45, Math.sin(i * 1.047) * 0.68),
      ),
    ]),
    mPresse: M('#5b5751', 0.9, 0.38),
  }),
  actions: {
    parfait: {
      tir: 1,
      faire: (S, p, d) => poing(S, p, d, 2.1),
      image(f, { vue, m }) {
        if (m) vue.ab = 1;
      },
    },
    grappin: {
      pose: POSES.avant,
      faire(S, p, d) {
        S.tire(p, 'poing', d, {});
      },
      son(A, p, q) {
        A.joue('metalL', 0.7, q, 0.7);
        A.souffle(0.8, q, 300, 1800, 0.4, 0.8);
      },
    },
    onde: {
      pose: {
        corps(b, p) {
          b.x = 2.6 - p.anT * 7;
          b.a = 0.3;
        },
        vue(b, p) {
          b.x = 2.0 - Math.min(1, p.anT * 5) * 1.5;
          b.a = 0.7;
        },
      },
      faire: (S, p) => onde(S, p, 'onde', { r: 6, d: 26, pousse: 5, haut: 11, garde: 1 }),
      image(f, c) {
        const { X, P, vue } = c,
          y = ondeImage(
            f,
            c,
            (y) => X.lance('tole', P.x, y + 0.2, P.z, 10, 7, { p: { s: 0.11, c: '#b9a68a' } }),
            0.3,
            2,
          );
        for (let i = 0; i < 6; i++) {
          const a = i * 1.047 + Math.random();
          X.marque(P.x + Math.cos(a) * 1.4, y, P.z + Math.sin(a) * 1.4, 0, 1, 0, 1.1, 1, a, vue.t);
        }
      },
      son(A, p) {
        A.corps(1.1, p, 120, 22, 0.7);
        A.joue('pierre', 1, p, 0.6);
        A.joue('metalL', 0.7, p, 0.5);
        A.souffle(0.7, p, 1200, 80, 0.6, 0.5, 'lowpass');
      },
    },
  },
  coups: {
    poing: { son: bruitPoing },
    parfait: {
      son(A, e) {
        bruitPoing(A, e);
        A.corps(1, e, 210, 26, 0.5, 'sine');
        A.souffle(0.8, e, 7000, 200, 0.35, 0.6);
        A.corps(0.4, e, 2600, 90, 0.16, 'sawtooth', 1.5);
      },
      image(f, { X, vue }) {
        X.flash(f.x, f.y, f.z, 8, '#ffd24a', 4, 0.25);
        X.anneau(f.x, f.y, f.z, 2.6, '#ffd24a', 0.3, 3);
        for (let i = 0; i < 26 * vue.q.dens; i++) {
          const a = Math.random() * 6.28,
            b = Math.random() * 6.28;
          X[i % 3 ? 'add' : 'nor'].met(f.x, f.y, f.z, Math.cos(a) * 16, Math.sin(b) * 12, Math.sin(a) * 16, {
            k: 1,
            r: 0.07,
            vie: 0.35,
            c: i % 3 ? [4, 2.2, 0.3] : [0.01, 0.01, 0.01],
            f: 3,
          });
        }
      },
    },
  },
  tirs: {
    poing: {
      v: 46,
      d: 19,
      r: 0.55,
      vie: 0.5,
      /** accroché à un mur : le robot est tiré vers lui */
      contact(S, o, t, sur) {
        if (!sur && o.own) o.tirePar = { x: t.x, y: t.y, z: t.z, t: 0.8 };
      },
      frappe(S, o, t, cible) {
        if (S.blesse(cible, t.d, t.id, 'grappin')) S.impulsion(cible, 0, 4, 0);
        if (o.own) o.tirePar = { x: cible.x, y: cible.y + 0.6, z: cible.z, t: 0.7 };
      },
      couleur: '#ffb347',
      trainee: [[1.8, 0.8, 0.2], 0.22],
      trait: [1.8, 0.8, 0.2],
      forme: ({ G, M, fusion }) => [
        fusion([
          G.b(0.42, 0.38, 0.42),
          G.b(0.46, 0.14, 0.12, 0, 0, -0.22),
          G.c(0.1, 0.7, 10)
            .rotateX(Math.PI / 2)
            .translate(0, 0, 0.5),
        ]),
        M('#d9780f', 0.5, 0.4),
      ],
      tourne: (o, b, t) => o.rotateZ(t * 6),
      sonAvant: (A, e) => A.joue('metalM', 0.6, e, 0.8),
    },
  },
  zones: {
    presse: {
      secoue: 1,
      partout: 1,
      frappe(S, z, p, l, touche) {
        if (l < z.r + 0.25 && Math.abs(p.y - z.y) < 6 && touche(p, 1)) S.impulsion(p, 0, -8, 0, 0);
      },
      danger: sortir,
      cree(X, g, z, c, add) {
        cercle(X, g, z, c, add);
        g.p = add(X.gd.presse, X.gd.mPresse, z.r * 0.96, 1, z.r * 0.96, 16);
      },
      anime(X, g, z, { tel, u, ap }) {
        g.p.position.y = z.t < tel ? 15 - 15 * Math.max(0, (u - 0.82) / 0.18) ** 2 : Math.max(0, ap - 0.25) * 34;
      },
      eclate(X, z) {
        const { x, y, z: w } = z;
        X.onde(x, y, w, 5, '#ffb12e', 0.5);
        X.lance('tole', x, y + 0.3, w, 8, 7, { p: () => ({ s: R(0.08, 0.2) }) });
        X.anneau(x, y + 0.2, w, 4, '#ffb12e', 0.4, 2);
        X.fumee(x, y + 0.2, w, 14, [0.45, 0.4, 0.35], 1.2, 4, 1);
        X.gerbe(x, y + 0.2, w, 26, [1, 0.6, 0.2], 11, { ny: 0.3 });
        X.flash(x, y + 1, w, 7, '#ffb12e', 2.5);
      },
      son(A, z) {
        A.corps(1, z, 110, 24, 0.5);
        A.joue('metalL', 1, z, 0.5);
        A.joue('plaqueL', 0.8, z, 0.6);
      },
    },
  },
};
