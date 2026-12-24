// Géométrie de la chambre pour le jeu (sans image). Unités : 1 m = 8 u, robots de 1,75 u (22 cm).
import data from './data/chambre.json' with { type: 'json' };
export const K = 8, HAUT = 1.75, RAYON = .42, MARCHE = .5;
export const SALLE = { x: 1.475 * K, z: 1.8 * K, h: 2.5 * K };
export const AMPOULE = data.ampoule.map(v => v * K);
// Colonne protégée autour du Coran, du sol au plafond : personne n'y entre, aucun tir n'y pénètre.
export const SACRE = { x0: .80 * K, x1: SALLE.x + 1, z0: -.95 * K, z1: -.30 * K };
export const dansSacre = (x, z, m = 0) => x > SACRE.x0 - m && z > SACRE.z0 - m && z < SACRE.z1 + m;
// un meuble collé au mur est prolongé dans le mur : on n'en est jamais repoussé vers l'extérieur
export const SOLIDES = data.solides.map(q => { const s = { ...q }; if (!s.yaw) { if (s.x1 > 1.40) s.x1 = 1.9; if (s.x0 < -1.40) s.x0 = -1.9; if (s.z1 > 1.74) s.z1 = 2.2; if (s.z0 < -1.74) s.z0 = -2.2; } const cx = (s.x0 + s.x1) / 2 * K, cz = (s.z0 + s.z1) / 2 * K; return { cx, cz, hx: (s.x1 - s.x0) / 2 * K, hz: (s.z1 - s.z0) / 2 * K, y0: s.y0 * K, y1: s.y1 * K, c: Math.cos(s.yaw), s: Math.sin(s.yaw), k: s.k }; });
const R = data.relief, RX = R.x0 * K, RZ = R.z0 * K, RD = R.dx * K;
export function couette(x, z) { const u = (x - RX) / RD, v = (z - RZ) / RD, i = Math.floor(u), j = Math.floor(v); if (i < 0 || j < 0 || i >= R.nx - 1 || j >= R.nz - 1) return 0; const h = (a, b) => R.h[b * R.nx + a] * K, fu = u - i, fv = v - j; return (h(i, j) * (1 - fu) + h(i + 1, j) * fu) * (1 - fv) + (h(i, j + 1) * (1 - fu) + h(i + 1, j + 1) * fu) * fv; }
// passage au repère d'un solide tourné (yaw autour de Y, même sens que dans Blender)
const loc = (s, x, z) => { const dx = x - s.cx, dz = z - s.cz; return [dx * s.c - dz * s.s, dx * s.s + dz * s.c]; };
const glob = (s, u, v) => [u * s.c + v * s.s, -u * s.s + v * s.c];
const sous = (s, x, z, r) => { const [u, v] = loc(s, x, z), a = Math.max(0, Math.abs(u) - s.hx), b = Math.max(0, Math.abs(v) - s.hz); return a * a + b * b < r * r; };
/** plus haute surface sous les pieds ; renvoie [hauteur, matière] */
export function solSous(x, z, y, r = RAYON * .75, murs = []) { let h = 0, k = Math.abs(x - .18 * K) < .8 * K && z > -.92 * K && z < 1.34 * K ? 'tapis' : 'pierre'; const q = couette(x, z); if (q > h && q < y + MARCHE + .3) { h = q; k = 'tissu'; } for (const s of SOLIDES) if (s.y1 > h && s.y1 <= y + MARCHE && sous(s, x, z, r)) { h = s.y1; k = s.k; } for (const s of murs) if (s.y1 > h && s.y1 <= y + MARCHE && sous(s, x, z, r)) { h = s.y1; k = 'metal'; } return [h, k]; }
export function plafondSur(x, z, y, r = RAYON * .75) { let h = SALLE.h; for (const s of SOLIDES) if (s.y0 < h && s.y0 >= y && sous(s, x, z, r)) h = s.y0; return h; }
/** repousse un cylindre hors des murs, meubles et zone protégée ; modifie p.x, p.z */
export function pousse(p, r = RAYON, h = HAUT, murs = []) {
  let hit = false; const L = SALLE.x - r, M = SALLE.z - r; if (p.x > L) { p.x = L; hit = true; } if (p.x < -L) { p.x = -L; hit = true; } if (p.z > M) { p.z = M; hit = true; } if (p.z < -M) { p.z = -M; hit = true; }
  for (let n = 0; n < 2; n++) for (const l of [SOLIDES, murs]) for (const s of l) {
    if (s.y1 <= p.y + MARCHE || s.y0 >= p.y + h) continue; const [u, v] = loc(s, p.x, p.z), a = Math.abs(u) - s.hx, b = Math.abs(v) - s.hz; if (a >= r || b >= r) continue; let du = 0, dv = 0;
    if (a > 0 && b > 0) { const d = Math.hypot(a, b); if (d >= r) continue; const k = (r - d) / d; du = a * k * Math.sign(u); dv = b * k * Math.sign(v); } else if (a > b) du = (r - a) * Math.sign(u || 1); else dv = (r - b) * Math.sign(v || 1);
    const [gx, gz] = glob(s, du, dv); p.x += gx; p.z += gz; hit = true;
  }
  p.x = Math.max(-L, Math.min(L, p.x)); p.z = Math.max(-M, Math.min(M, p.z));
  if (dansSacre(p.x, p.z, r)) { const a = p.x - (SACRE.x0 - r), b = p.z - (SACRE.z0 - r), c = SACRE.z1 + r - p.z, m = Math.min(a, b, c); if (m === a) p.x -= a; else if (m === b) p.z -= b; else p.z += c; hit = true; p.sacre = 1; }
  return hit;
}
/** premier obstacle sur un segment : {t, nx, ny, nz, k} ou null. k = 'sacre' : le tir disparaît sans effet. */
export function rayon(x, y, z, dx, dy, dz, murs = null) {
  let T = 1, r = null; const set = (t, nx, ny, nz, k) => { if (t >= 0 && t < T) { T = t; r = { t, nx, ny, nz, k }; } };
  if (dx > 0) set((SALLE.x - x) / dx, -1, 0, 0, 'mur'); if (dx < 0) set((-SALLE.x - x) / dx, 1, 0, 0, 'mur'); if (dz > 0) set((SALLE.z - z) / dz, 0, 0, -1, 'mur'); if (dz < 0) set((-SALLE.z - z) / dz, 0, 0, 1, 'mur'); if (dy > 0) set((SALLE.h - y) / dy, 0, -1, 0, 'mur'); if (dy < 0) set(-y / dy, 0, 1, 0, 'pierre');
  const boite = (ox, oz, ex, ez, hx, hz, y0, y1, k, s) => { let a = 0, b = T, nx = 0, ny = 0, nz = 0; const ax = (o, d, lo, hi, X, Y, Z) => { if (Math.abs(d) < 1e-9) return o >= lo && o <= hi; let t0 = (lo - o) / d, t1 = (hi - o) / d, g = -1; if (t0 > t1) { [t0, t1] = [t1, t0]; g = 1; } if (t0 > a) { a = t0; nx = X * g; ny = Y * g; nz = Z * g; } b = Math.min(b, t1); return a <= b; };
    if (ax(ox, ex, -hx, hx, 1, 0, 0) && ax(oz, ez, -hz, hz, 0, 0, 1) && ax(y, dy, y0, y1, 0, 1, 0) && a > 0) { if (s) [nx, nz] = glob(s, nx, nz); set(a, nx, ny, nz, k); } };
  for (const l of murs ? [SOLIDES, murs] : [SOLIDES]) for (const s of l) { const [u, v] = loc(s, x, z); boite(u, v, dx * s.c - dz * s.s, dx * s.s + dz * s.c, s.hx, s.hz, s.y0, s.y1, s.mur || s.k, s); }
  boite(x - (SACRE.x0 + SACRE.x1) / 2, z - (SACRE.z0 + SACRE.z1) / 2, dx, dz, (SACRE.x1 - SACRE.x0) / 2, (SACRE.z1 - SACRE.z0) / 2, 0, SALLE.h, 'sacre');
  if (Math.min(y, y + dy) < 5.4) { const n = Math.ceil(Math.hypot(dx, dy, dz) * T / .35) || 1; for (let i = 1; i <= n; i++) { const t = T * i / n, q = couette(x + dx * t, z + dz * t); if (q > 0 && y + dy * t < q) { set(Math.max(0, t - T / n), 0, 1, 0, 'tissu'); break; } } }
  return r;
}
export const voit = (a, b, h = 1.4) => !rayon(a.x, a.y + h, a.z, b.x - a.x, b.y - a.y, b.z - a.z);
/** sort un point visé de la zone protégée (marge = taille de l'effet) */
export function horsSacre(q, m) { if (!dansSacre(q.x, q.z, m)) return q; const a = q.x - (SACRE.x0 - m), b = q.z - (SACRE.z0 - m), c = SACRE.z1 + m - q.z, k = Math.min(a, b, c); if (k === a) q.x -= a; else if (k === b) q.z -= b; else q.z += c; return q; }
export const DEPARTS = [[-.95, 0, 1.3], [.1, .5, -1.1], [-1.27, .745, -.25], [.7, 0, 1.15], [1.05, .74, .05], [1.15, 2.01, 1.25], [-.3, 0, -.5], [-1.2, 0, .8], [.36, .51, .02], [-.35, .5, -1.4]].map(a => a.map(v => v * K));
export const PILES = [[.42, .515, .02], [1.12, 2.01, 1.33], [-1.25, .745, -.86], [-.35, .52, -1.0], [1.15, .02, .15], [-.95, .0, 1.5]].map(a => a.map(v => v * K));
