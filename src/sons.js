// Bruitages : enregistrements libres (CC0) tirés au hasard et déformés, plus des bruits fabriqués sur le moment,
// jamais deux fois les mêmes. Voix des territoires. Aucune musique.
import { PERSOS, ACTIONS, TIRS, ZONES, COUPS } from './robots/index.js';
import { R, au, parmi } from './robots/commun.js';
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
};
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
};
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
    const { rate = 1, gain = 1.15 } = PERSOS[k].ter.voix({ c, s, F, ret, osc, ch, plus, sor }) || {};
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
    const v = moi ? 0.5 : 0.75,
      T = PERSOS[k].tir;
    T.sonAvant?.(this, v, p);
    this.grain(
      v * R(0.35, 0.7),
      p,
      Math.random() < 0.3 ? au(['blanc', 'crepite', 'cran', 'metal']) : T.matiere[0],
      R(0.06, 0.16),
      T.matiere[1],
      { g: 4 },
    );
    T.son?.(this, v, p);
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
    const T = TIRS[e.type];
    T.sonAvant?.(this, e);
    if (Math.random() < 0.6)
      this.grain(
        e.sur == null ? 0.2 : 0.32,
        e,
        au(['crepite', 'blanc', 'metal', 'cran']),
        R(0.05, 0.16),
        R(900, 5000),
        { g: 4 },
      );
    T.son?.(this, e);
  }
  touche(e, moi, deMoi) {
    if (moi) {
      this.joue('metalM', 0.5, null, 0.8);
      this.corps(0.5, null, 150, 50, 0.12);
    } else if (deMoi) this.joue('plaqueP', e.fort ? 0.7 : 0.4, null, R(1.2, 1.6));
    else this.joue('metalP', 0.4, e);
    COUPS[e.src]?.son?.(this, e);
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
  tech(a, p, moi) {
    const q = moi ? null : p;
    ACTIONS[a]?.sonAvant?.(this, p, q);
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
    if (a === 'esquive') {
      this.souffle(0.7, q, 400, 2600, 0.22, 0.9);
      this.joue('air', 0.5, q, 1.3);
    }
    ACTIONS[a]?.son?.(this, p, q);
  }
  zone(z) {
    ZONES[z.y0]?.son?.(this, z);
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
    PERSOS[k].ter.son?.(this);
  }
  // ---- modes : rien que des bruits de matière, jamais de notes
  /** une machine se casse ; plusieurs à la fois n'en font pas dix fois plus */
  casse(p, belle) {
    const t = performance.now();
    if (t - (this.casT || 0) < 55) return;
    this.casT = t;
    this.joue(au(['etain', 'plaqueP', 'metalM']), 0.7, p, R(0.8, 1.3));
    this.grain(0.6, p, au(['cran', 'crepite']), 0.22, R(700, 2600), { g: 7 });
    this.corps(0.5, p, 210, 40, 0.22);
    if (belle) for (let i = 0; i < 4; i++) this.joue('pieces', 1, null, R(0.8, 1.2), { dans: i * 0.08 });
  }
  arrivee(p) {
    this.souffle(0.35, p, 300, 2600, 0.35, 1.2);
    this.joue('metalP', 0.4, p, R(0.6, 0.9));
  }
  /** un géant se pose */
  colosse(p) {
    this.corps(1.3, null, 70, 20, 1.6, 'sine', 0.2);
    this.joue('porte', 1, null, 0.45);
    this.joue('metalL', 1, null, 0.4, { dans: 0.12 });
    this.joue('grince', 0.9, p, 0.5, { dans: 0.4 });
    this.grain(0.9, null, 'brun', 1.3, 130, { g: 12 });
  }
  /** début de manche : volets et ferraille */
  sirene(boss) {
    this.joue('porte', 0.8, null, boss ? 0.5 : 0.8);
    this.grain(0.5, null, 'cran', 0.5, boss ? 500 : 1200, { g: 9 });
    this.corps(0.6, null, boss ? 80 : 130, 40, 0.5);
  }
  victoireManche() {
    this.joue('pieces', 0.8, null, 0.9);
    this.joue('rebut', 0.4, null, 0.8, { dans: 0.1 });
    this.souffle(0.5, null, 300, 3200, 0.6, 0.8);
  }
  carte(r) {
    this.joue('livre', 0.9, null, 1.3);
    this.joue('clic', 0.7, null, 0.8, { dans: 0.06 });
    if (r > 2) {
      this.souffle(0.8, null, 200, 5200, 0.7, 1.4);
      this.joue('verreL', 0.6, null, 0.7, { dans: 0.12 });
      this.corps(0.7, null, 60, 240, 0.5, 'sine', 0.2);
    }
  }
  ramasse(g) {
    const t = performance.now();
    if (t - (this.ramT || 0) < 45) return;
    this.ramT = t;
    if (g === 'b') this.joue('metalP', 0.22, null, R(1.5, 2.1));
    else {
      this.joue('clic', 0.7, null, 0.8);
      this.souffle(0.35, null, 500, 3000, 0.35, 2);
    }
  }
  caisse(p) {
    this.joue('planche', 1, p, 0.8);
    this.joue('plaqueL', 0.7, p, 1.1, { dans: 0.05 });
    this.souffle(0.7, p, 300, 4600, 0.5, 1.2);
  }
  tombe(p) {
    this.joue('bois', 0.9, p, 0.6, { dans: 1.05 });
    this.corps(0.4, p, 120, 40, 0.2);
  }
  zap(p) {
    const t = performance.now();
    if (t - (this.zapT || 0) < 80) return;
    this.zapT = t;
    this.joue('zap', 0.4, p, R(0.9, 1.4));
  }
  choc(p) {
    this.corps(0.9, p, 110, 28, 0.35);
    this.joue('pierre', 0.7, p, 0.6);
  }
  mue(p) {
    this.joue('phase', 0.7, p, R(0.7, 1));
    this.joue('rebut', 0.5, p, 1.2);
    this.souffle(0.6, p, 4200, 400, 0.4, 1.2);
  }
  sonar(p) {
    this.souffle(0.8, p, 200, 3600, 0.8, 1.6);
    this.corps(0.6, p, 90, 40, 0.6);
  }
  point(n) {
    this.joue('clic', 0.3, null, n > 1 ? 1.5 : 1.1);
  }
  compte(fin) {
    this.joue(fin ? 'plaqueL' : 'bois', fin ? 1 : 0.8, null, fin ? 1.1 : 0.9);
    if (fin) this.souffle(0.7, null, 300, 4200, 0.4, 1);
  }
  anneau() {
    this.souffle(0.8, null, 600, 5200, 0.28, 1.1);
    this.joue('verreP', 0.4, null, R(1.1, 1.4));
  }
  achat() {
    this.joue('pieces', 1, null, 1);
    this.joue('metalM', 0.6, null, 1.2, { dans: 0.12 });
    this.grain(0.4, null, 'cran', 0.3, 1800, { dans: 0.18 });
  }
  recompense(gros) {
    this.joue('pieces', 0.9, null, gros ? 0.8 : 1.1);
    this.joue('plaqueL', gros ? 0.8 : 0.4, null, 1.3, { dans: 0.08 });
    if (gros) this.souffle(0.6, null, 300, 5000, 0.8, 1);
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
