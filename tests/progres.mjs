// node tests/progres.mjs : boulons, missions, trophées, records, sauvegarde abîmée. Une seconde.
globalThis.localStorage = {
  d: {},
  getItem: (k) => localStorage.d[k] ?? null,
  setItem: (k, v) => (localStorage.d[k] = v),
};
const G = await import('../src/progres.js'),
  { CARTES } = await import('../src/cartes.js'),
  { ORDRE } = await import('../src/robots/index.js');
let ok = true;
const dit = (b, t) => {
  ok &&= !!b;
  console.log((b ? 'ok   ' : 'RATÉ ') + t);
};
for (const s of [
  '',
  '{',
  '[]',
  'null',
  '{"b":"x","at":{"coque":99,"faux":3},"t":["rien"],"mi":{"L":[{"k":"zz"}]},"as":[{"m":"a"}],"fi":["or"]}',
]) {
  localStorage.d['territoire-p'] = s;
  const P = G.charge();
  dit(
    P.b === 0 && (P.at.coque || 0) <= 5 && !P.at.faux && !P.t.length && P.mi.L.length === 3 && !P.fi.length,
    'sauvegarde « ' + s.slice(0, 20) + ' »',
  );
}
localStorage.d = {};
G.charge();
dit(!G.achete('coque'), 'pas d’achat sans boulons');
let r = G.bilan({ mode: 'assaut', kind: ORDRE[0], niv: 1, m: 6, finie: 5, boul: 180, pts: 4200, serie: 14 });
dit(
  r.b >= 180 && G.P.b >= r.b && G.P.as[1].p === 4200 && r.apres.n >= 1,
  `Assaut : ${r.b} boulons, maîtrise ${r.apres.n}`,
);
dit(G.achete('coque') && G.P.at.coque === 1, 'achat à l’atelier');
r = G.bilan({ mode: 'assaut', kind: ORDRE[0], niv: 1, m: 9, finie: 8, boul: 10, pts: 5000 });
dit(r.record, 'record annoncé');
r = G.bilan({ mode: 'course', kind: ORDRE[1], niv: 0, circuit: 0, t: 9, trace: [1, 2, 3, 4] });
dit(r.L.some((l) => /or/.test(l[0])) && G.P.co[0].t === 9, 'médaille d’or');
const b = G.P.b;
r = G.bilan({ mode: 'course', kind: ORDRE[1], niv: 0, circuit: 0, t: 9.5, trace: [] });
dit(!r.L.some((l) => /Médaille/.test(l[0])) && G.P.co[0].t === 9 && G.P.b < b + 100, 'médaille payée une seule fois');
const M = G.missions()[0],
  T = G.MISSIONS[M.k];
if (T.max) G.record(T.c, T.n);
else G.compte(T.c, T.n);
dit(G.verifie().some((q) => q.s === 'mission') && !G.verifie().length, 'mission payée une seule fois');
const D = [G.defi('2027-01-01'), G.defi('2027-01-01'), G.defi('2027-01-02')].map((d) => JSON.stringify(d));
dit(D[0] === D[1] && D[0] !== D[2], 'défi du jour : le même pour tous, différent demain');
const P0 = JSON.stringify(G.P);
G.charge();
dit(JSON.stringify(G.P.xp) === JSON.stringify(JSON.parse(P0).xp) && G.P.t.length, 'relecture de la sauvegarde');
dit(
  Object.values(G.TROPHEES).every((t) => t.v().every(Number.isFinite)),
  Object.keys(G.TROPHEES).length + ' trophées calculables',
);
dit(Object.values(CARTES).filter((c) => c.r === 4).length === 9, 'neuf fusions');
process.exit(ok ? 0 : 1);
