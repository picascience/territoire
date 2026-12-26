// npm run verif : compilation puis courte partie simulée où chaque robot joue tout (tir, techniques, territoire). Quelques secondes, sans navigateur.
import { build } from 'vite';
import { Sim } from '../src/sim.js';
import { Bot } from '../src/bot.js';
import { SALLE } from '../src/arene.js';
import { PERSOS, ORDRE, ACTIONS, TIRS, ZONES } from '../src/robots/index.js';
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
for (const s of soucis) console.error('RATÉ ', s);
console.log(soucis.length ? soucis.length + ' problème(s)' : 'tout va bien', '·', duree(t0));
process.exit(soucis.length ? 1 : 0);
