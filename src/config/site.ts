/** The only place that holds the site's links and its URL, a custom domain in wrangler.jsonc. */
export const SITE_URL = 'https://kruzer.app';

export const LINKS = {
  organization: 'https://github.com/kruzer-platform',
  architecture: 'https://github.com/kruzer-platform/kruzer-platform',
  linkedin: 'https://www.linkedin.com/in/juank-dev/',
} as const;

export const META = {
  title: 'Kruzer: People hold the helm. Agents build the software.',
  description:
    'Kruzer is an AI software factory for teams that run many services. It takes in work, builds it, ships it and watches it in production.',
  image: {
    path: '/og.png',
    width: 1200,
    height: 630,
    alt: 'Kruzer. People hold the helm. Agents build the software.',
  },
  themeColor: '#050d16',
} as const;
