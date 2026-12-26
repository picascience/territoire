// node tests/cache.mjs [parties] : cache-cache entre robots, et passage dans les trois tiroirs et sous le lit
import { Sim, PREP } from '../src/sim.js';
import { Bot, graphe, chemin } from '../src/bot.js';
import { ORDRE } from '../src/robots/index.js';
import { TIROIRS, SALLE, dansTiroir, plafondSur, HPLI } from '../src/arene.js';
let ok = true;
const dit = (b, t) => {
    ok &&= !!b;
    console.log((b ? 'ok   ' : 'RATÉ ') + t);
  },
  g = graphe(),
  pas = 1 / 60;
// un joueur, sans aide : il marche droit vers l'encoche en sautant ou en volant
for (const T of TIROIRS) {
  const S = new Sim({ mode: 'solo', duree: 99 }),
    p = S.ajoute(1, 'karim', 'a');
  S.pose(p, 4.6, 0, T.z + 0.3);
  p.inp.yaw = -Math.PI / 2;
  let t = 0,
    haut = 0;
  for (; t < 5 && p.x < T.x + 1.6; t += pas) {
    const vise = T.bas - p.y - p.vy * 0.12;
    p.inp.saut = vise > 0.1 || haut++ < 1;
    p.inp.mz = Math.abs(p.y - T.bas) < 0.5 ? -1 : 0;
    S.pas(pas);
  }
  const dedans = dansTiroir(p);
  for (let i = 0; i < 40; i++) {
    p.inp.mz = 0;
    p.inp.saut = false;
    S.pas(pas);
  }
  const y = p.y;
  p.inp.yaw = Math.PI / 2;
  let s = 0;
  for (; s < 5 && p.x > T.x - 0.6; s += pas) {
    p.inp.mz = -1;
    p.inp.saut = p.y < T.bas - 0.3;
    S.pas(pas);
  }
  dit(
    dedans && s < 5,
    `tiroir ${TIROIRS.indexOf(T) + 1} : entré en ${t.toFixed(1)} s, posé à ${y.toFixed(2)} u (plancher ${T.fond.toFixed(2)}), sorti en ${s.toFixed(1)} s`,
  );
}
{
  const n = g.filter((n) => n.pl && n.y < 0.1 && !n.T),
    a = g.find((n) => !n.pl && n.y < 0.1);
  dit(
    n.length > 5 && n.every((q) => chemin(a, q).length),
    `${n.length} planques sous les meubles, toutes atteignables`,
  );
}
const N = +process.argv[2] || 14;
let cach = 0,
  trouv = 0,
  hors = 0,
  coinces = 0,
  tt = 0,
  caches = {},
  bips = 0;
for (let k = 0; k < N; k++) {
  const S = new Sim({ mode: 'cache' });
  for (let i = 0; i < 8; i++) S.ajoute(i + 1, ORDRE[i], ORDRE[i], { eq: i < 2 ? 1 : 0, bot: new Bot(k % 3) });
  while (S.etat === 'jeu') {
    for (const p of S.J.values()) p.bot.pense(S, p, pas);
    S.pas(pas);
    for (const p of S.J.values()) {
      if (Math.abs(p.x) > SALLE.x || Math.abs(p.z) > SALLE.z || p.y < -0.01 || !isFinite(p.x + p.y + p.z)) hors++;
      if (plafondSur(p.x, p.z, p.y + 0.3) < p.y + HPLI - 0.15) coinces++;
    }
    if (Math.abs(S.t - PREP) < pas / 2)
      for (const p of S.J.values())
        if (!p.eq) {
          const n = dansTiroir(p) ? 'tiroir' : p.pl ? 'dessous' : 'dehors';
          caches[n] = (caches[n] || 0) + 1;
        }
    for (const e of S.ev) {
      if (e.k === 'trouve') {
        trouv++;
        tt += S.t - PREP;
      }
      if (e.k === 'bip') bips++;
    }
    S.ev.length = S.fx.length = 0;
  }
  cach += S.gagnant === 0;
}
dit(hors === 0, `personne hors de la chambre ; ${coinces} instants serrés`);
dit(
  trouv > 0 && cach > 0 && cach < N,
  `${N} parties : cachés gagnants ${cach}, ${(trouv / N).toFixed(1)} trouvés sur 6 par partie, en ${(tt / trouv).toFixed(0)} s en moyenne, ${(bips / N).toFixed(0)} bruits`,
);
console.log('     planques à la fin du compte :', JSON.stringify(caches));
process.exit(ok ? 0 : 1);
