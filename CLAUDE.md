# Territoire

Jeu de tir à la première personne entre robots, dans une chambre en 3D. Three.js, PeerJS, Vite. Seul ou à plusieurs, téléphone et PC.
En ligne : https://picascience.github.io/territoire/. Textes, noms et commentaires en français simple.

## Règles

- Robots sans visage. Pas de musique, seulement des bruitages.
- Ne lire que les fichiers utiles : pour un robot, `src/robots/<nom>.js` suffit presque toujours, avec `commun.js`.
- Ne lancer ni Blender ni la synthèse des voix sans demande.
- Petite modif : `npm run verif`. Tests complets seulement si l'équilibrage ou le réseau change.
- Le moteur ne cite jamais un robot par son nom : ce qui est propre à un robot va dans son fichier.
- Le niveau « Tranquille » doit rester vraiment facile (`tests/niveaux.mjs`).
- `Territoire image/` contient des photos privées : jamais dans le dépôt, qui est public.
- Ne pas fusionner dans `main` ni publier sans accord.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `src/robots/<nom>.js` | tout un robot : stats, textes, couleurs, tir, techniques, territoire, effets, sons, icônes, réflexes du bot |
| `src/robots/index.js` | la liste des robots, dans l'ordre du menu, et les tables lues par le moteur |
| `src/robots/commun.js` | ce que plusieurs robots partagent : poses, ondes, murs, réflexes de fuite, cercles au sol |
| `src/sim.js` | moteur du jeu sans image ; l'hôte fait autorité. Tourne aussi dans Node |
| `src/bot.js` | robots adverses : chemins, visée, quatre niveaux |
| `src/arene.js` | géométrie de la chambre : murs, sol, tiroirs, cachettes |
| `src/corps.js` | assemble et anime le corps des robots |
| `src/rendu.js` | scène, caméra, vue à la première personne, finition de l'image |
| `src/chambre.js` | matières et lumière de la chambre, bascule vers les territoires |
| `src/effets.js` | particules, tirs, marques, zones, décors lointains |
| `src/formes.js` | objets modélisés partagés, drapeaux, débris, traînées, grandes formes de lumière |
| `src/sons.js` | bruitages et voix |
| `src/icones.js` | pictogrammes communs |
| `src/net.js` | salon en ligne |
| `src/ecran.js` | taille et sens de l'écran |
| `src/main.js` | menu, réglages, commandes, affichage, boucle du jeu |
| `src/style.css`, `index.html` | apparence et structure de la page |
| `src/data/chambre.json` | mesures de la chambre, sorties de Blender |
| `tests/` | `verif` (rapide), `equilibre`, `niveaux`, `cache`, `reseau`, `froid` (premier lancement) |
| `outils/assets.mjs` | range modèles, voix, bruitages et chambre dans `public/a` |
| `outils/robots.py`, `decors.py`, `chambre.py` | modèles Blender : robots, objets des territoires, chambre et sa lumière |
| `outils/robot-glb.mjs`, `empreinte.mjs` | remplace un seul robot dans `robots.glb` ; dit si la chambre a changé |
| `outils/portraits.mjs` | portraits du menu, à lancer avec le jeu ouvert |
| `outils/voix-arabe.py` | synthèse des voix en arabe, en turc et en japonais |

## Ajouter un robot

1. Copier le robot le plus proche dans `src/robots/<nom>.js` (nom en minuscules, sans accent). Changer les stats, les textes, les couleurs.
2. Donner des noms neufs à ses actions, tirs, zones, messages, formes et débris (`objets`, `debris`). Pour les cinq premiers, un doublon arrête le jeu avec un message ; pour `objets` et `debris`, il écrase l'autre sans prévenir.
3. L'ajouter dans `src/robots/index.js` : une ligne d'import, puis son nom dans `PERSOS`, à sa place dans le menu.
4. `npm run verif` : dit ce qui manque et joue toutes ses actions.
5. Régler : `node tests/equilibre.mjs 8 2 --robot=<nom>`. Viser un ratio entre 0,85 et 1,15 ; relancer deux fois, le hasard compte.
6. Modèle : l'ajouter dans `outils/robots.py` (`robot(…)`, sa tête, ses pièces), puis, si c'est demandé :
   `blender -b --factory-startup -P outils/robots.py -- <travail>/rb <nom>`
   `node outils/assets.mjs <travail> robot=<nom>`
   Reporter `epaule` et `hanche`, affichées par Blender, dans `corps.ep` et `corps.ha`.
7. Voix : mettre la prise dans `<travail>/voix/`, remplir `ter.prise`, puis `node outils/assets.mjs <travail> voix=<nom>`.
8. Portrait : `node outils/portraits.mjs` (mode d'emploi en tête du fichier) crée `public/a/p/<nom>.webp`. Il refait tous les portraits : ne garder que le nouveau.
9. Ouvrir le jeu avec `?debug`, essayer tir, techniques et territoire. Lancer les tests complets, ajouter le robot au tableau du README.

`<travail>` : le dossier `travail/`, gardé sur le PC et ignoré par git, avec `rb/` (modèles), `voix/`, `texout/` et `chf/` (chambre), `ga/kenney/` (bruitages).

### Dans un fichier de robot

- `tir`, `a1`, `a2`, `ter` : textes et réglages. `a1.i` : l'action lancée. `joue` : pour choisir l'action soi-même.
- `actions` : `faire` (simulation), `image`, `son`, `pose`. `tirs` : vitesse, dégâts, forme, traînée, impact.
- `zones` : `frappe` ou `pas` (simulation), `danger` (fuite des bots), `alerte`, `cree`, `anime`, `eclate`, `son`.
- `ter` : `pas` (attaque), `zone`, `ciel` et `dom` (images du lointain et des surfaces), `decor`, `voix`.
- La simulation ne touche ni à l'image ni au son : elle émet `S.fxp(…)`, que `evenements` montre et fait entendre.
- Hasard de la partie dans `ter.pas` : `S.rnd`, pas `Math.random`.
- Un petit programme graphique par territoire. Ne jamais réunir tous les territoires dans un seul : le menu mettrait 19 s à s'ouvrir.

## Commandes

| Commande | Durée | Rôle |
| --- | --- | --- |
| `npm run verif` | 2 s | compilation et courte partie simulée, toutes les actions |
| `npm run dev` | 1 s | le jeu sur http://localhost:5192 ; `?debug`, `?bot`, `?tact`, `?q=0..3` |
| `npm run build` | 1 s | compile dans `dist/` |
| `npm run format` | 1 s | Prettier sur `src` et `tests` |
| `node tests/equilibre.mjs 8 2 --robot=<nom>` | 2 s | les douze duels d'un robot |
| `node tests/equilibre.mjs 8 2` | 7 s | les 78 duels |
| `node tests/niveaux.mjs 16` | 9 s | difficulté des quatre niveaux |
| `node tests/cache.mjs 24` | 11 s | cache-cache |
| `node tests/reseau.mjs` | 38 s | partie en ligne ; serveur de dev lancé |
| `node tests/reseau.mjs cache` | 19 s | la même chose en cache-cache |
| `node outils/assets.mjs <travail> voix=<nom>` | 0,2 s | une seule voix (toutes : `voix`, 1 s) |
| `blender … outils/robots.py -- <sortie> <nom>` | 5 s | un seul robot |
| `blender … outils/chambre.py -- <textures> <sortie>` | 4 s | s'arrête si rien n'a changé ; sinon calcul long |

## Publier (après accord)

1. `npm run verif`, puis fusionner la branche dans `main` et pousser `main` : ce sont les sources.
2. `npm run build`.
3. La page en ligne est la branche `gh-pages` : seulement le contenu de `dist/`, plus un fichier `.nojekyll`.
   `git worktree add --detach <tmp> origin/gh-pages` ; dans `<tmp>` : `git rm -rq .`, copier `dist/.`, `touch .nojekyll`,
   `git add -A`, commit « Mise en ligne : … », `git push origin HEAD:gh-pages` ; puis `git worktree remove <tmp>`.
4. Attendre une minute environ et vérifier l'adresse publique.
