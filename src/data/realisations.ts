// Ajoute une entrée par nouveau site livré. Mets la démo HTML dans public/demos/.
export type Realisation = {
  titre: string;
  type: string;
  description: string;
  lien?: string;        // URL de la démo ou du site en ligne
  fichierDemo?: string; // chemin dans public/ (vérifié à la compilation)
  apercu: {             // maquette dessinée sur la carte
    domaine: string;
    nom: string;
    accroche: string;
    cta: string;
    palette: { fond: string; marque: string; texte: string; doux: string };
    lignes: { label: string; valeur: string }[];
  };
};

export const realisations: Realisation[] = [
  {
    titre: 'Fleuriste',
    type: 'Démo',
    description: 'Vitrine florale avec bouquets du moment, galerie et commande par téléphone.',
    fichierDemo: 'demos/demo-fleuriste.html',
    apercu: {
      domaine: 'fleuriste-exemple.fr',
      nom: 'Atelier Pivoine',
      accroche: 'Bouquets de saison, composés le matin même',
      cta: 'Commander',
      palette: { fond: '#f8eeee', marque: '#8c2f4a', texte: '#2a1218', doux: '#f1dfe1' },
      lignes: [
        { label: 'Bouquet du jour', valeur: 'dès 25 €' },
        { label: 'Composition mariage', valeur: 'sur devis' },
        { label: 'Livraison à Antibes', valeur: '5 €' },
      ],
    },
  },
];

// Nombre d'emplacements « Votre commerce ici » affichés après les réalisations.
export const emplacementsLibres = 2;
