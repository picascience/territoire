// Les cinq robots. couleurs : base, accent, sombre, metal, lumiere (sRGB)
export const PERSOS = {
  karim: { n: 'Karim', titre: "L'Émeraude", hp: 100, vit: 1, taille: 1, c: { base: '#0d3b2c', accent: '#d8a43a', sombre: '#15181a', metal: '#9aa3a6', lumiere: '#35f0a4' }, e: '#2fe6a0',
    tir: { n: "Éclats d'émeraude", d: 'Rafale rapide et précise.', cad: .2 },
    a1: { n: 'Attraction', cd: 8, i: 'attraction', d: 'Un puits qui aspire tout le monde vers lui.' }, a2: { n: 'Répulsion', cd: 7, i: 'repulsion', d: "Une onde qui repousse autour de toi. Juste après l'Attraction : Zénith, une sphère qui traverse tout." },
    ter: { n: "Minuit d'Émeraude", d: 'Les mécanismes adverses ralentissent et les douze coups frappent.', contre: 'Une esquive au bon moment évite le coup.' } },
  sied: { n: 'Sied', titre: 'Le Stratège', hp: 105, vit: .98, taille: 1.02, c: { base: '#1c4f9c', accent: '#c9d3dc', sombre: '#14161c', metal: '#a9b2ba', lumiere: '#6fc3ff' }, e: '#58b4ff',
    tir: { n: 'Carreaux', d: "Trois carreaux d'acier d'un coup.", cad: .5 },
    a1: { n: 'Volée', cd: 9, i: 'volee', d: "Une pluie de flèches sur l'endroit visé." }, a2: { n: 'Ligne de boucliers', cd: 11, i: 'boucliers', d: 'Un mur qui arrête les tirs adverses, pas les tiens.' },
    ter: { n: 'La Dernière Ligne', d: 'Un champ de bataille où les volées tombent par bandes.', contre: 'Cours vers les bandes restées sombres.' } },
  lame: { n: 'Lame', titre: 'La Découpe', hp: 96, vit: 1.08, taille: .98, c: { base: '#d9dcdd', accent: '#b3202c', sombre: '#191416', metal: '#c3c9cc', lumiere: '#ff4a55' }, e: '#ff5560',
    tir: { n: 'Entaille', d: 'Une coupe large qui file droit.', cad: .44 },
    a1: { n: 'Quadrillage', cd: 8, i: 'quadrillage', d: "Découpe l'endroit visé en petits carrés." }, a2: { n: 'Coupe nette', cd: 6, i: 'coupe', d: 'Tu traverses ta cible. Si tu touches, ça recharge plus vite.' },
    ter: { n: "L'Atelier des Mille Coupes", d: "De grandes coupes balayent tout l'espace.", contre: 'Coupe basse : saute. Coupe haute : reste au sol.' } },
  pole: { n: 'Pôle', titre: "L'Aimant", hp: 98, vit: 1, taille: .98, c: { base: '#e6e2ee', accent: '#6b3fb5', sombre: '#17141f', metal: '#a7a4b4', lumiere: '#c08bff', bleu: '#2a6bff', rouge: '#ff3b3b' }, e: '#b47bff',
    tir: { n: 'Rivets', d: 'Des rivets qui courbent un peu vers la cible.', cad: .27 },
    a1: { n: 'Deux pôles', cd: 7, i: 'poles', d: "Pose un pôle, puis l'autre, sur un mur ou un robot : les deux se rejoignent violemment." }, a2: { n: 'Inversion', cd: 9, i: 'inversion', d: 'Pendant une seconde, tout tir qui arrive repart vers son tireur.' },
    ter: { n: 'Le Grand Aimant', d: 'La polarité bascule : tout le monde est soulevé, puis plaqué au sol.', contre: "Esquive au moment de l'éclair." } },
  piston: { n: 'Piston', titre: 'Le Cogneur', hp: 142, vit: 1.05, taille: 1.06, c: { base: '#c96a12', accent: '#2b2d30', sombre: '#17181a', metal: '#8d9296', lumiere: '#ffd24a' }, e: '#ffb12e',
    tir: { n: 'Coups de piston', d: "Des poings énormes. Réappuie pile quand l'anneau se ferme : Frappe parfaite.", cad: .46 },
    a1: { n: 'Poing-grappin', cd: 6, i: 'grappin', d: "Ton poing part et te tire jusqu'à ce qu'il touche." }, a2: { n: 'Onde de choc', cd: 8, i: 'onde', d: 'Tu frappes le sol et tout le monde décolle.' },
    ter: { n: 'La Grande Presse', d: "D'énormes presses tombent là où sont les adversaires.", contre: 'Sors du cercle avant la chute.' } }
};
export const ORDRE = ['karim', 'sied', 'lame', 'pole', 'piston'];
