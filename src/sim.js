// Moteur du jeu, sans image. L'hôte fait autorité (auth) ; chez les invités il sert à prédire et à montrer.
import { K, HAUT, RAYON, SALLE, solSous, plafondSur, pousse, rayon, dansSacre, horsSacre, DEPARTS, PILES, voit } from './arene.js';
import { PERSOS } from './persos.js';
export const VIT = 7, SAUT = 7.4, GRAV = 19, JET = 6.4, CONSO = 44, RECUP = 46, COUT_ESQ = 28, R_TER = 13.5, T_TER = 9, T_OUV = 1.5;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, H = Math.hypot;
export const dir = (yaw, pitch) => { const c = Math.cos(pitch); return [-Math.sin(yaw) * c, Math.sin(pitch), -Math.cos(yaw) * c]; };
export const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const videEntree = () => ({ mx: 0, mz: 0, yaw: 0, pitch: 0, saut: false, tir: false, n1: 0, n2: 0, ne: 0, nt: 0, np: 0 });
// tirs : v vitesse, g gravité, d dégâts, r rayon, vie
export const TIRS = { eclat: { v: 62, d: 6.8, r: .28, vie: .9 }, carreau: { v: 74, g: 4, d: 6.6, r: .28, vie: .9 }, entaille: { v: 44, d: 16.2, r: .8, vie: .62 }, rivet: { v: 52, d: 6.6, r: .3, vie: .9, guide: 1.6 }, poing: { v: 46, d: 19, r: .55, vie: .5 }, pole: { v: 48, d: 4, r: .4, vie: .9 }, zenith: { v: 17, d: 42, r: 1.5, vie: 1.5, perce: 1 } };

export class Sim {
  constructor(o = {}) { Object.assign(this, { auth: true, mode: 'solo', but: 12, duree: 360, t: 0, etat: 'jeu', J: new Map(), tirs: [], zones: [], murs: [], poles: [], ter: null, fx: [], ev: [], ralenti: { k: 1, t: 0 }, nid: 1, moi: null, rnd: rng((Math.random() * 1e9) | 0), piles: PILES.map(p => ({ x: p[0], y: p[1], z: p[2], t: 0 })) }, o); }
  ajoute(id, kind, nom, o = {}) { const P = PERSOS[kind] || PERSOS.karim; const p = { id, kind: PERSOS[kind] ? kind : 'karim', nom, eq: 0, bot: null, own: true, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, yaw: 0, pitch: 0, hp: P.hp, max: P.hp, vol: 100, jauge: 0, c1: 0, c2: 0, cf: 0, ground: true, sur: 'pierre', esq: 0, inv: 0, mort: 0, k: 0, d: 0, serie: 0, t1: 9, volT: 0, jet: false, renv: 0, stun: 0, parf: 0, coupT: 9, an: '', anT: 9, inp: videEntree(), vu: { n1: 0, n2: 0, ne: 0, nt: 0, np: 0 }, ...o }; this.J.set(id, p); this.place(p); return p; }
  ennemi(a, b) { return a !== b && (this.mode !== 'equipes' || a.eq !== b.eq); }
  vivants() { return [...this.J.values()].filter(p => !p.mort); }
  place(p) { let best = DEPARTS[0], bs = -1e9; for (const d of DEPARTS) { let s = this.rnd() * 5; for (const q of this.J.values()) if (q !== p && !q.mort) { const l = H(q.x - d[0], q.z - d[2], (q.y - d[1]) * .6); s += Math.min(l, 16) * (this.ennemi(p, q) ? 1 : -.15) - (l < 3 ? 40 : 0); } if (s > bs) { bs = s; best = d; } } this.pose(p, best[0], best[1] + .1, best[2]); }
  pose(p, x, y, z) { Object.assign(p, { x, y, z, vx: 0, vy: 0, vz: 0, hp: p.max, vol: 100, mort: 0, inv: 2, c1: 0, c2: 0, stun: 0, renv: 0, yaw: Math.atan2(x, z) }); p.inp.yaw = p.yaw; }
  // fx = pour l'image et le son ici ; ev = à envoyer aux invités
  fxp(o) { this.fx.push(o); if (this.fx.length > 400) this.fx.shift(); }
  dit(o) { if (this.auth) this.ev.push(o); this.recoit(o); }
  // ---------------------------------------------------------------- événements partagés
  recoit(e) {
    const p = this.J.get(e.id);
    if (e.k === 'act' && p) { if (this.auth || e.id !== this.moi || e.force) this.execute(p, e.a, e); }
    else if (e.k === 'hit' && p) { p.hp = e.hp; p.touche = .18; this.fxp({ t: 'hit', id: e.id, de: e.de, d: e.d, src: e.s, x: p.x, y: p.y + 1, z: p.z, fort: e.f }); }
    else if (e.k === 'mort' && p) { p.mort = 3; p.d++; p.hp = 0; p.serie = 0; this.poles = this.poles.filter(q => q.sur !== p.id); const q = this.J.get(e.de); if (q && q !== p) { q.k++; q.serie++; } this.fxp({ t: 'mort', id: e.id, de: e.de, src: e.s, x: p.x, y: p.y, z: p.z }); }
    else if (e.k === 'imp' && p) { if (p.own) { if (e.set) { p.vx = e.x; p.vy = e.y; p.vz = e.z; } else { p.vx += e.x; p.vy = Math.max(p.vy, 0) * .4 + e.y; p.vz += e.z; } p.libre = .35; } }
    else if (e.k === 'nait' && p) { this.pose(p, e.x, e.y, e.z); this.fxp({ t: 'nait', id: e.id, x: e.x, y: e.y, z: e.z }); }
    else if (e.k === 'zone') { this.zones.push({ ...e.z, t: 0 }); this.fxp({ t: 'zone', z: e.z }); }
    else if (e.k === 'ter' && p) { this.ter = { id: e.id, kind: p.kind, eq: p.eq, x: e.x, y: e.y, z: e.z, r: R_TER, t: 0, len: T_TER, pris: 0, n: 0, s: e.s }; p.jauge = 0; p.an = 'ter'; p.anT = 0; this.ralenti = { k: .25, t: .55 }; this.fxp({ t: 'ter', id: e.id, kind: p.kind, x: e.x, y: e.y, z: e.z }); }
    else if (e.k === 'terfin') { if (this.ter) { this.fxp({ t: 'terfin', kind: this.ter.kind, choc: e.c, x: this.ter.x, y: this.ter.y, z: this.ter.z }); this.ter = null; this.zones = this.zones.filter(z => !z.ter); } }
    else if (e.k === 'ral') this.ralenti = { k: e.f, t: e.d };
    else if (e.k === 'pile') { this.piles[e.i].t = 14; if (p) p.hp = e.hp; this.fxp({ t: 'pile', id: e.id, i: e.i }); }
    else if (e.k === 'joint') { this.poles = this.poles.filter(q => q.id !== e.id); this.fxp({ t: 'joint', a: e.a, b: e.b }); }
    else if (e.k === 'renvoi') { this.fxp({ t: 'renvoi', id: e.id }); }
    else if (e.k === 'fin') { this.etat = 'fin'; this.gagnant = e.g; this.ralenti = { k: .2, t: .9 }; this.fxp({ t: 'fin', g: e.g }); }
  }
  // ---------------------------------------------------------------- dégâts (hôte seulement)
  blesse(p, d, de, s, o = {}) {
    if (!this.auth || p.mort || p.inv > 0 || this.etat !== 'jeu') return false; if (o.esquivable && p.esq > 0) { this.fxp({ t: 'evite', id: p.id }); return false; }
    const q = this.J.get(de); if (q && !this.ennemi(q, p)) return false;
    if (this.ter?.id === p.id) d *= .55; d = Math.round(d * 10) / 10; const hp = Math.max(0, p.hp - d); this.dit({ k: 'hit', id: p.id, de, d, hp, s, f: o.fort ? 1 : 0 });
    if (q) { q.jauge = this.ter?.id === q.id ? 0 : Math.min(100, q.jauge + d * .34); } if (this.ter?.id !== p.id) p.jauge = Math.min(100, p.jauge + d * .2);
    if (this.ter && this.ter.id === p.id) { this.ter.pris += d; if (this.ter.pris >= 60) this.dit({ k: 'terfin', c: 1 }); }
    if (hp <= 0) { this.dit({ k: 'mort', id: p.id, de, s }); const m = this.score(q); if (m >= this.but) this.dit({ k: 'fin', g: this.mode === 'equipes' ? q.eq : q.id }); }
    return true;
  }
  score(q) { if (!q) return 0; return this.mode === 'equipes' ? [...this.J.values()].filter(p => p.eq === q.eq).reduce((s, p) => s + p.k, 0) : q.k; }
  impulsion(p, x, y, z, set = 0) { if (!this.auth || p.mort) return; const m = H(x, y, z), k = m > 24 ? 24 / m : 1, R = v => Math.round(v * k * 100) / 100; this.dit({ k: 'imp', id: p.id, x: R(x), y: R(y), z: R(z), set }); }
  autour(x, y, z, r, f, sauf) { for (const p of this.vivants()) if (p !== sauf) { const d = H(p.x - x, p.y + .9 - y, p.z - z); if (d < r + .4) f(p, d); } }
  // ---------------------------------------------------------------- actions
  veut(p) { // lit l'entrée d'un joueur et déclenche ses actions
    const i = p.inp, v = p.vu, dans = this.ter && this.dansTer(p) && this.lent(p); const g = p.own ? 0 : .2; p.yaw = i.yaw; p.pitch = i.pitch;
    const pr = n => { if (i[n] !== v[n]) { v[n] = i[n]; return true; } return false; }; const e = pr('ne'), a = pr('n1'), b = pr('n2'), t = pr('nt'), pf = pr('np'); if (p.mort || this.etat !== 'jeu' || p.stun > 0) return;
    if (e && p.esq <= 0 && (p.vol >= COUT_ESQ || !p.own)) this.agit(p, 'esquive'); if (this.ouvre()) return;
    if (a && p.c1 <= g) { if (p.kind === 'pole' && !this.poles.some(q => q.id === p.id)) { this.agit(p, 'pole', { c: 0 }); p.c1 = .35; } else { p.c1 = PERSOS[p.kind].a1.cd; this.agit(p, p.kind === 'pole' ? 'pole' : PERSOS[p.kind].a1.i, p.kind === 'pole' ? { c: 1 } : {}); } p.t1 = 0; }
    if (b && p.c2 <= g) { p.c2 = PERSOS[p.kind].a2.cd; if (p.kind === 'karim' && p.t1 < 1.8) { p.c1 += 4; p.c2 += 4; p.t1 = 9; this.agit(p, 'zenith'); } else this.agit(p, PERSOS[p.kind].a2.i); }
    if (t && this.auth && p.jauge >= 100) this.territoire(p);
    if (pf && p.kind === 'piston' && p.coupT < .75) { p.cf = PERSOS.piston.tir.cad; p.coupT = 0; this.agit(p, 'parfait'); } else if (i.tir && p.cf <= g * .3) { p.cf = PERSOS[p.kind].tir.cad * (dans ? 1.7 : 1); p.coupT = 0; this.agit(p, 'tir'); }
  }
  ouvre() { return this.ter && this.ter.t < T_OUV * .6; }
  agit(p, a, o = {}) { const R = v => Math.round(v * 1000) / 1000, d = { k: 'act', id: p.id, a, x: R(p.x), y: R(p.y), z: R(p.z), w: R(p.yaw), q: R(p.pitch), s: (this.rnd() * 1e6) | 0, ...o }; if (a === 'esquive') { const i = p.inp, l = H(i.mx, i.mz); const c = Math.cos(p.yaw), s = Math.sin(p.yaw), mx = l > .1 ? i.mx / l : 0, mz = l > .1 ? i.mz / l : -1; d.dx = R(mx * c + mz * s); d.dz = R(-mx * s + mz * c); } if (this.auth) this.dit(d); else this.execute(p, a, d); }
  vise(p, d, max) { // point visé, posé sur la première surface, hors zone protégée
    const [dx, dy, dz] = dir(d.w, d.q), o = [d.x, d.y + 1.5, d.z], r = rayon(...o, dx * max, dy * max, dz * max), t = (r ? r.t : 1) * max - .1; return { x: o[0] + dx * t, y: o[1] + dy * t, z: o[2] + dz * t, r };
  }
  tire(p, type, d, o = {}) { const T = TIRS[type], [dx, dy, dz] = dir(d.w + (o.dw || 0), d.q + (o.dq || 0)), c = Math.cos(d.w), s = Math.sin(d.w), L = o.lat ?? .28; let x = d.x + c * L + dx * .5, y = d.y + 1.36 + dy * .5 + (o.dy || 0), z = d.z - s * L + dz * .5;
    // le tir part de la main mais converge vers le viseur
    const f = this.vise(p, d, 40), vx = f.x - x, vy = f.y - y, vz = f.z - z, l = H(vx, vy, vz), ok = !o.dw && l > 3; const u = ok ? [vx / l, vy / l, vz / l] : [dx, dy, dz]; if (rayon(d.x, d.y + 1.36, d.z, x - d.x, y - d.y - 1.36, z - d.z)) { x = d.x; y = d.y + 1.36; z = d.z; }
    const t = { n: this.nid++, type, id: p.id, x, y, z, vx: u[0] * T.v, vy: u[1] * T.v, vz: u[2] * T.v, vie: T.vie, d: T.d, r: T.r, vus: new Set(), roul: o.roul || 0, c: o.c }; this.tirs.push(t); return t; }
  zone(p, z) { this.zones.push({ id: p.id, t: 0, ...z }); this.fxp({ t: 'zone', z: { id: p.id, ...z } }); }
  execute(p, a, d) {
    if (!p.own) { p.yaw = d.w; p.pitch = d.q; } p.an = a; p.anT = 0; if (a !== 'esquive') p.inv = Math.min(p.inv, .05); const R = rng(d.s), fx = o => this.fxp({ t: 'act', a, id: p.id, x: p.x, y: p.y, z: p.z, ...o });
    if (a === 'esquive') { p.esq = .26; p.ex = d.dx; p.ez = d.dz; if (p.own) p.vol = Math.max(0, p.vol - COUT_ESQ); return fx({ dx: d.dx, dz: d.dz }); }
    if (a === 'tir') { p.main = !p.main;
      if (p.kind === 'karim') this.tire(p, 'eclat', d, { lat: p.main ? .3 : -.3 }); else if (p.kind === 'sied') for (let i = -1; i <= 1; i++) this.tire(p, 'carreau', d, { lat: .3 + i * .1, dw: i * .012 || 1e-9, dy: i ? 0 : .06 });
      else if (p.kind === 'lame') this.tire(p, 'entaille', d, { lat: 0, roul: (R() - .5) * 2.4 }); else if (p.kind === 'pole') this.tire(p, 'rivet', d, { lat: p.main ? .3 : -.3 }); else this.poing(p, d, 1); return fx({}); }
    if (a === 'parfait') { this.poing(p, d, 2.1); return fx({}); }
    if (a === 'attraction') { const q = horsSacre(this.vise(p, d, 20), 2.6); this.zone(p, { y0: 'puits', x: q.x, y: q.y + .6, z: q.z, r: 5.2, life: 1.7, d: 2.2, tick: .28 }); return fx({ q }); }
    if (a === 'repulsion' || a === 'onde') { const o = a === 'onde', r = o ? 6 : 6.2; if (this.auth) this.autour(p.x, p.y + .8, p.z, r, (q, l) => { if (!this.ennemi(p, q) || !voit(p, q, 1)) return; const k = 1 - l / r * .45, m = Math.max(.4, H(q.x - p.x, q.z - p.z)); if (this.blesse(q, (o ? 26 : 24) * k, p.id, a)) this.impulsion(q, (q.x - p.x) / m * (o ? 5 : 19) * k, (o ? 11 : 5) * k, (q.z - p.z) / m * (o ? 5 : 19) * k); }); if (!o) this.tirs = this.tirs.filter(t => { const q = this.J.get(t.id); return !q || !this.ennemi(p, q) || H(t.x - p.x, t.y - p.y - 1, t.z - p.z) > r; }); return fx({ r }); }
    if (a === 'zenith') { this.zones = this.zones.filter(z => z.y0 !== 'puits' || z.id !== p.id); this.tire(p, 'zenith', d, { lat: 0 }); if (this.auth) this.dit({ k: 'ral', f: .35, d: .22 }); return fx({}); }
    if (a === 'volee' || a === 'quadrillage') { const v = a === 'volee', q = horsSacre(this.vise(p, d, 24), v ? 3.4 : 3); const g = solSous(q.x, q.z, q.y + .3)[0]; this.zone(p, v ? { y0: 'volee', x: q.x, y: g, z: q.z, r: 3.8, tel: .5, life: 1.65, tick: .14, d: 5.2 } : { y0: 'grille', x: q.x, y: q.y, z: q.z, r: 2.9, tel: .5, life: .85, d: 31, w: d.w }); return fx({ q }); }
    if (a === 'boucliers') { const [dx, , dz] = dir(d.w, 0), x = d.x + dx * 2, z = d.z + dz * 2; if (dansSacre(x, z, 2.6)) { p.c2 = 1; return; } const g = solSous(x, z, d.y + .4)[0]; this.murs.push({ mur: 'bouclier', id: p.id, eq: p.eq, cx: x, cz: z, hx: 2.4, hz: .14, y0: g, y1: g + 2.5, c: Math.cos(d.w), s: Math.sin(d.w), t: 0, life: 5.5, hp: 110 }); return fx({}); }
    if (a === 'coupe') { const [dx, dy, dz] = dir(d.w, clamp(d.q, -.5, .6)); if (p.own) { p.vx = dx * 30; p.vy = dy * 24; p.vz = dz * 30; p.libre = .26; } p.fend = .26; p.fendu = new Set(); return fx({}); }
    if (a === 'pole') { const t = this.tire(p, 'pole', d, { lat: d.c ? .3 : -.3, c: d.c }); return fx({ c: d.c }); }
    if (a === 'inversion') { p.renv = 1.1; return fx({}); }
    if (a === 'grappin') { this.tire(p, 'poing', d, {}); return fx({}); }
  }
  poing(p, d, k) { if (!this.auth) return; const [dx, dy, dz] = dir(d.w, d.q); let best = null, bs = 9; this.autour(p.x + dx * 1.8, p.y + 1.2 + dy * 1.8, p.z + dz * 1.8, k > 1 ? 2.8 : 2.4, (q, l) => { if (this.ennemi(p, q) && l < bs && voit(p, q, 1)) { bs = l; best = q; } }, p); if (best && this.blesse(best, 19.5 * k, p.id, k > 1 ? 'parfait' : 'poing', { fort: k > 1 })) { this.impulsion(best, dx * 6 * k, 2.5 * k, dz * 6 * k); if (k > 1) this.dit({ k: 'ral', f: .12, d: .16 }); } }
  // ---------------------------------------------------------------- territoires
  dansTer(p) { const T = this.ter; return T && T.t > T_OUV * .7 && H(p.x - T.x, p.z - T.z) < T.r; }
  lent(p) { const T = this.ter; if (!T || T.kind !== 'karim') return false; const o = this.J.get(T.id); return o && this.ennemi(o, p); }
  territoire(p) { if (this.ter) { if (this.ter.id === p.id) return; const o = this.J.get(this.ter.id); p.jauge = 0; if (o) for (const q of [o, p]) { const s = q === p ? o : p, m = Math.max(1, H(q.x - s.x, q.z - s.z)); this.blesse(q, 12, s.id, 'choc'); this.impulsion(q, (q.x - s.x) / m * 14, 6, (q.z - s.z) / m * 14); } this.dit({ k: 'ral', f: .2, d: .5 }); this.dit({ k: 'terfin', c: 2 }); return; } p.inv = Math.max(p.inv, .9); this.dit({ k: 'ter', id: p.id, x: p.x, y: p.y, z: p.z, s: (this.rnd() * 1e6) | 0 }); }
  pasTer(dt) {
    const T = this.ter; if (!T) return; T.t += dt; if (!this.auth) return; const o = this.J.get(T.id); if (!o || o.mort || T.t > T_OUV + T.len) return this.dit({ k: 'terfin', c: 0 });
    if (T.t < T_OUV) return; const cib = this.vivants().filter(p => this.ennemi(o, p) && this.dansTer(p)); T.n -= dt; if (T.n > 0) return; const R = this.rnd, Z = z => this.dit({ k: 'zone', z: { id: o.id, ter: 1, ...z } });
    if (T.kind === 'karim') { T.n = .7; for (const p of cib) Z({ y0: 'coup', c: p.id, x: p.x, y: p.y, z: p.z, r: 1, tel: .42, life: .8, d: 6 }); }
    if (T.kind === 'piston') { T.n = 1.15; for (const p of cib) { const q = horsSacre({ x: clamp(p.x + p.vx * .35, -SALLE.x + 1, SALLE.x - 1), z: clamp(p.z + p.vz * .35, -SALLE.z + 1, SALLE.z - 1) }, 2.4); Z({ y0: 'presse', x: q.x, y: solSous(q.x, q.z, p.y + .4)[0], z: q.z, r: 2.3, tel: .8, life: 1.35, d: 21 }); } }
    if (T.kind === 'sied') { T.n = 1.25; const a = (this.angle = (this.angle || 0) + 1) % 2, s = R() * 2 | 0; for (let i = -2; i <= 2; i++) if ((i + 2 + s) % 2 === 0) Z({ y0: 'bande', a, x: T.x + (a ? 0 : i * 5.2), z: T.z + (a ? i * 5.2 : 0), y: 0, r: 2.6, tel: .85, life: 1.5, d: 18 }); }
    if (T.kind === 'lame') { T.n = 1.0; Z({ y0: 'coupe', bas: R() < .55 ? 1 : 0, a: R() * 6.28, x: T.x, y: T.y, z: T.z, r: T.r, tel: .85, life: 1.2, d: 13 }); }
    if (T.kind === 'pole') { T.n = 2.3; Z({ y0: 'bascule', x: T.x, y: T.y, z: T.z, r: T.r, tel: .7, life: 1.5, d: 17 }); }
  }
  pasZones(dt) {
    for (const z of this.zones) { const t0 = z.t; z.t += dt; const o = this.J.get(z.id), tel = z.tel || 0, au = t0 < tel && z.t >= tel; if (au) this.fxp({ t: 'zonehit', z }); if (!this.auth || !o) continue;
      const touche = (p, f) => this.blesse(p, z.d, z.id, (z.ter ? 'T' : '') + z.y0, { esquivable: 1, fort: f });
      if (z.y0 === 'puits' || z.y0 === 'volee') { if (z.t < tel) continue; z.k = (z.k || 0) - dt; if (z.k <= 0) { z.k = z.tick; for (const p of this.vivants()) if (this.ennemi(o, p) && H(p.x - z.x, p.z - z.z) < z.r + .3 && (z.y0 === 'puits' ? Math.abs(p.y + .9 - z.y) < z.r : p.y > z.y - 2 && p.y < z.y + 5 && this.aciel(p))) this.blesse(p, z.d, z.id, z.y0); } }
      else if (au) for (const p of this.vivants()) { if (!this.ennemi(o, p)) continue; const l = H(p.x - z.x, p.z - z.z);
        if (z.y0 === 'grille' && H(l, p.y + .9 - z.y) < z.r + .4) touche(p, 1); if (z.y0 === 'presse' && l < z.r + .25 && Math.abs(p.y - z.y) < 6) { if (touche(p, 1)) this.impulsion(p, 0, -8, 0, 0); } if (z.ter && !this.dansTer(p)) continue;
        if (z.y0 === 'coup' && p.id === z.c) touche(p); if (z.y0 === 'bande' && Math.abs(z.a ? p.z - z.z : p.x - z.x) < z.r) touche(p);
        if (z.y0 === 'coupe') { const g = p.y - solSous(p.x, p.z, p.y)[0]; if (z.bas ? g < .75 : g >= .75) touche(p, 1); } if (z.y0 === 'bascule' && touche(p, 1)) { this.impulsion(p, 0, 12, 0, 1); p.chute = .42; } } }
    this.zones = this.zones.filter(z => z.t < z.life); if (this.auth) for (const p of this.J.values()) if (p.chute > 0 && (p.chute -= dt) <= 0) this.impulsion(p, 0, -20, 0, 1);
  }
  aciel(p) { return plafondSur(p.x, p.z, p.y + 1.5) > p.y + 4 || plafondSur(p.x, p.z, p.y + 1.5) >= SALLE.h; }
  // ---------------------------------------------------------------- déplacement
  bouge(p, dt) {
    const i = p.inp, P = PERSOS[p.kind], c = Math.cos(i.yaw), s = Math.sin(i.yaw); let l = H(i.mx, i.mz), mx = i.mx, mz = i.mz; if (l > 1) { mx /= l; mz /= l; } if (this.etat !== 'jeu' || p.stun > 0) mx = mz = 0; const lent = this.ter && this.lent(p) && this.dansTer(p), v = VIT * P.vit * (lent ? .55 : 1) * (this.ter?.id === p.id ? 1.12 : 1);
    const tx = (mx * c + mz * s) * v, tz = (-mx * s + mz * c) * v, a = p.libre > 0 ? .8 : p.ground ? 14 : 6, k = 1 - Math.exp(-a * dt); p.libre = Math.max(0, (p.libre || 0) - dt); p.vx += (tx - p.vx) * k; p.vz += (tz - p.vz) * k;
    if (p.esq > 0) { p.vx = p.ex * 21; p.vz = p.ez * 21; p.vy = Math.max(p.vy, 0) * .5; }
    p.jet = false; if (i.saut && this.etat === 'jeu') { if (p.ground && !p.sautOk) { p.vy = SAUT; p.ground = false; p.jetT = .24; p.sautOk = true; this.fxp({ t: 'saut', id: p.id, x: p.x, y: p.y, z: p.z }); } else if (!p.ground && (p.jetT = (p.jetT || 0) - dt) <= 0 && p.vol > 0 && p.esq <= 0) { p.jet = true; p.vol = Math.max(0, p.vol - CONSO * (lent ? 1.5 : 1) * dt); p.vy += (JET - p.vy) * (1 - Math.exp(-7 * dt)); } } else p.sautOk = false;
    if (!p.jet && p.esq <= 0) p.vy -= GRAV * dt; p.vy = Math.max(p.vy, -26); p.volT = p.ground ? p.volT + dt : 0; if (p.volT > .25) p.vol = Math.min(100, p.vol + RECUP * dt);
    for (const z of this.zones) if (z.y0 === 'puits' && z.id !== p.id && this.ennemi(this.J.get(z.id) || p, p)) { const dx = z.x - p.x, dy = z.y - p.y - .9, dz = z.z - p.z, m = H(dx, dy, dz); if (m < z.r + 1.5 && m > .5) { const f = 62 * dt / m; p.vx += dx * f; p.vz += dz * f; p.vy += dy * f * .7 + 12 * dt; } }
    if (p.tirePar) { const q = p.tirePar, dx = q.x - p.x, dy = q.y - p.y - .6, dz = q.z - p.z, m = H(dx, dy, dz); q.t -= dt; if (m < 1.7 || q.t <= 0) { p.tirePar = null; p.vy = Math.max(p.vy, 3); } else { p.vx = dx / m * 25; p.vy = dy / m * 25; p.vz = dz / m * 25; } }
    p.x += p.vx * dt; p.z += p.vz * dt; const ox = p.x, oz = p.z; const M = this.murs.filter(m => { const q = this.J.get(m.id); return q && this.ennemi(q, p); }); if (pousse(p, RAYON, HAUT, M)) { const dx = p.x - ox, dz = p.z - oz, m = H(dx, dz); if (m > 1e-5) { const n = (p.vx * dx + p.vz * dz) / m; if (n < 0) { p.vx -= n * dx / m; p.vz -= n * dz / m; } } }
    const [g, mat] = solSous(p.x, p.z, p.y, undefined, M), pl = plafondSur(p.x, p.z, p.y + HAUT * .6), y = p.y + p.vy * dt; const etait = p.ground;
    if (y <= g || (etait && p.vy <= 0 && p.y - g < MARCHE_BAS)) { if (!etait && p.vy < -5) this.fxp({ t: 'atterrit', id: p.id, x: p.x, y: g, z: p.z, f: -p.vy, m: mat }); p.y = etait && g > p.y ? Math.min(g, p.y + 9 * dt) : g; p.vy = Math.max(0, p.vy); if (p.vy === 0) { p.ground = true; p.sur = mat; } } else { p.y = y; p.ground = false; if (p.y + HAUT > pl) { p.y = Math.max(g, pl - HAUT); p.vy = Math.min(0, p.vy); } }
  }
  // ---------------------------------------------------------------- un pas
  pas(dt) {
    this.t += dt; if (this.auth && this.etat === 'jeu' && this.t > this.duree) { const L = [...this.J.values()].sort((a, b) => this.score(b) - this.score(a)); this.dit({ k: 'fin', g: this.mode === 'equipes' ? L[0].eq : L[0].id }); }
    for (const p of this.J.values()) {
      for (const n of ['c1', 'c2', 'cf', 'esq', 'inv', 'renv', 'stun', 'fend', 'touche']) if (p[n] > 0) p[n] -= dt * ((n === 'c1' || n === 'c2') && this.ter && this.lent(p) && this.dansTer(p) ? .5 : (n === 'c1' || n === 'c2') && this.ter?.id === p.id ? 2 : 1); p.t1 += dt; p.anT += dt; p.coupT += dt;
      if (p.mort) { p.mort -= dt; if (this.auth && p.mort <= 0) { p.mort = 0; if (this.etat === 'jeu') { this.place(p); this.dit({ k: 'nait', id: p.id, x: p.x, y: p.y, z: p.z }); } else p.mort = 1; } else if (p.mort <= 0) p.mort = .01; continue; }
      if (this.auth && this.etat === 'jeu' && this.ter?.id !== p.id) p.jauge = Math.min(100, p.jauge + .95 * dt); if (p.own || this.auth) this.veut(p); if (p.own) this.bouge(p, dt);
      if (this.auth && p.fend > 0) for (const q of this.vivants()) if (this.ennemi(p, q) && !p.fendu.has(q.id) && H(q.x - p.x, q.y - p.y, q.z - p.z) < 1.9) { p.fendu.add(q.id); if (this.blesse(q, 26, p.id, 'coupe', { fort: 1 })) p.c2 = Math.min(p.c2, 2.5); }
      if (this.auth && p.hp < p.max) for (let i = 0; i < this.piles.length; i++) { const b = this.piles[i]; if (b.t <= 0 && H(b.x - p.x, b.z - p.z) < 1.1 && Math.abs(b.y - p.y) < 1.6) this.dit({ k: 'pile', id: p.id, i, hp: Math.min(p.max, p.hp + 40) }); } }
    for (const b of this.piles) if (b.t > 0) b.t -= dt; for (const m of this.murs) m.t += dt; this.murs = this.murs.filter(m => m.t < m.life && m.hp > 0);
    this.pasTirs(dt); this.pasTer(dt); this.pasZones(dt); for (const q of this.poles) q.t += dt; this.poles = this.poles.filter(q => q.t < 6);
  }
  pasTirs(dt) {
    for (const t of this.tirs) { const T = TIRS[t.type], o = this.J.get(t.id); t.vie -= dt; if (T.g) t.vy -= T.g * dt; if (!o) { t.vie = 0; continue; }
      if (T.guide) { let b = null, bs = .22; for (const p of this.vivants()) if (this.ennemi(o, p)) { const dx = p.x - t.x, dy = p.y + .9 - t.y, dz = p.z - t.z, l = H(dx, dy, dz), a = 1 - (dx * t.vx + dy * t.vy + dz * t.vz) / l / T.v; if (l < 16 && a < bs * .3) { bs = a / .3; b = [dx / l, dy / l, dz / l]; } } if (b) { const k = T.guide * dt; t.vx += (b[0] * T.v - t.vx) * k; t.vy += (b[1] * T.v - t.vy) * k; t.vz += (b[2] * T.v - t.vz) * k; } }
      const dx = t.vx * dt, dy = t.vy * dt, dz = t.vz * dt, M = this.murs.filter(m => m.id !== t.id && (this.mode !== 'equipes' || m.eq !== o.eq)); let r = rayon(t.x, t.y, t.z, dx, dy, dz, M), f = r ? r.t : 1, cible = null;
      for (const p of this.vivants()) { if (!this.ennemi(o, p) || t.vus.has(p.id)) continue; const L = dx * dx + dy * dy + dz * dz, u = clamp(((p.x - t.x) * dx + (p.z - t.z) * dz) / (dx * dx + dz * dz + 1e-9), 0, 1), X = t.x + dx * u, Y = t.y + dy * u, Z = t.z + dz * u, R = .5 + t.r * (this.auth ? 1 : .8), yy = clamp(Y, p.y + .3, p.y + 1.6); if (u <= f + .05 && H(X - p.x, Z - p.z) < R && Math.abs(Y - yy) < t.r + .15) { if (p.renv > 0 && t.type !== 'zenith') { if (this.auth) this.dit({ k: 'renvoi', id: p.id }); t.id = p.id; t.vx *= -1; t.vy *= -1; t.vz *= -1; t.vie = T.vie; const m = Math.max(1, H(o.x - t.x, o.y + 1 - t.y, o.z - t.z)); t.vx = (o.x - t.x) / m * T.v; t.vy = (o.y + 1 - t.y) / m * T.v; t.vz = (o.z - t.z) / m * T.v; cible = 'renvoi'; break; } cible = p; f = Math.min(u, f); if (T.perce) { t.vus.add(p.id); this.blesse(p, t.d, t.id, t.type, { fort: 1 }); this.impulsion(p, t.vx * .6, 5, t.vz * .6); cible = null; f = r ? r.t : 1; } else break; } }
      if (cible === 'renvoi') continue; t.x += dx * f; t.y += dy * f; t.z += dz * f;
      if (cible) { t.vie = 0; const j = t.type; if (j === 'pole') this.colle(o, t, cible); if (j === 'poing') { if (this.blesse(cible, t.d, t.id, 'grappin')) this.impulsion(cible, 0, 4, 0); if (o.own) o.tirePar = { x: cible.x, y: cible.y + .6, z: cible.z, t: .7 }; } else this.blesse(cible, t.d, t.id, j); this.fxp({ t: 'impact', type: j, id: t.id, sur: cible.id, x: t.x, y: t.y, z: t.z, k: 'metal' }); }
      else if (r && f === r.t && r.t <= 1) { if (T.perce && r.k !== 'sacre') { if (t.vie > .12) t.vie = Math.min(t.vie, .12); t.x -= dx * .05; continue; } t.vie = 0; if (r.k === 'sacre') continue; if (r.k === 'bouclier') { const m = M.find(m => Math.abs((t.x - m.cx) * m.c - (t.z - m.cz) * m.s) < m.hx + .3 && Math.abs((t.x - m.cx) * m.s + (t.z - m.cz) * m.c) < .8); if (m) m.hp -= t.d; } if (t.type === 'pole') this.colle(o, t, null); if (t.type === 'poing' && o.own) o.tirePar = { x: t.x, y: t.y, z: t.z, t: .8 }; this.fxp({ t: 'impact', type: t.type, id: t.id, x: t.x, y: t.y, z: t.z, nx: r.nx, ny: r.ny, nz: r.nz, k: r.k, roul: t.roul }); } }
    this.tirs = this.tirs.filter(t => t.vie > 0);
  }
  colle(o, t, sur) { const P = { id: o.id, c: t.c, sur: sur?.id ?? null, x: t.x, y: t.y, z: t.z, t: 0 }; const a = this.poles.find(q => q.id === o.id); this.fxp({ t: 'colle', c: t.c, x: t.x, y: t.y, z: t.z }); if (!a) { this.poles.push(P); return; } this.poles.push(P); if (!this.auth) return;
    const pos = q => { const s = q.sur != null && this.J.get(q.sur); return s && !s.mort ? [s.x, s.y + .9, s.z] : [q.x, q.y, q.z]; }, A = pos(a), B = pos(P), va = (q, F, T2) => { const s = q.sur != null && this.J.get(q.sur); if (!s || s.mort) return; const d = [T2[0] - F[0], T2[1] - F[1], T2[2] - F[2]], m = Math.max(1, H(...d)); if (this.blesse(s, a.sur != null && P.sur != null && a.sur !== P.sur ? 25 : 27, o.id, 'poles', { fort: 1 })) this.impulsion(s, d[0] / m * 23, d[1] / m * 20 + 3, d[2] / m * 23, 1); };
    if (a.sur === P.sur && P.sur != null) { const s = this.J.get(P.sur); if (s) { this.blesse(s, 20, o.id, 'poles'); this.impulsion(s, 0, 8, 0); } } else { va(a, A, B); va(P, B, A); } this.dit({ k: 'joint', id: o.id, a: A, b: B }); }
}
const MARCHE_BAS = .45;
