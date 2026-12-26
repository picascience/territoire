// Vatsan, Le Gamer
import * as THREE from 'three';
import { solSous } from '../arene.js';
import { H, R, POSES, mur } from './commun.js';
/** où en est le ballon ou la voiture du territoire */
const VBAL = 23,
  posBallon = (z) => {
    const s = (z.t - z.tel) * VBAL - 15;
    return [z.x + Math.cos(z.a) * s, z.z + Math.sin(z.a) * s];
  };
export default {
  n: 'Vatsan',
  titre: 'Le Gamer',
  hp: 104,
  vit: 1.04,
  taille: 1,
  c: {
    base: '#1d3fd6',
    accent: '#ff6a1a',
    sombre: '#12131d',
    metal: '#aeb6c6',
    lumiere: '#38e1ff',
    bleu: '#38e1ff',
    rouge: '#ff3d6e',
  },
  e: '#ff7a2a',
  tir: {
    n: 'Pixels',
    d: 'Des cubes de lumière en rafale très rapide.',
    cad: 0.17,
    projectile: 'pixel',
    matiere: ['cran', 3300],
    sonAvant(A, v, p) {
      A.corps(v * 0.34, p, 1300, 260, 0.05, 'square', 0.4);
      A.joue('zap', v * 0.14, p, R(1.8, 2.6));
    },
  },
  a1: { n: 'Voiture-fusée', cd: 8, i: 'voiture', d: 'Une voiture à réacteur part devant toi, percute et explose.' },
  a2: {
    n: 'Construction',
    cd: 9,
    i: 'construit',
    d: 'Un mur de blocs sort du sol et tu décolles au-dessus, tir prêt.',
  },
  ter: {
    jp: '究極アリーナ',
    ro: 'Kyūkyoku arīna',
    n: "L'Arène Ultime",
    d: 'Un stade géant : ballons et voitures-fusées foncent sur les adversaires.',
    contre: 'Sors de la piste lumineuse avant le passage.',
    // fonctions du décor
    glsl: /* glsl */ `
float hexa(vec2 p){
  p*=vec2(1.1547,1.);
  p.y+=mod(floor(p.x),2.)*.5;
  p=abs(fract(p)-.5);
  return abs(max(p.x*1.5+p.y,p.y*2.)-1.);
}`,
    // lointain : d direction du regard, t temps
    ciel: /* glsl */ `float az=atan(d.x,d.z),y=d.y;
      vec2 p=d.xz/(abs(y)+.16);
      float r=length(p),a=atan(p.y,p.x),f=fbm(vec2(r*1.1-t*.12,a*1.3+r*1.6-t*.22)*1.3);
      vec3 c=mix(vec3(.05,.022,.15),vec3(.30,.06,.44),f*f*1.7);
      c=mix(c,vec3(.03,.10,.42),smoothstep(.5,.8,fbm(p*.7+4.))*.6);
      c=mix(c,vec3(1.1,.34,.10),exp(-abs(y-.02)*9.)*.55);
      vec2 h=vec2(az*7.,y*12.);
      float x=hexa(h);
      c+=(1.-smoothstep(.02,.07,x))*vec3(.12,.75,1.1)*(.20+.8*pow(.5+.5*sin(y*18.-t*2.5),8.))*smoothstep(.0,.25,y)*smoothstep(.95,.5,y);
      vec2 q=vec2(az*20.,y*44.),id=floor(q);
      if(y<.26&&y>.02){
        float on=h21(id+floor(t*1.5+h21(id)*9.));
        vec2 z=abs(fract(q)-.5);
        c=mix(c,vec3(.02,.018,.05),.85);
        c+=step(max(z.x,z.y),.30)*step(.55,on)*(h21(id*1.7)>.5?vec3(.1,.7,1.2):vec3(1.3,.42,.08))*.8;
      }
      for(int i=0;i<8;i++){
        float s=float(i)*.7854+.39,w=abs(atan(sin(az-s),cos(az-s)));
        c+=vec3(1.,.97,.9)*(exp(-(w*w+(y-.33)*(y-.33))*900.)*5.+exp(-w*(26.-12.*y))*exp(-abs(y-.33)*3.5)*.22);
      }
      return c;`,
    // surfaces : P point, N normale, V vers la caméra, p point à plat, d distance au centre, occ ombre de la chambre
    dom: /* glsl */ `float s=smoothstep(-.05,.05,P.z);
      vec3 eq=mix(vec3(.06,.42,1.3),vec3(1.3,.36,.05),s);
      vec3 c=mix(vec3(.018,.030,.085),vec3(.075,.026,.045),s)*(.5+.7*occ);
      float x=hexa(p*.62),bl=clamp(1.5-fwidth(p.x+p.y)*2.,0.,1.);
      float pu=pow(.5+.5*sin(d*.45-t*3.2),10.);
      c+=(1.-smoothstep(.03,.10,x))*eq*(.13+.75*pu)*bl;
      vec2 id=floor(p*1.6);
      c+=step(.975,h21(id+floor(t*2.)))*eq*.35*bl;
      if(abs(N.y)>.6){
        c+=(tr_(P.z,.07)+tr_(d-5.,.07)+tr_(d-.35,.3)*.7)*vec3(1.3,1.35,1.5);
        float bx=max(abs(P.x)-9.,abs(abs(P.z)-13.)-4.);
        c+=tr_(bx,.06)*eq*1.1;
      }
      return c+ciel(10,normalize(vec3(reflect(-V,N).x,abs(reflect(-V,N).y)+.05,reflect(-V,N).z)),t)*(.12+.3*pow(1.-max(dot(N,V),0.),4.));`,
    zone: 'ballon',
    lampe: 140,
    sol: '#4a4f96',
    debris: ['cube', '#38e1ff'],
    pas(S, T, cib, Z) {
      const R = S.rnd;
      T.n = 1.45;
      for (const p of cib.slice(0, 3))
        Z({
          y0: 'ballon',
          v: R() < 0.5 ? 1 : 0,
          a: Math.round(R() * 628) / 100,
          x: p.x + p.vx * 0.3,
          y: solSous(p.x, p.z, p.y + 0.4)[0],
          z: p.z + p.vz * 0.3,
          r: 2,
          tel: 0.8,
          life: 2.1,
          d: 22,
        });
    },
    // prise de la voix pour outils/assets.mjs : fichier, début en s, vitesse, pause la plus longue en s (0.3)
    prise: ['vatsan-lame-21', null, null, 0.35],
    voix({ c, F, osc, ch, plus }) {
      const g = c.createGain();
      g.gain.value = 0.74;
      osc('square', 88, 0.2, g.gain);
      ch(g, F('highshelf', 3000, 5));
      plus(0.085, 0.35, 0.3);
      return { rate: 1.03 };
    },
    decor({ g, r, mk, cer, mr, col, liste, anime, D }) {
      mk(D.but, mr, 2, (o, i) => {
        o.position.set(0, 0, i ? 30 : -30);
        o.rotation.y = i ? Math.PI : 0;
        o.rotation.y += Math.PI;
        o.scale.setScalar(1.7);
      });
      const vo = mk(D.voiture, mr, 12, (o, i) => cer(o, i, 12, 20, 30)),
        lv = liste(vo, 12),
        ba = mk(D.ballon, mr, 7, (o, i) => {
          cer(o, i, 7, 21, 44, 6 + r() * 12);
          o.scale.setScalar(1.6 + r() * 2.4);
        }),
        lb = liste(ba, 7),
        ma = mk(D.manette, mr, 9, (o, i) => {
          cer(o, i, 9, 22, 44, 6 + r() * 14);
          o.lookAt(0, o.position.y * 0.7, 0);
          o.rotateY(Math.PI);
          o.scale.setScalar(1 + r() * 1.6);
        }),
        lm = liste(ma, 9);
      mk(D.coffre, mr, 8, (o, i) => {
        cer(o, i, 8, 17.5, 26);
        o.lookAt(0, o.position.y, 0);
        o.rotateY(Math.PI);
        o.scale.setScalar(1.1 + r() * 0.7);
      });
      const T0 = [];
      for (let a = 0; a < 16; a++) {
        const an = (a / 16) * 6.283 + 0.2,
          d = 25 + r() * 18,
          h = 2 + ((r() * 6) | 0);
        for (let y = 0; y < h; y++) T0.push([Math.cos(an) * d, y * 1.92 + 0.96, Math.sin(an) * d, an]);
        if (r() < 0.6)
          T0.push([Math.cos(an) * d - Math.sin(an) * 1.92, 0.96, Math.sin(an) * d + Math.cos(an) * 1.92, an]);
      }
      const B = mk(D.bloc, mr, T0.length, (o, i) => {
        o.position.set(...T0[i]);
        o.rotation.y = -T0[i][3];
        o.scale.setScalar(2);
      });
      T0.forEach((q, i) => col(B, i, ['#8fc4ff', '#ffb27a', '#d9a8ff'][((q[3] * 5 + i) % 3) | 0]));
      mk(D.coupe, mr, 4, (o, i) => {
        const a = i * 1.571 + 0.785;
        o.position.set(Math.cos(a) * 34, 1.5, Math.sin(a) * 34);
        o.scale.setScalar(2.6);
      });
      g.anim = (t) => {
        anime(vo, lv, (o, q, i) => {
          const d = 19 + (i % 4) * 3.4,
            a = q.h + t * (i % 2 ? 1 : -1) * (9 / d) * (0.8 + q.v * 0.5);
          o.position.set(Math.cos(a) * d, i % 3 ? 0 : 4 + Math.sin(t + q.h) * 2.5, Math.sin(a) * d);
          o.rotation.set(0, i % 2 ? -a + Math.PI : -a, i % 3 ? 0 : Math.sin(t * 1.4 + q.h) * 0.6);
          o.scale.setScalar(1.7);
        });
        anime(ba, lb, (o, q) => {
          o.position.y = Math.max(q.s, q.p.y * Math.abs(Math.sin(t * 0.8 * q.v + q.h)) + q.s);
          o.rotation.set(t * q.v, t * 0.6, 0);
        });
        anime(ma, lm, (o, q) => {
          o.position.y += Math.sin(t * q.v + q.h) * 1.1;
          o.rotateZ(Math.sin(t * 0.9 * q.v + q.h) * 0.3);
        });
      };
    },
  },
  corps: { ep: 0.312, ha: 0.1275, deploie: [0.25, 0.1, 1.5, 0.25, 0.1, 1.5] },
  icones: {
    voiture:
      '<path d="M2.5 15.5v-3l3-1 2.5-4h7l3 4 3.5 1v3h-2M9 15.5h6M2.5 15.5h2M9 7.5V11.5M6 11.5h11"/><circle cx="6.8" cy="16" r="2.2"/><circle cx="17.2" cy="16" r="2.2"/>',
    construit: '<path d="M3 21V11h18v10zM3 16h18M9 11v5M15 11v5M12 16v5M6 16v5M18 16v5M12 8V2M9 5l3-3 3 3"/>',
    tir: '<path d="M3 13h6v6H3zM10 5h5v5h-5zM17 11h4v4h-4zM13 16h3v3h-3z"/>',
  },
  mort: { pixel: 'aux pixels', voiture: 'en Voiture-fusée' },
  bot: { vtir: 60, a2: (dist, p) => dist > 5 || p.hp < 50 },
  debris: ({ D, lisse, matRobot }) => ({
    cube: [new THREE.BoxGeometry(1, 1, 1), lisse(1.7)],
    bloc: [D.bloc, matRobot()],
  }),
  actions: {
    voiture: {
      pose: POSES.avant,
      faire(S, p, d) {
        S.tire(p, 'voiture', d, { lat: 0 });
      },
      image(f, { X, vue, m, vx, vy, vz }) {
        X.lueur(vx, vy, vz, 1.2, '#ff7a2a', 0.2, 3);
        X.anneau(vx, vy, vz, 2, '#38e1ff', 0.3, 2.4);
        if (m) vue.recul = 1.3;
      },
      sonAvant(A, p, q) {
        A.souffle(1, q, 240, 2600, 0.9, 0.8, 'bandpass', 0.05);
        A.corps(0.7, q, 60, 190, 0.8, 'sawtooth', 0.5);
        A.joue('porte', 0.5, q, 1.3);
      },
    },
    construit: {
      pose: POSES.large,
      faire(S, p, d) {
        if (p.own) {
          p.vy = 11;
          p.ground = false;
          p.vol = Math.min(100, p.vol + 40);
          p.cf = 0;
        }
        mur(S, p, d, { hx: 2, hz: 0.3, bl: true, life: 5, hp: 90 });
      },
      image(f, { X, S, vue, P, m }) {
        const q = S.murs.at(-1);
        if (q) {
          X.onde(q.cx, q.y0, q.cz, 3.4, '#38e1ff', 0.45);
          X.lance('cube', q.cx, q.y0 + 0.3, q.cz, 16, 4, {
            etale: 1.8,
            haut: 9,
            p: () => ({ s: 0.06 + Math.random() * 0.1, vie: 0.7, c: Math.random() < 0.5 ? '#38e1ff' : '#ff7a2a' }),
          });
        }
        X.colonne(P.x, P.y, P.z, 0.8, 5, '#38e1ff', 0.5);
        X.onde(P.x, P.y, P.z, 2.6, '#ff7a2a', 0.4);
        if (m) vue.pli = 0.5;
      },
      sonAvant(A, p, q) {
        for (let i = 0; i < 6; i++) A.joue(i % 2 ? 'planche' : 'metalM', 0.55, q, R(0.9, 1.5), { dans: i * 0.045 });
        A.souffle(0.5, q, 300, 2200, 0.35, 0.8);
      },
    },
  },
  murs: {
    est: (m) => m.bl,
    max: 60,
    forme: ({ D, matRobot }) => [D.bloc, matRobot()],
    place(I, n, m, o) {
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 3; j++) {
          if (n > 58) break;
          const u = Math.max(0, Math.min(1, (m.t - j * 0.06 - i * 0.015) * 8)),
            f = Math.min(1, (m.life - m.t) * 5),
            e = u < 1 ? u * (1.6 - 0.6 * u) : 1,
            l = i - 1.5;
          o.position.set(m.cx + l * m.c, m.y0 + 0.42 + j * 0.835 + (1 - u) * 1.2, m.cz - l * m.s);
          o.rotation.set(0, Math.atan2(m.s, m.c), 0);
          o.scale.set(1.02 * e * f, 0.86 * e * f, 0.66 * e * f);
          o.updateMatrix();
          I.setMatrixAt(n, o.matrix);
          I.setColorAt(n++, new THREE.Color(m.hp < 40 ? '#ff8a6a' : (i + j) % 2 ? '#8fc4ff' : '#ffb27a'));
        }
      return n;
    },
  },
  evenements: {
    boum(f, { X, A, vue, me }) {
      A.corps(1.1, f, 130, 22, 0.6);
      A.joue('metalL', 0.9, f, 0.6);
      A.joue('porte', 0.7, f, 0.8);
      A.souffle(1, f, 3800, 90, 0.7, 0.5, 'lowpass');
      X.flash(f.x, f.y + 0.3, f.z, 10, '#ff9a3a', 5, 0.35);
      X.dome(f.x, f.y, f.z, 3.6, '#ff7a2a', 0.45);
      X.onde(f.x, solSous(f.x, f.z, f.y + 0.3)[0], f.z, 5, '#ff7a2a', 0.5);
      X.gerbe(f.x, f.y, f.z, 44, [1, 0.55, 0.15], 15);
      X.fumee(f.x, f.y, f.z, 14, [0.16, 0.15, 0.17], 1.7, 4, 1.3, 0.55);
      X.lance('tole', f.x, f.y + 0.2, f.z, 14, 9, {
        p: () => ({ s: 0.1 + Math.random() * 0.16, c: Math.random() < 0.5 ? '#4a6bff' : '#ff8a3a' }),
      });
      if (me) vue.secoue(Math.max(0, 0.7 - H(f.x - me.x, f.z - me.z) * 0.06));
    },
  },
  tirs: {
    pixel: {
      v: 60,
      d: 5.9,
      r: 0.28,
      vie: 0.85,
      couleur: '#38e1ff',
      trait: (b) => (b.n % 3 ? [0.3, 1.6, 2.4] : [2.4, 0.9, 0.2]),
      teinte: (b) => (b.n % 3 ? '#38e1ff' : '#ff7a2a'),
      forme: ({ lisse }) => [new THREE.BoxGeometry(0.17, 0.17, 0.26), lisse(2.4), 90],
      tourne: (o, b, t) => o.rotateZ(b.n + t * 9),
      impact(X, e) {
        X.lance('cube', e.x, e.y, e.z, 4, 4, {
          p: (i) => ({ s: R(0.04, 0.09), vie: 0.45, c: i % 2 ? '#ff7a2a' : '#38e1ff' }),
        });
      },
    },
    voiture: {
      v: 30,
      d: 30,
      r: 0.85,
      vie: 1.05,
      boum: 3.6,
      /** explosion de la voiture-fusée ; sauf : le robot touché de plein fouet */
      explose(S, o, t, sauf) {
        const T = this;
        S.fxp({ t: 'boum', id: o.id, x: t.x, y: t.y, z: t.z });
        if (S.auth)
          S.autour(t.x, t.y, t.z, T.boum, (q, l) => {
            if (q !== sauf && S.ennemi(o, q)) {
              const m = Math.max(0.5, H(q.x - t.x, q.z - t.z));
              if (S.blesse(q, T.d * (0.85 - (l / T.boum) * 0.45), o.id, 'voiture', { fort: 1 }))
                S.impulsion(q, ((q.x - t.x) / m) * 11, 7, ((q.z - t.z) / m) * 11);
            }
          });
      },
      couleur: '#ff7a2a',
      trainee: [[2.6, 0.9, 0.2], 0.42],
      forme: ({ D, matRobot }) => [D.voiture.clone().translate(0, -0.5, 0), matRobot(), 6],
      sillage(X, b) {
        const s = Math.hypot(b.vx, b.vy, b.vz) || 1;
        X.flash(b.x, b.y, b.z, 4, '#ff7a2a', 1.4, 0.06);
        for (let i = 0; i < 3 * X.q.dens; i++)
          X.add.met(
            b.x - (b.vx / s) * 1.4 + R(-0.25, 0.25),
            b.y + R(-0.1, 0.15),
            b.z - (b.vz / s) * 1.4 + R(-0.25, 0.25),
            -b.vx * 0.2,
            R(-1, 1),
            -b.vz * 0.2,
            { k: 1, r: 0.09, vie: 0.2, c: i % 2 ? [2.8, 1, 0.2] : [0.4, 1.6, 2.6] },
          );
        if (Math.random() < 0.4)
          X.fumee(b.x - (b.vx / s) * 1.6, b.y, b.z - (b.vz / s) * 1.6, 1, [0.5, 0.5, 0.55], 0.7, 0.5, 0.7, 0.28);
      },
    },
  },
  zones: {
    ballon: {
      pas(S, z, o, dt, touche) {
        if (z.t <= z.tel) return;
        const [x, y] = posBallon(z);
        for (const p of S.vivants())
          if (S.ennemi(o, p) && !z['v' + p.id] && H(p.x - x, p.z - y) < z.r + 0.3 && p.y - z.y < 2.9 && p.y > z.y - 2) {
            z['v' + p.id] = 1;
            if (touche(p, 1)) S.impulsion(p, Math.cos(z.a) * 15, 8, Math.sin(z.a) * 15);
          }
      },
      danger(z, p, { L }) {
        const e = -(p.x - z.x) * Math.sin(z.a) + (p.z - z.z) * Math.cos(z.a),
          [bx, bz] = posBallon(z);
        if (
          Math.abs(e) < z.r + 0.9 &&
          (p.x - bx) * Math.cos(z.a) + (p.z - bz) * Math.sin(z.a) > -1 &&
          R() < L.tech * 0.5 + 0.05
        )
          return [-Math.sin(z.a) * (e < 0 ? -1 : 1), Math.cos(z.a) * (e < 0 ? -1 : 1)];
      },
      alerte: (z, ennemi) => ennemi && ['Sors de la piste !', 0.9],
      cree(X, g, z, c, add) {
        const { D, matRobot } = X.o;
        g.d = add(X.gd.plan, X.sol(z.v ? '#ff7a2a' : '#38e1ff', X.F.bande), 32, 1, z.r * 2);
        g.d.rotation.y = -z.a;
        g.m = add(z.v ? D.voiture : D.ballon, matRobot(), 1, 1, 1, 0);
        g.m.scale.setScalar(z.v ? 1.75 : z.r * 0.95);
        g.m.visible = false;
        g.rotation.order = 'YXZ';
      },
      anime(X, g, z, { ap }) {
        const [x, y] = posBallon(z),
          s = ap > 0 && z.t < z.life;
        g.m.visible = s;
        g.m.position.set(x - z.x, z.v ? 0.05 : z.r * 0.95, y - z.z);
        if (z.v) g.m.rotation.set(0, -z.a - Math.PI / 2, 0);
        else {
          g.m.rotation.order = 'YXZ';
          g.m.rotation.set(0, -z.a + Math.PI / 2, 0);
          g.m.rotateX((ap * VBAL) / z.r);
        }
        if (s) {
          const c1 = z.v ? [2.8, 1, 0.2] : [0.3, 1.6, 2.6];
          X.flash(x, z.y + 1.4, y, 6, z.v ? '#ff7a2a' : '#38e1ff', 1.6, 0.06);
          for (let i = 0; i < 5 * X.q.dens; i++)
            X.add.met(
              x - Math.cos(z.a) * 1.8 + R(-0.7, 0.7),
              z.y + R(0.2, 2.4),
              y - Math.sin(z.a) * 1.8 + R(-0.7, 0.7),
              Math.cos(z.a) * 12,
              0,
              Math.sin(z.a) * 12,
              { k: 1, r: 0.07, vie: 0.28, c: c1 },
            );
        }
      },
      son(A, z) {
        A.souffle(1, z, 180, 2400, 1.1, 0.8, 'bandpass', 0.3);
        A.corps(0.9, z, 60, 120, 0.9, 'sawtooth', 0.4);
      },
    },
  },
};
