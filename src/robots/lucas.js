// Lucas, Le Roi de Cœur
import * as THREE from 'three';
import { SALLE, solSous, voit } from '../arene.js';
import { H, R, POSES, clamp, boule, sortir, rejoindre, cercle, solZone } from './commun.js';
/** un battement : blesse autour et rend de la vie */
function bat(S, p) {
  S.fxp({ t: 'bat', id: p.id, x: p.x, y: p.y, z: p.z });
  if (!S.auth) return;
  let n = 0;
  S.autour(p.x, p.y + 0.8, p.z, 5.2, (q, l) => {
    if (S.ennemi(p, q) && voit(p, q, 1) && S.blesse(q, 13.5 * (1 - (l / 5.6) * 0.35), p.id, 'battement')) {
      n++;
      const m = Math.max(0.5, H(q.x - p.x, q.z - p.z));
      S.impulsion(q, ((q.x - p.x) / m) * 7, 3, ((q.z - p.z) / m) * 7);
    }
  });
  if (n && !p.mort) S.dit({ k: 'soin', id: p.id, hp: Math.min(p.max, p.hp + 8 * n) });
}
/** double coup sourd d'un cœur mécanique */
const battre = (A, v, p) => {
  A.corps(v, p, 92, 34, 0.22);
  A.joue('mou', v * 0.5, p, 0.6);
  setTimeout(() => {
    A.corps(v * 0.8, p, 74, 28, 0.26);
  }, 170);
};
/** place des deux drapeaux : de part et d'autre, au plus près du niveau du robot */
function mats(p) {
  let b = null,
    bs = 1e9;
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 12,
      c = Math.cos(a) * 4.8,
      s = Math.sin(a) * 4.8,
      cx = clamp(p.x, -SALLE.x + 2 + Math.abs(c), SALLE.x - 2 - Math.abs(c)),
      cz = clamp(p.z, -SALLE.z + 2 + Math.abs(s), SALLE.z - 2 - Math.abs(s)),
      P = [cx + c, cz + s, cx - c, cz - s],
      h = [0, 2].map((k) => solSous(P[k], P[k + 1], p.y + 0.5)[0]),
      hs = [0, 2].map((k) => solSous(P[k], P[k + 1], SALLE.h - 3)[0]),
      v =
        Math.abs(h[0] - p.y) + Math.abs(h[1] - p.y) + (hs[0] - h[0] + hs[1] - h[1]) * 0.4 + H(cx - p.x, cz - p.z) * 0.3;
    if (v < bs) {
      bs = v;
      b = [...P, ...h].map((q) => Math.round(q * 100) / 100);
    }
  }
  return b;
}
export default {
  n: 'Lucas',
  titre: 'Le Roi de Cœur',
  hp: 108,
  vit: 1,
  taille: 1.01,
  c: { base: '#8c1236', accent: '#e8b63c', sombre: '#1b1014', metal: '#d7c9b4', lumiere: '#ff5f8f' },
  e: '#ff4f86',
  tir: {
    n: 'Cœurs',
    d: 'Des cœurs qui suivent un peu leur cible.',
    cad: 0.32,
    projectile: 'coeur',
    matiere: ['blanc', 1500],
    sonAvant(A, v, p) {
      A.corps(v * 0.5, p, 210, 90, 0.1, 'sine');
      A.souffle(v * 0.4, p, 1800, 700, 0.12, 1.2);
      A.joue('air', v * 0.4, p, 1.7);
    },
  },
  a1: {
    n: 'Cœur brisé',
    cd: 8,
    i: 'brise',
    d: "Un cœur géant se forme sur l'endroit visé, puis se brise en éclats qui ralentissent.",
  },
  a2: {
    n: 'Battement',
    cd: 10,
    i: 'battement',
    d: 'Deux battements autour de toi. Chaque adversaire touché te rend de la vie.',
  },
  ter: {
    ar: 1,
    jp: 'مملكة الرايتين',
    ro: 'Mamlakat ar-rāyatayn',
    n: 'Le Royaume aux Deux Drapeaux',
    d: 'Sous la couronne géante, un cœur bat : chaque battement frappe tout le royaume.',
    contre: "Cours sous le drapeau qui s'illumine, Algérie ou Pakistan.",
    // fonctions du décor
    glsl: /* glsl */ `
float c2(vec2 p){
  return dot(p,p);
}
float sdC(vec2 p){
  p.x=abs(p.x);
  if(p.y+p.x>1.)return sqrt(c2(p-vec2(.25,.75)))-.35355;
  return sqrt(min(c2(p-vec2(0,1)),c2(p-.5*max(p.x+p.y,0.))))*sign(p.x-p.y);
}`,
    // lointain : d direction du regard, t temps
    ciel: /* glsl */ `float az=atan(d.x,d.z),y=d.y;
      vec3 c=mix(vec3(1.1,.38,.26),vec3(.20,.018,.10),pow(clamp(y,0.,1.),.42));
      c=mix(c,vec3(.045,.004,.045),smoothstep(.35,1.,y));
      float ra=pow(.5+.5*sin(az*12.+sin(az*5.+t*.2)),3.);
      c+=vec3(.9,.42,.18)*ra*exp(-abs(y-.05)*3.2)*.42;
      vec2 g=vec2(az*3.1831,y*5.),id=floor(g),q=fract(g)-.5;
      float s=h21(id+3.),b=1.+.10*pow(abs(sin(t*2.2+s*6.)),8.);
      if(y>.12&&y<.95){
        float e=sdC((q-vec2((s-.5)*.4,-.24))/(.34*b*(.45+.55*s))+vec2(0,.0));
        float ew=fwidth(e)+.01;
        c+=step(.35,h21(id+9.))*((1.-smoothstep(.0,ew,e))*vec3(.85,.05,.22)*.55+(1.-smoothstep(.03,.03+ew,abs(e)))*vec3(1.5,.75,.28)*.5);
      }
      float hl=.045+.05*max(0.,1.-abs(fract(az*4.7746)-.5)*3.2)+.02*step(.5,fract(az*23.873));
      c=mix(vec3(.10,.012,.045),c,smoothstep(hl,hl+.004,y));
      c+=vec3(1.5,.85,.25)*exp(-abs(y-hl)*240.)*.7;
      c+=step(.9965,h21(floor(d.xz/(abs(y)+.4)*60.)))*vec3(1.3,.95,.5)*.6*smoothstep(.3,.6,y);
      return c;`,
    // surfaces : P point, N normale, V vers la caméra, p point à plat, d distance au centre, occ ombre de la chambre
    dom: /* glsl */ `vec2 g=p*.36,id=floor(g),q=fract(g)-.5;
      float da=mod(id.x+id.y,2.);
      float ma=fbm(p*.9+fbm(p*1.7)*1.6);
      vec3 c=mix(vec3(.30,.025,.075),vec3(.62,.50,.42),da)*(.75+.5*ma)*(.45+.65*occ);
      float li=.5-max(abs(q.x),abs(q.y));
      c=mix(c,vec3(1.05,.62,.16)*(.5+.5*occ),1.-smoothstep(.012,.016+fwidth(g.x),li));
      float e=sdC((q+vec2(0,.24))/.42),ew=fwidth(e)+.01;
      c=mix(c,mix(vec3(.85,.52,.14),vec3(.50,.03,.10),da)*(.5+.6*occ),1.-smoothstep(0.,ew,e));
      float bt=fract(t*.55),on=exp(-abs(d-bt*26.)*1.6)*(1.-bt);
      c+=on*vec3(1.4,.16,.34)*.8;
      vec3 r=reflect(-V,N);
      r.y=abs(r.y)+.03;
      return c+ciel(11,normalize(r),t)*(.10+.4*pow(1.-max(dot(N,V),0.),4.));`,
    zone: 'royaume',
    lampe: 118,
    sol: '#f0bccb',
    debris: ['coeur', '#ffffff', { wx: 0, wz: 0 }],
    prepare: (S, p) => ({ m: mats(p) }),
    apercu: (p) => [p.x + 2.2, p.z + 5.4, p.x - 4.4, p.z + 4.4, 0, 0],
    pas(S, T, cib, Z) {
      if (!T.m) return;
      const R = S.rnd;
      T.n = 2.35;
      const c = (S.ban = R() < 0.7 ? 1 - (S.ban || 0) : S.ban || 0);
      Z({ y0: 'royaume', c, x: T.m[c * 2], y: T.m[4 + c], z: T.m[c * 2 + 1], r: 2.9, tel: 1.6, life: 2.05, d: 21 });
    },
    // prise de la voix pour outils/assets.mjs : fichier, début en s, vitesse, pause la plus longue en s (0.3)
    prise: ['lucas-defaut-21', null, null, 0.35],
    voix({ F, ch, plus }) {
      ch(F('lowshelf', 240, 7), F('peaking', 1800, 3));
      plus(0.024, 0.4, 0.3);
      plus(0.26, 0.3, 0.4);
      return { rate: 0.92 };
    },
    decor({ g, r, M, mk, cer, mr, col, liste, anime, X, G, D, fusion, drapeau }) {
      const cc = mk(D.couronne, mr, 1, (o) => {
          o.position.set(0, 18.5, 0);
          o.scale.setScalar(5.4);
        }),
        lc = liste(cc, 1),
        cg = mk(D.couronne, mr, 2, (o, i) => {
          o.position.set(0, 25, i ? 56 : -56);
          o.rotation.x = i ? -0.16 : 0.16;
          o.scale.setScalar(19);
        }),
        lg = liste(cg, 2),
        gc = mk(D.coeur, mr, 1, (o) => {
          o.position.set(0, 14, 0);
          o.scale.setScalar(3.4);
        }),
        lq = liste(gc, 1),
        co = mk(D.coeur, mr, 46, (o, i) => {
          cer(o, i, 46, 17, 54, 1.5 + r() * 20);
          o.scale.setScalar(0.35 + r() * r() * 2.6);
        }),
        lo = liste(co, 46);
      for (let i = 0; i < 46; i++) col(co, i, i % 4 ? '#ffffff' : '#ffcf7a');
      mk(
        fusion([
          G.c(1.1, 0.5, 28).translate(0, 0.25, 0),
          G.c(0.8, 9, 28).translate(0, 4.9, 0),
          G.c(1.05, 0.6, 28).translate(0, 9.6, 0),
          ...Array.from({ length: 12 }, (_, i) =>
            G.c(0.08, 8.6, 6).translate(Math.cos(i * 0.5236) * 0.8, 4.9, Math.sin(i * 0.5236) * 0.8),
          ),
        ]),
        M('#efe2cf', 0.1, 0.3, '#1a0a0c'),
        18,
        (o, i) => {
          const a = (i / 18) * 6.283;
          o.position.set(Math.cos(a) * 24, 0, Math.sin(a) * 24);
          o.scale.setScalar(1.1);
        },
      );
      // grands drapeaux au loin, puis une ronde de drapeaux entre les colonnes
      for (const [n, s] of [
        ['algerie', -1],
        ['pakistan', 1],
      ]) {
        const d = drapeau(n, 11, 21);
        d.position.set(s * 38, 0, -8);
        d.rotation.y = s > 0 ? -1.2 : 0.35;
        if (s > 0) d.position.z = 8;
        g.add(d);
      }
      for (let i = 0; i < 12; i++) {
        const a = ((i + 0.5) / 12) * 6.283,
          d = drapeau(i % 2 ? 'algerie' : 'pakistan', 2.6, 6.6);
        d.position.set(Math.cos(a) * 21, 0, Math.sin(a) * 21);
        d.rotation.y = -a + Math.PI / 2;
        g.add(d);
      }
      g.mats = ['algerie', 'pakistan'].map((n) => {
        const d = drapeau(n, 2.1, 4.9);
        g.add(d);
        return d;
      });
      g.pose = (x, z, T) => {
        if (T?.m)
          g.mats.forEach((d, i) => {
            d.position.set(T.m[i * 2] - x, T.m[4 + i], T.m[i * 2 + 1] - z);
            d.rotation.y = i * 1.3;
          });
      };
      g.chaque = () => {
        const z = X.zr;
        g.mats.forEach((d, i) => {
          d.toile.uniforms.l.value = z ? (z.c === i ? 1.7 : 0.32) : 1;
        });
      };
      g.anim = (t) => {
        const b = (X.bat = Math.max(0, (X.bat || 0) - 0.035)),
          p = 1 + 0.05 * Math.sin(t * 5.2) + b * 0.4;
        anime(cc, lc, (o) => {
          o.rotation.y = t * 0.25;
          o.position.y += Math.sin(t * 0.8) * 0.4;
        });
        anime(cg, lg, (o) => {
          o.rotation.y = t * 0.08;
        });
        anime(gc, lq, (o) => {
          o.rotation.y = -t * 0.5;
          o.scale.setScalar(3.4 * p);
        });
        anime(co, lo, (o, q) => {
          o.position.y += Math.sin(t * q.v + q.h) * 1.2;
          o.rotation.y = t * 0.5 * q.v + q.h;
          o.scale.setScalar(q.s * (1 + 0.1 * Math.abs(Math.sin(t * 2.6 + q.h)) + b * 0.3));
        });
      };
    },
  },
  corps: { ep: 0.324, ha: 0.13, deploie: [1.35, 0.45, 1.05, 1.35, 0.45, 1.05] },
  icones: {
    brise:
      '<path d="M12 21C5 16 2.5 12.5 2.5 8.5A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 9.5 2C21.5 12.5 19 16 12 21zM12 6.5 9.5 10.5l4.5 2.5-3 4"/>',
    battement:
      '<path d="M12 21C5 16 2.5 12.5 2.5 8.5A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 9.5 2C21.5 12.5 19 16 12 21zM2.5 12h5l2-3.5 3 6 2-2.5h7"/>',
    tir: '<path d="M12 20C6 15.5 4 12.5 4 9.2A4 4 0 0 1 12 7.5a4 4 0 0 1 8 1.7c0 3.3-2 6.3-8 10.8z"/>',
  },
  mort: { coeur: "d'un cœur", battement: "d'un Battement" },
  bot: { vtir: 43 },
  objets: () => ({
    mCoeur: new THREE.MeshStandardMaterial({
      color: '#ff3672',
      metalness: 0.15,
      roughness: 0.12,
      emissive: '#ff1f5c',
      emissiveIntensity: 1.1,
    }),
  }),
  debris: ({ nu }, gd) => ({
    coeur: [nu('coeur'), gd.mCoeur],
    moitieD: [nu('moitieD'), gd.mCoeur],
    moitieG: [nu('moitieG'), gd.mCoeur],
  }),
  /** deuxième battement */
  pas(S, p, dt) {
    if (p.bat > 0 && !p.mort && (p.bat -= dt) <= 0) bat(S, p);
  },
  /** retient le drapeau qui protège, pour l'éclairer */
  image(X, S) {
    X.zr = S.zones.find((z) => z.y0 === 'royaume' && z.t < z.life);
  },
  actions: {
    brise: {
      pose: POSES.avant,
      faire(S, p, d) {
        const q = S.vise(p, d, 24);
        S.zone(p, { y0: 'coeur', x: q.x, y: q.y + 0.5, z: q.z, r: 2.9, tel: 0.6, life: 1.05, d: 28 });
        return { q };
      },
      sonAvant(A, p) {
        A.souffle(0.6, p, 300, 1500, 0.6, 1.5, 'bandpass', 0.4);
        battre(A, 0.7, p);
      },
    },
    battement: {
      pose: POSES.large,
      faire(S, p) {
        p.bat = 0.5;
        bat(S, p);
        return { r: 5.2 };
      },
      sonAvant: (A, p, q) => A.souffle(0.5, q, 160, 900, 0.5, 1),
    },
  },
  evenements: {
    bat(f, { X, A, vue, P, m, vibre }) {
      const y = solSous(P.x, P.z, P.y + 0.3)[0];
      battre(A, m ? 0.9 : 0.8, m ? null : P);
      X.onde(P.x, y, P.z, 6, '#ff4f86', 0.5, 3);
      X.dome(P.x, P.y + 0.9, P.z, 5.2, '#ff4f86', 0.4);
      X.flash(P.x, P.y + 1.2, P.z, 7, '#ff4f86', 2.6, 0.3);
      X.lance('coeur', P.x, P.y + 1, P.z, 14, 9, {
        haut: 3,
        p: () => ({ s: 0.09 + Math.random() * 0.12, vie: 0.7, g: 3, wx: 0, wz: 0 }),
      });
      if (m) {
        vue.secoue(0.25);
        vibre([30, 60, 25]);
      }
    },
    soin(f, { X }) {
      for (let i = 0; i < 6; i++)
        X.deb.met(
          'coeur',
          f.x + (Math.random() - 0.5),
          f.y + 0.4 + Math.random(),
          f.z + (Math.random() - 0.5),
          0,
          2.4,
          0,
          { s: 0.11, vie: 0.9, g: -1, wx: 0, wz: 0, c: '#ffd0dc' },
        );
    },
  },
  tirs: {
    coeur: {
      v: 45,
      d: 11.4,
      r: 0.4,
      vie: 1,
      guide: 1.9,
      couleur: '#ff4f86',
      trainee: [[2.2, 0.3, 0.7], 0.12],
      trait: [2.4, 0.3, 0.8],
      forme: ({ nu }, gd) => [nu('coeur').scale(0.25, 0.25, 0.25), gd.mCoeur, 60],
      tourne: (o, b, t) => o.scale.setScalar(1 + 0.16 * Math.sin(t * 22 + b.n)),
      impact(X, e) {
        X.lance('coeur', e.x, e.y, e.z, 3, 2.6, { p: { s: 0.07, vie: 0.6, g: 3, wx: 0, wz: 0 } });
        X.anneau(e.x, e.y, e.z, 0.7, '#ff4f86', 0.22, 2);
      },
    },
  },
  zones: {
    coeur: {
      partout: 1,
      frappe(S, z, p, l, touche) {
        if (boule(z, p, l) && touche(p, 1)) S.dit({ k: 'gel', id: p.id, t: 1.1 });
      },
      danger: sortir,
      cree(X, g, z, c, add) {
        const { D, matRobot } = X.o;
        cercle(X, g, z, c, add, solZone(z));
        g.c = add(D.coeur, matRobot(), 1, 1, 1, 0.9);
      },
      anime(X, g, z, { t, u, ap }) {
        const e = Math.min(1, u * 1.5),
          b = 1 + 0.12 * Math.abs(Math.sin(t * 13)) * u;
        g.c.visible = ap < 0;
        g.c.scale.setScalar((1 - (1 - e) ** 3) * 1.45 * b + 0.001);
        g.c.rotation.y = z.t * 2.4;
        g.c.position.y = 0.7 + Math.sin(e * 1.57) * 0.5 + (u > 0.8 ? (Math.random() - 0.5) * 0.14 : 0);
        X.flash(z.x, z.y + 1, z.z, 5, '#ff4f86', u, 0.06);
        if (Math.random() < 0.5) {
          const a = R(6.28);
          X.add.met(
            z.x + Math.cos(a) * z.r,
            z.y + R(0, 2),
            z.z + Math.sin(a) * z.r,
            -Math.cos(a) * 9,
            0,
            -Math.sin(a) * 9,
            { k: 1, r: 0.03, vie: 0.26, c: [2.4, 0.4, 0.9] },
          );
        }
      },
      eclate(X, z) {
        const { x, y, z: w } = z;
        const s = 1.45;
        for (const [k, d] of [
          ['moitieD', 1],
          ['moitieG', -1],
        ]) {
          const a = z.t * 2.4;
          X.deb.met(k, x, y + 1.2, w, Math.cos(a) * 4 * d, 4, -Math.sin(a) * 4 * d, {
            s,
            vie: 1,
            ry: a,
            rx: 0,
            rz: 0,
            wx: 1,
            wy: 0,
            wz: -4 * d,
          });
        }
        X.lance('coeur', x, y + 1.2, w, 14, 9, { haut: 7, p: () => ({ s: R(0.08, 0.2), vie: R(0.6, 1.1) }) });
        X.dome(x, y + 0.8, w, z.r * 1.15, '#ff4f86', 0.45);
        X.onde(x, solSous(x, w, y + 0.3)[0], w, z.r * 1.5, '#ff4f86', 0.55);
        X.gerbe(x, y + 1, w, 40, [1, 0.25, 0.5], 13);
        X.flash(x, y + 1.2, w, 9, '#ff4f86', 4, 0.35);
      },
      son(A, z) {
        A.joue('verreL', 1, z, 0.7);
        A.joue('verre', 0.9, z, 1.1);
        A.grain(0.8, z, 'crepite', 0.4, 4200, { g: 12 });
        A.corps(1, z, 130, 26, 0.5);
      },
    },
    royaume: {
      frappe: (S, z, p, l, touche) => l > z.r && touche(p, 1),
      danger: rejoindre,
      alerte: (z, ennemi) => ennemi && [z.c ? 'Sous le drapeau du Pakistan !' : "Sous le drapeau de l'Algérie !", 1.6],
      cree(X, g, z, c, add) {
        g.d = add(
          X.gd.disque,
          X.sol(
            '#ff4f86',
            'k=smoothstep(.1049,.1074,r)*(1.-smoothstep(.42,.55,r))*(.05+.32*u*step(.55,fract(r*9.-t*.9)))+(1.-smoothstep(.0,.005,abs(r-.1074)))*.9+step(r,.1049)*.14;',
          ),
          27,
          1,
          27,
        );
        X.colonne(z.x, z.y, z.z, z.r, 9, z.c ? '#7dffb0' : '#c8ffd8', z.tel + 0.3, { i: 1.3 });
      },
      eclate(X, z) {
        const { x, y, z: w } = z;
        X.bat = 1;
        for (let i = 0; i < 3; i++)
          X.onde(
            X.decoG.position.x,
            y,
            X.decoG.position.z,
            6 + i * 4.5,
            i % 2 ? '#e8b63c' : '#ff4f86',
            0.5 + i * 0.16,
            2,
          );
        X.dome(x, y, w, z.r * 1.1, z.c ? '#3dff94' : '#d8ffe4', 0.7);
        X.flash(x, y + 6, w, 22, '#ff4f86', 2.4, 0.35);
        X.lance('coeur', X.decoG.position.x, y + 0.4, X.decoG.position.z, 26, 3, {
          etale: 12,
          haut: 8,
          p: () => ({ s: R(0.12, 0.34), vie: R(0.8, 1.4), g: 4, wx: 0, wz: 0 }),
        });
      },
      son(A) {
        battre(A, 1.2, null);
        A.joue('pot', 0.5, null, 0.4);
      },
    },
  },
};
