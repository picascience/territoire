// Petits outils pour fabriquer la page.
import { icone } from './icones.js';
export const $ = (i) => document.getElementById(i),
  H = Math.hypot,
  clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const el = (t, c, x) => {
  const e = document.createElement(t);
  if (c) e.className = c;
  if (x !== undefined) e.textContent = x;
  return e;
};
/** élément qui contient d'autres éléments */
export const boite = (t, c, ...n) => {
  const e = el(t, c);
  e.append(...n.filter((q) => q !== null && q !== undefined && q !== false));
  return e;
};
export const bouton = (t, f, c = 'ok') => {
  const b = el('button', c, t);
  b.onclick = f;
  return b;
};
/** barre de progression, f de 0 à 1 */
export const barre = (f, c = 'prog') => {
  const i = el('i', c),
    u = el('u');
  u.style.transform = `scaleX(${clamp(f, 0, 1)})`;
  i.append(u);
  return i;
};
export const boulons = (n, c = 'boul') => boite('span', c, icone('boulon'), String(n));
export const chrono = (t, d = 2) => {
  const m = Math.floor(t / 60),
    s = (t - m * 60).toFixed(d).replace('.', ',');
  return m ? m + ':' + s.padStart(d ? d + 3 : 2, '0') : s;
};
export const milliers = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
export { icone };
