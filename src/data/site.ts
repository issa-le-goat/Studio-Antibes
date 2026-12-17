// Infos générales du studio : modifie-les ici, elles sont reprises partout.
export const studio = {
  nom: 'Studio Antibes',
  baseline: 'Sites web pour commerçants et artisans d’Antibes',
  ville: 'Antibes',
  departement: 'Alpes-Maritimes',
  codePostal: '06600',
  email: 'contact@studio-antibes.fr', // à remplacer
  telephone: '', // ex. '06 00 00 00 00'
  siret: 'SIRET en cours d’attribution', // à compléter
  responsable: 'Issa', // nom affiché dans les mentions légales
  hebergeur: 'Netlify, Inc. – 512 2nd Street, Suite 200, San Francisco, CA 94107, USA',
  // Référencement : codes de vérification donnés par les consoles (méthode « balise HTML »).
  // Colle seulement la valeur de content="…". Vide = balise non affichée.
  googleSiteVerification: '', // Google Search Console
  bingSiteVerification: '', // Bing Webmaster Tools (msvalidate.01)
  // Profils publics (fiche Google Business, LinkedIn, Instagram…) : repris dans les données
  // structurées (sameAs), ils aident Google à relier le site à la fiche et aux réseaux.
  profils: [] as string[],
};
