// Pictogrammes des modes, des cartes, de l'atelier et des trophées, au trait sur une grille de 24.
export const PICTOS = {
  // modes
  assaut: '<path d="M3 5h18M3 10h18M3 15h18M3 20h18M7 5v5M15 5v5M11 10v5M18 10v5M7 15v5M15 15v5"/>',
  solo: '<path d="m4 4 16 16M20 4 4 20M4 9V4h5M20 9V4h-5"/>',
  equipes: '<path d="M4 21V4h7l-1.5 3L11 10H4M20 21V4h-7l1.5 3L13 10h7"/>',
  mue: '<path d="M4 9a8.5 8.5 0 0 1 15-2M20 15a8.5 8.5 0 0 1-15 2M19 3v4h-4M5 21v-4h4"/><circle cx="12" cy="12" r="2.4"/>',
  zone: '<ellipse cx="12" cy="16" rx="9.5" ry="4.5"/><path d="M12 16V3l6 3-6 3"/>',
  course:
    '<circle cx="8" cy="12" r="5.5"/><path d="M13.5 6.6a5.5 5.5 0 1 1 0 10.8M2 12h-.5M22.5 12H22M8 12h7l-2.5-2.5M15 12l-2.5 2.5"/>',
  cache: '<path d="M4 12c2-4 5-6 8-6s6 2 8 6M3 20 21 4M9 13a3.4 3.4 0 0 0 5 2.4"/>',
  // menu
  atelier:
    '<path d="M14.5 6.5a4.5 4.5 0 0 1 6-4.2l-3 3 1.2 2 2.2.2 1.6-2.4A4.5 4.5 0 0 1 16.4 11L7 20.4a2.4 2.4 0 0 1-3.4-3.4L13 7.6"/>',
  defis:
    '<path d="M7 3h10v6a5 5 0 0 1-10 0zM7 5H3.5c0 4 1.5 5.5 4 5.5M17 5h3.5c0 4-1.5 5.5-4 5.5M12 14v4M8 21h8l-1.5-3h-5z"/>',
  boulon: '<path d="M8 3.5h8l4.5 8.5L16 20.5H8L3.5 12z"/><circle cx="12" cy="12" r="3.8"/>',
  vies: '<path d="M8 3h8v3h3v15H5V6h3zM12 10v7M8.5 13.5h7"/>',
  cadenas: '<path d="M5 11h14v10H5zM8 11V7.5a4 4 0 0 1 8 0V11M12 15v2.5"/>',
  regles: '<path d="M4 4h7v7H4zM13 13h7v7h-7zM16.5 3v8M12.5 7h8M4 16.5h7M7.5 13v7"/>',
  allie: '<path d="M7 8h10v7H7zM9.5 15v6M14.5 15v6M12 8V4M9.5 4h5M3 10v4M21 10v4"/>',
  fait: '<path d="m4 12.5 5 5L20 6.5"/>',
  // cartes et améliorations
  force: '<path d="M5 20h14M7 20 17 17M17 17 7 14M7 14l10-3M17 11 7 8M7 8l10-3M9 3h6"/>',
  cadence: '<path d="M2.5 7h7l3 1.5-3 1.5h-7zM7 12.5h7l3 1.5-3 1.5H7zM11.5 18h6l3 1.5-3 1.5h-6z"/>',
  gros: '<circle cx="14" cy="12" r="7.5"/><path d="M2 9h3M1.5 12H5M2 15h3"/>',
  crit: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="M12 12h.01M19 5l-4 4"/>',
  multi: '<path d="M4 12h15M4 12 18 5M4 12l14 7M16 9.5l3 2.5-3 2.5"/>',
  rebond: '<path d="M2 19h20M3 8l6 11 5-9 5 9M19 13v6"/>',
  perce: '<path d="M2 12h18M16.5 8.5 20 12l-3.5 3.5M8 4v5M8 15v5M12.5 4v5M12.5 15v5"/>',
  explosif: '<path d="m12 2 2 6 6-2.5L17.5 12l4 4-6-.5L14 22l-3-5.5L5 20l1.5-6L2 11l5.5-1L6 4l4.5 3.5z"/>',
  feu: '<path d="M12 22c-4.5 0-7-3-7-6.5C5 11 9 9.5 9 4c4 1.5 5 5 5 7 1.2-.6 1.8-1.7 2-3 2 2 3 4.5 3 7.5 0 3.5-2.5 6.5-7 6.5z"/>',
  gel: '<path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5"/>',
  arc: '<path d="M3 6h5l-2 6h5l-3 8M14 4h4l-1.5 5H21l-5 11"/>',
  exec: '<path d="M4 20 15 9M13 5l6 6 2-4-4-4zM3 17l4 4"/>',
  plaque: '<path d="M4 4h16v16H4z"/><path d="M7 7h.01M17 7h.01M7 17h.01M17 17h.01M12 9v6M9 12h6"/>',
  armure:
    '<path d="M12 2.5 20 5v7c0 5-3.5 8-8 9.5C7.5 20 4 17 4 12V5z"/><path d="M12 6.5 16.5 8v4.5c0 2.5-2 4.5-4.5 5.5"/>',
  regen: '<path d="M20 12a8 8 0 1 1-2.5-5.8M18 2v4.5h-4.5M12 8.5v7M8.5 12h7"/>',
  vamp: '<path d="M4 8h16M6 8l1.5 13h9L18 8M9 8V4h6v4M12 11.5v6M9.5 15l2.5 2.5 2.5-2.5"/>',
  bouclier: '<circle cx="12" cy="12" r="9.5"/><path d="M9.5 9h5v7h-5zM12 9V6.5M5 7.5A9 9 0 0 1 9 4"/>',
  epine: '<path d="m12 1.5 2 5.5 5-3-2 5.5 5.5 2-5.5 2 2 5.5-5-3-2 5.5-2-5.5-5 3 2-5.5-5.5-2 5.5-2-2-5.5 5 3z"/>',
  secours: '<path d="M14 3v4a2 2 0 0 0 4 0V3M10 21v-6L6 9.5V3h4v6l6 6v6zM6 6h4"/>',
  vitesse:
    '<circle cx="13.5" cy="12" r="7.5"/><circle cx="13.5" cy="12" r="2.5"/><path d="M1.5 8.5h4M1 12h3.5M1.5 15.5h4M13.5 4.5v3M13.5 16.5v3M21 12h-3"/>',
  reservoir: '<path d="M6 6h12v15H6zM9 6V3h6v3M6 13c2-1.5 4 1.5 6 0s4 1.5 6 0"/>',
  esquive: '<path d="M10 5h5v14h-5M3 6l4 6-4 6M17.5 8l3 4-3 4"/>',
  chute: '<path d="M8 3h8v6H8zM12 9v6M9 12.5l3 3 3-3M2 21c2-3 4-3 5-1M22 21c-2-3-4-3-5-1M9 20.5h6"/>',
  aimant: '<path d="M5 3h4.5v9a2.5 2.5 0 0 0 5 0V3H19v9a7 7 0 0 1-14 0zM5 7h4.5M14.5 7H19"/>',
  recharge: '<path d="M8 3v7M16 3v7M5 10h14M5 13.5h14M8 13.5V21M16 13.5V21"/>',
  tech: '<path d="M13 2 4 14h7l-1 8 10-13h-7.5z"/>',
  echo: '<circle cx="6" cy="12" r="3"/><path d="M12 7a7.5 7.5 0 0 1 0 10M16 4a12 12 0 0 1 0 16"/>',
  reset: '<path d="M3 9h5v6H3zM16 9h5v6h-5zM8 12h8M11 9.5l2.5 2.5-2.5 2.5"/>',
  mouche:
    '<ellipse cx="12" cy="13" rx="3" ry="5"/><path d="M9.5 10C6 4 2 5 3 8.5c.6 2 3.5 3 6 3M14.5 10C18 4 22 5 21 8.5c-.6 2-3.5 3-6 3M10.5 7.5l-1-2.5M13.5 7.5l1-2.5"/>',
  essaim:
    '<path d="M7 8a2 2 0 1 0 .01 0M17 6a2 2 0 1 0 .01 0M12 15a2 2 0 1 0 .01 0M3 7l2 2M11 7 9 9M13 5l2 2M21 5l-2 2M8 14l2 2M16 14l-2 2"/>',
  boum: '<path d="M8 6h8v14H8zM10 6V3h4v3M12 9.5l-2 4h4l-2 4M3 9l2 1M3 16l2-1M21 9l-2 1M21 16l-2-1"/>',
  rage: '<path d="M12 21C5 16 2.5 12.5 2.5 8.5c0-5 6.5-6 9.5-1.5 3-4.5 9.5-3.5 9.5 1.5 0 4-2.5 7.5-9.5 12.5zM12 7l-2 5h4l-2 4"/>',
  suite: '<path d="M4 20V14M9 20v-9M14 20V7M19 20V3M2 20h20"/>',
  geant: '<path d="M9 5h9v9H9zM11 14v7M16 14v7M13.5 5V2M3 17v4M5 17v4M2.5 14h3v3h-3z"/>',
  mini: '<path d="M10 14h4v4h-4zM12 14v-2M3 3l5 5M3 7V3h4M21 3l-5 5M21 7V3h-4M8 21h8"/>',
  verre: '<path d="M4 9h11v6H4zM15 7h3v10h-3zM18 10h3v4h-3M7 9l2 3-2 3"/>',
  relance: '<path d="M5 4h9v13H5zM17 8l3 1-3.5 12-7-2M8 8h3M8 11h3"/>',
  // fusions
  volcan: '<path d="M2 21 8.5 9h7L22 21zM9 9c0 3 2 2 2 5M15 9c0 2-1.5 3-1 6M12 6V2M8 6 6 3M16 6l2-3"/>',
  orage: '<path d="M6 13a4 4 0 0 1 .5-8A6 6 0 0 1 18 6.5 3.5 3.5 0 0 1 18 13M13 10l-3.5 5.5h5L11 22"/>',
  escadrille: '<path d="m12 3 3 6h-6zM5 12l3 6H2zM19 12l3 6h-6zM12 11v4"/>',
  flipper:
    '<path d="M4 3v12l6 5M20 3v12l-6 5"/><circle cx="12" cy="7" r="2.5"/><path d="m8.5 13 2.5-2.5M15.5 13 13 10.5"/>',
  meteore: '<circle cx="8.5" cy="15.5" r="5.5"/><path d="M12.5 9 21 2M15 12l6-5M9 7.5 14 3M7 14h.01M10 17.5h.01"/>',
  forteresse: '<path d="M3 21V8h3v3h3.5V8h5v3H18V8h3v13zM10 21v-5h4v5"/>',
  eclairp: '<path d="M7 9V4h10v5M5 9h14v12H5zM13 11l-3 4.5h4L11 19"/>',
  boucle: '<path d="M8 8a4 4 0 1 0 0 8c4 0 4-8 8-8a4 4 0 1 1 0 8c-4 0-4-8-8-8z"/>',
  zero: '<circle cx="12" cy="12" r="6"/><path d="M12 1.5V5M12 19v3.5M1.5 12H5M19 12h3.5M7.8 16.2l8.4-8.4"/>',
  lune: '<path d="M19.5 14.5A8.5 8.5 0 1 1 10 4a7 7 0 0 0 9.5 10.5zM17 3v4M15 5h4"/>',
};
