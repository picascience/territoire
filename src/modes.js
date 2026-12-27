// Les autres modes et ce qu'ils partagent : la Zone, la Mue, les caisses qui tombent, les mouches alliées. Sans image.
import { ORDRE, PERSOS, TIRS } from './robots/index.js';
import { H } from './robots/commun.js';
import { DEPARTS, PILES, voit, mi, K } from './arene.js';
import { CAISSES, calcule } from './cartes.js';
const R2 = (v) => Math.round(v * 100) / 100;
/** modes proposés au menu. camps : deux équipes ; solo : jamais en ligne */
export const MODES = {
  assaut: {
    n: 'Assaut',
    d: 'Des vagues de machines, des boss géants, et une carte à choisir entre chaque manche.',
    ic: 'assaut',
  },
  solo: { n: 'Chacun pour soi', d: 'Tous contre tous.', ic: 'solo' },
  equipes: { n: 'Équipes', d: 'Bleus contre rouges.', ic: 'equipes' },
  mue: {
    n: 'La Mue',
    d: 'Chaque robot démonté te change en un autre. Le premier à les avoir tous été gagne.',
    ic: 'mue',
  },
  zone: { n: 'La Zone', d: 'Tiens le cercle pour marquer. Il change de place.', ic: 'zone' },
  course: {
    n: 'Course',
    d: 'Des anneaux à travers la chambre, contre la montre et ton propre fantôme.',
    ic: 'course',
    solo: 1,
  },
  cache: { n: 'Cache-cache', d: 'Vingt secondes pour te cacher.', ic: 'cache' },
};
// ---------------------------------------------------------------- la Zone
const PLACES = [
  [0.25, 0, 0.55],
  [0.1, 0.5, -1.0],
  [-0.95, 0, 1.2],
  [-1.2, 0.745, -0.4],
  [-0.3, 0, -0.5],
  [0.36, 0.51, 0.02],
  [0.7, 0, 1.15],
].map((a) => a.map((v) => v * K));
export const RAYON_ZONE = 3,
  TENUE = 28;
export const dansZone = (S, p) => {
  const c = S.col;
  return !!c && !p.mort && H(p.x - c.x, p.z - c.z) < RAYON_ZONE && Math.abs(p.y - c.y) < 2.6;
};
function pasZone(S, dt) {
  const c = S.col;
  if (c) c.t += dt;
  if (!S.auth) return;
  if (!c || c.t > TENUE) {
    const L = PLACES.filter((q) => !c || H(q[0] - c.x, q[2] - c.z) > 4),
      q = L[(S.rnd() * L.length) | 0];
    return S.dit({ k: 'col', x: q[0], y: q[1], z: q[2] });
  }
  if ((S.colT = (S.colT || 0) + dt) < 1) return;
  S.colT = 0;
  // en équipes comme en solo, chacun dans le cercle marque ; seul, on marque double
  const L = S.vivants().filter((p) => dansZone(S, p));
  if (!L.length) return;
  const seul = L.every((p) => p === L[0] || (S.camps && p.eq === L[0].eq));
  S.dit({ k: 'pts', L: L.map((p) => [p.id, seul ? 2 : 1]) });
  for (const p of L) if (S.score(p) >= S.but && S.etat === 'jeu') S.dit({ k: 'fin', g: S.camps ? p.eq : p.id });
}
// ---------------------------------------------------------------- la Mue
/** le robot suivant : son robot de départ, puis tous les autres dans l'ordre de la partie */
export const formes = (S, p) => {
  p.k0 ??= p.kind;
  return [p.k0, ...S.suite.filter((k) => k !== p.k0)];
};
export function mue(S, p) {
  const L = formes(S, p),
    k = L[Math.min(L.length - 1, p.k)];
  if (!k || k === p.kind) return;
  p.kind = k;
  p.pv0 = 0;
  p.max = PERSOS[k].hp;
  calcule(S, p);
  p.hp = Math.min(p.max, Math.max(p.hp, p.max * 0.5) + 25);
  p.c1 = p.c2 = p.cf = 0;
  p.an = '';
  S.fxp({ t: 'mue', id: p.id, x: p.x, y: p.y, z: p.z });
}
// ---------------------------------------------------------------- les caisses
const SITES = [...DEPARTS, ...PILES];
function pasCaisses(S, dt) {
  for (const c of S.caisses) c.t += dt;
  S.caisses = S.caisses.filter((c) => !c.pris && c.t < 45);
  if (!S.auth || S.etat !== 'jeu') return;
  if ((S.caisseT = (S.caisseT ?? 9) - dt) <= 0) {
    S.caisseT = S.mode === 'assaut' ? 34 : 17;
    const L = SITES.filter((q) => !S.caisses.some((c) => H(c.x - q[0], c.z - q[2]) < 2)),
      q = L[(S.rnd() * L.length) | 0],
      T = Object.keys(CAISSES);
    if (S.caisses.length < 3 && (S.mode !== 'assaut' || S.as.ph === 'combat'))
      S.dit({ k: 'caisse', i: (S.nc = (S.nc || 0) + 1), x: q[0], y: q[1], z: q[2], g: T[(S.rnd() * T.length) | 0] });
  }
  for (const c of S.caisses)
    if (c.t > 1.1)
      for (const p of S.vivants())
        if (!p.foe && !c.pris && H(p.x - c.x, p.z - c.z) < 1.5 && Math.abs(p.y - c.y) < 2)
          S.dit({ k: 'prise', i: c.i, id: p.id });
}
// ---------------------------------------------------------------- les mouches alliées
export const mouche = (p, i, t) => {
  const n = p.st.mou,
    a = t * 1.7 + (i / n) * 6.283,
    e = p.ech || 1;
  return [
    p.x + Math.cos(a) * 0.95 * (0.6 + e * 0.4),
    p.y + 1.75 * e + 0.25 + Math.sin(t * 3 + i * 2) * 0.14,
    p.z + Math.sin(a) * 0.95 * (0.6 + e * 0.4),
  ];
};
function pasMouches(S, p, dt) {
  const n = p.st.mou;
  if (!n || p.mort || (p.mouT = (p.mouT || 0) - dt) > 0) return;
  p.mouT = 1.05 / n / (p.st.mouv || 1);
  p.mouI = ((p.mouI || 0) + 1) % n;
  const [x, y, z] = mouche(p, p.mouI, S.t);
  let b = null,
    bs = 13;
  for (const q of S.vivants())
    if (S.ennemi(p, q)) {
      const d = H(q.x - p.x, q.y - p.y, q.z - p.z);
      if (d < bs && voit({ x, y: y - 1.4, z }, q)) {
        bs = d;
        b = q;
      }
    }
  if (!b) return;
  const v = [b.x + b.vx * 0.1 - x, b.y + mi(b) - y, b.z + b.vz * 0.1 - z],
    l = H(...v) || 1;
  S.dit({ k: 'mou', id: p.id, p: [x, y, z].map(R2), v: v.map((q) => R2((q / l) * TIRS.mouchette.v)) });
}
// ---------------------------------------------------------------- un pas, et les messages
export function pasModes(S, dt) {
  if (S.mode === 'zone') pasZone(S, dt);
  if (S.avecCaisses) pasCaisses(S, dt);
  for (const p of S.J.values()) {
    if (p.boost && (p.boost.t -= dt) <= 0) {
      p.boost = null;
      calcule(S, p);
      S.fxp({ t: 'boostfin', id: p.id });
    }
    if (S.auth && S.etat === 'jeu') pasMouches(S, p, dt);
  }
}
export const MESSAGES = {
  col(S, e) {
    S.col = { x: e.x, y: e.y, z: e.z, t: 0 };
    S.fxp({ t: 'col', x: e.x, y: e.y, z: e.z });
  },
  pts(S, e) {
    for (const [i, n] of e.L) {
      const p = S.J.get(i);
      if (p) p.pts = (p.pts || 0) + n;
    }
    S.fxp({ t: 'pts', L: e.L });
  },
  caisse(S, e) {
    if (!CAISSES[e.g]) return;
    S.caisses.push({ i: e.i, x: e.x, y: e.y, z: e.z, g: e.g, t: 0 });
    S.fxp({ t: 'caisse', x: e.x, y: e.y, z: e.z, g: e.g });
  },
  prise(S, e) {
    const c = S.caisses.find((c) => c.i === e.i),
      p = S.J.get(e.id);
    if (!c || !p) return;
    c.pris = 1;
    p.boost = { k: c.g, t: CAISSES[c.g].t };
    calcule(S, p);
    S.fxp({ t: 'prise', id: p.id, g: c.g, x: c.x, y: c.y, z: c.z });
  },
  mou(S, e) {
    S.tirs.push({
      n: S.nid++,
      type: 'mouchette',
      id: e.id,
      x: e.p[0],
      y: e.p[1],
      z: e.p[2],
      vx: e.v[0],
      vy: e.v[1],
      vz: e.v[2],
      vie: TIRS.mouchette.vie,
      d: TIRS.mouchette.d,
      r: TIRS.mouchette.r,
      vus: new Set(),
      roul: 0,
      reb: 0,
    });
    S.fxp({ t: 'mou', id: e.id, x: e.p[0], y: e.p[1], z: e.p[2] });
  },
};
export const melange = (rnd) =>
  ORDRE.map((k) => [rnd(), k])
    .sort((a, b) => a[0] - b[0])
    .map((q) => q[1]);
