// Bruitages : enregistrements libres (CC0) tirés au hasard et déformés, plus des bruits fabriqués sur le moment,
// jamais deux fois les mêmes. Voix des territoires. Aucune musique.
import { SALLE } from './arene.js';
const N = {
    metalL: 5,
    metalM: 5,
    metalP: 5,
    plaqueL: 5,
    plaqueP: 5,
    verre: 5,
    verreP: 5,
    poing: 5,
    mou: 5,
    bois: 5,
    pierre: 5,
    pasT: 5,
    pasP: 5,
    pasB: 5,
    lame: 5,
    air: 4,
    clic: 2,
    etain: 5,
    planche: 5,
    verreL: 5,
    neige: 5,
    poingM: 5,
    divers: 5,
    grince: 3,
    porte: 4,
    pot: 3,
    livre: 3,
    pieces: 2,
    zap: 5,
    rebut: 5,
    phase: 5,
  },
  R = (a, b) => a + Math.random() * (b - a);
// familles voisines : un son sur trois vient d'à côté
const VOISIN = {
    metalL: ['pot', 'porte', 'plaqueL'],
    metalM: ['etain', 'pot'],
    metalP: ['etain', 'pieces', 'divers'],
    plaqueP: ['divers', 'etain'],
    plaqueL: ['porte', 'metalL'],
    bois: ['planche', 'livre'],
    verre: ['verreL'],
    verreP: ['verre'],
    poing: ['poingM'],
    mou: ['poingM', 'livre'],
    pierre: ['planche', 'divers'],
    clic: ['divers'],
  },
  au = (L) => L[(Math.random() * L.length) | 0],
  parmi = (...f) => au(f)();
export class Sons {
  constructor() {
    this.B = {};
    this.der = {};
    this.vol = 0.8;
    this.or = { x: 0, y: 0, z: 0, yaw: 0 };
    this.nb = 0;
  }
  async reveille() {
    if (this.c) {
      if (this.c.state !== 'running') this.c.resume();
      return;
    }
    const c = (this.c = new (window.AudioContext || window.webkitAudioContext)());
    this.g = c.createGain();
    this.g.gain.value = this.vol;
    const k = c.createDynamicsCompressor();
    k.threshold.value = -14;
    k.ratio.value = 5;
    this.lp = c.createBiquadFilter();
    this.lp.type = 'lowpass';
    this.lp.frequency.value = 20000;
    this.g.connect(this.lp).connect(k).connect(c.destination);
    this.dir = c.createGain();
    this.dir.gain.value = this.vol;
    this.dir.connect(k);
    const ir = (d, p) => {
      const b = c.createBuffer(2, c.sampleRate * d, c.sampleRate);
      for (let i = 0; i < 2; i++) {
        const a = b.getChannelData(i);
        for (let j = 0; j < a.length; j++) a[j] = (Math.random() * 2 - 1) * (1 - j / a.length) ** p;
      }
      return b;
    };
    this.salle = c.createConvolver();
    this.salle.buffer = ir(0.45, 4);
    this.vaste = c.createConvolver();
    this.vaste.buffer = ir(2.6, 2.6);
    this.es = c.createGain();
    this.es.gain.value = 0.22;
    this.ev = c.createGain();
    this.ev.gain.value = 0;
    this.es.connect(this.salle).connect(this.lp);
    this.ev.connect(this.vaste).connect(this.lp);
    const b = (this.bruit = c.createBuffer(1, c.sampleRate * 2, c.sampleRate)),
      a = b.getChannelData(0);
    for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
    for (const n in N) {
      this.B[n] = [];
      for (let i = 0; i < N[n]; i++)
        fetch(`${import.meta.env.BASE_URL}a/s/${n}${i}.ogg`)
          .then((r) => r.arrayBuffer())
          .then((q) => c.decodeAudioData(q))
          .then((q) => this.B[n].push(q))
          .catch(() => {});
    }
  }
  regle(v) {
    this.vol = v;
    if (this.g) {
      this.g.gain.value = v;
      this.dir.gain.value = v;
    }
  }
  espace(on) {
    if (this.c) {
      this.ev.gain.setTargetAtTime(on ? 0.5 : 0, this.c.currentTime, 0.3);
    }
  }
  lent(k) {
    if (this.c) this.lp.frequency.setTargetAtTime(k < 1 ? 900 : 20000, this.c.currentTime, k < 1 ? 0.03 : 0.12);
    this.k = k;
  }
  sortie(v, p) {
    const c = this.c,
      g = c.createGain();
    let q = v,
      pan = 0;
    if (p) {
      const dx = p.x - this.or.x,
        dy = p.y - this.or.y,
        dz = p.z - this.or.z,
        d = Math.hypot(dx, dy, dz);
      q *= 1 / (1 + (d / 6) ** 1.6);
      if (d > 0.8) pan = ((dx * Math.cos(this.or.yaw) - dz * Math.sin(this.or.yaw)) / d) * 0.8;
    }
    g.gain.value = q;
    const s = c.createStereoPanner();
    s.pan.value = pan;
    g.connect(s);
    s.connect(this.g);
    s.connect(this.es);
    s.connect(this.ev);
    return g;
  }
  pret() {
    return this.c && this.c.state === 'running' && this.nb < 34;
  }
  /** un enregistrement au hasard, jamais deux fois le même de suite */
  joue(n, v = 1, p = null, h = 1, o = {}) {
    if (!this.pret()) return;
    if (VOISIN[n] && Math.random() < 0.34) n = au(VOISIN[n]);
    const L = this.B[n];
    if (!L?.length) return;
    let i = (Math.random() * L.length) | 0;
    if (i === this.der[n]) i = (i + 1) % L.length;
    this.der[n] = i;
    const s = this.c.createBufferSource();
    s.buffer = L[i];
    s.playbackRate.value = h * R(0.86, 1.16) * (this.k < 1 ? 0.6 : 1);
    const f = this.c.createBiquadFilter();
    f.type = o.f || 'peaking';
    f.frequency.value = o.hz || R(500, 3500);
    f.gain.value = R(-7, 7);
    s.connect(f).connect(this.sortie(v * R(0.8, 1.1), p));
    this.fin(s);
    s.start(this.c.currentTime + (o.dans || 0));
  }
  /** bruit fabriqué : des grains de matière au hasard, calculés à chaque appel. m = matière, d = durée, f = couleur */
  grain(v, p, m = 'blanc', d = 0.15, f = 2000, o = {}) {
    if (!this.pret()) return;
    const c = this.c,
      sr = c.sampleRate;
    d *= R(0.7, 1.4);
    const n = (d * sr) | 0,
      b = c.createBuffer(1, n, sr),
      a = b.getChannelData(0),
      ng = (2 + Math.random() * (o.g || 6)) | 0,
      G = Array.from({ length: ng }, () => [
        Math.random() ** 1.6 * n * 0.8,
        R(0.004, 0.06) * sr,
        R(0.3, 1),
        R(0.3, 1.8),
      ]);
    G[0][0] = 0;
    let h = 0,
      x = 0,
      br = 0,
      tenu = 1;
    const P = Array.from({ length: 5 }, () => [((R(0.5, 4.7) * f) / sr) * 6.283, R(3, 22), Math.random() * 6]);
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1;
      if (m === 'blanc') x = w;
      else if (m === 'brun') {
        br = (br + w * 0.06) * 0.985;
        x = br * 5;
      } else if (m === 'crepite') x = Math.random() < 0.004 + 0.03 * (1 - i / n) ? w * 2.5 : x * 0.55;
      else if (m === 'cran') {
        if (--tenu <= 0) {
          tenu = (R(2, 34) * (1 + (2 * i) / n)) | 0;
          h = w;
        }
        x = h;
      } else {
        x = w * 0.12;
        const t = i / sr;
        for (const q of P) x += Math.sin(i * q[0] + q[2]) * Math.exp(-t * q[1] * 2.2) * 0.28;
      }
      let e = 0;
      for (const g of G) {
        const u = (i - g[0]) / g[1];
        if (u > 0) e += g[2] * Math.min(1, u * 9) * Math.exp(-u * g[3]);
      }
      a[i] = x * Math.min(1.2, e) * Math.min(1, (n - i) / 300);
    }
    const s = c.createBufferSource();
    s.buffer = b;
    s.playbackRate.value = this.k < 1 ? 0.55 : 1;
    const q = c.createBiquadFilter(),
      t = c.currentTime + (o.dans || 0);
    q.type = m === 'metal' ? 'highpass' : au(['bandpass', 'bandpass', 'lowpass']);
    q.Q.value = R(0.4, 2.4);
    q.frequency.setValueAtTime(m === 'metal' ? f * 0.4 : f * R(0.6, 1.6), t);
    if (m !== 'metal') q.frequency.exponentialRampToValueAtTime(Math.max(60, f * R(0.25, 2.4)), t + d);
    s.connect(q).connect(this.sortie(v, p));
    this.fin(s);
    s.start(t);
  }
  /** la chambre vit : craquements du bois, ventilateur du PC, plastique, tissu */
  ambiance(dt, tiroir = 0) {
    if (!this.pret()) return;
    if (!this.fond) {
      const s = this.c.createBufferSource(),
        f = this.c.createBiquadFilter(),
        g = (this.fond = this.c.createGain());
      s.buffer = this.bruit;
      s.loop = true;
      s.playbackRate.value = 0.4;
      f.type = 'lowpass';
      f.frequency.value = 210;
      g.gain.value = 0;
      this.fondF = f;
      s.connect(f).connect(g).connect(this.g);
      s.start();
    }
    this.fond.gain.setTargetAtTime(0.05, this.c.currentTime, 0.5);
    this.fondF.frequency.setTargetAtTime(
      tiroir ? 95 : 210 + Math.sin(this.c.currentTime * 0.31) * 45,
      this.c.currentTime,
      0.3,
    );
    if ((this.am = (this.am ?? 4) - dt) > 0) return;
    this.am = R(3.5, 12);
    const p = { x: R(-10, 10), y: R(0, 9), z: R(-13, 13) };
    parmi(
      () => this.joue('grince', 0.3, p, R(0.5, 0.9)),
      () => this.joue('planche', 0.16, p, R(0.5, 0.8)),
      () => this.grain(0.14, p, 'crepite', 0.5, 1800, { g: 10 }),
      () => this.grain(0.18, p, 'brun', 1.1, 260),
      () => this.joue('air', 0.2, p, R(0.5, 0.8)),
      () => this.joue('clic', 0.14, p, R(0.6, 1.4)),
      () => this.grain(0.1, p, 'metal', 0.3, R(700, 2600)),
    );
  }
  silence() {
    this.fond?.gain.setTargetAtTime(0, this.c.currentTime, 0.1);
  }
  /** voix qui nomme le territoire en japonais ; chaque robot a son timbre et son traitement */
  async voix(k) {
    if (!this.c) return;
    this.V ??= {};
    try {
      this.V[k] ??= await fetch(`${import.meta.env.BASE_URL}a/s/voix-${k}.ogg`)
        .then((r) => r.arrayBuffer())
        .then((q) => this.c.decodeAudioData(q));
    } catch {
      return;
    }
    const c = this.c,
      t = c.currentTime + 0.12,
      s = c.createBufferSource(),
      sor = c.createGain(),
      F = (type, f, g = 0, q = 0.8) => {
        const b = c.createBiquadFilter();
        b.type = type;
        b.frequency.value = f;
        b.gain.value = g;
        b.Q.value = q;
        return b;
      },
      ret = (d, g, fb = 0) => {
        const r = c.createDelay(1),
          h = c.createGain();
        r.delayTime.value = d;
        h.gain.value = g;
        r.connect(h);
        if (fb) {
          const b = c.createGain();
          b.gain.value = fb;
          r.connect(b).connect(r);
        }
        return [r, h];
      },
      osc = (type, f, g, cible) => {
        const o = c.createOscillator(),
          h = c.createGain();
        o.type = type;
        o.frequency.value = f;
        h.gain.value = g;
        o.connect(h).connect(cible);
        o.start(t);
        o.stop(t + 7);
      };
    s.buffer = this.V[k];
    let fin = s;
    const ch = (...L) => {
        for (const n of L) {
          fin.connect(n);
          fin = n;
        }
      },
      plus = (d, g, fb) => {
        const [r, h] = ret(d, g, fb);
        fin.connect(r);
        h.connect(sor);
      };
    let rate = 1,
      gain = 1.15;
    if (k === 'karim') {
      rate = 0.93;
      ch(F('lowshelf', 200, 6));
      plus(0.011, 0.55, 0.45);
      plus(0.19, 0.28, 0.3);
    } else if (k === 'sied') {
      ch(F('highpass', 330), F('peaking', 1500, 7), F('lowpass', 3600));
      const w = c.createWaveShaper();
      w.curve = Float32Array.from({ length: 257 }, (_, i) => Math.tanh((i / 128 - 1) * 3.5));
      ch(w);
      gain = 0.8;
    } else if (k === 'lame') {
      rate = 1.04;
      const g = c.createGain();
      g.gain.value = 0.72;
      osc('sine', 64, 0.28, g.gain);
      ch(F('highshelf', 3200, 6), g);
      plus(0.007, 0.5, 0.3);
    } else if (k === 'pole') {
      for (const [d, f] of [
        [0.013, 0.31],
        [0.021, 0.47],
      ]) {
        const [r, h] = ret(d, 0.6);
        osc('sine', f * 9, 0.0035, r.delayTime);
        s.connect(r);
        h.connect(sor);
      }
      gain = 0.8;
    } else if (k === 'piston') {
      rate = 0.82;
      ch(F('lowshelf', 260, 8));
      const w = c.createWaveShaper();
      w.curve = Float32Array.from({ length: 257 }, (_, i) => Math.tanh((i / 128 - 1) * 2.4));
      ch(w);
      plus(0.028, 0.35, 0.35);
      gain = 0.95;
    } else if (k === 'givre') {
      rate = 0.97;
      ch(F('highpass', 210), F('highshelf', 4200, 9));
      plus(0.09, 0.4, 0.55);
      plus(0.143, 0.3, 0.5);
    } else if (k === 'bobine') {
      const g = c.createGain();
      g.gain.value = 0.66;
      osc('square', 47, 0.34, g.gain);
      osc('sawtooth', 7.3, 0.12, g.gain);
      ch(g, F('peaking', 2400, 8, 2));
    } else if (k === 'dylan') {
      ch(F('highpass', 140), F('peaking', 2800, 5));
      plus(0.012, 0.4, 0.3);
      plus(0.21, 0.3, 0.42);
    } else if (k === 'vatsan') {
      rate = 1.03;
      const g = c.createGain();
      g.gain.value = 0.74;
      osc('square', 88, 0.2, g.gain);
      ch(g, F('highshelf', 3000, 5));
      plus(0.085, 0.35, 0.3);
    } else if (k === 'lucas') {
      rate = 0.92;
      ch(F('lowshelf', 240, 7), F('peaking', 1800, 3));
      plus(0.024, 0.4, 0.3);
      plus(0.26, 0.3, 0.4);
    } else {
      rate = 1.1;
      osc('sine', 7.5, 55, s.detune);
      ch(F('peaking', 1200, 4));
      plus(0.07, 0.3, 0.3);
    }
    s.playbackRate.value = rate;
    fin.connect(sor);
    sor.gain.value = gain;
    sor.connect(this.dir);
    const rv = c.createGain();
    rv.gain.value = 0.5;
    sor.connect(rv).connect(this.vaste);
    s.start(t);
    const d = s.buffer.duration / rate;
    this.g.gain.setTargetAtTime(this.vol * 0.5, t, 0.08);
    this.g.gain.setTargetAtTime(this.vol, t + d, 0.3);
  }
  /** bruit que fait un robot caché malgré lui, ou un leurre */
  bip(p, son) {
    if (son) {
      this.corps(0.35, p, 1500, 480, 0.12, 'triangle', 0.4);
      this.grain(0.6, p, 'cran', 0.25, 2600);
      return;
    }
    parmi(
      () => this.joue('grince', 1.3, p, R(0.9, 1.5)),
      () => this.joue('pieces', 1.2, p, R(0.7, 1.1)),
      () => {
        for (let i = 0; i < 4; i++) this.joue('metalP', 0.8, p, R(0.7, 1.6), { dans: i * R(0.05, 0.16) });
      },
      () => {
        this.grain(1.2, p, 'metal', 0.5, R(400, 1500));
        this.grain(0.8, p, 'crepite', 0.4, 2400);
      },
      () => this.joue('rebut', 0.8, p, R(0.7, 1.2)),
    );
  }
  fin(s) {
    this.nb++;
    s.onended = () => this.nb--;
  }
  /** souffle filtré qui glisse de f0 à f1 */
  souffle(v, p, f0, f1, d, q = 1, type = 'bandpass', att = 0.005) {
    if (!this.pret()) return;
    const c = this.c,
      t = c.currentTime,
      s = c.createBufferSource();
    s.buffer = this.bruit;
    s.loop = true;
    const f = c.createBiquadFilter(),
      k = R(0.85, 1.18);
    f.type = type;
    f.Q.value = q * R(0.7, 1.4);
    f.frequency.setValueAtTime(f0 * k, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(30, f1 * k), t + d);
    const g = c.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(1, t + att);
    g.gain.exponentialRampToValueAtTime(0.001, t + d);
    s.connect(f).connect(g).connect(this.sortie(v, p));
    this.fin(s);
    s.start(t, R(0, 1.5));
    s.stop(t + d + 0.02);
  }
  /** corps grave ou claquement électrique, hauteur au hasard, glissante : pas une note */
  corps(v, p, f0, f1, d, forme = 'sine', bruit = 0) {
    if (!this.pret()) return;
    const c = this.c,
      t = c.currentTime,
      o = c.createOscillator(),
      k = R(0.86, 1.16);
    o.type = forme;
    o.frequency.setValueAtTime(f0 * k, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(18, f1 * k), t + d);
    const g = c.createGain();
    g.gain.setValueAtTime(1, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + d);
    if (bruit) {
      const m = c.createOscillator(),
        mg = c.createGain();
      m.type = 'square';
      m.frequency.value = R(40, 170);
      mg.gain.value = f0 * bruit;
      m.connect(mg).connect(o.frequency);
      m.start(t);
      m.stop(t + d);
    }
    o.connect(g).connect(this.sortie(v, p));
    this.fin(o);
    o.start(t);
    o.stop(t + d + 0.02);
  }
  jet(id, on, p) {
    if (!this.c) return;
    this.J ??= new Map();
    let j = this.J.get(id);
    if (on && !j && this.J.size < 4) {
      const s = this.c.createBufferSource();
      s.buffer = this.bruit;
      s.loop = true;
      const f = this.c.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.value = R(500, 800);
      f.Q.value = 0.7;
      const g = this.c.createGain();
      g.gain.value = 0;
      const o = this.sortie(0.32, null);
      s.connect(f).connect(g).connect(o);
      s.start(0, R(0, 1));
      j = { s, f, g };
      this.J.set(id, j);
    }
    if (!j) return;
    const d = p ? Math.hypot(p.x - this.or.x, p.y - this.or.y, p.z - this.or.z) : 0;
    j.g.gain.setTargetAtTime(on ? 1 / (1 + (d / 5) ** 1.7) : 0, this.c.currentTime, 0.05);
    j.f.frequency.setTargetAtTime(R(480, 1000), this.c.currentTime, 0.08);
    if (!on) {
      j.fin = (j.fin || 0) + 1;
      if (j.fin > 20) {
        j.s.stop();
        this.J.delete(id);
      }
    } else j.fin = 0;
  }
  tir(k, p, moi) {
    const v = moi ? 0.5 : 0.75;
    const mat = {
      karim: ['metal', 3800],
      sied: ['crepite', 2200],
      lame: ['blanc', 5200],
      pole: ['cran', 1700],
      piston: ['brun', 420],
      givre: ['crepite', 5200],
      bobine: ['cran', 4200],
      ressort: ['brun', 900],
      dylan: ['metal', 5400],
      vatsan: ['cran', 3300],
      lucas: ['blanc', 1500],
    }[k];
    if (k === 'dylan') {
      this.joue('verreP', v * 0.45, p, 1.9);
      this.joue('clic', v * 0.5, p, 1.7);
      this.corps(v * 0.3, p, 1500, 420, 0.06, 'triangle', 0.3);
    }
    if (k === 'vatsan') {
      this.corps(v * 0.34, p, 1300, 260, 0.05, 'square', 0.4);
      this.joue('zap', v * 0.14, p, R(1.8, 2.6));
    }
    if (k === 'lucas') {
      this.corps(v * 0.5, p, 210, 90, 0.1, 'sine');
      this.souffle(v * 0.4, p, 1800, 700, 0.12, 1.2);
      this.joue('air', v * 0.4, p, 1.7);
    }
    this.grain(
      v * R(0.35, 0.7),
      p,
      Math.random() < 0.3 ? au(['blanc', 'crepite', 'cran', 'metal']) : mat[0],
      R(0.06, 0.16),
      mat[1],
      { g: 4 },
    );
    if (k === 'givre') {
      parmi(
        () => this.joue('verreP', v * 0.6, p, 1.7),
        () => this.joue('neige', v * 0.8, p, 1.5),
        () => this.joue('verre', v * 0.4, p, 1.9),
      );
      this.souffle(v * 0.5, p, 6200, 2400, 0.1, 2);
    }
    if (k === 'bobine') {
      this.joue('zap', v * 0.28, p, R(1.2, 2.2));
      this.corps(v * 0.3, p, 1900, 160, 0.06, 'sawtooth', 1.4);
    }
    if (k === 'ressort') {
      this.corps(v * 0.5, p, 260, 620, 0.1, 'triangle', 0.25);
      this.joue('mou', v * 0.5, p, 1.6);
    }
    if (k === 'karim') {
      this.joue('verreP', v * 0.55, p, 1.5);
      this.souffle(v * 0.55, p, 5200, 1500, 0.09, 1.2);
      this.corps(v * 0.4, p, 420, 130, 0.07, 'triangle');
    }
    if (k === 'sied') {
      this.joue('bois', v * 0.5, p, 1.5);
      this.joue('clic', v * 0.5, p, 1.1);
      for (let i = 0; i < 2; i++) this.souffle(v * 0.4, p, 3400, 900, 0.1 + i * 0.05, 2);
    }
    if (k === 'lame') {
      this.joue('lame', v * 0.8, p, 1.25);
      this.souffle(v * 0.7, p, 1400, 6200, 0.15, 1.6);
    }
    if (k === 'pole') {
      this.corps(v * 0.5, p, 900, 140, 0.09, 'sawtooth', 0.6);
      this.joue('metalP', v * 0.5, p, 1.7);
    }
    if (k === 'piston') {
      this.souffle(v * 0.9, p, 700, 160, 0.14, 0.8, 'lowpass');
      this.joue('clic', v * 0.5, p, 0.8);
    }
  }
  impact(e) {
    const f =
      {
        metal: 'metalP',
        plast: 'plaqueP',
        bois: 'bois',
        tissu: 'mou',
        tapis: 'mou',
        verre: 'verreP',
        gemme: 'verreP',
        pierre: 'pierre',
        mur: 'pierre',
        carton: 'plaqueP',
        bouclier: 'plaqueL',
      }[e.k] || 'plaqueP';
    if (e.sur == null) this.joue(f, e.k === 'mur' ? 0.16 : 0.3, e, R(1, 1.5));
    if (e.type === 'poing') this.joue('metalM', 0.6, e, 0.8);
    if (Math.random() < 0.6)
      this.grain(
        e.sur == null ? 0.2 : 0.32,
        e,
        au(['crepite', 'blanc', 'metal', 'cran']),
        R(0.05, 0.16),
        R(900, 5000),
        { g: 4 },
      );
    if (e.type === 'glacon') this.joue('verreP', 0.3, e, 1.8);
    if (e.type === 'arc') this.grain(0.35, e, 'cran', 0.12, 5200);
  }
  touche(e, moi, deMoi) {
    if (moi) {
      this.joue('metalM', 0.5, null, 0.8);
      this.corps(0.5, null, 150, 50, 0.12);
    } else if (deMoi) this.joue('plaqueP', e.fort ? 0.7 : 0.4, null, R(1.2, 1.6));
    else this.joue('metalP', 0.4, e);
    if (e.src === 'poing' || e.src === 'parfait') {
      this.joue('poing', 0.9, e);
      this.joue('metalL', 0.7, e, 0.8);
    }
    if (e.src === 'parfait') {
      this.corps(1, e, 210, 26, 0.5, 'sine');
      this.souffle(0.8, e, 7000, 200, 0.35, 0.6);
      this.corps(0.4, e, 2600, 90, 0.16, 'sawtooth', 1.5);
    }
  }
  pas(m, p, moi) {
    if (Math.random() < 0.5)
      this.grain(
        moi ? 0.05 : 0.13,
        moi ? null : p,
        m === 'tapis' || m === 'tissu' ? 'brun' : au(['crepite', 'metal']),
        0.06,
        R(500, 2400),
        { g: 2 },
      );
    this.joue(
      m === 'tapis' || m === 'tissu' ? 'pasT' : m === 'bois' ? 'pasB' : 'pasP',
      moi ? 0.16 : 0.4,
      moi ? null : p,
      R(0.9, 1.2),
    );
    if (Math.random() < 0.6) this.joue('metalP', moi ? 0.035 : 0.1, moi ? null : p, R(0.6, 0.9));
  }
  /** double coup sourd d'un cœur mécanique */
  coeur(v, p) {
    this.corps(v, p, 92, 34, 0.22);
    this.joue('mou', v * 0.5, p, 0.6);
    setTimeout(() => {
      this.corps(v * 0.8, p, 74, 28, 0.26);
    }, 170);
  }
  tech(a, p, moi) {
    const q = moi ? null : p;
    if (a === 'expo') {
      for (let i = 0; i < 4; i++) {
        this.joue('verreP', 0.3 + i * 0.15, p, 0.9 + Math.random() * 0.7, { dans: 0.35 + i * 0.38 });
        this.joue('metalP', 0.3 + i * 0.18, p, R(0.7, 1.2), { dans: 0.35 + i * 0.38 });
      }
      this.souffle(0.5, p, 200, 5200, 1.6, 2, 'bandpass', 1.2);
    }
    if (a === 'spirale') {
      this.souffle(0.9, q, 380, 2900, 0.55, 2.2);
      this.corps(0.9, q, 150, 36, 0.5);
      this.joue('lame', 0.5, q, 0.6);
      this.joue('verreL', 0.4, q, 1.2);
    }
    if (a === 'voiture') {
      this.souffle(1, q, 240, 2600, 0.9, 0.8, 'bandpass', 0.05);
      this.corps(0.7, q, 60, 190, 0.8, 'sawtooth', 0.5);
      this.joue('porte', 0.5, q, 1.3);
    }
    if (a === 'construit') {
      for (let i = 0; i < 6; i++) this.joue(i % 2 ? 'planche' : 'metalM', 0.55, q, R(0.9, 1.5), { dans: i * 0.045 });
      this.souffle(0.5, q, 300, 2200, 0.35, 0.8);
    }
    if (a === 'brise') {
      this.souffle(0.6, p, 300, 1500, 0.6, 1.5, 'bandpass', 0.4);
      this.coeur(0.7, p);
    }
    if (a === 'battement') this.souffle(0.5, q, 160, 900, 0.5, 1);
    this.grain(R(0.25, 0.5), q, au(['blanc', 'brun', 'crepite', 'cran', 'metal']), R(0.12, 0.35), R(300, 4500));
    if (a === 'geste') {
      for (let i = 0; i < 3; i++) this.joue('metalP', 0.3, q, R(1, 1.8), { dans: i * R(0.09, 0.2) });
      return;
    }
    if (a === 'tape') {
      this.souffle(0.5, q, 500, 2200, 0.16, 1);
      this.joue('air', 0.5, q, 1.2);
      return;
    }
    if (a === 'sonar') {
      this.corps(0.7, q, 900, 180, 0.7, 'sine', 0.15);
      this.souffle(0.6, q, 300, 5200, 0.9, 3);
      return;
    }
    if (a === 'blizzard') {
      this.souffle(1, p, 700, 3800, 2.6, 0.8, 'bandpass', 0.4);
      this.joue('verreL', 0.7, p, 0.8);
      for (let i = 0; i < 5; i++) this.joue('neige', 0.5, p, R(0.7, 1.4), { dans: i * R(0.2, 0.5) });
    }
    if (a === 'armure') {
      this.joue('verreL', 0.9, q, 0.6);
      for (let i = 0; i < 4; i++) this.joue('neige', 0.7, q, R(0.8, 1.3), { dans: i * 0.06 });
    }
    if (a === 'foudre') {
      this.grain(0.8, p, 'cran', 0.5, 3200, { g: 12 });
      this.corps(0.4, p, 90, 900, 0.5, 'sawtooth', 1.2);
    }
    if (a === 'arcsaut') {
      this.joue('phase', 0.5, q, R(0.7, 1.1));
      this.grain(1, q, 'cran', 0.22, 5000);
    }
    if (a === 'bond') {
      this.corps(0.8, q, 90, 420, 0.3, 'triangle', 0.3);
      this.souffle(0.7, q, 300, 2400, 0.4, 0.8);
      this.joue('pot', 0.4, q, 1.5);
    }
    if (a === 'tremplin') {
      this.joue('porte', 0.6, q, 1.4);
      this.corps(0.4, p, 500, 200, 0.2, 'triangle', 0.5);
    }
    if (a === 'esquive') {
      this.souffle(0.7, q, 400, 2600, 0.22, 0.9);
      this.joue('air', 0.5, q, 1.3);
    }
    if (a === 'attraction') {
      this.souffle(0.8, p, 2600, 130, 1.2, 1.6, 'bandpass', 0.25);
      this.corps(0.7, p, 80, 34, 1.3, 'sine', 0.3);
    }
    if (a === 'repulsion') {
      this.corps(1, q, 170, 30, 0.45);
      this.souffle(0.9, q, 300, 3800, 0.3, 0.7);
      this.joue('verre', 0.6, q, 0.7);
    }
    if (a === 'zenith') {
      this.corps(1, q, 60, 210, 0.3, 'sine', 0.4);
      this.corps(1, q, 230, 24, 1);
      this.souffle(1, q, 5000, 90, 1, 0.6);
      this.joue('verre', 0.8, q, 0.5);
    }
    if (a === 'volee') {
      for (let i = 0; i < 7; i++) this.joue('lame', 0.25, p, R(1.4, 2), { dans: 0.2 + i * R(0.06, 0.12) });
      this.souffle(0.6, p, 900, 4200, 0.6, 2, 'bandpass', 0.3);
    }
    if (a === 'boucliers')
      for (let i = 0; i < 4; i++) this.joue(i % 2 ? 'metalL' : 'plaqueL', 0.6, q, R(0.6, 0.9), { dans: i * 0.05 });
    if (a === 'quadrillage')
      for (let i = 0; i < 6; i++) this.joue('lame', 0.5, p, R(1, 1.8), { dans: 0.42 + i * 0.03 });
    if (a === 'coupe') {
      this.joue('lame', 1, q, 0.9);
      this.souffle(0.9, q, 900, 7000, 0.25, 1.4);
    }
    if (a === 'pole') {
      this.corps(0.6, q, 300, 760, 0.16, 'square', 0.5);
      this.joue('metalM', 0.5, q, 1.3);
    }
    if (a === 'inversion') {
      this.corps(0.6, q, 700, 90, 0.5, 'sawtooth', 0.8);
      this.souffle(0.5, q, 4000, 500, 0.5, 3);
    }
    if (a === 'grappin') {
      this.joue('metalL', 0.7, q, 0.7);
      this.souffle(0.8, q, 300, 1800, 0.4, 0.8);
    }
    if (a === 'onde') {
      this.corps(1.1, p, 120, 22, 0.7);
      this.joue('pierre', 1, p, 0.6);
      this.joue('metalL', 0.7, p, 0.5);
      this.souffle(0.7, p, 1200, 80, 0.6, 0.5, 'lowpass');
    }
  }
  zone(z) {
    if (z.y0 === 'coeur') {
      this.joue('verreL', 1, z, 0.7);
      this.joue('verre', 0.9, z, 1.1);
      this.grain(0.8, z, 'crepite', 0.4, 4200, { g: 12 });
      this.corps(1, z, 130, 26, 0.5);
    }
    if (z.y0 === 'courbe') {
      this.corps(1, null, 150, 26, 0.55);
      this.joue('verreL', 0.7, null, 0.8);
      this.grain(0.8, null, 'cran', 0.4, 2600, { g: 12 });
    }
    if (z.y0 === 'ballon') {
      this.souffle(1, z, 180, 2400, 1.1, 0.8, 'bandpass', 0.3);
      this.corps(0.9, z, 60, 120, 0.9, 'sawtooth', 0.4);
    }
    if (z.y0 === 'royaume') {
      this.coeur(1.2, null);
      this.joue('pot', 0.5, null, 0.4);
    }
    if (z.y0 === 'foudre' || z.y0 === 'cage') {
      this.grain(1.2, z.y0 === 'cage' ? null : z, 'cran', 0.4, 4200, { g: 14 });
      this.corps(1, z, 170, 24, 0.8, 'sine', 0.3);
      this.souffle(1, z, 7000, 120, 1.1, 0.5, 'lowpass');
    }
    if (z.y0 === 'fige') {
      this.joue('verreL', 0.9, null, R(0.5, 0.8));
      this.grain(0.8, null, 'crepite', 0.5, 5200, { g: 14 });
    }
    if (z.y0 === 'vague') {
      this.corps(0.7, z, 70, 210, 0.5, 'triangle', 0.2);
      this.grain(0.5, z, 'brun', 0.5, 300);
    }
    if (z.y0 === 'presse') {
      this.corps(1, z, 110, 24, 0.5);
      this.joue('metalL', 1, z, 0.5);
      this.joue('plaqueL', 0.8, z, 0.6);
    }
    if (z.y0 === 'coup') {
      this.joue('plaqueL', 0.8, z, R(0.45, 0.55));
      this.corps(0.6, z, 95, 40, 0.5);
    }
    if (z.y0 === 'bande') {
      for (let i = 0; i < 6; i++) this.joue('lame', 0.3, z, R(1.3, 2), { dans: i * 0.04 });
      this.joue('pierre', 0.6, z, 0.8);
    }
    if (z.y0 === 'coupe') {
      this.joue('lame', 0.9, null, 0.7);
      this.souffle(0.8, null, 800, 8000, 0.3, 1.2);
    }
    if (z.y0 === 'bascule') {
      this.corps(0.9, null, 60, 340, 0.4, 'sawtooth', 1);
      this.corps(0.9, null, 300, 28, 0.8);
    }
  }
  territoire(k) {
    this.voix(k);
    this.grain(0.8, null, 'brun', 1.4, 140, { g: 14 });
    this.grain(0.4, null, au(['crepite', 'cran', 'metal']), 0.9, R(1200, 5000), { dans: 0.4, g: 16 });
    this.corps(1.1, null, 48, 26, 2.4, 'sine', 0.15);
    this.souffle(0.9, null, 90, 3600, 1.1, 0.7, 'bandpass', 0.9);
    this.souffle(0.7, null, 6000, 70, 2.2, 0.5, 'lowpass', 0.5);
    this.joue('plaqueL', 1, null, 0.35);
    this.joue('verre', 0.7, null, 0.4, { dans: 0.5 });
    this.joue('metalL', 0.9, null, 0.4, { dans: 0.55 });
    if (k === 'lame') for (let i = 0; i < 5; i++) this.joue('lame', 0.6, null, R(0.6, 1), { dans: 0.5 + i * 0.09 });
  }
  mort(p) {
    this.grain(1, p, au(['cran', 'crepite', 'metal']), 0.5, R(500, 2600), { g: 14 });
    this.joue('rebut', 0.4, p, R(0.6, 1.1));
    this.joue(au(['pot', 'pieces', 'etain']), 0.7, p, R(0.7, 1.2), { dans: R(0.2, 0.4) });
    this.corps(1, p, 180, 22, 0.6);
    this.souffle(0.9, p, 3000, 90, 0.6, 0.5, 'lowpass');
    for (let i = 0; i < 6; i++)
      this.joue(i % 2 ? 'metalM' : 'metalP', 0.5, p, R(0.6, 1.3), { dans: i * R(0.04, 0.14) });
  }
}
