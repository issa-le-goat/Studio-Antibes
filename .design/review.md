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

---

# Critique v4

## Tour 0 (version actuelle, branche redesign/motion)

Captures : `shots/v4t0-home-1440-1..8.png`, `v4t0-home-375-1..12.png`, `v4t0-mobile-strip.png`. Mesures : `v4t0-checks-1440.json`, `v4t0-checks-375.json`. 0 erreur console.

Ce qui ne fonctionne pas :
1. **Hero 1440** : un grand coin vide en haut à droite (≈ 540 × 270 px de sable) au-dessus de la maquette.
2. **Hero 375** : le titre ne fait que 52 px (typeRatio 4) et laisse la moitié droite vide ; la promesse « 72 h » ne frappe plus.
3. **Qui je suis 1440** : le titre occupe la moitié gauche, la moitié droite est vide sur tout un écran ; la fiche n'arrive qu'en bas.
4. **Qui je suis** : l'effet « mots qui s'allument » laisse le texte à 22 % d'opacité pendant le scroll : contraste sous AA tant qu'on n'a pas fini de défiler.
5. **Démo fleuriste** : les « fleurs » sont des rectangles de couleur avec un nom. Lu comme un bouche-trou.
6. **FAQ 1440** : la colonne de gauche se vide dès qu'on descend (titre seul en haut).
7. **Mobile** : 4 zones vides de 200 à 300 px.
8. **imageShare 0** : aucune image ; la page est entièrement typographique.
9. **Accessibilité / SEO** : deux liens « Choisir ce suivi » identiques ; les noms de formules sont des `<p>` (pas de titres h3) ; le h1 ne dit ni « site internet » ni « Dreux ».

| Critère | Note | Preuve |
|---|---|---|
| Premier écran | 4 | Titre, phrase, bouton, prix visibles à 1440 ; mais coin vide en haut à droite et titre faible à 375. |
| Hiérarchie | 4 | Un bouton corail par écran. |
| Rythme | 4 | Aplats variés ; mais zones vides sur mobile. |
| Visuels | 3 | Maquettes riches, mais fleurs en rectangles et aucune image. |
| Caractère | 4 | Enseigne, ardoise, étiquettes, J+0 / J+3. |
| Finition | 3 | Liens ambigus, texte à 22 % d'opacité, colonnes vides. |

Note façon jury : Design 7 · Usabilité 7 · Créativité 6,5 · Contenu 7 → **6,9 / 10**.

## Tours 1 et 2 (v4)

Captures : `shots/v4t2-home-1440-1..10.png`, `v4t2-home-375-1..12.png`, `v4t2-mobile-strip.png`, `v4t2-1440-sheet.png`, plus les pleines pages en mouvement réduit et sans JS. Mesures : `v4t2-checks-1440.json`, `v4t2-checks-375.json` (après un défilement complet, avec audit de contraste AA).

Le tour 1 a trouvé : un bug de grille dans le Hero (titre poussé dans une 3e colonne), la tuile « Pivoines » invisible sur son fond (bug déjà présent en v3), le pied de page décalé de la grille, et le titre de Méthode **jamais affiché** (bug déjà présent en v3 : l'épinglage enveloppe la section, que le script ne retrouvait plus). Tout est corrigé au tour 2.

Mesures du tour 2 : 0 débordement, 0 bouton sur deux lignes, 0 bouche-trou, 0 image cassée, 0 texte sous le contraste AA, 0 erreur console, 1 h1, titres h1 > h2 > h3 dans l'ordre. typeRatio 10,5 (desktop) et 6,5 (mobile, contre 4 avant). Part d'image (SVG compris) 0,11 contre 0,06. Les « zones vides » restantes du script sont les espaces réservés des sections épinglées et la rue en SVG (le script ne compte pas les SVG) : faux positifs, vérifiés à l'œil.

| Critère | Note | Preuve |
|---|---|---|
| Premier écran | 5 | 1440 : titre, phrase, prix, bouton, vraies dates de maquette et de mise en ligne, maquette ; plus de coin vide. 375 : « 72 h » géant. |
| Hiérarchie | 4 | Un bouton corail par écran ; la carte des dates est en retrait (fond carte, pas d'accent). |
| Rythme | 4 | Sable, bleu, ardoise, sable, corail, sable, nuit ; la rue ferme la page. |
| Visuels | 4 | Fleurs dessinées, rue de nuit. Les vitrines restent des aplats jaunes sans contenu. |
| Caractère | 5 | Rideaux qui se lèvent, rue qui s'allume, ardoise, étiquettes : rien de tout ça n'irait à un autre studio. |
| Finition | 4 | Contraste AA partout, liens explicites, pied de page aligné. |
| Mieux que tour 0 | 5 | Deux bugs visibles corrigés, plus de vide, plus d'images, plus de caractère. |

Note façon jury : Design 7,5 · Usabilité 8 · Créativité 7,5 · Contenu 7 → **7,6 / 10** (tour 0 : 6,9).

Reste ouvert : contenu des vitrines de la rue (proposé puis refusé par Issa), vraies photos.

## Tour 3 (v4) : Antibes + entrée « le site se construit »

- Correction d'Issa : studio basé à **Antibes** (06600, Alpes-Maritimes), pas à Dreux. Textes, JSON-LD (adresse, zone desservie, région), geo FR-06, FAQ (villes voisines), maquettes, bon de commande, image de partage régénérée. Plus aucune mention de Dreux dans `src` ni `dist`.
- Entrée : rideau qui se lève sur une page vide → les blocs du site se posent un à un pendant que l'horloge de la barre d'adresse compte 0 h → 72 h → tampon « En ligne · J+3 ». ≈ 3,5 s, sans bloquer : titre et bouton lisibles dès la première image. Démarre quand la maquette est à l'écran (mobile compris). Mouvement réduit / sans JS : maquette complète, horloge à 72 h, tampon posé.
- Captures : `shots/v4t3-entree-sheet.png` (6 instants), `v4t3-mobile-entree.png`, `v4t3-hero-reduced.png`, `v4t3-hero-nojs.png`. Mesures `v4t3-checks-*.json` : 0 débordement, 0 contraste sous AA, 0 erreur.
- 2 bugs trouvés pendant le tour et corrigés : fonds des tuiles perdus (deux attributs style), horloge figée (`@property` avec inherits: false, lu par un ::after).

## Tour 4 (v4) : la rue devient cliquable

- Chaque boutique de la rue ouvre une fenêtre (`<dialog>` natif) avec le site d'exemple du commerce, qui se construit à l'ouverture (horloge 0 → 72 h). Données dans `src/data/commerces.ts` (6 commerces fictifs, aussi utilisés par la maquette du Hero).
- Survol volontairement évident : bâtiment soulevé de 14 px, cadre corail, bulle « Voir le site → », voisins à 40 % d'opacité, curseur main ; phrase d'invite au-dessus de la rue. Même rendu au focus clavier.
- Accessibilité : sans JS, la rue reste une image ; avec JS, boutons nommés, Tab + Entrée/Espace, Échap ou clic sur le fond pour fermer, le focus revient sur la boutique. Mobile : rue dans son propre défilement horizontal (seul « débordement » mesuré, voulu), page à 375 px.
- Testé (`shots/v4t4-*`) : survol, clic, clavier, fond, toucher mobile, 0 erreur, 0 contraste sous AA.

## Tour 5 · fenêtres des commerces (2026-12-15)
Captures : shots/v4t5-{d,m}-planche.png. 6 fenêtres × 2 largeurs : 0 contraste < 4,5 (2 corrigés sur le restaurant), 0 erreur console, largeur de page 1440 / 375, rien ne déborde du cadre.
Clavier : Entrée ouvre, focus sur Fermer, Tab → zone du site, flèches font défiler, Échap rend le focus à la boutique. Molette : défile le site, la page derrière ne bouge pas.
Corrigé en cours de tour : prix et boutons coupés sur 2 lignes (mobile), en-tête et pied de fenêtre trop hauts sur mobile, police mono embarquée bloquée par la CSP.
Reste : le lien de référence du fleuriste (fil claude.ai privé) n'a pas pu être lu ; le fleuriste reprend la démo Réalisations.
