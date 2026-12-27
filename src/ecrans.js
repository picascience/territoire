// Écrans du menu : choix du mode, atelier, défis, trophées, carnet, records, et bilan de fin de partie.
import { PERSOS, ORDRE } from './robots/index.js';
import { ATELIER, CARTES, RARETES, REGLES } from './cartes.js';
import { FINITIONS } from './finitions.js';
import { MODES } from './modes.js';
import { CIRCUITS, MEDAILLES, medaille } from './course.js';
import * as G from './progres.js';
import { $, el, boite, bouton, barre, boulons, icone, milliers, chrono } from './ui.js';
const NIVEAUX = ['Tranquille', 'Normal', 'Costaud', 'Redoutable'];
export const portrait = (k) => {
  const i = el('img');
  i.src = `${import.meta.env.BASE_URL}a/p/${k}.webp`;
  i.alt = '';
  i.draggable = false;
  return i;
};
/** rangée d'onglets ; L : [clé, texte, pastille] */
const onglets = (L, val, f) => {
  const n = el('div', 'onglets');
  for (const [k, t, p] of L) {
    const b = el('button', '', t);
    b.setAttribute('aria-pressed', k === val);
    if (p) b.append(el('i', '', String(p)));
    b.onclick = () => f(k);
    n.append(b);
  }
  return n;
};
export class Ecrans {
  /** o : tiroir(titre, noeuds, surFerme, classe), M réglages, garde, A sons, fiche(), joue(options) */
  constructor(o) {
    Object.assign(this, o);
    this.ongA = 'ameliorations';
    this.ongD = 'jour';
  }
  /** nombres affichés sur le menu */
  menu() {
    $('nboul').textContent = milliers(G.P.b);
    const L = G.missions(),
      n = L.filter((m) => m.ok).length;
    $('ndefis').textContent = n + '/' + L.length;
    const peut = Object.keys(ATELIER).some((k) => ATELIER[k].prix[G.P.at[k] || 0] <= G.P.b);
    $('batelier').classList.toggle('neuf', peut);
    $('bdefis').classList.toggle('neuf', !G.P.de[G.jour()]);
  }
  // ---------------------------------------------------------------- choix du mode
  modes(enLigne, choisi) {
    const n = el('div', 'modes');
    for (const [k, m] of Object.entries(MODES)) {
      if (enLigne && m.solo) continue;
      const b = boite('button', '', icone(m.ic), boite('span', '', el('b', '', m.n), el('small', '', m.d)));
      b.setAttribute('aria-pressed', k === this.M.mode);
      b.onclick = () => choisi(k);
      n.append(b);
    }
    return n;
  }
  /** règles folles : on en allume autant qu'on veut, sauf deux tailles à la fois */
  regles(maj) {
    const n = el('div', 'folles'),
      d = el('p', 'note', ''),
      L = (this.M.regles = (this.M.regles || []).filter((k) => REGLES[k]));
    const dit = () =>
      (d.textContent = L.length
        ? L.map((k) => REGLES[k].d).join(' ')
        : 'Aucune : la partie est normale. Mélange-les, ça marche aussi en Assaut.');
    for (const [k, r] of Object.entries(REGLES)) {
      const b = boite('button', '', icone(r.ic), r.n);
      b.dataset.k = k;
      b.setAttribute('aria-pressed', L.includes(k));
      b.onclick = () => {
        const i = L.indexOf(k);
        if (i >= 0) L.splice(i, 1);
        else {
          L.push(k);
          const autre = { minus: 'geants', geants: 'minus' }[k],
            j = L.indexOf(autre);
          if (j >= 0) L.splice(j, 1);
        }
        for (const q of n.children) q.setAttribute('aria-pressed', L.includes(q.dataset.k));
        this.A.joue('clic', 0.4);
        dit();
        this.garde();
        maj?.();
      };
      n.append(b);
    }
    dit();
    return boite('div', 'rang large', el('span', '', 'Règles folles'), n, d);
  }
  circuits(maj) {
    const n = el('div', 'circuits');
    CIRCUITS.forEach((c, i) => {
      const r = G.P.co[i],
        m = r && medaille(i, r.t),
        b = boite(
          'button',
          '',
          el('i', 'med ' + (m || '')),
          boite('span', '', el('b', '', c.n), el('small', '', c.d)),
          boite(
            'em',
            '',
            el('b', '', r ? chrono(r.t) : '–'),
            el('small', '', `or : ${chrono(c.or * MEDAILLES[0][1], 0)} s`),
          ),
        );
      b.setAttribute('aria-pressed', i === this.M.circuit);
      b.onclick = () => {
        this.M.circuit = i;
        this.garde();
        for (const q of n.children) q.setAttribute('aria-pressed', q === b);
        maj?.();
      };
      n.append(b);
    });
    return n;
  }
  // ---------------------------------------------------------------- atelier
  atelier() {
    const N = [
      boite(
        'p',
        'solde',
        boulons(milliers(G.P.b)),
        el('span', '', 'Tu en gagnes dans tous les modes, surtout à l’Assaut.'),
      ),
      onglets(
        [
          ['ameliorations', 'Améliorations'],
          ['finitions', 'Finitions'],
        ],
        this.ongA,
        (k) => {
          this.ongA = k;
          this.atelier();
        },
      ),
    ];
    if (this.ongA === 'ameliorations') {
      const l = el('div', 'etabli');
      for (const [k, a] of Object.entries(ATELIER)) {
        const n = G.P.at[k] || 0,
          prix = a.prix[n],
          crans = el('span', 'pas');
        a.prix.forEach((_, i) => crans.append(el('i', i < n ? 'on' : '')));
        const b = el('button', 'acheter');
        if (prix === undefined) {
          b.append(icone('fait'), 'Complet');
          b.disabled = true;
        } else {
          b.append(icone('boulon'), String(prix));
          b.disabled = prix > G.P.b;
          b.onclick = () => {
            if (!G.achete(k)) return;
            this.A.achat();
            for (const q of G.verifie()) this.toast(q);
            this.atelier();
          };
        }
        b.ariaLabel = `${a.n}, ${prix === undefined ? 'complet' : prix + ' boulons'}`;
        l.append(
          boite(
            'div',
            'amel',
            boite('span', 'case', icone(a.ic)),
            boite(
              'span',
              '',
              el('b', '', a.n),
              el('small', '', prix === undefined ? a.d(n) : (n ? a.d(n) + ' → ' : '') + a.d(n + 1)),
              crans,
            ),
            b,
          ),
        );
      }
      N.push(
        l,
        el(
          'p',
          'note',
          'Les améliorations servent à l’Assaut, seul ou à plusieurs. Les autres modes restent à égalité, et le défi du jour aussi.',
        ),
      );
    } else {
      const g = el('div', 'finitions'),
        k = this.M.perso,
        porte = G.finDe(k);
      N.push(el('p', 'note', `${PERSOS[k].n} porte la finition choisie. Une finition achetée va à tous tes robots.`));
      for (const [f, F] of Object.entries(FINITIONS)) {
        if (F.cache) continue;
        const a = G.possede(f),
          C = F.c || PERSOS[k].c,
          pt = boite('span', 'nuance');
        for (const c of ['base', 'accent', 'sombre']) {
          const i = el('i');
          i.style.background = C[c];
          pt.append(i);
        }
        const t = F.cond ? G.TROPHEES[F.cond] : null,
          e = a
            ? el('small', '', f === porte ? 'Portée' : 'À toi')
            : F.prix
              ? boulons(F.prix)
              : boite('small', '', icone('cadenas'), t.d),
          b = boite('button', a ? '' : 'pasatoi', pt, boite('span', '', el('b', '', F.n), e));
        b.setAttribute('aria-pressed', f === porte);
        if (!a && (t || F.prix > G.P.b)) b.classList.add('ferme2');
        b.onclick = () => {
          if (!a && !G.achetteFin(f)) return this.A.joue('mou', 0.4);
          if (!a) this.A.achat();
          else this.A.joue('clic', 0.5);
          if (f) G.P.eq[k] = f;
          else delete G.P.eq[k];
          G.garde();
          this.fiche(1);
          this.atelier();
        };
        g.append(b);
      }
      N.push(g);
    }
    this.tiroir('Atelier', N, () => this.menu(), 'cote');
    this.menu();
  }
  // ---------------------------------------------------------------- défis, trophées, carnet, records
  defis() {
    const N = [
      onglets(
        [
          ['jour', 'Aujourd’hui'],
          ['trophees', 'Trophées'],
          ['carnet', 'Cartes'],
          ['records', 'Records'],
        ],
        this.ongD,
        (k) => {
          this.ongD = k;
          this.defis();
          document.querySelector('.feuille').scrollTop = 0;
        },
      ),
      ...this['page_' + this.ongD](),
    ];
    this.tiroir('Défis', N, () => this.menu());
  }
  page_jour() {
    const D = G.defi(),
      r = G.P.de[D.j],
      m = el('div', 'missions');
    for (const q of G.missions()) {
      const M = G.MISSIONS[q.k];
      m.append(
        boite(
          'div',
          q.ok ? 'ok2' : '',
          boite('span', '', el('b', '', M.t), barre(q.n / M.n)),
          q.ok ? icone('fait') : boite('em', '', el('small', '', `${Math.floor(q.n)} / ${M.n}`), boulons(M.b)),
        ),
      );
    }
    const c = boite(
      'div',
      'defi',
      portrait(D.kind),
      boite(
        'span',
        '',
        el('small', '', 'Le même pour tout le monde, jusqu’à minuit'),
        el('b', '', `Assaut avec ${PERSOS[D.kind].n}`),
        ...D.regles.map((k) => boite('em', '', icone(REGLES[k].ic), `${REGLES[k].n} : ${REGLES[k].d}`)),
        el(
          'small',
          '',
          r ? `Ton record : manche ${r.m}, ${milliers(r.p)} points` : 'Pas encore joué. 60 boulons la première fois.',
        ),
      ),
    );
    c.style.setProperty('--k', PERSOS[D.kind].e);
    const L = [
      el('h3', '', 'Défi du jour'),
      c,
      bouton(r ? 'Rejouer le défi' : 'Jouer le défi', () => this.joue({ defi: D })),
    ];
    if (r) L.push(this.partage(D, r));
    return [
      ...L,
      el('h3', '', 'Missions du jour'),
      m,
      el('p', 'note', `Les trois finies : ${G.PRIME_JOUR} boulons de plus. De nouvelles arrivent à minuit.`),
    ];
  }
  partage(D, r) {
    const [, mo, jo] = D.j.split('-').map(Number),
      t = `Territoire, défi du ${jo}/${mo} avec ${PERSOS[D.kind].n} : manche ${r.m}, ${milliers(r.p)} points. Tu fais mieux ? ${location.origin + location.pathname}`,
      b = bouton(
        'Envoyer mon score à un ami',
        async () => {
          try {
            if (navigator.share && matchMedia('(pointer:coarse)').matches) await navigator.share({ text: t });
            else {
              await navigator.clipboard.writeText(t);
              b.textContent = 'Texte copié, colle-le où tu veux';
            }
          } catch {}
        },
        'sec',
      );
    return b;
  }
  page_trophees() {
    const n = el('div', 'trophees'),
      T = Object.entries(G.TROPHEES)
        .map(([k, t]) => {
          const [a, b] = t.v(),
            ok = G.P.t.includes(k);
          return { k, t, a: Math.min(a, b), b, ok, f: ok ? 2 : a / b };
        })
        .sort((x, y) => y.ok - x.ok || y.f - x.f);
    for (const { k, t, a, b, ok } of T) {
      const F = Object.values(FINITIONS).find((f) => f.cond === k);
      n.append(
        boite(
          'div',
          ok ? 'ok2' : '',
          boite('span', 'case', icone(t.ic)),
          boite(
            'span',
            '',
            el('b', '', t.n),
            el('small', '', t.d + (F ? ` Donne la finition ${F.n}.` : '')),
            !ok && b > 1 && boite('span', 'avance', barre(a / b), el('small', '', `${milliers(a)} / ${milliers(b)}`)),
          ),
          ok ? icone('fait') : t.b ? boulons(t.b) : '',
        ),
      );
    }
    return [el('p', 'note', `${G.P.t.length} sur ${T.length}`), n];
  }
  page_carnet() {
    const N = [
      el(
        'p',
        'note',
        `${G.P.ca.length} cartes essayées sur ${Object.keys(CARTES).length}. Une fusion arrive quand tu as ses deux cartes.`,
      ),
    ];
    for (const r of [4, 3, 2, 1]) {
      const g = el('div', 'carnet');
      for (const [k, C] of Object.entries(CARTES)) {
        if (C.r !== r) continue;
        const vu = G.P.ca.includes(k);
        g.append(
          boite(
            'div',
            'r' + r + (vu ? '' : ' cachee'),
            icone(C.ic),
            boite(
              'span',
              '',
              el('b', '', C.n),
              el(
                'small',
                '',
                vu
                  ? C.d(1).replace('Fusion. ', '')
                  : r === 4
                    ? C.de.map((q) => CARTES[q].n).join(' + ')
                    : 'Pas encore prise',
              ),
            ),
          ),
        );
      }
      N.push(el('h3', 'r' + r, RARETES[r]), g);
    }
    return N;
  }
  page_records() {
    const t = el('table'),
      u = el('table'),
      v = el('table'),
      L = (T, ...c) =>
        T.append(
          boite('tr', '', ...c.map((x, i) => (x instanceof Node ? x : el(T.childElementCount ? 'td' : 'th', '', x)))),
        );
    L(t, 'Assaut', 'Manche', 'Points');
    NIVEAUX.forEach((n, i) => L(t, n, G.P.as[i] ? String(G.P.as[i].m) : '–', G.P.as[i] ? milliers(G.P.as[i].p) : '–'));
    L(u, 'Course', 'Temps', 'Médaille');
    CIRCUITS.forEach((c, i) =>
      L(u, c.n, G.P.co[i] ? chrono(G.P.co[i].t) : '–', (G.P.co[i] && medaille(i, G.P.co[i].t)) || '–'),
    );
    L(v, 'Robot', 'Maîtrise', 'Rang');
    for (const k of [...ORDRE].sort((a, b) => (G.P.xp[b] || 0) - (G.P.xp[a] || 0))) {
      const m = G.maitrise(k);
      L(v, PERSOS[k].n, String(m.n), G.grade(m.n));
    }
    const c = G.P.c,
      d = boite(
        'p',
        'note',
        `${milliers(c.parties || 0)} parties, ${milliers((c.machines || 0) + (c.robots || 0))} robots démontés, ${milliers(c.geants || 0)} géants, meilleure série ×${G.P.mx.serie || 0}.`,
      );
    return [d, t, u, v].map((q) => (q.tagName === 'TABLE' ? boite('div', 'tables', q) : q));
  }
  // ---------------------------------------------------------------- fin de partie
  /** r : ce que rend G.bilan ; k : robot */
  bilan(r, k) {
    const n = el('div', 'bilan'),
      l = el('ul');
    r.L.forEach(([t, v], i) => {
      const li = boite('li', '', el('span', '', t), boulons('+' + v));
      li.style.animationDelay = 0.15 + i * 0.12 + 's';
      l.append(li);
    });
    if (r.record) n.append(el('p', 'recordn', r.record));
    if (r.L.length) n.append(l);
    const b = barre(r.avant.n === r.apres.n ? r.avant.f : 0),
      m = boite(
        'div',
        'maitrise',
        boite(
          'span',
          '',
          el('b', '', `${PERSOS[k].n}, maîtrise ${r.apres.n}`),
          el('small', '', `${G.grade(r.apres.n)} · +${milliers(r.xp)} points`),
        ),
        b,
      );
    m.style.setProperty('--k', PERSOS[k].e);
    setTimeout(() => (b.firstChild.style.transform = `scaleX(${r.apres.f})`), 300);
    n.append(m);
    const M = G.missions().filter((q) => !q.ok);
    if (M.length) {
      const q = M.map((q) => ({ q, M: G.MISSIONS[q.k] })).sort((a, b) => b.q.n / b.M.n - a.q.n / a.M.n)[0];
      n.append(boite('p', 'note', `Mission : ${q.M.t}, ${Math.floor(q.q.n)} sur ${q.M.n}.`));
    }
    return n;
  }
}
