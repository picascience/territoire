// Lame, La Découpe
import * as THREE from 'three';
import { solSous } from '../arene.js';
import { H, R, POSES, clamp, dir, boule, sortir, solZone, cercle } from './commun.js';
export default {
  n: 'Lame',
  titre: 'La Découpe',
  hp: 96,
  vit: 1.08,
  taille: 0.98,
  c: { base: '#d9dcdd', accent: '#b3202c', sombre: '#191416', metal: '#c3c9cc', lumiere: '#ff4a55' },
  e: '#ff5560',
  tir: {
    n: 'Entaille',
    d: 'Une coupe large qui file droit.',
    cad: 0.44,
    recul: 0.5,
    matiere: ['blanc', 5200],
    lance(S, p, d, hasard) {
      S.tire(p, 'entaille', d, { lat: 0, roul: (hasard() - 0.5) * 2.4 });
    },
    son(A, v, p) {
      A.joue('lame', v * 0.8, p, 1.25);
      A.souffle(v * 0.7, p, 1400, 6200, 0.15, 1.6);
    },
  },
  a1: { n: 'Quadrillage', cd: 8, i: 'quadrillage', d: "Découpe l'endroit visé en petits carrés." },
  a2: { n: 'Coupe nette', cd: 6, i: 'coupe', d: 'Tu traverses ta cible. Si tu touches, ça recharge plus vite.' },
  ter: {
    jp: '千の刃の工房',
    ro: 'Sen no yaiba no kōbō',
    n: "L'Atelier des Mille Coupes",
    d: "De grandes coupes balayent tout l'espace.",
    contre: 'Coupe basse : saute. Coupe haute : reste au sol.',
    // lointain : d direction du regard, t temps
    ciel: /* glsl */ `vec3 c=mix(vec3(.80,.78,.74),vec3(.93,.92,.90),smoothstep(-.1,.8,d.y));
      for(int i=0;i<7;i++){
        float a=h21(vec2(i,3))*6.28,o=h21(vec2(i,9))*.9-.2;
        float l=dot(d,normalize(vec3(cos(a),1.4*sin(a*2.3),sin(a))))-o;
        c=mix(c,i%3==0?vec3(.75,.02,.05):vec3(.03),(1.-smoothstep(.0,.004+.004*sin(t+float(i)),abs(l)))*.9);
        if(i%3==0)c*=l>0.?1.:.93;
      }
      return c;`,
    // surfaces : P point, N normale, V vers la caméra, p point à plat, d distance au centre, occ ombre de la chambre
    dom: /* glsl */ `vec3 c=vec3(.80,.785,.75)*(.55+.45*occ);
      vec2 q=p*.31;
      vec2 g=abs(fract(q)-.5);
      c=mix(c,vec3(.05),smoothstep(.492,.497,max(g.x,g.y)));
      for(int i=0;i<3;i++){
        float a=float(i)*1.9+.4;
        float o=dot(P,normalize(vec3(cos(a),.35,sin(a))))+float(i)*4.;
        c=mix(c,vec3(.72,.02,.05),tr_(mod(o+t*(.6+float(i)*.3),11.)-5.5,.03));
      }
      return c;`,
    zone: 'coupe',
    lampe: 260,
    pas(S, T, cib, Z) {
      const R = S.rnd;
      T.n = 1.0;
      Z({
        y0: 'coupe',
        bas: R() < 0.55 ? 1 : 0,
        a: R() * 6.28,
        x: T.x,
        y: T.y,
        z: T.z,
        r: T.r,
        tel: 0.85,
        life: 1.2,
        d: 13,
      });
    },
    // prise de la voix pour outils/assets.mjs : fichier, début en s, vitesse, pause la plus longue en s (0.3)
    prise: ['lame-5', 0, 1.12],
    voix({ c, F, osc, ch, plus }) {
      const g = c.createGain();
      g.gain.value = 0.72;
      osc('sine', 64, 0.28, g.gain);
      ch(F('highshelf', 3200, 6), g);
      plus(0.007, 0.5, 0.3);
      return { rate: 1.04 };
    },
    son(A) {
      for (let i = 0; i < 5; i++) A.joue('lame', 0.6, null, R(0.6, 1), { dans: 0.5 + i * 0.09 });
    },
    decor({ g, r, M, mk, cer, G, fusion }) {
      const l = fusion([
        new THREE.ConeGeometry(0.9, 9, 4).scale(1, 1, 0.16).translate(0, 4.5, 0),
        G.b(1.5, 0.3, 0.5, 0, -0.1, 0),
        G.c(0.16, 1.8, 8).translate(0, -1.1, 0),
      ]);
      g.a = mk(l, M('#e6e8ea', 1, 0.14), 46, (o, i) => {
        cer(o, i, 46, 19, 60, r() < 0.5 ? 1.2 : 6 + r() * 14);
        o.rotation.set(o.position.y < 2 ? 3.1 + r() * 0.4 : r() * 6, r() * 6, r() * 0.5);
        o.scale.setScalar(0.6 + r() * 1.2);
        if (o.position.y < 2) o.position.y = 7 * o.scale.y;
      });
    },
  },
  corps: {
    ep: 0.264,
    ha: 0.1175,
    deploie: [-0.45, 0.1, 1.05, -0.45, 0.1, 1.05],
    elan: 0.55,
    garde: (p, d) => p.cf > -1.2 && d > 0,
    tir(b, k, act, d) {
      b.z += d * k * 0.9;
      b.x += k * 0.5;
    },
    vue(b, d) {
      b.x = d > 0 ? 0.78 : 0.5;
      b.a = 1.0;
    },
    vueTir(b, p, act, d) {
      const e = Math.sin(Math.min(1, p.anT / 0.26) * Math.PI);
      b.x += e * 0.6;
      b.z += d * (e * 1.1 - 0.3 * e);
      b.y += d * e * 0.7;
    },
  },
  icones: {
    quadrillage: '<path d="M8 2v20M16 2v20M2 8h20M2 16h20"/>',
    coupe: '<path d="M21 3 8 16M21 3l-2 6-8 8M5 13l6 6M8 16l-5 5"/>',
    tir: '<path d="M3 6c7-4 16 1 18 12-5-6-11-8.5-18-12z"/>',
  },
  mort: { entaille: "d'une entaille", grille: 'par Quadrillage', coupe: "d'une Coupe nette" },
  bot: { approche: 7, portee: 22 },
  /** pendant la Coupe nette, chaque adversaire traversé est touché une fois */
  apres(S, p) {
    if (S.auth && p.fend > 0)
      for (const q of S.vivants())
        if (S.ennemi(p, q) && !p.fendu.has(q.id) && H(q.x - p.x, q.y - p.y, q.z - p.z) < 1.9) {
          p.fendu.add(q.id);
          if (S.blesse(q, 26, p.id, 'coupe', { fort: 1 })) p.c2 = Math.min(p.c2, 2.5);
        }
  },
  actions: {
    quadrillage: {
      pose: POSES.avant,
      faire(S, p, d) {
        const q = S.vise(p, d, 24);
        S.zone(p, { y0: 'grille', x: q.x, y: q.y, z: q.z, r: 2.9, tel: 0.5, life: 0.85, d: 31, w: d.w });
        return { q };
      },
      son(A, p) {
        for (let i = 0; i < 6; i++) A.joue('lame', 0.5, p, R(1, 1.8), { dans: 0.42 + i * 0.03 });
      },
    },
    coupe: {
      vif: 1,
      pose: {
        corps(b, p, d) {
          b.x = -0.6;
          b.z = d * 0.7;
          b.a = 0.2;
        },
        vue(b, p, d) {
          b.x = 0.9;
          b.y = d * -0.5;
          b.a = 0.4;
        },
      },
      faire(S, p, d) {
        const [dx, dy, dz] = dir(d.w, clamp(d.q, -0.5, 0.6));
        if (p.own) {
          p.vx = dx * 30;
          p.vy = dy * 24;
          p.vz = dz * 30;
          p.libre = 0.26;
        }
        p.fend = 0.26;
        p.fendu = new Set();
      },
      image(f, { X, vue, P, m, dx, dy, dz }) {
        for (let i = 0; i < 24 * vue.q.dens; i++)
          X.add.met(
            P.x + Math.random() - 0.5,
            P.y + 0.4 + Math.random(),
            P.z + Math.random() - 0.5,
            dx * 45,
            dy * 45,
            dz * 45,
            { k: 1, r: 0.03, vie: 0.24, c: [3, 0.4, 0.5], f: 3 },
          );
        if (m) vue.ab = 0.5;
      },
      son(A, p, q) {
        A.joue('lame', 1, q, 0.9);
        A.souffle(0.9, q, 900, 7000, 0.25, 1.4);
      },
    },
  },
  tirs: {
    entaille: {
      v: 44,
      d: 16.2,
      r: 0.8,
      vie: 0.62,
      couleur: '#ff5a66',
      trainee: [[2, 0.3, 0.4], 0.34],
      trait: [2.2, 0.3, 0.4],
      large: 0.06,
      marque: [0.8, 1],
      forme({ dbl }) {
        const cr = [];
        for (let i = 0; i <= 24; i++) {
          const a = (i / 24 - 0.5) * 2.7;
          cr.push([Math.sin(a) * 1.05, -Math.cos(a) * 0.8 + 0.4, 0.02 + 0.17 * Math.cos((a / 2.7) * Math.PI)]);
        }
        const cv = [],
          ci = [];
        cr.forEach(([x, z, w], i) => {
          cv.push(x, 0, z - w, x, 0.015, z, x, 0, z + w * 0.55);
          if (i) {
            const k = i * 3;
            ci.push(k - 3, k, k - 2, k - 2, k, k + 1, k - 2, k + 1, k - 1, k - 1, k + 1, k + 2);
          }
        });
        const croiss = new THREE.BufferGeometry();
        croiss.setAttribute('position', new THREE.Float32BufferAttribute(cv, 3));
        croiss.setIndex(ci);
        return [croiss, dbl('#ff5a66', 3.2)];
      },
    },
  },
  zones: {
    grille: {
      secoue: 1,
      partout: 1,
      frappe: (S, z, p, l, touche) => boule(z, p, l) && touche(p, 1),
      danger: sortir,
      anime(X, g, z, { c, tel }) {
        if (z.t >= tel) return;
        if (Math.random() < 0.8) {
          const a = R(6.28);
          X.add.met(z.x + Math.cos(a) * z.r, z.y + R(-1, 1.5), z.z + Math.sin(a) * z.r, 0, 0, 0, {
            k: 0,
            r: 0.12,
            vie: 0.15,
            c: [2.6, 0.35, 0.4],
          });
        }
        if (!g.d) cercle(X, g, z, c, g.ajoute, solZone(z));
      },
      eclate(X, z, S, t) {
        const { x, y, z: w } = z;
        const c = Math.cos(z.w || 0),
          s = Math.sin(z.w || 0);
        for (let i = -3; i <= 3; i++)
          for (let k = 0; k < 2; k++) {
            const u = i * 0.75,
              l = Math.sqrt(Math.max(0, z.r * z.r - u * u));
            for (let j = 0; j < 3; j++) {
              const e = (j - 1) * l * 0.66,
                px = k ? u : e,
                py = k ? e : u,
                lx = k ? 0 : 1;
              X.add.met(
                x + c * px,
                y + 0.7 + py,
                w - s * px,
                (lx ? c : 0.0) * 0.01 * 1,
                k ? 0.01 : 0,
                (lx ? -s : 0) * 0.01,
                { k: 4, r: l * 0.62, vie: 0.3 + R(0.1), c: [3.4, 0.5, 0.6], f: 0, q: 0 },
              );
            }
          }
        X.gerbe(x, y + 0.6, w, 30, [1, 0.3, 0.3], 10);
        X.flash(x, y + 1, w, 6, '#ff5560', 3);
        for (let i = 0; i < 5; i++)
          X.marque(x + R(-2, 2), solSous(x, w, y + 0.3)[0], w + R(-2, 2), 0, 1, 0, R(0.6, 1.2), 1, R(3), t);
      },
    },
    coupe: {
      frappe(S, z, p, l, touche) {
        const g = p.y - solSous(p.x, p.z, p.y)[0];
        if (z.bas ? g < 0.75 : g >= 0.75) touche(p, 1);
      },
      danger(z, p, { L, i }) {
        if (z.bas && z.t > z.tel - 0.25 && z.t < z.tel && L.esq > R() * 0.9) i.saut = true;
      },
      alerte: (z, ennemi, moi) =>
        moi && [ennemi ? (z.bas ? 'Coupe basse : saute !' : 'Coupe haute : reste au sol !') : '', 0.9],
      cree(X, g, z, c, add) {
        g.d = add(
          X.gd.disque,
          X.sol(
            z.bas ? '#ff3a45' : '#ffffff',
            'k=(1.-smoothstep(.9,1.,r))*(.10+.5*smoothstep(.94,1.,fract(w.x*.6+w.z*.35)))*(.25+u);',
          ),
          z.r,
          1,
          z.r,
          0,
        );
      },
      anime(X, g, z, { S }) {
        const s = S.J.get(S.moi),
          h = s ? solSous(s.x, s.z, s.y)[0] : z.y;
        g.position.y = h + (z.bas ? 0.35 : 1.5);
      },
      eclate(X, z) {
        const { x, y, z: w } = z;
        X.flash(x, y + 2, w, 14, z.bas ? '#ff3a45' : '#ffffff', 1.4);
        for (let i = 0; i < 40 * X.q.dens; i++) {
          const a = R(6.28),
            r = R(z.r),
            h = z.bas ? 0.3 : 1.6;
          X.add.met(x + Math.cos(a) * r, y + h, w + Math.sin(a) * r, Math.cos(z.a) * 40, 0, Math.sin(z.a) * 40, {
            k: 1,
            r: 0.025,
            vie: 0.2,
            c: z.bas ? [3, 0.4, 0.4] : [2.5, 2.5, 2.5],
            f: 0,
          });
        }
      },
      son(A) {
        A.joue('lame', 0.9, null, 0.7);
        A.souffle(0.8, null, 800, 8000, 0.3, 1.2);
      },
    },
  },
};
