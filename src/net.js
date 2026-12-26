// Salon en ligne : l'hôte calcule la partie, ses amis se connectent directement à lui (WebRTC).
// Seul un code au hasard passe par le service public de mise en relation de PeerJS.
export const PROTO = 3;
const PRE = 'territoire-salon-',
  ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
export const newCode = () => [...crypto.getRandomValues(new Uint32Array(5))].map((n) => ABC[n % ABC.length]).join('');
export const cleanCode = (s) =>
  String(s || '')
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .slice(0, 5);
export const cleanNom = (s) =>
  String(s || '')
    .replace(/[^\p{L}\p{N} _.-]/gu, '')
    .trim()
    .slice(0, 14) || 'Robot';
export class Room {
  constructor(on) {
    this.on = on;
    this.links = [];
    this.role = null;
  }
  async peer(id) {
    const { Peer } = await import('peerjs');
    if (this.closed) throw new Error('annulé');
    return new Promise((ok, ko) => {
      const p = (this.p = id ? new Peer(id, { debug: 0 }) : new Peer({ debug: 0 }));
      const to = setTimeout(() => ko(new Error('lent')), 12000);
      p.on('open', () => {
        clearTimeout(to);
        ok(p);
      });
      p.on('error', (e) => {
        clearTimeout(to);
        ko(e);
        this.onErr?.(e);
      });
      p.on('disconnected', () => {
        if (!this.closed)
          setTimeout(() => {
            if (!this.closed && !p.destroyed && p.disconnected) p.reconnect();
          }, 1500);
      });
    });
  }
  async host() {
    this.role = 'host';
    for (let i = 0; ; i++) {
      this.code = newCode();
      try {
        await this.peer(PRE + this.code);
        break;
      } catch (e) {
        if (e.type !== 'unavailable-id' || i > 3) throw e;
        this.p.destroy();
      }
    }
    this.p.on('connection', (c) => this.wire(c));
    this.beat();
    return this.code;
  }
  async join(code, hi) {
    this.role = 'guest';
    this.code = cleanCode(code);
    const p = await this.peer();
    return new Promise((ok, ko) => {
      const to = setTimeout(() => ko(new Error('lent')), 15000);
      this.onErr = (e) => {
        clearTimeout(to);
        ko(e);
      };
      const c = p.connect(PRE + this.code, { reliable: true, serialization: 'raw' });
      this.wire(c, () => {
        clearTimeout(to);
        this.send({ t: 'hi', v: PROTO, ...hi });
        this.beat();
        ok();
      });
    });
  }
  // deux canaux : l'un sûr et ordonné (événements), l'autre rapide et sans renvoi (positions)
  wire(c, opened) {
    const L = { c, seen: performance.now(), id: null };
    if (this.role === 'guest') this.links = [L];
    const lit = (d) => {
      L.seen = performance.now();
      if (typeof d !== 'string' || d.length > 60000) return;
      let m;
      try {
        m = JSON.parse(d);
      } catch {
        return;
      }
      if (!m || typeof m !== 'object') return;
      if (m.t === 'bye') return this.drop(L);
      if (m.t !== 'ping') this.on.msg(L, m);
    };
    c.on('open', () => {
      try {
        const f = c.peerConnection.createDataChannel('vite', {
          negotiated: true,
          id: 77,
          ordered: false,
          maxRetransmits: 0,
        });
        f.onmessage = (e) => lit(e.data);
        L.f = f;
      } catch {}
      if (this.role === 'host') this.links.push(L);
      opened?.();
    });
    c.on('data', lit);
    c.on('close', () => this.drop(L));
    c.on('error', () => this.drop(L));
  }
  drop(L) {
    if (L.gone) return;
    L.gone = true;
    this.links = this.links.filter((q) => q !== L);
    try {
      L.c.close();
    } catch {}
    if (!this.closed) this.on.left(L);
  }
  beat() {
    this.tm = setInterval(() => {
      const n = performance.now();
      if (n - (this.lb || n) > 6000) for (const L of this.links) L.seen = n;
      this.lb = n;
      this.send({ t: 'ping' });
      for (const L of [...this.links]) if (n - L.seen > 12000) this.drop(L);
    }, 1500);
  }
  send(m, to) {
    const s = JSON.stringify(m);
    for (const L of to ? [to] : this.links)
      if (L.c.open)
        try {
          L.c.send(s);
        } catch {}
  }
  fast(m) {
    const s = JSON.stringify(m);
    for (const L of this.links)
      try {
        if (L.f?.readyState === 'open') {
          if (L.f.bufferedAmount < 60000) L.f.send(s);
        } else if (L.c.open && !(L.lent = ((L.lent || 0) + 1) % 2)) L.c.send(s);
      } catch {}
  }
  close() {
    if (this.closed) return;
    this.send({ t: 'bye' });
    this.closed = true;
    clearInterval(this.tm);
    setTimeout(() => this.p?.destroy(), 250);
  }
}
