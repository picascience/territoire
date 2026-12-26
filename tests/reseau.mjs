// Vrai essai à deux : deux navigateurs séparés, un salon, une partie. node tests/reseau.mjs [adresse] [cache]
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const cache = process.argv.includes('cache'),
  PORT = cache ? 9421 : 9411,
  base = process.argv.slice(2).find((a) => a.startsWith('http')) || 'http://localhost:5192/',
  EDGE = process.env.NAVIGATEUR || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  photos = process.env.PHOTOS;
const tous = [],
  dors = (t) => new Promise((r) => setTimeout(r, t)),
  procs = [],
  dossiers = [];
async function nav(port, url) {
  const d = mkdtempSync(join(tmpdir(), 'terr-'));
  dossiers.push(d);
  const p = spawn(
    EDGE,
    [
      '--headless=new',
      '--use-angle=d3d11',
      '--enable-gpu',
      '--ignore-gpu-blocklist',
      '--remote-debugging-port=' + port,
      '--user-data-dir=' + d,
      '--window-size=800,450',
      '--no-first-run',
      '--mute-audio',
      '--autoplay-policy=no-user-gesture-required',
      'about:blank',
    ],
    { stdio: 'ignore' },
  );
  procs.push(p);
  let l;
  for (let i = 0; i < 60; i++) {
    try {
      l = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      if (l.some((q) => q.type === 'page')) break;
    } catch {}
    await dors(250);
  }
  const ws = new WebSocket(l.find((q) => q.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let n = 0;
  const att = new Map(),
    err = [];
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id) {
      att.get(m.id)?.(m);
      att.delete(m.id);
    } else if (m.method === 'Runtime.exceptionThrown')
      err.push(m.params.exceptionDetails.exception?.description?.slice(0, 300));
  };
  const cmd = (method, params = {}) =>
    new Promise((r) => {
      const id = ++n;
      att.set(id, r);
      ws.send(JSON.stringify({ id, method, params }));
    });
  await cmd('Runtime.enable');
  await cmd('Page.enable');
  await cmd('Page.navigate', { url });
  const js = async (x) => {
    const r = await cmd('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true });
    if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description);
    return r.result?.result?.value;
  };
  const quand = async (x, t = 15000) => {
    const f = Date.now() + t;
    while (Date.now() < f) {
      try {
        const v = await js(x);
        if (v) return v;
      } catch {}
      await dors(200);
    }
    throw new Error('attente : ' + x);
  };
  const moi = {
    js,
    quand,
    err,
    photo: async (f) => {
      if (photos)
        writeFileSync(
          join(photos, f),
          Buffer.from((await cmd('Page.captureScreenshot', { format: 'jpeg' })).result.data, 'base64'),
        );
    },
    cmd,
  };
  tous.push(moi);
  return moi;
}
const clic = (t) =>
  `[...document.querySelectorAll('button')].find(b=>b.offsetParent&&/${t}/.test(b.textContent)).click()||1`;
const etat = `JSON.stringify([...JEU.S.J.values()].map(p=>({id:p.id,x:+p.x.toFixed(2),y:+p.y.toFixed(2),z:+p.z.toFixed(2),hp:Math.round(p.hp),k:p.k,mort:p.mort>0})))`;
const ENTRE = `[...document.querySelectorAll('#tiroir:not([hidden]) button')].some(b=>/Entrer/.test(b.textContent))`;
let ok = true;
const dit = (b, t) => {
  ok &&= !!b;
  console.log((b ? 'ok   ' : 'RATÉ ') + t);
};
try {
  const [A, B0] = await Promise.all([nav(PORT, base + '?debug&bot&q=0'), nav(PORT + 1, 'about:blank')]);
  await A.quand('window.JEU&&!document.getElementById("menu").hidden');
  await A.js('document.getElementById("bcree").click()||1');
  const code = await A.quand('document.querySelector(".code")?.textContent');
  dit(code.length >= 4, 'salon créé');
  const B = B0;
  await B.cmd('Page.navigate', { url: base + '?debug&bot&q=0&salon=' + code });
  await B.quand(ENTRE);
  await B.js(clic('Entrer'));
  await B.quand('document.querySelectorAll(".jliste li").length===2');
  dit(true, 'ami arrivé par le lien');
  await A.photo('salon-hote.jpg');
  await B.photo('salon-ami.jpg');
  if (cache) await A.js(clic('^Cache-cache$'));
  await A.js(clic('Lancer|Commencer'));
  await Promise.all([A, B].map((q) => q.quand('window.JEU.S&&JEU.S.etat==="jeu"')));
  dit(true, 'partie lancée des deux côtés');
  if (cache) {
    const R = `JSON.stringify([JEU.S.mode,JEU.S.gagnant||0,...[...JEU.S.J.values()].sort((a,b)=>a.id-b.id).map(p=>p.id+':'+p.eq)])`;
    await dors(1500);
    let [a, b] = await Promise.all([A.js(R), B.js(R)]);
    dit(a === b && a.includes('cache') && a.includes(':1') && a.includes(':0'), 'mêmes rôles ' + a);
    await A.js('JEU.S.t=19.5');
    await dors(3000);
    dit((await A.js('!JEU.S.prep')) && (await B.js('!JEU.S.prep')), 'recherche lancée des deux côtés');
    await A.js(
      `(()=>{const L=[...JEU.S.J.values()],c=L.find(p=>p.eq),h=L.find(p=>p.id===2&&!p.eq)||L.find(p=>!p.eq);window.__h=h.id;JEU.S.dit({k:'trouve',id:h.id,de:c.id})})()||1`,
    );
    await dors(1500);
    const h = await A.js('window.__h');
    dit(await B.js(`JEU.S.J.get(${h}).eq===1`), "robot trouvé : devient chercheur chez l'ami");
    [a, b] = await Promise.all([A.js(R), B.js(R)]);
    dit(a === b, 'rôles encore identiques');
    await A.js('JEU.S.t=JEU.S.duree-1');
    await dors(3500);
    const f = `JEU.S.etat+' '+JEU.S.gagnant`;
    [a, b] = await Promise.all([A.js(f), B.js(f)]);
    dit(a === b && !a.startsWith('jeu'), 'même fin de partie : ' + a);
    dit(!A.err.length && !B.err.length, 'aucune erreur ' + [...A.err, ...B.err].join(' | '));
    throw 0;
  }
  let pire = 0,
    som = 0,
    n = 0,
    k = 0;
  for (let i = 0; i < 24; i++) {
    await dors(900);
    const [a, b] = (await Promise.all([A.js(etat), B.js(etat)])).map((q) => JSON.parse(q));
    for (const p of a) {
      const q = b.find((q) => q.id === p.id);
      if (!q || p.mort || q.mort) continue;
      const e = Math.hypot(p.x - q.x, p.y - q.y, p.z - q.z);
      if (e < 6) {
        som += e;
        n++;
        pire = Math.max(pire, e);
      }
    }
    k = a.reduce((s, p) => s + p.k, 0);
    if (i === 8) {
      await A.photo('jeu-hote.jpg');
      await B.photo('jeu-ami.jpg');
    }
  }
  const [a, b] = (await Promise.all([A.js(etat), B.js(etat)])).map((q) => JSON.parse(q));
  dit(a.length === b.length, `mêmes joueurs (${a.length})`);
  dit(k > 0 && Math.abs(k - b.reduce((s, p) => s + p.k, 0)) <= 1, `mêmes scores (${k} éliminations)`);
  dit(som / n < 1.2, `écart moyen de position ${(som / n).toFixed(2)} u, pire ${pire.toFixed(2)}`);
  await A.js(`JEU.S.dit({k:'ter',id:2,x:0,y:0,z:0,s:1})||1`);
  await dors(1800);
  dit((await B.js('!!JEU.S.ter')) && (await A.js('!!JEU.S.ter')), 'territoire partagé');
  await B.photo('ter-ami.jpg');
  const C = await nav(PORT + 2, base + '?debug&bot&q=0&salon=' + code);
  await C.quand(ENTRE);
  await C.js(clic('Entrer'));
  await C.quand('JEU.S&&JEU.S.J.size');
  dit((await A.js('JEU.S.J.has(3)')) && (await B.js('JEU.S.J.has(3)')), 'arrivée en cours de partie');
  await C.cmd('Page.navigate', { url: 'about:blank' });
  await A.quand('!JEU.S.J.has(3)', 20000);
  await B.quand('!JEU.S.J.has(3)', 5000);
  dit(true, 'départ vu par les autres');
  await A.cmd('Page.navigate', { url: 'about:blank' });
  await B.quand('/coupée/.test(document.getElementById("contenu").textContent)', 25000);
  dit(true, "coupure de l'hôte annoncée");
  dit(!A.err.length && !B.err.length, 'aucune erreur ' + [...A.err, ...B.err].join(' | '));
} catch (e) {
  if (e !== 0) {
    ok = false;
    console.log('RATÉ', e.message);
    for (const q of tous)
      console.log('   ', await q.js('document.getElementById("tiroir").innerText').catch(() => ''), q.err.join(' '));
  }
} finally {
  for (const p of procs) p.kill();
  await dors(1500);
  for (const d of dossiers)
    try {
      rmSync(d, { recursive: true, force: true });
    } catch {}
  process.exit(ok ? 0 : 1);
}
