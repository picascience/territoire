// node tests/course.mjs : un robot simulé court chaque circuit. Vérifie que tous les anneaux s'atteignent et aide à fixer les médailles.
import { Sim } from '../src/sim.js';
import { CIRCUITS, prepareCourse, place, pasCourse, Coureur } from '../src/course.js';
import { ORDRE } from '../src/robots/index.js';
let ok = true;
for (const [c, C] of CIRCUITS.entries()) {
  const T = [];
  let ou = '';
  for (const k of ORDRE.slice(0, 5)) {
    const S = new Sim({ mode: 'course' }),
      p = S.ajoute(1, k, 'moi', { bot: new Coureur(3) });
    prepareCourse(S, c);
    place(S, p);
    while (!S.co3.fini && S.co3.t < 240) {
      p.bot.pense(S, p, 1 / 60);
      S.pas(1 / 60);
      pasCourse(S, p, 1 / 60);
      S.ev.length = S.fx.length = 0;
    }
    if (!S.co3.fini) ou = `bloqué à l'anneau ${S.co3.i} (${S.co3.L[S.co3.i].map((v) => v.toFixed(1))})`;
    else T.push(S.co3.t);
  }
  ok &&= !ou;
  console.log(C.n.padEnd(18), 'anneaux', C.L.length, '· or', C.or, '· robot', T.map((t) => t.toFixed(1)).join(' '), ou);
}
process.exit(ok ? 0 : 1);
