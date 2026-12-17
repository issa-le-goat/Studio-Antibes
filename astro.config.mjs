import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// À changer quand tu auras ton nom de domaine.
export default defineConfig({
  site: 'https://studio-antibes.netlify.app',
  integrations: [sitemap({ filter: (p) => !p.includes('/merci'), lastmod: new Date() })], // lastmod = date du build
  build: { inlineStylesheets: 'always' }, // CSS dans la page : aucun fichier bloquant
  // Content-Security-Policy : Astro calcule l'empreinte (hash) de chaque script et style
  // de la page et l'écrit dans une balise <meta>. Un script injecté n'a pas d'empreinte
  // valide, le navigateur refuse de l'exécuter.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      // Les attributs style="--i:0" du titre (décalage d'animation) ne peuvent pas être hachés.
      // Autoriser les styles en attribut ne permet pas d'exécuter du JavaScript.
      styleDirective: { resources: [{ resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },
  vite: { plugins: [tailwindcss()] },
});
