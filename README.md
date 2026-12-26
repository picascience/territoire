# Territoire

Un jeu de tir à la première personne entre robots miniatures, dans une chambre reconstruite en 3D. Seul contre des robots ou entre amis, sur téléphone et sur PC.

**Jouer : https://picascience.github.io/territoire/**

## Jouer entre amis

1. « Créer un salon », puis « Copier le lien pour tes amis ».
2. Les amis ouvrent le lien et appuient sur « Entrer ».
3. L'hôte choisit le mode, les robots ajoutés, le score à atteindre, puis lance la partie.

Trois modes : chacun pour soi, en équipes, cache-cache.

Jusqu'à 8 joueurs, robots compris. L'hôte doit garder la page ouverte : c'est son appareil qui arbitre.

## Les treize robots

| Robot | Tir | Technique 1 | Technique 2 | Extension du territoire |
| --- | --- | --- | --- | --- |
| Karim, l'Émeraude | Éclats d'émeraude | Attraction | Répulsion (juste après l'Attraction : Zénith) | Minuit d'Émeraude |
| Syed, le Stratège | Carreaux | Volée | Ligne de boucliers | La Dernière Ligne |
| Lame, la Découpe | Entaille | Quadrillage | Coupe nette | L'Atelier des Mille Coupes |
| Pôle, l'Aimant | Rivets | Deux pôles | Inversion | Le Grand Aimant |
| Piston, le Cogneur | Coups de piston (Frappe parfaite au bon rythme) | Poing-grappin | Onde de choc | La Grande Presse |
| Givre, le Glacial | Glaçons (ralentissent) | Blizzard | Armure de glace | Le Zéro Absolu |
| Bobine, l'Électrique | Arc électrique | Foudre | Saut d'arc | La Cage de Foudre |
| Ressort, le Bondissant | Billes qui rebondissent | Bond écrasant | Tremplin | Le Grand Rebond |
| Dylan, le Savant | Symboles mathématiques | Exponentielle | Nombre d'or | Le Dernier Théorème |
| Vatsan, le Gamer | Pixels | Voiture-fusée | Construction | L'Arène Ultime |
| Lucas, le Roi de Cœur | Cœurs | Cœur brisé | Battement | Le Royaume aux Deux Drapeaux |
| Kenan, le Délégué | Salade, tomate, oignon | Sauce piquante | Prise de parole | Le Conseil du Grand Kebab |
| Houssam, le Geek | Touches de clavier | Bloc de TNT | Ctrl + Z | Le Serveur Infini |

Une voix annonce chaque territoire en japonais (en arabe pour Dylan et Lucas, en turc pour Kenan), avec un timbre et un traitement propres à chaque robot.

Chaque territoire a sa parade, dure 9 secondes et se brise si son auteur prend assez de dégâts.

## Niveau des robots adverses

Quatre niveaux, réglables dès l'accueil : Tranquille (ils visent mal, frappent doucement et attaquent un par un), Normal, Costaud, Redoutable.

## Cache-cache

Les cachés ont 20 secondes pour trouver une planque, puis doivent tenir 150 secondes. Un robot trouvé devient chercheur. Les chercheurs ont un sonar, les cachés un leurre. Se plier (touche C ou bouton) permet de passer sous le lit et sous les meubles.

Les trois tiroirs du bureau s'ouvrent par leur poignée : on y entre en sautant dans le trou.

## Commandes

Elles sont dans le jeu, bouton « Commandes ». Maintenir le saut allume le jetpack, tant que la barre de vol n'est pas vide. La qualité d'image se règle dans « Réglages » : Économe, Équilibré, Beau, Ultra. Sur téléphone, on choisit portrait, paysage ou automatique au premier lancement, puis dans les réglages.

Il n'y a pas de musique, seulement des bruitages.

## Développement

```
npm install
npm run dev
npm run build
npm run verif                    # compilation et courte partie simulée, en quelques secondes
node tests/equilibre.mjs 8 2     # équilibre entre les robots
node tests/equilibre.mjs 8 2 --robot=lucas   # seulement les duels d'un robot
node tests/niveaux.mjs 16        # difficulté : joueurs simulés contre chaque niveau
node tests/cache.mjs 24          # cache-cache, planques et tiroirs
node tests/reseau.mjs            # partie à trois navigateurs (serveur de dev lancé)
node tests/reseau.mjs cache       # la même chose en cache-cache
node tests/froid.mjs "http://localhost:5192/?debug" 9511   # temps du tout premier lancement
```

Chaque robot tient dans un fichier, `src/robots/<nom>.js`. Le rôle des autres fichiers et la recette pour ajouter un robot sont dans `CLAUDE.md`.

La chambre et les robots sont modélisés et éclairés dans Blender par `outils/chambre.py`, `outils/robots.py` et `outils/decors.py`. Les portraits du menu viennent du jeu lui-même (`outils/portraits.mjs`). Les photos d'origine ne sont pas dans le dépôt.

## Crédits

Three.js et PeerJS (MIT). Bruitages de base : Kenney (CC0). Voix japonaises : synthèse avec Qwen3-TTS (Apache 2.0). Voix arabes, turque et voix de Houssam : synthèse avec Chatterbox Multilingual (MIT). Symboles en relief : Noto Sans Math (OFL). Police : Saira (OFL). Le domaine de Syed s'inspire de son jeu Battle Lines.
