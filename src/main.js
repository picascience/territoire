import '@fontsource-variable/saira/wdth.css';
import * as THREE from 'three';
import { Sim, videEntree, PREP, dir, COURBES } from './sim.js';
import { Bot, graphe } from './bot.js';
import { PERSOS, ORDRE } from './persos.js';
import { Rendu, QUAL } from './rendu.js';
import { Sons } from './sons.js';
import { Room, cleanCode, cleanNom, PROTO } from './net.js';
import { solSous, voit, K, yeux, mi, dansTiroir } from './arene.js';
import { EC, majEcran, doigtEn, bloque } from './ecran.js';
import { icone } from './icones.js';
const $ = (i) => document.getElementById(i),
  H = Math.hypot,
  clamp = (v, a, b) => (v < a ? a : v > b ? b : v),
  el = (t, c, x) => {
    const e = document.createElement(t);
    if (c) e.className = c;
    if (x !== undefined) e.textContent = x;
    return e;
  };
const Q = new URLSearchParams(location.search),
  TACT = matchMedia('(pointer:coarse)').matches || Q.has('tact');
let M = {};
try {
  M = JSON.parse(localStorage.territoire || '{}');
} catch {}
M = {
  nom: '',
  perso: 'karim',
  q: -1,
  vol: 80,
  sens: 100,
  vibre: 1,
  nb: 3,
  niv: 0,
  but: 12,
  mode: 'solo',
  role: 'hasard',
  orient: '',
  ...M,
};
const garde = () => {
  try {
    localStorage.territoire = JSON.stringify(M);
  } catch {}
};
if (!PERSOS[M.perso]) M.perso = 'karim';
const auto = () => (TACT ? ((navigator.deviceMemory || 4) <= 3 ? 0 : 1) : 2),
  qual = Q.has('q') ? +Q.get('q') : M.q < 0 ? auto() : M.q;
const ecran = () => majEcran(M.orient, TACT);
ecran();
const R = new Rendu($('c'), qual),
  A = new Sons();
A.vol = M.vol / 100;
let S = null,
  moi = 1,
  etat = 'menu',
  room = null,
  cfg = null,
  tueur = null,
  cine = 0,
  finT = 0,
  lobby = [],
  tab = false,
  pauseOn = false;
document.body.classList.toggle('tact', TACT);
if (!TACT && M.q < 0) {
  M.q = -1;
}
// ------------------------------------------------------------------ menu
let onglet = 0;
const natif = (e, q, court) => {
  e.lang = q.ar ? 'ar' : 'ja';
  e.dir = q.ar ? 'rtl' : 'ltr';
  e.textContent = court ? q.jp : (q.ar ? 'توسيع المجال · ' : '領域展開・') + q.jp;
  return e;
};
function fiche(anime) {
  const p = PERSOS[M.perso],
    f = $('fiche'),
    ter = p.ter;
  document.documentElement.style.setProperty('--e', p.e);
  const te = el('div', 'tete'),
    st = el('div', 'stats');
  te.append(el('h2', '', p.n), el('p', 'ti', p.titre));
  for (const [n, v, t] of [
    ['Vie', (p.hp - 70) / 75, p.hp],
    ['Vitesse', (p.vit - 0.85) / 0.25, ''],
  ]) {
    const s = el('div', 'stat'),
      b = el('i'),
      u = el('u');
    u.style.transform = `scaleX(${clamp(v, 0.08, 1)})`;
    b.append(u);
    s.append(el('span', '', n), b, el('b', '', String(t)));
    st.append(s);
  }
  te.append(st);
  const d = el('div', 'techs'),
    desc = el('p', 'desc'),
    L = [
      [icone('tir_' + M.perso), p.tir.n, p.tir.d, 'Tir'],
      [icone(p.a1.i), p.a1.n, p.a1.d, 'Technique 1'],
      [icone(p.a2.i), p.a2.n, p.a2.d, 'Technique 2'],
      [icone('territoire'), ter.n, ter.d + ' ' + ter.contre, 'Territoire'],
    ];
  const choix = (i) => {
    onglet = i;
    [...d.children].forEach((b, j) => b.setAttribute('aria-pressed', i === j));
    desc.replaceChildren(el('b', '', L[i][1]), el('span', '', L[i][2]));
  };
  L.forEach(([ic, n, x, g], i) => {
    const b = el(i === 3 ? 'button' : 'div', 'tech' + (i === 3 ? ' ter' : '')),
      c = el('span', 'case'),
      w = el('span', 'txt');
    c.append(ic);
    w.append(el('small', '', g), el('b', '', n));
    if (i === 3) {
      w.append(natif(el('i', 'natif'), ter, 1), el('span', '', ter.d), el('em', '', ter.contre));
      const v = el('span', 'voir');
      v.append(icone('oeil'), 'Voir et écouter');
      w.append(v);
    } else w.append(el('span', '', x));
    b.append(c, w);
    b.onclick = () => {
      choix(i);
      if (i === 3) montreTer();
    };
    d.append(b);
  });
  f.replaceChildren(te, d, desc);
  choix(onglet);
  if (anime) {
    f.classList.remove('entre');
    void f.offsetWidth;
    f.classList.add('entre');
  }
  for (const b of $('persos').children) {
    const s = b.dataset.p === M.perso;
    b.setAttribute('aria-checked', s);
    if (s && !$('menu').hidden) {
      const n = $('persos');
      n.scrollTo?.({ left: b.offsetLeft - n.clientWidth / 2 + b.offsetWidth / 2, behavior: anime ? 'smooth' : 'auto' });
    }
  }
  resume();
}
const NIVS = [
  ['Tranquille', "Ils visent mal, frappent doucement et t'attaquent un par un."],
  ['Normal', "Ils se défendent bien, sans s'acharner sur toi."],
  ['Costaud', 'Ils esquivent et utilisent toutes leurs techniques.'],
  ['Redoutable', 'Ils ne pardonnent rien. Pour les meilleurs.'],
];
M.niv = clamp(M.niv | 0, 0, 3);
function resume() {
  const m = { solo: 'Chacun pour soi', equipes: 'Équipes', cache: 'Cache-cache' }[M.mode] || 'Chacun pour soi',
    n = Math.max(1, M.nb);
  $('resume').textContent = `${m}, contre ${n} robot${n > 1 ? 's' : ''}`;
  $('nivt').textContent = 'Niveau : ' + NIVS[M.niv][0];
  $('nivd').textContent = NIVS[M.niv][1];
  [...document.querySelector('.crans').children].forEach((b, i) => {
    b.setAttribute('aria-checked', i === M.niv);
    b.classList.toggle('plein', i <= M.niv);
  });
}
NIVS.forEach(([n], i) => {
  const b = el('button');
  b.role = 'radio';
  b.ariaLabel = b.title = n;
  b.append(el('i'));
  b.onclick = () => {
    A.reveille();
    A.joue('clic', 0.5);
    M.niv = i;
    garde();
    resume();
  };
  document.querySelector('.crans').append(b);
});
for (const [i, k] of [
  ['bsolo', 'jouer'],
  ['bcree', 'salon'],
  ['brejoint', 'rejoindre'],
  ['baide', 'commandes'],
  ['bopt', 'reglages'],
])
  $(i).prepend(icone(k));
let prep = 0;
function choisit(k) {
  const n = k !== M.perso;
  M.perso = k;
  garde();
  if (n) {
    vit.ter = null;
    entreeVit = 1;
  }
  fiche(n);
  clearTimeout(prep);
  prep = setTimeout(() => R.prepare([k]), 500);
  if (room && etat === 'salon') majMoi();
}
for (const k of ORDRE) {
  const b = el('button'),
    im = el('img');
  im.src = `${import.meta.env.BASE_URL}a/p/${k}.webp`;
  im.alt = '';
  im.draggable = false;
  b.dataset.p = k;
  b.role = 'radio';
  b.title = PERSOS[k].titre;
  b.style.setProperty('--k', PERSOS[k].e);
  b.append(im, el('span', '', PERSOS[k].n));
  b.onclick = () => {
    A.reveille();
    A.joue('clic', 0.5);
    choisit(k);
  };
  $('persos').append(b);
}
$('nom').value = M.nom;
$('nom').placeholder = 'Robot';
$('nom').onchange = () => {
  M.nom = cleanNom($('nom').value);
  $('nom').value = M.nom;
  garde();
  if (room && etat === 'salon') majMoi();
};
let surFerme = null;
function tiroir(titre, noeuds, ferme = null) {
  $('contenu').replaceChildren(el('h2', '', titre), ...noeuds);
  $('tiroir').hidden = false;
  surFerme = ferme;
}
function ferme() {
  $('tiroir').hidden = true;
  const f = surFerme;
  surFerme = null;
  f?.();
  resume();
}
document.querySelector('.fermer').onclick = ferme;
function rang(t, note, opts, val, f) {
  const r = el('div', 'rang'),
    a = el('div');
  a.append(el('span', '', t));
  if (note) a.append(el('p', '', note));
  const c = el('div', 'choix');
  for (const [v, n] of opts) {
    const b = el('button', '', n);
    b.setAttribute('aria-pressed', v === val);
    b.onclick = () => {
      for (const q of c.children) q.setAttribute('aria-pressed', q === b);
      f(v);
      garde();
    };
    c.append(b);
  }
  r.append(a, c);
  return r;
}
const bouton = (t, f, c = 'ok') => {
  const b = el('button', c, t);
  b.onclick = f;
  return b;
};
const rangRole = (f) =>
  rang(
    'Ton rôle',
    '',
    [
      ['cache', 'Me cacher'],
      ['cherche', 'Chercher'],
      ['hasard', 'Au hasard'],
    ],
    M.role,
    (v) => {
      M.role = v;
      f?.();
    },
  );
const reglagesPartie = (maj) => {
  const c = M.mode === 'cache';
  return [
    rang(
      'Mode',
      c
        ? 'Vingt secondes pour se cacher, puis deux minutes et demie de recherche. Un robot trouvé devient chercheur.'
        : '',
      [
        ['solo', 'Chacun pour soi'],
        ['equipes', 'Équipes'],
        ['cache', 'Cache-cache'],
      ],
      M.mode,
      (v) => {
        M.mode = v;
        garde();
        envoieSalon();
        maj?.();
      },
    ),
    c &&
      rangRole(() => {
        if (room) majMoi();
      }),
    rang(
      'Robots ajoutés',
      '',
      [0, 1, 2, 3, 4, 5, 7].map((n) => [n, String(n)]),
      M.nb,
      (v) => {
        M.nb = v;
        envoieSalon();
      },
    ),
    (() => {
      const r = rang(
        'Leur niveau',
        NIVS[M.niv][1],
        NIVS.map((q, i) => [i, q[0]]),
        M.niv,
        (v) => {
          M.niv = v;
          r.querySelector('p').textContent = NIVS[v][1];
          resume();
        },
      );
      r.classList.add('large');
      return r;
    })(),
    !c &&
      rang(
        'Victoire à',
        'ou le meilleur score après 6 minutes',
        [6, 12, 20].map((n) => [n, n + ' éliminations']),
        M.but,
        (v) => {
          M.but = v;
          envoieSalon();
        },
      ),
  ].filter(Boolean);
};
$('bsolo').onclick = solo;
function solo() {
  if (M.nb < 1) M.nb = 3;
  tiroir('Contre des robots', [
    ...reglagesPartie(solo),
    bouton('Lancer la partie', () => {
      if (M.nb < 1) M.nb = 1;
      $('tiroir').hidden = true;
      demarre();
    }),
  ]);
}
// sens du téléphone : demandé une fois, modifiable dans les réglages
function sensTel(v) {
  M.orient = v;
  garde();
  ecran();
  if (R.c) R.taille();
  if (document.fullscreenElement) bloque(v);
}
function demandeSens(suite) {
  const f = (v) => () => {
    sensTel(v);
    ferme();
  };
  tiroir(
    'Comment veux-tu jouer ?',
    [
      el('p', 'note', 'Tu pourras changer dans les réglages, même en pleine partie.'),
      ...[
        ['portrait', 'En portrait', 'Téléphone debout, à deux pouces.'],
        ['paysage', 'En paysage', 'Téléphone couché, vue plus large.'],
        ['auto', 'Comme je le tiens', "L'écran suit ton téléphone."],
      ].map(([v, t, n]) => {
        const b = bouton(t, f(v), 'sens ' + v);
        b.prepend(el('i'));
        b.append(el('small', '', n));
        return b;
      }),
    ],
    () => {
      if (!M.orient) sensTel('auto');
      suite?.();
    },
  );
}
$('baide').onclick = () => {
  const d = el('dl', 'cmd');
  for (const [a, b] of TACT
    ? [
        ['Pouce gauche', 'se déplacer'],
        ['Pouce droit', 'viser'],
        ['Bouton viseur', 'tirer ; tu peux glisser dessus pour viser en même temps'],
        ['Flèche haut', 'sauter ; maintenir pour voler, tant que la barre bleue tient'],
        ['Double flèche', 'esquiver'],
        ['Flèches vers le centre', 'te replier, pour passer sous le lit'],
        ['Les deux ronds nommés', 'tes techniques'],
        ['Territoire', 'quand la jauge est pleine'],
      ]
    : [
        ['ZQSD', 'se déplacer'],
        ['Souris', 'viser, clic gauche pour tirer'],
        ['Espace', 'sauter ; maintenir pour voler, tant que la barre bleue tient'],
        ['Maj', 'esquiver'],
        ['C', 'te replier, pour passer sous le lit'],
        ['G', 'faire un geste'],
        ['Clic droit ou A', 'première technique'],
        ['E', 'deuxième technique'],
        ['R', 'extension du territoire, jauge pleine'],
        ['Tab', 'scores'],
        ['Échap', 'pause'],
      ])
    d.append(el('dt', '', a), el('dd', '', b));
  tiroir('Commandes', [
    d,
    el(
      'p',
      'note',
      'Les piles à bande verte rendent 40 points de vie. On entre dans les tiroirs par leurs encoches : approche-toi, ton robot se replie tout seul.',
    ),
  ]);
};
$('bopt').onclick = () => options();
function options(extra = []) {
  const r = (t, k, a, b, f) => {
    const d = el('label', 'rang');
    d.append(el('span', '', t));
    const i = el('input');
    i.type = 'range';
    i.min = a;
    i.max = b;
    i.value = M[k];
    i.oninput = () => {
      M[k] = +i.value;
      garde();
      f?.();
    };
    d.append(i);
    return d;
  };
  const av = etat === 'jeu';
  tiroir(
    av ? 'Pause' : 'Réglages',
    [
      rang(
        'Détails',
        av ? 'Se change depuis le menu' : 'La page se recharge pour appliquer',
        [[-1, 'Auto'], ...QUAL.map((q, i) => [i, q.n])],
        M.q,
        (v) => {
          M.q = v;
          garde();
          if (!av) location.reload();
        },
      ),
      r('Bruitages', 'vol', 0, 100, () => A.regle(M.vol / 100)),
      r('Sensibilité', 'sens', 30, 220),
      ...(TACT
        ? [
            rang(
              'Sens du téléphone',
              '',
              [
                ['portrait', 'Portrait'],
                ['paysage', 'Paysage'],
                ['auto', 'Auto'],
              ],
              M.orient || 'auto',
              sensTel,
            ),
            rang(
              'Vibrations',
              '',
              [
                [1, 'Oui'],
                [0, 'Non'],
              ],
              M.vibre,
              (v) => {
                M.vibre = v;
              },
            ),
          ]
        : []),
      ...extra,
    ],
    av ? reprend : null,
  );
}
function pause() {
  if (etat !== 'jeu' || pauseOn) return;
  pauseOn = true;
  relache();
  options([
    bouton('Reprendre', ferme),
    bouton(
      'Quitter la partie',
      () => {
        surFerme = null;
        $('tiroir').hidden = true;
        pauseOn = false;
        quitte();
      },
      'sec',
    ),
  ]);
}
function reprend() {
  pauseOn = false;
  capture();
}
$('pause').onclick = pause;
// ------------------------------------------------------------------ salon
const statut = (t) => {
  const p = $('st');
  if (p) p.textContent = t;
};
const erreurNet = (e) =>
  e?.message === 'lent'
    ? 'Pas de réponse. Le réseau est lent ou bloqué : réessaie, ou change de réseau.'
    : e?.type === 'peer-unavailable'
      ? "Aucun salon avec ce code. Vérifie les lettres, et que l'hôte a gardé la page ouverte."
      : 'La connexion a échoué. Réessaie dans un instant.';
const msgs = { msg: (L, m) => recu(L, m), left: (L) => parti(L) };
$('bcree').onclick = async () => {
  A.reveille();
  tiroir('Ouverture du salon…', [el('p', 'note', 'On prépare le code.')], () => quitteSalon());
  const r = (room = new Room(msgs));
  try {
    await r.host();
    if (room !== r) return;
    etat = 'salon';
    moi = 1;
    lobby = [{ id: 1, nom: cleanNom(M.nom), kind: M.perso, eq: 0, role: M.role }];
    vueSalon();
  } catch (e) {
    if (room !== r) return;
    quitteSalon();
    tiroir('Salon', [el('p', '', erreurNet(e))]);
  }
};
$('brejoint').onclick = () => demandeCode('');
function demandeCode(c) {
  const i = el('input', 'champ');
  i.placeholder = 'CODE';
  i.value = c;
  i.maxLength = 5;
  i.autocapitalize = 'characters';
  i.style.cssText = 'width:100%;font-size:30px;text-align:center;letter-spacing:.2em';
  i.oninput = () => {
    i.value = cleanCode(i.value);
  };
  const p = el('p', 'note', "Demande le code de cinq lettres à l'ami qui a créé le salon.");
  p.id = 'st';
  i.onkeydown = (e) => {
    if (e.key === 'Enter') rejoint(i.value);
  };
  tiroir('Rejoindre un ami', [i, p, bouton('Entrer', () => rejoint(i.value))], () => quitteSalon());
}
async function rejoint(c) {
  if (cleanCode(c).length !== 5) return statut('Il faut cinq lettres.');
  A.reveille();
  statut('Connexion…');
  room?.close();
  const r = (room = new Room(msgs));
  try {
    await r.join(c, { nom: cleanNom(M.nom), kind: M.perso, role: M.role });
    if (room !== r) return;
    etat = 'salon';
  } catch (e) {
    if (room !== r) return;
    room.close();
    room = null;
    statut(erreurNet(e));
  }
}
function quitteSalon() {
  if (etat === 'jeu') return;
  room?.close();
  room = null;
  etat = 'menu';
  lobby = [];
}
function majMoi() {
  if (room.role === 'host') {
    const q = lobby.find((q) => q.id === 1);
    q.nom = cleanNom(M.nom);
    q.kind = M.perso;
    q.role = M.role;
    envoieSalon();
  } else room.send({ t: 'moi', nom: M.nom, kind: M.perso, role: M.role });
}
function envoieSalon() {
  if (room?.role === 'host' && etat === 'salon') {
    room.send({ t: 'salon', L: lobby, o: { mode: M.mode, nb: M.nb, but: M.but } });
    vueSalon();
  }
}
function vueSalon(o = M) {
  const hote = room.role === 'host',
    ul = el('ul', 'jliste');
  for (const q of lobby) {
    const li = el('li', '', q.nom + (q.id === moi ? ' (toi)' : ''));
    li.style.setProperty('--k', PERSOS[q.kind].e);
    li.append(
      el(
        'small',
        '',
        PERSOS[q.kind].n +
          (o.mode === 'equipes'
            ? ', équipe ' + (q.eq ? 'rouge' : 'bleue')
            : o.mode === 'cache'
              ? { cache: ', veut se cacher', cherche: ', veut chercher' }[q.role] || ''
              : ''),
      ),
    );
    ul.append(li);
  }
  const per = el('div', 'choix');
  for (const k of ORDRE) {
    const b = el('button', '', PERSOS[k].n);
    b.setAttribute('aria-pressed', k === M.perso);
    b.onclick = () => choisit(k);
    per.append(b);
  }
  const n = [el('div', 'code', room.code)];
  const lien = location.origin + location.pathname + '?salon=' + room.code;
  if (hote)
    n.push(
      bouton(
        'Copier le lien pour tes amis',
        async (e) => {
          try {
            if (TACT && navigator.share) await navigator.share({ title: 'Territoire', url: lien });
            else {
              await navigator.clipboard.writeText(lien);
              e.target.textContent = 'Lien copié';
            }
          } catch {}
        },
        'sec',
      ),
    );
  n.push(ul, el('p', 'note', 'Ton robot'), per);
  if (o.mode === 'equipes')
    n.push(
      bouton(
        "Changer d'équipe",
        () => {
          if (hote) {
            const q = lobby[0];
            q.eq = 1 - q.eq;
            envoieSalon();
          } else room.send({ t: 'eq' });
        },
        'sec',
      ),
    );
  if (hote)
    n.push(
      ...reglagesPartie(),
      bouton('Lancer la partie', () => {
        $('tiroir').hidden = true;
        surFerme = null;
        demarre();
      }),
    );
  else
    n.push(
      ...(o.mode === 'cache' ? [rangRole(majMoi)] : []),
      el('p', 'note', "L'hôte lance la partie quand tout le monde est prêt."),
    );
  const y = document.querySelector('.feuille').scrollTop;
  tiroir(hote ? 'Ton salon' : 'Salon', n, quitteSalon);
  document.querySelector('.feuille').scrollTop = y;
}
function parti(L) {
  if (room?.role === 'guest') {
    const j = etat;
    etat = 'menu';
    room.close();
    room = null;
    if (j === 'jeu') quitte();
    tiroir('Salon fermé', [el('p', '', "La connexion avec l'hôte est coupée.")]);
    return;
  }
  const q = lobby.find((q) => q.id === L.id);
  lobby = lobby.filter((q) => q.id !== L.id);
  if (S && L.id) {
    S.J.delete(L.id);
    room.send({ t: 'part', id: L.id });
    if (q) fil(q.nom + ' est parti');
  }
  envoieSalon();
}
let nid = 2;
const K5 = (n) => (PERSOS[n] && Object.hasOwn(PERSOS, n) ? n : 'karim'),
  num = (v) => (Number.isFinite(v) ? v : 0),
  rol = (r) => (r === 'cache' || r === 'cherche' ? r : 'hasard'),
  TOUCHES = ['n1', 'n2', 'ne', 'nt', 'np', 'ng'];
function recu(L, m) {
  if (room.role === 'host') {
    if (m.t === 'hi' && !L.id) {
      if (m.v !== PROTO) {
        room.send({ t: 'non', r: 'version' }, L);
        return;
      }
      if (lobby.length >= 8) {
        room.send({ t: 'non', r: 'plein' }, L);
        return;
      }
      L.id = nid++;
      const e = lobby.filter((q) => q.eq).length * 2 < lobby.length ? 1 : 0,
        q = { id: L.id, nom: cleanNom(m.nom), kind: K5(m.kind), eq: e, role: rol(m.role) };
      lobby.push(q);
      room.send({ t: 'toi', id: L.id }, L);
      if (S && etat === 'jeu') {
        const p = S.ajoute(q.id, q.kind, q.nom, { eq: S.mode === 'cache' ? 1 : q.eq, own: false, nv: 0 });
        room.send({ t: 'plus', j: jpack(p) });
        room.send(partie(), L);
        fil(q.nom + ' arrive');
      } else envoieSalon();
      return;
    }
    const q = lobby.find((q) => q.id === L.id);
    if (!q) return;
    if (m.t === 'moi') {
      q.nom = cleanNom(m.nom);
      q.kind = K5(m.kind);
      q.role = rol(m.role);
      envoieSalon();
    }
    if (m.t === 'eq') {
      q.eq = 1 - q.eq;
      envoieSalon();
    }
    if (m.t === 'i' && S) {
      const p = S.J.get(L.id);
      if (!p || !Array.isArray(m.p) || (m.nv | 0) !== (p.nv | 0)) return;
      if (p.sq && m.q <= p.sq && p.sq - m.q < 1000) return;
      p.sq = m.q;
      const a = m.p.map(num);
      if (p.mort) return;
      p.net = {
        x: a[0],
        y: a[1],
        z: a[2],
        vx: clamp(a[3], -40, 40),
        vy: clamp(a[4], -40, 40),
        vz: clamp(a[5], -40, 40),
        t: 0,
      };
      if (H(p.x - a[0], p.y - a[1], p.z - a[2]) > 3) {
        p.x = a[0];
        p.y = a[1];
        p.z = a[2];
      }
      p.vol = clamp(a[8], 0, 100);
      const i = p.inp;
      i.yaw = a[6];
      i.pitch = clamp(a[7], -1.55, 1.55);
      i.tir = !!(m.f & 1);
      p.ground = !!(m.f & 2);
      p.jet = !!(m.f & 4);
      i.pl = p.pl = !!(m.f & 8);
      i.mx = num(m.mx);
      i.mz = num(m.mz);
      TOUCHES.forEach((n, k) => {
        i[n] = num(m.n?.[k]);
      });
    }
    return;
  }
  if (m.t === 'toi') moi = m.id;
  else if (m.t === 'non') {
    const r = m.r;
    etat = 'menu';
    room.close();
    room = null;
    tiroir('Salon', [
      el(
        'p',
        '',
        r === 'plein'
          ? 'Ce salon est complet.'
          : "Vous n'avez pas la même version du jeu. Rechargez la page tous les deux.",
      ),
    ]);
  } else if (m.t === 'salon') {
    lobby = m.L;
    if (etat === 'jeu') {
      S = null;
      hud(false);
      relache();
    }
    etat = 'salon';
    vueSalon(m.o);
  } else if (m.t === 'go') {
    $('tiroir').hidden = true;
    surFerme = null;
    lance({ auth: false, mode: m.mode, but: m.but, duree: m.duree, t: m.T });
    for (const j of m.J) jdepack(j);
    m.piles.forEach((t, i) => {
      S.piles[i].t = t;
    });
    if (m.ter) S.ter = m.ter;
    debut();
  } else if (!S) return;
  else if (m.t === 'e') {
    for (const e of m.e) S.recoit(e);
  } else if (m.t === 'plus') {
    if (m.j[0] !== moi) {
      jdepack(m.j);
      fil(m.j[1] + ' arrive');
    }
  } else if (m.t === 'part') {
    const p = S.J.get(m.id);
    if (p) fil(p.nom + ' est parti');
    S.J.delete(m.id);
  } else if (m.t === 's') {
    if (S.sq && m.q <= S.sq) return;
    S.sq = m.q;
    if (Math.abs(S.t - m.T) > 0.4) S.t = m.T;
    for (const a of m.J) {
      const p = S.J.get(a[0]);
      if (!p) continue;
      p.k = a[13];
      p.d = a[14];
      p.jauge = a[10];
      if (!p.mort) p.hp = a[9];
      if (p.id === moi) {
        for (const [n, v] of [
          ['c1', a[11]],
          ['c2', a[12]],
        ])
          if (Math.abs(p[n] - v) > 0.5) p[n] = v;
        continue;
      }
      p.net = { x: a[1], y: a[2], z: a[3], vx: a[4], vy: a[5], vz: a[6], t: 0 };
      p.yawN = a[7];
      p.pitch = a[8];
      p.ground = !!(a[15] & 1);
      p.jet = !!(a[15] & 2);
      p.pl = !!(a[15] & 8);
      p.cf = a[15] & 4 ? 0.1 : -2;
      if (H(p.x - a[1], p.y - a[2], p.z - a[3]) > 4) {
        p.x = a[1];
        p.y = a[2];
        p.z = a[3];
      }
    }
  }
}
const jpack = (p) => [p.id, p.nom, p.kind, p.eq, p.x, p.y, p.z, p.hp, p.k, p.d, p.mort, p.nv | 0],
  jdepack = (j) => {
    const p = S.ajoute(j[0], K5(j[2]), cleanNom(j[1]), { eq: j[3] ? 1 : 0, own: j[0] === moi });
    S.pose(p, j[4], j[5], j[6]);
    p.hp = j[7];
    p.k = j[8];
    p.d = j[9];
    p.mort = j[10];
    p.nv = j[11];
    return p;
  };
const partie = () => ({
  t: 'go',
  mode: S.mode,
  but: S.but,
  duree: S.duree,
  T: S.t,
  J: [...S.J.values()].map(jpack),
  piles: S.piles.map((p) => p.t),
  ter: S.ter,
});
// ------------------------------------------------------------------ partie
const NOMS = ['Rivet', 'Boulon', 'Engrenage', 'Turbine', 'Clavette', 'Poulie', 'Cardan'];
function lance(o) {
  S = new Sim(o);
  setTimeout(() => S && R.prepare(new Set([...S.J.values()].map((p) => p.kind))), 400);
  S.moi = moi;
  tueur = null;
  cine = 0;
  finT = 0;
  $('fil').replaceChildren();
  $('tab').hidden = true;
  for (const r of R.rob.values()) R.s.remove(r.g);
  R.rob.clear();
}
function demarre() {
  const L = room ? lobby : [{ id: 1, nom: cleanNom(M.nom || 'Toi'), kind: M.perso, eq: 0, role: M.role }],
    cc = M.mode === 'cache';
  moi = 1;
  lance({ auth: true, mode: M.mode, but: M.but });
  const reste = ORDRE.filter((k) => !L.some((q) => q.kind === k)),
    nb = Math.min(Math.max(M.nb, L.length > 1 ? 0 : 1), 8 - L.length),
    n = L.length + nb;
  // cache-cache : un chercheur pour quatre robots, en suivant les envies puis au hasard
  const env = cc
    ? [...L.map((q) => q.role), ...Array(nb).fill('hasard')]
        .map((r, i) => [(r === 'cherche' ? 0 : r === 'cache' ? 2 : 1) + Math.random() * 0.9, i])
        .sort((a, b) => a[0] - b[0])
        .slice(0, Math.max(1, Math.round(n / 4)))
        .map((q) => q[1])
    : [];
  L.forEach((q, i) => S.ajoute(q.id, q.kind, q.nom, { eq: cc ? +env.includes(i) : q.eq, own: q.id === 1, nv: 0 }));
  for (let i = 0; i < nb; i++) {
    const a = [0, 0];
    for (const p of S.J.values()) a[p.eq]++;
    S.ajoute(
      100 + i,
      reste.length ? reste.splice((Math.random() * reste.length) | 0, 1)[0] : ORDRE[(Math.random() * ORDRE.length) | 0],
      NOMS[i],
      { eq: cc ? +env.includes(L.length + i) : a[1] < a[0] ? 1 : 0, bot: new Bot(M.niv) },
    );
  }
  room?.send(partie());
  debut();
}
function debut() {
  etat = 'jeu';
  pauseOn = false;
  A.reveille();
  $('menu').hidden = true;
  hud(true);
  const p = S.J.get(moi);
  Object.assign(E, videEntree(), { yaw: p.yaw });
  p.inp = E;
  for (const n in p.vu) p.vu[n] = 0;
  document.documentElement.style.setProperty('--e', PERSOS[p.kind].e);
  outils();
  capture();
  if (TACT) {
    const d = document.documentElement;
    if (d.requestFullscreen && !document.fullscreenElement)
      d.requestFullscreen()
        .then(() => bloque(M.orient || 'auto'))
        .catch(() => {});
  }
  if (navigator.wakeLock) navigator.wakeLock.request('screen').catch(() => {});
}
/** noms des techniques à l'écran ; au cache-cache elles dépendent du rôle */
function outils() {
  const p = S.J.get(moi),
    P = PERSOS[p.kind],
    cc = S.mode === 'cache',
    n1 = cc ? (p.eq ? 'Sonar' : 'Leurre') : P.a1.n;
  document.body.classList.toggle('cc', cc);
  document.body.classList.toggle('chercheur', cc && !!p.eq);
  for (const [i, n, k] of [
    ['t1', n1, 'Clic droit'],
    ['t2', P.a2.n, 'E'],
  ]) {
    $(i)
      .querySelector('.case')
      .replaceChildren(icone(i === 't2' ? P.a2.i : cc ? (p.eq ? 'sonar' : 'leurre') : P.a1.i));
    $(i).querySelector('span').textContent = n;
    $(i).querySelector('kbd').textContent = k;
  }
  $('b1').ariaLabel = n1;
  $('b2').ariaLabel = P.a2.n;
  $('b1').replaceChildren(icone(cc ? (p.eq ? 'sonar' : 'leurre') : P.a1.i), el('i', 'cd'));
  $('b2').replaceChildren(icone(P.a2.i), el('i', 'cd'));
}
function hud(on) {
  if (!on) $('noir').hidden = true;
  $('hud').hidden = !on;
  $('tact').hidden = !(on && TACT);
  document.body.classList.toggle('jeu', on);
}
function quitte() {
  S = null;
  hud(false);
  relache();
  A.espace(false);
  A.lent(1);
  for (const i of [...(A.J || new Map()).keys()]) A.jet(i, false);
  A.silence();
  room?.close();
  room = null;
  etat = 'menu';
  $('menu').hidden = false;
  fiche();
}
function retour() {
  if (!S) return;
  if (room) {
    if (room.role === 'host') {
      S = null;
      hud(false);
      relache();
      etat = 'salon';
      $('menu').hidden = false;
      envoieSalon();
    } else {
      S = null;
      hud(false);
      relache();
      $('menu').hidden = false;
      etat = 'salon';
      vueSalon();
    }
  } else quitte();
}
// ------------------------------------------------------------------ commandes
const E = videEntree(),
  T = {};
const sens = () => (0.0021 * M.sens) / 100;
function capture() {
  if (!TACT && etat === 'jeu' && !Q.has('bot'))
    $('c')
      .requestPointerLock?.()
      ?.catch?.(() => {});
}
function relache() {
  if (document.pointerLockElement) document.exitPointerLock();
}
const regarde = (dx, dy, k) => {
  E.yaw -= dx * k;
  E.pitch = clamp(E.pitch - dy * k, -1.5, 1.5);
};
addEventListener('mousemove', (e) => {
  if (document.pointerLockElement && etat === 'jeu')
    regarde(clamp(e.movementX, -300, 300), clamp(e.movementY, -300, 300), sens() * (R.cam.fov / 78));
});
let verrou = false;
document.addEventListener('pointerlockchange', () => {
  const l = !!document.pointerLockElement;
  if (!l && verrou && etat === 'jeu' && !finT) {
    E.tir = E.saut = false;
    pause();
  }
  verrou = l;
});
const appuieTir = () => {
  E.tir = true;
  const p = S?.J.get(moi);
  if (p?.kind === 'piston' && p.coupT > 0.38 && p.coupT < 0.56) E.np++;
};
addEventListener('mousedown', (e) => {
  if (TACT || etat !== 'jeu' || pauseOn || finT) return;
  if (!document.pointerLockElement) {
    if (e.target === $('c') || $('hud').contains(e.target)) capture();
    return;
  }
  if (e.button === 0) appuieTir();
  if (e.button === 2) E.n1++;
});
addEventListener('mouseup', (e) => {
  if (!TACT && e.button === 0) E.tir = false;
});
addEventListener('contextmenu', (e) => e.preventDefault());
addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return;
  if (e.code === 'Escape' && !$('tiroir').hidden) return ferme();
  if (etat !== 'jeu') return;
  if (e.code === 'Tab' || e.code === 'Space') e.preventDefault();
  if (e.repeat || pauseOn) return;
  T[e.code] = 1;
  if (e.code === 'Space') E.saut = true;
  if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') E.ne++;
  if (e.code === 'KeyQ' && 0) E.n1++;
  if (e.code === 'KeyE') E.n2++;
  if (e.code === 'KeyR') E.nt++;
  if (e.code === 'KeyF') E.n1++;
  if (e.code === 'KeyC') E.pl = !E.pl;
  if (e.code === 'KeyG') E.ng++;
  if (e.code === 'Tab') tab = true;
  if (e.code === 'Escape') pause();
});
addEventListener('keyup', (e) => {
  T[e.code] = 0;
  if (e.code === 'Space') E.saut = false;
  if (e.code === 'Tab') tab = false;
});
addEventListener('blur', () => {
  for (const k in T) T[k] = 0;
  E.saut = E.tir = false;
});
// tactile
const ICO = {
  bt: '<circle cx="50" cy="50" r="30"/><path d="M50 4v24M50 72v24M4 50h24M72 50h24"/>',
  bs: '<path d="M22 62 50 34l28 28M50 34v54"/>',
  be: '<path d="m18 26 24 24-24 24M52 26l24 24-24 24"/>',
  bc: '<path d="m26 14 24 22 24-22M26 86l24-22 24 22"/>',
  bg: '<path d="M36 88V54L20 38M36 54l18-16M66 26q10 10 0 24M80 16q18 20 0 44"/>',
};
for (const i in ICO) $(i).innerHTML = `<svg viewBox="0 0 100 100">${ICO[i]}</svg>`;
$('b3').append(el('i', 'j'), el('em', '', 'Territoire'));
const D = new Map(),
  st = $('stick');
let stX = 0,
  stY = 0;
const doigt = (n, d, m, u) => {
  n.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && !Q.has('tact')) return;
    e.preventDefault();
    try {
      n.setPointerCapture(e.pointerId);
    } catch {}
    const [x, y] = doigtEn(e);
    D.set(e.pointerId, { x, y });
    d?.(x, y);
  });
  n.addEventListener('pointermove', (e) => {
    const q = D.get(e.pointerId);
    if (!q) return;
    const [x, y] = doigtEn(e);
    m?.(x - q.x, y - q.y, x, y);
    q.x = x;
    q.y = y;
  });
  const f = (e) => {
    if (D.delete(e.pointerId)) u?.(e);
  };
  n.addEventListener('pointerup', f);
  n.addEventListener('pointercancel', f);
};
const st1 = (x, y) => {
  let dx = x - stX,
    dy = y - stY;
  const l = H(dx, dy),
    m = 56;
  if (l > m) {
    stX += dx * (1 - m / l);
    stY += dy * (1 - m / l);
    dx *= m / l;
    dy *= m / l;
  }
  st.style.left = stX + 'px';
  st.style.top = stY + 'px';
  st.firstChild.style.transform = `translate(${dx}px,${dy}px)`;
  const k = l < 7 ? 0 : 1;
  E.tx = (dx / m) * k;
  E.tz = (dy / m) * k;
};
doigt(
  $('zg'),
  (x, y) => {
    stX = x;
    stY = y;
    st1(x, y);
  },
  (dx, dy, x, y) => st1(x, y),
  () => {
    E.tx = E.tz = 0;
    st.firstChild.style.transform = '';
    st.style.left = st.style.top = '';
  },
);
const vt = (x, y) => {
  const l = H(x, y);
  regarde(x, y, ((0.0052 * M.sens) / 100) * (visee ? 0.62 : 1) * (1 + Math.min(1, l / 28)));
  actif = 0.25;
};
let visee = null,
  actif = 0;
doigt($('zd'), null, vt);
const bt = (i, d, u, m) =>
  doigt(
    $(i),
    (e) => {
      $(i).classList.add('on');
      d();
    },
    m ? vt : null,
    () => {
      $(i).classList.remove('on');
      u?.();
    },
  );
bt(
  'bt',
  appuieTir,
  () => {
    E.tir = false;
  },
  true,
);
bt(
  'bs',
  () => {
    E.saut = true;
  },
  () => {
    E.saut = false;
  },
  true,
);
bt('be', () => E.ne++, null, true);
bt('b1', () => E.n1++, null, true);
bt('b2', () => E.n2++, null, true);
bt('b3', () => E.nt++, null, true);
bt(
  'bc',
  () => {
    E.pl = !E.pl;
  },
  null,
  true,
);
bt('bg', () => E.ng++);
const vibre = (n) => {
  if (TACT && M.vibre) navigator.vibrate?.(n);
};
function entree(dt) {
  const p = S.J.get(moi);
  if (!p) return;
  if (pauseOn) {
    E.mx = E.mz = 0;
    E.tir = E.saut = false;
    return;
  }
  if (TACT) {
    E.mx = E.tx || 0;
    E.mz = E.tz || 0;
  } else if (!Q.has('bot')) {
    E.mx = (T.KeyD || T.ArrowRight ? 1 : 0) - (T.KeyA || T.ArrowLeft ? 1 : 0);
    E.mz = (T.KeyS || T.ArrowDown ? 1 : 0) - (T.KeyW || T.ArrowUp ? 1 : 0);
  }
  // aide à la visée : ralentit et accompagne près d'une cible, sur écran tactile
  visee = null;
  $('bc').classList.toggle('act', !!p.pl);
  if (S.mode === 'cache') return;
  let bs = 0.13;
  for (const q of S.J.values())
    if (S.ennemi(p, q) && !q.mort) {
      const dx = q.x - p.x,
        dy = q.y + mi(q) - p.y - yeux(p),
        dz = q.z - p.z,
        l = H(dx, dy, dz),
        a = Math.atan2(-dx, -dz) - E.yaw,
        b = Math.atan2(dy, H(dx, dz)) - E.pitch,
        da = Math.atan2(Math.sin(a), Math.cos(a)),
        w = H(da, b);
      if (w < bs * (1 + 2 / l) && l < 26 && voit(p, q, 1.3)) {
        bs = w;
        visee = { da, b, w, l };
      }
    }
  actif -= dt;
  if (TACT && visee && (E.tir || actif > 0 || H(E.mx, E.mz) > 0.2)) {
    const k = Math.min(1, dt * (E.tir ? 5 : 2.6));
    E.yaw += visee.da * k;
    E.pitch += visee.b * k;
  }
}
const R1 = (a, b) => a + Math.random() * (b - a),
  gagne = (p) =>
    S.mode === 'cache'
      ? S.gagnant
        ? p.role === 1
        : !p.eq
      : S.mode === 'equipes'
        ? p.eq === S.gagnant
        : p.id === S.gagnant;
// ------------------------------------------------------------------ réactions : image, son, affichage
const nomDe = (i) => S.J.get(i)?.nom || '?';
const VERBE = {
  eclat: 'aux éclats',
  carreau: 'au carreau',
  entaille: "d'une entaille",
  rivet: 'aux rivets',
  poing: 'au poing',
  parfait: 'par une Frappe parfaite',
  zenith: 'avec Zénith',
  puits: "dans l'Attraction",
  repulsion: 'par Répulsion',
  volee: 'sous une Volée',
  grille: 'par Quadrillage',
  coupe: "d'une Coupe nette",
  poles: 'entre deux pôles',
  grappin: 'au grappin',
  onde: "par l'Onde de choc",
  choc: 'au choc des territoires',
  glacon: 'aux glaçons',
  arc: "d'un arc électrique",
  bille: 'à la bille',
  blizzard: 'dans le Blizzard',
  foudre: 'par la Foudre',
  armure: "par l'Armure de glace",
  bond: "d'un Bond écrasant",
  tremplin: 'au Tremplin',
  symbole: 'avec les maths',
  pixel: 'aux pixels',
  voiture: 'en Voiture-fusée',
  coeur: "d'un cœur",
  expo: "par l'Exponentielle",
  spirale: "avec le Nombre d'or",
  battement: "d'un Battement",
};
function fil(t, m) {
  const p = el('p', m ? 'm' : '', t);
  $('fil').append(p);
  while ($('fil').children.length > (TACT ? 3 : 5)) $('fil').firstChild.remove();
  setTimeout(() => p.remove(), 5000);
}
const nbs = [];
function nombre(x, y, z, d, f) {
  let n = nbs.find((n) => n.t <= 0);
  if (!n) {
    if (nbs.length > 24) return;
    n = { e: el('span') };
    $('nombres').append(n.e);
    nbs.push(n);
  }
  Object.assign(n, { x: x + (Math.random() - 0.5) * 0.5, y: y + 0.7, z, t: f === 'ping' ? 1.8 : 0.8 });
  n.e.textContent = f === 'ping' ? d : Math.round(d);
  n.e.className = f === 'ping' ? 'ping' : f ? 'f' : '';
  n.e.style.display = '';
}
/** titre du territoire : lettres qui arrivent une à une, écriture d'origine en grand derrière */
function titreAnime(q) {
  const s = $('titre').querySelector('strong');
  let i = 0;
  s.setAttribute('aria-label', q.n);
  s.replaceChildren(
    ...q.n.split(' ').flatMap((w) => {
      const b = el('span', 'mot');
      for (const c of w) {
        const l = el('span', '', c);
        l.style.animationDelay = (i++ * 0.028).toFixed(3) + 's';
        b.append(l);
      }
      return [b, ' '];
    }),
  );
  natif($('titre').querySelector('i'), q);
  natif($('titre').querySelector('.fond'), q, 1).style.setProperty('--n', q.ar ? q.jp.length * 0.5 : q.jp.length);
}
/** ouverture d'un territoire : énergie qui se rassemble, colonne, dôme et ondes, avec les objets propres à chacun */
function ouvreTer(X, f, k, e) {
  const p = S?.J.get(f.id) || f,
    y = f.y;
  for (let i = 0; i < 70 * R.q.dens; i++) {
    const a = Math.random() * 6.283,
      r = 3 + Math.random() * 5,
      h = Math.random() * 4;
    X.add.met(
      f.x + Math.cos(a) * r,
      y + h,
      f.z + Math.sin(a) * r,
      -Math.cos(a) * r * 3.2 - Math.sin(a) * 6,
      (1 - h) * 2.4,
      -Math.sin(a) * r * 3.2 + Math.cos(a) * 6,
      { k: 1, r: 0.05, vie: 0.38, c: new THREE.Color(e).toArray().map((q) => q * 1.7), f: 0 },
    );
  }
  X.colonne(f.x, y, f.z, 1.5, 18, e, 1.5, { i: 2.4 });
  X.spirale(f.x, y, f.z, 6, e, 1.1, { i: 2 });
  X.dome(f.x, y + 0.5, f.z, 14, e, 1.3, { i: 0.9 });
  for (const [t, r] of [
    [0.02, 7],
    [0.3, 11],
    [0.55, 15],
  ])
    X.tm.push({ t, f: () => X.onde(f.x, y, f.z, r, e, 0.8, 3) });
  const O = { dylan: ['signe', '#d6ff7a'], vatsan: ['cube', '#38e1ff'], lucas: ['coeur', '#ffffff'] }[k] || ['tole', e];
  X.tm.push({
    t: 0.32,
    f: () =>
      X.lance(() => (O[0] === 'signe' ? 'signe' + ((Math.random() * 8) | 0) : O[0]), p.x, y + 0.6, p.z, 34, 11, {
        haut: 11,
        p: (i) => ({
          s: O[0] === 'cube' || O[0] === 'tole' ? 0.08 + Math.random() * 0.14 : 0.16 + Math.random() * 0.3,
          vie: 1 + Math.random(),
          g: 6,
          c: O[0] === 'cube' && i % 2 ? '#ff7a2a' : O[1],
          ...(O[0] === 'coeur' ? { wx: 0, wz: 0 } : {}),
        }),
      }),
  });
}
let tq = 0,
  al = 0;
const alerte = (t, d = 1.6) => {
  $('alerte').textContent = t;
  al = d;
};
function reagit(f) {
  const me = S.J.get(moi),
    X = R.fx,
    P = S.J.get(f.id),
    k = P?.kind,
    e = k && PERSOS[k].e,
    m = f.id === moi;
  if (f.t === 'act' && f.a === 'leurre') {
    if (m) {
      A.grain(0.25, null, 'blanc', 0.1, 2600);
      alerte('Leurre lancé', 1);
    }
    A.bip(f.q);
    X.gerbe(f.q.x, f.q.y + 0.1, f.q.z, 5, [0.9, 0.8, 0.5], 3);
    return;
  }
  if (f.t === 'act') {
    const [dx, dy, dz] = dir(P.yaw, P.pitch),
      vx = P.x + dx * 0.9,
      vy = P.y + 1.3 + dy * 0.9,
      vz = P.z + dz * 0.9;
    if (f.a === 'tir') {
      A.tir(k, m ? null : P, m);
      if (m) {
        R.recul = Math.min(1.4, R.recul + (k === 'sied' ? 0.9 : k === 'lame' || k === 'piston' ? 0.5 : 0.38));
        vibre(8);
      } else if (k !== 'piston') X.lueur(vx, vy, vz, 0.3, e, 0.07, 3);
      X.flash(vx, vy, vz, 2.4, e, 0.9, 0.07);
      return;
    }
    A.tech(f.a, P, m);
    if (m) {
      R.secoue(f.a === 'esquive' ? 0.1 : 0.35);
      vibre(18);
    }
    if (f.a === 'parfait' && m) R.ab = 1;
    if (f.a === 'attraction' && f.q) X.dome(f.q.x, f.q.y + 0.6, f.q.z, 5.2, e, 0.6);
    if (f.a === 'spirale') {
      const y = solSous(P.x, P.z, P.y + 0.3)[0];
      X.spirale(P.x, y, P.z, 8, '#ffc24a', 0.95, { i: 3 });
      X.spirale(P.x, y + 0.9, P.z, 6, '#b9f73e', 0.7, { i: 2 });
      X.onde(P.x, y, P.z, 7, '#ffc24a', 0.55);
      X.flash(P.x, P.y + 1.2, P.z, 8, '#ffc24a', 3, 0.35);
      for (let i = 0; i < 70 * R.q.dens; i++) {
        const u = i / (70 * R.q.dens),
          a = u * 15,
          r = 0.5 * Math.exp(0.17 * a);
        X.add.met(
          P.x + Math.cos(a) * r * 0.55,
          y + 0.3 + u * 1.2,
          P.z + Math.sin(a) * r * 0.55,
          -Math.sin(a) * 13 + Math.cos(a) * 6,
          1.5,
          Math.cos(a) * 13 + Math.sin(a) * 6,
          { k: 1, r: 0.05, vie: 0.35 + u * 0.35, c: i % 3 ? [2.8, 1.8, 0.4] : [1.2, 2.4, 0.4], f: 1.5 },
        );
      }
      X.lance(() => 'signe' + ((Math.random() * 8) | 0), P.x, P.y + 1, P.z, 8, 9, {
        haut: 4,
        etale: 1.6,
        p: { s: 0.13, vie: 0.8, c: '#ffd98a' },
      });
    }
    if (f.a === 'construit') {
      const q = S.murs.at(-1);
      if (q) {
        X.onde(q.cx, q.y0, q.cz, 3.4, '#38e1ff', 0.45);
        X.lance('cube', q.cx, q.y0 + 0.3, q.cz, 16, 4, {
          etale: 1.8,
          haut: 9,
          p: () => ({ s: 0.06 + Math.random() * 0.1, vie: 0.7, c: Math.random() < 0.5 ? '#38e1ff' : '#ff7a2a' }),
        });
      }
      X.colonne(P.x, P.y, P.z, 0.8, 5, '#38e1ff', 0.5);
      X.onde(P.x, P.y, P.z, 2.6, '#ff7a2a', 0.4);
      if (m) R.pli = 0.5;
    }
    if (f.a === 'voiture') {
      X.lueur(vx, vy, vz, 1.2, '#ff7a2a', 0.2, 3);
      X.anneau(vx, vy, vz, 2, '#38e1ff', 0.3, 2.4);
      if (m) R.recul = 1.3;
    }
    if (f.a === 'zenith' || f.a === 'armure') X.dome(P.x, P.y + 0.9, P.z, f.a === 'armure' ? 1.9 : 3.4, e, 0.5);
    if (f.a === 'repulsion' || f.a === 'onde') {
      const y = solSous(P.x, P.z, P.y + 0.3)[0];
      X.onde(P.x, y, P.z, f.r * 1.25, e, 0.6, 3);
      if (f.a === 'repulsion') X.dome(P.x, P.y + 0.9, P.z, f.r, e, 0.42);
      else X.lance('tole', P.x, y + 0.2, P.z, 10, 7, { p: { s: 0.11, c: '#b9a68a' } });
      X.anneau(P.x, P.y + 0.9, P.z, f.r, e, 0.4, 2);
      X.flash(P.x, P.y + 1.2, P.z, 8, e, 3, 0.3);
      for (let i = 0; i < 40 * R.q.dens; i++) {
        const a = Math.random() * 6.283;
        X.add.met(
          P.x + Math.cos(a),
          y + 0.15 + Math.random() * (f.a === 'onde' ? 0.3 : 1.6),
          P.z + Math.sin(a),
          Math.cos(a) * 24,
          f.a === 'onde' ? 2 : 0,
          Math.sin(a) * 24,
          { k: 1, r: 0.035, vie: 0.35, c: new THREE.Color(e).toArray().map((q) => q * 2.6), f: 4 },
        );
      }
      X.fumee(P.x, y + 0.2, P.z, 10, [0.6, 0.58, 0.52], 1, 6, 0.8, 0.3);
      if (f.a === 'onde')
        for (let i = 0; i < 6; i++) {
          const a = i * 1.047 + Math.random();
          X.marque(P.x + Math.cos(a) * 1.4, y, P.z + Math.sin(a) * 1.4, 0, 1, 0, 1.1, 1, a, R.t);
        }
    }
    if (f.a === 'arcsaut') {
      const c = [3, 2.7, 1];
      X.eclair([f.de.x, f.de.y + 0.9, f.de.z], [P.x, P.y + 0.9, P.z], c, 0.06, 0.25);
      X.lueur(f.de.x, f.de.y + 0.9, f.de.z, 1.3, e, 0.2);
      X.gerbe(P.x, P.y + 0.9, P.z, 16, [1, 0.9, 0.4], 8);
      if (m) {
        R.ab = 0.8;
        R.yl = undefined;
      }
    }
    if (f.a === 'armure') {
      X.anneau(P.x, P.y + 0.9, P.z, 1.6, e, 0.3, 2.4);
      X.gerbe(P.x, P.y + 1, P.z, 18, [0.6, 0.95, 1], 5);
      X.fumee(P.x, P.y + 0.4, P.z, 6, [0.8, 0.93, 1], 0.9, 2, 0.8, 0.3);
    }
    if (f.a === 'bond') {
      X.anneau(P.x, P.y + 0.2, P.z, 1.8, e, 0.3, 2);
      X.fumee(P.x, P.y + 0.1, P.z, 6, [0.6, 0.58, 0.52], 0.7, 3);
      if (m) R.pli = 0.5;
    }
    if (f.a === 'sonar') {
      for (let i = 1; i <= 3; i++) X.anneau(P.x, P.y + 0.9, P.z, (f.r * i) / 3, '#ffd9a0', 0.3 + i * 0.18, 1.4);
    }
    if (f.a === 'zenith') {
      X.flash(vx, vy, vz, 8, '#35f0a4', 2, 0.35);
      X.anneau(vx, vy, vz, 3, '#d8a43a', 0.3);
      if (m) {
        R.ab = 1;
        R.secoue(0.7);
      }
    }
    if (f.a === 'attraction') X.lueur(vx, vy, vz, 0.7, e, 0.2);
    if (f.a === 'coupe') {
      for (let i = 0; i < 24 * R.q.dens; i++)
        X.add.met(
          P.x + Math.random() - 0.5,
          P.y + 0.4 + Math.random(),
          P.z + Math.random() - 0.5,
          dx * 45,
          dy * 45,
          dz * 45,
          { k: 1, r: 0.03, vie: 0.24, c: [3, 0.4, 0.5], f: 3 },
        );
      if (m) R.ab = 0.5;
    }
    if (f.a === 'boucliers') {
      const q = S.murs.at(-1);
      if (q) {
        X.fumee(q.cx, q.y0, q.cz, 10, [0.6, 0.58, 0.5], 0.8, 2.5);
      }
    }
  } else if (f.t === 'impact') {
    X.impact(f, R.t);
    A.impact(f);
  } else if (f.t === 'bat') {
    const y = solSous(P.x, P.z, P.y + 0.3)[0];
    A.coeur(m ? 0.9 : 0.8, m ? null : P);
    X.onde(P.x, y, P.z, 6, '#ff4f86', 0.5, 3);
    X.dome(P.x, P.y + 0.9, P.z, 5.2, '#ff4f86', 0.4);
    X.flash(P.x, P.y + 1.2, P.z, 7, '#ff4f86', 2.6, 0.3);
    X.lance('coeur', P.x, P.y + 1, P.z, 14, 9, {
      haut: 3,
      p: () => ({ s: 0.09 + Math.random() * 0.12, vie: 0.7, g: 3, wx: 0, wz: 0 }),
    });
    if (m) {
      R.secoue(0.25);
      vibre([30, 60, 25]);
    }
  } else if (f.t === 'soin') {
    for (let i = 0; i < 6; i++)
      X.deb.met(
        'coeur',
        f.x + (Math.random() - 0.5),
        f.y + 0.4 + Math.random(),
        f.z + (Math.random() - 0.5),
        0,
        2.4,
        0,
        { s: 0.11, vie: 0.9, g: -1, wx: 0, wz: 0, c: '#ffd0dc' },
      );
  } else if (f.t === 'boum') {
    A.corps(1.1, f, 130, 22, 0.6);
    A.joue('metalL', 0.9, f, 0.6);
    A.joue('porte', 0.7, f, 0.8);
    A.souffle(1, f, 3800, 90, 0.7, 0.5, 'lowpass');
    X.flash(f.x, f.y + 0.3, f.z, 10, '#ff9a3a', 5, 0.35);
    X.dome(f.x, f.y, f.z, 3.6, '#ff7a2a', 0.45);
    X.onde(f.x, solSous(f.x, f.z, f.y + 0.3)[0], f.z, 5, '#ff7a2a', 0.5);
    X.gerbe(f.x, f.y, f.z, 44, [1, 0.55, 0.15], 15);
    X.fumee(f.x, f.y, f.z, 14, [0.16, 0.15, 0.17], 1.7, 4, 1.3, 0.55);
    X.lance('tole', f.x, f.y + 0.2, f.z, 14, 9, {
      p: () => ({ s: 0.1 + Math.random() * 0.16, c: Math.random() < 0.5 ? '#4a6bff' : '#ff8a3a' }),
    });
    if (me) R.secoue(Math.max(0, 0.7 - H(f.x - me.x, f.z - me.z) * 0.06));
  } else if (f.t === 'saut') {
    if (m) A.pas(P.sur, P, true);
  } else if (f.t === 'atterrit') {
    A.joue(f.m === 'tissu' || f.m === 'tapis' ? 'mou' : 'metalM', Math.min(0.7, f.f * 0.04), m ? null : f, 0.8);
    X.fumee(f.x, f.y + 0.1, f.z, 3, [0.6, 0.58, 0.54], 0.5, 1.6, 0.6, 0.25);
    if (m) {
      R.pli = Math.min(0.8, f.f * 0.045);
    }
  } else if (f.t === 'hit') {
    const dm = f.de === moi && !m;
    A.touche(f, m, dm);
    X.gerbe(f.x, f.y, f.z, f.fort ? 18 : 6, [1, 0.7, 0.35], f.fort ? 10 : 6);
    if (dm) {
      tq = 1;
      $('touche').className = '';
      nombre(f.x, f.y, f.z, f.d, f.fort);
      if (f.fort) vibre(25);
    }
    if (m) {
      R.secoue(Math.min(0.6, f.d * 0.03));
      vibre(Math.min(40, f.d * 2));
      const q = S.J.get(f.de);
      if (q && q !== P) {
        const i = el('i');
        const a = Math.atan2(-(q.x - P.x), -(q.z - P.z)) - E.yaw;
        i.style.transform = `rotate(${-a}rad)`;
        i.animate([{ opacity: 1 }, { opacity: 0 }], 900).onfinish = () => i.remove();
        $('dirs').append(i);
      }
    }
    if (f.src === 'parfait') {
      X.flash(f.x, f.y, f.z, 8, '#ffd24a', 4, 0.25);
      X.anneau(f.x, f.y, f.z, 2.6, '#ffd24a', 0.3, 3);
      for (let i = 0; i < 26 * R.q.dens; i++) {
        const a = Math.random() * 6.28,
          b = Math.random() * 6.28;
        X[i % 3 ? 'add' : 'nor'].met(f.x, f.y, f.z, Math.cos(a) * 16, Math.sin(b) * 12, Math.sin(a) * 16, {
          k: 1,
          r: 0.07,
          vie: 0.35,
          c: i % 3 ? [4, 2.2, 0.3] : [0.01, 0.01, 0.01],
          f: 3,
        });
      }
    }
    if (f.src === 'choc') R.secoue(1);
  } else if (f.t === 'mort') {
    A.mort(f);
    X.gerbe(f.x, f.y + 1, f.z, 40, [1, 0.6, 0.25], 12);
    X.fumee(f.x, f.y + 0.8, f.z, 14, [0.12, 0.12, 0.13], 1.3, 3, 1.4, 0.6);
    X.flash(f.x, f.y + 1, f.z, 8, '#ffb060', 4, 0.35);
    X.anneau(f.x, f.y + 1, f.z, 2.6, '#ffb060', 0.35, 2);
    X.onde(f.x, solSous(f.x, f.z, f.y + 0.3)[0], f.z, 4.2, e, 0.6);
    X.colonne(f.x, f.y, f.z, 0.9, 7, e, 0.8);
    X.dome(f.x, f.y + 0.9, f.z, 2.4, '#ffb060', 0.35);
    X.lance('tole', f.x, f.y + 0.9, f.z, 12, 7, {
      p: () => ({ s: 0.07 + Math.random() * 0.13, vie: 1.2, c: PERSOS[k].c.base }),
    });
    const v = VERBE[f.src] || (f.src?.[0] === 'T' ? 'dans son territoire' : '');
    fil(
      f.de === f.id || !S.J.has(f.de) ? nomDe(f.id) + ' est en pièces' : `${nomDe(f.de)} démonte ${nomDe(f.id)} ${v}`,
      m || f.de === moi,
    );
    if (f.de === moi && !m) {
      tq = 1.6;
      $('touche').className = 'k';
      vibre([20, 30, 50]);
    }
    if (m) {
      tueur = f.de;
      R.secoue(1);
      vibre(120);
      E.tir = false;
    }
  } else if (f.t === 'nait') {
    X.anneau(f.x, f.y + 0.2, f.z, 2, e, 0.5, 2);
    X.lueur(f.x, f.y + 1, f.z, 1.6, e, 0.3, 2);
    X.colonne(f.x, f.y, f.z, 1, 12, e, 0.9, { i: 2.2 });
    X.onde(f.x, f.y, f.z, 3, e, 0.6);
    if (P) P.nait = 0.45;
    if (P) P.nv = (P.nv | 0) + 1;
    if (m) {
      E.yaw = P.yaw;
      E.pitch = 0;
      tueur = null;
      P.inp = E;
      R.yl = undefined;
    }
  } else if (f.t === 'zonehit') {
    X.zoneHit(f.z, S, R.t);
    A.zone(f.z);
    if (['presse', 'grille'].includes(f.z.y0) && me) R.secoue(Math.max(0, 0.5 - H(f.z.x - me.x, f.z.z - me.z) * 0.05));
  } else if (f.t === 'zone') {
    if (f.z.y0 === 'coupe' && me)
      alerte(
        S.ennemi(S.J.get(f.z.id) || me, me) ? (f.z.bas ? 'Coupe basse : saute !' : 'Coupe haute : reste au sol !') : '',
        0.9,
      );
    if (f.z.y0 === 'bascule' && S.ennemi(S.J.get(f.z.id) || me, me)) alerte('Bascule : esquive !', 0.8);
    if (f.z.ter && S.ennemi(S.J.get(f.z.id) || me, me)) {
      const a = {
        courbe: COURBES[f.z.f]?.[0] + '. Écarte-toi !',
        ballon: 'Sors de la piste !',
        royaume: f.z.c ? 'Sous le drapeau du Pakistan !' : "Sous le drapeau de l'Algérie !",
        fige: 'Bouge !',
        cage: 'Cours dans le cercle clair !',
        vague: 'Saute par-dessus !',
      }[f.z.y0];
      if (a) alerte(a, f.z.y0 === 'royaume' ? 1.6 : 0.9);
    }
  } else if (f.t === 'arcs') {
    X.eclair(f.a, f.b, [3, 2.7, 1], 0.035, 0.16);
    A.grain(0.5, { x: f.b[0], y: f.b[1], z: f.b[2] }, 'cran', 0.16, 4600);
  } else if (f.t === 'rebond') {
    A.joue('mou', 0.22, f, R1(1.3, 2));
    X.lueur(f.x, f.y, f.z, 0.3, '#ff7fb6', 0.1, 2);
  } else if (f.t === 'tremp') {
    A.corps(0.7, f, 160, 640, 0.3, 'triangle', 0.3);
    A.joue('porte', 0.7, f, 1.6);
    X.anneau(f.x, f.y + 0.3, f.z, 2.2, '#ff7fb6', 0.3, 2.4);
    X.gerbe(f.x, f.y + 0.4, f.z, 16, [1, 0.5, 0.7], 9, { ny: 1 });
  } else if (f.t === 'brisarm') {
    A.joue('verreL', 1, m ? null : f, 0.8);
    A.joue('verre', 0.8, f, 0.7);
    A.grain(0.8, f, 'crepite', 0.4, 4800, { g: 12 });
    X.anneau(f.x, f.y + 0.9, f.z, 3.8, '#9ff2ff', 0.35, 2.6);
    X.flash(f.x, f.y + 1, f.z, 7, '#9ff2ff', 3, 0.25);
    X.gerbe(f.x, f.y + 0.9, f.z, 40, [0.6, 0.95, 1], 13);
    if (m) R.secoue(0.4);
  } else if (f.t === 'ecrase') {
    A.corps(1.1, f, 120, 24, 0.6);
    A.joue('planche', 0.9, f, 0.6);
    A.joue('porte', 0.8, f, 0.7);
    A.grain(0.8, f, 'brun', 0.5, 260, { g: 12 });
    X.anneau(f.x, f.y + 0.2, f.z, 4.4, '#ff7fb6', 0.4, 2.4);
    X.fumee(f.x, f.y + 0.2, f.z, 12, [0.6, 0.58, 0.52], 1.1, 5);
    X.gerbe(f.x, f.y + 0.2, f.z, 24, [1, 0.5, 0.7], 10, { ny: 0.4 });
    R.secoue(m ? 0.6 : 0.2);
    if (m) R.pli = 0.7;
  } else if (f.t === 'bip') {
    A.bip(f, f.s);
    if (f.s && me?.eq) nombre(f.x, f.y, f.z, '◉', 'ping');
    if (m && !f.s) alerte('Tu as fait du bruit', 1.3);
    if (m && f.s) alerte("Le sonar t'a repéré", 1.6);
  } else if (f.t === 'trouve') {
    fil(`${nomDe(f.de)} a trouvé ${nomDe(f.id)}`, m || f.de === moi);
    A.joue('metalL', 0.8, m || f.de === moi ? null : f, 0.9);
    A.grain(0.7, m ? null : f, 'metal', 0.5, 900, { g: 10 });
    X.flash(f.x, f.y + 0.8, f.z, 6, '#ffb45c', 3, 0.4);
    X.anneau(f.x, f.y + 0.8, f.z, 2.4, '#ffb45c', 0.5, 2.4);
    if (m) {
      outils();
      alerte('Trouvé ! Tu deviens chercheur', 2.6);
      R.secoue(0.6);
      vibre(120);
    }
    if (f.de === moi) {
      tq = 1.6;
      $('touche').className = 'k';
      vibre([20, 30, 50]);
    }
  } else if (f.t === 'ter') {
    A.territoire(f.kind);
    A.espace(true);
    const q = PERSOS[f.kind];
    $('titre').hidden = false;
    $('titre').style.setProperty('--kt', q.e);
    $('titre').querySelector('small').textContent = m
      ? 'Extension du territoire'
      : nomDe(f.id) + ' étend son territoire';
    titreAnime(q.ter);
    $('titre').querySelector('em').textContent = me && S.ennemi(P, me) ? q.ter.contre : '';
    R.titreT = 2.6;
    $('titre').classList.toggle('large', m);
    if (m) cine = 1;
    ouvreTer(X, f, f.kind, q.e);
    R.ab = 1.2;
    R.secoue(0.8);
    X.flash(f.x, f.y + 1.5, f.z, 9, q.e, 1.5, 0.7);
    X.anneau(f.x, f.y + 1, f.z, 12, q.e, 0.9, 2);
    vibre([40, 60, 120]);
  } else if (f.t === 'terfin') {
    A.espace(false);
    A.joue('verre', 1, null, 0.5);
    A.joue('verre', 0.8, null, 0.8);
    A.souffle(0.7, null, 4000, 200, 0.7, 0.6);
    R.secoue(0.6);
    if (f.choc) alerte(f.choc === 2 ? 'Choc des territoires : les deux se brisent' : 'Le territoire est brisé', 2);
  } else if (f.t === 'evite') {
    if (m) alerte('Esquivé', 0.7);
    if (P) X.lueur(P.x, P.y + 1, P.z, 1, '#ffffff', 0.15);
  } else if (f.t === 'pile') {
    const b = S.piles[f.i];
    A.joue('clic', 0.8, b, 0.8);
    A.souffle(0.4, b, 500, 3000, 0.4, 2);
    X.gerbe(b.x, b.y + 0.8, b.z, 14, [0.3, 1, 0.5], 5);
    if (m) vibre(20);
  } else if (f.t === 'colle') {
    A.joue('metalL', 0.6, f, 1.4);
    X.gerbe(f.x, f.y, f.z, 8, f.c ? [1, 0.2, 0.2] : [0.2, 0.4, 1], 5);
    if (f.id === moi) return;
  } else if (f.t === 'joint') {
    const [a, b] = [f.a, f.b],
      n = 24;
    for (let i = 0; i < n; i++) {
      const u = i / n,
        x = a[0] + (b[0] - a[0]) * u,
        y = a[1] + (b[1] - a[1]) * u,
        z = a[2] + (b[2] - a[2]) * u;
      X.lueur(x, y, z, 0.3, u < 0.5 ? '#2a6bff' : '#ff3b3b', 0.3);
      X.gerbe(x, y, z, 1, [0.8, 0.4, 1], 4);
    }
    const c = { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, z: (a[2] + b[2]) / 2 };
    X.flash(c.x, c.y, c.z, 8, '#b47bff', 3, 0.3);
    A.corps(1, c, 90, 420, 0.18, 'sawtooth', 0.8);
    A.joue('metalL', 1, c, 0.6);
    A.corps(0.9, c, 160, 26, 0.5);
  } else if (f.t === 'renvoi') {
    A.joue('plaqueP', 0.8, P, 1.8);
    A.corps(0.4, P, 500, 1600, 0.08, 'square', 0.5);
    X.lueur(P.x, P.y + 1.3, P.z, 1.2, '#b47bff', 0.15);
  } else if (f.t === 'fin') {
    finT = 0.01;
    $('noir').hidden = true;
    for (const p of S.J.values()) p.finA = gagne(p) ? 1 : -1;
    A.corps(1, null, 90, 26, 1.4);
    A.joue('metalL', 0.8, null, 0.5);
  }
}
// ------------------------------------------------------------------ affichage
let lent = 0;
const V3 = new THREE.Vector3();
function affiche(dt) {
  const p = S.J.get(moi);
  if (!p) return;
  const P = PERSOS[p.kind],
    tx = (i, t) => {
      const e = $(i);
      if (e.textContent !== t) e.textContent = t;
    };
  tx('pv', String(Math.ceil(p.hp)));
  const f = p.hp / p.max,
    v = document.querySelector('.vie');
  v.children[0].style.transform = v.children[1].style.transform = `scaleX(${f})`;
  v.classList.toggle('bas', f < 0.35);
  const w = document.querySelector('.vol');
  w.firstChild.style.transform = `scaleX(${p.vol / 100})`;
  w.classList.toggle('vide', p.vol < 28);
  for (const [i, b, c] of [
    ['t1', 'b1', p.c1],
    ['t2', 'b2', p.c2],
  ]) {
    const n = c > 0.05 ? (c < 1 ? c.toFixed(1) : String(Math.ceil(c))) : '';
    if (TACT) {
      const d = $(b).lastChild;
      if (d.textContent !== n) d.textContent = n;
      d.style.display = n ? '' : 'none';
    } else {
      const av = $(i).classList.contains('off');
      $(i).classList.toggle('off', !!n);
      if (av !== !!n) $(i).classList.toggle('pret', av);
      $(i).style.setProperty('--cd', Math.min(1, c / PERSOS[p.kind][i === 't1' ? 'a1' : 'a2'].cd).toFixed(3));
      const e = $(i).querySelector('b'),
        z = n;
      if (e.textContent !== z) e.textContent = z;
    }
  }
  const pl = p.jauge >= 100;
  $('t3').classList.toggle('plein', pl);
  $('ja').style.strokeDasharray = p.jauge + ' 100';
  const e3 = $('t3').querySelector('b'),
    z3 = pl ? 'R' : Math.floor(p.jauge) + ' %';
  if (e3.textContent !== z3) e3.textContent = z3;
  $('b3').classList.toggle('plein', pl);
  $('b3').firstChild.style.height = p.jauge + '%';
  $('viseur').classList.toggle('sur', !!visee && visee.w < 0.06);
  $('viseur').style.setProperty('--o', (R.recul * 9 + H(p.vx, p.vz) * 0.5).toFixed(1) + 'px');
  const ry = p.kind === 'piston' && p.coupT < 0.6;
  $('rythme').classList.toggle('on', ry);
  if (ry) {
    $('ry').setAttribute('r', 20 + Math.max(0, 0.46 - p.coupT) * 60);
    $('rythme').classList.toggle('bon', p.coupT > 0.38 && p.coupT < 0.56);
  }
  tq = Math.max(0, tq - dt * 4);
  $('touche').style.opacity = Math.min(1, tq);
  if (al > 0 && (al -= dt) <= 0) $('alerte').textContent = '';
  const cc = S.mode === 'cache';
  if (cc) {
    const r = Math.ceil(PREP - S.t),
      aveugle = S.prep && !!p.eq && !finT;
    $('noir').hidden = !aveugle;
    if (aveugle) tx('compte', String(r));
    if (al <= 0) tx('alerte', S.prep && !p.eq ? `Cache-toi : ${r} s` : '');
  } else if (al <= 0)
    tx(
      'alerte',
      p.mort
        ? ''
        : p.kind === 'karim' && p.t1 < 1.8 && p.c2 <= 0
          ? TACT
            ? 'Répulsion maintenant : Zénith !'
            : 'E maintenant : Zénith !'
          : pl && !S.ter
            ? TACT
              ? 'Ton territoire est prêt'
              : 'R : étends ton territoire'
            : '',
    );
  $('mortm').hidden = !p.mort || !!finT;
  if (p.mort) {
    const q = S.J.get(tueur);
    $('mortm').innerHTML = '';
    $('mortm').append(
      el('b', '', q && q !== p ? q.nom + " t'a démonté" : 'En pièces'),
      el('span', '', 'Remontage dans ' + Math.max(1, Math.ceil(p.mort)) + ' s'),
    );
  }
  R.titreT = (R.titreT || 0) - dt;
  if (R.titreT <= 0) $('titre').hidden = true;
  for (const n of nbs)
    if (n.t > 0) {
      n.t -= dt;
      n.y += dt * 1.1;
      V3.set(n.x, n.y, n.z).project(R.cam);
      if (n.t <= 0 || V3.z > 1) {
        n.e.style.display = 'none';
        if (n.t > 0) n.t = 0;
      } else {
        n.e.style.transform = `translate(${((V3.x + 1) / 2) * EC.w}px,${((1 - V3.y) / 2) * EC.h}px) translate(-50%,-50%)`;
        n.e.style.opacity = Math.min(1, n.t * 3);
      }
    }
  if ((lent -= dt) > 0) return;
  lent = 0.25;
  const r = Math.max(0, S.prep ? PREP - S.t : S.duree - S.t);
  tx('chrono', Math.floor(r / 60) + ':' + String(Math.floor(r % 60)).padStart(2, '0'));
  const l = [...S.J.values()].sort((a, b) => b.k - a.k || a.d - b.d);
  const sc = $('score');
  sc.replaceChildren(
    ...(S.mode === 'cache'
      ? [0, 1].map((e) => {
          const s = el('span', p.eq === e ? 'moi' : '', e ? 'Chercheurs' : 'Cachés');
          s.style.setProperty('--k', e ? '#ffb45c' : '#7fd8c0');
          s.append(el('b', '', String(l.filter((q) => q.eq === e).length)));
          return s;
        })
      : S.mode === 'equipes'
        ? [0, 1].map((e) => {
            const s = el('span', p.eq === e ? 'moi' : '', e ? 'Rouge' : 'Bleue');
            s.style.setProperty('--k', e ? '#ff5146' : '#58b4ff');
            s.append(el('b', '', String(l.filter((q) => q.eq === e).reduce((a, q) => a + q.k, 0))));
            return s;
          })
        : [...new Set([l[0], l[1], p])]
            .filter(Boolean)
            .slice(0, 3)
            .map((q) => {
              const s = el('span', q === p ? 'moi' : '', q.nom);
              s.style.setProperty('--k', PERSOS[q.kind].e);
              s.append(el('b', '', String(q.k)));
              return s;
            })),
  );
  R.ecran(
    l.map((q) => ({ n: q.nom, k: q.k, c: PERSOS[q.kind].e, moi: q === p })),
    { equipes: 'Équipes', cache: 'Cache-cache' }[S.mode] || 'Chacun pour soi',
  );
  $('tab').hidden = !tab;
  if (tab) tableau($('tab'), l);
}
function tableau(n, l) {
  const cc = S.mode === 'cache',
    t = el('table'),
    h = el('tr');
  if (cc) l = [...l].sort((a, b) => a.role - b.role || (b.tr ?? 1e9) - (a.tr ?? 1e9));
  for (const x of cc ? ['Robot', 'Résultat', 'A trouvé'] : ['Robot', 'Éliminations', 'Démontages'])
    h.append(el('th', '', x));
  t.append(h);
  for (const q of l) {
    const r = el('tr', q.id === moi ? 'moi' : ''),
      c = el('td'),
      i = el('i');
    i.style.setProperty('--k', S.mode === 'equipes' ? (q.eq ? '#ff5146' : '#58b4ff') : PERSOS[q.kind].e);
    c.append(i, q.nom + ', ' + PERSOS[q.kind].n);
    r.append(
      c,
      ...(cc
        ? [
            el(
              'td',
              '',
              q.role
                ? 'Chercheur'
                : q.eq
                  ? 'Trouvé après ' + Math.max(1, Math.round((q.tr ?? S.t) - PREP)) + ' s'
                  : S.etat === 'fin'
                    ? 'Jamais trouvé'
                    : 'Caché',
            ),
            el('td', '', String(q.k)),
          ]
        : [el('td', '', String(q.k)), el('td', '', String(q.d))]),
    );
    t.append(r);
  }
  n.replaceChildren(t);
  return n;
}
function ecranFin() {
  relache();
  hud(false);
  const g = S.gagnant,
    me = S.J.get(moi),
    win = gagne(me),
    cc = S.mode === 'cache',
    l = [...S.J.values()].sort((a, b) => b.k - a.k || a.d - b.d);
  const h = !room || room.role === 'host';
  const n = tableau(el('div'), l);
  tiroir(
    cc
      ? g
        ? 'Tout le monde est trouvé'
        : 'Les cachés gagnent'
      : win
        ? 'Victoire'
        : S.mode === 'equipes'
          ? 'Défaite'
          : (S.J.get(g)?.nom || '?') + ' gagne',
    [
      ...(cc
        ? [
            el(
              'p',
              '',
              win
                ? 'Bien joué, tu fais partie des gagnants.'
                : me.role
                  ? 'Il en restait à trouver.'
                  : 'Tu as été trouvé. Change de planque la prochaine fois.',
            ),
          ]
        : []),
      n,
      ...(h
        ? [
            bouton('Rejouer', () => {
              $('tiroir').hidden = true;
              surFerme = null;
              demarre();
            }),
            bouton(
              room ? 'Revenir au salon' : 'Menu',
              () => {
                surFerme = null;
                $('tiroir').hidden = true;
                retour();
              },
              'sec',
            ),
          ]
        : [el('p', 'note', "L'hôte peut relancer la partie.")]),
    ],
    retour,
  );
}
// ------------------------------------------------------------------ boucle
let tn = 0,
  sq = 0;
const r2 = (v) => Math.round(v * 100) / 100,
  r3 = (v) => Math.round(v * 1000) / 1000;
function reseau(dt) {
  if (!room) {
    S.ev.length = 0;
    return;
  }
  if (S.auth) {
    if (S.ev.length) {
      room.send({ t: 'e', e: S.ev });
      S.ev = [];
    }
    if ((tn += dt) > 0.045) {
      tn = 0;
      room.fast({
        t: 's',
        q: ++sq,
        T: r2(S.t),
        J: [...S.J.values()].map((p) => [
          p.id,
          r2(p.x),
          r2(p.y),
          r2(p.z),
          r2(p.vx),
          r2(p.vy),
          r2(p.vz),
          r3(p.yaw),
          r3(p.pitch),
          r2(p.hp),
          r2(p.jauge),
          r2(Math.max(0, p.c1)),
          r2(Math.max(0, p.c2)),
          p.k,
          p.d,
          (p.ground ? 1 : 0) | (p.jet ? 2 : 0) | (p.cf > -1 ? 4 : 0) | (p.pl ? 8 : 0),
        ]),
      });
    }
  } else if ((tn += dt) > 0.03) {
    tn = 0;
    const p = S.J.get(moi);
    if (p)
      room.fast({
        t: 'i',
        q: ++sq,
        nv: p.nv | 0,
        p: [p.x, p.y, p.z, p.vx, p.vy, p.vz, E.yaw, E.pitch, p.vol].map(r3),
        f: (E.tir ? 1 : 0) | (p.ground ? 2 : 0) | (p.jet ? 4 : 0) | (p.pl ? 8 : 0),
        mx: r2(E.mx),
        mz: r2(E.mz),
        n: TOUCHES.map((n) => E[n]),
      });
  }
}
function simule(dt) {
  // dt réel ; le ralenti s'applique ici, pareil pour tous
  const r = S.ralenti;
  let k = 1;
  if (r.t > 0) {
    r.t -= dt;
    k = r.k;
  }
  A.lent(k);
  let d = dt * k;
  if (S.mort) return 0;
  const me = S.J.get(moi);
  if (Q.has('bot') && me) {
    me.auto ??= new Bot(2);
  }
  while (d > 1e-5) {
    const h = Math.min(d, 1 / 60);
    d -= h;
    for (const p of S.J.values()) {
      if (p.bot && S.auth) p.bot.pense(S, p, h);
      else if (p === me && me.auto) me.auto.pense(S, p, h);
      if (p.net && !p.own) {
        const n = p.net;
        n.t += h;
        const a = Math.min(n.t + 0.03, 0.16),
          f = 1 - Math.exp(-18 * h);
        p.x += (n.x + n.vx * a - p.x) * f;
        p.y += (n.y + n.vy * a - p.y) * f;
        p.z += (n.z + n.vz * a - p.z) * f;
        p.vx = n.vx;
        p.vy = n.vy;
        p.vz = n.vz;
        if (p.yawN !== undefined) {
          const q = p.yawN - p.yaw;
          p.yaw += Math.atan2(Math.sin(q), Math.cos(q)) * f;
        }
      }
    }
    S.pas(h);
    while (S.fx.length) reagit(S.fx.shift());
  }
  return dt * k;
}
// la finesse baisse seulement si ça accélère vraiment : un écran bridé à 30 images par seconde garde sa netteté
let av = performance.now(),
  ip = 0,
  ic = 0,
  cible = 0,
  avant = 0,
  essais = 0,
  fige = 0;
function image(n) {
  requestAnimationFrame(image);
  if (window.__arret) return;
  const dt = Math.min(0.1, (n - av) / 1000);
  av = n;
  pasJeu(dt, true);
  if (document.visibilityState === 'visible') {
    ip += dt;
    ic++;
    if (ip > 2) {
      const i = ic / ip;
      ip = ic = 0;
      if (etat === 'jeu') {
        if (i < 42 && R.ech > 0.55 && !fige) {
          if (essais && i > avant * 1.06) essais = 0;
          if (!essais) avant = i;
          if (++essais > 2) {
            fige = 1;
            R.ech = Math.min(1, R.ech + 0.24);
          } else R.ech = Math.max(0.55, R.ech - 0.12);
          R.taille();
        } else if (i > 57 && R.ech < 1 && ++cible > 4) {
          cible = 0;
          R.ech = Math.min(1, R.ech + 0.06);
          R.taille();
        }
      }
      window.__ips = i;
    }
  }
}
function pasJeu(dt, dessin) {
  if (S && etat === 'jeu') {
    entree(dt);
    const solo = !room,
      d = pauseOn && solo ? 0 : simule(dt);
    if (!S) return;
    reseau(dt);
    if (finT) {
      finT += dt;
      if (finT > 2.4 && finT < 90) {
        finT = 99;
        ecranFin();
      }
    }
    cine = Math.max(0, cine - dt / 1.5);
    const p = S.J.get(moi);
    if (p) {
      A.or = { x: p.x, y: p.y + yeux(p), z: p.z, yaw: E.yaw };
      if (!pauseOn) A.ambiance(dt, dansTiroir(p));
      for (const q of S.J.values()) A.jet(q.id, q.jet && !q.mort && !pauseOn, q === p ? null : q);
    }
    if (dessin) {
      R.image(S, moi, d, {
        cine: cine > 0.22 ? cine : 0,
        tueur,
        vi: p ? Math.max(0, 0.5 - p.hp / p.max) : 0,
        pas: (q) => A.pas(q.sur || solSous(q.x, q.z, q.y)[1], q, q.id === moi),
      });
      affiche(dt);
    }
  } else if (dessin && R.c) vitrine(dt);
}
// menu : le robot choisi pose sur le tapis
const vit = { J: new Map(), ter: null };
let vr = 0,
  entreeVit = 0,
  tourne = 0;
/** aperçu du territoire depuis le menu : la voix, l'ouverture, puis retour à la chambre */
function montreTer() {
  const p = vit.J.get('v');
  if (!p || $('menu').hidden || vit.ter) return;
  A.reveille().then?.(() => A.territoire(p.kind));
  const m = p.kind === 'lucas' ? [p.x + 2.2, p.z + 5.4, p.x - 4.4, p.z + 4.4, 0, 0] : null;
  vit.ter = { kind: p.kind, x: p.x, y: p.y, z: p.z, r: 13.5, t: 0, m };
  p.an = 'ter';
  p.anT = 0;
  vr = -2;
  R.secoue(0.5);
  R.ab = 1;
  ouvreTer(R.fx, { x: p.x, y: p.y, z: p.z }, p.kind, PERSOS[p.kind].e);
}
$('c').addEventListener('pointerdown', (e) => {
  if (etat === 'menu') tourne = e.clientX || 1;
});
addEventListener('pointermove', (e) => {
  if (tourne && etat === 'menu') {
    vitY += (e.clientX - tourne) * 0.011;
    tourne = e.clientX || 1;
  }
});
addEventListener('pointerup', () => {
  tourne = 0;
});
let vitY = 0;
function vitrine(dt) {
  let p = vit.J.get('v');
  if (!p || p.kind !== M.perso) {
    const x = -0.42 * K,
      z = 0.02 * K;
    p = {
      id: 'v',
      kind: M.perso,
      x,
      y: 0.1,
      z,
      vx: 0,
      vy: 0,
      vz: 0,
      yaw: 0,
      pitch: 0,
      hp: 1,
      mort: 0,
      inv: 0,
      ground: true,
      anT: 9,
      cf: 0,
      esq: 0,
      renv: 0,
      an: '',
      main: true,
    };
    vit.J.set('v', p);
    vr = 0;
  }
  vr += dt;
  p.anT += dt;
  if (entreeVit) {
    entreeVit = 0;
    vr = -1;
    vitY = 0;
    p.an = 'geste';
    p.geste = [1, 4, 0][(Math.random() * 3) | 0];
    p.anT = 0;
    p.nait = 0.45;
    const e = PERSOS[p.kind].e;
    R.fx.onde(p.x, p.y, p.z, 3.4, e, 0.7, 3);
    R.fx.colonne(p.x, p.y, p.z, 1.1, 8, e, 0.8);
    R.fx.gerbe(p.x, p.y + 0.2, p.z, 26, new THREE.Color(e).toArray(), 7, { ny: 0.8 });
  }
  if (vit.ter && (vit.ter.t += dt) > 7.5) vit.ter = null;
  $('menu').classList.toggle('montre', !!vit.ter);
  if (vr > 3.6) {
    vr = 0;
    p.anT = 0;
    p.main = !p.main;
    const g = Math.random();
    p.an = g < 0.35 ? 'tir' : g < 0.7 ? PERSOS[p.kind].a2.i : 'geste';
    p.geste = (Math.random() * 3) | 0;
  }
  if (!tourne) vitY *= Math.exp(-0.5 * dt);
  p.yaw = Math.PI * 0.0 + 0.28 + Math.sin(R.t * 0.4) * 0.22 + vitY;
  const po = EC.w < 760;
  R.image(vit, null, dt, {
    menu: (c, t) => {
      const x = p.x,
        y = p.y,
        z = p.z,
        a = Math.sin(t * 0.13) * 0.12;
      const u = vit.ter ? Math.min(1, vit.ter.t * 0.8) * Math.min(1, (7.5 - vit.ter.t) * 1.2) : 0,
        e = u * u * (3 - 2 * u);
      c.fov = (po ? 53 : 40) + e * (po ? 18 : 24);
      c.rotation.set(0, 0, 0);
      c.position.set(x - 1.7 + a * 4 - e * 0.6, y + 1.35 - e * 0.55, z - 5.3 - e * (po ? 0 : 0.7));
      c.lookAt(x, y + (po ? -0.35 + e * 0.9 : 0.72 + e * 0.9), z);
      c.updateProjectionMatrix();
    },
  });
}
let ouv;
try {
  const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),33)'])));
  let l = performance.now();
  w.onmessage = () => {
    const n = performance.now();
    if (document.visibilityState === 'hidden' && room && S && n - av > 200) {
      pasJeu(Math.min(0.1, (n - l) / 1000), false);
    }
    l = n;
  };
} catch {}
addEventListener('resize', () => {
  ecran();
  if (R.c) R.taille();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && etat === 'jeu' && !room) pause();
});
addEventListener('pagehide', () => room?.close());
(async () => {
  let n = 0;
  try {
    document.fonts.load('700 30px "Saira Variable"').catch(() => {});
    await R.charge(() => {
      $('charge').querySelector('u').style.transform = `scaleX(${Math.min(1, ++n / 17)})`;
    });
  } catch (e) {
    console.error(e);
    $('charge').querySelector('span').textContent =
      "Le jeu n'a pas pu démarrer : il faut un navigateur récent avec la 3D (WebGL 2) activée.";
    return;
  }
  graphe();
  R.cam.fov = 40;
  $('menu').hidden = false;
  fiche();
  setTimeout(() => R.prepare([M.perso]), 1200);
  requestAnimationFrame(image);
  $('charge').style.opacity = 0;
  setTimeout(() => {
    $('charge').hidden = true;
  }, 650);
  const c = cleanCode(Q.get('salon'));
  const suite = () => {
    if (c.length === 5) demandeCode(c);
  };
  if (TACT && !M.orient) demandeSens(suite);
  else suite();
})();
if (Q.has('debug'))
  window.JEU = {
    get S() {
      return S;
    },
    R,
    A,
    M,
    E,
    demarre,
    reagit,
    get room() {
      return room;
    },
    get etat() {
      return etat;
    },
    avance(s, dessin = 0) {
      for (let t = 0; t < s; t += 1 / 60) pasJeu(1 / 60, dessin);
      pasJeu(1 / 60, true);
    },
    choisit,
  };
