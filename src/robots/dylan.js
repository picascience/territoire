// Dylan, Le Savant
import * as THREE from 'three';
import { solSous } from '../arene.js';
import { H, R, POSES, auSol, onde, sortir, cercle } from './commun.js';
// courbes du territoire : même calcul pour les dégâts, l'image et les robots adverses. Points [x, z] dans le monde.
export const COURBES = [
  ['y = 3 sin x', (u) => [u, 3 * Math.sin(u * 0.62)]],
  ['y = x² ÷ 8 − 5', (u) => [u, (u * u) / 8 - 5]],
  ['y = x³ ÷ 60 − x', (u) => [u, (u * u * u) / 60 - u]],
  [
    'r = θ',
    (u) => {
      const a = (u / 13.5 + 1) * 6.6,
        r = a;
      return [Math.cos(a) * r, Math.sin(a) * r];
    },
  ],
  ['y = |x| − 4', (u) => [u, Math.abs(u) - 4]],
];
export function courbe(z) {
  if (z.pts) return z.pts;
  const c = Math.cos(z.a),
    s = Math.sin(z.a),
    f = COURBES[z.f % COURBES.length][1],
    L = [];
  for (let i = 0; i <= 90; i++) {
    const [u, v] = f((i / 45 - 1) * 13.4);
    if (Math.hypot(u, v) < z.r) L.push([z.x + u * c - v * s, z.z + u * s + v * c]);
  }
  return (z.pts = L);
}
/** point le plus proche sur la courbe : [distance, dx, dz] */
export function presCourbe(z, x, zz) {
  let b = 1e9,
    r = [1e9, 1, 0];
  for (const p of courbe(z)) {
    const dx = x - p[0],
      dz = zz - p[1],
      d = dx * dx + dz * dz;
    if (d < b) {
      b = d;
      r = [0, dx, dz];
    }
  }
  r[0] = Math.sqrt(b);
  return r;
}
const signe = () => 'signe' + (R(8) | 0);
export default {
  n: 'Dylan',
  titre: 'Le Savant',
  hp: 100,
  vit: 1,
  taille: 0.99,
  c: {
    base: '#18243f',
    accent: '#eef3e6',
    sombre: '#10131c',
    metal: '#a9b4c2',
    lumiere: '#b9f73e',
    glace: '#8fe6c8',
  },
  e: '#b9f73e',
  tir: {
    n: 'Symboles',
    d: 'Des signes de maths lancés sur une courbe sinus.',
    cad: 0.27,
    projectile: 'symbole',
    matiere: ['metal', 5400],
    sonAvant(A, v, p) {
      A.joue('verreP', v * 0.45, p, 1.9);
      A.joue('clic', v * 0.5, p, 1.7);
      A.corps(v * 0.3, p, 1500, 420, 0.06, 'triangle', 0.3);
    },
  },
  a1: {
    n: 'Exponentielle',
    cd: 8,
    i: 'expo',
    d: "Une zone sur l'endroit visé : les dégâts doublent à chaque instant. 2, 4, 8, 16.",
  },
  a2: {
    n: "Nombre d'or",
    cd: 8,
    i: 'spirale',
    d: 'Une spirale dorée part de toi et emporte tout le monde en tournant.',
  },
  ter: {
    ar: 1,
    jp: 'المبرهنة الأخيرة',
    ro: 'Al-mubarhana al-akhīra',
    n: 'Le Dernier Théorème',
    d: 'Le sol devient un repère. Des courbes se tracent, puis explosent.',
    contre: 'Écarte-toi de la courbe avant la fin du tracé.',
    // lointain : d direction du regard, t temps
    ciel: /* glsl */ `float az=atan(d.x,d.z),y=d.y;
      vec3 c=mix(vec3(.022,.070,.090),vec3(.004,.010,.028),smoothstep(-.05,.7,y));
      vec2 g=vec2(az*9.549,y*16.);
      c+=(tr_(abs(fract(g.x)-.5)-.5,.010)+tr_(abs(fract(g.y)-.5)-.5,.012))*vec3(.05,.16,.19)*smoothstep(.95,.5,abs(y));
      for(int i=0;i<4;i++){
        float f=float(i),a=.055+.02*f,w=.10+f*.085+a*sin(az*(3.+f*2.)+t*(.5+f*.25))*(f==2.?sin(az*2.):1.);
        float e=abs(y-w);
        vec3 q=f==0.?vec3(.55,1.5,.12):f==1.?vec3(.95,1.,.92):f==2.?vec3(.15,.75,1.4):vec3(1.5,.62,.12);
        c+=q*(exp(-e*260.)*1.3+exp(-e*34.)*.13);
      }
      if(y>.12){
        vec2 p=d.xz/y;
        float r=length(p),a=atan(p.y,p.x);
        c+=tr_(r-2.1*abs(cos(2.5*a+t*.08)),.014)*vec3(.75,1.5,.18);
        c+=tr_(r-1.15-.35*sin(8.*a-t*.4),.010)*vec3(.9,.95,.9)*.8;
        float sp=fract((log(r+.001)/.306-a+t*.15)/6.28318);
        c+=(1.-smoothstep(.0,.012+fwidth(sp),min(sp,1.-sp)))*vec3(1.4,.85,.22)*.9*smoothstep(4.5,2.6,r)*smoothstep(2.2,2.5,r);
        for(int i=1;i<5;i++)c+=tr_(r-float(i)*.8,.004)*vec3(.12,.3,.32);
      }
      return c;`,
    // surfaces : P point, N normale, V vers la caméra, p point à plat, d distance au centre, occ ombre de la chambre
    dom: /* glsl */ `float bl=clamp(1.5-fwidth(p.x+p.y)*2.5,0.,1.);
      vec2 g=abs(fract(p)-.5),G=abs(fract(p*.2)-.5);
      vec3 c=vec3(.012,.034,.046)*(.6+.6*occ)*(.8+.4*fbm(p*1.6));
      c+=(1.-smoothstep(.0,.02+fwidth(p.x),.5-max(g.x,g.y)))*vec3(.035,.12,.14)*bl;
      c+=(1.-smoothstep(.0,.006+fwidth(p.x)*.2,.5-max(G.x,G.y)))*vec3(.09,.32,.36);
      if(abs(N.y)>.6){
        float F=sin(P.x*.55+t*.35)+cos(P.z*.55-t*.28),l=F*2.5;
        c+=tr_(abs(fract(l)-.5)-.5,.03)*mix(vec3(.10,.42,.9),vec3(.45,1.1,.12),smoothstep(-1.6,1.6,F))*.55*exp(-d*.012);
        c+=(tr_(P.x,.045)+tr_(P.z,.045))*vec3(.95,1.,.9);
        c+=(tr_(P.x,.22)*tr_(abs(fract(P.z)-.5)-.5,.03)+tr_(P.z,.22)*tr_(abs(fract(P.x)-.5)-.5,.03))*vec3(.9,1.,.85);
        float an=fract(d*.1-t*.35);
        c+=exp(-abs(an-.5)*50.)*vec3(.35,.9,.08)*.35;
      }
      return c+ciel(9,normalize(vec3(reflect(-V,N).x,abs(reflect(-V,N).y)+.02,reflect(-V,N).z)),t)*.10;`,
    zone: 'courbe',
    lampe: 130,
    sol: '#3d5560',
    debris: ['signe', '#d6ff7a'],
    pas(S, T, cib, Z) {
      const R = S.rnd;
      T.n = 1.5;
      Z({
        y0: 'courbe',
        f: (S.cf = ((S.cf ?? (R() * 5) | 0) + 1 + ((R() * 3) | 0)) % COURBES.length),
        a: Math.round(R() * 628) / 100,
        x: T.x,
        y: T.y,
        z: T.z,
        r: T.r,
        tel: 1,
        life: 1.45,
        d: 28,
      });
    },
    // prise de la voix pour outils/assets.mjs : fichier, début en s, vitesse, pause la plus longue en s (0.3)
    prise: ['dylan-sied-21', null, null, 0.35],
    voix({ F, ch, plus }) {
      ch(F('highpass', 140), F('peaking', 2800, 5));
      plus(0.012, 0.4, 0.3);
      plus(0.21, 0.3, 0.42);
    },
    decor({ g, r, mk, cer, mr, col, liste, anime, D }) {
      const S = [];
      for (let j = 0; j < 8; j++) {
        const I = mk(D['signe' + j], mr, 9, (o, i) => {
          cer(o, i * 8 + j, 72, 17, 48, 2 + r() * 19);
          o.lookAt(0, o.position.y * 0.8, 0);
          o.scale.setScalar(0.9 + r() * r() * 5);
        });
        for (let i = 0; i < 9; i++) col(I, i, ['#d6ff7a', '#ffffff', '#7fd8ff', '#ffb066'][(i + j) % 4]);
        S.push([I, liste(I, 9)]);
      }
      mk(D.fiole, mr, 9, (o, i) => {
        cer(o, i, 9, 19, 34);
        o.scale.setScalar(1.6 + r() * 2);
      });
      const at = mk(D.atome, mr, 8, (o, i) => {
          cer(o, i, 8, 22, 44, 5 + r() * 13);
          o.scale.setScalar(0.8 + r() * 1.3);
        }),
        la = liste(at, 8),
        he = mk(D.helice, mr, 6, (o, i) => {
          cer(o, i, 6, 26, 46, -0.5);
          o.scale.setScalar(1.5 + r() * 1.4);
        }),
        lh = liste(he, 6);
      mk(D.equerre, mr, 5, (o, i) => {
        cer(o, i, 5, 28, 50, r() * 5);
        o.lookAt(0, o.position.y, 0);
        o.rotateZ(r() * 0.8 - 0.2);
        o.scale.setScalar(1.6 + r());
      });
      mk(D.compas, mr, 5, (o, i) => {
        cer(o, i, 5, 24, 46);
        o.rotation.y = r() * 6;
        o.scale.setScalar(1.6 + r() * 1.4);
      });
      g.anim = (t) => {
        for (const [I, L] of S)
          anime(I, L, (o, q) => {
            o.position.y += Math.sin(t * q.v + q.h) * 0.9;
            o.rotateY(Math.sin(t * 0.6 * q.v + q.h) * 0.35);
          });
        anime(at, la, (o, q) => {
          o.rotation.set(t * 0.5 * q.v, t * 0.8 * q.v + q.h, 0);
        });
        anime(he, lh, (o, q) => {
          o.rotation.y = t * 0.5 + q.h;
        });
      };
    },
  },
  corps: { ep: 0.288, ha: 0.1225, deploie: [2.3, 0.12, 0.25, 0.8, 1.7, -0.2], trace: 1 },
  icones: {
    expo: '<path d="M3 3v18h18M5.5 18.5c8 0 12-4 13-14.5"/><path d="M15.5 6 18.5 4l2 3"/>',
    spirale:
      '<path d="M12 12c0-1.5 2-1.5 2 .5 0 2.5-4.5 2.5-4.5-1C9.5 7 17 7 17 12.5 17 19 6 19 6 11 6 4 15 2.5 19.5 6"/>',
    tir: '<path d="M3 7h18M8 7v13M16 7v10c0 2 1 3 3.5 3"/>',
  },
  mort: { symbole: 'avec les maths', expo: "par l'Exponentielle", spirale: "avec le Nombre d'or" },
  bot: { vtir: 50 },
  objets: ({ E }) => ({
    craie: E('#d6ff7a', 1.5),
    barre: new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0),
    mBar: new THREE.MeshStandardMaterial({
      color: '#7fae2a',
      metalness: 0.2,
      roughness: 0.3,
      emissive: '#a6ee2c',
      emissiveIntensity: 0.75,
    }),
    mCourbe: new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      uniforms: { u: { value: 0 }, a: { value: 1 }, t: { value: 0 } },
      vertexShader: 'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 q;uniform float u,a,t;void main(){float w=abs(q.y),k=step(q.x,u)*((1.-smoothstep(.10,.16,w))*1.+(1.-smoothstep(.95,1.,w))*(.10+.12*step(.5,fract(q.x*40.-t*2.)))+smoothstep(.90,.94,w)*(1.-smoothstep(.97,1.,w))*.5)+exp(-abs(q.x-u)*60.)*(1.-w)*1.2+(1.-smoothstep(.02,.06,w))*.25*step(.5,fract(q.x*30.));vec3 c=mix(vec3(1.3,2.6,.35),vec3(2.4,2.5,2.2),1.-smoothstep(.05,.2,w));gl_FragColor=vec4(c,clamp(k*a,0.,1.));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
    }),
  }),
  debris({ nu, lisse }) {
    const L = {};
    for (let i = 0; i < 8; i++) L['signe' + i] = [nu('signe' + i), lisse(1.5)];
    return L;
  },
  actions: {
    expo: {
      pose: POSES.avant,
      faire(S, p, d) {
        const q = S.vise(p, d, 22);
        S.zone(p, { y0: 'expo', x: q.x, y: auSol(q), z: q.z, r: 3.8, tel: 0.35, life: 1.95, d: 2.3, tick: 0.38 });
        return { q };
      },
      sonAvant(A, p) {
        for (let i = 0; i < 4; i++) {
          A.joue('verreP', 0.3 + i * 0.15, p, 0.9 + Math.random() * 0.7, { dans: 0.35 + i * 0.38 });
          A.joue('metalP', 0.3 + i * 0.18, p, R(0.7, 1.2), { dans: 0.35 + i * 0.38 });
        }
        A.souffle(0.5, p, 200, 5200, 1.6, 2, 'bandpass', 1.2);
      },
    },
    spirale: {
      pose: POSES.large,
      faire: (S, p) => onde(S, p, 'spirale', { r: 6.2, d: 24, pousse: 11.2, haut: 7, tourne: 13 }),
      image(f, { X, P, vue }) {
        const y = solSous(P.x, P.z, P.y + 0.3)[0];
        X.spirale(P.x, y, P.z, 8, '#ffc24a', 0.95, { i: 3 });
        X.spirale(P.x, y + 0.9, P.z, 6, '#b9f73e', 0.7, { i: 2 });
        X.onde(P.x, y, P.z, 7, '#ffc24a', 0.55);
        X.flash(P.x, P.y + 1.2, P.z, 8, '#ffc24a', 3, 0.35);
        for (let i = 0; i < 70 * vue.q.dens; i++) {
          const u = i / (70 * vue.q.dens),
            a = u * 15,
            r = 0.5 * Math.exp(0.17 * a);
          X.add.met(
            P.x + Math.cos(a) * r * 0.55,
            y + 0.3 + u * 1.2,
            P.z + Math.sin(a) * r * 0.55,
            -Math.sin(a) * 13 + Math.cos(a) * 6,
            1.5,
            Math.cos(a) * 13 + Math.sin(a) * 6,
            { k: 1, r: 0.05, vie: 0.35 + u * 0.35, c: i % 3 ? [2.8, 1.8, 0.4] : [1.2, 2.4, 0.4], f: 1.5 },
          );
        }
        X.lance(() => 'signe' + ((Math.random() * 8) | 0), P.x, P.y + 1, P.z, 8, 9, {
          haut: 4,
          etale: 1.6,
          p: { s: 0.13, vie: 0.8, c: '#ffd98a' },
        });
      },
      sonAvant(A, p, q) {
        A.souffle(0.9, q, 380, 2900, 0.55, 2.2);
        A.corps(0.9, q, 150, 36, 0.5);
        A.joue('lame', 0.5, q, 0.6);
        A.joue('verreL', 0.4, q, 1.2);
      },
    },
  },
  tirs: {
    symbole: {
      v: 55,
      d: 10.3,
      r: 0.42,
      vie: 0.95,
      couleur: '#b9f73e',
      trainee: [[0.9, 2, 0.2], 0.09],
      trait: [0.9, 2.2, 0.3],
      variantes: 8,
      forme: ({ nu }, gd, i) => [nu('signe' + i).scale(0.44, 0.44, 0.44), gd.craie, 20],
      /** le signe ondule autour de sa trajectoire */
      decale(b) {
        const t = this.vie - b.vie,
          a = t * 34 + b.n * 3,
          l = Math.hypot(b.vx, b.vz) || 1,
          w = Math.sin(a) * 0.26 * Math.min(1, t * 12);
        return [-(b.vz / l) * w, (b.vx / l) * w];
      },
      impact(X, e) {
        X.lance(signe, e.x, e.y, e.z, 2, 3, { p: { s: 0.13, vie: 0.5, c: '#d6ff7a' } });
      },
    },
  },
  zones: {
    expo: {
      /** les dégâts doublent à chaque instant */
      pas(S, z, o, dt) {
        if (z.t < z.tel) return;
        z.k = (z.k || 0) - dt;
        if (z.k <= 0) {
          z.k = z.tick;
          const d = z.d * 2 ** (z.i = (z.i ?? -1) + 1);
          for (const p of S.vivants())
            if (S.ennemi(o, p) && H(p.x - z.x, p.z - z.z) < z.r + 0.3 && Math.abs(p.y - z.y) < 3.6)
              S.blesse(p, d, z.id, 'expo', { fort: d > 10 });
        }
      },
      danger: sortir,
      cree(X, g, z, c, add) {
        cercle(X, g, z, c, add);
        const B = (g.b = new THREE.InstancedMesh(X.gd.barre, X.gd.mBar, 40));
        B.frustumCulled = false;
        g.add(B);
      },
      anime(X, g, z, { t, u, ap, fin }) {
        const o2 = X.tmp,
          e = Math.max(0, ap) / 0.38,
          H = Math.min(3.4, 0.1 * 2.4 ** Math.max(0, e));
        for (let i = 0; i < 40; i++) {
          const a = i * 2.39996,
            r = Math.sqrt((i + 0.5) / 40) * z.r * 0.95,
            k = (0.35 + 0.65 * (1 - r / z.r)) * H * (0.85 + 0.15 * Math.sin(t * 9 + i)) * Math.min(1, fin * 5) + 0.02;
          o2.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
          o2.rotation.set(0, a, 0);
          o2.scale.set(0.26, k * u, 0.26);
          o2.updateMatrix();
          g.b.setMatrixAt(i, o2.matrix);
        }
        o2.scale.setScalar(1);
        o2.rotation.set(0, 0, 0);
        g.b.instanceMatrix.needsUpdate = true;
        if (ap > 0) {
          X.flash(z.x, z.y + 1, z.z, 5, '#b9f73e', 0.4 * Math.min(4, 1.7 ** e), 0.06);
          if (Math.random() < 0.3 * X.q.dens * (1 + e))
            X.lance('signe' + (R(8) | 0), z.x, z.y + 0.3, z.z, 1, 1, {
              etale: z.r,
              haut: 5,
              p: { s: 0.22, vie: 0.8, g: 2, c: '#d6ff7a' },
            });
        }
      },
      eclate(X, z) {
        X.onde(z.x, z.y, z.z, z.r * 1.2, '#b9f73e', 0.5);
      },
    },
    courbe: {
      frappe: (S, z, p, l, touche) => presCourbe(z, p.x, p.z)[0] < 1.4 && touche(p, 1),
      danger(z, p, { S, L }) {
        if (z.t > 0.25 && z.t < z.tel && S.dansTer(p)) {
          const q = presCourbe(z, p.x, p.z);
          if (q[0] < 1.9 && R() < L.tech * 0.7 + 0.1) return [q[1] || 0.1, q[2] || 0.1];
        }
      },
      alerte: (z, ennemi) => ennemi && [COURBES[z.f]?.[0] + '. Écarte-toi !', 0.9],
      cree(X, g, z) {
        const L = courbe(z),
          P = [],
          U = [],
          I = [];
        L.forEach(([x, y], i) => {
          const a = L[Math.max(0, i - 1)],
            b = L[Math.min(L.length - 1, i + 1)],
            dx = b[0] - a[0],
            dz = b[1] - a[1],
            l = Math.hypot(dx, dz) || 1,
            h = solSous(x, y, z.y + 1.4)[0] - z.y + 0.09;
          for (const s of [-1, 1]) {
            P.push(x - (dz / l) * 1.25 * s - z.x, h, y + (dx / l) * 1.25 * s - z.z);
            U.push(i / (L.length - 1), s);
          }
          if (i) {
            const k = i * 2;
            I.push(k - 2, k - 1, k, k, k - 1, k + 1);
          }
        });
        const G2 = new THREE.BufferGeometry();
        G2.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
        G2.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
        G2.setIndex(I);
        g.d = new THREE.Mesh(G2, X.gd.mCourbe.clone());
        g.d.frustumCulled = false;
        g.jete = G2;
        g.add(g.d);
      },
      anime(X, g, z, { tel, u }) {
        if (z.t >= tel) return;
        const L = courbe(z),
          q = L[Math.min(L.length - 1, (u * L.length) | 0)];
        if (q) {
          X.lueur(q[0], z.y + 0.3, q[1], 0.7, '#d6ff7a', 0.1, 3);
          X.gerbe(q[0], z.y + 0.2, q[1], 2, [0.7, 1, 0.2], 5, { ny: 0.7 });
        }
      },
      eclate(X, z) {
        const y = z.y;
        const L = courbe(z);
        L.forEach((q, i) => {
          if (i % 3) return;
          const h = solSous(q[0], q[1], y + 1.4)[0];
          X.add.met(q[0], h + 0.1, q[1], 0, R(9, 17), 0, { k: 1, r: 0.1, vie: 0.4, c: [1.3, 2.6, 0.4], g: 12 });
          if (i % 6 === 0)
            X.lance('signe' + (R(8) | 0), q[0], h + 0.3, q[1], 1, 2, {
              haut: 9,
              p: { s: R(0.3, 0.5), vie: 0.9, c: i % 12 ? '#ffffff' : '#c8ff4e' },
            });
        });
        const m = L[L.length >> 1];
        if (m) X.flash(m[0], y + 2, m[1], 18, '#b9f73e', 3, 0.35);
      },
      son(A) {
        A.corps(1, null, 150, 26, 0.55);
        A.joue('verreL', 0.7, null, 0.8);
        A.grain(0.8, null, 'cran', 0.4, 2600, { g: 12 });
      },
    },
  },
};
