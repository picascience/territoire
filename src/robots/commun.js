// Ce que plusieurs robots partagent : petits calculs, poses des bras, ondes, murs, réflexes des robots adverses. Sans image ni son direct.
import { solSous, mi, voit } from '../arene.js';
export const H = Math.hypot,
  clamp = (v, a, b) => (v < a ? a : v > b ? b : v),
  /** hasard : R() entre 0 et 1, R(a) entre 0 et a, R(a, b) entre a et b */
  R = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a)),
  au = (L) => L[(Math.random() * L.length) | 0],
  parmi = (...f) => au(f)();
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
export const arrondi = (v) => Math.round(v * 100) / 100;
/** hauteur du sol sous un point visé */
export const auSol = (q) => solSous(q.x, q.z, q.y + 0.3)[0];

// ---------------------------------------------------------------- poses des bras pendant une technique
// corps : robot vu de l'extérieur ; vue : première personne. b = { x : épaule, a : coude, z : écart, y : pivot } ; d = 1 à droite, -1 à gauche
const elan = (p, v, r) => Math.min(1, p.anT * v) * Math.min(1, (0.55 - p.anT) * r);
export const POSES = {
  avant: {
    corps(b, p, d) {
      if (d > 0) return;
      b.x = 1.5 + p.pitch;
      b.a = 0.15;
      b.z = 0;
    },
    vue(b, p, d) {
      if (d > 0) return;
      const e = elan(p, 9, 6);
      b.x += (1.25 - b.x) * e;
      b.a += (0.25 - b.a) * e;
    },
  },
  large: {
    corps(b, p, d) {
      b.x = 1.45 + p.pitch;
      b.a = 0.2;
      b.z = d * 0.28;
    },
    vue(b, p, d) {
      const e = elan(p, 10, 5);
      b.x += (1.3 - b.x) * e;
      b.a += (0.35 - b.a) * e;
      b.y += d * e * 0.25;
    },
  },
  touche: {
    corps(b, p, d) {
      if (d < 0) return;
      b.x = 1.5 + p.pitch;
      b.a = 0.1 + p.anT;
      b.z = -0.1;
    },
    vue(b, p, d) {
      const e = Math.sin(Math.min(1, p.anT / 0.3) * Math.PI);
      if (d > 0) {
        b.x += e * 0.7;
        b.a -= e * 0.8;
      }
    },
  },
};
/** actions du cache-cache, communes à tous les robots */
export const COMMUNES = {
  tape: { pose: POSES.touche, vif: 1 },
  sonar: { pose: POSES.large },
  leurre: { pose: POSES.avant },
};

// ---------------------------------------------------------------- simulation
/** onde autour du robot. o : r rayon, d dégâts, pousse, haut, tourne, garde (laisse passer les tirs) */
export function onde(S, p, a, { r, d, pousse, haut, tourne = 0, garde }) {
  if (S.auth)
    S.autour(p.x, p.y + 0.8, p.z, r, (q, l) => {
      if (!S.ennemi(p, q) || !voit(p, q, 1)) return;
      const k = 1 - (l / r) * 0.45,
        m = Math.max(0.4, H(q.x - p.x, q.z - p.z));
      if (S.blesse(q, d * k, p.id, a))
        S.impulsion(
          q,
          (((q.x - p.x) * pousse - (q.z - p.z) * tourne) / m) * k,
          haut * k,
          (((q.z - p.z) * pousse + (q.x - p.x) * tourne) / m) * k,
        );
    });
  if (!garde)
    S.tirs = S.tirs.filter((t) => {
      const q = S.J.get(t.id);
      return !q || !S.ennemi(p, q) || H(t.x - p.x, t.y - p.y - 1, t.z - p.z) > r;
    });
  return { r };
}
/** mur posé devant le robot. bl : fait de blocs */
export function mur(S, p, d, { hx, hz, bl, life, hp }) {
  const [dx, , dz] = dir(d.w, 0),
    x = d.x + dx * 2,
    z = d.z + dz * 2;
  const g = solSous(x, z, d.y + 0.4)[0];
  S.murs.push({
    mur: 'bouclier',
    id: p.id,
    eq: p.eq,
    cx: x,
    cz: z,
    hx,
    hz,
    bl,
    y0: g,
    y1: g + 2.5,
    c: Math.cos(d.w),
    s: Math.sin(d.w),
    t: 0,
    life,
    hp,
  });
}
/** touché dans une boule autour de la zone */
export const boule = (z, p, l) => H(l, p.y + mi(p) - z.y) < z.r + 0.4;

// ---------------------------------------------------------------- réflexes des robots adverses devant une zone : rend une direction de fuite
export const sortir = (z, p, { L, l }) => l < z.r + 0.5 && R() < L.tech && [p.x - z.x || 0.1, p.z - z.z || 0.1],
  rejoindre = (z, p, { S, L, l }) =>
    z.t < z.tel && l > z.r - 0.8 && S.dansTer(p) && R() < L.tech + 0.2 && [z.x - p.x, z.z - p.z],
  esquiver = (z, p, { L, i }) => {
    if (z.t > z.tel - 0.14 && z.t < z.tel && !z['v' + p.id]) {
      z['v' + p.id] = 1;
      if (R() < L.esq * 0.6) i.ne++;
    }
  };

// ---------------------------------------------------------------- image
/** grande onde au sol autour du robot ; milieu : ce que chaque robot y ajoute */
export function ondeImage(f, { X, P, e }, milieu, haut, vy) {
  const y = solSous(P.x, P.z, P.y + 0.3)[0];
  X.onde(P.x, y, P.z, f.r * 1.25, e, 0.6, 3);
  milieu(y);
  X.anneau(P.x, P.y + 0.9, P.z, f.r, e, 0.4, 2);
  X.flash(P.x, P.y + 1.2, P.z, 8, e, 3, 0.3);
  for (let i = 0; i < 40 * X.q.dens; i++) {
    const a = Math.random() * 6.283;
    X.add.met(
      P.x + Math.cos(a),
      y + 0.15 + Math.random() * haut,
      P.z + Math.sin(a),
      Math.cos(a) * 24,
      vy,
      Math.sin(a) * 24,
      { k: 1, r: 0.035, vie: 0.35, c: X.lin(e).map((q) => q * 2.6), f: 4 },
    );
  }
  X.fumee(P.x, y + 0.2, P.z, 10, [0.6, 0.58, 0.52], 1, 6, 0.8, 0.3);
  return y;
}
/** cercle au sol qui se remplit jusqu'au coup */
export const cercle = (X, g, z, c, add, y) => {
  g.d = add(X.gd.disque, X.sol(c, X.F.cercle), z.r, 1, z.r, y);
};
/** hauteur du sol sous une zone visée, dans le repère de la zone */
export const solZone = (z) => auSol(z) - z.y + 0.06;
