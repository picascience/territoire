// Assemble chaque robot en un seul objet articulé, et l'anime par calcul.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { PERSOS } from './persos.js';
import { TIROIRS, SOLIDES } from './arene.js';
const OS = [
    'bassin',
    'torse',
    'tete',
    'brasD',
    'avantD',
    'brasG',
    'avantG',
    'cuisseD',
    'jambeD',
    'piedD',
    'cuisseG',
    'jambeG',
    'piedG',
  ],
  PARENT = {
    torse: 'bassin',
    tete: 'torse',
    brasD: 'torse',
    brasG: 'torse',
    avantD: 'brasD',
    avantG: 'brasG',
    cuisseD: 'bassin',
    cuisseG: 'bassin',
    jambeD: 'cuisseD',
    jambeG: 'cuisseG',
    piedD: 'jambeD',
    piedG: 'jambeG',
  };
const EP = {
    karim: 0.3,
    sied: 0.33,
    lame: 0.264,
    pole: 0.285,
    piston: 0.378,
    givre: 0.336,
    bobine: 0.27,
    ressort: 0.282,
    dylan: 0.288,
    vatsan: 0.312,
    lucas: 0.324,
  },
  HA = {
    karim: 0.125,
    sied: 0.131,
    lame: 0.1175,
    pole: 0.122,
    piston: 0.141,
    givre: 0.1325,
    bobine: 0.11875,
    ressort: 0.12125,
    dylan: 0.1225,
    vatsan: 0.1275,
    lucas: 0.13,
  };
const MAT = {
  base: [0.55, 0.38, 0],
  accent: [0.85, 0.3, 0],
  sombre: [0.35, 0.62, 0],
  metal: [1, 0.24, 0],
  lumiere: [0, 0.4, 1],
  glace: [0.12, 0.07, 0.16],
  bleu: [0.3, 0.3, 0.5],
  rouge: [0.3, 0.3, 0.5],
};
let P = null;
export async function chargeRobots() {
  const g = await new GLTFLoader().loadAsync(import.meta.env.BASE_URL + 'a/robots.glb');
  P = {};
  g.scene.updateMatrixWorld(true);
  g.scene.traverse((o) => {
    if (!o.isMesh) return;
    const [r, p, m] = o.name.split('-');
    ((P[r] ??= {})[p] ??= []).push([m.replace(/_\d+$/, ''), o.geometry]);
  });
}
// là où il fait sombre : dans les tiroirs et sous le lit
const T0 = TIROIRS[0],
  T2 = TIROIRS.at(-1),
  LIT = SOLIDES.filter((s) => s.y0 > 1 && s.y0 < 1.5).sort((a, b) => b.hx * b.hz - a.hx * a.hz)[0],
  F = (v) => v.toFixed(2);
export const sombre = (x, y, z) =>
  x > T0.x + 0.1 && Math.abs(z - T0.z) < 1.7 && y < T2.haut
    ? 0.62
    : LIT && y < LIT.y0 && Math.abs(x - LIT.cx) < LIT.hx && Math.abs(z - LIT.cz) < LIT.hz
      ? 0.55
      : 0;
export const matRobot = (() => {
  let m;
  return () => {
    if (m) return m;
    m = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 1, roughness: 1, envMapIntensity: 1.15 });
    m.onBeforeCompile = (s) => {
      s.vertexShader =
        'attribute vec3 aM;varying vec3 vM;varying vec3 vO;varying vec3 vQ;\n' +
        s.vertexShader
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvM=aM;vO=position;')
          .replace(
            '#include <project_vertex>',
            '#include <project_vertex>\nvQ=(modelMatrix*vec4(transformed,1.)).xyz;',
          );
      s.fragmentShader =
        'varying vec3 vM;varying vec3 vO;varying vec3 vQ;\nfloat hh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}\n' +
        s.fragmentShader
          .replace(
            '#include <roughnessmap_fragment>',
            'float us=hh(floor(vO*90.))*.10+hh(floor(vO*vec3(24.,3.,24.)*5.))*.10;float roughnessFactor=clamp(vM.y+us-.06,.08,1.);',
          )
          .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vM.x;')
          .replace(
            '#include <emissivemap_fragment>',
            'totalEmissiveRadiance+=vColor.rgb*vM.z*2.6;diffuseColor.rgb*=mix(1.-us*.5,.15,step(.9,vM.z));',
          )
          .replace(
            '#include <opaque_fragment>',
            `{float so=.62*smoothstep(${F(T0.x + 0.1)},${F(T0.x + 0.7)},vQ.x)*step(abs(vQ.z-(${F(T0.z)})),1.72)*step(vQ.y,${F(T2.haut + 0.4)});${LIT ? `so=max(so,.55*step(vQ.y,${F(LIT.y0)})*smoothstep(0.,.8,min(${F(LIT.hx)}-abs(vQ.x-(${F(LIT.cx)})),${F(LIT.hz)}-abs(vQ.z-(${F(LIT.cz)})))));` : ''}outgoingLight=mix(outgoingLight,totalEmissiveRadiance,so);}\n#include <opaque_fragment>`,
          );
    };
    return m;
  };
})();
const cache = {};
function geo(kind, os) {
  const cle = kind + os.length;
  if (cache[cle]) return cache[cle];
  const pos = [],
    nor = [],
    col = [],
    am = [],
    si = [],
    sw = [],
    C = new THREE.Color(),
    c = PERSOS[kind].c,
    pm = poses(kind);
  for (const p of os)
    for (const [m, g] of P[kind][p] || []) {
      const q = g.index ? g.toNonIndexed() : g,
        a = q.attributes.position,
        n = q.attributes.normal;
      C.set(c[m] || '#888');
      const M = MAT[m] || MAT.base,
        o = pm[p];
      for (let i = 0; i < a.count; i++) {
        pos.push(a.getX(i) + o[0], a.getY(i) + o[1], a.getZ(i) + o[2]);
        nor.push(n.getX(i), n.getY(i), n.getZ(i));
        col.push(C.r, C.g, C.b);
        am.push(...M);
        si.push(os.indexOf(p), 0, 0, 0);
        sw.push(1, 0, 0, 0);
      }
    }
  const G = new THREE.BufferGeometry();
  const f = (n, a, k) => G.setAttribute(n, new THREE.Float32BufferAttribute(a, k));
  f('position', pos, 3);
  f('normal', nor, 3);
  f('color', col, 3);
  f('aM', am, 3);
  G.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
  f('skinWeight', sw, 4);
  return (cache[cle] = G);
}
const REL = (k) => ({
  bassin: [0, 0.84, 0],
  torse: [0, 0.07, 0],
  tete: [0, 0.53, 0],
  brasD: [EP[k], 0.42, 0],
  brasG: [-EP[k], 0.42, 0],
  avantD: [0, -0.28, 0],
  avantG: [0, -0.28, 0],
  cuisseD: [HA[k], -0.02, 0],
  cuisseG: [-HA[k], -0.02, 0],
  jambeD: [0, -0.4, 0],
  jambeG: [0, -0.4, 0],
  piedD: [0, -0.36, 0],
  piedG: [0, -0.36, 0],
});
function poses(k) {
  const R = REL(k),
    A = {};
  for (const o of OS) {
    const p = PARENT[o] ? A[PARENT[o]] : [0, 0, 0];
    A[o] = [p[0] + R[o][0], p[1] + R[o][1], p[2] + R[o][2]];
  }
  return A;
}
// territoire : bras droit puis gauche une fois déployés [épaule, coude, écart]
const DEPLOIE = {
  karim: [2.5, 0.3, 0.7, 2.5, 0.3, 0.7],
  sied: [1.62, 0.05, 0.05, 0.5, 1.4, 0.5],
  lame: [-0.45, 0.1, 1.05, -0.45, 0.1, 1.05],
  pole: [2.95, 0.1, 0.12, 0.1, 0.1, 0.45],
  piston: [0.95, 0.1, 0.25, 0.95, 0.1, 0.25],
  givre: [0.6, 0.15, 1.35, 0.6, 0.15, 1.35],
  bobine: [3.05, 0.02, 0.08, 0.5, 1.7, 0.4],
  ressort: [2.8, 0.5, 0.5, 2.8, 0.5, 0.5],
  dylan: [2.3, 0.12, 0.25, 0.8, 1.7, -0.2],
  vatsan: [0.25, 0.1, 1.5, 0.25, 0.1, 1.5],
  lucas: [1.35, 0.45, 1.05, 1.35, 0.45, 1.05],
};
/** ressort amorti : suit une cible avec un léger dépassement */
const elan = (o, n, c, dt, k = 210, a = 19) => {
  const q = (o[n] ??= [c, 0]),
    h = Math.min(dt, 0.033);
  q[1] += ((c - q[0]) * k - q[1] * a) * h;
  q[0] += q[1] * h;
  return q[0];
};
export class Robot {
  constructor(kind, bras = false) {
    // bras = seulement les deux bras, pour la vue à la première personne
    this.kind = kind;
    const os = bras ? ['brasD', 'avantD', 'brasG', 'avantG'] : OS,
      R = REL(kind);
    this.B = {};
    this.R = R;
    this.g = new THREE.Group();
    const list = os.map((n) => {
      const b = new THREE.Bone();
      b.name = n;
      b.position.set(...R[n]);
      if (bras && n.startsWith('bras')) b.position.set(0, 0, 0);
      this.B[n] = b;
      return b;
    });
    for (const n of os) (this.B[PARENT[n]] || this.g).add(this.B[n]);
    if (bras)
      for (const n of ['brasD', 'brasG']) {
        const p = poses(kind)[n];
        this.B[n].position.set(...p);
      }
    this.g.updateMatrixWorld(true);
    this.m = new THREE.SkinnedMesh(geo(kind, os), matRobot());
    this.m.frustumCulled = false;
    this.sk = new THREE.Skeleton(list);
    this.g.add(this.m);
    this.m.bind(this.sk, new THREE.Matrix4());
    this.g.scale.setScalar(PERSOS[kind].taille);
    this.ph = 0;
    this.pen = 0;
    this.rec = 0;
    this.cour = 0;
    this.t = Math.random() * 9;
    this.air = 0;
    this.main = 0;
    this.rep = 0;
    this.ec = 0;
    this.calme = 0;
    this.manie = 0;
  }
  brise(vx, vy, vz) {
    this.casse = OS.map((n) => {
      const b = this.B[n],
        p = b.getWorldPosition(new THREE.Vector3()).sub(this.g.position),
        q = b.getWorldQuaternion(new THREE.Quaternion());
      return {
        b,
        p,
        q,
        v: new THREE.Vector3(
          (Math.random() - 0.5) * 7 + vx * 0.4,
          Math.random() * 6 + 2 + vy * 0.2,
          (Math.random() - 0.5) * 7 + vz * 0.4,
        ),
        w: new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize(),
        s: 4 + Math.random() * 10,
        r: 0.05,
      };
    });
    this.g.rotation.set(0, 0, 0);
    this.g.scale.setScalar(1);
    for (const c of this.casse) this.g.attach(c.b);
  }
  repare() {
    if (!this.casse) return;
    this.casse = null;
    for (const n of OS) {
      const b = this.B[n];
      (this.B[PARENT[n]] || this.g).add(b);
      b.position.set(...this.R[n]);
      b.quaternion.identity();
      b.scale.setScalar(1);
    }
    this.g.scale.setScalar(PERSOS[this.kind].taille);
  }
  /** p : joueur du moteur ; sol : hauteur du sol sous lui */
  anime(p, dt, sol = 0) {
    const B = this.B,
      S = Math.sin,
      C = Math.cos;
    this.t += dt;
    if (this.casse) {
      const q = new THREE.Quaternion();
      for (const c of this.casse) {
        c.v.y -= 16 * dt;
        c.p.addScaledVector(c.v, dt);
        const f = sol - this.g.position.y + 0.1;
        if (c.p.y < f) {
          c.p.y = f;
          c.v.y *= -0.35;
          c.v.x *= 0.7;
          c.v.z *= 0.7;
          c.s *= 0.6;
        }
        q.setFromAxisAngle(c.w, c.s * dt);
        c.q.premultiply(q);
        c.b.position.copy(c.p);
        c.b.quaternion.copy(c.q);
        c.b.scale.setScalar(Math.min(1, Math.max(0.001, p.mort * 1.4)));
      }
      return;
    }
    const cy = C(p.yaw),
      sy = S(p.yaw),
      av = -(p.vx * sy + p.vz * cy),
      la = p.vx * cy - p.vz * sy,
      v = Math.hypot(av, la),
      L = (a, b, k) => a + (b - a) * (1 - Math.exp(-k * dt));
    this.cour = L(this.cour, p.ground ? Math.min(1, v / 6) : 0, 12);
    this.air = L(this.air, p.ground ? 0 : 1, 10);
    this.ph += v * dt * (p.pl ? 3 : 2.05);
    this.rep = L(this.rep, p.pl ? 1 : 0, 14);
    if (p.ground && this.vyA < -3) this.ec = Math.min(1, -this.vyA * 0.07);
    this.vyA = p.ground ? 0 : p.vy;
    this.ec = Math.max(0, this.ec - dt * 3.6);
    this.calme = v < 0.4 && p.ground && !p.pl && p.anT > 1 ? this.calme + dt : 0;
    if (this.calme > 2.4 && this.calme - dt <= 2.4) this.manie = (Math.random() * 5) | 0;
    if (this.calme > 5.4) this.calme = 0;
    this.pen = L(this.pen, Math.max(-1, Math.min(1, av / 9)), 8);
    this.lat = L(this.lat || 0, Math.max(-1, Math.min(1, la / 9)), 8);
    // élan au départ et au freinage, bassin tourné vers la marche, envol du territoire
    const acc = dt > 0 ? Math.max(-1, Math.min(1, (av - (this.avA ?? av)) / dt / 55)) : 0;
    this.avA = av;
    this.acc = L(this.acc || 0, acc, 9);
    this.tour = L(
      this.tour || 0,
      v > 0.8 ? -Math.max(-0.95, Math.min(0.95, Math.atan2(la, Math.abs(av) + 0.01))) * (av < -0.5 ? -1 : 1) : 0,
      9,
    );
    const te = p.an === 'ter' && p.anT < 1.7 ? p.anT : -1,
      ra = te >= 0 ? Math.min(1, te * 7) * Math.max(0, Math.min(1, (0.62 - te) * 7)) : 0,
      dp = te >= 0 ? Math.max(0, Math.min(1, (te - 0.5) * 6)) * Math.min(1, (1.7 - te) * 4) : 0;
    const X = (this.X ??= {});
    const c = this.cour,
      a = Math.max(this.air, dp * 0.8),
      ph = this.ph,
      sg = av < -0.5 ? -1 : 1,
      an = p.anT < 0.5 ? p.an : '',
      k = Math.max(0, 1 - p.anT / 0.28),
      res = S(this.t * 2) * 0.012;
    B.bassin.position.y = 0.84 + Math.abs(C(ph)) * 0.055 * c - 0.05 * c + res * (1 - c);
    B.bassin.rotation.set(-0.16 * this.pen * (c + a), 0, -0.12 * this.lat);
    if (p.jet) B.bassin.rotation.x -= 0.12;
    B.bassin.rotation.x -= this.acc * 0.2;
    B.bassin.rotation.y = this.tour * c;
    B.bassin.position.x = S(ph) * 0.022 * c;
    B.bassin.position.y += dp * (0.42 + S(this.t * 5) * 0.03) - ra * 0.2;
    const q0 = this.rep,
      ec = this.ec * this.ec * 0.3,
      mu = Math.max(0, Math.min(1, (this.calme - 2.4) * 3, (5.4 - this.calme) * 3)),
      ma = this.manie,
      u = this.t;
    B.bassin.position.y = B.bassin.position.y * (1 - q0) + 0.34 * q0 - ec;
    B.bassin.rotation.x -= 0.55 * q0 + ec * 0.8;
    // roulade de l'esquive, coup encaissé, victoire et défaite
    const ro = p.an === 'esquive' && p.anT < 0.4 && !p.pl ? p.anT / 0.4 : 0,
      fin = p.finA || 0;
    if (ro) {
      const r = (1 - (1 - ro) ** 2) * 6.283,
        lx = (p.ex || 0) * cy - (p.ez || 0) * sy,
        lz = -((p.ex || 0) * sy + (p.ez || 0) * cy);
      B.bassin.rotation.x -= r * lz;
      B.bassin.rotation.z -= r * lx;
      B.bassin.position.y -= 0.18 * S(ro * 3.14);
    }
    const enc = elan(X, 'enc', Math.max(0, p.touche || 0) * 7, dt, 320, 17);
    if (fin > 0) B.bassin.position.y += Math.abs(S(u * 6)) * 0.16;
    const cp =
      an === 'tir' || an === 'parfait'
        ? k * (p.kind === 'piston' || p.kind === 'lame' ? 0.55 : 0.1) * (p.main === false ? -1 : 1)
        : 0;
    B.torse.rotation.set(
      elan(
        X,
        'tx',
        -0.1 * c * sg -
          this.acc * 0.16 -
          p.pitch * -0.35 * (1 - q0 * 0.5) -
          0.25 * q0 +
          enc * 0.35 -
          (fin < 0 ? 0.5 : 0) -
          ra * 0.5 +
          dp * 0.22,
        dt,
      ),
      S(ph) * 0.14 * c -
        this.tour * c * 0.85 +
        elan(X, 'ty', (ma === 1 ? S(u * 1.6) * 0.5 * mu : 0) + cp, dt, 420, 24) +
        enc * 0.25 * (p.main ? 1 : -1),
      elan(X, 'tz', (ma === 2 ? S(u * 2.4) * 0.16 * mu : 0) + this.lat * 0.1, dt),
    );
    B.tete.rotation.set(
      elan(
        X,
        'hx',
        p.pitch * 0.55 +
          0.1 * c +
          this.acc * 0.22 +
          0.75 * q0 -
          enc * 0.4 -
          (fin < 0 ? 0.5 : 0) -
          ra * 0.5 +
          dp * 0.35 +
          S(u * 1.3) * 0.02 * (1 - c),
        dt,
        170,
        15,
      ),
      -S(ph) * 0.1 * c + (ma === 0 ? S(u * 1.9) * 0.85 * mu : 0),
      elan(X, 'hz', (ma === 3 ? S(u * 2.2) * 0.3 * mu : 0) - this.lat * 0.14, dt, 170, 15),
    );
    for (const [s, d, o] of [
      ['D', 1, 0],
      ['G', -1, Math.PI],
    ]) {
      const q = ph + o,
        le = S(q) * 0.85 * c * sg;
      const tu = Math.max(q0, S(ro * 3.14)),
        pl2 = ec * 2.6;
      B['cuisse' + s].rotation.set(
        (le + 0.12 * c + a * (s === 'D' ? 0.55 : 0.15) + (p.jet ? -0.1 : 0)) * (1 - tu * 0.65) + 1.75 * tu + pl2,
        0,
        d * (0.05 + 0.22 * q0),
      );
      B['jambe' + s].rotation.x = -(
        (Math.max(0, C(q) * sg) * 1.15 * c + 0.12 * c + a * (s === 'D' ? 0.95 : 0.5) + 0.04) * (1 - tu * 0.8) +
        2.35 * tu +
        pl2 * 1.9
      );
      B['pied' + s].rotation.x = a * -0.5 + Math.max(0, -S(q)) * 0.25 * c;
      const ba = B['bras' + s],
        av2 = B['avant' + s],
        act = s === 'D' ? p.main !== false : p.main === false;
      let bx = -S(q) * 0.7 * c * sg,
        bz = d * (0.14 + 0.25 * a),
        ax = 0.45 + 0.5 * c + 0.3 * a;
      const vise = p.cf > -1.2 || p.kind !== 'lame' ? 1 : 0;
      if (
        (vise && s === 'D') ||
        p.kind === 'karim' ||
        p.kind === 'pole' ||
        p.kind === 'piston' ||
        p.kind === 'givre' ||
        p.kind === 'bobine' ||
        p.kind === 'ressort' ||
        p.kind === 'dylan' ||
        p.kind === 'vatsan' ||
        p.kind === 'lucas'
      ) {
        const g = p.kind === 'piston' ? 0.55 : 0.8;
        bx = bx * 0.25 + g + p.pitch * 0.7;
        ax = p.kind === 'piston' ? 1.25 : 0.62;
        bz = d * 0.1;
      }
      if (an === 'tir' || an === 'parfait') {
        if (p.kind === 'piston') {
          if (act) {
            bx += k * 1.0;
            ax -= k * 1.2;
          }
        } else if (p.kind === 'lame') {
          bz += d * k * 0.9;
          bx += k * 0.5;
        } else if (act || p.kind === 'sied') {
          bx += k * 0.22;
          ax += k * 0.5;
        }
      } else if (
        [
          'attraction',
          'volee',
          'quadrillage',
          'pole',
          'grappin',
          'blizzard',
          'foudre',
          'tremplin',
          'leurre',
          'expo',
          'brise',
          'voiture',
        ].includes(an)
      ) {
        if (s === 'G') {
          bx = 1.5 + p.pitch;
          ax = 0.15;
          bz = 0;
        }
      } else if (
        [
          'repulsion',
          'inversion',
          'boucliers',
          'zenith',
          'armure',
          'sonar',
          'spirale',
          'battement',
          'construit',
        ].includes(an)
      ) {
        bx = 1.45 + p.pitch;
        ax = 0.2;
        bz = d * 0.28;
      } else if (an === 'onde') {
        bx = 2.6 - p.anT * 7;
        ax = 0.3;
      } else if (an === 'coupe') {
        bx = -0.6;
        bz = d * 0.7;
        ax = 0.2;
      } else if (an === 'tape') {
        if (s === 'D') {
          bx = 1.5 + p.pitch;
          ax = 0.1 + p.anT;
          bz = -0.1;
        }
      } else if (an === 'arcsaut') {
        bx = 0.3;
        ax = 2;
        bz = d * -0.2;
      }
      if (te >= 0) {
        const P0 = DEPLOIE[p.kind] || DEPLOIE.karim,
          o = s === 'D' ? 0 : 3,
          rd = p.kind === 'dylan' && s === 'D' ? 1 : 0;
        bx += (1.05 - bx) * ra;
        ax += (1.95 - ax) * ra;
        bz += (-d * 0.42 - bz) * ra;
        bx += (P0[o] + S(te * 11) * 0.3 * rd - bx) * dp;
        ax += (P0[o + 1] - ax) * dp;
        bz += (d * (P0[o + 2] + C(te * 11) * 0.3 * rd) - bz) * dp;
      }
      // petites manies à l'arrêt, gestes demandés, fin de partie, position repliée
      if (mu > 0) {
        if (ma === 0 && s === 'G') {
          bx += (1.35 - bx) * mu;
          ax += (1.5 - ax) * mu;
        }
        if (ma === 2) {
          bz += d * 0.35 * mu;
          ax += S(u * 5 + d) * 0.25 * mu;
        }
        if (ma === 4) {
          bx += (0.95 - bx) * mu;
          ax += (1.55 + S(u * 7) * 0.12 - ax) * mu;
          bz -= d * 0.45 * mu;
        }
      }
      if (p.an === 'geste' && p.anT < 1.7) {
        const e = Math.min(1, p.anT * 6, (1.7 - p.anT) * 5),
          g = p.geste || 0,
          w = (x, y, z) => {
            bx += (x - bx) * e;
            ax += (y - ax) * e;
            bz += (z - bz) * e;
          };
        if (g === 0) {
          if (s === 'D') w(2.6, 0.35, 0.35 + S(u * 13) * 0.4);
        } else if (g === 1) w(1.5, 1.9 + S(u * 6) * 0.15, d * 1.25);
        else if (g === 2) {
          if (s === 'D') w(1.55 + p.pitch, 0.05 + Math.max(0, S(u * 9)) * 0.2, 0);
          else w(0.2, 1.7, -0.5);
        } else if (g === 3) {
          w(0.35, 1.2, d * (0.75 + S(u * 8) * 0.1));
        } else w(2.7 + S(u * 12 + d) * 0.3, 0.3, d * 0.3);
      }
      if (fin) {
        bx = fin > 0 ? 2.75 + S(u * 9 + d) * 0.2 : -0.15;
        ax = fin > 0 ? 0.35 : 0.1;
        bz = d * (fin > 0 ? 0.3 : 0.05);
      }
      if (tu > 0) {
        bx += (0.7 + p.pitch * 0.4 - bx) * tu * 0.8;
        ax += (1.5 - ax) * tu * 0.8;
      }
      const vi = an === 'tir' || an === 'parfait' || an === 'coupe' || an === 'tape' ? 60 : ro ? 40 : 17,
        m = (X['b' + s] ??= [bx, ax, bz]);
      m[0] = L(m[0], bx, vi);
      m[1] = L(m[1], ax, vi * 0.85);
      m[2] = L(m[2], bz, vi);
      ba.rotation.set(m[0], 0, m[2]);
      av2.rotation.set(m[1], 0, 0);
    }
    if (p.kind === 'sied') {
      B.avantG.rotation.x = 1.0;
      B.brasG.rotation.x = 0.45 + B.brasG.rotation.x * 0.3;
    }
    this.g.position.set(p.x, p.y, p.z);
    this.g.rotation.y =
      p.yaw + (p.an === 'geste' && p.geste === 3 && p.anT < 1.2 ? (1 - (1 - p.anT / 1.2) ** 2) * 6.283 : 0);
    this.g.scale.setScalar(PERSOS[this.kind].taille * (1 - 0.3 * q0));
  }
}
