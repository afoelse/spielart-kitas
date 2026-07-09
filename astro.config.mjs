// @ts-check
import { defineConfig } from 'astro/config';

// Static, cookie-free, multilingual site for the two Spielart Kitas.
// Routing: /de/ (default & fallback), /es/, /en/ — see src/pages/[lang]/.
export default defineConfig({
  site: 'https://spielart-berlin.com',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'es', 'en'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  redirects: {
    '/': '/de/',
  },
  build: {
    // Inline small stylesheets, keep the big one external & cacheable.
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
