// npm run verif : compilation puis courte partie simulée où chaque robot joue tout (tir, techniques, territoire). Quelques secondes, sans navigateur.
import { build } from 'vite';
import { Sim } from '../src/sim.js';
import { Bot } from '../src/bot.js';
import { SALLE } from '../src/arene.js';
import { PERSOS, ORDRE, ACTIONS, TIRS, ZONES } from '../src/robots/index.js';
import { ENNEMIS } from '../src/ennemis.js';
import { CARTES, ATELIER, CAISSES, REGLES } from '../src/cartes.js';
import { MODES } from '../src/modes.js';
import { arrive, choisir } from '../src/assaut.js';
import { TROPHEES, MISSIONS } from '../src/progres.js';
import { connu } from '../src/icones.js';
const t0 = performance.now(),
  soucis = [],
  verifie = (ok, texte) => ok || soucis.includes(texte) || soucis.push(texte),
  duree = (t) => ((performance.now() - t) / 1000).toFixed(1) + ' s';

await build({ logLevel: 'error' });
console.log('compilation', duree(t0));

// chaque robot est complet
const lettres = 'n titre hp vit taille c e tir a1 a2 ter corps icones mort bot actions'.split(' ');
for (const k of ORDRE) {
  const P = PERSOS[k];
  for (const c of lettres) verifie(P[c] !== undefined, `${k} : il manque « ${c} »`);
  verifie(P.a1?.joue || ACTIONS[P.a1?.i], `${k} : technique 1 inconnue (${P.a1?.i})`);
  verifie(P.a2?.joue || ACTIONS[P.a2?.i], `${k} : technique 2 inconnue (${P.a2?.i})`);
  verifie(P.tir?.lance || TIRS[P.tir?.projectile], `${k} : projectile inconnu (${P.tir?.projectile})`);
  verifie(ZONES[P.ter?.zone], `${k} : zone de territoire inconnue (${P.ter?.zone})`);
  verifie(P.ter?.ciel && P.ter?.dom && P.ter?.decor && P.ter?.voix, `${k} : territoire sans image ou sans voix`);
  for (const i of ['tir', P.a1?.i, P.a2?.i]) verifie(P.icones?.[i], `${k} : pas d'icône « ${i} »`);
}

// tout ce qui s'affiche a son nom, son texte et son icône
for (const [quoi, T] of Object.entries({ CARTES, ATELIER, CAISSES, REGLES, MODES, TROPHEES }))
  for (const [k, q] of Object.entries(T)) {
    verifie(q.n && (q.d || T === CAISSES), `${quoi} ${k} : nom ou texte manquant`);
    verifie(connu(q.ic || k), `${quoi} ${k} : pas d'icône « ${q.ic || k} »`);
  }
for (const [k, q] of Object.entries(ENNEMIS)) verifie(q.n && q.hp > 0 && q.foe, `machine ${k} : fiche incomplète`);
verifie(Object.keys(MISSIONS).length >= 3, 'moins de trois missions');

// chaque robot contre le suivant : deux robots adverses se battent, et toutes les actions sont déclenchées à tour de rôle
const t1 = performance.now(),
  sources = new Set();
for (const [i, k] of ORDRE.entries()) {
  const S = new Sim({ but: 999, duree: 60 }),
    aJouer = [...Object.keys(PERSOS[k].actions), 'territoire', ...Object.keys(PERSOS[k].actions)],
    vu = new Set();
  let prochain = 2;
  S.ajoute(1, k, 'a', { bot: new Bot(3) });
  S.ajoute(2, ORDRE[(i + 1) % ORDRE.length], 'b', { bot: new Bot(3) });
  while (S.etat === 'jeu') {
    const p = S.J.get(1);
    // une action toutes les deux secondes, dès que le robot est debout, puis son territoire
    if (S.t > prochain && !p.mort && !(p.stun > 0) && !S.ter) {
      const a = aJouer.shift();
      prochain = S.t + 2;
      if (a === 'territoire') S.territoire(p);
      else if (a) S.agit(p, a, { c: aJouer.length % 2 });
    }
    for (const q of S.J.values()) q.bot.pense(S, q, 1 / 60);
    S.pas(1 / 60);
    for (const q of S.J.values())
      verifie(
        Math.abs(q.x) <= SALLE.x &&
          Math.abs(q.z) <= SALLE.z &&
          q.y >= -0.01 &&
          q.y <= SALLE.h &&
          isFinite(q.x + q.y + q.z + q.hp),
        `${q.kind} : sort de la salle ou position invalide`,
      );
    for (const e of S.fx) if (e.t === 'act' && e.id === 1) vu.add(e.a);
    for (const e of S.ev) {
      if (e.k === 'ter' && e.id === 1) vu.add('territoire');
      if (e.k === 'hit' && e.s) sources.add(e.s);
    }
    S.ev.length = S.fx.length = 0;
  }
  for (const a of [...Object.keys(PERSOS[k].actions), 'territoire']) verifie(vu.has(a), `${k} : « ${a} » jamais joué`);
}
console.log('partie simulée', duree(t1), '·', ORDRE.length, 'robots,', sources.size, 'sortes de coups');
// chaque mode joué un moment, avec les règles folles ; à l'Assaut, toutes les machines et un géant
const t2 = performance.now();
const joue = (mode, o, fin) => {
  const S = new Sim({ mode, niv: 1, but: 999, duree: 60, ...o });
  for (const [i, k] of ORDRE.slice(0, mode === 'assaut' ? 2 : 4).entries())
    S.ajoute(i + 1, k, 'r' + i, { bot: new Bot(3), eq: i % 2 });
  if (mode === 'assaut') {
    for (const p of S.J.values()) p.bot.humain = true;
    let x = 0;
    for (const k of Object.keys(ENNEMIS)) arrive(S, k, { x: ((x++ % 5) - 2) * 2, y: 4, z: 3 });
  }
  while (S.etat === 'jeu' && S.t < fin) {
    for (const q of S.J.values()) q.bot.pense(S, q, 1 / 60);
    for (const q of S.J.values()) if (q.offre) choisir(S, q, (Math.random() * q.offre.L.length) | 0);
    S.pas(1 / 60);
    for (const q of S.J.values())
      verifie(
        Math.abs(q.x) <= SALLE.x && Math.abs(q.z) <= SALLE.z && q.y >= -0.01 && isFinite(q.x + q.y + q.z + q.hp),
        `${mode} : ${q.kind} sort de la salle ou position invalide`,
      );
    S.ev.length = S.fx.length = 0;
  }
  return S;
};
const R = Object.keys(REGLES);
verifie(
  [...joue('zone', { regles: R.slice(0, 4) }, 25).J.values()].some((p) => p.pts > 0),
  'la Zone : personne ne marque',
);
verifie(
  [...joue('mue', { regles: R.slice(4) }, 25).J.values()].some((p) => p.k > 0),
  'la Mue : aucun démontage',
);
verifie(joue('assaut', {}, 35).as.tues > 5, "l'Assaut : presque aucune machine démontée");
// un joueur distrait : le temps passe, une carte est prise pour lui et la manche suivante part
{
  const S = new Sim({ mode: 'assaut', niv: 0, limite: 3 });
  S.ajoute(1, ORDRE[0], 'a', {});
  while (S.t < 45 && S.as.m < 2) {
    for (const p of S.J.values()) {
      if (p.foe && !p.mort) S.blesse(p, 60, 1, 'eclat');
      p.bot?.pense(S, p, 1 / 60);
    }
    S.pas(1 / 60);
    S.ev.length = S.fx.length = 0;
  }
  verifie(S.as.m === 2, "l'Assaut reste bloqué quand personne ne choisit sa carte");
}
console.log('modes', duree(t2), '·', Object.keys(ENNEMIS).length, 'machines,', Object.keys(CARTES).length, 'cartes');
for (const s of soucis) console.error('RATÉ ', s);
console.log(soucis.length ? soucis.length + ' problème(s)' : 'tout va bien', '·', duree(t0));
process.exit(soucis.length ? 1 : 0);
