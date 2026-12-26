// Ressort, Le Bondissant
import * as THREE from 'three';
import { solSous, voit } from '../arene.js';
import { H, R, POSES, auSol, clamp, dir } from './commun.js';
const VAGUE = 9; // vitesse des anneaux du territoire
export default {
  n: 'Ressort',
  titre: 'Le Bondissant',
  hp: 102,
  vit: 1.07,
  taille: 0.98,
  c: { base: '#f0ece4', accent: '#d8437f', sombre: '#1c1519', metal: '#b4b0b2', lumiere: '#ff8fc0' },
  e: '#ff7fb6',
  tir: {
    n: 'Billes',
    d: 'Des billes qui rebondissent et cognent plus fort à chaque rebond.',
    cad: 0.34,
    projectile: 'bille',
    matiere: ['brun', 900],
    son(A, v, p) {
      A.corps(v * 0.5, p, 260, 620, 0.1, 'triangle', 0.25);
      A.joue('mou', v * 0.5, p, 1.6);
    },
  },
  a1: { n: 'Bond écrasant', cd: 7, i: 'bond', d: 'Un saut immense, et tu écrases tout en retombant.' },
  a2: {
    n: 'Tremplin',
    cd: 9,
    i: 'tremplin',
    d: 'Un piège à ressort : les adversaires décollent, toi tu sautes très haut.',
  },
  ter: {
    jp: '大反発',
    ro: 'Daihanpatsu',
    n: 'Le Grand Rebond',
    d: 'Le sol ondule et des anneaux partent du centre.',
    contre: "Saute quand l'anneau arrive.",
    // lointain : d direction du regard, t temps
    ciel: /* glsl */ `float y=d.y;
      vec3 c=mix(vec3(.98,.62,.52),vec3(.42,.10,.34),smoothstep(-.1,.75,y));
      for(int i=0;i<6;i++){
        float f=float(i),a=f*1.047+.3;
        vec2 q=vec2(atan(sin(atan(d.x,d.z)-a),cos(atan(d.x,d.z)-a)),y);
        float r=length(q);
        float b=.18+f*.035+.025*sin(t*2.+f*1.7);
        c=mix(c,f<3.?vec3(1.,.90,.80):vec3(.92,.20,.45),(tr_(r-b,.011)+tr_(r-b*1.35,.008)+tr_(r-b*1.7,.005)));
      }
      return c;`,
    // surfaces : P point, N normale, V vers la caméra, p point à plat, d distance au centre, occ ombre de la chambre
    dom: /* glsl */ `float r=length(P.xz),w=sin(r*1.5-t*4.);
      float b=smoothstep(-.12,.12,w);
      if(abs(N.y)<=.6)b=smoothstep(-.12,.12,sin((P.y+P.x*.2+P.z*.2)*2.2-t*1.5));
      vec3 c=mix(vec3(.78,.13,.36),vec3(.95,.84,.74),b)*(.5+.6*occ);
      c+=pow(max(dot(reflect(-V,N),normalize(vec3(.2,1.,.1))),0.),24.)*.35;
      return c;`,
    zone: 'vague',
    lampe: 190,
    pas(S, T, cib, Z) {
      T.n = 1.15;
      Z({ y0: 'vague', x: T.x, y: T.y, z: T.z, r: T.r, tel: 0.4, life: 1.95, d: 13 });
    },
    // prise de la voix pour outils/assets.mjs : fichier, début en s, vitesse, pause la plus longue en s (0.3)
    prise: ['ressort-11', 0, 1],
    voix({ c, s, F, osc, ch, plus }) {
      osc('sine', 7.5, 55, s.detune);
      ch(F('peaking', 1200, 4));
      plus(0.07, 0.3, 0.3);
      return { rate: 1.1 };
    },
    decor({ g, r, M, mk, cer, G, fusion }) {
      const pts = [];
      for (let i = 0; i <= 150; i++) {
        const a = i * 0.42;
        pts.push(new THREE.Vector3(Math.cos(a) * 1.3, i * 0.06, Math.sin(a) * 1.3));
      }
      g.r = mk(
        fusion([
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 420, 0.17, 7),
          G.c(1.7, 0.4, 28).translate(0, 9.1, 0),
          G.c(1.7, 0.3, 28).translate(0, 0.1, 0),
        ]),
        M('#e8dfe3', 0.9, 0.2),
        22,
        (o, i) => {
          cer(o, i, 22, 19, 50);
          o.scale.setScalar(0.6 + r() * 1.1);
        },
      );
      g.rr = [];
      const m = new THREE.Matrix4();
      for (let i = 0; i < 22; i++) {
        g.r.getMatrixAt(i, m);
        g.rr.push([m.elements[12], m.elements[14], m.elements[0], r() * 6]);
      }
      mk(new THREE.SphereGeometry(1, 28, 20), M('#e8508c', 0.05, 0.2, '#3a0a1c'), 40, (o, i) => {
        cer(o, i, 40, 18, 58, r() * 15);
        o.scale.setScalar(0.5 + r() * 1.6);
      });
      g.chaque = (t) => {
        const m = new THREE.Matrix4();
        g.rr.forEach(([x, z, s, p], i) => {
          m.makeScale(s, s * (0.72 + 0.38 * Math.sin(t * 2.6 + p)), s).setPosition(x, 0, z);
          g.r.setMatrixAt(i, m);
        });
        g.r.instanceMatrix.needsUpdate = true;
      };
    },
  },
  corps: { ep: 0.282, ha: 0.12125, deploie: [2.8, 0.5, 0.5, 2.8, 0.5, 0.5] },
  icones: {
    bond: '<path d="M3 14c2-9 13-13 16-1M19 13l2.5-4M19 13l-4.5-2.5M3 21h18M8 18h8"/>',
    tremplin: '<path d="M4 21h16M7 21l10-3.5L7 14l10-3.5M4 9h16M12 7V2M9.5 4 12 2l2.5 2"/>',
    tir: '<circle cx="17" cy="7" r="4"/><path d="M3 9c1 6 3 11 5 11 1.5 0 2-4 4-7"/>',
  },
  mort: { bille: 'à la bille', bond: "d'un Bond écrasant", tremplin: 'au Tremplin' },
  bot: {
    vtir: 40,
    a1: (dist, p) => dist > 4 && dist < 11 && p.ground,
    a2: (dist) => dist < 9,
  },
  /** retombée du Bond écrasant */
  pas(S, p, dt) {
    if (p.bond > 0 && !p.mort) {
      p.bond -= dt;
      if (p.bond < 2 && p.ground) {
        p.bond = 0;
        S.fxp({ t: 'ecrase', id: p.id, x: p.x, y: p.y, z: p.z });
        if (S.auth)
          S.autour(p.x, p.y + 0.6, p.z, 4.4, (q, l) => {
            if (S.ennemi(p, q) && voit(p, q, 1)) {
              const m = Math.max(0.5, H(q.x - p.x, q.z - p.z));
              if (S.blesse(q, 29 * (1 - (l / 4.8) * 0.5), p.id, 'bond', { fort: 1 }))
                S.impulsion(q, ((q.x - p.x) / m) * 8, 8, ((q.z - p.z) / m) * 8);
            }
          });
      }
    }
  },
  actions: {
    bond: {
      faire(S, p, d) {
        const [dx, , dz] = dir(d.w, 0),
          k = Math.cos(clamp(d.q, -1, 1));
        if (p.own) {
          p.vx = dx * 15 * k;
          p.vz = dz * 15 * k;
          p.vy = 11.5;
          p.ground = false;
          p.libre = 0.75;
        }
        p.bond = 2.2;
      },
      image(f, { X, vue, P, e, m }) {
        X.anneau(P.x, P.y + 0.2, P.z, 1.8, e, 0.3, 2);
        X.fumee(P.x, P.y + 0.1, P.z, 6, [0.6, 0.58, 0.52], 0.7, 3);
        if (m) vue.pli = 0.5;
      },
      son(A, p, q) {
        A.corps(0.8, q, 90, 420, 0.3, 'triangle', 0.3);
        A.souffle(0.7, q, 300, 2400, 0.4, 0.8);
        A.joue('pot', 0.4, q, 1.5);
      },
    },
    tremplin: {
      pose: POSES.avant,
      faire(S, p, d) {
        const q = S.vise(p, d, 13);
        S.zones = S.zones.filter((z) => z.y0 !== 'tremplin' || z.id !== p.id || z.t > 1e9);
        S.zone(p, { y0: 'tremplin', x: q.x, y: auSol(q), z: q.z, r: 1.15, life: 14, d: 17 });
        return { q };
      },
      son(A, p, q) {
        A.joue('porte', 0.6, q, 1.4);
        A.corps(0.4, p, 500, 200, 0.2, 'triangle', 0.5);
      },
    },
  },
  recus: {
    tremp(S, e) {
      S.zones = S.zones.filter((z) => z.y0 !== 'tremplin' || H(z.x - e.x, z.z - e.z) > 0.2);
      S.fxp({ t: 'tremp', id: e.id, x: e.x, y: e.y, z: e.z });
    },
  },
  evenements: {
    rebond(f, { X, A }) {
      A.joue('mou', 0.22, f, R(1.3, 2));
      X.lueur(f.x, f.y, f.z, 0.3, '#ff7fb6', 0.1, 2);
    },
    tremp(f, { X, A }) {
      A.corps(0.7, f, 160, 640, 0.3, 'triangle', 0.3);
      A.joue('porte', 0.7, f, 1.6);
      X.anneau(f.x, f.y + 0.3, f.z, 2.2, '#ff7fb6', 0.3, 2.4);
      X.gerbe(f.x, f.y + 0.4, f.z, 16, [1, 0.5, 0.7], 9, { ny: 1 });
    },
    ecrase(f, { X, A, vue, m }) {
      A.corps(1.1, f, 120, 24, 0.6);
      A.joue('planche', 0.9, f, 0.6);
      A.joue('porte', 0.8, f, 0.7);
      A.grain(0.8, f, 'brun', 0.5, 260, { g: 12 });
      X.anneau(f.x, f.y + 0.2, f.z, 4.4, '#ff7fb6', 0.4, 2.4);
      X.fumee(f.x, f.y + 0.2, f.z, 12, [0.6, 0.58, 0.52], 1.1, 5);
      X.gerbe(f.x, f.y + 0.2, f.z, 24, [1, 0.5, 0.7], 10, { ny: 0.4 });
      vue.secoue(m ? 0.6 : 0.2);
      if (m) vue.pli = 0.7;
    },
  },
  tirs: {
    bille: {
      v: 47,
      g: 7,
      d: 15.4,
      r: 0.38,
      vie: 1.6,
      reb: 3,
      couleur: '#ff7fb6',
      trainee: [[2, 0.5, 1], 0.12],
      trait: [2, 0.6, 1.1],
      forme: () => [
        new THREE.IcosahedronGeometry(0.19, 3),
        new THREE.MeshStandardMaterial({
          color: '#ff5f9e',
          metalness: 0.05,
          roughness: 0.22,
          emissive: '#7a1240',
          emissiveIntensity: 0.7,
        }),
        60,
      ],
    },
  },
  zones: {
    tremplin: {
      pas(S, z, o, dt) {
        if (z.t > 0.4)
          for (const p of S.vivants())
            if (H(p.x - z.x, p.z - z.z) < z.r + 0.2 && p.y - z.y < 0.5 && p.y > z.y - 0.5) {
              if (S.ennemi(o, p)) {
                if (S.blesse(p, z.d, z.id, 'tremplin', { fort: 1 })) S.impulsion(p, 0, 15, 0, 1);
                S.dit({ k: 'tremp', id: z.id, x: z.x, y: z.y, z: z.z });
                break;
              } else if ((z['s' + p.id] || 0) < S.t) {
                z['s' + p.id] = S.t + 0.8;
                S.impulsion(p, p.vx, 15, p.vz, 1);
              }
            }
      },
      cree(X, g, z, c, add) {
        const { G, fusion } = X.o;
        const m = (c, r = 0.35) => new THREE.MeshStandardMaterial({ color: c, metalness: 0.7, roughness: r }),
          sp = [];
        for (let i = 0; i < 70; i++) {
          const a = i * 0.5;
          sp.push(new THREE.Vector3(Math.cos(a) * 0.34, i * 0.0052 + 0.05, Math.sin(a) * 0.34));
        }
        add(G.c(0.62, 0.06, 28), m('#2a2024'), 1, 1, 1, 0.03);
        add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp), 160, 0.032, 6), m('#d6d2d4', 0.2), 1, 1, 1, 0);
        g.h = add(
          fusion([G.c(0.7, 0.08, 32), G.c(0.5, 0.03, 32).translate(0, 0.05, 0)]),
          m('#d8437f', 0.4),
          1,
          1,
          1,
          0.46,
        );
        g.d = add(X.gd.disque, X.sol(c, X.F.cercle), 1.15, 1, 1.15);
      },
      anime(X, g, z, { t }) {
        const m = g.d.material.uniforms;
        m.u.value = 0;
        m.a.value = 0.35 + 0.2 * Math.sin(t * 4);
      },
    },
    vague: {
      pas(S, z, o, dt, touche) {
        const r = Math.max(0, z.t - z.tel) * VAGUE;
        if (r > 0)
          for (const p of S.vivants())
            if (S.ennemi(o, p) && !z['v' + p.id] && Math.abs(H(p.x - z.x, p.z - z.z) - r) < 0.5 && r < z.r) {
              z['v' + p.id] = 1;
              if (p.y - solSous(p.x, p.z, p.y)[0] < 0.6 && touche(p, 1)) S.impulsion(p, 0, 9, 0);
            }
      },
      danger(z, p, { L, l, i }) {
        if (z.t <= z.tel) return;
        const e = l - (z.t - z.tel) * VAGUE;
        if (e > 0 && e < 2.6 && L.esq > R() * 0.9) i.saut = true;
      },
      alerte: (z, ennemi) => ennemi && ['Saute par-dessus !', 0.9],
      cree(X, g, z, c, add) {
        g.d = add(
          X.gd.disque,
          X.sol('#ff5f9e', 'k=step(r,1.)*(exp(-abs(r-u)*34.)*1.1+exp(-abs(r-u+.05)*60.)*.4)*step(.001,u);'),
          z.r,
          1,
          z.r,
        );
      },
      anime(X, g, z, { ap }) {
        g.d.material.uniforms.u.value = (Math.max(0, ap) * VAGUE) / z.r;
        if (ap > 0 && ap * VAGUE < z.r)
          for (let i = 0; i < 6 * X.q.dens; i++) {
            const a = R(6.28),
              r = ap * 9;
            X.add.met(
              z.x + Math.cos(a) * r,
              z.y + 0.15,
              z.z + Math.sin(a) * r,
              Math.cos(a) * 5,
              R(2, 6),
              Math.sin(a) * 5,
              { k: 1, r: 0.03, vie: 0.22, c: [2.4, 0.7, 1.4], g: 14 },
            );
          }
      },
      son(A, z) {
        A.corps(0.7, z, 70, 210, 0.5, 'triangle', 0.2);
        A.grain(0.5, z, 'brun', 0.5, 300);
      },
    },
  },
};
