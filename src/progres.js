// Progression gardée sur l'appareil : boulons, atelier, finitions, maîtrise des robots, missions du jour, trophées, records. Sans affichage.
import { ORDRE } from './robots/index.js';
import { ATELIER, CARTES, REGLES } from './cartes.js';
import { FINITIONS } from './finitions.js';
import { FINALE } from './assaut.js';
import { CIRCUITS, medaille } from './course.js';
import { rng } from './robots/commun.js';
const CLE = 'territoire-p';
const neuf = () => ({
  v: 1,
  b: 0, // boulons
  at: {}, // atelier : niveau de chaque amélioration
  fi: [], // finitions achetées
  eq: {}, // finition portée par chaque robot
  xp: {}, // points de maîtrise de chaque robot
  c: {}, // compteurs, depuis toujours
  mx: {}, // meilleurs scores
  t: [], // trophées gagnés
  ca: [], // cartes déjà prises
  as: [null, null, null, null], // meilleur Assaut par niveau : { m, p }
  co: {}, // meilleur temps de chaque circuit : { t, g, k }
  de: {}, // défi du jour : { date: { m, p } }
  mi: { j: '', L: [] }, // missions du jour
});
const objet = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? o : {}),
  nombre = (o) => Object.fromEntries(Object.entries(objet(o)).filter(([, v]) => Number.isFinite(v) && v >= 0));
export let P = neuf();
export function charge() {
  let l = {};
  try {
    l = objet(JSON.parse(localStorage.getItem(CLE) || '{}'));
  } catch {}
  const n = neuf();
  P = {
    ...n,
    b: Number.isFinite(l.b) ? Math.max(0, l.b | 0) : 0,
    at: atelierValide(l.at),
    fi: Array.isArray(l.fi) ? l.fi.filter((k) => FINITIONS[k]?.prix) : [],
    eq: objet(l.eq),
    xp: nombre(l.xp),
    c: nombre(l.c),
    mx: nombre(l.mx),
    t: Array.isArray(l.t) ? l.t.filter((k) => TROPHEES[k]) : [],
    ca: Array.isArray(l.ca) ? l.ca.filter((k) => CARTES[k]) : [],
    as: Array.isArray(l.as) ? [0, 1, 2, 3].map((i) => (l.as[i]?.m > 0 ? l.as[i] : null)) : n.as,
    co: objet(l.co),
    de: objet(l.de),
    mi: Array.isArray(l.mi?.L) ? { j: String(l.mi.j), L: l.mi.L.filter((m) => MISSIONS[m?.k]) } : n.mi,
  };
  missions();
  return P;
}
export const garde = () => {
  try {
    localStorage.setItem(CLE, JSON.stringify(P));
  } catch {}
};
/** ce qu'un joueur annonce de son atelier, remis dans les limites */
export const atelierValide = (a) =>
  Object.fromEntries(
    Object.keys(ATELIER)
      .map((k) => [k, Math.max(0, Math.min(ATELIER[k].prix.length, objet(a)[k] | 0))])
      .filter(([, n]) => n),
  );
export const finValide = (f) => (typeof f === 'string' && Object.hasOwn(FINITIONS, f) && !FINITIONS[f].cache ? f : '');

// ---------------------------------------------------------------- jour
const deux = (n) => String(n).padStart(2, '0');
export const jour = (d = new Date()) => `${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())}`;
const graine = (t) => [...t].reduce((s, c) => (Math.imul(s, 31) + c.charCodeAt(0)) >>> 0, 7);
const pige = (r, L) => L[(r() * L.length) | 0];

// ---------------------------------------------------------------- compteurs
// Pendant la partie on compte ici ; au bilan tout est versé dans P.c, les missions et les trophées.
export const compte = (k, n = 1) => {
  P.c[k] = (P.c[k] || 0) + n;
  for (const m of P.mi.L)
    if (!m.ok && MISSIONS[m.k].c === k && !MISSIONS[m.k].max) m.n = Math.min(MISSIONS[m.k].n, m.n + n);
};
export const record = (k, v) => {
  for (const m of P.mi.L)
    if (!m.ok && MISSIONS[m.k].c === k && MISSIONS[m.k].max) m.n = Math.max(m.n, Math.min(MISSIONS[m.k].n, v));
  if (v <= (P.mx[k] || 0)) return false;
  P.mx[k] = v;
  return true;
};

// ---------------------------------------------------------------- missions du jour
/** c : compteur, n : but, b : boulons gagnés, max : en une seule partie */
export const MISSIONS = {
  m1: { t: 'Démonte 80 machines à l’Assaut', c: 'machines', n: 80, b: 50, mode: 'assaut' },
  m2: { t: 'Démonte 200 machines à l’Assaut', c: 'machines', n: 200, b: 90, mode: 'assaut' },
  m3: { t: 'Atteins la manche 6 en une partie', c: 'manche', n: 6, b: 50, max: 1, mode: 'assaut' },
  m4: { t: 'Atteins la manche 11 en une partie', c: 'manche', n: 11, b: 90, max: 1, mode: 'assaut' },
  m5: { t: 'Démonte 2 géants', c: 'geants', n: 2, b: 70, mode: 'assaut' },
  m6: { t: 'Fais une série de 15 robots démontés', c: 'serie', n: 15, b: 50, max: 1 },
  m7: { t: 'Démonte 25 robots avec tes techniques', c: 'tech', n: 25, b: 50 },
  m8: { t: 'Étends ton territoire 3 fois', c: 'ter', n: 3, b: 50 },
  m9: { t: 'Attrape 2 puces dorées', c: 'dorees', n: 2, b: 60, mode: 'assaut' },
  m10: { t: 'Choisis 12 cartes', c: 'cartes', n: 12, b: 50, mode: 'assaut' },
  m11: { t: 'Gagne une partie, n’importe quel mode', c: 'victoires', n: 1, b: 50 },
  m12: { t: 'Démonte 20 robots adverses, hors Assaut', c: 'robots', n: 20, b: 60, mode: 'solo' },
  m13: { t: 'Marque 60 points dans la Zone', c: 'zone', n: 60, b: 60, mode: 'zone' },
  m14: { t: 'Change 12 fois de robot à la Mue', c: 'mues', n: 12, b: 60, mode: 'mue' },
  m15: { t: 'Termine 3 courses', c: 'courses', n: 3, b: 50, mode: 'course' },
  m16: { t: 'Ouvre 8 caisses', c: 'caisses', n: 8, b: 50 },
  m17: { t: 'Joue avec 3 robots différents', c: 'varie', n: 3, b: 50 },
  m18: { t: 'Gagne au cache-cache', c: 'cache', n: 1, b: 60, mode: 'cache' },
};
export const PRIME_JOUR = 80;
/** les trois missions du jour ; elles changent à minuit */
export function missions() {
  const j = jour();
  if (P.mi.j === j) return P.mi.L;
  const r = rng(graine('missions' + j)),
    L = [];
  // toujours une de l'Assaut, une d'un autre mode, une libre
  const T = Object.keys(MISSIONS),
    f = [
      (k) => MISSIONS[k].mode === 'assaut',
      (k) => MISSIONS[k].mode && MISSIONS[k].mode !== 'assaut',
      (k) => !MISSIONS[k].mode,
    ];
  for (const q of f) L.push({ k: pige(r, T.filter(q)), n: 0, ok: 0 });
  P.mi = { j, L, R: [] };
  return L;
}

// ---------------------------------------------------------------- défi du jour : même robot, mêmes règles pour tout le monde, sans atelier
export function defi(j = jour()) {
  const r = rng(graine('defi' + j)),
    kind = pige(r, ORDRE),
    R = Object.keys(REGLES).filter((k) => k !== 'verre'),
    a = pige(r, R),
    b = pige(
      r,
      R.filter((k) => k !== a && !(['minus', 'geants'].includes(k) && ['minus', 'geants'].includes(a))),
    );
  return { j, kind, regles: r() < 0.5 ? [a] : [a, b], niv: 1 };
}

// ---------------------------------------------------------------- maîtrise
export const NIV_MAX = 20,
  xpDe = (n) => 60 * n * (n + 1); // points pour atteindre le niveau n
export const maitrise = (k) => {
  const x = P.xp[k] || 0;
  let n = 0;
  while (n < NIV_MAX && x >= xpDe(n + 1)) n++;
  return { n, x, f: n === NIV_MAX ? 1 : (x - xpDe(n)) / (xpDe(n + 1) - xpDe(n)) };
};
export const grade = (n) =>
  n >= 20 ? 'Légende' : n >= 15 ? 'Maître' : n >= 10 ? 'Expert' : n >= 5 ? 'Mécano' : 'Apprenti';

// ---------------------------------------------------------------- trophées. v : [où on en est, but]
const c = (k, n) => () => [P.c[k] || 0, n],
  m = (k, n) => () => [P.mx[k] || 0, n],
  nv = () => ORDRE.map((k) => maitrise(k).n);
export const TROPHEES = {
  premier: {
    n: 'Première vis',
    d: 'Démonte ton premier robot.',
    ic: 'exec',
    b: 20,
    v: () => [Math.min(1, (P.c.machines || 0) + (P.c.robots || 0)), 1],
  },
  casse100: {
    n: 'Ferrailleur',
    d: 'Démonte 100 machines ou robots.',
    ic: 'exec',
    b: 40,
    v: () => [(P.c.machines || 0) + (P.c.robots || 0), 100],
  },
  casse1000: {
    n: 'Casse automobile',
    d: 'Démonte 1 000 machines ou robots.',
    ic: 'exec',
    b: 150,
    v: () => [(P.c.machines || 0) + (P.c.robots || 0), 1000],
  },
  casse5000: {
    n: 'Usine de recyclage',
    d: 'Démonte 5 000 machines ou robots.',
    ic: 'exec',
    b: 400,
    v: () => [(P.c.machines || 0) + (P.c.robots || 0), 5000],
  },
  manche5: { n: 'Plus grand que toi', d: 'Bats ton premier géant.', ic: 'geant', b: 40, v: c('geants', 1) },
  manche10: { n: 'Deux chiffres', d: 'Atteins la manche 10 de l’Assaut.', ic: 'assaut', b: 60, v: m('manche', 10) },
  manche20: {
    n: 'La chambre est à toi',
    d: `Termine la manche ${FINALE} de l’Assaut.`,
    ic: 'assaut',
    b: 300,
    v: m('finie', FINALE),
  },
  manche30: { n: 'Il est tard', d: 'Atteins la manche 30.', ic: 'lune', b: 400, v: m('manche', 30) },
  costaud: {
    n: 'Cœur bien accroché',
    d: 'Atteins la manche 10 en Costaud ou en Redoutable.',
    ic: 'rage',
    b: 150,
    v: m('mancheDure', 10),
  },
  geants13: {
    n: 'Collection de géants',
    d: 'Bats les treize robots en version géante.',
    ic: 'geant',
    b: 300,
    v: () => [ORDRE.filter((k) => P.c['g_' + k]).length, ORDRE.length],
  },
  serie20: { n: 'Pas le temps de respirer', d: 'Fais une série de 20.', ic: 'suite', b: 60, v: m('serie', 20) },
  serie50: { n: 'Tapis roulant', d: 'Fais une série de 50.', ic: 'suite', b: 200, v: m('serie', 50) },
  fusion1: {
    n: 'Soudure',
    d: 'Prends une carte de fusion.',
    ic: 'volcan',
    b: 60,
    v: () => [P.ca.filter((k) => CARTES[k].r === 4).length, 1],
  },
  fusions: {
    n: 'Chimie complète',
    d: 'Prends chacune des neuf fusions, en autant de parties que tu veux.',
    ic: 'orage',
    b: 300,
    v: () => [P.ca.filter((k) => CARTES[k].r === 4).length, Object.values(CARTES).filter((q) => q.r === 4).length],
  },
  cartes: {
    n: 'Le jeu entier',
    d: 'Essaie toutes les cartes au moins une fois.',
    ic: 'multi',
    b: 250,
    v: () => [P.ca.length, Object.keys(CARTES).length],
  },
  dorees10: { n: 'Chercheur d’or', d: 'Attrape 10 puces dorées.', ic: 'aimant', b: 120, v: c('dorees', 10) },
  ter25: { n: 'Chez moi', d: 'Étends 25 territoires.', ic: 'territoire', b: 80, v: c('ter', 25) },
  tech100: { n: 'Technicien', d: 'Démonte 100 robots avec tes techniques.', ic: 'tech', b: 80, v: c('tech', 100) },
  aerien: {
    n: 'Pieds jamais par terre',
    d: 'Démonte 50 robots en plein vol.',
    ic: 'reservoir',
    b: 80,
    v: c('vol', 50),
  },
  victoires: { n: 'Dix de gagnées', d: 'Gagne 10 parties, hors Assaut.', ic: 'solo', b: 100, v: c('victoires', 10) },
  redoutable: {
    n: 'Sans trembler',
    d: 'Gagne une partie contre des robots Redoutables.',
    ic: 'rage',
    b: 150,
    v: c('victoiresDures', 1),
  },
  mue: { n: 'Treize vies', d: 'Gagne une partie de la Mue.', ic: 'mue', b: 80, v: c('v_mue', 1) },
  zone: { n: 'Pas bouger', d: 'Gagne 3 parties de la Zone.', ic: 'zone', b: 80, v: c('v_zone', 3) },
  cache3: { n: 'Introuvable', d: 'Gagne 3 fois au cache-cache.', ic: 'cache', b: 80, v: c('cache', 3) },
  courses: {
    n: 'Quatre fois l’or',
    d: 'Décroche la médaille d’or sur les quatre circuits.',
    ic: 'course',
    b: 300,
    v: () => [CIRCUITS.filter((_, i) => P.co[i] && medaille(i, P.co[i].t) === 'or').length, CIRCUITS.length],
  },
  medailles: {
    n: 'Sur le podium',
    d: 'Gagne une médaille sur chaque circuit.',
    ic: 'course',
    b: 100,
    v: () => [CIRCUITS.filter((_, i) => P.co[i] && medaille(i, P.co[i].t)).length, CIRCUITS.length],
  },
  folles: {
    n: 'Aucune règle',
    d: 'Joue avec les dix règles folles.',
    ic: 'verre',
    b: 100,
    v: () => [Object.keys(REGLES).filter((k) => P.c['r_' + k]).length, Object.keys(REGLES).length],
  },
  expert: {
    n: 'Mon robot à moi',
    d: 'Monte un robot au niveau 10.',
    ic: 'oeil',
    b: 120,
    v: () => [Math.max(...nv()), 10],
  },
  tous: {
    n: 'Toute la bande',
    d: 'Monte les treize robots au niveau 3.',
    ic: 'equipes',
    b: 250,
    v: () => [nv().filter((n) => n >= 3).length, ORDRE.length],
  },
  atelier: {
    n: 'Établi complet',
    d: 'Achète toutes les améliorations de l’atelier.',
    ic: 'atelier',
    b: 0,
    v: () => [
      Object.keys(ATELIER).filter((k) => (P.at[k] || 0) >= ATELIER[k].prix.length).length,
      Object.keys(ATELIER).length,
    ],
  },
  defis5: { n: 'Rendez-vous', d: 'Joue 5 défis du jour.', ic: 'defis', b: 100, v: () => [Object.keys(P.de).length, 5] },
};
/** missions finies et trophées gagnés depuis la dernière fois ; verse les boulons. Rend la liste à annoncer */
export function verifie() {
  const L = [];
  for (const q of P.mi.L)
    if (!q.ok && q.n >= MISSIONS[q.k].n) {
      q.ok = 1;
      P.b += MISSIONS[q.k].b;
      L.push({ s: 'mission', n: MISSIONS[q.k].t, b: MISSIONS[q.k].b, ic: 'defis' });
      if (P.mi.L.every((r) => r.ok)) {
        P.b += PRIME_JOUR;
        L.push({ s: 'mission', n: 'Les trois missions du jour', b: PRIME_JOUR, ic: 'defis' });
      }
    }
  for (const k in TROPHEES)
    if (!P.t.includes(k)) {
      const T = TROPHEES[k],
        [a, b] = T.v();
      if (a < b) continue;
      P.t.push(k);
      P.b += T.b;
      L.push({ s: 'trophee', n: T.n, b: T.b, ic: T.ic });
      for (const f in FINITIONS)
        if (FINITIONS[f].cond === k) L.push({ s: 'finition', n: FINITIONS[f].n, b: 0, ic: 'atelier' });
    }
  if (L.length) garde();
  return L;
}

// ---------------------------------------------------------------- achats
export const possede = (f) => !f || P.fi.includes(f) || (FINITIONS[f].cond && P.t.includes(FINITIONS[f].cond));
export const finDe = (k) => (possede(P.eq[k] || '') ? finValide(P.eq[k]) : '');
export function achete(k) {
  const n = P.at[k] || 0,
    prix = ATELIER[k].prix[n];
  if (prix === undefined || P.b < prix) return false;
  P.b -= prix;
  P.at[k] = n + 1;
  garde();
  return true;
}
export function achetteFin(f) {
  if (possede(f) || !FINITIONS[f].prix || P.b < FINITIONS[f].prix) return false;
  P.b -= FINITIONS[f].prix;
  P.fi.push(f);
  garde();
  return true;
}

// ---------------------------------------------------------------- bilan d'une partie
/** r : { mode, kind, niv, win, k, m manche atteinte, finie, boul, pts, serie, t secondes, circuit, trace, defi, robots joués }
 * rend { b boulons, L lignes, xp, avant, apres, record } */
export function bilan(r) {
  const L = [],
    av = maitrise(r.kind),
    G = [1, 1.25, 1.5, 1.9][r.niv] || 1;
  let b = 0,
    xp = 0,
    neuf = '';
  const plus = (n, v) => {
    v = Math.round(v);
    if (v > 0) L.push([n, v]);
    b += Math.max(0, v);
  };
  compte('parties');
  if (!P.mi.R?.includes(r.kind)) {
    (P.mi.R ??= []).push(r.kind);
    compte('varie');
  }
  for (const k of r.regles || []) compte('r_' + k);
  if (r.mode === 'assaut') {
    plus('Boulons ramassés', r.boul);
    if (r.finie >= FINALE) plus(`Manche ${FINALE} battue`, 150);
    xp = r.pts / 22;
    record('manche', r.m);
    record('finie', r.finie);
    if (r.niv >= 2) record('mancheDure', r.m);
    if (r.defi) {
      const a = P.de[r.defi];
      if (!a) plus('Défi du jour', 60);
      if (!a || r.pts > a.p) P.de[r.defi] = { m: r.m, p: r.pts };
      if (a && r.pts > a.p) neuf = 'Nouveau record sur le défi du jour';
      const D = Object.keys(P.de).sort();
      // seuls les derniers jours comptent à l'écran ; au-delà on garde un an
      while (D.length > 366) delete P.de[D.shift()];
    } else {
      const a = P.as[r.niv];
      if (!a || r.pts > a.p) {
        if (a) neuf = 'Nouveau record';
        P.as[r.niv] = { m: Math.max(r.m, a?.m || 0), p: r.pts };
      } else if (r.m > a.m) a.m = r.m;
    }
  } else if (r.mode === 'course') {
    if (r.t) {
      const a = P.co[r.circuit],
        o = a ? medaille(r.circuit, a.t) : '',
        n = medaille(r.circuit, r.t),
        W = { bronze: 25, argent: 50, or: 100 },
        val = (q) => (q === 'or' ? 175 : q === 'argent' ? 75 : q === 'bronze' ? 25 : 0);
      compte('courses');
      plus('Course terminée', 6);
      if (val(n) > val(o))
        plus('Médaille ' + { or: 'd’or', argent: 'd’argent', bronze: 'de bronze' }[n], val(n) - val(o) || W[n]);
      if (!a || r.t < a.t) {
        P.co[r.circuit] = { t: r.t, g: r.trace, k: r.kind };
        neuf = a ? `Record battu de ${(a.t - r.t).toFixed(2).replace('.', ',')} s` : 'Premier temps enregistré';
      }
      xp = 40;
    }
  } else {
    const fini = r.fini !== false;
    plus('Robots démontés', r.k * 2 * G);
    if (r.mode === 'zone') plus('Points de la Zone', r.zone * 0.4 * G);
    if (r.win) plus('Victoire', 25 * G);
    else if (fini) plus('Partie finie', 8);
    xp = r.k * 14 + (r.zone || 0) * 2 + (r.win ? 90 : fini ? 30 : 0);
    if (r.win && r.contre) {
      compte('v_' + r.mode);
      compte(r.mode === 'cache' ? 'cache' : 'victoires');
      if (r.mode === 'cache') compte('victoires');
      if (r.niv >= 3 && r.mode !== 'cache') compte('victoiresDures');
    }
  }
  if (r.serie) record('serie', r.serie);
  xp = Math.round(xp * (r.mode === 'assaut' ? 1 : G));
  P.xp[r.kind] = (P.xp[r.kind] || 0) + xp;
  const ap = maitrise(r.kind);
  if (ap.n > av.n)
    plus(`Maîtrise niveau ${ap.n}`, 15 * (ap.n - av.n) + (Math.floor(ap.n / 5) - Math.floor(av.n / 5)) * 60);
  P.b += b;
  const N = verifie();
  garde();
  return { b, L, xp, avant: av, apres: ap, record: neuf, N };
}
