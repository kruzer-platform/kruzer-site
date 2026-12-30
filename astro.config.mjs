import { defineConfig, fontProviders } from 'astro/config';
import { SITE_URL } from './src/config/site.ts';

const files = './node_modules/@fontsource';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  // Astro adds the hashes of its own scripts and styles. No style attributes in the markup.
  security: {
    csp: { directives: ["default-src 'self'", "base-uri 'none'", "form-action 'none'"] },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Chakra Petch',
      cssVariable: '--font-display',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            weight: 600,
            style: 'normal',
            src: [`${files}/chakra-petch/files/chakra-petch-latin-600-normal.woff2`],
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Sans',
      cssVariable: '--font-text',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            weight: '100 700',
            style: 'normal',
            src: [`${files}-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2`],
          },
        ],
      },
    },
  ],
});
