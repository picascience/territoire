# Territoire

Un jeu de tir à la première personne entre robots miniatures, dans une chambre reconstruite en 3D. Seul contre des robots ou entre amis, sur téléphone et sur PC.

**Jouer : https://picascience.github.io/territoire/**

## Jouer entre amis

1. « Créer un salon », puis « Copier le lien pour tes amis ».
2. Les amis ouvrent le lien et appuient sur « Entrer ».
3. L'hôte choisit le mode, les robots ajoutés, le score à atteindre, puis lance la partie.

Six modes à plusieurs : Assaut, chacun pour soi, équipes, la Mue, la Zone, cache-cache. La Course se joue seul.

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

## Assaut

Seul ou à plusieurs, contre des vagues de machines de plus en plus dures : neuf sortes, avec un robot géant toutes les cinq manches.

- Après chaque manche, on choisit une carte parmi trois. Il y en a 46. Deux cartes qui vont ensemble débloquent une fusion.
- Les boulons ramassés restent après la partie.
- La manche 20 est à battre ; ensuite, c'est sans fin.

## Les autres modes

- La Mue : chaque robot démonté te change en un autre. Le premier à les avoir tous été gagne.
- La Zone : tenir le cercle pour marquer. Il change de place.
- La Course : quatre circuits d'anneaux, avec des médailles et le fantôme de ton meilleur temps.
- Dix règles folles à mélanger : sur la Lune, géants, minuscules, billard…

## Progresser

L'atelier échange les boulons contre des améliorations, valables à l'Assaut, et des couleurs pour les robots. Il y a aussi trois missions et un défi par jour, 31 trophées, une maîtrise par robot et des records. Tout se gagne en jouant. La sauvegarde reste dans le navigateur.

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
node tests/assaut.mjs            # manche atteinte à l'Assaut, par niveau
node tests/course.mjs            # un robot termine chaque circuit
node tests/progres.mjs           # boulons, missions, trophées
node tests/reseau.mjs            # partie à trois navigateurs (serveur de dev lancé)
node tests/reseau.mjs cache       # la même chose en cache-cache
node tests/froid.mjs "http://localhost:5192/?debug" 9511   # temps du tout premier lancement
```

Chaque robot tient dans un fichier, `src/robots/<nom>.js`. Le rôle des autres fichiers et la recette pour ajouter un robot sont dans `CLAUDE.md`.

La chambre et les robots sont modélisés et éclairés dans Blender par `outils/chambre.py`, `outils/robots.py` et `outils/decors.py`. Les portraits du menu viennent du jeu lui-même (`outils/portraits.mjs`). Les photos d'origine ne sont pas dans le dépôt.

## Crédits

Three.js et PeerJS (MIT). Bruitages de base : Kenney (CC0). Voix japonaises : synthèse avec Qwen3-TTS (Apache 2.0). Voix arabes, turque et voix de Houssam : synthèse avec Chatterbox Multilingual (MIT). Symboles en relief : Noto Sans Math (OFL). Police : Saira (OFL). Le domaine de Syed s'inspire de son jeu Battle Lines.
