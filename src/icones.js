// Pictogrammes du jeu, dessinés au trait sur une grille de 24. Ceux des techniques et des tirs sont dans le fichier de chaque robot.
import { PERSOS } from './robots/index.js';
import { PICTOS } from './pictos.js';
const P = {
  ...PICTOS,
  sonar: '<path d="M12 21v-8M8.5 9.5a5 5 0 0 1 7 0M5.5 6.5a9.2 9.2 0 0 1 13 0"/><circle cx="12" cy="13" r="1.5"/>',
  leurre: '<path d="M4 9v6h4l5 4V5L8 9zM17 8.5c2 2 2 5 0 7M20 6c3.5 3.5 3.5 8.5 0 12"/>',
  territoire:
    '<path d="M2.5 19a9.5 9.5 0 0 1 19 0zM12 9.5V19M6.5 11.5 9 19M17.5 11.5 15 19M12 5V2M5 7 3.5 5M19 7l1.5-2"/>',
  jouer: '<path d="M7 4v16l13-8z"/>',
  salon:
    '<circle cx="12" cy="12" r="3"/><path d="M12 9V3M12 21v-6M9.5 13.5 4 17M14.5 13.5 20 17"/><path d="M10 3h4M10 21h4M3 15l2 4M21 15l-2 4"/>',
  rejoindre: '<path d="M10 4H20v16H10M3 12h11M10.5 8.5 14 12l-3.5 3.5"/>',
  reglages: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>',
  commandes:
    '<path d="M7 7h10a5 5 0 0 1 5 5.5c0 5-4 6-5.5 2.5h-9C6 18.5 2 17.5 2 12.5A5 5 0 0 1 7 7zM7 10v4M5 12h4M16 11h.01M18.5 13h.01"/>',
  voix: '<path d="M4 9v6h4l5 4V5L8 9zM17 8.5c2 2 2 5 0 7"/>',
  oeil: '<path d="M2 12c5-8 15-8 20 0-5 8-15 8-20 0z"/><circle cx="12" cy="12" r="3"/>',
};
for (const k in PERSOS)
  for (const [n, d] of Object.entries(PERSOS[k].icones || {})) P[n === 'tir' ? 'tir_' + k : n] = d;
export const connu = (k) => !!P[k];
export function icone(k) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('class', 'ico');
  s.setAttribute('aria-hidden', 'true');
  s.innerHTML = P[k] || P.territoire;
  return s;
}
