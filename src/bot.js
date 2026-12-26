// Robots adverses : chemin calculé dans la chambre (marche, vol, chute, passages bas), visée imparfaite, cache-cache.
import {
  HAUT,
  RAYON,
  HPLI,
  RPLI,
  SALLE,
  SOLIDES,
  TIROIRS,
  dansTiroir,
  couette,
  solSous,
  plafondSur,
  pousse,
  voit,
  yeux,
  mi,
  auNoir,
} from './arene.js';
import { presCourbe, posBallon } from './sim.js';
const H = Math.hypot,
  PAS = 1.5;
let N = null;
const libre = (x, y, z, pl) => {
  const q = { x, y: y + 0.02, z };
  pousse(q, pl ? RPLI : RAYON, pl ? HPLI : HAUT);
  return H(q.x - x, q.z - z) < 0.03;
};
/** points de passage ; pl : on n'y tient que replié ; T : dans un tiroir */
export function graphe() {
  if (N) return N;
  N = [];
  const G = new Map(),
    nx = Math.floor(SALLE.x / PAS),
    nz = Math.floor(SALLE.z / PAS);
  for (let i = -nx; i <= nx; i++)
    for (let j = -nz; j <= nz; j++) {
      const x = i * PAS,
        z = j * PAS,
        hs = new Set([0]);
      const c = couette(x, z);
      if (c) hs.add(c);
      for (const s of SOLIDES) hs.add(s.y1);
      const l = [];
      for (const h of hs) {
        if (Math.abs(solSous(x, z, h, RAYON * 0.6)[0] - h) > 0.02 || h > SALLE.h - 3) continue;
        const pf = plafondSur(x, z, h + 0.1),
          pl = pf < h + HAUT + 0.1 || !libre(x, h, z);
        if (pl && (pf < h + HPLI + 0.04 || !libre(x, h, z, 1))) continue;
        const n = { i: N.length, x, y: h, z, pl, v: [] };
        if (dansTiroir(n)) n.T = TIROIRS.findLast((t) => t.fond < h + 0.3);
        N.push(n);
        l.push(n);
      }
      G.set(i + ',' + j, l);
    }
  const seg = (a, b, y) => {
    const d = H(b.x - a.x, b.z - a.z),
      m = Math.ceil(d / 0.4),
      pl = a.pl || b.pl;
    for (let k = 1; k < m; k++)
      if (!libre(a.x + ((b.x - a.x) * k) / m, y, a.z + ((b.z - a.z) * k) / m, pl)) return false;
    return true;
  };
  const col = (n, y, pl) => plafondSur(n.x, n.z, n.y + 0.1) >= y + (pl ? HPLI : HAUT) + 0.1;
  for (let i = -nx; i <= nx; i++)
    for (let j = -nz; j <= nz; j++)
      for (const a of G.get(i + ',' + j))
        for (let di = -1; di <= 1; di++)
          for (let dj = -1; dj <= 1; dj++)
            if (di || dj)
              for (const b of G.get(i + di + ',' + (j + dj)) || []) {
                const dy = b.y - a.y,
                  d = H(di, dj) * PAS,
                  pl = a.pl || b.pl;
                if (a.T !== b.T) continue;
                if (Math.abs(dy) < 0.5) {
                  if (seg(a, b, Math.max(a.y, b.y))) a.v.push([b.i, d + (pl ? 1 : 0)]);
                } else if (dy > 0) {
                  if (dy < 11 && col(a, b.y + 0.3, pl) && seg(a, b, b.y + 0.3)) a.v.push([b.i, d + dy * 1.3]);
                } else if (col(b, a.y, pl) && seg(a, b, a.y + 0.1)) a.v.push([b.i, d - dy * 0.4]);
              }
  // encoches des tiroirs : du sol devant le caisson jusqu'à l'intérieur, et retour
  for (const T of TIROIRS) {
    const de = N.filter(
        (n) => n.T === T && seg({ x: T.x - 0.9, z: T.z }, { x: n.x, z: n.z, pl: 1 }, T.bas + 0.02),
      ).sort((a, b) => a.x - b.x)[0],
      hors = N.filter(
        (n) => !n.pl && n.x < T.x - 0.5 && n.x > T.x - 2.6 && Math.abs(n.z - T.z) < 0.9 && n.y < T.bas + 1,
      ).sort((a, b) => b.x - a.x)[0];
    if (de && hors) {
      hors.v.push([de.i, 3 + T.bas]);
      de.v.push([hors.i, 3]);
      for (const n of N)
        if (n.T === T && n !== de && Math.abs(n.z - de.z) < 0.1 && n.x - de.x < 2 && n.y < de.y - 1) {
          n.v.push([de.i, 4]);
          de.v.push([n.i, 2]);
        }
    }
  }
  return N;
}
const pres = (p) => {
  let b = null,
    bs = 1e9;
  for (const n of graphe()) {
    const d = H(n.x - p.x, (n.y - p.y) * 2.2, n.z - p.z) + ((n.T && !dansTiroir(p)) || (!n.T && dansTiroir(p)) ? 6 : 0);
    if (d < bs) {
      bs = d;
      b = n;
    }
  }
  return b;
};
export function chemin(a, b) {
  const g = graphe(),
    D = new Float64Array(g.length).fill(1e9),
    P = new Int32Array(g.length).fill(-1),
    F = new Uint8Array(g.length),
    O = [a.i];
  D[a.i] = 0;
  while (O.length) {
    let k = 0,
      m = 1e9;
    for (let i = 0; i < O.length; i++) {
      const n = g[O[i]],
        f = D[n.i] + H(n.x - b.x, n.y - b.y, n.z - b.z);
      if (f < m) {
        m = f;
        k = i;
      }
    }
    const c = O[k];
    O[k] = O[O.length - 1];
    O.pop();
    if (F[c]) continue;
    F[c] = 1;
    if (c === b.i) break;
    for (const [v, w] of g[c].v)
      if (D[c] + w < D[v]) {
        D[v] = D[c] + w;
        P[v] = c;
        O.push(v);
      }
  }
  if (P[b.i] < 0) return [];
  const r = [];
  for (let c = b.i; c >= 0; c = P[c]) r.unshift(g[c]);
  return r;
}
// niveaux 0 à 3, Tranquille à Redoutable. err : erreur de visée, rot : vitesse de rotation, reac : réaction, tech et esq : audace,
// dgt : force des coups, doux : cadeau maximal à un joueur qui perd, jauge : vitesse du territoire, raf : [tire, souffle] en s, jet : robots qui tirent en même temps sur un joueur
export const NIV = [
  { err: 0.18, rot: 2.8, reac: 0.9, tech: 0.18, esq: 0.05, dgt: 0.55, doux: 0.4, jauge: 0.45, raf: [1, 1.1], jet: 1 },
  { err: 0.11, rot: 4, reac: 0.55, tech: 0.4, esq: 0.16, dgt: 0.75, doux: 0.3, jauge: 0.75, raf: [1.4, 0.7], jet: 2 },
  { err: 0.08, rot: 5.4, reac: 0.38, tech: 0.65, esq: 0.32, dgt: 0.88, doux: 0.2, jauge: 0.9, raf: [2.2, 0.4], jet: 2 },
  { err: 0.03, rot: 10, reac: 0.15, tech: 1.1, esq: 0.8, dgt: 1, doux: 0, jauge: 1, raf: null, jet: 9 },
];
const VTIR = { karim: 62, sied: 74, pole: 52, givre: 52, bobine: 92, ressort: 40, dylan: 50, vatsan: 60, lucas: 43 };
export class Bot {
  constructor(niv = 1) {
    this.L = typeof niv === 'object' ? niv : NIV[niv] || NIV[1];
    this.niv = typeof niv === 'object' ? 1 : (niv * 2) / 3;
    this.rt = Math.random() * 2;
    this.t = Math.random() * 0.3;
    this.ch = [];
    this.ex = this.ey = 0;
    this.cote = 1;
    this.vuT = 0;
    this.bloc = 0;
    this.vis = new Map();
  }
  va(p, but) {
    this.ch = chemin(pres(p), but.v ? but : pres(but)).slice(1);
  }
  /** assez de robots s'occupent déjà de ce joueur */
  occupe(S, p, q) {
    if (this.humain || (q.bot && !q.bot.humain)) return false;
    let n = 0;
    for (const r of S.J.values())
      if (r !== p && r.id < p.id && !r.mort && r.bot && !r.bot.humain && r.bot.cib === q && r.bot.vu) n++;
    return n >= this.L.jet;
  }
  /** cache-cache : le caché choisit une planque et file si on le voit ; le chercheur fouille, écoute, et ne sait que ce qu'il voit */
  cache(S, p, dt) {
    const R = Math.random,
      i = p.inp,
      g = graphe(),
      J = [...S.J.values()],
      face = (a, b, k) => {
        const x = b.x - a.x,
          z = b.z - a.z,
          l = H(x, z) || 1;
        return (-Math.sin(a.yaw) * x - Math.cos(a.yaw) * z) / l > k;
      };
    this.vu = false;
    this.pres = false;
    i.tir = false;
    if (!p.eq) {
      this.cib = null;
      let men = null,
        md = 13;
      for (const q of J)
        if (q.eq && !S.prep) {
          const d = H(q.x - p.x, q.y - p.y, q.z - p.z);
          if (d < md && voit(q, p) && (d < 7 || face(q, p, 0.4))) {
            md = d;
            men = q;
          }
        }
      if (this.t <= 0) {
        this.t = 0.5 + R() * 0.4;
        this.pause = (this.pause ?? 45 + R() * 50) - 0.7;
        const loin = (n) =>
            J.filter((q) => q.eq && !S.prep).reduce((m, q) => Math.min(m, H(q.x - n.x, q.y - n.y, q.z - n.z)), 30),
          pris = (n) => J.some((q) => q !== p && !q.eq && q.bot?.pl === n);
        if (
          !this.pl ||
          (men && (md < 6.5 || R() < 0.25) && !this.ch.length) ||
          (this.pause <= 0 && !men && loin(p) > 13)
        ) {
          this.pause = 45 + R() * 50;
          let b = null,
            bs = -1;
          for (let k = 0; k < 40; k++) {
            const n = g[(R() * g.length) | 0];
            if (!n.v.length || pris(n) || n === this.pl) continue;
            let s = R() * 6 + (n.T ? 7 : n.pl ? 6 : 0) + (n.y > 12 ? 2 : 0) + (men ? Math.min(20, loin(n)) * 0.8 : 0);
            if (s > bs) {
              bs = s;
              b = n;
            }
          }
          if (b) {
            const c = chemin(pres(p), b).slice(1);
            if (c.length) {
              this.pl = b;
              this.ch = c;
            }
          }
        }
        if (men && p.c1 <= 0 && R() < 0.3) {
          i.yaw += 1.5 + R() * 3;
          i.pitch = 0.2;
          i.n1++;
        }
      }
      if (men && md < 5 && p.vol > 40 && this.ch.length && R() < dt * 1.5) i.ne++;
      return;
    }
    if (S.prep) {
      this.ch = [];
      this.cib = null;
      return;
    }
    let b = null,
      bs = 15;
    for (const q of J)
      if (!q.eq) {
        const d = H(q.x - p.x, q.y - p.y, q.z - p.z);
        const v = H(q.vx, q.vz) > 2;
        if (
          d < bs &&
          d < (auNoir(q) ? 2.6 + this.niv * 0.5 : q.pl ? 5 : 9) + (v ? 3 : 0) &&
          (d < 1.4 || face(p, q, 0.5)) &&
          voit(p, q)
        ) {
          bs = d;
          b = q;
        }
      }
    if (b) {
      this.vuT2 = (this.vuT2 || 0) + dt;
      if (this.vuT2 < (0.5 + Math.min(this.L.reac, 0.55 - this.niv * 0.2)) * (1 + bs / 3)) b = null;
    } else this.vuT2 = 0;
    this.cib = b;
    this.vu = !!b;
    if (b) this.der = { x: b.x, y: b.y, z: b.z, t: S.t };
    if (this.t <= 0) {
      this.t = 0.35 + R() * 0.2;
      if (b) {
        this.ex = this.ey = 0;
        if (p.ground || p.vol < 5) this.va(p, b);
      } else {
        if (this.der && S.t - this.der.t < 4) {
          this.va(p, this.der);
          this.der.t -= 1;
        }
        const s = S.bruits.at(-1);
        if (s && s !== this.ouï && S.t - s.t < 3) {
          this.ouï = s;
          if (R() < 0.15 + this.niv * 0.12) this.va(p, { x: s.x + (R() - 0.5) * 9, y: s.y, z: s.z + (R() - 0.5) * 9 });
        }
        if (!this.ch.length) {
          let c = null,
            cs = -1e9;
          for (let k = 0; k < 14; k++) {
            const n = g[(R() * g.length) | 0];
            if (!n.v.length) continue;
            const v =
              R() * 10 +
              (n.pl ? 1.5 : 0) +
              Math.min(40, S.t - (this.vis.get(n.i) ?? -40)) * 0.3 -
              H(n.x - p.x, n.y - p.y, n.z - p.z) * 0.25;
            if (v > cs) {
              cs = v;
              c = n;
            }
          }
          if (c) {
            this.vis.set(c.i, S.t);
            this.va(p, c);
          }
        }
      }
    }
    if (b && bs < 2.8 && p.cf <= 0) i.tir = true;
    if (p.c1 <= 0 && R() < dt * 0.25) i.n1++;
    if (b && bs > 4 && p.vol > 50 && R() < dt * this.L.esq) i.ne++;
  }
  pense(S, p, dt) {
    const i = p.inp,
      L = this.L,
      jeuC = S.mode === 'cache';
    if (p.mort) {
      this.ch = [];
      i.tir = i.saut = false;
      return;
    }
    this.t -= dt;
    const R = Math.random;
    if (S.etat === 'fin') {
      i.mx = i.mz = 0;
      i.tir = i.saut = false;
      return;
    }
    if (jeuC) this.cache(S, p, dt);
    else if (this.t <= 0) {
      this.t = 0.3 + R() * 0.25;
      let b = null,
        bs = 1e9;
      for (const q of S.vivants())
        if (S.ennemi(p, q)) {
          const d =
            H(q.x - p.x, q.y - p.y, q.z - p.z) *
            (voit(p, q) ? 0.6 : 1) *
            (q === this.cib ? 0.8 : 1) *
            (this.occupe(S, p, q) ? 2.4 : 1);
          if (d < bs) {
            bs = d;
            b = q;
          }
        }
      this.cib = b;
      this.vu = b && voit(p, b);
      this.ex = (R() - 0.5) * 2 * L.err;
      this.ey = (R() - 0.5) * 1.4 * L.err;
      if (R() < 0.35) this.cote *= -1;
      let but = b;
      if (p.hp < p.max * 0.5) {
        let d0 = 99;
        for (const q of S.piles)
          if (q.t <= 0) {
            const d = H(q.x - p.x, q.y - p.y, q.z - p.z);
            if (d < d0) {
              d0 = d;
              but = q;
            }
          }
      }
      this.soin = but !== b;
      const pr = p.kind === 'piston' ? 1.8 : p.kind === 'lame' ? 7 : 9;
      this.pres = !this.soin && this.vu && b && !p.pl && H(b.x - p.x, b.z - p.z) < pr && Math.abs(b.y - p.y) < 3;
      if (but && !this.pres && p.ground) this.va(p, but);
    }
    const c = this.cib;
    let wx = 0,
      wz = 0;
    i.saut = false;
    // zones dangereuses : on en sort, ou on s'y met à l'abri
    let fuite = null;
    for (const z of S.zones) {
      if (z.id === p.id || !S.ennemi(S.J.get(z.id) || p, p)) continue;
      const l = H(p.x - z.x, p.z - z.z);
      if (
        ['presse', 'volee', 'grille', 'blizzard', 'foudre', 'expo', 'coeur'].includes(z.y0) &&
        l < z.r + 0.5 &&
        R() < L.tech
      )
        fuite = [p.x - z.x || 0.1, p.z - z.z || 0.1];
      if (z.y0 === 'bande') {
        const e = z.a ? p.z - z.z : p.x - z.x;
        if (Math.abs(e) < z.r + 0.2) fuite = z.a ? [0, Math.sign(e) || 1] : [Math.sign(e) || 1, 0];
      }
      if (z.y0 === 'courbe' && z.t > 0.25 && z.t < z.tel && S.dansTer(p)) {
        const q = presCourbe(z, p.x, p.z);
        if (q[0] < 1.9 && R() < L.tech * 0.7 + 0.1) fuite = [q[1] || 0.1, q[2] || 0.1];
      }
      if (z.y0 === 'ballon') {
        const e = -(p.x - z.x) * Math.sin(z.a) + (p.z - z.z) * Math.cos(z.a),
          [bx, bz] = posBallon(z);
        if (
          Math.abs(e) < z.r + 0.9 &&
          (p.x - bx) * Math.cos(z.a) + (p.z - bz) * Math.sin(z.a) > -1 &&
          R() < L.tech * 0.5 + 0.05
        )
          fuite = [-Math.sin(z.a) * (e < 0 ? -1 : 1), Math.cos(z.a) * (e < 0 ? -1 : 1)];
      }
      if ((z.y0 === 'cage' || z.y0 === 'royaume') && z.t < z.tel && l > z.r - 0.8 && S.dansTer(p) && R() < L.tech + 0.2)
        fuite = [z.x - p.x, z.z - p.z];
      if (z.y0 === 'fige' && z.t > 0.3 && z.t < z.tel && H(p.vx, p.vz) < 3.5 && R() < L.tech * 0.5) {
        fuite = [Math.sin(S.t * 2 + p.id), Math.cos(S.t * 2 + p.id)];
        if (p.ground) i.saut = true;
      }
      if (z.y0 === 'vague' && z.t > z.tel) {
        const e = l - (z.t - z.tel) * 9;
        if (e > 0 && e < 2.6 && L.esq > R() * 0.9) i.saut = true;
      }
      if (z.y0 === 'coupe' && z.bas && z.t > z.tel - 0.25 && z.t < z.tel && L.esq > R() * 0.9) i.saut = true;
      if ((z.y0 === 'coup' || z.y0 === 'bascule') && z.t > z.tel - 0.14 && z.t < z.tel && !z['v' + p.id]) {
        z['v' + p.id] = 1;
        if (R() < L.esq * 0.6) i.ne++;
      }
    }
    const n = this.ch[0];
    i.pl = !!((n?.pl && H(n.x - p.x, n.z - p.z) < 2.2 && p.y < n.y + 1.6) || (!n && p.pl && jeuC) || this.bas > 0);
    this.bas = n?.pl ? 0.5 : (this.bas || 0) - dt;
    if (fuite) {
      [wx, wz] = fuite;
    } else if (this.pres && c) {
      const dx = c.x - p.x,
        dz = c.z - p.z,
        d = H(dx, dz) || 1,
        a = p.kind === 'piston' ? 1 : d < 5 ? -0.5 : 0.2;
      wx = (dx / d) * a - (dz / d) * this.cote * 0.8;
      wz = (dz / d) * a + (dx / d) * this.cote * 0.8;
      if (p.ground && R() < dt * 0.5) i.saut = true;
      if (!p.ground && p.vol > 40 && c.y > p.y - 0.5) i.saut = p.jet || R() < dt * 2;
    } else if (n) {
      const dehors = n.T && p.x < n.T.x - 0.1,
        ny = dehors ? n.T.bas : n.y,
        dx = n.x - p.x,
        dz = (dehors ? n.T.z : n.z) - p.z,
        d = H(dx, dz),
        haut = ny > p.y + (dehors ? 0.1 : 0.45);
      wx = dx;
      wz = dz;
      if (haut) {
        i.saut = p.ground ? !p.sautOk : true;
        if (p.vol < 5 && !p.ground) this.ch = [];
        if (dehors) {
          wx = n.T.x - 1.1 - p.x;
        } else if (ny > p.y - 0.1 && d > 0.3 && !n.T) {
          wx *= 0.1;
          wz *= 0.1;
        }
      } else if (!p.ground && p.y < ny + 0.5 && d > 0.5 && !p.pl) i.saut = p.vol > 0;
      if (d < 0.55 && Math.abs(n.y - p.y) < 0.7) {
        this.ch.shift();
        this.bloc = 0;
      }
      this.bloc += dt;
      if (this.bloc > 2.6) {
        this.bloc = 0;
        this.ch = [];
        i.saut = true;
        if (jeuC && !p.eq) this.pl = null;
      }
      if (haut && p.ground && p.vol < Math.min(90, (ny - p.y) * 9)) {
        wx = wz = 0;
        i.saut = false;
      }
    } else if (jeuC && this.vu && c) {
      wx = c.x - p.x;
      wz = c.z - p.z;
      if (c.y > p.y + 1) i.saut = p.ground ? !p.sautOk : true;
    }
    let yaw = i.yaw,
      pit = 0;
    if (c && this.vu) {
      const v = VTIR[p.kind] || 44,
        d = H(c.x - p.x, c.z - p.z),
        T = d / v,
        X = c.x + c.vx * T * 0.8 - p.x,
        Z = c.z + c.vz * T * 0.8 - p.z;
      yaw = Math.atan2(-X, -Z) + this.ex;
      pit = Math.atan2(c.y + mi(c) + c.vy * T * 0.4 - p.y - yeux(p), d) + this.ey;
      this.vuT += dt;
    } else {
      this.vuT = 0;
      if (H(wx, wz) > 0.1) yaw = Math.atan2(-wx, -wz);
    }
    let q = yaw - i.yaw;
    q = Math.atan2(Math.sin(q), Math.cos(q));
    const m = L.rot * dt;
    i.yaw += Math.max(-m, Math.min(m, q));
    i.pitch += Math.max(-m, Math.min(m, pit - i.pitch));
    const l = H(wx, wz);
    if (l > 0.05) {
      const k = Math.min(1, l * 2) / l,
        cs = Math.cos(i.yaw),
        s = Math.sin(i.yaw);
      i.mx = (wx * cs - wz * s) * k;
      i.mz = (wx * s + wz * cs) * k;
    } else i.mx = i.mz = 0;
    if (jeuC) return;
    if ((this.rt -= dt) < (L.raf ? -L.raf[1] : 0)) this.rt = L.raf ? L.raf[0] * (0.7 + R() * 0.6) : 1e9;
    const dist = c ? H(c.x - p.x, c.y - p.y, c.z - p.z) : 99,
      pret = c && this.vu && this.vuT > L.reac && Math.abs(q) < 0.22 && this.rt > 0 && !this.occupe(S, p, c),
      k = p.kind;
    i.tir = !!(pret && dist < (k === 'piston' ? 3.4 : k === 'lame' ? 22 : 30));
    if (pret && k === 'piston' && p.coupT > 0.42 && p.coupT < 0.5 && dist < 3.4 && R() < L.tech * 0.09) i.np++;
    if (
      pret &&
      p.c1 <= 0 &&
      R() < dt * L.tech * 2 &&
      (k === 'ressort' ? dist > 4 && dist < 11 && p.ground : dist < 20 && dist > (k === 'piston' ? 3 : 0))
    )
      i.n1++;
    if (k === 'karim' && p.t1 > 0.5 && p.t1 < 1.6 && p.c2 <= 0 && pret && R() < dt * L.tech * 3) i.n2++;
    if (
      pret &&
      p.c2 <= 0 &&
      R() < dt * L.tech * 1.5 &&
      (k === 'sied'
        ? dist > 6
        : k === 'pole'
          ? dist < 16
          : k === 'bobine'
            ? dist > 9 || p.hp < 40
            : k === 'ressort'
              ? dist < 9
              : k === 'vatsan'
                ? dist > 5 || p.hp < 50
                : dist < 5.2)
    )
      i.n2++;
    if (p.jauge >= 100 && c && dist < 9 && (!S.ter || S.ter.id !== p.id) && R() < dt * (S.ter ? 0.25 : 1.5) * L.tech)
      i.nt++;
    if (pret && dist < 14 && p.vol > 60 && R() < dt * L.esq * 0.5) i.ne++;
    if (!this.vu && p.ground && R() < dt * 0.02) i.ng++;
  }
}
