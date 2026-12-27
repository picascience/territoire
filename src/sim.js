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
import { PERSOS, ORDRE, ACTIONS, TIRS, ZONES, RECUS } from './robots/index.js';
import { NEUTRE, REGLES, calcule } from './cartes.js';
import { etatInitial, pasAssaut, aTerre, butinDe, arrive, MESSAGES as M_ASSAUT } from './assaut.js';
import { pasModes, mue, melange, MESSAGES as M_MODES } from './modes.js';
import { H, clamp, dir, rng } from './robots/commun.js';
export { dir, rng };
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
const RECUS2 = { ...M_ASSAUT, ...M_MODES }; // messages des modes
export const videEntree = () => ({
  mx: 0,
  my: 0,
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
        niv: 1,
        regles: [], // règles folles en cours
        butin: [],
        caisses: [],
        col: null, // cercle de la Zone
      },
      o,
    );
    this.regles0 = this.regles;
    this.avecCaisses = ['solo', 'equipes', 'mue', 'zone', 'assaut'].includes(this.mode) && o.caisses !== 0;
    if (this.mode === 'assaut') {
      this.as = o.as || etatInitial(this);
      this.but = this.duree = 1e9;
      this.piles = this.piles.slice(0, 4);
      this.arrive = (...a) => arrive(this, ...a);
    }
    if (this.mode === 'mue') this.suite ??= melange(this.rnd);
    if (this.mode === 'course') {
      this.piles = [];
      this.duree = 1e9;
    }
    if (this.mode === 'cache') {
      this.piles = [];
      this.duree = PREP + CACHE;
    }
  }
  /** deux camps : on ne se blesse pas entre soi */
  get camps() {
    return this.mode === 'equipes' || this.mode === 'assaut' || this.mode === 'cache' || !!this.eqs;
  }
  get grav() {
    let g = GRAV;
    for (const k of this.regles) g *= REGLES[k]?.r?.grav || 1;
    return g;
  }
  get prep() {
    return this.mode === 'cache' && this.t < PREP;
  }
  ajoute(id, kind, nom, o = {}) {
    const P = PERSOS[kind] || PERSOS[ORDRE[0]];
    const p = {
      id,
      kind: PERSOS[kind] ? kind : ORDRE[0],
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
      st: NEUTRE,
      ech: 1,
      co: 0, // série en cours
      coT: 0,
      ...o,
    };
    p.role = p.eq;
    calcule(this, p);
    p.hp = p.max;
    this.J.set(id, p);
    if (p.en) {
      this.pose(p, ...p.en);
      p.inv = p.boss ? 1.2 : 0.25;
    } else this.place(p);
    return p;
  }
  ennemi(a, b) {
    return a !== b && (!this.camps || a.eq !== b.eq);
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
      p.mort = p.foe ? 0.9 : 3;
      p.d++;
      p.feuT = p.co = 0;
      p.mal = (p.mal || 0) + 1;
      p.bat = 0;
      p.hp = 0;
      p.serie = 0;
      this.poles = this.poles.filter((q) => q.sur !== p.id);
      const q = this.J.get(e.de);
      if (q && q !== p) {
        q.k++;
        q.serie++;
        q.co = q.coT > 0 ? q.co + 1 : 1;
        q.coT = 4.5;
        if (this.as && p.foe) {
          const v = p.boss ? 500 : p.copie ? 90 : PERSOS[p.kind].pts || 10;
          this.as.pts += Math.round(v * (1 + Math.min(30, q.co - 1) * 0.1));
        }
        if (this.mode === 'mue') mue(this, q);
        q.mal = Math.max(0, (q.mal || 0) - 2);
      }
      this.fxp({ t: 'mort', id: e.id, de: e.de, src: e.s, te: e.te, co: q?.co, x: p.x, y: p.y, z: p.z });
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
        len: T_TER + p.st.terl,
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
    } else if (e.k === 'pv' && p) p.hp = e.hp;
    else if (e.k === 'soin' && p) {
      p.hp = e.hp;
      this.fxp({ t: 'soin', id: e.id, x: p.x, y: p.y, z: p.z });
    } else if (e.k === 'renvoi') {
      this.fxp({ t: 'renvoi', id: e.id });
    } else if (e.k === 'gel' && p) {
      p.gel = Math.max(p.gel, e.t);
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
    } else if (e.k === 'feu' && p) p.feuT = e.t;
    else if (e.k === 'bouc' && p) {
      p.bouT = 14 / Math.max(1, p.st.bouc);
      this.fxp({ t: 'bouc', id: e.id });
    } else if (RECUS[e.k]) RECUS[e.k](this, e);
    else if (RECUS2[e.k]) RECUS2[e.k](this, e);
    else if (e.k === 'fin') {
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
    // cartes de celui qui frappe : le tir (base) et les techniques ne grandissent pas pareil
    const st = q && q !== p ? q.st : NEUTRE,
      base = !o.sec && (o.base ?? this.cours?.base);
    let crit = 0;
    if (!o.sec) {
      d *= st.dgt * (base ? st.base : s === 'mouchette' ? st.moud : st.tech);
      d *= (1 + Math.min(30, q?.co || 0) * st.suite) * (1 + (q ? st.rage * (1 - q.hp / q.max) : 0));
      if (st.zero && p.gel > 0) d *= 1 + st.zero;
      if (base && st.crit && this.rnd() < st.crit) {
        d *= st.critk;
        crit = 1;
      }
    }
    d *= p.st.recu;
    const enc = PERSOS[p.kind].encaisse;
    if (enc) d = enc(this, p, d, q, base);
    if (this.ter?.id === p.id) d *= 0.55;
    if (p.arm > 0) d *= 0.3;
    if (p.st.bouc && !(p.bouT > 0) && d > 1) {
      this.dit({ k: 'bouc', id: p.id });
      if (p.st.fort) this.forteresse(p);
      return false;
    }
    d = Math.round(d * 10) / 10;
    let hp = Math.max(0, p.hp - d);
    if (st.exec && hp > 0 && hp < p.max * (p.boss ? 0.05 : st.exec)) hp = 0;
    const vrai = p.hp - hp;
    this.dit({ k: 'hit', id: p.id, de, d, hp, s, f: crit ? 2 : o.fort ? 1 : 0 });
    if (q) {
      q.jauge =
        this.ter?.id === q.id
          ? 0
          : Math.min(
              100,
              q.jauge + Math.min(d, vrai) * 0.34 * st.jauge * (this.as ? 0.42 : 1) * (B && !B.humain ? B.L.jauge : 1),
            );
    }
    if (this.ter?.id !== p.id) p.jauge = Math.min(100, p.jauge + d * 0.2);
    if (this.ter && this.ter.id === p.id) {
      this.ter.pris += d;
      if (this.ter.pris >= Math.max(60, p.boss ? p.max * 0.12 : 0)) this.dit({ k: 'terfin', c: 1 });
    }
    if (hp <= 0) {
      this.tue(p, q, s, !o.sec && !base && s !== 'mouchette');
      const m = this.score(q);
      if (m >= this.but && this.etat === 'jeu') this.dit({ k: 'fin', g: this.camps ? q.eq : q.id });
    }
    if (q && q !== p && !o.sec) this.effets(p, q, d, base, crit, hp <= 0);
    return true;
  }
  /** démonte un robot, et ce que cela déclenche (hôte) */
  tue(p, q, s, tech) {
    if (p.mort) return;
    this.dit({ k: 'mort', id: p.id, de: q ? q.id : p.id, s, te: tech ? 1 : 0 });
    if (this.as && p.foe) butinDe(this, p, q);
    PERSOS[p.kind].meurt?.(this, p, q, s);
    if (!q || q === p || q.mort) return;
    const st = q.st;
    if (st.vamp) this.dit({ k: 'soin', id: q.id, hp: Math.min(q.max, q.hp + st.vamp) });
    if (st.reset && this.rnd() < st.reset) {
      if (q.c1 > q.c2) q.c1 = 0;
      else q.c2 = 0;
    }
    if (st.mort) {
      this.dit({ k: 'ecl', x: arr(p.x), y: arr(p.y + 0.7), z: arr(p.z), r: 3 });
      this.autour(p.x, p.y + mi(p), p.z, 3, (r) => {
        if (r !== p && this.ennemi(q, r)) this.blesse(r, st.mort, q.id, 'boum', { sec: 1 });
      });
    }
  }
  /** ce que les cartes ajoutent à un coup réussi (hôte). mort : la cible vient de tomber */
  effets(p, q, d, base, crit, mort) {
    const st = q.st;
    // pointes : seulement contre qui frappe de près
    if (p.st.epine && !p.mort && H(q.x - p.x, q.y - p.y, q.z - p.z) < 3 + (q.ech || 1))
      this.blesse(q, p.st.epine, p.id, 'epine', { sec: 1 });
    if (!base) return;
    if (st.expl) {
      this.dit({ k: 'ecl', x: arr(p.x), y: arr(p.y + mi(p)), z: arr(p.z), r: 1.9, c: st.volcan ? 2 : 1 });
      this.autour(p.x, p.y + mi(p), p.z, 2.5, (r) => {
        if (r === p || !this.ennemi(q, r)) return;
        this.blesse(r, d * st.expl, q.id, 'eclats', { sec: 1 });
        if (st.volcan) this.brule(r, q);
      });
    }
    if (st.arc && (crit || !st.orage || this.rnd() < 0.5)) {
      const L = this.vivants()
        .filter((r) => r !== p && this.ennemi(q, r) && H(r.x - p.x, r.y - p.y, r.z - p.z) < 5.5)
        .slice(0, st.arc);
      if (L.length) {
        this.dit({ k: 'lien', c: '#8fd8ff', L: [p, ...L].map((r) => [arr(r.x), arr(r.y + mi(r)), arr(r.z)]) });
        for (const r of L) this.blesse(r, d * 0.35, q.id, 'arcs', { sec: 1 });
      }
    }
    if (mort) return;
    if (st.feu) this.brule(p, q);
    if (st.gel && !(p.gel > 0.3)) this.dit({ k: 'gel', id: p.id, t: st.gel });
  }
  brule(p, q) {
    if (p.mort) return;
    p.feuD = Math.max(p.feuT > 0 ? p.feuD || 0 : 0, q.st.feu);
    p.feuDe = q.id;
    if (!(p.feuT > 1.6)) this.dit({ k: 'feu', id: p.id, t: 3 });
  }
  /** onde de choc d'une carte autour d'un robot (hôte) */
  choc(p, r, d, s, pousse = 9) {
    this.autour(p.x, p.y + mi(p), p.z, r, (q, l) => {
      if (!this.ennemi(p, q)) return;
      this.blesse(q, d * (1 - (l / (r + 0.5)) * 0.35), p.id, s, { sec: 1 });
      const m = Math.max(0.6, H(q.x - p.x, q.z - p.z));
      this.impulsion(q, ((q.x - p.x) / m) * pousse, 4, ((q.z - p.z) / m) * pousse);
    });
  }
  forteresse(p) {
    this.dit({ k: 'ecl', x: arr(p.x), y: arr(p.y + 0.9), z: arr(p.z), r: 4.5, c: 3 });
    this.choc(p, 4.5, 40, 'fort', 14);
    this.dit({ k: 'soin', id: p.id, hp: Math.min(p.max, p.hp + 15) });
  }
  score(q) {
    if (!q) return 0;
    const n = (p) => (this.mode === 'zone' ? p.pts || 0 : p.k);
    return this.camps ? [...this.J.values()].filter((p) => p.eq === q.eq).reduce((s, p) => s + n(p), 0) : n(q);
  }
  impulsion(p, x, y, z, set = 0) {
    if (!this.auth || p.mort) return;
    const m = H(x, y, z),
      k = (m > 24 ? 24 / m : 1) * (set ? 1 : p.boss ? 0.2 : PERSOS[p.kind].masse || 1),
      R = (v) => Math.round(v * k * 100) / 100;
    this.dit({ k: 'imp', id: p.id, x: R(x), y: R(y), z: R(z), set });
  }
  autour(x, y, z, r, f, sauf) {
    for (const p of this.vivants())
      if (p !== sauf) {
        const d = H(p.x - x, p.y + mi(p) - y, p.z - z);
        if (d < r + 0.4 * (p.ech || 1)) f(p, d);
      }
  }
  // ---------------------------------------------------------------- actions
  veut(p) {
    // lit l'entrée d'un joueur et déclenche ses actions
    const i = p.inp,
      v = p.vu,
      P = PERSOS[p.kind],
      lent = this.ter && this.dansTer(p) && this.lent(p);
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
    if (e && p.esq <= 0 && (p.vol >= coutEsq(p) || !p.own)) this.agit(p, 'esquive');
    if (this.ouvre()) return;
    const c1 = p.c1,
      c2 = p.c2;
    if (a && P.a1 && p.c1 <= g) {
      if (P.a1.joue) P.a1.joue(this, p);
      else {
        p.c1 = P.a1.cd;
        this.agit(p, P.a1.i);
      }
      p.t1 = 0;
    }
    if (b && P.a2 && p.c2 <= g) {
      if (P.a2.joue) P.a2.joue(this, p);
      else {
        p.c2 = P.a2.cd;
        this.agit(p, P.a2.i);
      }
    }
    // carte Écho : la technique qui vient de partir repart un peu après
    if (this.auth && p.st.echo && (p.c1 > c1 + 1 || p.c2 > c2 + 1) && this.rnd() < p.st.echo)
      p.echo = { a: p.an, t: 0.5 };
    if (t && this.auth && P.ter && p.jauge >= 100) this.territoire(p);
    if (pf && P.tir.rythme && p.coupT < P.tir.rythme.max) {
      p.cf = P.tir.cad / p.st.cad;
      p.coupT = 0;
      this.agit(p, P.tir.rythme.parfait);
    } else if (i.tir && p.cf <= g * 0.3) {
      p.cf = (P.tir.cad / p.st.cad) * (lent ? lent.cadence : 1);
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
      o = [d.x, d.y + (d.l ? 0.56 : 1.5) * (p.ech || 1), d.z],
      r = rayon(...o, dx * max, dy * max, dz * max),
      t = (r ? r.t : 1) * max - 0.1;
    return { x: o[0] + dx * t, y: o[1] + dy * t, z: o[2] + dz * t, r };
  }
  /** o : dw, dq écarts de visée ; lat, dy décalage du départ ; roul, c propres au tir */
  tire(p, type, d, o = {}) {
    const T = TIRS[type],
      [dx, dy, dz] = dir(d.w + (o.dw || 0), d.q + (o.dq || 0)),
      c = Math.cos(d.w),
      s = Math.sin(d.w),
      L = o.lat ?? 0.28;
    let x = d.x + c * L + dx * 0.5,
      hm = (d.l ? 0.46 : 1.36) * (p.ech || 1),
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
    // cartes du tireur, sur son tir seulement
    if (this.enTir) {
      t.base = 1;
      t.g = p.st.gros;
      t.r *= 1 + (p.st.gros - 1) * 0.8;
      t.reb += p.st.reb;
      t.perce = T.explose ? 0 : p.st.perce;
    }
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
      if (p.own) p.vol = Math.max(0, p.vol - coutEsq(p));
      if (p.st.esq && this.auth) {
        this.dit({ k: 'ecl', x: arr(p.x), y: arr(p.y + 0.8), z: arr(p.z), r: 3, c: 1 });
        this.choc(p, 3, p.st.esq, 'ondesq');
      }
      return fx({ dx: d.dx, dz: d.dz });
    }
    if (a === 'tir') {
      p.main = !p.main;
      const t = PERSOS[p.kind].tir,
        n0 = this.tirs.length;
      this.enTir = 1;
      this.cours = { base: 1 };
      if (t.lance) t.lance(this, p, d, R);
      else this.tire(p, t.projectile, d, { lat: p.main ? 0.3 : -0.3 });
      this.enTir = 0;
      this.cours = null;
      // tir en éventail : copies du même tir, écartées de chaque côté
      if (p.st.multi)
        for (const q of this.tirs.slice(n0))
          for (let i = 0; i < p.st.multi; i++) {
            const a = 0.085 * (1 + (i >> 1)) * (i % 2 ? -1 : 1),
              c = Math.cos(a),
              s = Math.sin(a);
            this.tirs.push({
              ...q,
              n: this.nid++,
              vus: new Set(),
              vx: q.vx * c + q.vz * s,
              vz: -q.vx * s + q.vz * c,
              d: q.d * 0.6,
            });
          }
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
    const A = ACTIONS[a];
    if (A?.faire) fx(A.faire(this, p, d));
  }
  // ---------------------------------------------------------------- territoires
  dansTer(p) {
    const T = this.ter;
    return T && T.t > T_OUV * 0.7 && H(p.x - T.x, p.z - T.z) < T.r;
  }
  /** ce que subit un robot pris dans un territoire qui ralentit (Karim), sinon false */
  lent(p) {
    const T = this.ter,
      l = T && PERSOS[T.kind].ter.lent;
    if (!l) return false;
    const o = this.J.get(T.id);
    return !!o && this.ennemi(o, p) && l;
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
      ...PERSOS[p.kind].ter.prepare?.(this, p),
    });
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
    PERSOS[T.kind].ter.pas(this, T, cib, (z) => this.dit({ k: 'zone', z: { id: o.id, ter: 1, ...z } }));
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
      if (z.suit && t0 < tel) {
        z.x = o.x;
        z.y = o.y;
        z.z = o.z;
      }
      const touche = (p, f) => this.blesse(p, z.d, z.id, (z.ter ? 'T' : '') + z.y0, { esquivable: 1, fort: f });
      const Z = ZONES[z.y0];
      if (!Z) continue;
      if (Z.pas) Z.pas(this, z, o, dt, touche);
      else if (z.tick) {
        // zone qui blesse à intervalles
        if (z.t < tel) continue;
        z.k = (z.k || 0) - dt;
        if (z.k <= 0) {
          z.k = z.tick;
          for (const p of this.vivants())
            if (this.ennemi(o, p) && H(p.x - z.x, p.z - z.z) < z.r + 0.3 && Z.dedans(this, z, p)) {
              this.blesse(p, z.d, z.id, z.y0);
              Z.tick?.(this, p);
            }
        }
      } else if (au)
        // zone qui frappe une fois, à la fin de l'annonce
        for (const p of this.vivants())
          if (this.ennemi(o, p) && (Z.partout || this.dansTer(p)))
            Z.frappe(this, z, p, H(p.x - z.x, p.z - z.z), touche);
    }
    this.zones = this.zones.filter((z) => z.t < z.life);
    if (this.auth)
      for (const p of this.J.values()) if (p.chute > 0 && (p.chute -= dt) <= 0) this.impulsion(p, 0, -20, 0, 1);
  }
  aciel(p) {
    return plafondSur(p.x, p.z, p.y + 1.5) > p.y + 4 || plafondSur(p.x, p.z, p.y + 1.5) >= SALLE.h;
  }
  // ---------------------------------------------------------------- déplacement
  /** machines volantes : elles vont où elles veulent, sans gravité */
  vole(p, dt) {
    const i = p.inp,
      v = VIT * PERSOS[p.kind].vit * p.st.vit * (p.gel > 0 ? 0.5 : 1) * (p.stun > 0 || this.etat !== 'jeu' ? 0 : 1),
      c = Math.cos(i.yaw),
      s = Math.sin(i.yaw),
      k = 1 - Math.exp(-(p.libre > 0 ? 1 : 3.2) * dt);
    p.libre = Math.max(0, (p.libre || 0) - dt);
    p.vx += ((i.mx * c + i.mz * s) * v - p.vx) * k;
    p.vz += ((-i.mx * s + i.mz * c) * v - p.vz) * k;
    p.vy += (i.my * v - p.vy) * k;
    for (const z of this.zones)
      if (ZONES[z.y0]?.bouge && z.id !== p.id && this.ennemi(this.J.get(z.id) || p, p))
        ZONES[z.y0].bouge(this, z, p, dt);
    p.x += p.vx * dt;
    p.z += p.vz * dt;
    p.y += p.vy * dt;
    const h = HAUT * p.ech;
    pousse(p, RAYON * p.ech, h);
    const g = solSous(p.x, p.z, p.y + 0.3)[0] + 0.25;
    if (p.y < g) {
      p.y = g;
      p.vy = Math.max(0, p.vy);
    }
    p.y = Math.min(p.y, plafondSur(p.x, p.z, p.y + h * 0.4) - h);
    if (p.y < 0) p.y = 0.25;
    p.ground = false;
  }
  bouge(p, dt) {
    if (PERSOS[p.kind].vole) return this.vole(p, dt);
    const i = p.inp,
      P = PERSOS[p.kind],
      ec = Math.min(p.ech, 1.15), // un géant garde un corps qui passe partout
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
    const lent = this.ter && this.dansTer(p) && this.lent(p),
      v =
        VIT *
        P.vit *
        p.st.vit *
        (lent ? lent.vitesse : 1) *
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
    for (const q of p.boss ? [] : TIROIRS) {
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
    p.pl = !!(i.pl || T || plafondSur(p.x, p.z, p.y + 0.3) < p.y + HAUT * ec + 0.02);
    const haut = (p.pl ? HPLI : HAUT) * ec,
      ray = (p.pl ? RPLI : RAYON) * ec;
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
        p.vol = Math.max(0, p.vol - (CONSO / p.st.vol) * (lent ? lent.vol : 1) * dt);
        p.vy += (JET - p.vy) * (1 - Math.exp(-7 * dt));
      }
    } else p.sautOk = false;
    if (!p.jet && p.esq <= 0) p.vy -= this.grav * dt;
    if (T) {
      const u = Math.abs(p.x - T.x - 0.15) < 0.8;
      if (p.y < T.bas + 0.03 || (u && p.vy < 0)) p.vy = clamp((T.bas + 0.04 - p.y) * 10, -5, 6.5);
      if (p.vy > 0) p.ground = false;
      p.vz += ((T.z - p.z) * 7 - p.vz) * Math.min(1, dt * 14);
    }
    p.vy = Math.max(p.vy, -26);
    p.volT = p.ground ? p.volT + dt : 0;
    if (p.volT > 0.25) p.vol = Math.min(100, p.vol + RECUP * (0.5 + p.st.vol * 0.5) * dt);
    for (const z of this.zones)
      if (ZONES[z.y0]?.bouge && z.id !== p.id && this.ennemi(this.J.get(z.id) || p, p))
        ZONES[z.y0].bouge(this, z, p, dt);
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
      else this.dit({ k: 'fin', g: this.camps ? L[0].eq : L[0].id });
    }
    for (const p of this.J.values()) {
      const P = PERSOS[p.kind],
        lent = this.ter && this.dansTer(p) && this.lent(p),
        tech = (lent ? lent.recharge : this.ter?.id === p.id ? 2 : 1) * p.st.rech;
      for (const n of ['c1', 'c2', 'cf', 'esq', 'inv', 'renv', 'stun', 'fend', 'touche', 'gel', 'coT', 'bouT'])
        if (p[n] > 0) p[n] -= dt * (n === 'c1' || n === 'c2' ? tech : 1);
      p.t1 += dt;
      p.anT += dt;
      p.coupT += dt;
      if (p.coT <= 0) p.co = 0;
      P.pas?.(this, p, dt);
      this.pasCartes(p, dt);
      if (p.mort) {
        p.mort -= dt;
        if (p.foe) {
          if (p.mort <= 0) this.J.delete(p.id);
          continue;
        }
        if (this.auth && p.mort <= 0 && this.as) {
          if (p.hors) p.mort = 0.6;
          else aTerre(this, p);
        } else if (this.auth && p.mort <= 0) {
          p.mort = 0;
          if (this.etat === 'jeu') {
            this.place(p);
            this.dit({ k: 'nait', id: p.id, x: p.x, y: p.y, z: p.z });
          } else p.mort = 1;
        } else if (p.mort <= 0) p.mort = 0.01;
        continue;
      }
      if (this.auth && this.etat === 'jeu' && this.mode !== 'cache' && this.ter?.id !== p.id)
        p.jauge = Math.min(
          100,
          p.jauge + (this.as ? 0.45 : 0.95) * p.st.jauge * (p.bot && !p.bot.humain ? p.bot.L.jauge : 1) * dt,
        );
      if (p.own || this.auth) this.veut(p);
      if (p.own) this.bouge(p, dt);
      P.apres?.(this, p);
      if (this.auth && p.hp < p.max && !p.foe)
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
    if (this.as) pasAssaut(this, dt);
    pasModes(this, dt);
    this.pasTirs(dt);
    this.pasTer(dt);
    this.pasZones(dt);
    for (const q of this.poles) q.t += dt;
    this.poles = this.poles.filter((q) => q.t < 6);
  }
  /** cartes qui agissent avec le temps : feu, autoréparation, écho, atterrissage */
  pasCartes(p, dt) {
    if (p.feuT > 0) {
      p.feuT -= dt;
      if (this.auth && !p.mort && (p.feuN = (p.feuN || 0) - dt) <= 0) {
        p.feuN = 0.5;
        this.blesse(p, (p.feuD || 5) * 0.5, p.feuDe, 'feu', { sec: 1 });
      }
    }
    if (p.mort || !this.auth || this.etat !== 'jeu') return;
    const st = p.st;
    if (st.regen && p.hp < p.max && (p.regT = (p.regT || 0) + dt) > 1) {
      p.regT = 0;
      this.dit({ k: 'pv', id: p.id, hp: Math.min(p.max, p.hp + st.regen) });
    }
    if (p.echo && (p.echo.t -= dt) <= 0) {
      const a = p.echo.a;
      p.echo = null;
      if (ACTIONS[a]) this.agit(p, a, { force: 1, c: 0 });
    }
    if (st.chute || p.boss) {
      if (!p.ground) p.haut = Math.max(p.haut ?? p.y, p.y);
      else if (p.haut !== undefined) {
        const h = p.haut - p.y;
        p.haut = undefined;
        if (h > 1.3) {
          const r = Math.min(7, 2.6 + h * 0.35) * (p.boss ? 1.1 : 1),
            d = p.boss ? 9 : st.chute * (9 + Math.min(14, h) * 5);
          this.dit({ k: 'ecl', x: arr(p.x), y: arr(p.y + 0.2), z: arr(p.z), r, c: 4 });
          this.choc(p, r, d, 'chute');
          if (st.meteore) this.dit({ k: 'soin', id: p.id, hp: Math.min(p.max, p.hp + 6) });
        }
      }
    }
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
      if (T.explose && t.vie <= 0) {
        T.explose(this, o, t);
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
        M = this.murs.filter((m) => m.id !== t.id && (!this.camps || m.eq !== o.eq));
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
          e = p.ech || 1,
          R = (p.pl ? 0.4 : 0.5) * Math.max(0.75, e) + t.r * (this.auth ? 1 : 0.8),
          yy = clamp(Y, p.y + (p.pl ? 0.1 : 0.3) * e, p.y + (p.pl ? 0.7 : 1.6) * e);
        if (u <= f + 0.05 && H(X - p.x, Z - p.z) < R && Math.abs(Y - yy) < t.r + 0.15) {
          if (p.renv > 0 && !T.tenace) {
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
            this.blesse(p, t.d, t.id, t.type, { fort: 1, base: t.base });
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
        const j = t.type;
        if (t.perce > 0) {
          t.perce--;
          t.vus.add(cible.id);
        } else t.vie = 0;
        this.cours = t;
        T.explose?.(this, o, t, cible);
        T.contact?.(this, o, t, cible);
        if (T.frappe) T.frappe(this, o, t, cible);
        else if (this.blesse(cible, t.d, t.id, j)) {
          if (T.gel) this.dit({ k: 'gel', id: cible.id, t: T.gel });
          T.apres?.(this, o, t, cible);
        }
        this.cours = null;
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
        T.explose?.(this, o, t);
        if (r.k === 'bouclier') {
          const m = M.find(
            (m) =>
              Math.abs((t.x - m.cx) * m.c - (t.z - m.cz) * m.s) < m.hx + 0.3 &&
              Math.abs((t.x - m.cx) * m.s + (t.z - m.cz) * m.c) < 0.8,
          );
          if (m) m.hp -= t.d;
        }
        T.contact?.(this, o, t, null);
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
}
const MARCHE_BAS = 0.45,
  arr = (v) => Math.round(v * 100) / 100,
  coutEsq = (p) => (p.st.esqg ? 0 : COUT_ESQ / (0.5 + p.st.vol * 0.5));
