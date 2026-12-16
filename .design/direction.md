# Direction v2

- **Product** : Issa, développeur à Antibes, livre en 72 h le site d'un commerce de quartier, à prix affiché.
- **Character** : franc, local, soigné.
- **World** : la rue commerçante d’Antibes. Enseignes peintes, ardoises de prix à la craie, étiquettes de prix à œillet, bons de commande. Le sable des murs, le bleu des enseignes, le corail d'un store.
- **Moments** :
  1. Le Hero : « Votre site pro en 72 h » d'un bord à l'autre, et la maquette d'une boulangerie qui déborde sur la section suivante.
  2. Les Offres : la section entière est une ardoise, prix et contenu écrits dessus.
- **Signature** : les **points de conduite** (« Essentiel ……… 490 € »), à deux endroits seulement : l'ardoise des Offres et le résumé du Hero.

## Gestes (références Awwwards)
1. **Échelle typographique franche** : le titre du Hero et celui du Contact vont d'un bord à l'autre (≈ 9× le texte courant), le texte courant passe à 18 px.
2. **Aplats de couleur pleine section** : sable, bleu Méditerranée, ardoise, corail, bleu nuit. C'est le rythme de la page, pas l'alternance clair/sombre.
3. **L'univers jusqu'à l'interface** : header comme une enseigne, étiquettes de prix à la place des étiquettes numérotées, section tarifs en ardoise, formulaire de commande présenté comme un bon de commande.
4. **Une seule famille** : superfamille Instrument (Serif pour les titres, Sans pour le reste), plus de JetBrains Mono.

## Mouvement (v3, branche redesign/motion)
Mouvement : niveau 2 (premium) · 4 gestes, une courbe expo.out (expo.inOut pour les rideaux), durées 0,5 / 0,9 / 1,2 s :
1. **Lignes découpées** (recette 1) : chaque titre h1/h2 monte ligne par ligne depuis un masque. Le h1 au chargement, les h2 à l'entrée dans l'écran.
2. **Rideau** (recette 4) : les maquettes (boulangerie, fleuriste) et la fiche d'identité se dévoilent de bas en haut, le contenu dézoome légèrement.
3. **Tracé à la craie** (scrub, recette 5 adaptée au World) : les points de conduite se tracent de gauche à droite au fil du scroll ; dans « Qui je suis », les mots de l'histoire s'allument.
4. **Le scroll pilote** (desktop seulement, 2 épinglages) : la page du fleuriste défile dans son navigateur au rythme du doigt ; dans Méthode, la frise J+0 → J+3 se trace et chaque jour s'allume quand le trait l'atteint. La maquette du Hero remonte un peu plus vite que le titre (parallaxe légère).
+ Survols (recette 7) : fond qui balaie sur les boutons, soulignement qui pousse sur les liens.
Lenis pour le défilement lissé sur desktop ; natif sur mobile.

# Direction v4 (branche redesign/v4) : « la rue s'allume »

Product, Character, World inchangés (v2). Ce qui change : on emprunte un principe à chacun de trois sites primés, jamais leur mise en page ni leurs visuels.

| Site primé | Principe emprunté | Où, chez nous |
|---|---|---|
| Lando Norris, Awwwards Site of the Year 2025 (OFF+BRAND) | un trait qui se dessine au scroll, puis la couleur arrive ; une petite carte d'info vivante posée dans un coin (« Next race ») | la rue d’Antibes la nuit, dessinée au trait puis allumée vitrine par vitrine (Contact) ; la carte « Contenus envoyés aujourd'hui ? » avec les vraies dates de maquette et de mise en ligne (Hero) |
| Floema, Site of the Month mai 2026 (Bürocratik) | les images se dévoilent par tranches verticales décalées | la maquette du Hero et la démo fleuriste |
| Locomotive / Lusion | un seul objet riche par écran, beaucoup d'air autour, typo géante | « 72 h » géant aussi sur mobile ; fiche et titre côte à côte dans Qui je suis |

- **Moments** : 1. le Hero (titre géant + maquette + carte des dates) ; 2. l'ardoise des Offres ; 3. la rue de nuit du Contact.
- **Signature** : points de conduite, au Hero (dans la carte) et sur l'ardoise. Pas ailleurs.
- **Visuels** : illustrations vectorielles en aplats (rue, fleurs de la démo) dessinées en code, dans la palette. Pas de photo inventée.

Mouvement : niveau 2 · 4 gestes : 1. lignes découpées (titres) ; 2. tranches (recette 4 adaptée : 5 volets qui se retirent en décalé) ; 3. tracé puis allumage de la rue (scrub) ; 4. le scroll pilote (démo fleuriste et frise, desktop). Retiré : les mots qui s'allument (texte à 22 % d'opacité pendant le scroll = contraste insuffisant).
