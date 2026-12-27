// Géométrie de la chambre pour le jeu (sans image). Unités : 1 m = 8 u, robots de 1,75 u (22 cm).
import data from './data/chambre.json' with { type: 'json' };
export const K = 8,
  HAUT = 1.75,
  RAYON = 0.42,
  MARCHE = 0.5,
  HPLI = 0.78,
  RPLI = 0.36; // HPLI, RPLI : robot replié (mode compact)
// hauteur des yeux et du milieu du corps, debout ou replié ; p.ech : taille du robot
export const yeux = (p) => (p.pl ? 0.56 : 1.5) * (p.ech || 1),
  mi = (p) => (p.pl ? 0.4 : 0.9) * (p.ech || 1);
export const SALLE = { x: 1.475 * K, z: 1.8 * K, h: 2.5 * K };
export const AMPOULE = data.ampoule.map((v) => v * K);
// Tiroirs du bureau : x façade, xf fond, z milieu de l'encoche, w demi-largeur, bas et haut de l'encoche, plancher
export const TIROIRS = data.tiroirs.map((t) => Object.fromEntries(Object.entries(t).map(([k, v]) => [k, v * K])));
const LIT = data.solides
  .filter((s) => s.y0 > 0.1 && s.y0 < 0.2)
  .sort((a, b) => (b.x1 - b.x0) * (b.z1 - b.z0) - (a.x1 - a.x0) * (a.z1 - a.z0))[0];
/** coin où il fait noir : dans un tiroir ou sous le lit */
export const auNoir = (p) =>
  dansTiroir(p) || (!!LIT && p.y < 1 && p.x > LIT.x0 * K && p.x < LIT.x1 * K && p.z > LIT.z0 * K && p.z < LIT.z1 * K);
export const dansTiroir = (p) =>
  p.x > TIROIRS[0].x + 0.1 && Math.abs(p.z - TIROIRS[0].z) < 1.7 && p.y < TIROIRS.at(-1).haut - 0.2;
// un meuble collé au mur est prolongé dans le mur : on n'en est jamais repoussé vers l'extérieur
export const SOLIDES = data.solides.map((q) => {
  const s = { ...q };
  if (!s.yaw) {
    if (s.x1 > 1.4) s.x1 = 1.9;
    if (s.x0 < -1.4) s.x0 = -1.9;
    if (s.z1 > 1.74) s.z1 = 2.2;
    if (s.z0 < -1.74) s.z0 = -2.2;
  }
  const cx = ((s.x0 + s.x1) / 2) * K,
    cz = ((s.z0 + s.z1) / 2) * K;
  return {
    cx,
    cz,
    hx: ((s.x1 - s.x0) / 2) * K,
    hz: ((s.z1 - s.z0) / 2) * K,
    y0: s.y0 * K,
    y1: s.y1 * K,
    c: Math.cos(s.yaw),
    s: Math.sin(s.yaw),
    k: s.k,
  };
});
const R = data.relief,
  RX = R.x0 * K,
  RZ = R.z0 * K,
  RD = R.dx * K;
export function couette(x, z) {
  const u = (x - RX) / RD,
    v = (z - RZ) / RD,
    i = Math.floor(u),
    j = Math.floor(v);
  if (i < 0 || j < 0 || i >= R.nx - 1 || j >= R.nz - 1) return 0;
  const h = (a, b) => R.h[b * R.nx + a] * K,
    fu = u - i,
    fv = v - j;
  return (h(i, j) * (1 - fu) + h(i + 1, j) * fu) * (1 - fv) + (h(i, j + 1) * (1 - fu) + h(i + 1, j + 1) * fu) * fv;
}
// passage au repère d'un solide tourné (yaw autour de Y, même sens que dans Blender)
const loc = (s, x, z) => {
  const dx = x - s.cx,
    dz = z - s.cz;
  return [dx * s.c - dz * s.s, dx * s.s + dz * s.c];
};
const glob = (s, u, v) => [u * s.c + v * s.s, -u * s.s + v * s.c];
const sous = (s, x, z, r) => {
  const [u, v] = loc(s, x, z),
    a = Math.max(0, Math.abs(u) - s.hx),
    b = Math.max(0, Math.abs(v) - s.hz);
  return a * a + b * b < r * r;
};
/** plus haute surface sous les pieds ; renvoie [hauteur, matière] */
export function solSous(x, z, y, r = RAYON * 0.75, murs = []) {
  let h = 0,
    k = Math.abs(x - 0.18 * K) < 0.8 * K && z > -0.92 * K && z < 1.34 * K ? 'tapis' : 'pierre';
  const q = couette(x, z);
  if (q > h && q < y + MARCHE + 0.3) {
    h = q;
    k = 'tissu';
  }
  for (const s of SOLIDES)
    if (s.y1 > h && s.y1 <= y + MARCHE && sous(s, x, z, r)) {
      h = s.y1;
      k = s.k;
    }
  for (const s of murs)
    if (s.y1 > h && s.y1 <= y + MARCHE && sous(s, x, z, r)) {
      h = s.y1;
      k = 'metal';
    }
  return [h, k];
}
export function plafondSur(x, z, y, r = RAYON * 0.75) {
  let h = SALLE.h;
  for (const s of SOLIDES) if (s.y0 < h && s.y0 >= y && sous(s, x, z, r)) h = s.y0;
  return h;
}
/** repousse un cylindre hors des murs et des meubles ; modifie p.x, p.z */
export function pousse(p, r = RAYON, h = HAUT, murs = []) {
  let hit = false;
  const L = SALLE.x - r,
    M = SALLE.z - r;
  if (p.x > L) {
    p.x = L;
    hit = true;
  }
  if (p.x < -L) {
    p.x = -L;
    hit = true;
  }
  if (p.z > M) {
    p.z = M;
    hit = true;
  }
  if (p.z < -M) {
    p.z = -M;
    hit = true;
  }
  for (let n = 0; n < 2; n++)
    for (const l of [SOLIDES, murs])
      for (const s of l) {
        if (s.y1 <= p.y + MARCHE || s.y0 >= p.y + h) continue;
        const [u, v] = loc(s, p.x, p.z),
          a = Math.abs(u) - s.hx,
          b = Math.abs(v) - s.hz;
        if (a >= r || b >= r) continue;
        let du = 0,
          dv = 0;
        if (a > 0 && b > 0) {
          const d = Math.hypot(a, b);
          if (d >= r) continue;
          const k = (r - d) / d;
          du = a * k * Math.sign(u);
          dv = b * k * Math.sign(v);
        } else if (a > b) du = (r - a) * Math.sign(u || 1);
        else dv = (r - b) * Math.sign(v || 1);
        const [gx, gz] = glob(s, du, dv);
        p.x += gx;
        p.z += gz;
        hit = true;
      }
  p.x = Math.max(-L, Math.min(L, p.x));
  p.z = Math.max(-M, Math.min(M, p.z));
  return hit;
}
/** premier obstacle sur un segment : {t, nx, ny, nz, k} ou null */
export function rayon(x, y, z, dx, dy, dz, murs = null) {
  let T = 1,
    r = null;
  const set = (t, nx, ny, nz, k) => {
    if (t >= 0 && t < T) {
      T = t;
      r = { t, nx, ny, nz, k };
    }
  };
  if (dx > 0) set((SALLE.x - x) / dx, -1, 0, 0, 'mur');
  if (dx < 0) set((-SALLE.x - x) / dx, 1, 0, 0, 'mur');
  if (dz > 0) set((SALLE.z - z) / dz, 0, 0, -1, 'mur');
  if (dz < 0) set((-SALLE.z - z) / dz, 0, 0, 1, 'mur');
  if (dy > 0) set((SALLE.h - y) / dy, 0, -1, 0, 'mur');
  if (dy < 0) set(-y / dy, 0, 1, 0, 'pierre');
  const boite = (ox, oz, ex, ez, hx, hz, y0, y1, k, s) => {
    let a = 0,
      b = T,
      nx = 0,
      ny = 0,
      nz = 0;
    const ax = (o, d, lo, hi, X, Y, Z) => {
      if (Math.abs(d) < 1e-9) return o >= lo && o <= hi;
      let t0 = (lo - o) / d,
        t1 = (hi - o) / d,
        g = -1;
      if (t0 > t1) {
        [t0, t1] = [t1, t0];
        g = 1;
      }
      if (t0 > a) {
        a = t0;
        nx = X * g;
        ny = Y * g;
        nz = Z * g;
      }
      b = Math.min(b, t1);
      return a <= b;
    };
    if (ax(ox, ex, -hx, hx, 1, 0, 0) && ax(oz, ez, -hz, hz, 0, 0, 1) && ax(y, dy, y0, y1, 0, 1, 0) && a > 0) {
      if (s) [nx, nz] = glob(s, nx, nz);
      set(a, nx, ny, nz, k);
    }
  };
  for (const l of murs ? [SOLIDES, murs] : [SOLIDES])
    for (const s of l) {
      const [u, v] = loc(s, x, z);
      boite(u, v, dx * s.c - dz * s.s, dx * s.s + dz * s.c, s.hx, s.hz, s.y0, s.y1, s.mur || s.k, s);
    }
  if (Math.min(y, y + dy) < 5.4) {
    const n = Math.ceil((Math.hypot(dx, dy, dz) * T) / 0.35) || 1;
    for (let i = 1; i <= n; i++) {
      const t = (T * i) / n,
        q = couette(x + dx * t, z + dz * t);
      if (q > 0 && y + dy * t < q && y + dy * t > 2.2) {
        set(Math.max(0, t - T / n), 0, 1, 0, 'tissu');
        break;
      }
    }
  }
  return r;
}
export const voit = (a, b, h = 1.4) => {
  const ya = a.y + (a.pl ? 0.55 : h) * Math.min(1, a.ech || 1),
    yb = b.y + (b.pl ? 0.45 : h) * Math.min(1, b.ech || 1);
  return !rayon(a.x, ya, a.z, b.x - a.x, yb - ya, b.z - a.z);
};
/** direction de départ : la vue la plus dégagée, de préférence vers le milieu de la chambre */
export function vueLibre(x, y, z) {
  const c = Math.atan2(x, z);
  let b = c,
    bs = -1;
  for (let i = 0; i < 16; i++) {
    const a = c + (i * Math.PI) / 8,
      v = (d) => {
        const r = rayon(x, y + 1.4, z, -16 * Math.sin(a + d), 0, -16 * Math.cos(a + d));
        return r ? r.t * 16 : 16;
      },
      s = Math.min(v(0), v(0.3) * 1.3, v(-0.3) * 1.3) + 5 * Math.cos(a - c);
    if (s > bs) {
      bs = s;
      b = a;
    }
  }
  return Math.atan2(Math.sin(b), Math.cos(b));
}
export const DEPARTS = [
  [-0.95, 0, 1.3],
  [0.1, 0.5, -1.1],
  [-1.27, 0.745, -0.25],
  [0.7, 0, 1.15],
  [1.05, 0.74, 0.05],
  [1.15, 2.01, 1.25],
  [-0.3, 0, -0.5],
  [-1.2, 0, 0.8],
  [0.36, 0.51, 0.02],
  [-0.35, 0.5, -1.4],
].map((a) => a.map((v) => v * K));
export const PILES = [
  [0.42, 0.515, 0.02],
  [1.12, 2.01, 1.33],
  [-1.25, 0.745, -0.86],
  [-0.35, 0.52, -1.0],
  [1.15, 0.02, 0.15],
  [-0.95, 0.0, 1.5],
  [1.17, 0.052, -0.575],
  [0.15, 0.0, -1.25],
].map((a) => a.map((v) => v * K));
