# Brief — redesign v2 (branche redesign/v2, depuis main)

- **Produit** : site vitrine d'Issa, étudiant développeur à Antibes, qui vend des sites clés en main aux commerçants et artisans. Essentiel 490 €, Vitrine 790 €, Premium 1 490 € ; suivi 39 ou 69 €/mois. Maquette 48 h et mise en ligne 72 h après acompte et contenus (Premium : 7 jours).
- **Public** : boulangers, fleuristes, coiffeurs, plombiers, restaurateurs d’Antibes et de la Côte d’Azur. Peu technophiles, sur mobile, veulent un prix et un délai clairs.
- **Pages** : accueil (Hero, Qui je suis, Offres, Réalisations, Méthode, FAQ, Contact), /commander (6 étapes), /merci, mentions légales, confidentialité.
- **Stack** : Astro 7, Tailwind 4, polices fontsource. Netlify + Function /api/commande. CSP par hash, en-têtes de sécurité.
- **Contraintes** : garder contenu, ordre des sections, tarifs, formulaire et logique ; Lighthouse > 90 ; 375 px ; AA ; prefers-reduced-motion ; français.
- **Marque** : Bleu Méditerranée #0B3D91, corail #FF6B4A, sable (choix d'Issa). Pas de logo graphique (favicon triangle).
- **Déjà validé par Issa (1re tentative)** : direction « ardoise de commerçant », retrait des effets waouh (verre, grain, halos, curseur, magnétique, tilt, marquee, titres animés).

## Manques
| Visuel | Existe ? | Issue choisie |
|---|---|---|
| Portrait d'Issa (Qui je suis) | non, Issa ne veut pas de photo pour l'instant | 3 : section conçue sans photo (texte en grand + fiche d'identité en étiquette). Pas de monogramme |
| Photos des sites réalisés | non (aucun client encore) | 3 : maquettes dessinées en code avec du vrai contenu (prix, horaires) : c'est le produit lui-même |
| Photos de fleurs dans la démo fleuriste | non (dégradés flous aujourd'hui) | 3 : remplacées par des aplats de couleur nommés et prix (« Pivoines · 39 € »), pas de flou |
| Logo | favicon seulement | 3 : nom en Instrument Serif, pas de nouveau logo |
| Avis clients | non | pas de section avis, rien d'inventé |
| Outil de génération d'images | non disponible | — |
