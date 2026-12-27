// Mode Assaut : manches de plus en plus dures, boss géants, butin et cartes. Sans image. L'hôte décide (S.auth), les invités suivent les messages.
import { PERSOS, ORDRE } from './robots/index.js';
import { ENNEMIS } from './ennemis.js';
import { Bot, Machin, graphe } from './bot.js';
import { H } from './robots/commun.js';
import { solSous, voit, pousse as pousseMurs, RAYON } from './arene.js';
import { calcule, tirage, CARTES } from './cartes.js';
/** réglages par niveau. vie, dgt : force des machines ; n : leur nombre ; vies : remontages au départ ; L : adresse */
export const NIVA = [
  { vie: 0.72, dgt: 0.4, n: 0.8, vies: 2, prime: 1, L: { err: 0.17, rot: 3.2, reac: 0.85, tech: 0.35, jet: 2 } },
  { vie: 0.92, dgt: 0.64, n: 0.95, vies: 1, prime: 1.3, L: { err: 0.11, rot: 4.4, reac: 0.55, tech: 0.6, jet: 3 } },
  { vie: 1.05, dgt: 0.82, n: 1.08, vies: 1, prime: 1.7, L: { err: 0.07, rot: 5.6, reac: 0.4, tech: 0.85, jet: 4 } },
  { vie: 1.2, dgt: 1.05, n: 1.2, vies: 1, prime: 2.3, L: { err: 0.045, rot: 7.5, reac: 0.28, tech: 1.2, jet: 6 } },
];
export const FINALE = 20; // la manche à battre ; après, c'est sans fin
/** manches spéciales : une toutes les cinq manches, plus le boss */
export const THEMES = {
  essaim: { n: 'Essaim', d: 'Des puces, rien que des puces.', des: 3, L: ['puce'], k: 1.5 },
  ruche: { n: 'La ruche', d: 'Ils arrivent tous par les airs.', des: 3, L: ['frelon', 'frelon', 'soudeur'], k: 1.05 },
  poudriere: {
    n: 'Poudrière',
    d: 'Tire dessus de loin : elles s’emportent entre elles.',
    des: 3,
    L: ['meche', 'meche', 'puce'],
    k: 1.25,
  },
  lune: { n: 'Plus de poids', d: 'On saute haut, on retombe doucement.', des: 3, regles: ['lune'], k: 1 },
  presses: { n: 'Heure de pointe', d: 'Tout le monde est pressé, toi aussi.', des: 8, regles: ['presses'], k: 0.9 },
  minus: { n: 'Tout petits', d: 'Elles sont minuscules. Toi aussi.', des: 8, regles: ['minus'], k: 1.1 },
  copies: { n: 'Les copies', d: 'De vrais robots, avec leurs vraies techniques.', des: 8, L: ['copie'], k: 0.8 },
  folles: {
    n: 'Techniques folles',
    d: 'Tes techniques reviennent quatre fois plus vite. Vide-les.',
    des: 3,
    regles: ['folles'],
    k: 1.45,
  },
  blindes: {
    n: 'Colonne blindée',
    d: 'Contourne-les : leur plaque arrête tout de face.',
    des: 13,
    L: ['blinde', 'soudeur', 'tourelle'],
    k: 1.05,
  },
};
const COPIE = { cout: 6, des: 11, pts: 90 },
  R2 = (v) => Math.round(v * 100) / 100,
  humains = (S) => [...S.J.values()].filter((p) => !p.foe && (!p.bot || p.bot.humain)),
  joueurs = (S) => [...S.J.values()].filter((p) => !p.foe),
  machines = (S) => [...S.J.values()].filter((p) => p.foe),
  /** croissance de la vie des machines au fil des manches */
  pousse = (m) => 1 + 0.1 * (m - 1) + 0.0105 * (m - 1) ** 2,
  niv = (S) => NIVA[S.niv] || NIVA[1];
export const etatInitial = (S) => ({
  m: 0,
  ph: 'debut',
  t: 0,
  vies: niv(S).vies,
  boul: 0,
  pts: 0,
  reste: 0,
  theme: '',
  boss: 0,
  tues: 0,
  geants: 0,
  gagne: 0,
});
const change = (S, v) => S.dit({ k: 'as', v });

// ---------------------------------------------------------------- arrivée des machines
let places = null;
function endroit(S, sol, vole) {
  places ??= graphe().filter((n) => n.v.length > 2 && !n.T && !n.pl && n.y < 13);
  const J = joueurs(S).filter((p) => !p.mort);
  let b = places[0],
    bs = -1e9;
  for (let i = 0; i < 18; i++) {
    const n = places[(S.rnd() * places.length) | 0];
    if (sol && n.y > 1) continue;
    let s = S.rnd() * 5;
    for (const p of J) {
      const d = H(n.x - p.x, (n.y - p.y) * 1.4, n.z - p.z);
      s -= d < 6 ? 30 : Math.max(0, d - 13) * 0.8;
      if (voit(n, p)) s -= 3;
    }
    if (s > bs) {
      bs = s;
      b = n;
    }
  }
  return { x: b.x, y: b.y + (vole ? 2 : 0.05), z: b.z };
}
/** fait entrer une machine, une copie ou un boss. o : ech, pv, nom, boss */
export function arrive(S, kind, q, o = {}) {
  if (!S.auth || S.etat !== 'jeu') return;
  const N = niv(S),
    P = PERSOS[kind],
    j = humains(S).length + joueurs(S).filter((p) => p.bot && !p.bot.humain).length * 0.5;
  q ??= endroit(S, o.boss, P.vole);
  // jamais dans un mur : une machine cassée contre un meuble en lâche d'autres à côté
  pousseMurs(q, RAYON);
  S.nf = (S.nf || 999) + 1;
  const pv = Math.round(
    (o.pv || P.hp) * N.vie * pousse(Math.max(1, S.as.m)) * (1 + (o.boss ? 0.6 : 0.18) * (Math.max(1, j) - 1)),
  );
  S.dit({
    k: 'foe',
    id: S.nf,
    kind,
    x: R2(q.x),
    y: R2(q.y),
    z: R2(q.z),
    ech: o.ech || P.ech || 1,
    pv,
    nom: o.nom || P.n,
    boss: o.boss ? 1 : 0,
    copie: o.copie ? 1 : 0,
  });
  const p = S.J.get(S.nf);
  const dgt = N.dgt * (1 + 0.035 * (S.as.m - 1));
  if (P.foe) p.bot = new Machin({ esq: 0, doux: 0.25, jauge: 0, raf: null, ...N.L, dgt });
  else if (o.boss)
    p.bot = new Bot({
      esq: 0.12,
      doux: 0.25,
      jauge: 1.3,
      raf: [1.5, 1.3],
      ...N.L,
      tech: N.L.tech * 0.8 + 0.15,
      rot: N.L.rot * 0.75,
      jet: 9,
      dgt: dgt * 0.72,
    });
  else p.bot = new Bot({ esq: 0.1, doux: 0.25, jauge: 0, raf: [1, 1.2], ...N.L, dgt: dgt * 0.62 });
  return p;
}
function prepare(S) {
  const A = S.as,
    N = niv(S),
    m = A.m + 1,
    j = joueurs(S).length,
    boss = m % 5 === 0;
  let th = '';
  if (!boss && m % 5 === 3) {
    const L = Object.keys(THEMES).filter((k) => THEMES[k].des <= m && k !== S.dth);
    th = S.dth = L[(S.rnd() * L.length) | 0];
  }
  const T = THEMES[th],
    // une manche emploie peu de sortes de machines, mais jamais les mêmes deux fois de suite
    dispo = Object.keys(ENNEMIS).filter((k) => ENNEMIS[k].des <= m),
    neuves = dispo.filter((k) => ENNEMIS[k].des === m);
  let sortes = T?.L || [];
  if (!sortes.length) {
    const L = dispo.slice().sort(() => S.rnd() - 0.5);
    sortes = [...new Set([...neuves, ...L])].slice(0, Math.min(4, 2 + (m >> 2)));
    if (m >= COPIE.des && S.rnd() < 0.5) sortes.push('copie');
  }
  let b = (4.5 + 2.35 * m + 0.03 * m * m) * N.n * (1 + 0.6 * (j - 1)) * (T?.k || 1) * (boss ? 0.42 : 1);
  const F = [];
  while (b > 0.4 && F.length < 90) {
    const k = sortes[(S.rnd() * sortes.length) | 0],
      c = k === 'copie' ? COPIE.cout : ENNEMIS[k].cout;
    if (c > b + 1.5) {
      b -= 1;
      F.push('puce');
      continue;
    }
    b -= c;
    F.push(k);
  }
  F.sort(() => S.rnd() - 0.5);
  if (!boss && m >= 2 && m % 3 === 2) F.splice((F.length * 0.4) | 0, 0, 'doree');
  S.file = F;
  S.bossF = boss ? (m >= FINALE ? 2 : 1) : 0;
  S.sortT = 0.4;
  change(S, { m, ph: 'combat', t: 0, theme: th, boss: boss ? 1 : 0, reste: F.length + S.bossF });
  if (T?.regles) S.dit({ k: 'regles', L: [...(S.regles0 || []), ...T.regles] });
}
function entreBoss(S) {
  S.bossVus ??= [];
  let L = ORDRE.filter((k) => !S.bossVus.includes(k) && !joueurs(S).some((p) => p.kind === k));
  if (!L.length) {
    S.bossVus = [];
    L = ORDRE.slice();
  }
  const k = L[(S.rnd() * L.length) | 0];
  S.bossVus.push(k);
  arrive(S, k, null, { boss: 1, ech: 2.05, pv: 330, nom: PERSOS[k].n + ' géant' });
}
// ---------------------------------------------------------------- cartes
function offre(S, p, n, belle) {
  const at = p.at || {},
    L = tirage(p, S.rnd, S.as.m, { flair: at.flair, belle });
  if (!L.length) return (p.offre = null);
  S.dit({ k: 'offre', id: p.id, L, n, r: p.relances ?? 0, b: belle ? 1 : 0 });
  if (p.bot) choisir(S, p, (S.rnd() * L.length) | 0);
}
/** i : 0 à 2, 'r' pour relancer, 'p' pour passer (soin et boulons) */
export function choisir(S, p, i) {
  const O = p?.offre;
  if (!S.auth || !O || S.as?.ph !== 'cartes') return;
  if (i === 'r') {
    if ((p.relances || 0) <= 0) return;
    p.relances--;
    return offre(S, p, O.n, O.b);
  }
  if (i !== 'p' && !O.L[i]) return;
  S.dit({ k: 'carte', id: p.id, c: i === 'p' ? '' : O.L[i] });
  if (O.n > 1) offre(S, p, O.n - 1, 0);
}
/** cartes ouvertes à tous les joueurs ; n : combien chacun en prend */
function cartes(S, n, belle) {
  change(S, { ph: 'cartes', t: 0 });
  for (const p of joueurs(S)) {
    const k = typeof n === 'function' ? n(p) : n;
    if (k > 0) offre(S, p, k, belle);
  }
}
function finManche(S) {
  const A = S.as,
    m = A.m;
  if (THEMES[A.theme]?.regles) S.dit({ k: 'regles', L: S.regles0 || [] });
  S.bossFini = A.boss;
  const gagne = m >= FINALE ? 1 : 0;
  change(S, {
    ph: 'calme',
    t: 0,
    reste: 0,
    boul: A.boul + 4 + m + (A.boss ? 25 : 0),
    pts: A.pts + m * 50,
    geants: A.geants + (A.boss ? S.bossN || 1 : 0),
    gagne,
  });
  for (const p of joueurs(S)) {
    if (p.hors) {
      p.hors = false;
      revient(S, p);
    } else if (!p.mort) S.dit({ k: 'soin', id: p.id, hp: Math.min(p.max, Math.round(p.hp + p.max * 0.35)) });
  }
}
function revient(S, p) {
  p.mort = 0;
  S.place(p);
  S.dit({ k: 'nait', id: p.id, x: p.x, y: p.y, z: p.z });
}
/** le robot d'un joueur est en pièces : remontage, attente, ou fin de la partie. Rend vrai s'il reste à terre */
export function aTerre(S, p) {
  const A = S.as,
    allie = p.bot && !p.bot.humain;
  if (!allie && A.vies > 0) {
    change(S, { vies: A.vies - 1 });
    revient(S, p);
    p.inv = 3.5;
    // le retour fait de la place
    S.dit({ k: 'ecl', x: R2(p.x), y: R2(p.y + 0.8), z: R2(p.z), r: 6 });
    S.autour(p.x, p.y + 0.8, p.z, 7, (q) => {
      if (S.ennemi(p, q)) {
        S.blesse(q, q.boss ? 20 : 45, p.id, 'fort', { sec: 1 });
        const l = Math.max(0.6, H(q.x - p.x, q.z - p.z));
        S.impulsion(q, ((q.x - p.x) / l) * 16, 7, ((q.z - p.z) / l) * 16);
      }
    });
    return false;
  }
  p.mort = 0.6;
  p.hors = true;
  if (humains(S).every((q) => q.hors) && S.etat === 'jeu') S.dit({ k: 'fin', g: 1 });
  return true;
}
// ---------------------------------------------------------------- un pas
export function pasAssaut(S, dt) {
  const A = S.as;
  A.t += dt;
  // le butin tombe, puis rejoint le joueur le plus proche
  const J = joueurs(S).filter((p) => !p.mort);
  for (const b of S.butin) {
    b.t += dt;
    if (b.pris) continue;
    if (!b.sol) {
      b.vy -= 18 * dt;
      b.x += b.vx * dt;
      b.z += b.vz * dt;
      b.y += b.vy * dt;
      const g = solSous(b.x, b.z, b.y + 0.4)[0] + 0.3;
      if (b.y < g) {
        b.y = g;
        b.sol = 1;
      }
    }
    if (b.t < 0.45) continue;
    let c = null,
      cs = 1e9;
    for (const p of J) {
      if (b.g === 's' && p.hp >= p.max) continue;
      const d = H(p.x - b.x, p.y + 0.6 - b.y, p.z - b.z),
        r = A.ph === 'combat' ? 3.4 * p.st.aim : 90;
      if (d < r && d < cs) {
        cs = d;
        c = p;
      }
    }
    if (!c) continue;
    b.v = Math.min(26, (b.v || 5) + 34 * dt);
    const k = Math.min(1, (b.v * dt) / (cs || 1));
    b.x += (c.x - b.x) * k;
    b.y += (c.y + 0.7 - b.y) * k;
    b.z += (c.z - b.z) * k;
    b.sol = 1;
    if (S.auth && cs < 1) S.dit({ k: 'ram', i: b.i, id: c.id });
  }
  S.butin = S.butin.filter((b) => !b.pris && b.t < 40);
  if (!S.auth || S.etat !== 'jeu') return;
  // tout le monde est à terre, par exemple quand le dernier debout quitte le salon
  const hu = humains(S);
  if (hu.length && hu.every((p) => p.hors)) return S.dit({ k: 'fin', g: 1 });
  if (A.ph === 'debut') {
    if (A.t < 0.4) return;
    for (const p of joueurs(S)) p.relances = 1 + (p.at?.relance || 0);
    const v = humains(S).reduce((s, p) => s + (p.at?.rechange || 0), 0);
    if (v) change(S, { vies: A.vies + v });
    if (joueurs(S).some((p) => p.at?.depart)) cartes(S, (p) => p.at?.depart || 0);
    else change(S, { ph: 'pause', t: 0 });
  } else if (A.ph === 'pause') {
    if (A.t > 2.4) prepare(S);
  } else if (A.ph === 'calme') {
    if (A.t > (S.bossFini ? 2.6 : 1.7)) cartes(S, S.bossFini ? 2 : 1, S.bossFini);
  } else if (A.ph === 'cartes') {
    const L = joueurs(S).filter((p) => p.offre);
    if (S.limite && A.t > S.limite) for (const p of L) choisir(S, p, 0);
    if (!L.length && A.t > 0.3) change(S, { ph: 'pause', t: 0 });
  } else if (A.ph === 'combat') {
    const M = machines(S).filter((p) => !p.mort),
      max = Math.min(S.maxFoe || 15, 5 + A.m * 0.75 + J.length * 1.5);
    if (S.bossF > 0 && A.t > 1.2 + (2 - S.bossF)) {
      S.bossN = Math.max(S.bossN || 0, S.bossF);
      S.bossF--;
      entreBoss(S);
    }
    if (S.file.length && (S.sortT -= dt) <= 0 && M.length < max) {
      S.sortT = Math.max(0.35, 1.25 - A.m * 0.04) * (A.boss ? 2.6 : 1) * (0.7 + S.rnd() * 0.6);
      const n = Math.min(S.file.length, 1 + ((S.rnd() * Math.min(4, 1.4 + A.m * 0.2)) | 0)),
        q = endroit(S, 0, 0);
      for (let i = 0; i < n; i++) {
        const k = S.file.pop();
        if (k === 'copie') {
          const r = ORDRE[(S.rnd() * ORDRE.length) | 0];
          arrive(S, r, null, { ech: 0.92, pv: 42, nom: 'Copie de ' + PERSOS[r].n, copie: 1 });
        } else
          arrive(
            S,
            k,
            ENNEMIS[k].cout < 2 && !ENNEMIS[k].vole
              ? { x: q.x + (S.rnd() - 0.5), y: q.y, z: q.z + (S.rnd() - 0.5) }
              : null,
          );
      }
    }
    // la puce dorée s'en va si on la laisse filer
    for (const p of M) if (p.kind === 'doree' && (p.age = (p.age || 0) + dt) > 26) S.dit({ k: 'ote', id: p.id });
    // une machine coincée loin de tous revient dans la partie
    if (!S.file.length && M.length < 5)
      for (const p of M)
        if ((p.perdu = p.bot?.vu ? 0 : (p.perdu || 0) + dt) > 9) {
          p.perdu = 0;
          Object.assign(p, endroit(S, p.boss, PERSOS[p.kind].vole), { vx: 0, vy: 0, vz: 0 });
          if (p.bot) p.bot.ch = [];
        }
    const r = S.file.length + S.bossF + M.length;
    if (r !== A.reste) change(S, { reste: r });
    if (!r && A.t > 1) finManche(S);
  }
}
/** une machine vient d'être démontée (hôte) : butin, explosion, soins */
export function butinDe(S, p, q) {
  const A = S.as,
    N = niv(S),
    P = PERSOS[p.kind],
    v = p.boss ? 40 : p.kind === 'doree' ? 25 : p.copie ? 7 : P.cout || 1,
    n = p.boss ? 12 : p.kind === 'doree' ? 9 : Math.min(4, Math.ceil(v / 2)),
    L = [];
  const met = (g, w) => {
    const a = S.rnd() * 6.283,
      k = 1.5 + S.rnd() * (p.boss ? 6 : 3);
    L.push([(S.nb = (S.nb || 0) + 1), g, R2(w), R2(Math.cos(a) * k), R2(4 + S.rnd() * 3), R2(Math.sin(a) * k)]);
  };
  for (let i = 0; i < n; i++) met('b', (v * N.prime * 0.75) / n);
  const bas = q && !q.foe && q.hp < q.max * 0.5;
  if (p.boss || S.rnd() < (bas ? 0.13 : 0.05)) met('s', 22);
  if (!p.boss && S.rnd() < 0.02) met('j', 30);
  S.dit({ k: 'butin', x: R2(p.x), y: R2(p.y + 0.6), z: R2(p.z), L });
  A.tues++;
}
/** messages de l'Assaut, reçus par tout le monde */
export const MESSAGES = {
  as(S, e) {
    Object.assign(S.as, e.v);
    S.fxp({ t: 'as', v: e.v });
  },
  regles(S, e) {
    S.regles = e.L;
    for (const p of S.J.values()) calcule(S, p);
  },
  foe(S, e) {
    if (S.J.has(e.id)) return;
    const p = S.ajoute(e.id, e.kind, e.nom, {
      eq: 1,
      foe: 1,
      ech0: e.ech,
      pv0: e.pv,
      boss: e.boss,
      copie: e.copie,
      fin: e.boss ? 'geant' : e.copie ? 'copie' : '',
      own: S.auth,
      en: [e.x, e.y, e.z],
    });
    S.fxp({ t: 'arrive', id: p.id, x: e.x, y: e.y, z: e.z, boss: e.boss });
  },
  ote(S, e) {
    const p = S.J.get(e.id);
    if (p) S.fxp({ t: 'parti', id: e.id, x: p.x, y: p.y, z: p.z, kind: p.kind });
    S.J.delete(e.id);
  },
  offre(S, e) {
    const p = S.J.get(e.id);
    if (!p) return;
    p.offre = { L: e.L.filter((k) => CARTES[k]), n: e.n, b: e.b };
    p.relances = e.r;
    S.fxp({ t: 'offre', id: e.id });
  },
  carte(S, e) {
    const p = S.J.get(e.id);
    if (!p) return;
    p.offre = null;
    if (e.c && CARTES[e.c]) {
      (p.ca ??= {})[e.c] = (p.ca[e.c] || 0) + 1;
      CARTES[e.c].pris?.(S, p);
      calcule(S, p);
    } else {
      p.hp = Math.min(p.max, p.hp + p.max * 0.3);
      S.as.boul += 12;
    }
    S.fxp({ t: 'carte', id: e.id, c: e.c });
  },
  butin(S, e) {
    for (const [i, g, v, vx, vy, vz] of e.L) S.butin.push({ i, g, val: v, x: e.x, y: e.y, z: e.z, vx, vy, vz, t: 0 });
  },
  ram(S, e) {
    const b = S.butin.find((b) => b.i === e.i),
      p = S.J.get(e.id);
    if (!b || b.pris) return;
    b.pris = 1;
    if (b.g === 'b') S.as.boul += b.val;
    else if (p && !p.mort && b.g === 's') p.hp = Math.min(p.max, p.hp + b.val);
    else if (p && b.g === 'j') p.jauge = Math.min(100, p.jauge + b.val);
    S.fxp({ t: 'ram', g: b.g, id: e.id, x: b.x, y: b.y, z: b.z });
  },
  ecl(S, e) {
    S.fxp({ t: 'ecl', x: e.x, y: e.y, z: e.z, r: e.r, c: e.c });
  },
  lien(S, e) {
    S.fxp({ t: 'lien', L: e.L, c: e.c });
  },
};
