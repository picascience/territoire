// node tests/niveaux.mjs [parties] : un joueur simulé (débutant, moyen, fort) contre trois robots, à chaque niveau
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { Sim } from '../src/sim.js';
import { Bot } from '../src/bot.js';
import { ORDRE } from '../src/robots/index.js';
const JOUEURS = {
    debutant: { err: 0.15, rot: 3, reac: 0.6, tech: 0.22, esq: 0.08 },
    moyen: { err: 0.08, rot: 5.5, reac: 0.38, tech: 0.55, esq: 0.3 },
    fort: { err: 0.04, rot: 9, reac: 0.22, tech: 1, esq: 0.65 },
  },
  NOMS = ['Tranquille', 'Normal', 'Costaud', 'Redoutable'];
if (!isMainThread) {
  const { N, niv } = workerData,
    r = [];
  for (const j in JOUEURS) {
    let k = 0,
      d = 0,
      g = 0,
      t = 0;
    for (let n = 0; n < N; n++) {
      const S = new Sim({ but: 12 }),
        b = new Bot({ ...JOUEURS[j], dgt: 1, doux: 0, jauge: 1, raf: null, jet: 9 });
      b.humain = true;
      const M = S.ajoute(1, ORDRE[n % ORDRE.length], 'moi', { bot: b });
      for (let i = 0; i < 3; i++)
        S.ajoute(100 + i, ORDRE[(Math.random() * ORDRE.length) | 0], 'r', { bot: new Bot(niv) });
      while (S.etat === 'jeu') {
        for (const p of S.J.values()) p.bot.pense(S, p, 1 / 60);
        S.pas(1 / 60);
        S.ev.length = S.fx.length = 0;
      }
      k += M.k;
      d += M.d;
      t += S.t;
      g += S.gagnant === 1;
    }
    r.push(
      `${j} gagne ${Math.round((g / N) * 100)} %, ${(k / N).toFixed(1)} éliminations pour ${(d / N).toFixed(1)} défaites, ${(t / N).toFixed(0)} s`,
    );
  }
  parentPort.postMessage(r);
} else {
  const N = +process.argv[2] || 22,
    R = await Promise.all(
      NOMS.map(
        (_, niv) =>
          new Promise((ok, ko) => {
            const w = new Worker(new URL(import.meta.url), { workerData: { N, niv } });
            w.on('message', ok);
            w.on('error', ko);
          }),
      ),
    );
  NOMS.forEach((n, i) => {
    console.log(n);
    for (const l of R[i]) console.log('   ' + l);
  });
}
