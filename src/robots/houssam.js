// Houssam, Le Geek
import * as THREE from 'three';
import { SALLE, solSous } from '../arene.js';
import { H, R, POSES, clamp, sortir, cercle, solZone, auSol } from './commun.js';
/** dalles du territoire : côté, hauteur de la lave, couleurs ; chaque dalle touche les trois autres couleurs */
const COTE = 2.4,
  HLAVE = 3.6,
  DALLES = [
    ['BLEUE', '#2f8cff'],
    ['JAUNE', '#ffd21f'],
    ['VERTE', '#3fdc4a'],
    ['ROSE', '#ff5fc8'],
  ],
  couleur = (i, j) => (((i + 2 * j) % 4) + 4) % 4,
  // une petite marge pardonne un pied posé juste à côté
  sauf = (z, p) => {
    for (const a of [-0.3, 0.3])
      for (const b of [-0.3, 0.3])
        if (couleur(Math.floor((p.x - z.x + a) / COTE), Math.floor((p.z - z.z + b) / COTE)) === z.c) return true;
    return false;
  };
/** Ctrl + Z : durée du retour en arrière, vie rendue au plus */
const RETOUR = 3,
  SOIN = 18;
/** objet en petits cubes, d'après un dessin : une lettre par cube */
const voxels = (L, pal, ep = 1) => {
  const pos = [],
    nor = [],
    col = [],
    w = Math.max(...L.map((l) => l.length)),
    h = L.length;
  L.forEach((l, j) =>
    [...l].forEach((k, i) => {
      if (!pal[k]) return;
      const g = new THREE.BoxGeometry(1, 1, ep).toNonIndexed().translate(i - w / 2 + 0.5, h / 2 - j - 0.5, 0),
        c = new THREE.Color(pal[k]);
      pos.push(...g.attributes.position.array);
      nor.push(...g.attributes.normal.array);
      for (let n = 0; n < g.attributes.position.count; n++) col.push(c.r, c.g, c.b);
    }),
  );
  const G = new THREE.BufferGeometry();
  for (const [n, a] of [
    ['position', pos],
    ['normal', nor],
    ['color', col],
  ])
    G.setAttribute(n, new THREE.Float32BufferAttribute(a, 3));
  return G;
};
const image = (l, h, f, net) => {
  const c = document.createElement('canvas');
  c.width = l;
  c.height = h;
  f(c.getContext('2d'));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (net) t.magFilter = THREE.NearestFilter;
  else t.anisotropy = 4;
  return t;
};
/** touche de clavier : la lettre est dessus et dessous, tournée vers le tireur */
const touche = (large = 1) => {
  const g = new THREE.BoxGeometry(large, 0.6, 1),
    p = g.attributes.position,
    u = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    if (p.getY(i) > 0) p.setXYZ(i, p.getX(i) - Math.sign(p.getX(i)) * 0.13, p.getY(i), p.getZ(i) * 0.76);
    if (i < 8 || i > 15) u.setXY(i, 0.02, 0.02);
  }
  g.computeVertexNormals();
  return g.rotateX(Math.PI / 2);
};
const matTouche = (lettre, c) => {
  const map = image(128, 128, (g) => {
    g.fillStyle = '#1b1d27';
    g.fillRect(0, 0, 128, 128);
    g.strokeStyle = c;
    g.lineWidth = 7;
    g.strokeRect(9, 9, 110, 110);
    g.fillStyle = '#fff';
    g.font = '700 82px Saira, Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(lettre, 64, 70);
  });
  return new THREE.MeshStandardMaterial({
    map,
    emissiveMap: map,
    emissive: '#ffffff',
    emissiveIntensity: 1.1,
    roughness: 0.4,
  });
};
const PIOCHE = [
    '..ddddd..',
    '.dcccccd.',
    '.....mdcd',
    '....mn.cd',
    '...mn..cd',
    '..mn...cd',
    '.mn.....d',
    'mn.......',
    'n........',
  ],
  EPEE = [
    '.......dd',
    '......dcd',
    '.....dcd.',
    'k...dcd..',
    'kk.dcd...',
    '.kkcd....',
    '..kkk....',
    '.mn.kk...',
    'mn.......',
  ],
  PAL = { d: '#1fb9b0', c: '#8dfff2', m: '#8a5a2c', n: '#5a3818', k: '#2a6f73' };
/** matière au sol pour des dalles répétées */
const enDalles = (X, c, f, haut) => {
  const m = X.sol(c, f);
  // en plein jour, une lumière ajoutée éblouirait : la couleur recouvre la dalle
  m.blending = THREE.NormalBlending;
  m.fragmentShader = m.fragmentShader.replace('c*2.2', 'c*1.15');
  m.vertexShader = `varying vec2 p;varying vec3 w;uniform float u;void main(){p=position.xz;vec3 q=position;${haut ? 'q.y*=u;' : ''}w=(modelMatrix*instanceMatrix*vec4(q,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
  return m;
};
const HASARD = 'fract(sin(dot(b,vec2(12.9898,78.233)))*43758.5453)';
export default {
  n: 'Houssam',
  titre: 'Le Geek',
  hp: 100,
  vit: 1.02,
  taille: 1,
  c: {
    base: '#6b4527',
    accent: '#4fb82e',
    sombre: '#16171f',
    metal: '#aab2bf',
    lumiere: '#4ff0e6',
    bleu: '#3f7dff',
    rouge: '#ff3fc4',
  },
  e: '#52e64a',
  tir: {
    n: 'Touches de clavier',
    d: 'Des touches Z, Q, S, D en rafale. La cinquième est Entrée : plus grosse, elle repousse.',
    cad: 0.24,
    projectile: 'touche',
    matiere: ['cran', 2700],
    lance(S, p, d) {
      p.frappe5 = ((p.frappe5 ?? -1) + 1) % 5;
      S.tire(p, p.frappe5 === 4 ? 'entree' : 'touche', d, { lat: p.main ? 0.3 : -0.3 });
    },
    sonAvant(A, v, p) {
      A.joue('clic', v * 0.9, p, R(1.1, 1.7));
      A.joue('planche', v * 0.3, p, R(1.9, 2.5));
    },
  },
  a1: {
    n: 'Bloc de TNT',
    cd: 8,
    i: 'tnt',
    d: "Un bloc de TNT tombe sur l'endroit visé, clignote, puis fait tout sauter.",
  },
  a2: {
    n: 'Ctrl + Z',
    cd: 12,
    i: 'annule',
    d: 'Tu annules : retour où tu étais il y a 3 secondes, avec une partie de ta vie. Un bug explose au départ.',
  },
  ter: {
    jp: '無限サーバー',
    ro: 'Mugen sābā',
    n: 'Le Serveur Infini',
    d: 'Un monde tout en blocs, dans son PC géant : le sol se change en lave, sauf une couleur.',
    contre: 'Cours sur une dalle de la couleur annoncée.',
    // lointain : ciel de jeu en plein jour, soleil carré, nuages et montagnes en blocs
    glsl: /* glsl */ `
vec3 bloc(vec2 q,float herbe){
  vec2 id=floor(q*8.);
  float n=h21(id),h=floor(h21(vec2(id.x,3.))*2.)+1.;
  vec3 c=mix(vec3(.17,.085,.038),vec3(.27,.145,.07),n);
  return mix(c,mix(vec3(.07,.27,.035),vec3(.15,.46,.07),n),herbe*step(7.-h,mod(id.y,8.)));
}`,
    ciel: /* glsl */ `float az=atan(d.x,d.z)/6.28318,y=d.y;
      vec3 c=mix(vec3(.50,.80,1.25),vec3(.07,.27,.92),smoothstep(0.,.75,y));
      vec2 s=abs(vec2((az-.12)*6.28318*sqrt(max(0.,1.-y*y)),y-.52));
      float q=max(s.x,s.y);
      c+=vec3(1.3,1.05,.45)*exp(-q*7.)*.5;
      c=mix(c,vec3(3.2,2.9,1.7),step(q,.085));
      if(y>.05){
        vec2 n=floor((d.xz/(y+.05)*2.6+vec2(t*.10,0.))*2.);
        float o=step(.56,fbm(n*.16)),b=step(.56,fbm((n+vec2(1.,1.))*.16));
        c=mix(c,mix(vec3(.72,.82,1.),vec3(1.35),b),o*smoothstep(.05,.22,y)*.92);
      }
      for(int i=0;i<3;i++){
        float k=float(i),N=170.-k*45.,x=floor(az*N),e=6.28318/N;
        float h=(floor(vn(vec2(x*.11+k*9.,k*5.))*(13.-k*2.5))+2.)*e*(.75-k*.05);
        if(y<h){
          vec2 g=vec2(az*N,y/e);
          vec3 m=bloc(g,step(h-e*1.01,y));
          m=mix(m,vec3(.24,.26,.29)*(.7+.5*h21(floor(g*8.))),step(y,h-e*3.01));
          c=mix(m*1.5,vec3(.42,.68,1.05),.62-k*.27);
        }
      }
      return c*.62;`,
    // surfaces : dalles de quatre couleurs à plots, terre et minerais sur les côtés
    dom: /* glsl */ `float l=.42+.75*occ;
      if(abs(N.y)>.6){
        vec2 g=p/${COTE.toFixed(1)},id=floor(g),q=abs(fract(g)-.5);
        float k=floor(mod(id.x+2.*id.y+.5,4.));
        vec3 c=k<.5?vec3(.025,.20,.78):k<1.5?vec3(.86,.52,.015):k<2.5?vec3(.05,.55,.07):vec3(.82,.12,.45);
        vec2 f=fract(g*4.)-.5;
        float r=length(f),w=fwidth(g.x)*4.+.01,bl=clamp(1.4-w*2.5,0.,1.);
        c*=1.+bl*((1.-smoothstep(.30,.30+w,r))*.16+(smoothstep(.36,.30,r)-smoothstep(.30,.24,r))*dot(f,vec2(-1.2,-1.6)));
        c*=1.-.6*smoothstep(.478,.492,max(q.x,q.y));
        c*=l*.40;
        return c+ciel(13,normalize(vec3(reflect(-V,N).x,abs(reflect(-V,N).y)+.06,reflect(-V,N).z)),t)*.16*pow(1.-max(dot(N,V),0.),4.);
      }
      vec2 g=p/1.2,id=floor(g),x=floor(g*8.);
      vec3 c=bloc(g,step(.55,h21(id+3.)));
      float mi=step(.86,h21(id+9.))*step(.62,h21(x+2.))*step(max(abs(fract(g.x)-.5),abs(fract(g.y)-.5)),.36);
      c=mix(c*l*.85,vec3(.10,1.1,1.)*(.7+.5*sin(t*2.+h21(id)*6.)),mi);
      return c*(1.-.35*step(.47,max(abs(fract(g.x)-.5),abs(fract(g.y)-.5))));`,
    zone: 'dalles',
    lampe: 120,
    sol: '#a8c8a0',
    debris: ['terre', '#ffffff'],
    pas(S, T, cib, Z) {
      T.n = 2.45;
      // jamais deux fois de suite la même couleur
      T.coul = T.coul === undefined ? (S.rnd() * 4) | 0 : (T.coul + 1 + ((S.rnd() * 3) | 0)) % 4;
      Z({ y0: 'dalles', x: T.x, y: 0, z: T.z, r: T.r, c: T.coul, tel: 1.6, life: 2.25, d: 21 });
    },
    // prise de la voix pour outils/assets.mjs : fichier, début en s, vitesse, pause la plus longue en s (0.3)
    prise: ['houssam-givre-21', null, null, 0.35],
    voix({ F, ch, plus }) {
      // voix de salon vocal qui bégaie, comme une connexion qui rame
      ch(F('highpass', 210), F('peaking', 1900, 6), F('lowpass', 6200));
      plus(0.07, 0.42, 0.15);
      plus(0.14, 0.3, 0.25);
      plus(0.21, 0.2, 0.4);
      return { rate: 1.04 };
    },
    decor({ g, r, M, mk, cer, col, liste, anime, gd, G, fusion }) {
      const noir = M('#181a24', 0.5, 0.35),
        blanc = M('#ffffff', 0, 0.6),
        arc = (h, l = 0.5) => new THREE.Color().setHSL(((h % 1) + 1) % 1, 1, l);
      // écran géant du PC : on y voit le jeu
      const ecran = image(
          192,
          108,
          (c) => {
            const px = (k, x, y, w, h) => {
              c.fillStyle = k;
              c.fillRect(x, y, w, h);
            };
            px('#5fb4ff', 0, 0, 192, 108);
            px('#fff3b0', 150, 12, 14, 14);
            for (const [x, y, w] of [
              [18, 18, 34],
              [26, 14, 18],
              [92, 26, 30],
              [98, 22, 14],
            ])
              px('#ffffff', x, y, w, 5);
            for (let i = 0; i < 24; i++) {
              const h = 30 + Math.round(4 * Math.sin(i * 0.55) + 3 * Math.sin(i * 1.3)) * 2;
              px('#8a5a35', i * 8, 108 - h, 8, h);
              px('#5cc23a', i * 8, 108 - h, 8, 5);
              for (let j = 0; j < 5; j++) px('#6b4527', i * 8 + ((i * 5 + j * 3) % 7), 112 - h + 6 + j * 5, 2, 2);
            }
            for (const x of [30, 118]) {
              px('#6b4527', x, 52, 5, 26);
              px('#2f8a2a', x - 11, 34, 27, 14);
              px('#3fa838', x - 6, 28, 17, 8);
            }
            for (let i = 0; i < 9; i++) {
              px(i === 2 ? '#ffffff' : '#3a3d48', 51 + i * 10, 95, 10, 10);
              px(
                ['#8dfff2', '#8a5a2c', '#e33322', '#5cc23a', '#8b8f99', '#ffd21f', '#ff5fc8', '#6b4527', '#2f8cff'][i],
                54 + i * 10,
                98,
                4,
                4,
              );
            }
            for (let i = 0; i < 8; i++) px('#ff4a5a', 51 + i * 6, 88, 4, 4);
          },
          1,
        ),
        PC = new THREE.Group();
      const dalle = new THREE.Mesh(
        new THREE.PlaneGeometry(38, 21.4),
        new THREE.MeshBasicMaterial({ map: ecran, color: new THREE.Color(1.25, 1.25, 1.25) }),
      );
      dalle.position.set(0, 18, 0.62);
      PC.add(
        new THREE.Mesh(
          fusion([G.b(40, 23.2, 1.2, 0, 18, 0), G.b(5, 8, 1.4, 0, 3, -0.6), G.b(17, 0.8, 8, 0, 0, 0)]),
          noir,
        ),
        dalle,
      );
      // clavier incliné devant l'écran : une vague de couleurs passe sur les touches
      const NX = 15,
        NY = 5,
        cl = new THREE.Group(),
        TT = mk(G.b(1.75, 0.9, 1.75), new THREE.MeshBasicMaterial({ color: '#ffffff' }), NX * NY, (o, i) =>
          o.position.set(((i % NX) - (NX - 1) / 2) * 2.05, 0.8, (((i / NX) | 0) - 2) * 2.05),
        );
      cl.add(new THREE.Mesh(G.b(32, 0.9, 11.6), noir), TT);
      cl.position.set(0, 3.4, 9);
      cl.rotation.x = 0.62;
      PC.add(cl);
      // tour avec ses trois ventilateurs
      const TO = new THREE.Group(),
        pales = [];
      TO.add(new THREE.Mesh(G.b(9, 25, 16), noir));
      for (let i = 0; i < 3; i++) {
        const v = new THREE.Group(),
          m = new THREE.MeshBasicMaterial({ color: '#ffffff' }),
          h = new THREE.Mesh(
            fusion(
              Array.from({ length: 7 }, (_, k) =>
                G.b(0.95, 2.5, 0.12, 0, 1.75, 0)
                  .rotateY(0.5)
                  .rotateZ((k * 6.283) / 7),
              ),
            ),
            m,
          );
        v.add(new THREE.Mesh(new THREE.TorusGeometry(3.35, 0.24, 10, 40), m), h);
        v.position.set(0, 8 - i * 7.8, 8.15);
        TO.add(v);
        pales.push([h, m]);
      }
      TO.position.set(29, 12.5, 2);
      TO.rotation.y = -0.45;
      PC.add(TO);
      PC.position.set(0, 0, -45);
      g.add(PC);
      // arbres en blocs
      const N = 22,
        A = Array.from({ length: N }, (_, i) => {
          let a = (i / N) * 6.283 + r() * 0.2;
          // la vue sur le PC reste dégagée
          if (Math.abs(Math.atan2(Math.sin(a + 1.571), Math.cos(a + 1.571))) < 0.75) a += 1.9 + r();
          const d = 21 + r() * 19;
          return [Math.cos(a) * d, Math.sin(a) * d, 1.5 + r() * 0.9];
        }),
        arbre = (geo, m) =>
          mk(geo, m, N, (o, i) => {
            o.position.set(A[i][0], 0, A[i][1]);
            o.scale.setScalar(A[i][2]);
          });
      arbre(G.b(1, 5, 1, 0, 2.5, 0), M('#5a3a1c', 0, 0.9));
      const fe = arbre(
        fusion([G.b(5, 2, 5, 0, 5, 0), G.b(3, 1, 3, 0, 6.5, 0), G.b(3, 1, 1, 0, 7.5, 0), G.b(1, 1, 3, 0, 7.5, 0)]),
        blanc,
      );
      for (let i = 0; i < N; i++) col(fe, i, ['#2f8a2a', '#3fa838', '#58bd3c', '#e58fc0'][(r() * 3.4) | 0]);
      // parcours d'obstacles : plateformes à plots qui montent en spirale
      const NP = 34,
        pl = mk(
          fusion([
            G.b(3.6, 0.8, 3.6),
            ...Array.from({ length: 9 }, (_, i) =>
              G.c(0.36, 0.26, 12).translate((i % 3) * 1.15 - 1.15, 0.52, ((i / 3) | 0) * 1.15 - 1.15),
            ),
          ]),
          M('#ffffff', 0.05, 0.3),
          NP,
          (o, i) => {
            const a = i * 0.37 + 0.6,
              d = 19 + (i % 3) * 1.5 + i * 0.25;
            o.position.set(Math.cos(a) * d, 2 + i * 0.72, Math.sin(a) * d);
            o.rotation.y = -a;
          },
        ),
        lp = liste(pl, NP);
      for (let i = 0; i < NP; i++) col(pl, i, DALLES[i % 4][1]);
      // pioches et épées de diamant qui tournent dans le ciel
      const outils = ['gPioche', 'gEpee'].map((k, j) => {
        const o1 = mk(gd[k], gd.mVoxel, 7, (o, i) => {
          cer(o, i + j / 2, 7, 17, 36, 8 + r() * 13);
          o.rotation.y = r() * 6;
          o.scale.setScalar(0.32 + r() * 0.3);
        });
        return [o1, liste(o1, 7)];
      });
      // îles volantes
      const il = mk(gd.gTerre, gd.mVoxel, 26, (o, i) => {
          cer(o, i, 26, 24, 56, 9 + r() * 22);
          o.scale.setScalar(2 + r() * 3.6);
        }),
        li = liste(il, 26);
      g.anim = (t) => {
        for (let i = 0; i < NX * NY; i++) TT.setColorAt(i, arc((i % NX) * 0.045 + ((i / NX) | 0) * 0.05 - t * 0.35));
        TT.instanceColor.needsUpdate = true;
        pales.forEach(([h, m], i) => {
          h.rotation.z = -t * 9;
          m.color.copy(arc(t * 0.16 + i * 0.17, 0.55));
        });
        anime(pl, lp, (o, q, i) => {
          o.position.y += Math.sin(t * 0.9 + i * 0.5) * 0.7;
        });
        for (const [o1, l] of outils)
          anime(o1, l, (o, q) => {
            o.position.y += Math.sin(t * q.v + q.h) * 0.9;
            o.rotation.y += t * 1.3;
          });
        anime(il, li, (o, q) => {
          o.position.y += Math.sin(t * 0.35 * q.v + q.h) * 1.6;
        });
      };
    },
  },
  corps: { ep: 0.3, ha: 0.125, deploie: [0.6, 1.5, 0.2, 0.6, 1.5, 0.2] },
  icones: {
    tnt: '<path d="M4 8h13v13H4zM4 12h13M4 17h13M6.5 13.5h2M7.5 13.5v2.2M12.5 13.5h2M13.5 13.5v2.2M10.5 8c0-3 2-4 5-4M18 2.5v3M16.5 4h4M19.5 6.5l1 1"/>',
    annule: '<path d="M9 4 4 9l5 5M4 9h10a6 6 0 0 1 0 12H8"/>',
    tir: '<path d="M8.5 3h7v7h-7zM2 13h6v7H2zM9 13h6v7H9zM16 13h6v7h-6zM10.5 5h3l-3 3h3"/>',
  },
  mort: {
    touche: 'au clavier',
    entree: "d'un coup d'Entrée",
    tnt: 'au Bloc de TNT',
    annule: "d'un Ctrl + Z",
    Tdalles: 'dans la lave du serveur',
  },
  bot: { vtir: 52, a2: (dist, p) => p.hp < p.max * 0.6 },
  objets() {
    return {
      gPioche: voxels(PIOCHE, PAL),
      gEpee: voxels(EPEE, PAL),
      // bloc d'herbe : trois quarts de terre, un quart d'herbe
      gTerre: voxels(['h', 't', 't', 't'], { h: '#5cc23a', t: '#7a4f2d' }, 4).scale(0.25, 0.25, 0.25).scale(4, 1, 1),
      mVoxel: new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.6,
        emissive: '#ffffff',
        emissiveIntensity: 0.04,
      }),
      gTouche: touche(),
      mTouche: ['Z', 'Q', 'S', 'D'].map((l, i) => matTouche(l, DALLES[i][1])),
      mEntree: matTouche('↵', '#52e64a'),
      mTnt: [
        image(
          16,
          16,
          (g) => {
            const px = (c, x, y, w, h) => {
              g.fillStyle = c;
              g.fillRect(x, y, w, h);
            };
            px('#d8331f', 0, 0, 16, 16);
            for (let i = 0; i < 4; i++) px('#a82213', i * 4 + 3, 0, 1, 16);
            px('#f4efe2', 0, 5, 16, 6);
            for (const x of [1, 11]) {
              px('#16171f', x, 6, 3, 1);
              px('#16171f', x + 1, 6, 1, 4);
            }
            px('#16171f', 6, 6, 1, 4);
            px('#16171f', 9, 6, 1, 4);
            px('#16171f', 7, 7, 1, 1);
            px('#16171f', 8, 8, 1, 1);
          },
          1,
        ),
        image(
          16,
          16,
          (g) => {
            g.fillStyle = '#d8331f';
            g.fillRect(0, 0, 16, 16);
            g.fillStyle = '#f4efe2';
            for (let i = 0; i < 9; i++) g.fillRect(2 + (i % 3) * 5, 2 + ((i / 3) | 0) * 5, 2, 2);
          },
          1,
        ),
      ],
    };
  },
  debris: (o, gd) => ({
    terre: [gd.gTerre, gd.mVoxel],
    clavier: [gd.gTouche, gd.mTouche[0]],
    pixel: [new THREE.BoxGeometry(1, 1, 1), o.lisse(1.1)],
  }),
  /** garde les trois dernières secondes en mémoire, pour Ctrl + Z */
  pas(S, p, dt) {
    const L = (p.passe ??= []);
    if (p.mort || p.nvie !== p.d) {
      p.nvie = p.d;
      L.length = 0;
      if (p.mort) return;
    }
    p.passeT = (p.passeT || 0) - dt;
    if (p.passeT > 0) return;
    p.passeT = 0.1;
    L.push([p.x, p.y, p.z, p.hp]);
    if (L.length > RETOUR * 10) L.shift();
  },
  actions: {
    tnt: {
      pose: POSES.avant,
      faire(S, p, d) {
        const q = S.vise(p, d, 22),
          y = auSol(q);
        S.zone(p, { y0: 'tnt', x: q.x, y, z: q.z, r: 3.5, tel: 1.05, life: 1.5, d: 33, de: [d.x, d.y + 1.3, d.z] });
        return { q };
      },
      image(f, { X, vx, vy, vz }) {
        X.lueur(vx, vy, vz, 0.7, '#ff5a3a', 0.15);
        X.lance('pixel', vx, vy, vz, 6, 3, {
          p: (i) => ({ s: R(0.04, 0.08), vie: 0.4, c: i % 2 ? '#e33322' : '#f4efe2' }),
        });
      },
      sonAvant(A, p, q) {
        A.joue('planche', 0.7, q, 0.8);
        A.joue('air', 0.5, q, 0.8);
        // mèche
        A.souffle(0.5, q, 5200, 7600, 1.05, 1.6, 'bandpass', 0.2);
        A.grain(0.4, q, 'crepite', 1, 5200, { g: 14 });
      },
    },
    annule: {
      pose: POSES.large,
      faire(S, p, d) {
        const a = p.passe?.[0] || [p.x, p.y, p.z, p.hp],
          de = { x: d.x, y: d.y, z: d.z },
          trace = (p.passe || []).filter((_, i) => i % 3 === 0).map((q) => q.slice(0, 3));
        if (S.auth) {
          S.autour(d.x, d.y + 0.9, d.z, 3.6, (q, l) => {
            if (!S.ennemi(p, q)) return;
            const m = Math.max(0.4, H(q.x - d.x, q.z - d.z));
            if (S.blesse(q, 19 * (1 - l * 0.1), p.id, 'annule'))
              S.impulsion(q, ((q.x - d.x) / m) * 9, 5, ((q.z - d.z) / m) * 9);
          });
          const hp = Math.min(p.max, clamp(a[3], p.hp, p.hp + SOIN));
          if (hp > p.hp) S.dit({ k: 'soin', id: p.id, hp: Math.round(hp * 10) / 10 });
        }
        if (p.own) {
          [p.x, p.y, p.z] = a;
          p.vx = p.vy = p.vz = 0;
          p.ground = false;
          p.vol = Math.min(100, p.vol + 40);
        }
        p.inv = 0.25;
        p.passe = [];
        return { de, vers: a, trace };
      },
      image(f, { X, vue, e, m }) {
        const { de, vers: a, trace } = f;
        // le bug laissé au départ
        X.dome(de.x, de.y + 0.9, de.z, 3.6, '#ff3fc4', 0.35);
        X.onde(de.x, solSous(de.x, de.z, de.y + 0.3)[0], de.z, 4.2, '#4ff0e6', 0.45);
        X.lance('pixel', de.x, de.y + 0.9, de.z, 26, 8, {
          etale: 0.5,
          haut: 6,
          p: (i) => ({
            s: R(0.06, 0.2),
            vie: R(0.4, 0.8),
            g: 3,
            wx: 0,
            wy: 0,
            wz: 0,
            rx: 0,
            ry: 0,
            rz: 0,
            c: ['#ff3fc4', '#4ff0e6', '#ffffff'][i % 3],
          }),
        });
        X.flash(de.x, de.y + 1, de.z, 8, '#ff3fc4', 3, 0.3);
        // le chemin repris à l'envers
        for (const [x, y, z] of trace.filter((q) => H(q[0] - a[0], q[2] - a[2]) > 1.6))
          X.lance('pixel', x, y + 0.9, z, 4, 0.5, {
            etale: 0.35,
            haut: 1,
            p: () => ({ s: R(0.05, 0.12), vie: R(0.4, 0.9), g: -1, c: e }),
          });
        X.colonne(a[0], a[1], a[2], 0.8, 6, '#4ff0e6', 0.6);
        X.onde(a[0], a[1], a[2], 2.4, e, 0.45);
        if (m) {
          vue.ab = 0.9;
          vue.yl = undefined;
        }
      },
      sonAvant(A, p, q) {
        for (let i = 0; i < 2; i++) A.joue('clic', 1, q, 1.2 + i * 0.3, { dans: i * 0.07 });
        A.souffle(0.8, q, 300, 5200, 0.4, 1.2, 'bandpass', 0.32);
        A.grain(0.7, q, 'cran', 0.3, 2400, { g: 14 });
        A.corps(0.6, q, 60, 420, 0.35, 'sawtooth', 0.7);
      },
    },
  },
  tirs: {
    touche: {
      v: 52,
      d: 7.6,
      r: 0.36,
      vie: 0.95,
      variantes: 4,
      couleur: '#52e64a',
      trait: [0.5, 2, 0.5],
      trainee: [[0.35, 1.5, 0.3], 0.07],
      forme: (o, gd, i) => [gd.gTouche.clone().scale(0.34, 0.34, 0.34), gd.mTouche[i], 30],
      tourne: (o, b, t) => o.rotateZ(Math.sin(t * 9 + b.n) * 0.35),
      impact: (X, e) => X.lance('clavier', e.x, e.y, e.z, 2, 3, { p: () => ({ s: R(0.08, 0.14), vie: 0.7 }) }),
      son: (A, e) => A.joue('clic', 0.8, e, R(0.7, 1)),
    },
    entree: {
      v: 46,
      d: 13.5,
      r: 0.48,
      vie: 1.1,
      couleur: '#52e64a',
      marque: [0.32, 0],
      trait: [0.6, 2.6, 0.6],
      trainee: [[0.5, 2.6, 0.45], 0.18],
      forme: () => [touche(1.7).scale(0.5, 0.5, 0.5), matTouche('↵', '#52e64a'), 30],
      tourne: (o, b, t) => o.rotateZ(Math.sin(t * 6 + b.n) * 0.2),
      apres: (S, o, t, cible) => S.impulsion(cible, t.vx * 0.2, 3.5, t.vz * 0.2),
      impact(X, e) {
        X.lance('clavier', e.x, e.y, e.z, 6, 6, { p: () => ({ s: R(0.09, 0.2), vie: 0.9 }) });
        X.anneau(e.x, e.y, e.z, 1.3, '#52e64a', 0.28, 2.4);
        X.flash(e.x, e.y, e.z, 4, '#52e64a', 1.6, 0.16);
      },
      son(A, e) {
        A.joue('planche', 0.8, e, 0.8);
        A.joue('clic', 1, e, 0.6);
      },
    },
  },
  zones: {
    tnt: {
      partout: 1,
      frappe(S, z, p, l, touche) {
        const h = p.y + 0.8 - z.y;
        if (H(l, h) > z.r + 0.5) return;
        const m = Math.max(0.4, l);
        if (touche(p, 1)) S.impulsion(p, ((p.x - z.x) / m) * 11, 9, ((p.z - z.z) / m) * 11);
      },
      danger: sortir,
      alerte: (z, ennemi, me) => ennemi && me && H(me.x - z.x, me.z - z.z) < z.r + 1.5 && ['TNT ! Éloigne-toi', 0.9],
      cree(X, g, z, c, add) {
        cercle(X, g, z, '#ff4a2a', add, solZone(z));
        const [cote, haut] = X.gd.mTnt,
          m = (map) =>
            new THREE.MeshStandardMaterial({ map, roughness: 0.7, emissive: '#ffffff', emissiveIntensity: 0 });
        g.mt = [m(cote), m(haut)];
        const [a, b] = g.mt;
        g.b = add((X.gd.cubeTnt ??= new THREE.BoxGeometry(1, 1, 1)), [a, a, b, b, a, a], 1.15, 1.15, 1.15);
        g.jete = { dispose: () => g.mt.forEach((q) => q.dispose()) };
      },
      anime(X, g, z, { t, u, ap }) {
        // lancé depuis la main, posé, puis il clignote de plus en plus vite et gonfle
        const v = Math.min(1, z.t / 0.34),
          [x, y, w] = z.de,
          e = 1.15 * (1 + 0.22 * Math.max(0, u - 0.75) * 4) * (0.35 + 0.65 * v);
        g.b.visible = ap <= 0;
        g.b.position.set(
          (x - z.x) * (1 - v),
          (y - z.y) * (1 - v) + v * e * 0.5 + Math.sin(v * 3.14) * 1.8,
          (w - z.z) * (1 - v),
        );
        g.b.rotation.set((1 - v) * 7, 0, (1 - v) * 4);
        g.b.scale.setScalar(e);
        const on = v === 1 && Math.sin(u * u * 42) > 0 ? 0.9 : 0;
        for (const q of g.mt) q.emissiveIntensity = on;
        if (v === 1 && ap <= 0)
          X.add.met(z.x + R(-0.1, 0.1), z.y + e + 0.1, z.z + R(-0.1, 0.1), R(-2, 2), R(2, 5), R(-2, 2), {
            k: 1,
            r: 0.03,
            vie: 0.25,
            c: [2.8, 1.8, 0.5],
          });
      },
      eclate(X, z, S, t) {
        const { x, y, z: w } = z;
        X.flash(x, y + 1, w, 12, '#ffb45a', 5, 0.35);
        X.dome(x, y + 0.6, w, z.r * 1.1, '#ff7a2a', 0.4);
        X.onde(x, y, w, z.r * 1.5, '#ffd08a', 0.5);
        X.gerbe(x, y + 0.6, w, 46, [1, 0.55, 0.15], 15);
        X.fumee(x, y + 0.6, w, 16, [0.75, 0.74, 0.72], 1.6, 4, 1.2, 0.5);
        X.lance('terre', x, y + 0.5, w, 18, 9, {
          haut: 11,
          p: () => ({ s: R(0.16, 0.4), vie: R(0.8, 1.4), g: 16, sol: y + 0.12 }),
        });
        X.marque(x, y, w, 0, 1, 0, 1.7, 0, 0, t);
      },
      son(A, z) {
        A.corps(1.3, z, 120, 22, 0.7);
        A.souffle(1.1, z, 3600, 80, 0.8, 0.5, 'lowpass');
        A.joue('pierre', 1, z, 0.6);
        A.joue('planche', 0.8, z, 0.6);
      },
    },
    dalles: {
      frappe(S, z, p, l, touche) {
        if (sauf(z, p) || p.y - solSous(p.x, p.z, p.y)[0] > HLAVE) return;
        if (touche(p, 1)) S.impulsion(p, 0, 9, 0);
      },
      danger(z, p, { S, L }) {
        if (z.t > z.tel || !S.dansTer(p)) return;
        // une seule décision par vague : suivre l'annonce ou la rater
        if (!(z['r' + p.id] ??= R() < 0.25 + L.tech * 0.55 ? 1 : 0)) return;
        const i0 = Math.floor((p.x - z.x) / COTE),
          j0 = Math.floor((p.z - z.z) / COTE);
        // déjà au bon endroit : y rester
        if (couleur(i0, j0) === z.c) return z.t > z.tel * 0.4 && [0, 0];
        let b = null,
          bs = 99;
        for (let i = i0 - 2; i <= i0 + 2; i++)
          for (let j = j0 - 2; j <= j0 + 2; j++) {
            const x = z.x + (i + 0.5) * COTE,
              w = z.z + (j + 0.5) * COTE,
              d = H(x - p.x, w - p.z);
            if (couleur(i, j) !== z.c || Math.abs(x) > SALLE.x - 0.5 || Math.abs(w) > SALLE.z - 0.5) continue;
            // une dalle posée sur un meuble plus haut compte comme plus loin
            const s = d + Math.max(0, solSous(x, w, 20)[0] - p.y - 0.4) * 2;
            if (s < bs) {
              bs = s;
              b = [x - p.x, w - p.z];
            }
          }
        return b;
      },
      alerte: (z, ennemi) => ennemi && [`Va sur une dalle ${DALLES[z.c][0]} !`, 1.7],
      cree(X, g, z) {
        const plan = (X.gd.dalle ??= new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)),
          jet = (X.gd.jetLave ??= new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0)),
          bon = [],
          lave = [],
          n = Math.ceil(z.r / COTE);
        for (let i = -n; i < n; i++)
          for (let j = -n; j < n; j++) {
            const x = (i + 0.5) * COTE,
              w = (j + 0.5) * COTE;
            if (H(x, w) > z.r + 0.6 || Math.abs(x + z.x) > SALLE.x + 1 || Math.abs(w + z.z) > SALLE.z + 1) continue;
            // au sol, et sur le meuble au-dessus s'il y en a un
            for (const y of new Set([0, 4, 20].map((h) => solSous(x + z.x, w + z.z, h)[0])))
              (couleur(i, j) === z.c ? bon : lave).push([x, y, w]);
          }
        const o = new THREE.Object3D(),
          pose = (geo, m, L, dy, sx, sy) => {
            const I = new THREE.InstancedMesh(geo, m, L.length);
            I.frustumCulled = false;
            L.forEach(([x, y, w], i) => {
              o.position.set(x, y + dy, w);
              o.scale.set(sx, sy, sx);
              o.updateMatrix();
              I.setMatrixAt(i, o.matrix);
            });
            g.add(I);
            return I;
          };
        g.bon = pose(
          plan,
          enDalles(
            X,
            DALLES[z.c][1],
            'vec2 q=abs(p)*2.;float m=max(q.x,q.y);k=a*(step(.86,m)*.95+step(m,.86)*(.12+.20*(.5+.5*sin(t*9.))+step(abs(m-(1.-fract(t*1.2))),.05)*.7));',
          ),
          bon,
          0.17,
          COTE * 0.98,
          1,
        );
        // la lave gagne la dalle pixel par pixel
        g.lave = pose(
          plan,
          enDalles(
            X,
            '#ff4a08',
            `vec2 b=floor(w.xz*3.2);float n=${HASARD};k=step(1.-u*u,n)*(.80+.15*sin(t*4.+n*30.))*a;`,
          ),
          lave,
          0.16,
          COTE,
          1,
        );
        // colonnes translucides sur les bonnes dalles : visibles de loin
        g.phare = pose(
          jet,
          enDalles(X, DALLES[z.c][1], 'k=a*(1.-smoothstep(.4,3.4,w.y))*(.05+.6*step(.47,min(abs(p.x),abs(p.y))));', 0),
          bon.filter((q) => q[1] < 0.3),
          0.1,
          COTE * 0.94,
          3.4,
        );
        g.jet = pose(
          jet,
          enDalles(
            X,
            '#ff5208',
            `vec2 b=floor(vec2(w.x+w.z,w.y-t*9.)*2.6);float n=${HASARD};k=a*(.16+.44*step(.6,n));`,
            1,
          ),
          lave,
          0.05,
          COTE * 0.96,
          HLAVE,
        );
        g.jet.visible = false;
      },
      anime(X, g, z, { t, u, ap, fin }) {
        const on = ap > 0,
          regle = (I, a, v = u) => {
            const q = I.material.uniforms;
            q.t.value = t;
            q.u.value = v;
            q.a.value = a;
          };
        regle(g.bon, on ? fin : 1);
        regle(g.phare, on ? fin : 0.5 + 0.5 * u);
        regle(g.lave, on ? fin : 1);
        g.jet.visible = on;
        if (on)
          regle(
            g.jet,
            Math.min(1, fin * 2.2),
            Math.max(0.01, Math.sin(Math.min(1, ap * 3.2) * 1.571) * Math.min(1, fin * 2.5)),
          );
      },
      eclate(X, z) {
        for (let i = 0; i < 60 * X.q.dens; i++) {
          const a = R(6.283),
            l = Math.sqrt(R()) * z.r,
            x = z.x + Math.cos(a) * l,
            w = z.z + Math.sin(a) * l;
          if (Math.abs(x) > SALLE.x || Math.abs(w) > SALLE.z || sauf(z, { x, z: w })) continue;
          const y = solSous(x, w, 8)[0];
          X.add.met(x, y + 0.2, w, R(-1, 1), R(7, 15), R(-1, 1), {
            k: 1,
            r: 0.07,
            vie: R(0.3, 0.6),
            c: [1.8, 0.5, 0.06],
            g: 14,
          });
          if (i % 5 === 0)
            X.lance('pixel', x, y + 0.3, w, 1, 1, {
              haut: 10,
              p: () => ({ s: R(0.12, 0.3), vie: R(0.8, 1.3), g: 13, sol: y + 0.1, c: i % 2 ? '#ff6a1e' : '#ffc02a' }),
            });
        }
        X.flash(z.x, 3, z.z, 20, '#ff6a1e', 0.9, 0.3);
        X.onde(z.x, solSous(z.x, z.z, 1)[0], z.z, z.r, '#ff6a1e', 0.5);
      },
      son(A) {
        A.souffle(1.1, null, 160, 1500, 0.9, 0.7, 'bandpass', 0.05);
        A.corps(1, null, 90, 26, 0.8, 'sine', 0.25);
        A.grain(0.9, null, 'crepite', 0.8, 2200, { g: 14 });
        A.joue('pierre', 0.8, null, 0.5);
      },
    },
  },
};
