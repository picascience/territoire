// Débruitage de la lumière calculée : chaque point est mélangé à ses voisins de clarté proche, comparés sur une version adoucie
// pour ne pas confondre grain et ombre. Ne traverse pas les bords des îlots. Réparti sur plusieurs cœurs.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'; import { availableParallelism } from 'node:os';
if (!isMainThread) {
  const { A, B, G, N } = workerData, a = new Float32Array(A), b = new Float32Array(B), g = new Float32Array(G);
  parentPort.on('message', ({ de, vers, src, y0, y1, pas, sig }) => {
    const f = src ? b : a, h = src ? a : b;
    if (de === 'guide') { for (let y = y0; y < y1; y++) for (let x = 0; x < N; x++) { const i = y * N + x; if (f[i * 3] + f[i * 3 + 1] + f[i * 3 + 2] <= 0) { g[i] = 0; continue; } let s = 0, n = 0; for (let v = -3; v <= 3; v++) { const Y = y + v; if (Y < 0 || Y >= N) continue; for (let u = -3; u <= 3; u++) { const X = x + u; if (X < 0 || X >= N) continue; const j = (Y * N + X) * 3, c = f[j] + f[j + 1] + f[j + 2]; if (c > 0) { s += c; n++; } } } g[i] = s / n; } }
    else for (let y = y0; y < y1; y++) for (let x = 0; x < N; x++) { const i = y * N + x, m = g[i]; if (m <= 0) { h[i * 3] = h[i * 3 + 1] = h[i * 3 + 2] = 0; continue; } let r = 0, v = 0, l = 0, w = 0; for (let q = -2; q <= 2; q++) { const Y = y + q * pas; if (Y < 0 || Y >= N) continue; for (let p = -2; p <= 2; p++) { const X = x + p * pas; if (X < 0 || X >= N) continue; const j = Y * N + X, c = g[j]; if (c <= 0) continue; const d = (c - m) / (m * sig + .006), k = Math.exp(-d * d - (q * q + p * p) * .16); r += f[j * 3] * k; v += f[j * 3 + 1] * k; l += f[j * 3 + 2] * k; w += k; } } h[i * 3] = r / w; h[i * 3 + 1] = v / w; h[i * 3 + 2] = l / w; }
    parentPort.postMessage(0);
  });
}
export async function debruite(f, N) {
  const mk = n => new SharedArrayBuffer(n * 4), A = mk(f.length), B = mk(f.length), G = mk(N * N); new Float32Array(A).set(f); const nw = Math.min(10, Math.max(1, availableParallelism() - 2)), W = Array.from({ length: nw }, () => new Worker(new URL(import.meta.url), { workerData: { A, B, G, N } }));
  const tour = o => Promise.all(W.map((w, k) => new Promise((ok, ko) => { w.once('message', ok); w.once('error', ko); w.postMessage({ ...o, y0: N * k / nw | 0, y1: N * (k + 1) / nw | 0 }); }))); let src = 0; for (const [pas, sig] of [[1, .22], [2, .16], [3, .12], [5, .09]]) { await tour({ de: 'guide', src }); await tour({ de: 'filtre', src, pas, sig }); src = 1 - src; } for (const w of W) await w.terminate(); return new Float32Array(src ? B : A);
}
