// node tests/assaut.mjs [parties] [--niv=0-3] [--atelier] : joueurs simulés dans l'Assaut, à chaque niveau. Manche atteinte, durée, butin.
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { availableParallelism } from 'node:os';
import { Sim } from '../src/sim.js';
import { Bot } from '../src/bot.js';
import { SALLE } from '../src/arene.js';
import { ORDRE } from '../src/robots/index.js';
import { ATELIER } from '../src/cartes.js';
const JOUEURS = {
    debutant: { err: 0.15, rot: 3, reac: 0.6, tech: 0.22, esq: 0.08 },
    moyen: { err: 0.08, rot: 5.5, reac: 0.38, tech: 0.55, esq: 0.3 },
    fort: { err: 0.04, rot: 9, reac: 0.22, tech: 1, esq: 0.65 },
  },
  NOMS = ['Tranquille', 'Normal', 'Costaud', 'Redoutable'],
  MAX = 26; // assez pour savoir : au-delà, la partie est « sans fin »
if (!isMainThread) {
  parentPort.on('message', ({ n, niv, j, at }) => {
    const S = new Sim({ mode: 'assaut', niv }),
      b = new Bot({ ...JOUEURS[j], dgt: 1, doux: 0, jauge: 1, raf: null, jet: 9 }),
      r = { niv, j, dm: {}, src: [], hors: [] };
    b.humain = true;
    const kind = ORDRE[(n * 5 + niv) % ORDRE.length],
      M = S.ajoute(1, kind, 'moi', {
        bot: b,
        at: at ? Object.fromEntries(Object.keys(ATELIER).map((k) => [k, ATELIER[k].prix.length])) : {},
      });
    let m = 0,
      t0 = 0;
    while (S.etat === 'jeu' && S.as.m < MAX) {
      for (const p of S.J.values()) p.bot.pense(S, p, 1 / 60);
      S.pas(1 / 60);
      if (S.as.m !== m) {
        if (m) r.dm[m] = S.t - t0;
        m = S.as.m;
        t0 = S.t;
      }
      for (const p of S.J.values())
        if (
          !isFinite(p.x + p.y + p.z + p.hp) ||
          Math.abs(p.x) > SALLE.x + 0.01 ||
          Math.abs(p.z) > SALLE.z + 0.01 ||
          p.y < -0.05 ||
          p.y > SALLE.h
        )
          r.hors.push(`${p.kind} ${p.x.toFixed(1)} ${p.y.toFixed(1)} ${p.z.toFixed(1)}`);
      for (const e of S.ev)
        if (e.k === 'mort' && e.id === 1) r.src.push((S.J.get(e.de)?.boss ? 'BOSS ' : S.J.get(e.de)?.kind + '.') + e.s);
      S.ev.length = S.fx.length = 0;
    }
    parentPort.postMessage({ ...r, m: S.as.m, t: S.t, boul: S.as.boul, kind, ca: M.ca });
  });
} else {
  const N = +process.argv.slice(2).find((a) => !a.startsWith('--')) || 8,
    un = process.argv.find((a) => a.startsWith('--niv=')),
    at = process.argv.includes('--atelier'),
    V = un ? [+un.slice(6)] : [0, 1, 2, 3],
    F = [],
    L = [];
  for (const niv of V) for (const j in JOUEURS) for (let n = 0; n < N; n++) F.push({ niv, j, n, at });
  const total = F.length;
  await new Promise((ok, ko) => {
    for (let i = 0; i < Math.min(total, Math.max(1, availableParallelism() - 2)); i++) {
      const w = new Worker(new URL(import.meta.url)),
        suite = () => (F.length ? w.postMessage(F.shift()) : w.terminate());
      w.on('error', ko);
      w.on('message', (r) => {
        L.push(r);
        suite();
        if (L.length === total) ok();
      });
      suite();
    }
  });
  let hors = 0;
  for (const niv of V) {
    console.log(NOMS[niv]);
    for (const j in JOUEURS) {
      const G = L.filter((r) => r.niv === niv && r.j === j),
        m = G.map((r) => r.m).sort((a, b) => a - b),
        moy = (f) => Math.round(G.reduce((s, r) => s + f(r), 0) / G.length),
        src = {};
      for (const r of G) for (const s of r.src) src[s] = (src[s] || 0) + 1;
      const h = G.flatMap((r) => r.hors);
      hors += h.length;
      console.log(
        `   ${j.padEnd(9)} médiane ${m[m.length >> 1]} (${m.join(' ')}) · ${moy((r) => r.t)} s · ${moy((r) => r.boul)} boulons${h.length ? ' · HORS SALLE ' + h.length + ' ' + h[0] : ''}`,
      );
      console.log(
        `             durée des manches ${[1, 3, 5, 8, 10, 15, 20]
          .map((k) => {
            const D = G.map((r) => r.dm[k]).filter(Boolean);
            return k + ':' + (D.length ? Math.round(D.reduce((a, b) => a + b) / D.length) : '-');
          })
          .join(' ')} · tué par ${Object.entries(src)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map((q) => q.join(' '))
          .join(', ')}`,
      );
    }
  }
  process.exit(hors ? 1 : 0);
}
