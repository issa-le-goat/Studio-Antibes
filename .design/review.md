# Critique, redesign v2

## Tour 0 (main, version d'origine)

Captures : `shots/0-home-1440-1.jpg`, `0-home-1440-2.jpg`, `0-home-375-1.jpg`. Mesures : `0-checks-1440.json`, `0-checks-375.json`.

- 5 zones vides de 213 à 287 px, 3 bouche-trous (« I » géant, dégradé flou, faux positif « en »), marquee qui déborde.
- 5 étiquettes numérotées « 01 / … », 3 familles de police, 948 mots.
- Fond nuit/sable en alternance stricte : clair, sombre, clair, sombre.

## Tour 1

Captures : `shots/1-home-1440-1..6.jpg`. Mesures : `1-checks-1440.json`, `1-checks-375.json`.

Mesures : plus de débordement, de bouche-trou ni d'étiquette numérotée. 2 familles, typeRatio 10,5 sur desktop et 4 sur mobile, fond dominant 25 %, 807 mots. Le texte en 11 px est dans la maquette `aria-hidden` : c'est autorisé.

Il reste des écarts :
- **5 zones vides de 185 à 266 px sur desktop.** Les sections ont 112 px en haut et 112 px en bas, soit 224 px entre deux contenus. C'est au-dessus de la cible de 96 à 128 px.
- **imageShare 0.** Il n'y a pas de photo (voir le brief, section Manques) ; les maquettes codées tiennent ce rôle. L'écart est assumé.
- **« 72 h » apparaît dans 3 sections** : le titre du Hero, la ligne « Mise en ligne en 72 h » des offres et une question de la FAQ. C'est la promesse du produit, et chaque occurrence a un sens différent. L'écart est assumé.
- **Pas d'og:image** : à faire avant la mise en ligne publique (étape 8).

| Critère | Note | Preuve |
|---|---|---|
| Premier écran | 3 | Le titre bord à bord et le prix « À partir de 490 € » se lisent. Mais la maquette commence très bas (1-home-1440-1) et laisse un grand coin vide en haut à droite. |
| Hiérarchie | 4 | Un bouton corail par écran, le titre domine. |
| Rythme | 3 | Les aplats sable, bleu, ardoise, corail et nuit distinguent bien les sections, mais il y a 224 px de vide entre chaque contenu. |
| Visuels | 4 | Maquette boulangerie, démo fleuriste avec aplats nommés, plus aucun bouche-trou. |
| Caractère | 4 | L'enseigne bleue, les étiquettes à œillet, la fiche d'identité, l'ardoise et le gros calendrier J+0 / J+2 / J+3 ne vont pas à un autre produit. |
| Finition | 4 | Alignements propres, un seul accent par aplat. |
| Mieux que tour 0 | 4 | Plus de bouche-trou, des prix à un seul endroit, plus de numéros. Le premier écran est moins rempli que le tour 0, où la maquette était à côté du titre. |

Note façon jury : Design 6,5 · Usabilité 7 · Créativité 6,5 · Contenu 7 → **6,7 / 10**.

Deux critères sont à 3 : il faut un autre tour.

À corriger :
1. Hero : mettre la maquette dans la colonne de droite dès le haut, à côté du titre, en gardant le débordement sur la section bleue.
2. Espacements : 64 px par section sur desktop et 40 px sur mobile, soit 128 et 80 px entre deux sections.

## Tour 2

Captures : `shots/2-home-1440-1..4.jpg`, `2-home-375-1..2.jpg` (8 écrans mobiles), `2-commander-1440-1.jpg`. Mesures : `2-checks-1440.json`, `2-checks-375.json`.

Corrections faites :
- Hero : titre sur 2 lignes bord à bord. La maquette boulangerie est dans la colonne de droite et déborde de 160 px sur la section bleue.
- Sections à 64 px en haut et en bas sur desktop, 40 px sur mobile. Plus aucune zone vide, aux deux largeurs.
- Démo fleuriste moins haute : aplats en 4:3.
- Mobile : la barre « Commander » disparaît quand la section Contact est à l'écran. Vérifié : `show` vaut true au milieu de la page et false sur Contact.
- /commander : intitulés d'étape passés de 12 à 14 px.

Mesures : listes vides partout, 0 erreur dans la console, 2 familles de police, typeRatio 10,5 (desktop) et 4 (mobile), fond dominant 25 %. Écarts justifiés, voir le tour 1 : imageShare 0, « 72 h » ×3, og:image.

| Critère | Note | Preuve |
|---|---|---|
| Premier écran | 4 | À 1440 : titre géant, phrase, bouton corail, « À partir de 490 € » et le haut de la maquette, tout visible sans défiler (2-home-1440-1). Il reste un vide au-dessus de la maquette, à droite de « en 72 h ». |
| Hiérarchie | 4 | Un seul bouton plein par écran ; la barre mobile s'efface sur Contact. |
| Rythme | 5 | Sable, bleu, ardoise, sable foncé, corail, sable, nuit : sept aplats, et la maquette qui chevauche fait le lien entre le Hero et la section bleue (2-home-1440-2). |
| Visuels | 4 | Maquette et démo riches en contenu réel. Sans photo, la page reste plus typographique qu'imagée. |
| Caractère | 4 | Enseigne, étiquettes à œillet, fiche d'identité inclinée, ardoise à points de conduite, J+0 / J+2 / J+3 en très grand, bon de commande. |
| Finition | 4 | Grille de 4 px, rayons cohérents, contraste AA (valeurs vérifiées en v1, palette inchangée). |
| Mieux que tour 0 | 5 | Plus de bouche-trou, de numéro ni de vide. Prix à un seul endroit, page plus courte (7,2 écrans contre 8,5) et beaucoup plus de caractère. |

Note façon jury : Design 7 · Usabilité 7,5 · Créativité 7 · Contenu 7 → **7,1 / 10**, au-dessus du seuil de 6,5.

Ce qui manque pour aller plus haut : de vraies photos (portrait, réalisations clients) pour un vrai imageShare, et une og:image.
