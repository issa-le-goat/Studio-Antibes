// Grille tarifaire. Les « id » sont repris par le formulaire de commande
// et par la Netlify Function (netlify/functions/commande.mjs).
export type Offre = {
  id: string;
  nom: string;
  prix: string;
  delai: string;
  accroche: string;
  inclus: string[];
  populaire?: boolean;
};

export const offres: Offre[] = [
  {
    id: 'essentiel',
    nom: 'Essentiel',
    prix: '490 €',
    delai: '72 h',
    accroche: 'Une page claire pour être trouvé sur Google.',
    inclus: [
      'Site une page, mobile d’abord',
      'Horaires, adresse, plan et appel en un clic',
      'Référencement local de base',
      '1 série de retouches',
      'Mise en ligne en 72 h',
    ],
  },
  {
    id: 'vitrine',
    nom: 'Vitrine',
    prix: '790 €',
    delai: '72 h',
    accroche: 'Le site complet d’un commerce qui veut se démarquer.',
    inclus: [
      'Jusqu’à 5 pages',
      'Galerie photos et présentation des services',
      'Formulaire de contact',
      'Fiche Google Business optimisée',
      '2 séries de retouches',
      'Mise en ligne en 72 h',
    ],
    populaire: true,
  },
  {
    id: 'premium',
    nom: 'Premium',
    prix: '1\u00a0490 €',
    delai: '7 jours',
    accroche: 'Prise de rendez-vous ou petite boutique en ligne.',
    inclus: [
      'Tout ce que contient Vitrine',
      'Réservation ou commande en ligne',
      'Rédaction des textes optimisée SEO',
      'Animations sur mesure',
      '3 séries de retouches',
      'Formation de 30 min pour être autonome',
      'Mise en ligne sous 7 jours',
    ],
  },
];

// Suivi mensuel, sans engagement. Les « id » sont repris par le formulaire.
export const suivis = [
  {
    id: 'essentiel',
    nom: 'Suivi essentiel',
    prix: '39 € / mois',
    detail: 'Hébergement, sauvegardes, mises à jour de sécurité et une petite modification par mois (horaires, prix, photo).',
  },
  {
    id: 'plus',
    nom: 'Suivi plus',
    prix: '69 € / mois',
    detail: 'Tout le suivi essentiel, jusqu’à 1 h de modifications par mois et la publication de vos actualités.',
  },
];
