// Finitions des robots : couleurs et matières qui remplacent celles d'usine. La lumière du robot reste la sienne, pour qu'on le reconnaisse.
// prix en boulons, ou cond : le trophée qui la donne. m : matière [métal, rugosité, lumière]
export const FINITIONS = {
  '': { n: "D'usine", d: 'Ses couleurs à lui.' },
  ardoise: { n: 'Ardoise', prix: 80, c: { base: '#3b434d', accent: '#8d99a6', sombre: '#1b1f24' } },
  corail: { n: 'Corail', prix: 80, c: { base: '#f0634f', accent: '#ffe3d0', sombre: '#4a1b1b' } },
  menthe: { n: 'Menthe', prix: 120, c: { base: '#8fe3c4', accent: '#f5fff9', sombre: '#1d4a3d' } },
  ocean: { n: 'Océan', prix: 120, c: { base: '#0f4fa8', accent: '#59d0ff', sombre: '#081c3d' } },
  aubergine: { n: 'Aubergine', prix: 160, c: { base: '#47205c', accent: '#d58bff', sombre: '#1a0b24' } },
  ivoire: {
    n: 'Ivoire',
    prix: 160,
    c: { base: '#efe7d6', accent: '#b08d57', sombre: '#5d5446' },
    m: { base: [0.05, 0.3, 0] },
  },
  cuivre: {
    n: 'Cuivre',
    prix: 240,
    c: { base: '#b5622f', accent: '#5fae9b', sombre: '#3a2015', metal: '#d99a6c' },
    m: { base: [1, 0.26, 0], accent: [0.7, 0.45, 0] },
  },
  nuit: {
    n: 'Nuit noire',
    prix: 300,
    c: { base: '#0b0c10', accent: '#1d2027', sombre: '#050608', metal: '#3a3f4a' },
    m: { base: [0.6, 0.18, 0] },
  },
  chrome: {
    n: 'Chrome',
    prix: 450,
    c: { base: '#dfe6ec', accent: '#aeb8c2', sombre: '#5b646d', metal: '#ffffff' },
    m: { base: [1, 0.06, 0], accent: [1, 0.12, 0], sombre: [1, 0.2, 0] },
  },
  braise: {
    n: 'Braise',
    prix: 600,
    c: { base: '#1a0f0c', accent: '#ff6a1a', sombre: '#0c0605' },
    m: { accent: [0, 0.4, 0.9] },
  },
  or: {
    n: 'Or massif',
    cond: 'manche20',
    c: { base: '#e0a92e', accent: '#fff0b8', sombre: '#7a5310', metal: '#ffd24a' },
    m: { base: [1, 0.16, 0.02], accent: [1, 0.1, 0.04], sombre: [1, 0.3, 0] },
  },
  plan: {
    n: 'Plan technique',
    cond: 'courses',
    c: { base: '#123a7a', accent: '#cfe6ff', sombre: '#0a2350', metal: '#7fb2ff' },
    m: { base: [0, 0.7, 0.05], accent: [0, 0.5, 0.55] },
  },
  spectre: {
    n: 'Hologramme',
    cond: 'geants13',
    c: { base: '#0c2f33', accent: '#7ffcff', sombre: '#062024', metal: '#49c6cc' },
    m: { base: [0.2, 0.2, 0.22], accent: [0, 0.3, 0.8], metal: [0.4, 0.2, 0.2] },
  },
  // réservées aux adversaires
  geant: {
    cache: 1,
    c: { base: '#2a1416', accent: '#c4321c', sombre: '#0f0708', lumiere: '#ff4a26' },
    m: { base: [0.8, 0.3, 0] },
  },
  copie: {
    cache: 1,
    c: { base: '#4a4d55', accent: '#2c2e34', sombre: '#17181b', lumiere: '#ff5a3c' },
    m: { base: [0.7, 0.5, 0] },
  },
};
