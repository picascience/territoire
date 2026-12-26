// Premier lancement à froid (navigateur neuf, carte graphique) : temps du menu et des premières images. node tests/froid.mjs adresse?debug port
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const [url, port, lim] = [process.argv[2], +process.argv[3], +(process.argv[4] || 50) * 1000],
  t0 = Date.now(),
  d = mkdtempSync(join(tmpdir(), 'froid-'));
const p = spawn(
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  [
    '--headless=new',
    '--use-angle=d3d11',
    '--enable-gpu',
    '--ignore-gpu-blocklist',
    '--remote-debugging-port=' + port,
    '--user-data-dir=' + d,
    '--window-size=1280,720',
    '--no-first-run',
    '--mute-audio',
    'about:blank',
  ],
  { stdio: 'ignore' },
);
const fin = (c) => {
  p.kill();
  setTimeout(() => {
    try {
      rmSync(d, { recursive: true, force: true });
    } catch {}
    process.exit(c);
  }, 800);
};
setTimeout(() => {
  console.log('limite de temps');
  fin(1);
}, lim);
let l;
for (let i = 0; i < 60; i++) {
  try {
    l = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    if (l.some((q) => q.type === 'page')) break;
  } catch {}
  await new Promise((r) => setTimeout(r, 200));
}
const ws = new WebSocket(l.find((q) => q.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let n = 0;
const att = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  att.get(m.id)?.(m);
};
const cmd = (method, params = {}) =>
  new Promise((r) => {
    const id = ++n;
    att.set(id, r);
    ws.send(JSON.stringify({ id, method, params }));
  });
const js = async (x) =>
  (await cmd('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true })).result?.result?.value;
const S = () => ((Date.now() - t0) / 1000).toFixed(1) + ' s';
await cmd('Page.navigate', { url });
while (!(await js('!!window.JEU&&!document.getElementById("menu").hidden')))
  await new Promise((r) => setTimeout(r, 200));
console.log('menu visible', S());
console.log(
  await js(
    `(()=>{const g=JEU.R.r.getContext(),e=g.getExtension('WEBGL_debug_renderer_info');return g.getParameter(e.UNMASKED_RENDERER_WEBGL)})()`,
  ),
);
console.log(
  await js(
    `(async()=>{const o=[],T=(n,f)=>{const a=performance.now();f();const g=JEU.R.r.getContext();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));o.push(n+' '+Math.round(performance.now()-a))};JEU.M.nb=3;const t1=performance.now();T('image menu',()=>JEU.avance(.02,1));T('demarre',()=>JEU.demarre());T('jeu 1',()=>JEU.avance(.02,1));JEU.avance(4,0);await (JEU.R.prepare?.(['karim','sied','lucas'])||1);await new Promise(r=>setTimeout(r,2500));o.push('attente '+Math.round(performance.now()-t1));T('jeu 2',()=>JEU.avance(.02,1));for(const k of ['karim','sied','lucas','dylan']){const p=JEU.S.J.get(1);p.kind=k;p.mort=0;JEU.S.ter=null;JEU.S.territoire(p);T('ter '+k,()=>JEU.avance(.05,1));JEU.avance(1.6,0);T('ouvert',()=>JEU.avance(.02,1))}return o.join(' | ')})()`,
  ),
);
console.log('fini', S());
fin(0);
