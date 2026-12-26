// Givre, Le Glacial
import * as THREE from 'three';
import { voit } from '../arene.js';
import { H, R, POSES, auSol, parmi, sortir } from './commun.js';
// givre au sol
const GIVRE =
    'float f=fract(sin(dot(floor(w.xz*5.),vec2(12.98,78.2)))*43758.5);k=(1.-smoothstep(.96,1.,r))*(.02+u*.13*step(f,u*.8)+.25*smoothstep(.93,.97,r));',
  givre = (X, g, z, c, add) => {
    g.d = add(X.gd.disque, X.sol(c, GIVRE), z.r, 1, z.r);
  };
export default {
  n: 'Givre',
  titre: 'Le Glacial',
  hp: 116,
  vit: 0.96,
  taille: 1.03,
  c: {
    base: '#dff1f6',
    accent: '#3f7f96',
    sombre: '#122027',
    metal: '#9db4bd',
    lumiere: '#9ff2ff',
    glace: '#8fdcf0',
  },
  e: '#9ff2ff',
  tir: {
    n: 'Glaçons',
    d: 'Des pointes de glace qui ralentissent la cible.',
    cad: 0.3,
    projectile: 'glacon',
    matiere: ['crepite', 5200],
    son(A, v, p) {
      parmi(
        () => A.joue('verreP', v * 0.6, p, 1.7),
        () => A.joue('neige', v * 0.8, p, 1.5),
        () => A.joue('verre', v * 0.4, p, 1.9),
      );
      A.souffle(v * 0.5, p, 6200, 2400, 0.1, 2);
    },
  },
  a1: { n: 'Blizzard', cd: 9, i: 'blizzard', d: "Un nuage glacé sur l'endroit visé : il blesse et ralentit." },
  a2: {
    n: 'Armure de glace',
    cd: 11,
    i: 'armure',
    d: 'Deux secondes presque intouchable, puis la glace explose autour de toi.',
  },
  ter: {
    jp: '絶対零度',
    ro: 'Zettai reido',
    n: 'Le Zéro Absolu',
    d: "Tout ce qui s'arrête gèle sur place.",
    contre: "Ne t'arrête jamais de bouger.",
    // lointain : d direction du regard, t temps
    ciel: /* glsl */ `float y=abs(d.y);
      vec3 c=mix(vec3(.24,.42,.55),vec3(.012,.04,.11),pow(y,.45));
      vec2 p=d.xz/(y+.22);
      for(int i=0;i<3;i++){
        float f=float(i),w=p.y*.5+sin(p.x*.7+f*2.+t*.15)*.7+fbm(p*.6+f*3.)*1.2-f*.9;
        c+=exp(-abs(w)*5.)*mix(vec3(.05,.9,.7),vec3(.25,.35,1.),f*.5)*.45*smoothstep(.05,.4,d.y);
      }
      float hl=.05+.16*fbm(vec2(atan(d.x,d.z)*4.,5.))*(.6+.4*vn(vec2(atan(d.x,d.z)*26.,1.)));
      vec3 m=mix(vec3(.30,.46,.58),vec3(.85,.95,1.),step(.5,vn(vec2(atan(d.x,d.z)*40.,d.y*34.))));
      c=mix(m,c,smoothstep(hl,hl+.005,d.y));
      return c+step(.997,h21(floor(p*40.)))*step(.3,d.y)*.5;`,
    // surfaces : P point, N normale, V vers la caméra, p point à plat, d distance au centre, occ ombre de la chambre
    dom: /* glsl */ `vec3 r=reflect(-V,N);
      r.y=abs(r.y);
      float a=abs(fbm(p*.5)-.47),b=abs(fbm(p*1.3+9.)-.47),bl=clamp(1.3-fwidth(p.x+p.y)*4.,0.,1.);
      float fi=(1.-smoothstep(.0,.012,a))*.9+(1.-smoothstep(.0,.012,b))*.4*bl;
      vec3 c=mix(vec3(.02,.09,.16),vec3(.08,.24,.34),fbm(p*.35+3.))*(.35+.65*occ);
      c+=ciel(6,normalize(r),t)*(.10+.35*pow(1.-max(dot(N,V),0.),4.));
      c+=fi*vec3(.26,.52,.62);
      return c+smoothstep(.55,.8,vn(p*.8+20.))*.09;`,
    zone: 'fige',
    lampe: 95,
    pas(S, T, cib, Z) {
      T.n = 1.3;
      Z({ y0: 'fige', x: T.x, y: T.y, z: T.z, r: T.r, tel: 0.85, life: 1.25, d: 17 });
    },
    // prise de la voix pour outils/assets.mjs : fichier, début en s, vitesse, pause la plus longue en s (0.3)
    prise: ['givre-42', 0, 1.06],
    voix({ F, ch, plus }) {
      ch(F('highpass', 210), F('highshelf', 4200, 9));
      plus(0.09, 0.4, 0.55);
      plus(0.143, 0.3, 0.5);
      return { rate: 0.97 };
    },
    decor({ g, r, M, mk, cer, fusion }) {
      const cr = fusion(
        [0, 1, 2, 3, 4].map((i) => {
          const h = 5 + ((i * 37) % 5) * 1.7,
            a = i * 1.257;
          return new THREE.CylinderGeometry(0.0, 0.75, h, 6)
            .translate(0, h / 2, 0)
            .rotateZ(i ? 0.42 : 0)
            .rotateY(a);
        }),
      );
      mk(cr, M('#bfe9f7', 0.15, 0.07, '#123c4e'), 40, (o, i) => {
        cer(o, i, 40, 18, 58);
        o.rotation.y = r() * 6;
        o.scale.setScalar(0.5 + r() * 1.5);
      });
      g.a = mk(new THREE.OctahedronGeometry(0.5).scale(1, 1.8, 1), M('#e6faff', 0.2, 0.05, '#1f5a70'), 90, (o, i) => {
        cer(o, i, 90, 16, 50, 2 + r() * 20);
        o.rotation.set(r() * 6, r() * 6, 0);
        o.scale.setScalar(0.2 + r() * 0.9);
      });
    },
  },
  corps: { ep: 0.336, ha: 0.1325, deploie: [0.6, 0.15, 1.35, 0.6, 0.15, 1.35] },
  icones: {
    blizzard: '<path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5"/>',
    armure: '<path d="M12 2 4 7v10l8 5 8-5V7zM12 2v20M4 7l8 5 8-5"/>',
    tir: '<path d="M21 3 8 9l7 7zM8 9l-5 12 12-5"/>',
  },
  mort: { glacon: 'aux glaçons', blizzard: 'dans le Blizzard', armure: "par l'Armure de glace" },
  bot: { vtir: 52 },
  /** fin de l'Armure : la glace explose */
  pas(S, p, dt) {
    if (p.arm > 0 && (p.arm -= dt) <= 0 && !p.mort) {
      S.fxp({ t: 'brisarm', id: p.id, x: p.x, y: p.y, z: p.z });
      if (S.auth)
        S.autour(p.x, p.y + 0.9, p.z, 3.8, (q, l) => {
          if (S.ennemi(p, q) && voit(p, q, 1) && S.blesse(q, 18, p.id, 'armure', { fort: 1 }))
            S.dit({ k: 'gel', id: q.id, t: 1.2 });
        });
    }
  },
  /** glace qui flotte autour du robot pendant l'Armure */
  armure(X, p, moi) {
    if (!(p.arm > 0)) return;
    if (Math.random() < 0.7) {
      const a = Math.random() * 6.28;
      X.add.met(p.x + Math.cos(a) * 0.7, p.y + Math.random() * 1.7, p.z + Math.sin(a) * 0.7, p.vx, 0.5, p.vz, {
        k: 4,
        r: 0.08,
        vie: 0.25,
        c: [1, 2, 2.4],
      });
    }
    if (!moi) X.add.met(p.x, p.y + 0.9, p.z, 0, 0, 0, { k: 3, r: 1.15, vie: 0.06, c: [0.5, 1.3, 1.6], a: 0.5 });
    else X.flash(p.x, p.y + 1, p.z, 3, '#9ff2ff', 0.5, 0.05);
  },
  actions: {
    blizzard: {
      pose: POSES.avant,
      faire(S, p, d) {
        const q = S.vise(p, d, 22);
        S.zone(p, { y0: 'blizzard', x: q.x, y: auSol(q), z: q.z, r: 3.7, tel: 0.25, life: 3.3, d: 3.4, tick: 0.3 });
        return { q };
      },
      son(A, p) {
        A.souffle(1, p, 700, 3800, 2.6, 0.8, 'bandpass', 0.4);
        A.joue('verreL', 0.7, p, 0.8);
        for (let i = 0; i < 5; i++) A.joue('neige', 0.5, p, R(0.7, 1.4), { dans: i * R(0.2, 0.5) });
      },
    },
    armure: {
      pose: POSES.large,
      faire(S, p) {
        p.arm = 2;
      },
      image(f, { X, P, e }) {
        X.dome(P.x, P.y + 0.9, P.z, 1.9, e, 0.5);
        X.anneau(P.x, P.y + 0.9, P.z, 1.6, e, 0.3, 2.4);
        X.gerbe(P.x, P.y + 1, P.z, 18, [0.6, 0.95, 1], 5);
        X.fumee(P.x, P.y + 0.4, P.z, 6, [0.8, 0.93, 1], 0.9, 2, 0.8, 0.3);
      },
      son(A, p, q) {
        A.joue('verreL', 0.9, q, 0.6);
        for (let i = 0; i < 4; i++) A.joue('neige', 0.7, q, R(0.8, 1.3), { dans: i * 0.06 });
      },
    },
  },
  evenements: {
    brisarm(f, { X, A, vue, m }) {
      A.joue('verreL', 1, m ? null : f, 0.8);
      A.joue('verre', 0.8, f, 0.7);
      A.grain(0.8, f, 'crepite', 0.4, 4800, { g: 12 });
      X.anneau(f.x, f.y + 0.9, f.z, 3.8, '#9ff2ff', 0.35, 2.6);
      X.flash(f.x, f.y + 1, f.z, 7, '#9ff2ff', 3, 0.25);
      X.gerbe(f.x, f.y + 0.9, f.z, 40, [0.6, 0.95, 1], 13);
      if (m) vue.secoue(0.4);
    },
  },
  tirs: {
    glacon: {
      v: 52,
      d: 9.7,
      r: 0.32,
      vie: 0.9,
      gel: 0.8,
      couleur: '#9ff2ff',
      trainee: [[0.5, 1.5, 2], 0.06],
      trait: [0.6, 1.7, 2.1],
      forme: () => [
        new THREE.OctahedronGeometry(0.12).scale(0.55, 0.55, 3.4),
        new THREE.MeshStandardMaterial({
          color: '#bfefff',
          metalness: 0.1,
          roughness: 0.05,
          emissive: '#3fa9c9',
          emissiveIntensity: 0.9,
        }),
        60,
      ],
      impact(X, e) {
        for (let i = 0; i < 6 * X.q.dens; i++)
          X.nor.met(e.x, e.y, e.z, R(-3, 3) + (e.nx || 0) * 2, R(1, 4), R(-3, 3) + (e.nz || 0) * 2, {
            k: 4,
            r: R(0.03, 0.08),
            vie: 0.5,
            c: [0.6, 0.9, 1],
            a: 0.9,
            g: 12,
          });
      },
      son: (A, e) => A.joue('verreP', 0.3, e, 1.8),
    },
  },
  zones: {
    blizzard: {
      dedans: (S, z, p) => Math.abs(p.y - z.y) < 3.2,
      tick: (S, p) => S.dit({ k: 'gel', id: p.id, t: 0.7 }),
      danger: sortir,
      cree: givre,
      anime(X, g, z) {
        for (let i = 0; i < 6 * X.q.dens; i++) {
          const a = R(6.28),
            r = Math.sqrt(R()) * z.r;
          X.add.met(
            z.x + Math.cos(a) * r,
            z.y + R(0.1, 2.8),
            z.z + Math.sin(a) * r,
            -Math.sin(a) * 9,
            R(-1, 1),
            Math.cos(a) * 9,
            { k: 1, r: 0.018, vie: 0.3, c: [1.1, 1.9, 2.2], f: 0 },
          );
        }
        if (Math.random() < 0.5 * X.q.dens)
          X.fumee(z.x + R(-2.5, 2.5), z.y + R(0.3, 1.6), z.z + R(-2.5, 2.5), 1, [0.75, 0.88, 0.95], 1.6, 0.8, 1, 0.22);
      },
    },
    fige: {
      frappe(S, z, p, l, touche) {
        if (H(p.vx, p.vy, p.vz) < 3 && touche(p, 1)) S.dit({ k: 'gel', id: p.id, t: 1 });
      },
      danger(z, p, { S, L, i }) {
        if (z.t > 0.3 && z.t < z.tel && H(p.vx, p.vz) < 3.5 && R() < L.tech * 0.5) {
          if (p.ground) i.saut = true;
          return [Math.sin(S.t * 2 + p.id), Math.cos(S.t * 2 + p.id)];
        }
      },
      alerte: (z, ennemi) => ennemi && ['Bouge !', 0.9],
      cree: givre,
      eclate(X, z) {
        const { x, y, z: w } = z;
        X.onde(x, y, w, z.r, '#9ff2ff', 0.6);
        X.flash(x, y + 3, w, 18, '#9ff2ff', 1.1, 0.3);
        for (let i = 0; i < 60 * X.q.dens; i++) {
          const a = R(6.28),
            r = Math.sqrt(R()) * z.r;
          X.add.met(x + Math.cos(a) * r, y + 0.1, w + Math.sin(a) * r, 0, R(6, 13), 0, {
            k: 1,
            r: 0.035,
            vie: 0.35,
            c: [1, 2.2, 2.6],
            g: 10,
          });
        }
      },
      son(A) {
        A.joue('verreL', 0.9, null, R(0.5, 0.8));
        A.grain(0.8, null, 'crepite', 0.5, 5200, { g: 14 });
      },
    },
  },
};
