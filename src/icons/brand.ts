import { siGo, siModelcontextprotocol, siReact } from 'simple-icons';

export interface BrandIcon {
  path: string;
  color: string;
}

/** For the logos whose own color cannot be read on the dark background. */
const LIGHT = 'var(--ink)';

/** Read at build time: the page only carries the drawings it uses. */
export const BRAND_ICONS = {
  go: { path: siGo.path, color: `#${siGo.hex}` },
  react: { path: siReact.path, color: `#${siReact.hex}` },
  mcp: { path: siModelcontextprotocol.path, color: LIGHT },
  // Not brands: the design's own icons.
  job: {
    path: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2.5a7.5 7.5 0 1 1 0 15 7.5 7.5 0 0 1 0-15zM10.8 7h2.4v4.6l3.3 2-1.2 2-4.5-2.7z',
    color: LIGHT,
  },
  plus: { path: 'M10.5 4h3v6.5H20v3h-6.5V20h-3v-6.5H4v-3h6.5z', color: LIGHT },
} satisfies Record<string, BrandIcon>;

export type BrandIconName = keyof typeof BRAND_ICONS;
