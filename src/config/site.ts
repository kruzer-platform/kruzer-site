/**
 * The only place that holds the site's URL and its links.
 * SITE_URL is Cloudflare's free URL. The custom domain, kruzer.app, will replace it.
 */
export const SITE_URL = 'https://kruzer-site.kruzer-platform.workers.dev';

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
