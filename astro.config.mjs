// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import typoFr from './integrations/typo-fr.mjs';
import cssUtile from './integrations/css-utile.mjs';
import { readFileSync } from 'node:fs';

// Pages en attente de validation client (src/data/publication.json) : hors sitemap tant que non publiées.
const publication = JSON.parse(readFileSync(new URL('./src/data/publication.json', import.meta.url), 'utf8'));

// https://astro.build/config
export default defineConfig({
  site: 'https://www.sbdesign.fr',
  output: 'static',
  compressHTML: true,  // 08/12 Astro 7 : garder la compression d'Astro 5 (le défaut 'jsx' change les espaces entre balises)
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en', 'it'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    typoFr(),
    cssUtile(),
    sitemap({
      // Pages de remerciement de formulaire (noindex) : hors sitemap.
      filter: (page) =>
        !page.includes('/espace-agences-merci/') && !page.includes('/mentions-legales/') && !page.includes('/confidentialite/') &&  // 07/12 : pages légales noindex
        (publication.agencesClimPubliees || !publication.pagesEnAttente.some((p) => page.endsWith(p))),
      // Annotations hreflang FR/EN/IT dans le sitemap (Problème 6 SEO).
      // FR = locale par défaut sans préfixe d'URL ; EN sous /en/, IT sous /it/.
      i18n: {
        defaultLocale: 'fr',
        locales: {
          fr: 'fr-FR',
          en: 'en-GB',
          it: 'it-IT',
        },
      },
    }),
  ],
  image: {
    domains: [],
  },
});
