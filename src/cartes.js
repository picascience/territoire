// Ce qui change la force d'un robot pendant une partie : cartes de l'Assaut, fusions, caisses, règles folles, améliorations de l'atelier.
// Sans image. Tout passe par p.st, que le moteur lit ; calcule(S, p) le refait à chaque changement.
import { PERSOS } from './robots/index.js';
/** valeurs neutres. Multiplicateurs à 1, ajouts à 0 */
export const NEUTRE = {
  dgt: 1, // dégâts de tout
  base: 1, // dégâts du tir seul
  tech: 1, // dégâts des techniques et du territoire
  pv: 0,
  pvk: 1,
  vit: 1,
  cad: 1, // cadence : plus haut, plus rapide
  rech: 1, // recharge des techniques
  vol: 1, // durée de vol
  recu: 1, // dégâts reçus
  crit: 0,
  critk: 2,
  vamp: 0, // vie rendue par robot démonté
  regen: 0, // vie par seconde
  multi: 0, // tirs en plus
  reb: 0, // rebonds en plus
  perce: 0, // cibles traversées
  gros: 1, // taille des tirs
  expl: 0, // part des dégâts du tir qui éclate autour
  feu: 0, // brûlure, dégâts par seconde
  gel: 0, // durée du ralentissement
  arc: 0, // nombre de cibles reliées par la foudre
  epine: 0, // dégâts rendus à qui te touche
  bouc: 0, // boucliers : un coup annulé toutes les 14 s / n
  esq: 0, // dégâts de l'onde d'esquive
  chute: 0, // dégâts de l'atterrissage
  mou: 0, // mouches alliées
  moud: 1, // leurs dégâts
  jauge: 1, // charge du territoire
  terl: 0, // secondes de territoire en plus
  aim: 1, // portée du ramassage
  exec: 0, // démonte sous cette part de vie
  rage: 0, // dégâts en plus quand la vie est basse
  echo: 0, // une technique repart toute seule
  mort: 0, // explosion des robots démontés
  reset: 0, // une élimination peut recharger une technique
  suite: 0, // dégâts en plus par palier de série
  ech: 1, // taille du robot
};
const pc = (v) => Math.round(v * 100) + ' %';
/** r : 1 commune, 2 rare, 3 épique, 4 fusion. max : nombre de fois. st(s, n) : effet de n exemplaires. d(n) : texte pour le niveau n */
export const CARTES = {
  // tir
  force: {
    n: 'Ressort tendu',
    r: 1,
    max: 6,
    ic: 'force',
    d: () => '+15 % de dégâts.',
    st: (s, n) => (s.dgt += 0.15 * n),
  },
  cadence: {
    n: 'Doigt léger',
    r: 1,
    max: 5,
    ic: 'cadence',
    d: () => 'Tu tires 14 % plus vite.',
    st: (s, n) => (s.cad += 0.14 * n),
  },
  gros: {
    n: 'Gros calibre',
    r: 1,
    max: 3,
    ic: 'gros',
    d: () => 'Tirs 45 % plus gros, +8 % de dégâts du tir.',
    st: (s, n) => {
      s.gros += 0.45 * n;
      s.base += 0.08 * n;
    },
  },
  crit: {
    n: 'Point faible',
    r: 1,
    max: 5,
    ic: 'crit',
    d: () => '+10 % de coups critiques, qui font le double.',
    st: (s, n) => (s.crit += 0.1 * n),
  },
  multi: {
    n: 'Tir en éventail',
    r: 3,
    max: 3,
    ic: 'multi',
    d: (n, c) => (c ? '+45 % de dégâts du tir.' : 'Un tir de plus à chaque coup, un peu écarté.'),
    st: (s, n) => (s.multi += n),
  },
  rebond: {
    n: 'Balles en caoutchouc',
    r: 2,
    max: 3,
    ic: 'rebond',
    d: (n, c) =>
      c ? '+18 % de dégâts du tir.' : 'Tes tirs rebondissent une fois de plus, et frappent plus fort après.',
    st: (s, n) => (s.reb += n),
  },
  perce: {
    n: 'Pointe en acier',
    r: 2,
    max: 3,
    ic: 'perce',
    d: (n, c) => (c ? '+18 % de dégâts du tir.' : 'Tes tirs traversent une cible de plus.'),
    st: (s, n) => (s.perce += n),
  },
  explosif: {
    n: 'Tirs explosifs',
    r: 3,
    max: 3,
    ic: 'explosif',
    d: () => 'Chaque tir éclate : 40 % des dégâts autour.',
    st: (s, n) => (s.expl += 0.4 * n),
  },
  feu: {
    n: 'Surchauffe',
    r: 2,
    max: 4,
    ic: 'feu',
    d: () => 'Tes tirs brûlent : 5 dégâts par seconde pendant 3 s.',
    st: (s, n) => (s.feu += 5 * n),
  },
  gel: {
    n: 'Azote',
    r: 1,
    max: 3,
    ic: 'gel',
    d: () => 'Tes tirs ralentissent plus longtemps la cible.',
    st: (s, n) => (s.gel += 0.8 * n),
  },
  arc: {
    n: 'Fil dénudé',
    r: 2,
    max: 4,
    ic: 'arc',
    d: (n) => `La foudre saute sur ${n} robot${n > 1 ? 's' : ''} voisin${n > 1 ? 's' : ''}.`,
    st: (s, n) => (s.arc += n),
  },
  exec: {
    n: 'Coup de grâce',
    r: 2,
    max: 2,
    ic: 'exec',
    d: (n) => `Un robot sous ${12 * n} % de vie se démonte d'un coup. Les boss : 5 %.`,
    st: (s, n) => (s.exec += 0.12 * n),
  },
  // vie
  plaque: {
    n: 'Plaque de tôle',
    r: 1,
    max: 6,
    ic: 'plaque',
    d: () => '+25 points de vie, tout de suite.',
    st: (s, n) => (s.pv += 25 * n),
  },
  armure: {
    n: 'Double coque',
    r: 2,
    max: 4,
    ic: 'armure',
    d: () => 'Tu encaisses 12 % de dégâts en moins.',
    st: (s, n) => (s.recu *= 0.88 ** n),
  },
  regen: {
    n: 'Autoréparation',
    r: 1,
    max: 4,
    ic: 'regen',
    d: () => '+1 point de vie par seconde.',
    st: (s, n) => (s.regen += n),
  },
  vamp: {
    n: 'Pièces récupérées',
    r: 2,
    max: 3,
    ic: 'vamp',
    d: () => 'Chaque robot démonté te rend 3 points de vie.',
    st: (s, n) => (s.vamp += 3 * n),
  },
  bouclier: {
    n: 'Champ de force',
    r: 2,
    max: 3,
    ic: 'bouclier',
    d: (n) => `Annule un coup toutes les ${Math.round(14 / n)} s.`,
    st: (s, n) => (s.bouc += n),
  },
  epine: {
    n: 'Coque à pointes',
    r: 1,
    max: 4,
    ic: 'epine',
    d: (n) => `Qui te touche prend ${14 * n} dégâts.`,
    st: (s, n) => (s.epine += 14 * n),
  },
  secours: {
    n: 'Pièce de rechange',
    r: 3,
    max: 3,
    ic: 'secours',
    d: () => 'Un remontage de plus.',
    st: () => {},
    pris: (S) => S.as && S.as.vies++,
  },
  // mouvement
  vitesse: {
    n: 'Roulements neufs',
    r: 1,
    max: 4,
    ic: 'vitesse',
    d: () => '+9 % de vitesse.',
    st: (s, n) => (s.vit += 0.09 * n),
  },
  reservoir: {
    n: 'Grand réservoir',
    r: 1,
    max: 3,
    ic: 'reservoir',
    d: () => 'Tu voles 40 % plus longtemps, tu esquives plus souvent.',
    st: (s, n) => (s.vol += 0.4 * n),
  },
  esquive: {
    n: 'Esquive brûlante',
    r: 2,
    max: 3,
    ic: 'esquive',
    d: (n) => `Ton esquive frappe autour de toi : ${22 * n} dégâts.`,
    st: (s, n) => (s.esq += 22 * n),
  },
  chute: {
    n: 'Semelles de plomb',
    r: 2,
    max: 3,
    ic: 'chute',
    d: () => 'Tomber de haut fait une onde de choc. Plus haut, plus fort.',
    st: (s, n) => (s.chute += n),
  },
  aimant: {
    n: 'Aimant de poche',
    r: 1,
    max: 2,
    ic: 'aimant',
    d: () => 'Les boulons viennent de plus loin, et tu cours un peu plus vite.',
    st: (s, n) => ((s.aim += 0.9 * n), (s.vit += 0.04 * n)),
  },
  // techniques et territoire
  recharge: {
    n: 'Condensateur',
    r: 1,
    max: 5,
    ic: 'recharge',
    d: () => 'Tes techniques reviennent 18 % plus vite.',
    st: (s, n) => (s.rech += 0.18 * n),
  },
  tech: {
    n: 'Surtension',
    r: 1,
    max: 5,
    ic: 'tech',
    d: () => '+22 % de dégâts des techniques et du territoire.',
    st: (s, n) => (s.tech += 0.22 * n),
  },
  echo: {
    n: 'Écho',
    r: 3,
    max: 2,
    ic: 'echo',
    d: (n) => `Tes techniques ont ${50 * n} % de chances de repartir toutes seules.`,
    st: (s, n) => (s.echo += 0.5 * n),
  },
  reset: {
    n: 'Réaction en chaîne',
    r: 2,
    max: 3,
    ic: 'reset',
    d: (n) => `Démonter un robot recharge une technique, ${12 * n} fois sur 100.`,
    st: (s, n) => (s.reset += 0.12 * n),
  },
  jauge: {
    n: 'Cœur de territoire',
    r: 2,
    max: 3,
    ic: 'territoire',
    d: () => 'Ton territoire se charge 35 % plus vite et dure 1,5 s de plus.',
    st: (s, n) => ((s.jauge += 0.35 * n), (s.terl += 1.5 * n)),
  },
  // alliés, risques, séries
  mouche: {
    n: 'Mouche alliée',
    r: 2,
    max: 4,
    ic: 'mouche',
    d: () => 'Une petite mouche de plus tourne autour de toi et tire toute seule.',
    st: (s, n) => (s.mou += n),
  },
  essaim: {
    n: 'Mouches nerveuses',
    r: 2,
    max: 3,
    ic: 'essaim',
    besoin: 'mouche',
    d: () => 'Tes mouches font 45 % de dégâts en plus.',
    st: (s, n) => (s.moud += 0.45 * n),
  },
  boum: {
    n: 'Pile instable',
    r: 2,
    max: 3,
    ic: 'boum',
    d: (n) => `Les robots que tu démontes explosent : ${18 * n} dégâts autour.`,
    st: (s, n) => (s.mort += 18 * n),
  },
  rage: {
    n: 'Dos au mur',
    r: 2,
    max: 2,
    ic: 'rage',
    d: (n) => `Moins tu as de vie, plus tu frappes : jusqu'à +${60 * n} %.`,
    st: (s, n) => (s.rage += 0.6 * n),
  },
  suite: {
    n: 'Pris au jeu',
    r: 1,
    max: 3,
    ic: 'suite',
    d: () => '+1,5 % de dégâts par robot de ta série, jusqu’à 30.',
    st: (s, n) => (s.suite += 0.015 * n),
  },
  geant: {
    n: 'Version géante',
    r: 3,
    max: 1,
    ic: 'geant',
    contre: 'mini',
    d: () => 'Tu grandis : +70 points de vie, +20 % de dégâts, un peu plus lent.',
    st: (s, n) => ((s.ech *= 1 + 0.35 * n), (s.pv += 70 * n), (s.dgt += 0.2 * n), (s.vit -= 0.07 * n)),
  },
  mini: {
    n: 'Version de poche',
    r: 3,
    max: 1,
    ic: 'mini',
    contre: 'geant',
    d: () => 'Tu rapetisses : plus dur à toucher, +18 % de vitesse, +15 % de cadence.',
    st: (s, n) => ((s.ech *= 1 - 0.38 * n), (s.vit += 0.18 * n), (s.cad += 0.15 * n)),
  },
  verre: {
    n: 'Tout dans les bras',
    r: 3,
    max: 2,
    ic: 'verre',
    d: () => '+45 % de dégâts, mais 25 % de vie en moins.',
    st: (s, n) => ((s.dgt += 0.45 * n), (s.pvk *= 0.75 ** n)),
  },
  // fusions : elles demandent deux cartes et n'apparaissent qu'une fois
  volcan: {
    n: 'Volcan',
    r: 4,
    max: 1,
    ic: 'volcan',
    de: ['feu', 'explosif'],
    d: () => 'Fusion. Le feu se propage à chaque explosion et brûle deux fois plus fort.',
    st: (s) => ((s.feu *= 2), (s.expl += 0.3), (s.volcan = 1)),
  },
  orage: {
    n: 'Orage',
    r: 4,
    max: 1,
    ic: 'orage',
    de: ['arc', 'crit'],
    d: () => 'Fusion. Chaque critique fait tomber la foudre : +3 cibles reliées.',
    st: (s) => ((s.arc += 3), (s.crit += 0.1), (s.orage = 1)),
  },
  escadrille: {
    n: 'Escadrille',
    r: 4,
    max: 1,
    ic: 'escadrille',
    de: ['mouche', 'cadence'],
    d: () => 'Fusion. Deux mouches de plus, et elles tirent deux fois plus vite.',
    st: (s) => ((s.mou += 2), (s.mouv = 2)),
  },
  flipper: {
    n: 'Flipper',
    r: 4,
    max: 1,
    ic: 'flipper',
    de: ['rebond', 'perce'],
    d: () => 'Fusion. +4 rebonds et +2 cibles traversées. Vise les murs.',
    st: (s) => ((s.reb += 4), (s.perce += 2), (s.base += 0.15)),
  },
  meteore: {
    n: 'Météore',
    r: 4,
    max: 1,
    ic: 'meteore',
    de: ['chute', 'geant'],
    d: () => 'Fusion. Tes atterrissages font trois fois plus mal et te soignent.',
    st: (s) => ((s.chute *= 3), (s.meteore = 1)),
  },
  forteresse: {
    n: 'Forteresse',
    r: 4,
    max: 1,
    ic: 'forteresse',
    de: ['bouclier', 'epine'],
    d: () => 'Fusion. Quand ton champ de force casse, il explose et te rend 15 points de vie.',
    st: (s) => ((s.bouc += 1), (s.epine *= 1.5), (s.fort = 1)),
  },
  eclair: {
    n: 'Éclair de poche',
    r: 4,
    max: 1,
    ic: 'eclairp',
    de: ['mini', 'esquive'],
    d: () => 'Fusion. Esquiver ne coûte plus rien et frappe deux fois plus fort.',
    st: (s) => ((s.esq *= 2), (s.esqg = 1)),
  },
  boucle: {
    n: 'Boucle infinie',
    r: 4,
    max: 1,
    ic: 'boucle',
    de: ['echo', 'recharge'],
    d: () => 'Fusion. Tes techniques repartent toujours, et reviennent 40 % plus vite.',
    st: (s) => ((s.echo = 1), (s.rech += 0.4)),
  },
  zero: {
    n: 'Zéro net',
    r: 4,
    max: 1,
    ic: 'zero',
    de: ['gel', 'exec'],
    d: () => 'Fusion. Un robot ralenti prend 35 % de dégâts en plus.',
    st: (s) => ((s.gel += 1), (s.zero = 0.35)),
  },
};
export const RARETES = { 1: 'Commune', 2: 'Rare', 3: 'Épique', 4: 'Fusion' };

/** améliorations achetées dans l'atelier : elles valent pour l'Assaut seulement */
export const ATELIER = {
  coque: {
    n: 'Coque renforcée',
    ic: 'plaque',
    prix: [60, 140, 280, 480, 800],
    d: (n) => `+${10 * n} points de vie au départ`,
    st: (s, n) => (s.pv += 10 * n),
  },
  moteur: {
    n: 'Moteur réglé',
    ic: 'force',
    prix: [80, 180, 340, 560, 900],
    d: (n) => `+${6 * n} % de dégâts`,
    st: (s, n) => (s.dgt += 0.06 * n),
  },
  huile: {
    n: 'Huile fine',
    ic: 'vitesse',
    prix: [60, 150, 300],
    d: (n) => `+${3 * n} % de vitesse et de cadence`,
    st: (s, n) => ((s.vit += 0.03 * n), (s.cad += 0.03 * n)),
  },
  bobinage: {
    n: 'Bobinage',
    ic: 'recharge',
    prix: [80, 200, 400],
    d: (n) => `Techniques ${8 * n} % plus rapides à revenir`,
    st: (s, n) => (s.rech += 0.08 * n),
  },
  noyau: {
    n: 'Noyau de territoire',
    ic: 'territoire',
    prix: [100, 260, 520],
    d: (n) => `Territoire ${12 * n} % plus rapide à charger`,
    st: (s, n) => (s.jauge += 0.12 * n),
  },
  aimant: {
    n: 'Bras aimanté',
    ic: 'aimant',
    prix: [40, 100, 220],
    d: (n) => `Ramassage ${40 * n} % plus loin`,
    st: (s, n) => (s.aim += 0.4 * n),
  },
  relance: {
    n: 'Tri rapide',
    ic: 'relance',
    prix: [120, 300, 600],
    d: (n) => `${n + 1} relances de cartes par partie`,
    st: () => {},
  },
  rechange: {
    n: 'Boîte de rechange',
    ic: 'secours',
    prix: [300, 900],
    d: (n) => `${n} remontage${n > 1 ? 's' : ''} de plus`,
    st: () => {},
  },
  depart: {
    n: 'Démarrage à chaud',
    ic: 'cadence',
    prix: [250, 700],
    d: (n) => `${n} carte${n > 1 ? 's' : ''} à choisir avant la première manche`,
    st: () => {},
  },
  flair: {
    n: 'Œil du trieur',
    ic: 'oeil',
    prix: [150, 380, 750],
    d: () => 'Plus de cartes rares et épiques',
    st: () => {},
  },
};

/** contenu des caisses qui tombent du plafond. t : durée en s */
export const CAISSES = {
  force: { n: 'Double force', t: 12, c: '#ff6b4a', ic: 'force', st: (s) => (s.dgt *= 2) },
  turbo: { n: 'Turbo', t: 14, c: '#63c7ff', ic: 'vitesse', st: (s) => ((s.vit += 0.4), (s.cad += 0.3)) },
  blindage: { n: 'Blindage', t: 14, c: '#ffd24a', ic: 'armure', st: (s) => (s.recu *= 0.4) },
  tech: { n: 'Techniques folles', t: 12, c: '#c58bff', ic: 'recharge', st: (s) => (s.rech *= 4) },
  mouches: { n: 'Trois mouches', t: 20, c: '#7dffb0', ic: 'mouche', st: (s) => (s.mou += 3) },
  eventail: { n: 'Éventail', t: 12, c: '#ffb45c', ic: 'multi', st: (s) => (s.multi += 2) },
};

/** règles folles : pour tout le monde, dans toute la partie. Elles se cumulent */
export const REGLES = {
  lune: {
    n: 'Sur la Lune',
    d: 'On saute haut, on retombe doucement.',
    ic: 'lune',
    r: { grav: 0.32 },
    st: (s) => (s.vol *= 1.5),
  },
  presses: {
    n: 'Tous pressés',
    d: 'Tout le monde court et tire plus vite.',
    ic: 'vitesse',
    st: (s) => ((s.vit *= 1.4), (s.cad *= 1.35)),
  },
  minus: { n: 'Minuscules', d: 'Des robots de la taille d’un pouce.', ic: 'mini', st: (s) => (s.ech *= 0.5) },
  geants: {
    n: 'Géants',
    d: 'Des robots énormes, difficiles à rater.',
    ic: 'geant',
    st: (s) => ((s.ech *= 1.6), (s.pvk *= 1.5)),
  },
  folles: {
    n: 'Techniques folles',
    d: 'Les techniques reviennent quatre fois plus vite.',
    ic: 'recharge',
    st: (s) => (s.rech *= 4),
  },
  serie: {
    n: 'Territoires en série',
    d: 'La jauge de territoire se remplit cinq fois plus vite.',
    ic: 'territoire',
    st: (s) => (s.jauge *= 5),
  },
  billard: { n: 'Billard', d: 'Tous les tirs rebondissent trois fois.', ic: 'rebond', st: (s) => (s.reb += 3) },
  verre: { n: 'En verre', d: 'Les coups font deux fois et demie plus mal.', ic: 'verre', st: (s) => (s.dgt *= 2.5) },
  nuee: {
    n: 'Mouches pour tous',
    d: 'Chacun a deux mouches qui tirent toutes seules.',
    ic: 'mouche',
    st: (s) => (s.mou += 2),
  },
  petards: { n: 'Piles instables', d: 'Un robot démonté explose.', ic: 'boum', st: (s) => (s.mort += 30) },
};

/** refait p.st, p.max et la taille d'après tout ce que le robot porte */
export function calcule(S, p) {
  const P = PERSOS[p.kind],
    s = { ...NEUTRE };
  if (S.mode === 'assaut' && !p.foe) for (const k in ATELIER) if (p.at?.[k]) ATELIER[k].st(s, p.at[k]);
  // les fusions multiplient ce que donnent les autres cartes : elles passent en dernier
  for (const f of [0, 1]) for (const k in p.ca) if (CARTES[k] && +(CARTES[k].r === 4) === f) CARTES[k].st(s, p.ca[k]);
  for (const k of S.regles || []) REGLES[k]?.st?.(s);
  if (p.boost) CAISSES[p.boost.k]?.st(s);
  if (P.tir?.contact) s.base += 0.45 * s.multi + 0.18 * (s.reb + s.perce);
  p.st = s;
  p.ech = (p.ech0 || 1) * s.ech;
  const m = Math.max(1, Math.round(((p.pv0 || P.hp) + s.pv) * s.pvk));
  if (m !== p.max) {
    // on garde la même blessure : gagner de la vie maximale en donne autant tout de suite
    p.hp = p.mort ? 0 : Math.max(1, Math.min(m, m > p.max ? p.hp + m - p.max : p.hp * (m / p.max)));
    p.max = m;
  }
  return s;
}
/** cartes encore possibles pour ce robot */
export const possibles = (p) => {
  const c = p.ca || {};
  return Object.keys(CARTES).filter((k) => {
    const C = CARTES[k];
    return (
      (c[k] || 0) < C.max &&
      (!C.de || C.de.every((q) => c[q])) &&
      (!C.besoin || c[C.besoin] || c.escadrille) &&
      (!C.contre || !c[C.contre])
    );
  });
};
/** trois cartes au hasard. o.flair : plus de rares ; o.belle : au moins une rare (après un boss) */
export function tirage(p, rnd, manche, o = {}) {
  const L = possibles(p),
    r = [],
    f = (o.flair || 0) * 0.25 + Math.min(1, manche * 0.03),
    poids = { 1: 10, 2: 4.5 * (1 + f), 3: 1.4 * (1 + f * 1.6), 4: 22 };
  while (r.length < 3 && L.length) {
    const C = L.filter((k) => !r.includes(k) && (!o.belle || r.length || CARTES[k].r >= 2)),
      T = C.length ? C : L.filter((k) => !r.includes(k));
    if (!T.length) break;
    let x = rnd() * T.reduce((s, k) => s + poids[CARTES[k].r], 0),
      g = T[T.length - 1];
    for (const k of T)
      if ((x -= poids[CARTES[k].r]) <= 0) {
        g = k;
        break;
      }
    r.push(g);
  }
  return r;
}
export { pc };
