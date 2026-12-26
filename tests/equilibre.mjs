// node tests/equilibre.mjs [parties par duel] [niveau] : duels entre tous les robots, répartis sur plusieurs cœurs
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { availableParallelism } from 'node:os';
import { Sim } from '../src/sim.js';
import { Bot, graphe } from '../src/bot.js';
import { ORDRE } from '../src/robots/index.js';
import { SALLE } from '../src/arene.js';
const TER = {
  karim: 'coup',
  sied: 'bande',
  lame: 'coupe',
  pole: 'bascule',
  piston: 'presse',
  givre: 'fige',
  bobine: 'cage',
  ressort: 'vague',
  dylan: 'courbe',
  vatsan: 'ballon',
  lucas: 'royaume',
};
if (!isMainThread) {
  const { duels, N, L } = workerData,
    r = { V: {}, src: {}, TK: {}, hors: 0, ter: 0, tm: 0, np: 0, duel: [] };
  for (const a of ORDRE) r.V[a] = [0, 0];
  for (const [a, b] of duels) {
    let w = 0;
    for (let n = 0; n < N; n++) {
      const S = new Sim({ but: 5, duree: 240 }),
        A = S.ajoute(1, a, 'a', { bot: new Bot(L) }),
        B = S.ajoute(2, b, 'b', { bot: new Bot(L) });
      while (S.etat === 'jeu') {
        for (const p of S.J.values()) p.bot.pense(S, p, 1 / 60);
        S.pas(1 / 60);
        for (const p of S.J.values())
          if (
            Math.abs(p.x) > SALLE.x ||
            Math.abs(p.z) > SALLE.z ||
            p.y < -0.01 ||
            p.y > SALLE.h ||
            !isFinite(p.x + p.y + p.z)
          )
            r.hors++;
        for (const e of S.ev) {
          if (e.k === 'ter') {
            r.ter++;
            const k = S.J.get(e.id).kind;
            r.TK[k] = (r.TK[k] || 0) + 1;
          }
          if (e.k === 'hit') {
            const k = S.J.get(e.de)?.kind + '.' + e.s;
            r.src[k] = (r.src[k] || 0) + e.d;
          }
        }
        S.ev.length = S.fx.length = 0;
      }
      r.tm += S.t;
      r.np++;
      r.V[a][0] += A.k;
      r.V[a][1] += A.d;
      r.V[b][0] += B.k;
      r.V[b][1] += B.d;
      w += A.k > B.k;
    }
    r.duel.push(`${a}-${b} ${w}/${N}`);
  }
  parentPort.postMessage(r);
} else {
  const N = +process.argv[2] || 4,
    L = +(process.argv[3] ?? 2),
    g = graphe(),
    nw = Math.min(8, Math.max(1, availableParallelism() - 2)),
    P = Array.from({ length: nw }, () => []);
  let k = 0;
  for (let i = 0; i < ORDRE.length; i++)
    for (let j = i + 1; j < ORDRE.length; j++) P[k++ % nw].push([ORDRE[i], ORDRE[j]]);
  console.log('points de passage', g.length, 'isolés', g.filter((n) => !n.v.length).length);
  const T = {
      V: Object.fromEntries(ORDRE.map((a) => [a, [0, 0]])),
      src: {},
      TK: {},
      hors: 0,
      ter: 0,
      tm: 0,
      np: 0,
      duel: [],
    },
    som = (a, b) => {
      for (const q in b) a[q] = (a[q] || 0) + b[q];
    };
  await Promise.all(
    P.map(
      (duels) =>
        new Promise((ok, ko) => {
          const w = new Worker(new URL(import.meta.url), { workerData: { duels, N, L } });
          w.on('error', ko);
          w.on('message', (r) => {
            for (const a of ORDRE) {
              T.V[a][0] += r.V[a][0];
              T.V[a][1] += r.V[a][1];
            }
            som(T.src, r.src);
            som(T.TK, r.TK);
            for (const q of ['hors', 'ter', 'tm', 'np']) T[q] += r[q];
            T.duel.push(...r.duel);
            ok();
          });
        }),
    ),
  );
  console.log(T.duel.join(', '));
  for (const a of ORDRE)
    console.log(
      a.padEnd(8),
      'éliminations',
      T.V[a][0],
      'défaites',
      T.V[a][1],
      'ratio',
      (T.V[a][0] / T.V[a][1]).toFixed(2),
    );
  console.log(
    'partie',
    (T.tm / T.np).toFixed(0) + ' s',
    'territoires/partie',
    (T.ter / T.np).toFixed(1),
    'hors salle',
    T.hors,
  );
  console.log(
    'dégâts par territoire :',
    Object.entries(TER)
      .map(([a, z]) => a + ' ' + ((T.src[a + '.T' + z] || 0) / (T.TK[a] || 1)).toFixed(0))
      .join(', '),
  );
  console.log(
    Object.entries(T.src)
      .sort((a, b) => b[1] - a[1])
      .map(([a, v]) => a + ' ' + Math.round(((v / T.np) * ORDRE.length) / 2))
      .join(' | '),
  );
  process.exit(T.hors ? 1 : 0);
}
