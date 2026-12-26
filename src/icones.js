// Pictogrammes du jeu, dessinés au trait sur une grille de 24. Une clé = une technique, un tir ou une action du menu.
const P = {
  attraction:
    '<circle cx="12" cy="12" r="2.6"/><path d="M12 2v5M12 22v-5M2 12h5M22 12h-5M10 5l2 2 2-2M10 19l2-2 2 2M5 10l2 2-2 2M19 10l-2 2 2 2"/>',
  repulsion:
    '<circle cx="12" cy="12" r="2.6"/><path d="M12 7V2M12 17v5M7 12H2M17 12h5M10 4l2-2 2 2M10 20l2 2 2-2M4 10l-2 2 2 2M20 10l2 2-2 2"/>',
  volee:
    '<path d="M5 3v11M12 6v12M19 3v11M2.5 11.5 5 14l2.5-2.5M9.5 15.5 12 18l2.5-2.5M16.5 11.5 19 14l2.5-2.5M4 21.5h16"/>',
  boucliers:
    '<path d="M8 5 2.5 6.5V12c0 4 2.5 6 5.5 7.5 3-1.5 5.5-3.5 5.5-7.5V6.5zM13.5 5.6 16 5l5.5 1.5V12c0 4-2.5 6-5.5 7.5"/>',
  quadrillage: '<path d="M8 2v20M16 2v20M2 8h20M2 16h20"/>',
  coupe: '<path d="M21 3 8 16M21 3l-2 6-8 8M5 13l6 6M8 16l-5 5"/>',
  poles: '<path d="M5 4v8a7 7 0 0 0 14 0V4h-4.5v8a2.5 2.5 0 0 1-5 0V4zM5 8h4.5M14.5 8H19"/>',
  inversion: '<path d="M4 8h13l-4-4M20 16H7l4 4"/>',
  grappin: '<path d="M3 21l8-8M11 7.5 16.5 13M9 11c-1-4 2-8 6-8M13 15c4 1 8-2 8-6M12.5 11.5 17 7"/>',
  onde: '<path d="M12 3v9M8.5 8.5 12 12l3.5-3.5M7 16.5c1.5-1.5 8.5-1.5 10 0M3 20.5c3-3.5 15-3.5 18 0"/>',
  blizzard: '<path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5"/>',
  armure: '<path d="M12 2 4 7v10l8 5 8-5V7zM12 2v20M4 7l8 5 8-5"/>',
  foudre: '<path d="M13.5 2 5 13.5h6L9.5 22 19 10h-6.5z"/>',
  arcsaut: '<path d="M4 19c0-9 5-13 13-13M13 2l4 4-4 4M4 15v4M20 19h.01M16 19h.01M12 19h.01"/>',
  bond: '<path d="M3 14c2-9 13-13 16-1M19 13l2.5-4M19 13l-4.5-2.5M3 21h18M8 18h8"/>',
  tremplin: '<path d="M4 21h16M7 21l10-3.5L7 14l10-3.5M4 9h16M12 7V2M9.5 4 12 2l2.5 2"/>',
  expo: '<path d="M3 3v18h18M5.5 18.5c8 0 12-4 13-14.5"/><path d="M15.5 6 18.5 4l2 3"/>',
  spirale:
    '<path d="M12 12c0-1.5 2-1.5 2 .5 0 2.5-4.5 2.5-4.5-1C9.5 7 17 7 17 12.5 17 19 6 19 6 11 6 4 15 2.5 19.5 6"/>',
  voiture:
    '<path d="M2.5 15.5v-3l3-1 2.5-4h7l3 4 3.5 1v3h-2M9 15.5h6M2.5 15.5h2M9 7.5V11.5M6 11.5h11"/><circle cx="6.8" cy="16" r="2.2"/><circle cx="17.2" cy="16" r="2.2"/>',
  construit: '<path d="M3 21V11h18v10zM3 16h18M9 11v5M15 11v5M12 16v5M6 16v5M18 16v5M12 8V2M9 5l3-3 3 3"/>',
  brise:
    '<path d="M12 21C5 16 2.5 12.5 2.5 8.5A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 9.5 2C21.5 12.5 19 16 12 21zM12 6.5 9.5 10.5l4.5 2.5-3 4"/>',
  battement:
    '<path d="M12 21C5 16 2.5 12.5 2.5 8.5A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 9.5 2C21.5 12.5 19 16 12 21zM2.5 12h5l2-3.5 3 6 2-2.5h7"/>',
  sonar: '<path d="M12 21v-8M8.5 9.5a5 5 0 0 1 7 0M5.5 6.5a9.2 9.2 0 0 1 13 0"/><circle cx="12" cy="13" r="1.5"/>',
  leurre: '<path d="M4 9v6h4l5 4V5L8 9zM17 8.5c2 2 2 5 0 7M20 6c3.5 3.5 3.5 8.5 0 12"/>',
  tir_karim: '<path d="M12 2l5 8-5 12-5-12zM7 10h10"/>',
  tir_sied: '<path d="M3 21 20 4M14 4h6v6M3 14l9-9M10 21l9-9"/>',
  tir_lame: '<path d="M3 6c7-4 16 1 18 12-5-6-11-8.5-18-12z"/>',
  tir_pole: '<path d="M4 8h5v8H4zM9 12h11M16.5 8.5 20 12l-3.5 3.5"/>',
  tir_piston: '<path d="M4 8h9a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4H4zM8 8v4M12 8v4M20 7v10"/>',
  tir_givre: '<path d="M21 3 8 9l7 7zM8 9l-5 12 12-5"/>',
  tir_bobine: '<path d="M2 12h5l3-6 4 12 3-6h5"/>',
  tir_ressort: '<circle cx="17" cy="7" r="4"/><path d="M3 9c1 6 3 11 5 11 1.5 0 2-4 4-7"/>',
  tir_dylan: '<path d="M3 7h18M8 7v13M16 7v10c0 2 1 3 3.5 3"/>',
  tir_vatsan: '<path d="M3 13h6v6H3zM10 5h5v5h-5zM17 11h4v4h-4zM13 16h3v3h-3z"/>',
  tir_lucas: '<path d="M12 20C6 15.5 4 12.5 4 9.2A4 4 0 0 1 12 7.5a4 4 0 0 1 8 1.7c0 3.3-2 6.3-8 10.8z"/>',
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
export function icone(k) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('class', 'ico');
  s.setAttribute('aria-hidden', 'true');
  s.innerHTML = P[k] || P.territoire;
  return s;
}
