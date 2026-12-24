# Territoire

Un jeu de tir à la première personne entre robots miniatures, dans une chambre reconstruite en 3D. Seul contre des robots ou entre amis, sur téléphone et sur PC.

**Jouer : https://picascience.github.io/territoire/**

## Jouer entre amis

1. « Créer un salon », puis « Copier le lien pour tes amis ».
2. Les amis ouvrent le lien et appuient sur « Entrer ».
3. L'hôte choisit le mode, les robots ajoutés, le score à atteindre, puis lance la partie.

Jusqu'à 8 joueurs, robots compris. L'hôte doit garder la page ouverte : c'est son appareil qui arbitre.

## Les cinq robots

| Robot | Tir | Technique 1 | Technique 2 | Extension du territoire |
| --- | --- | --- | --- | --- |
| Karim, l'Émeraude | Éclats d'émeraude | Attraction | Répulsion (juste après l'Attraction : Zénith) | Minuit d'Émeraude |
| Sied, le Stratège | Carreaux | Volée | Ligne de boucliers | La Dernière Ligne |
| Lame, la Découpe | Entaille | Quadrillage | Coupe nette | L'Atelier des Mille Coupes |
| Pôle, l'Aimant | Rivets | Deux pôles | Inversion | Le Grand Aimant |
| Piston, le Cogneur | Coups de piston (Frappe parfaite au bon rythme) | Poing-grappin | Onde de choc | La Grande Presse |

Chaque territoire a sa parade, dure 9 secondes et se brise si son auteur prend assez de dégâts.

## Commandes

Elles sont dans le jeu, bouton « Commandes ». Maintenir le saut allume le jetpack, tant que la barre de vol n'est pas vide. La qualité d'image se règle dans « Réglages » : Économe, Équilibré, Beau, Ultra.

## Respect du Coran

Le Coran est posé sur le bureau. Une zone fermée, du sol au plafond, l'entoure : aucun robot n'y entre, aucun tir n'y passe, aucune trace ni technique ne s'y pose, et il est retiré de l'image pendant les territoires. `node tests/coran.mjs` le vérifie.

Il n'y a pas de musique, seulement des bruitages.

## Développement

```
npm install
npm run dev
npm run build
node tests/equilibre.mjs 40 1    # équilibre entre les robots
node tests/coran.mjs             # zone protégée
node tests/reseau.mjs            # partie à trois navigateurs (serveur de dev lancé)
```

La chambre et les robots sont modélisés et éclairés dans Blender par `outils/chambre.py` et `outils/robots.py`. Les photos d'origine ne sont pas dans le dépôt.

## Crédits

Three.js et PeerJS (MIT). Bruitages de base : Kenney (CC0). Police : Saira (OFL). Le domaine de Sied s'inspire de son jeu Battle Lines.
