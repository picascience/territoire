// Kenan, Le Délégué
import * as THREE from 'three';
import { solSous } from '../arene.js';
import { H, R, POSES, au, sortir, onde, ondeImage, cercle, auSol } from './commun.js';
const PLATS = ['salade', 'tomate', 'oignon'],
  TEINTE = { salade: '#7fe04a', tomate: '#ff4a32', oignon: '#d79bff' },
  /** flammes du territoire : vitesse de rotation, demi-largeur, hauteur */
  VROT = 1.7,
  LARG = 0.75,
  HFEU = 6;
/** angle de la ligne de flammes ; elle passe par le centre, donc deux flammes opposées */
const angle = (z) => z.a + z.s * VROT * Math.max(0, z.t - z.tel);
/** écart à la ligne de flammes, et angle qu'elle doit encore parcourir avant d'atteindre le robot */
const feu = (z, p) => {
  const x = p.x - z.x,
    w = p.z - z.z,
    a = angle(z),
    reste = ((((Math.atan2(w, x) - a) * z.s) % Math.PI) + Math.PI) % Math.PI;
  return [Math.abs(w * Math.cos(a) - x * Math.sin(a)), reste];
};
/** petits légumes projetés */
const eparpille = (X, k, x, y, z, n, v, s, o) =>
  X.lance(k, x, y, z, n, v, { p: () => ({ s: R(s * 0.6, s), vie: R(0.5, 1), g: 11 }), ...o });
export default {
  n: 'Kenan',
  titre: 'Le Délégué',
  hp: 106,
  vit: 1,
  taille: 1.01,
  c: {
    base: '#c9202b',
    accent: '#f3e9d6',
    sombre: '#1b1a21',
    metal: '#b7bcc6',
    lumiere: '#35e0d0',
    rouge: '#a65a28',
  },
  e: '#ff4a3a',
  tir: {
    n: 'Salade, tomate, oignon',
    d: 'Dans cet ordre : la salade file vite, la tomate tape fort, l’oignon pique et ralentit.',
    cad: 0.3,
    projectile: 'salade',
    matiere: ['crepite', 2100],
    lance(S, p, d) {
      p.plat = ((p.plat ?? -1) + 1) % 3;
      S.tire(p, PLATS[p.plat], d, { lat: p.main ? 0.3 : -0.3 });
    },
    sonAvant(A, v, p) {
      A.souffle(v * 0.5, p, 900, 2400, 0.1, 1.1);
      A.joue('air', v * 0.5, p, R(1.2, 1.6));
      A.joue('mou', v * 0.3, p, R(1.3, 1.8));
    },
  },
  a1: {
    n: 'Sauce piquante',
    cd: 8,
    i: 'sauce',
    d: "Une flaque de sauce tombe sur l'endroit visé et brûle ceux qui marchent dedans.",
  },
  a2: {
    n: 'Prise de parole',
    cd: 10,
    i: 'parole',
    d: 'Le délégué prend la parole : les adversaires proches reculent et ralentissent, les tirs sont balayés.',
  },
  ter: {
    tr: 1,
    jp: 'Büyük Döner Meclisi',
    ro: 'Büyük Döner Meclisi',
    n: 'Le Conseil du Grand Kebab',
    d: 'Une broche géante tourne sur le Bosphore : ses deux flammes balaient toute la salle.',
    contre: 'Esquive à travers la flamme quand elle arrive sur toi.',
    // fonctions du décor : étoile à huit pointes des carreaux d'Iznik
    glsl: /* glsl */ `
float et8(vec2 p){
  p=abs(p);
  return min(max(p.x,p.y),(p.x+p.y)*.7071);
}`,
    // lointain : le Bosphore au coucher du soleil, son pont, et les lignes de code du geek dans le ciel
    ciel: /* glsl */ `float az=atan(d.x,d.z),y=d.y;
      vec3 c=mix(vec3(1.5,.52,.16),vec3(.10,.34,.42),smoothstep(0.,.34,y));
      c=mix(c,vec3(.012,.045,.11),smoothstep(.28,.95,y));
      c+=vec3(.9,.28,.10)*smoothstep(.45,.85,fbm(vec2(az*3.,y*13.-t*.03)))*exp(-abs(y-.17)*7.)*.7;
      vec2 g=vec2(az*22.,y*46.),id=floor(g),q=fract(g);
      float li=h21(vec2(id.y,7.)),def=floor(t*(1.5+li*3.)+li*40.);
      float on=step(.52,h21(vec2(id.x+def,id.y)))*step(.55,li)*step(.40,y)*step(y,.86);
      c+=on*step(.2,q.x)*step(.35,q.y)*step(q.y,.75)*vec3(.05,.55,.50)*.55;
      float co=.055+.035*fbm(vec2(az*4.,2.))+.022*step(.45,h21(vec2(floor(az*34.),3.)));
      vec3 ville=vec3(.075,.035,.06);
      vec2 f=vec2(az*170.,y*210.);
      ville+=step(.80,h21(floor(f)))*step(max(abs(fract(f.x)-.5),abs(fract(f.y)-.5)),.32)*vec3(1.5,.85,.30);
      c=mix(ville,c,smoothstep(co,co+.003,y));
      float u=abs(fract(az*.31831+.25)-.5)*3.1416,ta=abs(u-.42);
      float cable=u<.42?.075+.62*u*u:.184-.30*(u-.42);
      float noir=1.-smoothstep(.0035,.0055,abs(y-.062));
      noir=max(noir,(1.-smoothstep(.007,.009,ta))*step(y,.192));
      noir=max(noir,(1.-smoothstep(.0016,.003,abs(y-cable)))*step(.062,y)*step(u,.80));
      noir=max(noir,step(.86,fract(u*60.))*step(y,cable)*step(.062,y)*step(u,.78)*.65);
      c=mix(c,vec3(.05,.02,.045),noir);
      c+=vec3(1.6,.35,.22)*exp(-(ta*ta+(y-.196)*(y-.196))*26000.)*2.5;
      c+=vec3(.25,1.3,1.2)*(1.-smoothstep(.002,.005,abs(y-cable)))*step(.86,fract(u*40.))*step(u,.78)*step(.062,y);
      if(y<.035){
        float v=vn(vec2(az*60.,y*420.+t*1.6));
        c=mix(vec3(.02,.13,.17),vec3(1.4,.52,.18),v*v*.65);
      }
      return c;`,
    // surfaces : carreaux d'Iznik dont les traits s'allument comme un circuit
    dom: /* glsl */ `vec2 g=p*.42,id=floor(g),q=fract(g)-.5;
      float e=et8(q),w=fwidth(g.x)+.004;
      vec3 bl=vec3(.150,.140,.115),cob=vec3(.004,.016,.085),tur=vec3(.005,.115,.125),rg=vec3(.20,.013,.010);
      vec3 c=mix(cob,bl,1.-smoothstep(.36,.36+w,e));
      c=mix(c,tur,1.-smoothstep(.27,.27+w,e));
      c=mix(c,bl,1.-smoothstep(.235,.235+w,e));
      float a=atan(q.y,q.x),pe=.105+.075*abs(cos(a*4.));
      c=mix(c,mix(rg,cob,mod(id.x+id.y,2.)),1.-smoothstep(pe,pe+w,length(q)));
      c=mix(c,bl,1.-smoothstep(.045,.045+w,length(q)));
      float co=length(abs(q)-.5);
      c=mix(c,rg,1.-smoothstep(.11,.11+w,co));
      c*=(.30+.70*occ)*(.88+.18*vn(p*3.));
      float tr=1.-smoothstep(.006,.012+w,abs(e-.36));
      c+=tr*vec3(.05,1.1,1.)*pow(.5+.5*sin(d*.7-t*3.4+h21(id)*1.6),6.)*.45;
      c+=vec3(1.3,.36,.08)*exp(-d*.30)*(.14+.08*sin(t*7.));
      vec3 r=reflect(-V,N);
      r.y=abs(r.y)+.05;
      return c+ciel(12,normalize(r),t)*(.05+.26*pow(1.-max(dot(N,V),0.),4.));`,
    zone: 'broche',
    lampe: 128,
    sol: '#d9b9a0',
    debris: ['tomate', '#ffffff'],
    pas(S, T, cib, Z) {
      const h = S.rnd;
      T.n = 2.95;
      T.i = (T.i ?? -1) + 1;
      Z({
        y0: 'broche',
        x: T.x,
        y: 0,
        z: T.z,
        r: T.r,
        a: Math.round(h() * 628) / 100,
        s: h() < 0.5 ? 1 : -1,
        c: T.i % 3,
        tel: 0.95,
        life: 2.85,
        d: 20,
      });
    },
    // prise de la voix pour outils/assets.mjs : fichier, début en s, vitesse, pause la plus longue en s (0.3)
    prise: ['kenan-piston-21', null, null, 0.35],
    voix({ F, ch, plus }) {
      // porte-voix du délégué dans une grande salle
      ch(F('highpass', 150), F('peaking', 1500, 5), F('lowshelf', 260, 3));
      plus(0.06, 0.32, 0.3);
      plus(0.21, 0.2, 0.4);
      return { rate: 0.97 };
    },
    decor({ g, r, M, mk, cer, col, liste, anime, X, gd, G, fusion, drapeau }) {
      const viande = ['#7a3d1c', '#94501f', '#a9642b', '#6a3218', '#b8733a'],
        mv = M('#ffffff', 0.05, 0.55, '#1c0803'),
        fer = M('#c9ced8', 1, 0.22);
      /** couches de viande d'une broche : large en haut, étroite en bas */
      const couches = (n, k, h, l) =>
        Array.from({ length: n }, (_, j) => {
          const u = j / (n - 1);
          return { k, y: u * h, s: l * (0.52 + 0.48 * u ** 0.8) * (0.93 + r() * 0.12), a: r() * 6.28, i: r() * 0.09 };
        });
      // la grande broche, suspendue au-dessus du centre
      const B = new THREE.Group(),
        L = couches(30, 0, 13, 4.6),
        I = mk(G.c(1, 0.56, 26, 0.95), mv, L.length, (o, i) => {
          const q = L[i];
          o.position.set((r() - 0.5) * 0.25, q.y, (r() - 0.5) * 0.25);
          o.rotation.set(q.i, q.a, q.i * 0.6);
          o.scale.set(q.s, 1, q.s);
        });
      L.forEach((_, i) => col(I, i, au(viande)));
      B.add(I);
      B.add(
        new THREE.Mesh(G.c(0.2, 22, 12).translate(0, 7, 0), fer),
        new THREE.Mesh(G.c(0.8, 0.3, 32).translate(0, -1, 0), M('#2a2d35', 0.6, 0.5)),
      );
      for (const [k, y, s] of [
        ['Tomate', 14.6, 2.3],
        ['Oignon', 16.6, 2],
      ]) {
        const m = new THREE.Mesh(gd['g' + k], gd['m' + k]);
        m.position.y = y;
        m.scale.setScalar(s);
        if (k === 'Oignon') m.rotation.x = 1.57;
        B.add(m);
      }
      B.position.y = 10.5;
      g.add(B);
      // les grils du quartier, chacun avec sa broche et ses résistances rouges
      const N = 9,
        F = 2.1,
        P = Array.from({ length: N }, (_, i) => {
          const a = (i / N) * 6.283 + 0.35;
          return [Math.cos(a) * 33, Math.sin(a) * 33, a];
        }),
        pl = P.flatMap((_, k) => couches(13, k, 5, 1.7)),
        pt = mk(G.c(1, 0.5, 18, 0.95), mv, pl.length, (o, i) => {
          const q = pl[i];
          o.position.set(P[q.k][0], (2 + q.y) * F, P[q.k][1]);
          o.rotation.set(q.i, q.a, 0);
          o.scale.set(q.s * F, F, q.s * F);
        }),
        lp = liste(pt, pl.length);
      pl.forEach((_, i) => col(pt, i, au(viande)));
      const poste = (geo, m) =>
        mk(geo, m, N, (o, i) => {
          o.position.set(P[i][0], 0, P[i][1]);
          o.rotation.y = -P[i][2] + Math.PI / 2;
          o.scale.setScalar(F);
        });
      poste(
        fusion([
          G.b(6, 1.5, 3.4, 0, 0.75, 0),
          G.b(6, 7.6, 0.4, 0, 5.2, 2.4),
          G.b(6.4, 0.35, 5, 0, 9, 0.2),
          G.c(0.12, 8, 8).translate(0, 5, 0),
        ]),
        M('#3b3f48', 0.9, 0.35),
      );
      const braise = M('#30100a', 0.2, 0.6, '#ff4a12');
      poste(fusion([0, 1, 2, 3].map((i) => G.b(4.6, 0.7, 0.16, 0, 2.9 + i * 1.35, 2.12))), braise);
      // store rayé rouge et blanc
      for (const [c, d] of [
        ['#c9202b', 0],
        ['#f3e9d6', 1],
      ])
        poste(
          fusion([0, 1, 2, 3].map((i) => G.b(0.8, 0.12, 2.2, -2.8 + (i * 2 + d) * 0.8, 8.7, -2.9).rotateX(0))),
          M(c, 0, 0.8, '#120405'),
        );
      // salade, tomates et oignons géants qui flottent
      const fl = ['Salade', 'Tomate', 'Oignon'].map((k, j) => {
        const n = 11,
          o1 = mk(gd['g' + k], gd['m' + k], n, (o, i) => {
            cer(o, i + j / 3, n, 16, 46, 4 + r() * 18);
            o.rotation.set(r() * 6, r() * 6, 0);
            o.scale.setScalar(0.8 + r() * 1.8);
          });
        return [o1, liste(o1, n)];
      });
      // montgolfières de Cappadoce
      const nb = 10,
        cb = ['#c9202b', '#2fc7c0', '#f3b13c', '#f3e9d6', '#1d4fb0'],
        profil = [0.25, 0.5, 0.95, 1.35, 1.55, 1.5, 1.2, 0.7, 0.01].map(
          (x, i) => new THREE.Vector2(x, -1.7 + i * 0.44),
        ),
        ba = mk(new THREE.LatheGeometry(profil, 24), M('#ffffff', 0, 0.6, '#1d1208'), nb, (o, i) => {
          cer(o, i, nb, 48, 80, 20 + r() * 22);
          o.scale.setScalar(2.2 + r() * 2);
        }),
        lb = liste(ba, nb),
        na = mk(G.b(0.62, 0.45, 0.62, 0, -2.45, 0), M('#7a4a22', 0, 0.9), nb, (o, i) => {
          o.position.copy(lb[i].p);
          o.scale.setScalar(lb[i].s);
        }),
        ln = liste(na, nb);
      lb.forEach((q, i) => {
        col(ba, i, cb[i % cb.length]);
        ln[i].h = q.h;
        ln[i].v = q.v;
      });
      // drapeaux de la Turquie
      for (const s of [-1, 1]) {
        const d = drapeau('turquie', 10, 21);
        d.position.set(s * 38, 0, s * 9);
        d.rotation.y = s > 0 ? -1.2 : 0.35;
        g.add(d);
      }
      for (let i = 0; i < N; i++) {
        const a = ((i + 0.5) / N) * 6.283 + 0.35,
          d = drapeau('turquie', 2.6, 6.6);
        d.position.set(Math.cos(a) * 21, 0, Math.sin(a) * 21);
        d.rotation.y = -a + Math.PI / 2;
        g.add(d);
      }
      let sens = 1,
        vite = 0.5;
      g.chaque = (t, dt) => {
        // la grande broche suit les flammes : elle montre le sens dans lequel courir
        const z = X.zk;
        if (z) sens = z.s;
        vite += ((z ? (z.t > z.tel ? VROT : 0.9) : 0.5) - vite) * Math.min(1, dt * 5);
        B.rotation.y -= sens * vite * dt;
        braise.emissiveIntensity = 1.5 + 0.35 * Math.sin(t * 6) + (z ? 0.8 : 0);
      };
      g.anim = (t) => {
        anime(pt, lp, (o, q, i) => {
          o.rotation.y = t * 0.7 + pl[i].k;
          o.scale.y = F;
        });
        for (const [o1, l] of fl)
          anime(o1, l, (o, q) => {
            o.position.y += Math.sin(t * q.v + q.h) * 1.3;
            o.rotation.x += t * 0.25 * q.v;
            o.rotation.y += t * 0.35;
          });
        for (const [o1, l] of [
          [ba, lb],
          [na, ln],
        ])
          anime(o1, l, (o, q) => {
            o.position.y += Math.sin(t * 0.3 * q.v + q.h) * 2.4;
          });
      };
    },
  },
  corps: { ep: 0.309, ha: 0.12687, deploie: [1.5, 0.2, 0.5, 1.5, 0.2, 0.5] },
  icones: {
    sauce:
      '<path d="M9 9h6l1.5 3v8a1.5 1.5 0 0 1-1.5 1.5H9A1.5 1.5 0 0 1 7.5 20v-8zM10 9V6.5h4V9M12 6.5V2.5M12 13.5c1.8 1.6 1.8 4.5 0 4.5s-1.8-2.9 0-4.5z"/>',
    parole: '<path d="M3 10v4h3.5l6 4.5v-13L6.5 10zM15.5 9.5a4 4 0 0 1 0 5M18 7a7.5 7.5 0 0 1 0 10M7 14.5V19h2.5v-3"/>',
    tir: '<circle cx="8" cy="9" r="5"/><path d="M8 4.5V2.5M6.5 3.5 8 4.5l1.5-1"/><circle cx="16" cy="16" r="5.5"/><circle cx="16" cy="16" r="3.2"/><circle cx="16" cy="16" r="1"/>',
  },
  mort: {
    salade: 'à coups de salade',
    tomate: "d'une tomate",
    oignon: "d'un oignon",
    flaque: 'à la Sauce piquante',
    parole: "d'une Prise de parole",
    Tbroche: 'à la grande broche',
  },
  bot: { vtir: 46, a2: (dist) => dist < 5.6 },
  objets() {
    const teint = (g, c) => {
        g = g.index ? g.toNonIndexed() : g;
        const q = new THREE.Color(c),
          n = g.attributes.position.count,
          a = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) a.set([q.r, q.g, q.b], i * 3);
        g.setAttribute('color', new THREE.BufferAttribute(a, 3));
        return g;
      },
      colle = (l) => {
        const G = new THREE.BufferGeometry();
        for (const k of ['position', 'normal', 'color']) {
          const L = l.map((g) => g.attributes[k].array),
            a = new Float32Array(L.reduce((s, q) => s + q.length, 0));
          let i = 0;
          for (const q of L) {
            a.set(q, i);
            i += q.length;
          }
          G.setAttribute(k, new THREE.BufferAttribute(a, 3));
        }
        return G;
      },
      mat = (e, k) =>
        new THREE.MeshStandardMaterial({
          vertexColors: true,
          roughness: 0.35,
          metalness: 0,
          emissive: e,
          emissiveIntensity: k,
          side: THREE.DoubleSide,
        });
    // feuille de salade : disque ondulé, nervure claire
    const feuille = (R0, y, ph, c) => {
      const g = new THREE.CircleGeometry(R0, 40, 0).rotateX(-Math.PI / 2),
        d = new THREE.RingGeometry(0.02, R0, 40, 4).rotateX(-Math.PI / 2),
        p = d.attributes.position;
      g.dispose();
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i),
          z = p.getZ(i),
          l = Math.hypot(x, z) / R0,
          a = Math.atan2(z, x) + ph;
        p.setXYZ(
          i,
          x * (1 + 0.1 * Math.sin(a * 9) * l),
          y + l * l * (0.28 + 0.13 * Math.sin(a * 7) + 0.06 * Math.sin(a * 13)),
          z * (1 + 0.1 * Math.sin(a * 9) * l),
        );
      }
      d.computeVertexNormals();
      return teint(d, c);
    };
    const pedoncule = Array.from({ length: 5 }, (_, i) =>
      teint(
        new THREE.ConeGeometry(0.11, 0.5, 5)
          .rotateZ(-1.35)
          .translate(0.24, 0.8, 0)
          .rotateY(i * 1.2566),
        '#3d9a2c',
      ),
    );
    return {
      gSalade: colle([
        feuille(1, -0.25, 0, '#3f9e2a'),
        feuille(0.78, -0.1, 1.3, '#6cc63c'),
        feuille(0.5, 0.05, 2.4, '#c4ec86'),
      ]),
      gTomate: colle([
        teint(new THREE.SphereGeometry(0.95, 22, 14).scale(1, 0.84, 1), '#e3240f'),
        ...pedoncule,
        teint(new THREE.CylinderGeometry(0.06, 0.09, 0.3, 6).translate(0, 0.92, 0), '#2f7d22'),
      ]),
      gOignon: colle(
        [
          [0.9, '#b04fd0'],
          [0.66, '#f0dcf7'],
          [0.43, '#cf8fe4'],
          [0.21, '#f6ebfa'],
        ].map(([r, c]) => teint(new THREE.TorusGeometry(r, 0.095, 8, 30).scale(1, 1, 1.9), c)),
      ),
      mSalade: mat('#2f8a18', 0.45),
      mTomate: mat('#d01c08', 0.5),
      mOignon: mat('#8a4aa8', 0.4),
    };
  },
  debris: (o, gd) => ({
    salade: [gd.gSalade, gd.mSalade],
    tomate: [gd.gTomate, gd.mTomate],
    oignon: [gd.gOignon, gd.mOignon],
  }),
  /** retient les flammes en cours : la grande broche tourne avec elles */
  image(X, S) {
    X.zk = S.zones.find((z) => z.y0 === 'broche' && z.t < z.life);
  },
  actions: {
    sauce: {
      pose: POSES.avant,
      faire(S, p, d) {
        const q = S.vise(p, d, 22);
        S.zone(p, { y0: 'flaque', x: q.x, y: auSol(q), z: q.z, r: 3.4, tel: 0.4, life: 3.6, d: 3.5, tick: 0.3 });
        return { q };
      },
      image(f, { X, vx, vy, vz }) {
        const q = f.q;
        for (let i = 0; i < 14; i++) {
          const u = i / 14;
          X.add.met(
            vx + (q.x - vx) * u,
            vy + (q.y - vy) * u + Math.sin(u * 3.14) * 1.4,
            vz + (q.z - vz) * u,
            (q.x - vx) * 0.6,
            2,
            (q.z - vz) * 0.6,
            { k: 1, r: 0.07, vie: 0.3, c: [2.4, 0.4, 0.08], g: 10 },
          );
        }
      },
      sonAvant(A, p, q) {
        A.joue('mou', 0.9, q, 0.6);
        A.souffle(0.7, q, 1600, 240, 0.4, 1.4);
        A.grain(0.6, q, 'crepite', 1.4, 3200, { dans: 0.35, g: 10 });
      },
    },
    parole: {
      pose: POSES.large,
      faire(S, p) {
        const f = onde(S, p, 'parole', { r: 6, d: 21, pousse: 15, haut: 5 });
        if (S.auth)
          S.autour(p.x, p.y + 0.8, p.z, 6, (q) => {
            if (S.ennemi(p, q) && !(q.inv > 0) && q.esq <= 0) S.dit({ k: 'gel', id: q.id, t: 1.3 });
          });
        return f;
      },
      image(f, o) {
        const { X, P, vue, m } = o;
        ondeImage(
          f,
          o,
          (y) => {
            for (let i = 0; i < 3; i++)
              X.onde(P.x, y, P.z, 3 + i * 1.7, i % 2 ? '#35e0d0' : '#f3e9d6', 0.4 + i * 0.14, 2);
          },
          1.6,
          0.5,
        );
        X.dome(P.x, P.y + 0.9, P.z, 6, '#35e0d0', 0.45);
        if (m) vue.secoue(0.3);
      },
      sonAvant(A, p, q) {
        // larsen bref d'un porte-voix, puis le souffle
        A.corps(0.35, q, 1900, 2300, 0.12, 'triangle', 0.3);
        A.souffle(1, q, 500, 1700, 0.5, 2.4);
        A.corps(0.9, q, 170, 40, 0.45, 'sine', 0.3);
        A.joue('plaqueL', 0.5, q, 0.7);
      },
    },
  },
  tirs: {
    salade: {
      v: 56,
      d: 9.8,
      r: 0.38,
      vie: 0.95,
      couleur: TEINTE.salade,
      trainee: [[0.5, 1.7, 0.25], 0.09],
      trait: [0.6, 1.8, 0.3],
      forme: (o, gd) => [gd.gSalade.clone().scale(0.3, 0.3, 0.3), gd.mSalade, 40],
      tourne: (o, b, t) => o.rotateY(b.n + t * 15),
      impact: (X, e) => eparpille(X, 'salade', e.x, e.y, e.z, 4, 3, 0.13),
      son: (A, e) => A.joue('neige', 0.4, e, R(1.3, 1.7)),
    },
    tomate: {
      v: 42,
      d: 15,
      r: 0.38,
      vie: 1.1,
      couleur: TEINTE.tomate,
      marque: [0.34, 0],
      trainee: [[2, 0.25, 0.1], 0.12],
      trait: [2, 0.3, 0.12],
      forme: (o, gd) => [gd.gTomate.clone().scale(0.21, 0.21, 0.21), gd.mTomate, 40],
      tourne: (o, b, t) => o.rotateX(b.n + t * 11),
      impact(X, e) {
        eparpille(X, 'tomate', e.x, e.y, e.z, 4, 4, 0.08);
        X.gerbe(e.x, e.y, e.z, 14, [0.9, 0.09, 0.03], 6);
        X.anneau(e.x, e.y, e.z, 0.9, TEINTE.tomate, 0.24, 2);
      },
      son: (A, e) => A.joue('mou', 0.7, e, R(1, 1.4)),
    },
    oignon: {
      v: 48,
      d: 9.8,
      r: 0.4,
      vie: 1,
      gel: 0.7,
      couleur: TEINTE.oignon,
      trainee: [[1.2, 0.6, 1.7], 0.1],
      trait: [1.3, 0.7, 1.8],
      forme: (o, gd) => [gd.gOignon.clone().scale(0.27, 0.27, 0.27), gd.mOignon, 40],
      tourne: (o, b, t) => o.rotateZ(b.n + t * 13),
      impact(X, e) {
        eparpille(X, 'oignon', e.x, e.y, e.z, 3, 3, 0.12);
        X.fumee(e.x, e.y, e.z, 3, [0.86, 0.78, 0.9], 0.5, 0.8, 0.8, 0.28);
      },
      son: (A, e) => A.joue('planche', 0.35, e, R(1.7, 2.1)),
    },
  },
  zones: {
    flaque: {
      dedans: (S, z, p) => p.y - z.y < 1.1 && p.y - z.y > -1.5,
      danger: sortir,
      cree(X, g, z, c, add) {
        cercle(X, g, z, '#ff3a14', add, 0.15);
        g.f = add(
          X.gd.disque,
          new THREE.MeshStandardMaterial({
            color: '#7d0f06',
            roughness: 0.12,
            metalness: 0.1,
            emissive: '#5a0a02',
            emissiveIntensity: 0.4,
            transparent: true,
            polygonOffset: true,
            polygonOffsetFactor: -3,
          }),
          0.01,
          1,
          0.01,
          0.14,
        );
        g.jete = g.f.material;
      },
      anime(X, g, z, { ap, fin }) {
        const e = ap > 0 ? 1 - (1 - Math.min(1, ap * 5)) ** 3 : 0;
        g.f.scale.set(z.r * 0.97 * e + 0.001, 1, z.r * 0.97 * e + 0.001);
        g.f.material.opacity = Math.min(0.88, fin * 3);
        if (ap > 0)
          for (let i = 0; i < 4 * X.q.dens; i++) {
            const a = R(6.28),
              r = Math.sqrt(R()) * z.r;
            X.add.met(z.x + Math.cos(a) * r, z.y + 0.1, z.z + Math.sin(a) * r, 0, R(1.5, 4), 0, {
              k: 1,
              r: 0.035,
              vie: 0.4,
              c: [2.6, 0.7, 0.12],
            });
          }
      },
      eclate(X, z) {
        X.onde(z.x, z.y, z.z, z.r * 1.3, '#ff4a1a', 0.45);
        X.gerbe(z.x, z.y + 0.3, z.z, 34, [1, 0.16, 0.03], 9);
        X.flash(z.x, z.y + 1, z.z, 7, '#ff4a1a', 2.4, 0.3);
      },
    },
    broche: {
      pas(S, z, o, dt, touche) {
        if (z.t <= z.tel) return;
        for (const p of S.vivants())
          if (
            S.ennemi(o, p) &&
            !z['v' + p.id] &&
            S.dansTer(p) &&
            p.y < HFEU &&
            H(p.x - z.x, p.z - z.z) > 0.8 &&
            feu(z, p)[0] < LARG + 0.25
          ) {
            z['v' + p.id] = 1;
            if (touche(p, 1)) S.impulsion(p, 0, 7, 0);
          }
      },
      danger(z, p, { S, L, l, i }) {
        if (!S.dansTer(p) || z['v' + p.id]) return;
        const [e, reste] = feu(z, p),
          x = p.x - z.x,
          w = p.z - z.z;
        // la flamme arrive : esquive au dernier moment, une seule tentative
        if (z.t > z.tel && e < 1.9 && reste < 1.2 && !z['e' + p.id]) {
          z['e' + p.id] = 1;
          if (R() < L.esq * 0.6) i.ne++;
        }
        if (R() > L.tech * 0.7) return;
        // sinon : se rapprocher du centre et tourner dans le même sens
        const k = l > 3.4 ? 0.9 : 0;
        return [-w * z.s - x * k, x * z.s - w * k];
      },
      alerte: (z, ennemi) => ennemi && [`Service ${PLATS[z.c]} ! Esquive la flamme`, 1.4],
      cree(X, g, z, c, add) {
        // au sol : la ligne de départ des flammes, avec des chevrons dans le sens de rotation
        g.d = add(
          X.gd.plan,
          X.sol('#ff6a1e', 'vec2 q=abs(p)*2.;k=(.16+.55*u)*(1.-smoothstep(.75,1.,q.y))+.5*step(q.x,u)*step(q.y,.18);'),
          z.r * 2,
          1,
          LARG * 2,
          solSous(z.x, z.z, 1)[0] + 0.17,
        );
        g.fl = add(
          X.gd.disque,
          X.sol(
            TEINTE[PLATS[z.c]],
            `float s=${z.s > 0 ? '1.' : '-1.'},a=atan(p.y,p.x)*s,b=fract(a*2.5465+r*3.-t*1.8);k=step(.10,r)*(1.-smoothstep(.97,1.,r))*smoothstep(.72,.98,b)*.30+(1.-smoothstep(.0,.008,abs(r-.32)))*.6;`,
          ),
          z.r,
          1,
          z.r,
          solSous(z.x, z.z, 1)[0] + 0.16,
        );
        // rideau de flammes, du sol jusqu'au-dessus des meubles
        g.r = add(
          (X.gd.rideauFeu ??= new THREE.PlaneGeometry(1, 1, 1, 1).translate(0, 0.5, 0)),
          X.sol(
            '#ff5a14',
            `float h=clamp(w.y/${HFEU.toFixed(1)},0.,1.),l=length(w.xz-vec2(${z.x.toFixed(2)},${z.z.toFixed(2)}));
            float s=.5+.25*sin(l*5.+t*6.)+.25*sin(l*11.3-t*9.+w.y*1.4);
            k=smoothstep(h,h+.35,(.45+.62*s)*a)*(.30+.55*s)*smoothstep(.3,1.4,l);`,
          ),
          z.r * 2,
          HFEU,
          1,
          0,
        );
        g.r.visible = false;
      },
      anime(X, g, z, { t, u, ap, fin }) {
        const a = angle(z),
          on = ap > 0;
        g.d.rotation.y = g.r.rotation.y = -a;
        g.r.visible = on;
        for (const m of [g.fl, g.r]) {
          const q = m.material.uniforms;
          q.u.value = u;
          q.t.value = t;
          q.a.value = on ? Math.min(1, ap * 6, fin * 6) : 1;
        }
        const n = (on ? 16 : 5) * X.q.dens;
        for (let i = 0; i < n; i++) {
          const l = R(-z.r, z.r),
            x = z.x + Math.cos(a) * l,
            w = z.z + Math.sin(a) * l;
          X.add.met(
            x,
            solSous(x, w, HFEU)[0] + 0.1,
            w,
            -Math.sin(a) * z.s * 4,
            R(3, on ? 13 : 5),
            Math.cos(a) * z.s * 4,
            {
              k: 1,
              r: on ? 0.07 : 0.035,
              vie: 0.35,
              c: Math.random() < 0.75 ? [2.8, 0.8, 0.12] : [2.8, 2, 0.6],
            },
          );
        }
        if (on)
          for (const s of [-1, 1])
            X.flash(
              z.x + Math.cos(a) * 7 * s,
              2,
              z.z + Math.sin(a) * 7 * s,
              8,
              '#ff6a1e',
              1.5 * Math.min(1, fin * 5),
              0.06,
            );
      },
      eclate(X, z) {
        const y = solSous(z.x, z.z, 1)[0];
        X.colonne(z.x, y, z.z, 1.6, 11, '#ff6a1e', 0.7);
        X.onde(z.x, y, z.z, 7, '#ff8a3a', 0.5);
        X.flash(z.x, y + 5, z.z, 20, '#ff6a1e', 2.2, 0.35);
        X.lance(PLATS[z.c], z.x, y + 9, z.z, 26, 3, {
          etale: 11,
          haut: 1,
          p: () => ({ s: R(0.16, 0.42), vie: R(1.1, 1.8), g: 12, sol: y + 0.15 }),
        });
      },
      son(A, z) {
        A.souffle(1.1, null, 140, 1300, 2.7, 0.7, 'bandpass', 0.9);
        A.grain(0.9, null, 'crepite', 2.4, 2600, { dans: 0.4, g: 10 });
        A.joue('grince', 0.7, null, 0.5);
        A.corps(0.8, null, 70, 30, 1.2, 'sine', 0.2);
        A.joue(['neige', 'mou', 'planche'][z.c], 0.8, null, 0.8, { dans: 0.9 });
      },
    },
  },
};
