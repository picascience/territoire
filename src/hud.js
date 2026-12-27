// Affichage des modes pendant la partie : manche, boss, série, cartes à choisir, repères, annonces, et les réactions qui vont avec.
import * as THREE from 'three';
import { PERSOS, ORDRE } from './robots/index.js';
import { CARTES, RARETES, CAISSES, REGLES } from './cartes.js';
import { THEMES, FINALE } from './assaut.js';
import { formes, TENUE, dansZone } from './modes.js';
import { explosion, boum } from './ennemis.js';
import { EC } from './ecran.js';
import { $, el, boite, icone, H, clamp, milliers, chrono } from './ui.js';
const V = new THREE.Vector3();
const FUSIONS = Object.keys(CARTES).filter((k) => CARTES[k].r === 4);
export class Affichage {
  /** o : R rendu, A sons, TACT, vibre, alerte, outils, fil, choisit(i) : envoie le choix de carte, ouvre() et ferme() : la souris se libère et se reprend */
  constructor(o) {
    Object.assign(this, o);
    this.rep = [];
    this.file = [];
    $('av').append(icone('vies'), el('b'));
    $('abo').append(icone('boulon'), el('b'));
    addEventListener('keydown', (e) => {
      if (!this.ouvert || e.repeat) return;
      const i = { Digit1: 0, Digit2: 1, Digit3: 2, Numpad1: 0, Numpad2: 1, Numpad3: 2, KeyR: 'r', KeyP: 'p' }[e.code];
      if (i !== undefined) this.prend(i);
    });
  }
  debut(S, moi) {
    this.S = S;
    this.moi = moi;
    this.file = [];
    this.anT = 0;
    this.sig = '';
    this.barB = null;
    this.colN = 0;
    $('annonce').replaceChildren();
    $('toasts').replaceChildren();
    $('titre').hidden = true;
    for (const k of ['assaut', 'boss', 'combo', 'boost', 'epreuve']) $(k).hidden = true;
    $('assaut').hidden = !S.as;
    $('epreuve').hidden = S.mode !== 'course';
    $('mains').replaceChildren();
    for (const r of this.rep) r.e.style.display = 'none';
    document.body.dataset.mode = S.mode;
    this.fermeCartes();
  }
  // ---------------------------------------------------------------- annonces et récompenses
  annonce(t, s = '', c = '', d = 2.4) {
    this.file.push({ t, s, c, d });
    if (this.file.length > 3) this.file.shift();
  }
  toast(q) {
    const n = boite('div', 'toast ' + q.s, icone(q.ic));
    n.append(
      boite(
        'span',
        '',
        el(
          'small',
          '',
          { trophee: 'Trophée', mission: 'Mission accomplie', finition: 'Nouvelle finition', carte: 'Nouvelle fusion' }[
            q.s
          ] || '',
        ),
        el('b', '', q.n),
      ),
    );
    if (q.b) n.append(boite('em', '', icone('boulon'), '+' + q.b));
    $('toasts').append(n);
    while ($('toasts').children.length > 3) $('toasts').firstChild.remove();
    setTimeout(() => n.remove(), 5200);
    this.A.recompense?.(q.s === 'trophee');
  }
  // ---------------------------------------------------------------- choix d'une carte
  fermeCartes() {
    this.ouvert = false;
    document.body.classList.remove('choix-carte');
    this.off = null;
    $('cartes').hidden = true;
  }
  prend(i) {
    if (!this.ouvert || performance.now() - this.ouvT < 350) return;
    const p = this.S.J.get(this.moi),
      O = p?.offre;
    if (!O || (i === 'r' && !(p.relances > 0)) || (typeof i === 'number' && !O.L[i])) return;
    this.ouvT = performance.now();
    this.choisit(i);
  }
  montreCartes(p) {
    const O = p.offre,
      n = $('cartes'),
      L = el('div', 'paquet');
    O.L.forEach((k, i) => {
      const C = CARTES[k],
        a = p.ca?.[k] || 0,
        b = el('button', 'carte r' + C.r);
      b.style.animationDelay = i * 0.07 + 's';
      const pas = el('span', 'pas');
      if (C.max > 1) for (let j = 0; j < C.max; j++) pas.append(el('i', j < a ? 'on' : j === a ? 'neuf' : ''));
      b.append(
        el('small', '', RARETES[C.r]?.n || RARETES[C.r] || ''),
        boite('span', 'rond2', icone(C.ic)),
        el('b', '', C.n),
        el('p', '', C.d(a + 1, !!PERSOS[p.kind].tir.contact)),
        pas,
      );
      // ce que la carte prépare : les fusions sont le vrai but
      const F = FUSIONS.filter((f) => CARTES[f].de.includes(k) && !p.ca?.[f])[0];
      if (F && C.r < 4) {
        const autre = CARTES[F].de.find((q) => q !== k),
          pret = !!p.ca?.[autre];
        b.append(
          boite(
            'em',
            pret ? 'pret' : '',
            icone(CARTES[F].ic),
            pret ? `Débloque la fusion ${CARTES[F].n}` : `+ ${CARTES[autre].n} = ${CARTES[F].n}`,
          ),
        );
      }
      if (!this.TACT) b.append(el('kbd', '', String(i + 1)));
      b.onclick = () => this.prend(i);
      L.append(b);
    });
    const bas = el('div', 'suite'),
      r = el('button', 'sec2'),
      s = el('button', 'sec2');
    r.append(icone('relance'), `Autres cartes (${p.relances || 0})`);
    r.disabled = !(p.relances > 0);
    r.onclick = () => this.prend('r');
    s.append(icone('regen'), 'Passer : 30 % de vie et 12 boulons');
    s.onclick = () => this.prend('p');
    bas.append(r, s);
    n.replaceChildren(
      boite(
        'div',
        'titre2',
        el(
          'h2',
          '',
          O.b ? 'Le géant a lâché une belle carte' : O.n > 1 ? `Choisis une carte, encore ${O.n}` : 'Choisis une carte',
        ),
        el('p', '', ''),
      ),
      L,
      bas,
    );
    n.hidden = false;
    this.off = O;
    this.ouvT = performance.now();
    if (!this.ouvert) {
      this.ouvert = true;
      document.body.classList.add('choix-carte');
      this.ouvre();
    }
  }
  /** cartes déjà prises, en petit */
  mains(p) {
    const L = Object.entries(p.ca || {}).sort((a, b) => CARTES[b[0]].r - CARTES[a[0]].r);
    $('mains').replaceChildren(
      ...L.map(([k, n]) => {
        const s = boite('span', 'r' + CARTES[k].r, icone(CARTES[k].ic));
        s.title = CARTES[k].n;
        if (n > 1) s.append(el('b', '', String(n)));
        return s;
      }),
    );
  }
  // ---------------------------------------------------------------- repères à l'écran
  /** place un repère sur un point de la chambre ; hors champ, il glisse au bord et montre la direction */
  repere(i, x, y, z, o) {
    const r = (this.rep[i] ??= (() => {
      const e = boite('div', 'repere', el('i'), el('span'), el('b'));
      $('marques').append(e);
      return { e, k: '' };
    })());
    V.set(x, y, z).applyMatrix4(this.R.cam.matrixWorldInverse);
    const ar = V.z > -0.1;
    V.applyMatrix4(this.R.cam.projectionMatrix);
    let X = V.x * (ar ? -1 : 1),
      Y = V.y * (ar ? -1 : 1);
    const bx = 1 - 74 / EC.w,
      by = 1 - 190 / EC.h,
      hors = ar || Math.abs(X) > bx || Math.abs(Y) > Math.max(0.3, by);
    if (hors) {
      if (o.dedans) return (r.e.style.display = 'none');
      const m = Math.max(Math.abs(X) / bx, Math.abs(Y) / Math.max(0.3, by), 1e-3);
      X /= m;
      Y /= m;
    }
    r.e.style.display = '';
    r.e.classList.toggle('hors', hors);
    r.e.style.setProperty('--k', o.c);
    r.e.style.transform = `translate(${((X + 1) / 2) * EC.w}px,${((1 - Y) / 2) * EC.h}px)`;
    if (hors) r.e.firstChild.style.transform = `rotate(${Math.atan2(X * EC.w, Y * EC.h)}rad)`;
    const k = o.ic + (o.t || '');
    if (r.k !== k) {
      r.k = k;
      r.e.children[1].replaceChildren(icone(o.ic));
      r.e.children[2].textContent = o.t || '';
    }
  }
  reperes(S, p) {
    let n = 0;
    const m = (...a) => this.repere(n++, ...a),
      loin = (q) => (Math.round(H(q.x - p.x, q.y - p.y, q.z - p.z) / 0.8) / 10 + ' m').replace('.', ',');
    if (S.col) m(S.col.x, S.col.y + 3.1, S.col.z, { ic: 'zone', c: '#fff', t: dansZone(S, p) ? '' : loin(S.col) });
    for (const c of S.caisses) if (c.t > 0.4) m(c.x, c.y + 2, c.z, { ic: CAISSES[c.g].ic, c: CAISSES[c.g].c });
    if (S.as?.ph === 'combat') {
      const M = [...S.J.values()].filter((q) => q.foe && !q.mort);
      for (const q of M) if (q.boss) m(q.x, q.y + 4.2, q.z, { ic: 'geant', c: '#ff5146' });
      if (S.as.reste <= 5)
        for (const q of M.slice(0, 5))
          if (!q.boss)
            m(q.x, q.y + 2.2 * q.ech + 0.4, q.z, { ic: 'crit', c: q.kind === 'doree' ? '#ffd24a' : '#ff8a5c' });
    }
    if (S.mode === 'course') {
      const C = S.co3,
        r = C.L[C.i];
      if (r) m(r[0], r[1], r[2], { ic: 'course', c: '#3dffb0' });
    }
    for (; n < this.rep.length; n++) this.rep[n].e.style.display = 'none';
  }
  // ---------------------------------------------------------------- à chaque image
  pas(dt, S, p) {
    const tx = (e, t) => {
      if (e.textContent !== t) e.textContent = t;
    };
    // annonces, l'une après l'autre
    if ((this.anT -= dt) <= 0) {
      const a = this.file.shift(),
        n = $('annonce');
      if (a) {
        this.anT = a.d;
        const b = boite('div', '', el('b', '', a.t), a.s && el('span', '', a.s));
        b.style.setProperty('--k', a.c || 'var(--ivoire)');
        b.style.animationDuration = a.d + 's';
        n.replaceChildren(b);
      } else if (n.firstChild) n.replaceChildren();
    }
    this.reperes(S, p);
    // série
    const co = p.co >= 3 && p.coT > 0;
    $('combo').hidden = !co;
    if (co) {
      const n = $('combo').firstElementChild;
      if (n.textContent !== '×' + p.co) {
        n.textContent = '×' + p.co;
        n.animate([{ transform: 'scale(1.5)' }, { transform: 'none' }], 160);
      }
      $('combo').lastElementChild.style.transform = `scaleX(${clamp(p.coT / 4.5, 0, 1)})`;
    }
    // pouvoir de caisse
    $('boost').hidden = !p.boost;
    if (p.boost) {
      const C = CAISSES[p.boost.k];
      if ($('boost').dataset.k !== p.boost.k) {
        $('boost').dataset.k = p.boost.k;
        $('boost').style.setProperty('--k', C.c);
        $('boost').replaceChildren(icone(C.ic), el('b', '', C.n), el('i'));
      }
      $('boost').lastChild.style.transform = `scaleX(${clamp(p.boost.t / C.t, 0, 1)})`;
    }
    $('hud').classList.toggle('abri', !!p.st.bouc && !(p.bouT > 0) && !p.mort);
    if (S.as) this.pasAssaut(S, p, tx);
    if (S.mode === 'course') this.pasCourse(S, tx);
    if (p.offre && S.as?.ph === 'cartes' && this.off !== p.offre && S.etat === 'jeu') this.montreCartes(p);
    if (this.ouvert && (!p.offre || S.as?.ph !== 'cartes' || S.etat !== 'jeu')) {
      this.fermeCartes();
      this.ferme();
    }
    if (this.ouvert && S.limite)
      tx($('cartes').querySelector('.titre2 p'), `${Math.max(0, Math.ceil(S.limite - S.as.t))} s`);
  }
  pasAssaut(S, p, tx) {
    const A = S.as,
      n = $('assaut');
    tx($('am'), A.m ? 'Manche ' + A.m : 'Assaut');
    tx(
      $('ar'),
      A.ph === 'combat'
        ? A.reste + (A.reste > 1 ? ' machines' : ' machine')
        : A.ph === 'cartes'
          ? p.offre
            ? 'Choisis ta carte'
            : 'On attend les autres'
          : A.ph === 'pause'
            ? 'Elles arrivent'
            : A.m
              ? 'Manche finie'
              : '',
    );
    tx($('av').lastChild, String(A.vies));
    n.classList.toggle('dernier', A.vies === 0);
    tx($('abo').lastChild, String(Math.floor(A.boul)));
    tx($('apt'), milliers(A.pts));
    const s = JSON.stringify(p.ca || {});
    if (s !== this.sig) {
      this.sig = s;
      this.mains(p);
    }
    const B = [...S.J.values()].filter((q) => q.boss && !q.mort);
    $('boss').hidden = !B.length;
    if (B.length) {
      const ids = B.map((q) => q.id).join();
      if ($('boss').dataset.i !== ids) {
        $('boss').dataset.i = ids;
        $('boss').replaceChildren(
          ...B.map((q) => boite('div', '', el('b', '', q.nom), boite('span', '', el('u'), el('i')))),
        );
      }
      B.forEach((q, i) => {
        for (const e of $('boss').children[i].lastChild.children) e.style.transform = `scaleX(${q.hp / q.max})`;
      });
    }
  }
  pasCourse(S, tx) {
    const C = S.co3;
    tx($('ect'), C.t < 0 ? String(Math.ceil(-C.t)) : chrono(C.t, 1));
    tx($('eca'), `Anneau ${Math.min(C.i + 1, C.L.length)} sur ${C.L.length}`);
  }
  // ---------------------------------------------------------------- réactions ; rend vrai si l'événement est traité ici
  reagit(f, c) {
    const F = REAGIT[f.t];
    if (!F) return false;
    F.call(this, f, c, this.S);
    return true;
  }
}
const pluriel = (n, t) => `${n} ${t}${n > 1 ? 's' : ''}`;
const REAGIT = {
  as({ v }, { A }, S) {
    const a = S.as;
    if (v.ph === 'combat') {
      const T = THEMES[v.theme];
      if (T) this.annonce(T.n, `Manche ${v.m}. ${T.d}`, '#ffd24a', 3);
      else if (!v.boss) this.annonce('Manche ' + v.m, v.m === 1 ? 'Démonte tout ce qui bouge' : '');
      A.sirene?.(v.boss);
    } else if (v.ph === 'calme') {
      const p = S.J.get(this.moi);
      if (a.m === FINALE && a.gagne)
        this.annonce('La chambre est à toi', 'Tu as battu la dernière manche. La suite est sans fin.', '#7dffb0', 5);
      else
        this.annonce(
          a.boss ? 'Géant démonté' : 'Manche finie',
          p?.hors ? 'Tu reviens dans la partie' : '',
          '#7dffb0',
          1.7,
        );
      A.victoireManche?.();
    } else if (v.vies !== undefined && a.ph === 'combat')
      this.annonce(
        v.vies ? 'Remonté' : 'Dernière chance',
        v.vies ? `Encore ${pluriel(v.vies, 'remontage')}` : 'Plus aucun remontage',
        '#ff8a5c',
        2,
      );
  },
  arrive(f, { X, A, vue, S }) {
    const c = f.boss ? '#ff4a26' : PERSOS[S.J.get(f.id)?.kind]?.e || '#ff5a3c';
    X.colonne(f.x, f.y, f.z, f.boss ? 2.4 : 0.7, f.boss ? 16 : 6, c, f.boss ? 1.4 : 0.6, { i: 1.6 });
    X.onde(f.x, f.y, f.z, f.boss ? 8 : 1.8, c, 0.6);
    const p = S.J.get(f.id);
    if (p) p.nait = 0.45;
    if (f.boss) {
      vue.secoue(0.9);
      vue.prepare([p.kind]); // son territoire s'ouvrira sans à-coup
      this.annonce(p.nom, 'Il a gardé toutes ses techniques, et son territoire', '#ff5a3c', 3);
      A.colosse?.(f);
      this.vibre([60, 60, 160]);
    } else A.arrivee?.(f);
  },
  parti(f, { X }) {
    X.colonne(f.x, f.y, f.z, 0.7, 10, '#ffd24a', 0.7);
    if (f.kind === 'doree') this.alerte('La puce dorée a filé', 2);
  },
  offre() {},
  carte(f, { X, A, S }) {
    const p = S.J.get(f.id);
    if (f.id === this.moi) {
      A.carte?.(CARTES[f.c]?.r || 0);
      if (CARTES[f.c]?.r === 4) this.annonce(CARTES[f.c].n, CARTES[f.c].d(1).replace('Fusion. ', ''), '#ff7ad9', 3);
      this.surCarte?.(f.c);
    } else if (f.c && p) this.fil(`${p.nom} prend ${CARTES[f.c].n}`);
    if (p && f.c) X.spirale(p.x, p.y, p.z, 1.8, CARTES[f.c].r === 4 ? '#ff7ad9' : '#7dffb0', 0.8, { i: 1.6 });
  },
  ram(f, { X, A }) {
    const c = { b: '#ffcf5a', s: '#3dff8f', j: '#c58bff' }[f.g];
    X.lueur(f.x, f.y, f.z, 0.5, c, 0.16, 2);
    if (f.id === this.moi) {
      A.ramasse?.(f.g);
      if (f.g === 's') this.alerte('+22 de vie', 1);
    }
  },
  ecl(f, { X, A, vue, me }) {
    const c = f.c === 2 ? '#ff6a1a' : f.c === 3 ? '#7fd4ff' : f.c === 4 ? '#ffe2a0' : '#ffb060';
    if (f.c === 4) {
      X.onde(f.x, f.y, f.z, f.r, c, 0.45, 3);
      X.fumee(f.x, f.y, f.z, 8, [0.6, 0.56, 0.5], 0.8, 5, 0.6, 0.3);
      A.choc?.(f);
    } else {
      explosion(X, f.x, f.y, f.z, f.r, c);
      // plusieurs éclats par seconde : un seul gros bruit à la fois
      const t = performance.now();
      if (!(t - this.ecT < 90)) {
        this.ecT = t;
        boum(A, f, f.c === 1 ? 0.35 : 0.8);
      }
    }
    if (me && f.r > 2.5) vue.secoue(Math.max(0, 0.35 - H(f.x - me.x, f.z - me.z) * 0.03));
  },
  lien(f, { X, A }) {
    const a = f.L[0],
      c = X.lin(f.c || '#8fd8ff').map((q) => q * 3);
    for (const b of f.L.slice(1)) X.eclair(a, b, c, 0.035, 0.18);
    A.zap?.({ x: a[0], y: a[1], z: a[2] });
  },
  bouc(f, { X, A, P, m }) {
    if (!P) return;
    X.dome(P.x, P.y + 0.9, P.z, 1.5, '#7fd4ff', 0.35, { i: 1.4 });
    A.joue('plaqueL', m ? 0.8 : 0.5, m ? null : P, 1.3);
    if (m) this.alerte('Champ de force : coup annulé', 0.9);
  },
  pare(f, { X, A, P }) {
    if (!P) return;
    const s = Math.sin(P.yaw),
      c = Math.cos(P.yaw);
    X.gerbe(P.x - s * 0.7, P.y + 1, P.z - c * 0.7, 8, [1, 0.8, 0.4], 6);
    A.joue('metalM', 0.45, P, 1.2);
  },
  col(f, { X, A }) {
    X.colonne(f.x, f.y, f.z, 3, 12, '#ffffff', 1.2);
    A.sonar?.(f);
    if (this.colN++) this.annonce('La Zone change de place', '', '#fff', 1.8);
    else this.annonce('Tiens le cercle', `Il change de place toutes les ${TENUE} secondes`, '#fff', 3);
  },
  pts(f, { A }) {
    const q = f.L.find((q) => q[0] === this.moi);
    if (!q) return;
    A.point?.(q[1]);
    const n = el('span', 'plus', '+' + q[1]);
    $('nombres').append(n);
    n.animate(
      [
        { opacity: 1, transform: 'translate(-50%,0)' },
        { opacity: 0, transform: 'translate(-50%,-46px)' },
      ],
      800,
    ).onfinish = () => n.remove();
  },
  caisse(f, { A }) {
    A.souffle(0.5, f, 2600, 300, 1.1, 0.8);
    A.tombe?.(f);
  },
  prise(f, { X, A, P, m }) {
    const C = CAISSES[f.g];
    X.gerbe(f.x, f.y + 0.9, f.z, 30, X.lin(C.c), 8);
    X.onde(f.x, f.y, f.z, 3.2, C.c, 0.5, 3);
    X.lance('tole', f.x, f.y + 0.8, f.z, 10, 6, { p: () => ({ s: 0.1 + Math.random() * 0.14, vie: 1, c: '#20242c' }) });
    A.caisse?.(m ? null : f);
    if (m) {
      this.annonce(C.n, `Pendant ${C.t} secondes`, C.c, 1.6);
      this.vibre(40);
    } else if (P) this.fil(`${P.nom} prend ${C.n}`);
  },
  boostfin(f, { A, m }) {
    if (m) A.souffle(0.35, null, 1800, 200, 0.35, 1);
  },
  mou(f, { X, A }) {
    X.lueur(f.x, f.y, f.z, 0.16, '#d9ff7a', 0.06, 2);
    if (Math.random() < 0.5) A.grain(0.09, f.id === this.moi ? null : f, 'cran', 0.05, 5200, { g: 2 });
  },
  mue(f, { X, A, P, m, S }) {
    if (!P) return;
    const e = PERSOS[P.kind].e;
    X.colonne(f.x, f.y, f.z, 1, 9, e, 0.8, { i: 2 });
    X.onde(f.x, f.y, f.z, 3, e, 0.6);
    X.gerbe(f.x, f.y + 1, f.z, 30, X.lin(e), 8);
    P.nait = 0.45;
    A.mue?.(m ? null : f);
    if (m) {
      this.outils();
      document.documentElement.style.setProperty('--e', e);
      const L = formes(S, P);
      this.annonce(PERSOS[P.kind].n, `${Math.min(P.k + 1, L.length)} sur ${Math.min(S.but, ORDRE.length)}`, e, 1.7);
      this.vibre([20, 30, 50]);
    } else if (P.k >= S.but - 2) this.fil(`${P.nom} n'a plus que ${pluriel(S.but - P.k, 'robot')} à être`, 1);
  },
};
export const nomsRegles = (L) =>
  L.map((k) => REGLES[k]?.n)
    .filter(Boolean)
    .join(', ');
