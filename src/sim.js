// Moteur du jeu, sans image. L'hôte fait autorité (auth) ; chez les invités il sert à prédire et à montrer.
import {
  K,
  HAUT,
  RAYON,
  HPLI,
  RPLI,
  SALLE,
  TIROIRS,
  solSous,
  plafondSur,
  pousse,
  rayon,
  DEPARTS,
  vueLibre,
  PILES,
  voit,
  yeux,
  mi,
} from './arene.js';
import { PERSOS } from './persos.js';
export const VIT = 7,
  SAUT = 7.4,
  GRAV = 19,
  JET = 6.4,
  CONSO = 44,
  RECUP = 46,
  COUT_ESQ = 28,
  R_TER = 13.5,
  T_TER = 9,
  T_OUV = 1.5,
  PREP = 20,
  CACHE = 150; // cache-cache : secondes pour se cacher, puis pour chercher
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v),
  H = Math.hypot;
export const dir = (yaw, pitch) => {
  const c = Math.cos(pitch);
  return [-Math.sin(yaw) * c, Math.sin(pitch), -Math.cos(yaw) * c];
};
export const rng = (s) => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
export const videEntree = () => ({
  mx: 0,
  mz: 0,
  yaw: 0,
  pitch: 0,
  saut: false,
  tir: false,
  pl: false,
  n1: 0,
  n2: 0,
  ne: 0,
  nt: 0,
  np: 0,
  ng: 0,
});
// tirs : v vitesse, g gravité, d dégâts, r rayon, vie
export const TIRS = {
  eclat: { v: 62, d: 6.8, r: 0.28, vie: 0.9 },
  carreau: { v: 74, g: 4, d: 6.6, r: 0.28, vie: 0.9 },
  entaille: { v: 44, d: 16.2, r: 0.8, vie: 0.62 },
  rivet: { v: 52, d: 6.6, r: 0.3, vie: 0.9, guide: 1.6 },
  poing: { v: 46, d: 19, r: 0.55, vie: 0.5 },
  pole: { v: 48, d: 4, r: 0.4, vie: 0.9 },
  zenith: { v: 17, d: 42, r: 1.5, vie: 1.5, perce: 1 },
  glacon: { v: 52, d: 9.7, r: 0.32, vie: 0.9, gel: 0.8 },
  arc: { v: 92, d: 10.6, r: 0.3, vie: 0.42 },
  bille: { v: 47, g: 7, d: 15.4, r: 0.38, vie: 1.6, reb: 3 },
  symbole: { v: 55, d: 10.3, r: 0.42, vie: 0.95 },
  pixel: { v: 60, d: 5.9, r: 0.28, vie: 0.85 },
  voiture: { v: 30, d: 30, r: 0.85, vie: 1.05, boum: 3.6 },
  coeur: { v: 45, d: 11.4, r: 0.4, vie: 1, guide: 1.9 },
};
const TIRK = {
  karim: 'eclat',
  pole: 'rivet',
  givre: 'glacon',
  bobine: 'arc',
  ressort: 'bille',
  dylan: 'symbole',
  vatsan: 'pixel',
  lucas: 'coeur',
};
// courbes du territoire de Dylan : même calcul pour les dégâts, l'image et les robots. Points [x, z] dans le monde.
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
/** où en est le ballon ou la voiture du territoire de Vatsan */
export const VBAL = 23,
  posBallon = (z) => {
    const s = (z.t - z.tel) * VBAL - 15;
    return [z.x + Math.cos(z.a) * s, z.z + Math.sin(z.a) * s];
  };

export class Sim {
  constructor(o = {}) {
    Object.assign(
      this,
      {
        auth: true,
        mode: 'solo',
        but: 12,
        duree: 360,
        t: 0,
        etat: 'jeu',
        J: new Map(),
        tirs: [],
        zones: [],
        murs: [],
        poles: [],
        bruits: [],
        ter: null,
        fx: [],
        ev: [],
        ralenti: { k: 1, t: 0 },
        nid: 1,
        moi: null,
        rnd: rng((Math.random() * 1e9) | 0),
        piles: PILES.map((p) => ({ x: p[0], y: p[1], z: p[2], t: 0 })),
      },
      o,
    );
    if (this.mode === 'cache') {
      this.piles = [];
      this.duree = PREP + CACHE;
    }
  }
  get prep() {
    return this.mode === 'cache' && this.t < PREP;
  }
  ajoute(id, kind, nom, o = {}) {
    const P = PERSOS[kind] || PERSOS.karim;
    const p = {
      id,
      kind: PERSOS[kind] ? kind : 'karim',
      nom,
      eq: 0,
      bot: null,
      own: true,
      x: 0,
      y: 0,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      yaw: 0,
      pitch: 0,
      hp: P.hp,
      max: P.hp,
      vol: 100,
      jauge: 0,
      c1: 0,
      c2: 0,
      cf: 0,
      ground: true,
      sur: 'pierre',
      esq: 0,
      inv: 0,
      mort: 0,
      k: 0,
      d: 0,
      serie: 0,
      t1: 9,
      volT: 0,
      jet: false,
      renv: 0,
      stun: 0,
      parf: 0,
      coupT: 9,
      an: '',
      anT: 9,
      inp: videEntree(),
      pl: false,
      gel: 0,
      arm: 0,
      bond: 0,
      vu: { n1: 0, n2: 0, ne: 0, nt: 0, np: 0, ng: 0 },
      ...o,
    };
    p.role = p.eq;
    this.J.set(id, p);
    this.place(p);
    return p;
  }
  ennemi(a, b) {
    return a !== b && (this.mode === 'solo' || a.eq !== b.eq);
  }
  vivants() {
    return [...this.J.values()].filter((p) => !p.mort);
  }
  place(p) {
    let best = DEPARTS[0],
      bs = -1e9;
    if (this.mode === 'cache' && p.eq)
      return this.pose(p, -0.3 * K + this.rnd() * 1.6, 0.1, -0.45 * K + this.rnd() * 1.6);
    for (const d of DEPARTS) {
      let s = this.rnd() * 5;
      for (const q of this.J.values())
        if (q !== p && !q.mort) {
          const l = H(q.x - d[0], q.z - d[2], (q.y - d[1]) * 0.6);
          s += Math.min(l, 16) * (this.ennemi(p, q) ? 1 : -0.15) - (l < 3 ? 40 : 0);
        }
      if (s > bs) {
        bs = s;
        best = d;
      }
    }
    this.pose(p, best[0], best[1] + 0.1, best[2]);
  }
  pose(p, x, y, z) {
    Object.assign(p, {
      x,
      y,
      z,
      vx: 0,
      vy: 0,
      vz: 0,
      hp: p.max,
      vol: 100,
      mort: 0,
      inv: 2,
      c1: 0,
      c2: 0,
      stun: 0,
      renv: 0,
      gel: 0,
      arm: 0,
      bond: 0,
      pl: false,
      yaw: vueLibre(x, y, z),
    });
    p.inp.yaw = p.yaw;
  }
  // fx = pour l'image et le son ici ; ev = à envoyer aux invités
  fxp(o) {
    this.fx.push(o);
    if (this.fx.length > 400) this.fx.shift();
  }
  dit(o) {
    if (this.auth) this.ev.push(o);
    this.recoit(o);
  }
  // ---------------------------------------------------------------- événements partagés
  recoit(e) {
    const p = this.J.get(e.id);
    if (e.k === 'act' && p) {
      if (this.auth || e.id !== this.moi || e.force) this.execute(p, e.a, e);
    } else if (e.k === 'hit' && p) {
      p.hp = e.hp;
      p.touche = 0.18;
      this.fxp({ t: 'hit', id: e.id, de: e.de, d: e.d, src: e.s, x: p.x, y: p.y + 1, z: p.z, fort: e.f });
    } else if (e.k === 'mort' && p) {
      p.mort = 3;
      p.d++;
      p.mal = (p.mal || 0) + 1;
      p.bat = 0;
      p.hp = 0;
      p.serie = 0;
      this.poles = this.poles.filter((q) => q.sur !== p.id);
      const q = this.J.get(e.de);
      if (q && q !== p) {
        q.k++;
        q.serie++;
        q.mal = Math.max(0, (q.mal || 0) - 2);
      }
      this.fxp({ t: 'mort', id: e.id, de: e.de, src: e.s, x: p.x, y: p.y, z: p.z });
    } else if (e.k === 'imp' && p) {
      if (p.own) {
        if (e.set) {
          p.vx = e.x;
          p.vy = e.y;
          p.vz = e.z;
        } else {
          p.vx += e.x;
          p.vy = Math.max(p.vy, 0) * 0.4 + e.y;
          p.vz += e.z;
        }
        p.libre = 0.35;
      }
    } else if (e.k === 'nait' && p) {
      this.pose(p, e.x, e.y, e.z);
      this.fxp({ t: 'nait', id: e.id, x: e.x, y: e.y, z: e.z });
    } else if (e.k === 'zone') {
      this.zones.push({ ...e.z, t: 0 });
      this.fxp({ t: 'zone', z: e.z });
    } else if (e.k === 'ter' && p) {
      this.ter = {
        id: e.id,
        kind: p.kind,
        eq: p.eq,
        x: e.x,
        y: e.y,
        z: e.z,
        r: R_TER,
        t: 0,
        len: T_TER,
        pris: 0,
        n: 0,
        s: e.s,
        m: e.m,
      };
      p.jauge = 0;
      p.an = 'ter';
      p.anT = 0;
      this.ralenti = { k: 0.25, t: 0.55 };
      this.fxp({ t: 'ter', id: e.id, kind: p.kind, x: e.x, y: e.y, z: e.z });
    } else if (e.k === 'terfin') {
      if (this.ter) {
        this.fxp({ t: 'terfin', kind: this.ter.kind, choc: e.c, x: this.ter.x, y: this.ter.y, z: this.ter.z });
        this.ter = null;
        this.zones = this.zones.filter((z) => !z.ter);
      }
    } else if (e.k === 'ral') this.ralenti = { k: e.f, t: e.d };
    else if (e.k === 'pile') {
      this.piles[e.i].t = 14;
      if (p) p.hp = e.hp;
      this.fxp({ t: 'pile', id: e.id, i: e.i });
    } else if (e.k === 'soin' && p) {
      p.hp = e.hp;
      this.fxp({ t: 'soin', id: e.id, x: p.x, y: p.y, z: p.z });
    } else if (e.k === 'joint') {
      this.poles = this.poles.filter((q) => q.id !== e.id);
      this.fxp({ t: 'joint', a: e.a, b: e.b });
    } else if (e.k === 'renvoi') {
      this.fxp({ t: 'renvoi', id: e.id });
    } else if (e.k === 'gel' && p) {
      p.gel = Math.max(p.gel, e.t);
    } else if (e.k === 'arcs') this.fxp({ t: 'arcs', a: e.a, b: e.b });
    else if (e.k === 'tremp') {
      this.zones = this.zones.filter((z) => z.y0 !== 'tremplin' || H(z.x - e.x, z.z - e.z) > 0.2);
      this.fxp({ t: 'tremp', id: e.id, x: e.x, y: e.y, z: e.z });
    } else if (e.k === 'bip' && p) {
      this.bruits.push({ x: p.x, y: p.y, z: p.z, t: this.t, s: e.s });
      this.fxp({ t: 'bip', id: e.id, x: p.x, y: p.y, z: p.z, s: e.s });
    } else if (e.k === 'trouve' && p) {
      p.eq = 1;
      p.tr = this.t;
      p.stun = 1.3;
      p.c1 = 8;
      p.vx = p.vz = 0;
      const q = this.J.get(e.de);
      if (q) q.k++;
      this.fxp({ t: 'trouve', id: e.id, de: e.de, x: p.x, y: p.y, z: p.z });
    } else if (e.k === 'fin') {
      this.etat = 'fin';
      this.gagnant = e.g;
      this.ralenti = { k: 0.2, t: 0.9 };
      this.fxp({ t: 'fin', g: e.g });
    }
  }
  // ---------------------------------------------------------------- dégâts (hôte seulement)
  blesse(p, d, de, s, o = {}) {
    if (!this.auth || p.mort || p.inv > 0 || this.etat !== 'jeu' || this.mode === 'cache') return false;
    if (o.esquivable && p.esq > 0) {
      this.fxp({ t: 'evite', id: p.id });
      return false;
    }
    const q = this.J.get(de);
    if (q && !this.ennemi(q, p)) return false;
    // robots : force selon leur niveau, et un peu plus doux avec un joueur qui enchaîne les défaites
    const B = q?.bot;
    if (B && !B.humain) {
      d *= B.L.dgt;
      if (!p.bot || p.bot.humain) d *= 1 - Math.min(B.L.doux, 0.1 * (p.mal || 0));
    }
    if (this.ter?.id === p.id) d *= 0.55;
    if (p.arm > 0) d *= 0.3;
    d = Math.round(d * 10) / 10;
    const hp = Math.max(0, p.hp - d);
    this.dit({ k: 'hit', id: p.id, de, d, hp, s, f: o.fort ? 1 : 0 });
    if (q) {
      q.jauge = this.ter?.id === q.id ? 0 : Math.min(100, q.jauge + d * 0.34 * (B && !B.humain ? B.L.jauge : 1));
    }
    if (this.ter?.id !== p.id) p.jauge = Math.min(100, p.jauge + d * 0.2);
    if (this.ter && this.ter.id === p.id) {
      this.ter.pris += d;
      if (this.ter.pris >= 60) this.dit({ k: 'terfin', c: 1 });
    }
    if (hp <= 0) {
      this.dit({ k: 'mort', id: p.id, de, s });
      const m = this.score(q);
      if (m >= this.but) this.dit({ k: 'fin', g: this.mode === 'equipes' ? q.eq : q.id });
    }
    return true;
  }
  score(q) {
    if (!q) return 0;
    return this.mode === 'equipes'
      ? [...this.J.values()].filter((p) => p.eq === q.eq).reduce((s, p) => s + p.k, 0)
      : q.k;
  }
  impulsion(p, x, y, z, set = 0) {
    if (!this.auth || p.mort) return;
    const m = H(x, y, z),
      k = m > 24 ? 24 / m : 1,
      R = (v) => Math.round(v * k * 100) / 100;
    this.dit({ k: 'imp', id: p.id, x: R(x), y: R(y), z: R(z), set });
  }
  autour(x, y, z, r, f, sauf) {
    for (const p of this.vivants())
      if (p !== sauf) {
        const d = H(p.x - x, p.y + mi(p) - y, p.z - z);
        if (d < r + 0.4) f(p, d);
      }
  }
  // ---------------------------------------------------------------- actions
  veut(p) {
    // lit l'entrée d'un joueur et déclenche ses actions
    const i = p.inp,
      v = p.vu,
      dans = this.ter && this.dansTer(p) && this.lent(p);
    const g = p.own ? 0 : 0.2;
    p.yaw = i.yaw;
    p.pitch = i.pitch;
    const pr = (n) => {
      if (i[n] !== v[n]) {
        v[n] = i[n];
        return true;
      }
      return false;
    };
    const e = pr('ne'),
      a = pr('n1'),
      b = pr('n2'),
      t = pr('nt'),
      pf = pr('np'),
      ge = pr('ng');
    if (p.mort || this.etat !== 'jeu' || p.stun > 0) return;
    if (ge && p.anT > 0.6) this.agit(p, 'geste', { g: (this.rnd() * 5) | 0 });
    if (this.mode === 'cache') return this.veutCache(p, e, a);
    if (e && p.esq <= 0 && (p.vol >= COUT_ESQ || !p.own)) this.agit(p, 'esquive');
    if (this.ouvre()) return;
    if (a && p.c1 <= g) {
      if (p.kind === 'pole' && !this.poles.some((q) => q.id === p.id)) {
        this.agit(p, 'pole', { c: 0 });
        p.c1 = 0.35;
      } else {
        p.c1 = PERSOS[p.kind].a1.cd;
        this.agit(p, p.kind === 'pole' ? 'pole' : PERSOS[p.kind].a1.i, p.kind === 'pole' ? { c: 1 } : {});
      }
      p.t1 = 0;
    }
    if (b && p.c2 <= g) {
      p.c2 = PERSOS[p.kind].a2.cd;
      if (p.kind === 'karim' && p.t1 < 1.8) {
        p.c1 += 4;
        p.c2 += 4;
        p.t1 = 9;
        this.agit(p, 'zenith');
      } else this.agit(p, PERSOS[p.kind].a2.i);
    }
    if (t && this.auth && p.jauge >= 100) this.territoire(p);
    if (pf && p.kind === 'piston' && p.coupT < 0.75) {
      p.cf = PERSOS.piston.tir.cad;
      p.coupT = 0;
      this.agit(p, 'parfait');
    } else if (i.tir && p.cf <= g * 0.3) {
      p.cf = PERSOS[p.kind].tir.cad * (dans ? 1.7 : 1);
      p.coupT = 0;
      this.agit(p, 'tir');
    }
  }
  /** cache-cache : le chercheur touche et sonde, le caché esquive et lance un leurre */
  veutCache(p, e, a) {
    if (p.eq && this.prep) return;
    if (e && p.esq <= 0 && (p.vol >= COUT_ESQ || !p.own)) this.agit(p, 'esquive');
    if (a && p.c1 <= (p.own ? 0 : 0.2)) {
      p.c1 = p.eq ? 24 : 12;
      this.agit(p, p.eq ? 'sonar' : 'leurre');
    }
    if (p.eq && p.inp.tir && p.cf <= 0) {
      p.cf = 0.5;
      p.coupT = 0;
      this.agit(p, 'tape');
    }
  }
  pasCache(dt) {
    if (!this.auth || this.etat !== 'jeu') return;
    const c = [...this.J.values()].filter((p) => !p.eq);
    if (!c.length) return this.dit({ k: 'fin', g: 1 });
    if (this.prep) return;
    this.bruits = this.bruits.filter((b) => this.t - b.t < 9);
    for (const p of c) {
      p.bipT = (p.bipT ?? 14 + this.rnd() * 10) - dt;
      if (p.bipT <= 0) {
        p.bipT = 19 + this.rnd() * 9;
        this.dit({ k: 'bip', id: p.id, s: 0 });
      }
    }
  }
  ouvre() {
    return this.ter && this.ter.t < T_OUV * 0.6;
  }
  agit(p, a, o = {}) {
    const R = (v) => Math.round(v * 1000) / 1000,
      d = {
        k: 'act',
        id: p.id,
        a,
        x: R(p.x),
        y: R(p.y),
        z: R(p.z),
        w: R(p.yaw),
        q: R(p.pitch),
        l: p.pl ? 1 : 0,
        s: (this.rnd() * 1e6) | 0,
        ...o,
      };
    if (a === 'esquive') {
      const i = p.inp,
        l = H(i.mx, i.mz);
      const c = Math.cos(p.yaw),
        s = Math.sin(p.yaw),
        mx = l > 0.1 ? i.mx / l : 0,
        mz = l > 0.1 ? i.mz / l : -1;
      d.dx = R(mx * c + mz * s);
      d.dz = R(-mx * s + mz * c);
    }
    if (this.auth) this.dit(d);
    else this.execute(p, a, d);
  }
  vise(p, d, max) {
    // point visé, posé sur la première surface, hors zone protégée
    const [dx, dy, dz] = dir(d.w, d.q),
      o = [d.x, d.y + (d.l ? 0.56 : 1.5), d.z],
      r = rayon(...o, dx * max, dy * max, dz * max),
      t = (r ? r.t : 1) * max - 0.1;
    return { x: o[0] + dx * t, y: o[1] + dy * t, z: o[2] + dz * t, r };
  }
  tire(p, type, d, o = {}) {
    const T = TIRS[type],
      [dx, dy, dz] = dir(d.w + (o.dw || 0), d.q + (o.dq || 0)),
      c = Math.cos(d.w),
      s = Math.sin(d.w),
      L = o.lat ?? 0.28;
    let x = d.x + c * L + dx * 0.5,
      hm = d.l ? 0.46 : 1.36,
      y = d.y + hm + dy * 0.5 + (o.dy || 0),
      z = d.z - s * L + dz * 0.5;
    // le tir part de la main mais converge vers le viseur
    const f = this.vise(p, d, 40),
      vx = f.x - x,
      vy = f.y - y,
      vz = f.z - z,
      l = H(vx, vy, vz),
      ok = !o.dw && l > 3;
    const u = ok ? [vx / l, vy / l, vz / l] : [dx, dy, dz];
    if (rayon(d.x, d.y + hm, d.z, x - d.x, y - d.y - hm, z - d.z)) {
      x = d.x;
      y = d.y + hm;
      z = d.z;
    }
    const t = {
      n: this.nid++,
      type,
      id: p.id,
      x,
      y,
      z,
      vx: u[0] * T.v,
      vy: u[1] * T.v,
      vz: u[2] * T.v,
      vie: T.vie,
      d: T.d,
      r: T.r,
      vus: new Set(),
      roul: o.roul || 0,
      c: o.c,
      reb: T.reb || 0,
    };
    this.tirs.push(t);
    return t;
  }
  zone(p, z) {
    this.zones.push({ id: p.id, t: 0, ...z });
    this.fxp({ t: 'zone', z: { id: p.id, ...z } });
  }
  execute(p, a, d) {
    if (!p.own) {
      p.yaw = d.w;
      p.pitch = d.q;
    }
    p.an = a;
    p.anT = 0;
    if (a !== 'esquive') p.inv = Math.min(p.inv, 0.05);
    const R = rng(d.s),
      fx = (o) => this.fxp({ t: 'act', a, id: p.id, x: p.x, y: p.y, z: p.z, ...o });
    if (a === 'esquive') {
      p.esq = 0.26;
      p.ex = d.dx;
      p.ez = d.dz;
      if (p.own) p.vol = Math.max(0, p.vol - COUT_ESQ);
      return fx({ dx: d.dx, dz: d.dz });
    }
    if (a === 'tir') {
      p.main = !p.main;
      if (p.kind === 'sied')
        for (let i = -1; i <= 1; i++)
          this.tire(p, 'carreau', d, { lat: 0.3 + i * 0.1, dw: i * 0.012 || 1e-9, dy: i ? 0 : 0.06 });
      else if (p.kind === 'lame') this.tire(p, 'entaille', d, { lat: 0, roul: (R() - 0.5) * 2.4 });
      else if (TIRK[p.kind]) this.tire(p, TIRK[p.kind], d, { lat: p.main ? 0.3 : -0.3 });
      else this.poing(p, d, 1);
      return fx({});
    }
    if (a === 'geste') {
      p.geste = d.g;
    }
    if (a === 'geste') return fx({ g: d.g });
    if (a === 'tape') {
      if (this.auth) {
        const [dx, dy, dz] = dir(d.w, d.q);
        let b = null,
          bs = 3.1;
        for (const q of this.J.values())
          if (!q.eq) {
            const X = q.x - p.x,
              Y = q.y + mi(q) - p.y - yeux(p),
              Z = q.z - p.z,
              l = H(X, Y, Z);
            if (l < bs && (l < 1.1 || (X * dx + Y * dy + Z * dz) / l > 0.6) && voit(p, q, 1.3)) {
              bs = l;
              b = q;
            }
          }
        if (b) this.dit({ k: 'trouve', id: b.id, de: p.id });
      }
      return fx({});
    }
    if (a === 'sonar') {
      if (this.auth)
        for (const q of this.J.values())
          if (!q.eq && H(q.x - p.x, q.y - p.y, q.z - p.z) < 11) this.dit({ k: 'bip', id: q.id, s: 1 });
      return fx({ r: 11 });
    }
    if (a === 'leurre') {
      const q = this.vise(p, d, 15);
      this.bruits.push({ x: q.x, y: q.y, z: q.z, t: this.t });
      return fx({ q });
    }
    if (a === 'blizzard') {
      const q = this.vise(p, d, 22),
        g = solSous(q.x, q.z, q.y + 0.3)[0];
      this.zone(p, { y0: 'blizzard', x: q.x, y: g, z: q.z, r: 3.7, tel: 0.25, life: 3.3, d: 3.4, tick: 0.3 });
      return fx({ q });
    }
    if (a === 'expo') {
      const q = this.vise(p, d, 22),
        g = solSous(q.x, q.z, q.y + 0.3)[0];
      this.zone(p, { y0: 'expo', x: q.x, y: g, z: q.z, r: 3.8, tel: 0.35, life: 1.95, d: 2.3, tick: 0.38 });
      return fx({ q });
    }
    if (a === 'brise') {
      const q = this.vise(p, d, 24);
      this.zone(p, { y0: 'coeur', x: q.x, y: q.y + 0.5, z: q.z, r: 2.9, tel: 0.6, life: 1.05, d: 28 });
      return fx({ q });
    }
    if (a === 'voiture') {
      this.tire(p, 'voiture', d, { lat: 0 });
      return fx({});
    }
    if (a === 'battement') {
      p.bat = 0.5;
      this.bat(p);
      return fx({ r: 5.2 });
    }
    if (a === 'armure') {
      p.arm = 2;
      return fx({});
    }
    if (a === 'foudre') {
      const q = this.vise(p, d, 26);
      this.zone(p, { y0: 'foudre', x: q.x, y: q.y, z: q.z, r: 2.4, tel: 0.55, life: 0.95, d: 30 });
      return fx({ q });
    }
    if (a === 'arcsaut') {
      const [dx, dy, dz] = dir(d.w, clamp(d.q, -0.6, 0.7)),
        de = { x: p.x, y: p.y, z: p.z };
      if (p.own) {
        const h = p.pl ? HPLI : HAUT,
          r = p.pl ? RPLI : RAYON;
        for (let i = 0; i < 28; i++) {
          const n = { x: p.x + dx * 0.3, y: p.y + dy * 0.3, z: p.z + dz * 0.3 },
            x = n.x,
            z = n.z,
            g = solSous(x, z, n.y + 0.2)[0];
          if (n.y < g) n.y = g;
          if (n.y + h > plafondSur(x, z, n.y + h * 0.6) || (pousse(n, r, h) && H(n.x - x, n.z - z) > 0.02)) break;
          p.x = x;
          p.y = n.y;
          p.z = z;
        }
        p.vx = dx * 9;
        p.vz = dz * 9;
        p.vy = Math.max(1, dy * 7);
        p.ground = false;
      }
      p.inv = 0.2;
      return fx({ de });
    }
    if (a === 'bond') {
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
      return fx({});
    }
    if (a === 'tremplin') {
      const q = this.vise(p, d, 13),
        g = solSous(q.x, q.z, q.y + 0.3)[0];
      this.zones = this.zones.filter((z) => z.y0 !== 'tremplin' || z.id !== p.id || z.t > 1e9);
      this.zone(p, { y0: 'tremplin', x: q.x, y: g, z: q.z, r: 1.15, life: 14, d: 17 });
      return fx({ q });
    }
    if (a === 'parfait') {
      this.poing(p, d, 2.1);
      return fx({});
    }
    if (a === 'attraction') {
      const q = this.vise(p, d, 20);
      this.zone(p, { y0: 'puits', x: q.x, y: q.y + 0.6, z: q.z, r: 5.2, life: 1.7, d: 2.2, tick: 0.28 });
      return fx({ q });
    }
    if (a === 'repulsion' || a === 'onde' || a === 'spirale') {
      const o = a === 'onde',
        sp = a === 'spirale' ? 13 : 0,
        r = o ? 6 : 6.2;
      if (this.auth)
        this.autour(p.x, p.y + 0.8, p.z, r, (q, l) => {
          if (!this.ennemi(p, q) || !voit(p, q, 1)) return;
          const k = 1 - (l / r) * 0.45,
            m = Math.max(0.4, H(q.x - p.x, q.z - p.z));
          if (this.blesse(q, (o ? 26 : 24) * k, p.id, a))
            this.impulsion(
              q,
              (((q.x - p.x) * (o ? 5 : 19 - sp * 0.6) - (q.z - p.z) * sp) / m) * k,
              (o ? 11 : sp ? 7 : 5) * k,
              (((q.z - p.z) * (o ? 5 : 19 - sp * 0.6) + (q.x - p.x) * sp) / m) * k,
            );
        });
      if (!o)
        this.tirs = this.tirs.filter((t) => {
          const q = this.J.get(t.id);
          return !q || !this.ennemi(p, q) || H(t.x - p.x, t.y - p.y - 1, t.z - p.z) > r;
        });
      return fx({ r });
    }
    if (a === 'zenith') {
      this.zones = this.zones.filter((z) => z.y0 !== 'puits' || z.id !== p.id);
      this.tire(p, 'zenith', d, { lat: 0 });
      if (this.auth) this.dit({ k: 'ral', f: 0.35, d: 0.22 });
      return fx({});
    }
    if (a === 'volee' || a === 'quadrillage') {
      const v = a === 'volee',
        q = this.vise(p, d, 24);
      const g = solSous(q.x, q.z, q.y + 0.3)[0];
      this.zone(
        p,
        v
          ? { y0: 'volee', x: q.x, y: g, z: q.z, r: 3.8, tel: 0.5, life: 1.65, tick: 0.14, d: 5.2 }
          : { y0: 'grille', x: q.x, y: q.y, z: q.z, r: 2.9, tel: 0.5, life: 0.85, d: 31, w: d.w },
      );
      return fx({ q });
    }
    if (a === 'construit' && p.own) {
      p.vy = 11;
      p.ground = false;
      p.vol = Math.min(100, p.vol + 40);
      p.cf = 0;
    }
    if (a === 'boucliers' || a === 'construit') {
      const bl = a === 'construit',
        [dx, , dz] = dir(d.w, 0),
        x = d.x + dx * 2,
        z = d.z + dz * 2;
      const g = solSous(x, z, d.y + 0.4)[0];
      this.murs.push({
        mur: 'bouclier',
        id: p.id,
        eq: p.eq,
        cx: x,
        cz: z,
        hx: bl ? 2 : 2.4,
        hz: bl ? 0.3 : 0.14,
        bl,
        y0: g,
        y1: g + 2.5,
        c: Math.cos(d.w),
        s: Math.sin(d.w),
        t: 0,
        life: bl ? 5 : 5.5,
        hp: bl ? 90 : 110,
      });
      return fx({});
    }
    if (a === 'coupe') {
      const [dx, dy, dz] = dir(d.w, clamp(d.q, -0.5, 0.6));
      if (p.own) {
        p.vx = dx * 30;
        p.vy = dy * 24;
        p.vz = dz * 30;
        p.libre = 0.26;
      }
      p.fend = 0.26;
      p.fendu = new Set();
      return fx({});
    }
    if (a === 'pole') {
      const t = this.tire(p, 'pole', d, { lat: d.c ? 0.3 : -0.3, c: d.c });
      return fx({ c: d.c });
    }
    if (a === 'inversion') {
      p.renv = 1.1;
      return fx({});
    }
    if (a === 'grappin') {
      this.tire(p, 'poing', d, {});
      return fx({});
    }
  }
  /** battement de Lucas : blesse autour et rend de la vie */
  bat(p) {
    this.fxp({ t: 'bat', id: p.id, x: p.x, y: p.y, z: p.z });
    if (!this.auth) return;
    let n = 0;
    this.autour(p.x, p.y + 0.8, p.z, 5.2, (q, l) => {
      if (this.ennemi(p, q) && voit(p, q, 1) && this.blesse(q, 13.5 * (1 - (l / 5.6) * 0.35), p.id, 'battement')) {
        n++;
        const m = Math.max(0.5, H(q.x - p.x, q.z - p.z));
        this.impulsion(q, ((q.x - p.x) / m) * 7, 3, ((q.z - p.z) / m) * 7);
      }
    });
    if (n && !p.mort) this.dit({ k: 'soin', id: p.id, hp: Math.min(p.max, p.hp + 8 * n) });
  }
  /** explosion de la voiture-fusée */
  boum(o, t, sauf) {
    const T = TIRS[t.type];
    this.fxp({ t: 'boum', id: o.id, x: t.x, y: t.y, z: t.z });
    if (this.auth)
      this.autour(t.x, t.y, t.z, T.boum, (q, l) => {
        if (q !== sauf && this.ennemi(o, q)) {
          const m = Math.max(0.5, H(q.x - t.x, q.z - t.z));
          if (this.blesse(q, T.d * (0.85 - (l / T.boum) * 0.45), o.id, 'voiture', { fort: 1 }))
            this.impulsion(q, ((q.x - t.x) / m) * 11, 7, ((q.z - t.z) / m) * 11);
        }
      });
  }
  poing(p, d, k) {
    if (!this.auth) return;
    const [dx, dy, dz] = dir(d.w, d.q);
    let best = null,
      bs = 9;
    this.autour(
      p.x + dx * 1.8,
      p.y + (p.pl ? 0.5 : 1.2) + dy * 1.8,
      p.z + dz * 1.8,
      k > 1 ? 2.8 : 2.4,
      (q, l) => {
        if (this.ennemi(p, q) && l < bs && voit(p, q, 1)) {
          bs = l;
          best = q;
        }
      },
      p,
    );
    if (best && this.blesse(best, 19.5 * k, p.id, k > 1 ? 'parfait' : 'poing', { fort: k > 1 })) {
      this.impulsion(best, dx * 6 * k, 2.5 * k, dz * 6 * k);
      if (k > 1) this.dit({ k: 'ral', f: 0.12, d: 0.16 });
    }
  }
  // ---------------------------------------------------------------- territoires
  dansTer(p) {
    const T = this.ter;
    return T && T.t > T_OUV * 0.7 && H(p.x - T.x, p.z - T.z) < T.r;
  }
  lent(p) {
    const T = this.ter;
    if (!T || T.kind !== 'karim') return false;
    const o = this.J.get(T.id);
    return o && this.ennemi(o, p);
  }
  territoire(p) {
    if (this.ter) {
      if (this.ter.id === p.id) return;
      const o = this.J.get(this.ter.id);
      p.jauge = 0;
      if (o)
        for (const q of [o, p]) {
          const s = q === p ? o : p,
            m = Math.max(1, H(q.x - s.x, q.z - s.z));
          this.blesse(q, 12, s.id, 'choc');
          this.impulsion(q, ((q.x - s.x) / m) * 14, 6, ((q.z - s.z) / m) * 14);
        }
      this.dit({ k: 'ral', f: 0.2, d: 0.5 });
      this.dit({ k: 'terfin', c: 2 });
      return;
    }
    p.inv = Math.max(p.inv, 0.9);
    this.dit({
      k: 'ter',
      id: p.id,
      x: p.x,
      y: p.y,
      z: p.z,
      s: (this.rnd() * 1e6) | 0,
      ...(p.kind === 'lucas' ? { m: this.mats(p) } : {}),
    });
  }
  /** place des deux drapeaux de Lucas : de part et d'autre, au plus près du niveau de Lucas */
  mats(p) {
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
          Math.abs(h[0] - p.y) +
          Math.abs(h[1] - p.y) +
          (hs[0] - h[0] + hs[1] - h[1]) * 0.4 +
          H(cx - p.x, cz - p.z) * 0.3;
      if (v < bs) {
        bs = v;
        b = [...P, ...h].map((q) => Math.round(q * 100) / 100);
      }
    }
    return b;
  }
  pasTer(dt) {
    const T = this.ter;
    if (!T) return;
    T.t += dt;
    if (!this.auth) return;
    const o = this.J.get(T.id);
    if (!o || o.mort || T.t > T_OUV + T.len) return this.dit({ k: 'terfin', c: 0 });
    if (T.t < T_OUV) return;
    const cib = this.vivants().filter((p) => this.ennemi(o, p) && this.dansTer(p));
    T.n -= dt;
    if (T.n > 0) return;
    const R = this.rnd,
      Z = (z) => this.dit({ k: 'zone', z: { id: o.id, ter: 1, ...z } });
    if (T.kind === 'karim') {
      T.n = 0.7;
      for (const p of cib) Z({ y0: 'coup', c: p.id, x: p.x, y: p.y, z: p.z, r: 1, tel: 0.42, life: 0.8, d: 6 });
    }
    if (T.kind === 'piston') {
      T.n = 1.15;
      for (const p of cib) {
        const q = {
          x: clamp(p.x + p.vx * 0.35, -SALLE.x + 1, SALLE.x - 1),
          z: clamp(p.z + p.vz * 0.35, -SALLE.z + 1, SALLE.z - 1),
        };
        Z({ y0: 'presse', x: q.x, y: solSous(q.x, q.z, p.y + 0.4)[0], z: q.z, r: 2.3, tel: 0.8, life: 1.35, d: 21 });
      }
    }
    if (T.kind === 'sied') {
      T.n = 1.25;
      const a = (this.angle = (this.angle || 0) + 1) % 2,
        s = (R() * 2) | 0;
      for (let i = -2; i <= 2; i++)
        if ((i + 2 + s) % 2 === 0)
          Z({
            y0: 'bande',
            a,
            x: T.x + (a ? 0 : i * 5.2),
            z: T.z + (a ? i * 5.2 : 0),
            y: 0,
            r: 2.6,
            tel: 0.85,
            life: 1.5,
            d: 18,
          });
    }
    if (T.kind === 'lame') {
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
    }
    if (T.kind === 'pole') {
      T.n = 2.3;
      Z({ y0: 'bascule', x: T.x, y: T.y, z: T.z, r: T.r, tel: 0.7, life: 1.5, d: 17 });
    }
    if (T.kind === 'givre') {
      T.n = 1.3;
      Z({ y0: 'fige', x: T.x, y: T.y, z: T.z, r: T.r, tel: 0.85, life: 1.25, d: 17 });
    }
    if (T.kind === 'bobine') {
      T.n = 1.75;
      const a = R() * 6.28,
        d = R() * T.r * 0.55;
      Z({
        y0: 'cage',
        x: clamp(T.x + Math.cos(a) * d, -SALLE.x + 2, SALLE.x - 2),
        y: T.y,
        z: clamp(T.z + Math.sin(a) * d, -SALLE.z + 2, SALLE.z - 2),
        r: 3.3,
        tel: 1.2,
        life: 1.6,
        d: 17,
      });
    }
    if (T.kind === 'ressort') {
      T.n = 1.15;
      Z({ y0: 'vague', x: T.x, y: T.y, z: T.z, r: T.r, tel: 0.4, life: 1.95, d: 13 });
    }
    if (T.kind === 'dylan') {
      T.n = 1.5;
      Z({
        y0: 'courbe',
        f: (this.cf = ((this.cf ?? (R() * 5) | 0) + 1 + ((R() * 3) | 0)) % COURBES.length),
        a: Math.round(R() * 628) / 100,
        x: T.x,
        y: T.y,
        z: T.z,
        r: T.r,
        tel: 1,
        life: 1.45,
        d: 28,
      });
    }
    if (T.kind === 'vatsan') {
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
    }
    if (T.kind === 'lucas' && T.m) {
      T.n = 2.35;
      const c = (this.ban = R() < 0.7 ? 1 - (this.ban || 0) : this.ban || 0);
      Z({ y0: 'royaume', c, x: T.m[c * 2], y: T.m[4 + c], z: T.m[c * 2 + 1], r: 2.9, tel: 1.6, life: 2.05, d: 21 });
    }
  }
  pasZones(dt) {
    for (const z of this.zones) {
      const t0 = z.t;
      z.t += dt;
      const o = this.J.get(z.id),
        tel = z.tel || 0,
        au = t0 < tel && z.t >= tel;
      if (au) this.fxp({ t: 'zonehit', z });
      if (!this.auth || !o) continue;
      const touche = (p, f) => this.blesse(p, z.d, z.id, (z.ter ? 'T' : '') + z.y0, { esquivable: 1, fort: f });
      if (z.y0 === 'tremplin') {
        if (z.t > 0.4)
          for (const p of this.vivants())
            if (H(p.x - z.x, p.z - z.z) < z.r + 0.2 && p.y - z.y < 0.5 && p.y > z.y - 0.5) {
              if (this.ennemi(o, p)) {
                if (this.blesse(p, z.d, z.id, 'tremplin', { fort: 1 })) this.impulsion(p, 0, 15, 0, 1);
                this.dit({ k: 'tremp', id: z.id, x: z.x, y: z.y, z: z.z });
                break;
              } else if ((z['s' + p.id] || 0) < this.t) {
                z['s' + p.id] = this.t + 0.8;
                this.impulsion(p, p.vx, 15, p.vz, 1);
              }
            }
        continue;
      }
      if (z.y0 === 'vague') {
        const r = Math.max(0, z.t - tel) * 9;
        if (r > 0)
          for (const p of this.vivants())
            if (this.ennemi(o, p) && !z['v' + p.id] && Math.abs(H(p.x - z.x, p.z - z.z) - r) < 0.5 && r < z.r) {
              z['v' + p.id] = 1;
              if (p.y - solSous(p.x, p.z, p.y)[0] < 0.6 && touche(p, 1)) this.impulsion(p, 0, 9, 0);
            }
        continue;
      }
      if (z.y0 === 'ballon') {
        if (z.t > tel) {
          const [x, y] = posBallon(z);
          for (const p of this.vivants())
            if (
              this.ennemi(o, p) &&
              !z['v' + p.id] &&
              H(p.x - x, p.z - y) < z.r + 0.3 &&
              p.y - z.y < 2.9 &&
              p.y > z.y - 2
            ) {
              z['v' + p.id] = 1;
              if (touche(p, 1)) this.impulsion(p, Math.cos(z.a) * 15, 8, Math.sin(z.a) * 15);
            }
        }
        continue;
      }
      if (z.y0 === 'expo') {
        if (z.t < tel) continue;
        z.k = (z.k || 0) - dt;
        if (z.k <= 0) {
          z.k = z.tick;
          const d = z.d * 2 ** (z.i = (z.i ?? -1) + 1);
          for (const p of this.vivants())
            if (this.ennemi(o, p) && H(p.x - z.x, p.z - z.z) < z.r + 0.3 && Math.abs(p.y - z.y) < 3.6)
              this.blesse(p, d, z.id, 'expo', { fort: d > 10 });
        }
        continue;
      }
      if (z.y0 === 'puits' || z.y0 === 'volee' || z.y0 === 'blizzard') {
        if (z.t < tel) continue;
        z.k = (z.k || 0) - dt;
        if (z.k <= 0) {
          z.k = z.tick;
          for (const p of this.vivants())
            if (
              this.ennemi(o, p) &&
              H(p.x - z.x, p.z - z.z) < z.r + 0.3 &&
              (z.y0 === 'puits'
                ? Math.abs(p.y + mi(p) - z.y) < z.r
                : z.y0 === 'blizzard'
                  ? Math.abs(p.y - z.y) < 3.2
                  : p.y > z.y - 2 && p.y < z.y + 5 && this.aciel(p))
            ) {
              this.blesse(p, z.d, z.id, z.y0);
              if (z.y0 === 'blizzard') this.dit({ k: 'gel', id: p.id, t: 0.7 });
            }
        }
      } else if (au)
        for (const p of this.vivants()) {
          if (!this.ennemi(o, p)) continue;
          const l = H(p.x - z.x, p.z - z.z);
          if ((z.y0 === 'grille' || z.y0 === 'foudre') && H(l, p.y + mi(p) - z.y) < z.r + 0.4) touche(p, 1);
          if (z.y0 === 'coeur' && H(l, p.y + mi(p) - z.y) < z.r + 0.4 && touche(p, 1))
            this.dit({ k: 'gel', id: p.id, t: 1.1 });
          if (z.y0 === 'presse' && l < z.r + 0.25 && Math.abs(p.y - z.y) < 6) {
            if (touche(p, 1)) this.impulsion(p, 0, -8, 0, 0);
          }
          if (z.ter && !this.dansTer(p)) continue;
          if (z.y0 === 'fige' && H(p.vx, p.vy, p.vz) < 3 && touche(p, 1)) this.dit({ k: 'gel', id: p.id, t: 1 });
          if ((z.y0 === 'cage' || z.y0 === 'royaume') && l > z.r) touche(p, 1);
          if (z.y0 === 'courbe' && presCourbe(z, p.x, p.z)[0] < 1.4) touche(p, 1);
          if (z.y0 === 'coup' && p.id === z.c) touche(p);
          if (z.y0 === 'bande' && Math.abs(z.a ? p.z - z.z : p.x - z.x) < z.r) touche(p);
          if (z.y0 === 'coupe') {
            const g = p.y - solSous(p.x, p.z, p.y)[0];
            if (z.bas ? g < 0.75 : g >= 0.75) touche(p, 1);
          }
          if (z.y0 === 'bascule' && touche(p, 1)) {
            this.impulsion(p, 0, 12, 0, 1);
            p.chute = 0.42;
          }
        }
    }
    this.zones = this.zones.filter((z) => z.t < z.life);
    if (this.auth)
      for (const p of this.J.values()) if (p.chute > 0 && (p.chute -= dt) <= 0) this.impulsion(p, 0, -20, 0, 1);
  }
  aciel(p) {
    return plafondSur(p.x, p.z, p.y + 1.5) > p.y + 4 || plafondSur(p.x, p.z, p.y + 1.5) >= SALLE.h;
  }
  // ---------------------------------------------------------------- déplacement
  bouge(p, dt) {
    const i = p.inp,
      P = PERSOS[p.kind],
      c = Math.cos(i.yaw),
      s = Math.sin(i.yaw);
    let l = H(i.mx, i.mz),
      mx = i.mx,
      mz = i.mz;
    if (l > 1) {
      mx /= l;
      mz /= l;
    }
    const gele = this.etat !== 'jeu' || p.stun > 0 || (p.eq && this.prep);
    if (gele) mx = mz = 0;
    const lent = this.ter && this.lent(p) && this.dansTer(p),
      v =
        VIT *
        P.vit *
        (lent ? 0.55 : 1) *
        (this.ter?.id === p.id ? 1.12 : 1) *
        (p.pl ? 0.66 : 1) *
        (p.gel > 0 ? 0.62 : 1);
    const tx = (mx * c + mz * s) * v,
      tz = (-mx * s + mz * c) * v,
      a = p.libre > 0 ? 0.8 : p.ground ? 14 : 6,
      k = 1 - Math.exp(-a * dt);
    p.libre = Math.max(0, (p.libre || 0) - dt);
    p.vx += (tx - p.vx) * k;
    p.vz += (tz - p.vz) * k;
    // repli : demandé, imposé par un plafond bas, ou automatique devant l'encoche d'un tiroir (qui guide le passage)
    let T = null;
    for (const q of TIROIRS) {
      const d = q.x - p.x;
      if (
        d < 1.7 &&
        d > -1.3 &&
        Math.abs(p.z - q.z) < q.w + 0.3 &&
        p.y > q.bas - 2 &&
        p.y < q.haut + 0.4 &&
        (d > -0.1 ? tx > 1.6 : tx < -1.6) &&
        (!T || Math.abs(q.bas - p.y) < Math.abs(T.bas - p.y))
      )
        T = q;
    }
    p.pl = !!(i.pl || T || plafondSur(p.x, p.z, p.y + 0.3) < p.y + HAUT + 0.02);
    const haut = p.pl ? HPLI : HAUT,
      ray = p.pl ? RPLI : RAYON;
    if (p.esq > 0) {
      p.vx = p.ex * 21;
      p.vz = p.ez * 21;
      p.vy = Math.max(p.vy, 0) * 0.5;
    }
    p.jet = false;
    if (i.saut && !gele) {
      if (p.ground && !p.sautOk) {
        p.vy = SAUT;
        p.ground = false;
        p.jetT = 0.24;
        p.sautOk = true;
        this.fxp({ t: 'saut', id: p.id, x: p.x, y: p.y, z: p.z });
      } else if (!p.ground && (p.jetT = (p.jetT || 0) - dt) <= 0 && p.vol > 0 && p.esq <= 0) {
        p.jet = true;
        p.vol = Math.max(0, p.vol - CONSO * (lent ? 1.5 : 1) * dt);
        p.vy += (JET - p.vy) * (1 - Math.exp(-7 * dt));
      }
    } else p.sautOk = false;
    if (!p.jet && p.esq <= 0) p.vy -= GRAV * dt;
    if (T) {
      const u = Math.abs(p.x - T.x - 0.15) < 0.8;
      if (p.y < T.bas + 0.03 || (u && p.vy < 0)) p.vy = clamp((T.bas + 0.04 - p.y) * 10, -5, 6.5);
      if (p.vy > 0) p.ground = false;
      p.vz += ((T.z - p.z) * 7 - p.vz) * Math.min(1, dt * 14);
    }
    p.vy = Math.max(p.vy, -26);
    p.volT = p.ground ? p.volT + dt : 0;
    if (p.volT > 0.25) p.vol = Math.min(100, p.vol + RECUP * dt);
    for (const z of this.zones)
      if (z.y0 === 'puits' && z.id !== p.id && this.ennemi(this.J.get(z.id) || p, p)) {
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
      }
    if (p.tirePar) {
      const q = p.tirePar,
        dx = q.x - p.x,
        dy = q.y - p.y - 0.6,
        dz = q.z - p.z,
        m = H(dx, dy, dz);
      q.t -= dt;
      if (m < 1.7 || q.t <= 0) {
        p.tirePar = null;
        p.vy = Math.max(p.vy, 3);
      } else {
        p.vx = (dx / m) * 25;
        p.vy = (dy / m) * 25;
        p.vz = (dz / m) * 25;
      }
    }
    p.x += p.vx * dt;
    p.z += p.vz * dt;
    const ox = p.x,
      oz = p.z;
    const M = this.murs.filter((m) => {
      const q = this.J.get(m.id);
      return q && this.ennemi(q, p);
    });
    if (pousse(p, ray, haut, M)) {
      const dx = p.x - ox,
        dz = p.z - oz,
        m = H(dx, dz);
      if (m > 1e-5) {
        const n = (p.vx * dx + p.vz * dz) / m;
        if (n < 0) {
          p.vx -= (n * dx) / m;
          p.vz -= (n * dz) / m;
        }
      }
    }
    const [g, mat] = solSous(p.x, p.z, p.y, undefined, M),
      pl = plafondSur(p.x, p.z, p.y + haut * 0.6),
      y = p.y + p.vy * dt;
    const etait = p.ground;
    if (y <= g || (etait && p.vy <= 0 && p.y - g < MARCHE_BAS)) {
      if (!etait && p.vy < -5) this.fxp({ t: 'atterrit', id: p.id, x: p.x, y: g, z: p.z, f: -p.vy, m: mat });
      p.y = etait && g > p.y ? Math.min(g, p.y + 9 * dt) : g;
      p.vy = Math.max(0, p.vy);
      if (p.vy === 0) {
        p.ground = true;
        p.sur = mat;
      }
    } else {
      p.y = y;
      p.ground = false;
      if (p.y + haut > pl) {
        p.y = Math.max(g, pl - haut);
        p.vy = Math.min(0, p.vy);
      }
    }
  }
  // ---------------------------------------------------------------- un pas
  pas(dt) {
    this.t += dt;
    if (this.auth && this.etat === 'jeu' && this.t > this.duree) {
      const L = [...this.J.values()].sort((a, b) => this.score(b) - this.score(a));
      if (this.mode === 'cache') this.dit({ k: 'fin', g: 0 });
      else this.dit({ k: 'fin', g: this.mode === 'equipes' ? L[0].eq : L[0].id });
    }
    for (const p of this.J.values()) {
      for (const n of ['c1', 'c2', 'cf', 'esq', 'inv', 'renv', 'stun', 'fend', 'touche', 'gel'])
        if (p[n] > 0)
          p[n] -=
            dt *
            ((n === 'c1' || n === 'c2') && this.ter && this.lent(p) && this.dansTer(p)
              ? 0.5
              : (n === 'c1' || n === 'c2') && this.ter?.id === p.id
                ? 2
                : 1);
      p.t1 += dt;
      p.anT += dt;
      p.coupT += dt;
      if (p.arm > 0 && (p.arm -= dt) <= 0 && !p.mort) {
        this.fxp({ t: 'brisarm', id: p.id, x: p.x, y: p.y, z: p.z });
        if (this.auth)
          this.autour(p.x, p.y + 0.9, p.z, 3.8, (q, l) => {
            if (this.ennemi(p, q) && voit(p, q, 1) && this.blesse(q, 18, p.id, 'armure', { fort: 1 }))
              this.dit({ k: 'gel', id: q.id, t: 1.2 });
          });
      }
      if (p.bat > 0 && !p.mort && (p.bat -= dt) <= 0) this.bat(p);
      if (p.bond > 0 && !p.mort) {
        p.bond -= dt;
        if (p.bond < 2 && p.ground) {
          p.bond = 0;
          this.fxp({ t: 'ecrase', id: p.id, x: p.x, y: p.y, z: p.z });
          if (this.auth)
            this.autour(p.x, p.y + 0.6, p.z, 4.4, (q, l) => {
              if (this.ennemi(p, q) && voit(p, q, 1)) {
                const m = Math.max(0.5, H(q.x - p.x, q.z - p.z));
                if (this.blesse(q, 29 * (1 - (l / 4.8) * 0.5), p.id, 'bond', { fort: 1 }))
                  this.impulsion(q, ((q.x - p.x) / m) * 8, 8, ((q.z - p.z) / m) * 8);
              }
            });
        }
      }
      if (p.mort) {
        p.mort -= dt;
        if (this.auth && p.mort <= 0) {
          p.mort = 0;
          if (this.etat === 'jeu') {
            this.place(p);
            this.dit({ k: 'nait', id: p.id, x: p.x, y: p.y, z: p.z });
          } else p.mort = 1;
        } else if (p.mort <= 0) p.mort = 0.01;
        continue;
      }
      if (this.auth && this.etat === 'jeu' && this.mode !== 'cache' && this.ter?.id !== p.id)
        p.jauge = Math.min(100, p.jauge + 0.95 * (p.bot && !p.bot.humain ? p.bot.L.jauge : 1) * dt);
      if (p.own || this.auth) this.veut(p);
      if (p.own) this.bouge(p, dt);
      if (this.auth && p.fend > 0)
        for (const q of this.vivants())
          if (this.ennemi(p, q) && !p.fendu.has(q.id) && H(q.x - p.x, q.y - p.y, q.z - p.z) < 1.9) {
            p.fendu.add(q.id);
            if (this.blesse(q, 26, p.id, 'coupe', { fort: 1 })) p.c2 = Math.min(p.c2, 2.5);
          }
      if (this.auth && p.hp < p.max)
        for (let i = 0; i < this.piles.length; i++) {
          const b = this.piles[i];
          if (b.t <= 0 && H(b.x - p.x, b.z - p.z) < 1.1 && Math.abs(b.y - p.y) < 1.6)
            this.dit({ k: 'pile', id: p.id, i, hp: Math.min(p.max, p.hp + 40) });
        }
    }
    for (const b of this.piles) if (b.t > 0) b.t -= dt;
    for (const m of this.murs) m.t += dt;
    this.murs = this.murs.filter((m) => m.t < m.life && m.hp > 0);
    if (this.mode === 'cache') this.pasCache(dt);
    this.pasTirs(dt);
    this.pasTer(dt);
    this.pasZones(dt);
    for (const q of this.poles) q.t += dt;
    this.poles = this.poles.filter((q) => q.t < 6);
  }
  pasTirs(dt) {
    for (const t of this.tirs) {
      const T = TIRS[t.type],
        o = this.J.get(t.id);
      t.vie -= dt;
      if (T.g) t.vy -= T.g * dt;
      if (!o) {
        t.vie = 0;
        continue;
      }
      if (T.boum && t.vie <= 0) {
        this.boum(o, t);
        continue;
      }
      if (T.guide) {
        let b = null,
          bs = 0.22;
        for (const p of this.vivants())
          if (this.ennemi(o, p)) {
            const dx = p.x - t.x,
              dy = p.y + mi(p) - t.y,
              dz = p.z - t.z,
              l = H(dx, dy, dz),
              a = 1 - (dx * t.vx + dy * t.vy + dz * t.vz) / l / T.v;
            if (l < 16 && a < bs * 0.3) {
              bs = a / 0.3;
              b = [dx / l, dy / l, dz / l];
            }
          }
        if (b) {
          const k = T.guide * dt;
          t.vx += (b[0] * T.v - t.vx) * k;
          t.vy += (b[1] * T.v - t.vy) * k;
          t.vz += (b[2] * T.v - t.vz) * k;
        }
      }
      const dx = t.vx * dt,
        dy = t.vy * dt,
        dz = t.vz * dt,
        M = this.murs.filter((m) => m.id !== t.id && (this.mode !== 'equipes' || m.eq !== o.eq));
      let r = rayon(t.x, t.y, t.z, dx, dy, dz, M),
        f = r ? r.t : 1,
        cible = null;
      for (const p of this.vivants()) {
        if (!this.ennemi(o, p) || t.vus.has(p.id)) continue;
        const L = dx * dx + dy * dy + dz * dz,
          u = clamp(((p.x - t.x) * dx + (p.z - t.z) * dz) / (dx * dx + dz * dz + 1e-9), 0, 1),
          X = t.x + dx * u,
          Y = t.y + dy * u,
          Z = t.z + dz * u,
          R = (p.pl ? 0.4 : 0.5) + t.r * (this.auth ? 1 : 0.8),
          yy = clamp(Y, p.y + (p.pl ? 0.1 : 0.3), p.y + (p.pl ? 0.7 : 1.6));
        if (u <= f + 0.05 && H(X - p.x, Z - p.z) < R && Math.abs(Y - yy) < t.r + 0.15) {
          if (p.renv > 0 && t.type !== 'zenith') {
            if (this.auth) this.dit({ k: 'renvoi', id: p.id });
            t.id = p.id;
            t.vx *= -1;
            t.vy *= -1;
            t.vz *= -1;
            t.vie = T.vie;
            const m = Math.max(1, H(o.x - t.x, o.y + 1 - t.y, o.z - t.z));
            t.vx = ((o.x - t.x) / m) * T.v;
            t.vy = ((o.y + 1 - t.y) / m) * T.v;
            t.vz = ((o.z - t.z) / m) * T.v;
            cible = 'renvoi';
            break;
          }
          cible = p;
          f = Math.min(u, f);
          if (T.perce) {
            t.vus.add(p.id);
            this.blesse(p, t.d, t.id, t.type, { fort: 1 });
            this.impulsion(p, t.vx * 0.6, 5, t.vz * 0.6);
            cible = null;
            f = r ? r.t : 1;
          } else break;
        }
      }
      if (cible === 'renvoi') continue;
      t.x += dx * f;
      t.y += dy * f;
      t.z += dz * f;
      if (cible) {
        t.vie = 0;
        const j = t.type;
        if (T.boum) this.boum(o, t, cible);
        if (j === 'pole') this.colle(o, t, cible);
        if (j === 'poing') {
          if (this.blesse(cible, t.d, t.id, 'grappin')) this.impulsion(cible, 0, 4, 0);
          if (o.own) o.tirePar = { x: cible.x, y: cible.y + 0.6, z: cible.z, t: 0.7 };
        } else if (this.blesse(cible, t.d, t.id, j)) {
          if (T.gel) this.dit({ k: 'gel', id: cible.id, t: T.gel });
          if (j === 'arc') {
            let b = null,
              bs = 5;
            for (const p of this.vivants())
              if (p !== cible && this.ennemi(o, p)) {
                const l = H(p.x - cible.x, p.y - cible.y, p.z - cible.z);
                if (l < bs && voit(cible, p, 1)) {
                  bs = l;
                  b = p;
                }
              }
            if (b) {
              this.dit({
                k: 'arcs',
                a: [cible.x, cible.y + mi(cible), cible.z].map((v) => Math.round(v * 100) / 100),
                b: [b.x, b.y + mi(b), b.z].map((v) => Math.round(v * 100) / 100),
              });
              this.blesse(b, t.d * 0.55, t.id, j);
            }
          }
        }
        this.fxp({ t: 'impact', type: j, id: t.id, sur: cible.id, x: t.x, y: t.y, z: t.z, k: 'metal' });
      } else if (r && f === r.t && r.t <= 1) {
        if (t.reb > 0 && r.k !== 'bouclier') {
          t.reb--;
          const n = t.vx * r.nx + t.vy * r.ny + t.vz * r.nz;
          t.vx = (t.vx - 2 * n * r.nx) * 0.86;
          t.vy = (t.vy - 2 * n * r.ny) * 0.86;
          t.vz = (t.vz - 2 * n * r.nz) * 0.86;
          t.x += r.nx * 0.06;
          t.y += r.ny * 0.06;
          t.z += r.nz * 0.06;
          t.d *= 1.18;
          this.fxp({ t: 'rebond', x: t.x, y: t.y, z: t.z, k: r.k });
          continue;
        }
        if (T.perce) {
          if (t.vie > 0.12) t.vie = Math.min(t.vie, 0.12);
          t.x -= dx * 0.05;
          continue;
        }
        t.vie = 0;
        if (T.boum) this.boum(o, t);
        if (r.k === 'bouclier') {
          const m = M.find(
            (m) =>
              Math.abs((t.x - m.cx) * m.c - (t.z - m.cz) * m.s) < m.hx + 0.3 &&
              Math.abs((t.x - m.cx) * m.s + (t.z - m.cz) * m.c) < 0.8,
          );
          if (m) m.hp -= t.d;
        }
        if (t.type === 'pole') this.colle(o, t, null);
        if (t.type === 'poing' && o.own) o.tirePar = { x: t.x, y: t.y, z: t.z, t: 0.8 };
        this.fxp({
          t: 'impact',
          type: t.type,
          id: t.id,
          x: t.x,
          y: t.y,
          z: t.z,
          nx: r.nx,
          ny: r.ny,
          nz: r.nz,
          k: r.k,
          roul: t.roul,
        });
      }
    }
    this.tirs = this.tirs.filter((t) => t.vie > 0);
  }
  colle(o, t, sur) {
    const P = { id: o.id, c: t.c, sur: sur?.id ?? null, x: t.x, y: t.y, z: t.z, t: 0 };
    const a = this.poles.find((q) => q.id === o.id);
    this.fxp({ t: 'colle', c: t.c, x: t.x, y: t.y, z: t.z });
    if (!a) {
      this.poles.push(P);
      return;
    }
    this.poles.push(P);
    if (!this.auth) return;
    const pos = (q) => {
        const s = q.sur != null && this.J.get(q.sur);
        return s && !s.mort ? [s.x, s.y + mi(s), s.z] : [q.x, q.y, q.z];
      },
      A = pos(a),
      B = pos(P),
      va = (q, F, T2) => {
        const s = q.sur != null && this.J.get(q.sur);
        if (!s || s.mort) return;
        const d = [T2[0] - F[0], T2[1] - F[1], T2[2] - F[2]],
          m = Math.max(1, H(...d));
        if (this.blesse(s, a.sur != null && P.sur != null && a.sur !== P.sur ? 25 : 27, o.id, 'poles', { fort: 1 }))
          this.impulsion(s, (d[0] / m) * 23, (d[1] / m) * 20 + 3, (d[2] / m) * 23, 1);
      };
    if (a.sur === P.sur && P.sur != null) {
      const s = this.J.get(P.sur);
      if (s) {
        this.blesse(s, 20, o.id, 'poles');
        this.impulsion(s, 0, 8, 0);
      }
    } else {
      va(a, A, B);
      va(P, B, A);
    }
    this.dit({ k: 'joint', id: o.id, a: A, b: B });
  }
}
const MARCHE_BAS = 0.45;
