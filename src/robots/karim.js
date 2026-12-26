// Karim, L'Émeraude
import * as THREE from 'three';
import { mi } from '../arene.js';
import { H, R, POSES, onde, ondeImage, esquiver } from './commun.js';
export default {
  n: 'Karim',
  titre: "L'Émeraude",
  hp: 100,
  vit: 1,
  taille: 1,
  c: { base: '#0d3b2c', accent: '#d8a43a', sombre: '#15181a', metal: '#9aa3a6', lumiere: '#35f0a4' },
  e: '#2fe6a0',
  tir: {
    n: "Éclats d'émeraude",
    d: 'Rafale rapide et précise.',
    cad: 0.2,
    projectile: 'eclat',
    matiere: ['metal', 3800],
    son(A, v, p) {
      A.joue('verreP', v * 0.55, p, 1.5);
      A.souffle(v * 0.55, p, 5200, 1500, 0.09, 1.2);
      A.corps(v * 0.4, p, 420, 130, 0.07, 'triangle');
    },
  },
  a1: { n: 'Attraction', cd: 8, i: 'attraction', d: 'Un puits qui aspire tout le monde vers lui.' },
  a2: {
    n: 'Répulsion',
    cd: 7,
    i: 'repulsion',
    d: "Une onde qui repousse autour de toi. Juste après l'Attraction : Zénith, une sphère qui traverse tout.",
    /** Répulsion, ou Zénith juste après l'Attraction */
    joue(S, p) {
      p.c2 = this.cd;
      if (p.t1 < 1.8) {
        p.c1 += 4;
        p.c2 += 4;
        p.t1 = 9;
        S.agit(p, 'zenith');
      } else S.agit(p, 'repulsion');
    },
  },
  ter: {
    jp: 'エメラルドの真夜中',
    ro: 'Emerarudo no mayonaka',
    n: "Minuit d'Émeraude",
    d: 'Les mécanismes adverses ralentissent et les douze coups frappent.',
    contre: 'Une esquive au bon moment évite le coup.',
    // fonctions du décor
    glsl: /* glsl */ `
float khatam(vec2 p){
  vec2 q=abs(fract(p)-.5);
  float a=max(q.x,q.y)-.27,b=(q.x+q.y)*.7071-.27;
  float s=min(a,b);
  float l=tr_(s,.008);
  l=max(l,tr_(max(a,b)+.045,.005)*.7);
  if(s>0.){
    l=max(l,tr_(q.x-q.y,.006)*step(.28,max(q.x,q.y)));
    l=max(l,tr_(.5-max(q.x,q.y),.004)*.5);
  }
  return l;
}`,
    // lointain : d direction du regard, t temps
    ciel: /* glsl */ `vec3 c=mix(vec3(.004,.022,.018),vec3(.0,.10,.075),pow(1.-abs(d.y),5.));
      float st=h21(floor(d.xz/(abs(d.y)+.3)*70.));
      c+=step(.996,st)*vec3(.6,1,.85)*.5*(.6+.4*sin(t*2.+st*900.));
      if(d.y>.02){
        vec2 p=d.xz/d.y;
        float r=length(p),a=atan(p.x,-p.y);
        c+=(tr_(r-1.5,.02)+tr_(r-1.66,.008)+tr_(r-.5,.008))*vec3(.95,.66,.22)*1.6;
        float n=fract(a/6.28318*12.+.5)-.5;
        float m=fract(a/6.28318*60.+.5)-.5;
        c+=(1.-smoothstep(.02,.03,abs(n)*r*.52))*step(1.2,r)*step(r,1.44)*vec3(.3,1.8,1.1);
        c+=(1.-smoothstep(.004,.01,abs(m)*r*.105))*step(1.36,r)*step(r,1.44)*vec3(.8,.6,.3);
        for(int i=0;i<2;i++){
          float an=i==0?-t*.9:-t*.075;
          vec2 q=mat2(cos(an),-sin(an),sin(an),cos(an))*p;
          float L=i==0?1.3:.85;
          c+=(1.-smoothstep(.0,.012,abs(q.x)-(i==0?.012:.026)*(1.-q.y/L*.7)))*step(-.12,q.y)*step(q.y,L)*vec3(.5,2.2,1.4);
        }
        c+=khatam(p*1.1)*vec3(.0,.35,.22)*smoothstep(1.7,2.4,r)*exp(-r*.28);
      }
      return c;`,
    // surfaces : P point, N normale, V vers la caméra, p point à plat, d distance au centre, occ ombre de la chambre
    dom: /* glsl */ `vec3 r=reflect(-V,N);
      r.y=abs(r.y);
      float w=vn(P.xz*1.3+t*.3)*.03;
      float l=khatam(p*.36);
      vec3 c=ciel(1,normalize(r+w),t)*.55+vec3(.004,.016,.012);
      float pu=.5+.5*sin(d*.5-t*3.);
      return c+l*mix(vec3(.75,.50,.15),vec3(.05,1.1,.65),pu)*exp(-d*.03)*.8*(.4+.6*occ);`,
    zone: 'coup',
    lampe: 70,
    // ce que subissent les adversaires dedans
    lent: { vitesse: 0.55, cadence: 1.7, vol: 1.5, recharge: 0.5 },
    pas(S, T, cib, Z) {
      T.n = 0.7;
      for (const p of cib) Z({ y0: 'coup', c: p.id, x: p.x, y: p.y, z: p.z, r: 1, tel: 0.42, life: 0.8, d: 6 });
    },
    // prise de la voix pour outils/assets.mjs : fichier, début en s, vitesse, pause la plus longue en s (0.3)
    prise: ['karim-6', 2.55, 1.08],
    voix({ F, ch, plus }) {
      ch(F('lowshelf', 200, 6));
      plus(0.011, 0.55, 0.45);
      plus(0.19, 0.28, 0.3);
      return { rate: 0.93 };
    },
    decor({ g, r, M, mk, cer, G, fusion }) {
      const dents = [new THREE.TorusGeometry(5, 0.7, 6, 48), new THREE.TorusGeometry(1.4, 0.4, 6, 24)];
      for (let i = 0; i < 24; i++) dents.push(G.b(0.8, 1, 0.9, 0, 5.9, 0).rotateZ((i * Math.PI) / 12));
      for (let i = 0; i < 5; i++) dents.push(G.b(0.6, 3.4, 0.5, 0, 3.1, 0).rotateZ(i * 1.2566));
      g.a = mk(fusion(dents), M('#b8862f', 0.95, 0.28, '#1a1004'), 14, (o, i) => {
        cer(o, i, 14, 26, 58, 1 + r() * 16);
        o.lookAt(0, o.position.y, 0);
        o.scale.setScalar(0.6 + r() * 1.3);
      });
      mk(new THREE.OctahedronGeometry(1).scale(0.6, 2.4, 0.6), M('#0f8f5f', 0.3, 0.08, '#0a5a3a'), 34, (o, i) => {
        cer(o, i, 34, 20, 60, r() * 13);
        o.rotation.set(r() * 0.5, r() * 6, r() * 0.5);
        o.scale.setScalar(0.4 + r() * 1.3);
      });
    },
  },
  corps: { ep: 0.3, ha: 0.125, deploie: [2.5, 0.3, 0.7, 2.5, 0.3, 0.7] },
  icones: {
    attraction:
      '<circle cx="12" cy="12" r="2.6"/><path d="M12 2v5M12 22v-5M2 12h5M22 12h-5M10 5l2 2 2-2M10 19l2-2 2 2M5 10l2 2-2 2M19 10l-2 2 2 2"/>',
    repulsion:
      '<circle cx="12" cy="12" r="2.6"/><path d="M12 7V2M12 17v5M7 12H2M17 12h5M10 4l2-2 2 2M10 20l2 2 2-2M4 10l-2 2 2 2M20 10l2 2-2 2"/>',
    tir: '<path d="M12 2l5 8-5 12-5-12zM7 10h10"/>',
  },
  mort: { eclat: 'aux éclats', zenith: 'avec Zénith', puits: "dans l'Attraction", repulsion: 'par Répulsion' },
  bot: {
    vtir: 62,
    // Attraction puis Répulsion : Zénith
    enchaine(p, i, { pret, dt, L }) {
      if (p.t1 > 0.5 && p.t1 < 1.6 && p.c2 <= 0 && pret && R() < dt * L.tech * 3) i.n2++;
    },
  },
  /** rappel affiché au joueur */
  conseil: (p, tactile) =>
    p.t1 < 1.8 && p.c2 <= 0 && (tactile ? 'Répulsion maintenant : Zénith !' : 'E maintenant : Zénith !'),
  objets: ({ fusion, E }) => ({
    aiguille: fusion([
      new THREE.ConeGeometry(0.16, 2.4, 4).rotateX(Math.PI).translate(0, 1.2, 0),
      new THREE.ConeGeometry(0.16, 0.8, 4).translate(0, 2.8, 0),
    ]),
    mAig: E('#4dffb8', 2.6),
  }),
  actions: {
    attraction: {
      pose: POSES.avant,
      faire(S, p, d) {
        const q = S.vise(p, d, 20);
        S.zone(p, { y0: 'puits', x: q.x, y: q.y + 0.6, z: q.z, r: 5.2, life: 1.7, d: 2.2, tick: 0.28 });
        return { q };
      },
      image(f, { X, e, vx, vy, vz }) {
        X.dome(f.q.x, f.q.y + 0.6, f.q.z, 5.2, e, 0.6);
        X.lueur(vx, vy, vz, 0.7, e, 0.2);
      },
      son(A, p, q) {
        A.souffle(0.8, p, 2600, 130, 1.2, 1.6, 'bandpass', 0.25);
        A.corps(0.7, p, 80, 34, 1.3, 'sine', 0.3);
      },
    },
    repulsion: {
      pose: POSES.large,
      faire: (S, p) => onde(S, p, 'repulsion', { r: 6.2, d: 24, pousse: 19, haut: 5 }),
      image(f, c) {
        const { X, P, e } = c;
        ondeImage(f, c, () => X.dome(P.x, P.y + 0.9, P.z, f.r, e, 0.42), 1.6, 0);
      },
      son(A, p, q) {
        A.corps(1, q, 170, 30, 0.45);
        A.souffle(0.9, q, 300, 3800, 0.3, 0.7);
        A.joue('verre', 0.6, q, 0.7);
      },
    },
    zenith: {
      pose: POSES.large,
      faire(S, p, d) {
        S.zones = S.zones.filter((z) => z.y0 !== 'puits' || z.id !== p.id);
        S.tire(p, 'zenith', d, { lat: 0 });
        if (S.auth) S.dit({ k: 'ral', f: 0.35, d: 0.22 });
      },
      image(f, { X, vue, P, e, m, vx, vy, vz }) {
        X.dome(P.x, P.y + 0.9, P.z, 3.4, e, 0.5);
        X.flash(vx, vy, vz, 8, '#35f0a4', 2, 0.35);
        X.anneau(vx, vy, vz, 3, '#d8a43a', 0.3);
        if (m) {
          vue.ab = 1;
          vue.secoue(0.7);
        }
      },
      son(A, p, q) {
        A.corps(1, q, 60, 210, 0.3, 'sine', 0.4);
        A.corps(1, q, 230, 24, 1);
        A.souffle(1, q, 5000, 90, 1, 0.6);
        A.joue('verre', 0.8, q, 0.5);
      },
    },
  },
  tirs: {
    eclat: {
      v: 62,
      d: 6.8,
      r: 0.28,
      vie: 0.9,
      couleur: '#35f0a4',
      trainee: [[0.1, 1.7, 1], 0.055],
      trait: [0.1, 1.9, 1.1],
      forme: ({ E }) => [new THREE.OctahedronGeometry(0.13).scale(0.6, 0.6, 2.6), E('#35f0a4', 2.4), 80],
    },
    zenith: {
      v: 17,
      d: 42,
      r: 1.5,
      vie: 1.5,
      perce: 1,
      tenace: 1,
      rang: 1,
      couleur: '#35f0a4',
      trainee: [[0.2, 2, 1.2], 0.8],
      trait: [0.2, 2.4, 1.4],
      forme: () => [
        new THREE.IcosahedronGeometry(1.25, 4),
        new THREE.ShaderMaterial({
          transparent: true,
          uniforms: { t: { value: 0 } },
          vertexShader:
            'varying vec3 n,v,o;void main(){o=position;n=normalize(normalMatrix*mat3(instanceMatrix)*normal);vec4 m=modelViewMatrix*instanceMatrix*vec4(position,1.);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
          fragmentShader:
            'varying vec3 n,v,o;uniform float t;void main(){float f=1.-abs(dot(n,v));float w=sin(o.x*7.+t*13.)*sin(o.y*8.-t*11.)*sin(o.z*7.+t*9.);vec3 c=mix(vec3(.01,.06,.045),vec3(.2,2.6,1.5),pow(f,1.6)+smoothstep(.25,.6,w)*.8);c+=vec3(1.6,1.,.3)*pow(f,5.);gl_FragColor=vec4(c,.93);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
        }),
        6,
      ],
      tourne: (o, b, t) => o.rotateZ(t * 6),
      sillage(X, b, c) {
        X.flash(b.x, b.y, b.z, 5, '#35f0a4', 2.4, 0.06);
        for (let i = 0; i < 3 * X.q.dens; i++) {
          const a = R(6.28),
            r = R(1.4, 2.4);
          X.add.met(
            b.x + Math.cos(a) * r,
            b.y + R(-1.4, 1.4),
            b.z + Math.sin(a) * r,
            -Math.cos(a) * 8,
            R(-2, 2),
            -Math.sin(a) * 8,
            { k: 1, r: 0.03, vie: 0.25, c },
          );
        }
      },
    },
  },
  zones: {
    puits: {
      dedans: (S, z, p) => Math.abs(p.y + mi(p) - z.y) < z.r,
      /** attire tout ce qui passe à portée */
      bouge(S, z, p, dt) {
        const dx = z.x - p.x,
          dy = z.y - p.y - 0.9,
          dz = z.z - p.z,
          m = H(dx, dy, dz);
        if (m < z.r + 1.5 && m > 0.5) {
          const f = (62 * dt) / m;
          p.vx += dx * f;
          p.vz += dz * f;
          p.vy += dy * f * 0.7 + 12 * dt;
        }
      },
      anime(X, g, z, { t }) {
        for (let i = 0; i < 5 * X.q.dens; i++) {
          const a = R(6.28),
            b = R(-1.2, 1.2),
            r = R(2, z.r);
          X.add.met(
            z.x + Math.cos(a) * r,
            z.y + b * r * 0.5,
            z.z + Math.sin(a) * r,
            -Math.cos(a) * r * 3 - Math.sin(a) * 5,
            -b * r,
            -Math.sin(a) * r * 3 + Math.cos(a) * 5,
            { k: 1, r: 0.03, vie: 0.32, c: [0.1, 2, 1.3], f: 0 },
          );
        }
        X.lueur(z.x, z.y, z.z, 1.1 + Math.sin(t * 30) * 0.15, '#0f6a4c', 0.06, 2.5);
        X.nor.met(z.x, z.y, z.z, 0, 0, 0, { k: 0, r: 0.75, vie: 0.06, c: [0, 0.02, 0.015], a: 0.95 });
        X.flash(z.x, z.y, z.z, 4, '#35f0a4', 1.2, 0.06);
      },
    },
    coup: {
      frappe: (S, z, p, l, touche) => p.id === z.c && touche(p),
      danger: esquiver,
      cree(X, g, z, c, add) {
        g.p = add(X.gd.aiguille, X.gd.mAig, 1, 1, 1, 8);
      },
      anime(X, g, z, { S, t, tel, u, ap }) {
        const q = S.J.get(z.c);
        if (q && z.t < tel) g.position.set(q.x, q.y, q.z);
        g.p.position.y = z.t < tel ? 7 - 6 * u * u * u : 0.4;
        g.p.visible = ap < 0.14;
        g.p.rotation.y = t * 8;
      },
      eclate(X, z, S) {
        const q = S.J.get(z.c);
        if (q) {
          X.gerbe(q.x, q.y + 1, q.z, 14, [0.2, 1, 0.65], 8);
          X.anneau(q.x, q.y + 0.1, q.z, 1.8, '#35f0a4', 0.3, 2.4);
        }
      },
      son(A, z) {
        A.joue('plaqueL', 0.8, z, R(0.45, 0.55));
        A.corps(0.6, z, 95, 40, 0.5);
      },
    },
  },
};
