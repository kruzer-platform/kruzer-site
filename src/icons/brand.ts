import {
  siArgo,
  siBackstage,
  siCilium,
  siClaude,
  siDocker,
  siGithub,
  siGithubactions,
  siGo,
  siGooglecloud,
  siGrafana,
  siJira,
  siKubernetes,
  siModelcontextprotocol,
  siOpenbao,
  siOpentelemetry,
  siPostgresql,
  siPrometheus,
  siReact,
  siSonarqubeserver,
  siTerraform,
  siTraefikproxy,
  type SimpleIcon,
} from 'simple-icons';
import lokiSvg from './vendor/loki.svg?raw';
import slackSvg from './vendor/slack.svg?raw';

export interface BrandIcon {
  size: 24 | 128;
  paths: { d: string; color: string }[];
}

/** For the logos whose own color cannot be read on the dark background. */
const LIGHT = 'var(--ink)';

const drawing = (d: string, color: string): BrandIcon => ({ size: 24, paths: [{ d, color }] });
const brand = ({ path, hex }: SimpleIcon) => drawing(path, `#${hex}`);
const light = ({ path }: SimpleIcon) => drawing(path, LIGHT);

function devicon(svg: string, color?: string): BrandIcon {
  const paths = [...svg.matchAll(/<path d="([^"]+)"(?: fill="([^"]+)")?/g)];
  return {
    size: 128,
    paths: paths.map(([, d = '', fill]) => ({ d, color: fill ?? color ?? LIGHT })),
  };
}

/** Read at build time: the page only carries the drawings it uses. */
export const BRAND_ICONS = {
  go: brand(siGo),
  react: brand(siReact),
  mcp: light(siModelcontextprotocol),
  slack: devicon(slackSvg),
  github: light(siGithub),
  jira: light(siJira),
  backstage: brand(siBackstage),
  claude: brand(siClaude),
  actions: brand(siGithubactions),
  docker: brand(siDocker),
  argo: brand(siArgo),
  prometheus: brand(siPrometheus),
  grafana: brand(siGrafana),
  loki: devicon(lokiSvg, '#f59a27'),
  opentelemetry: light(siOpentelemetry),
  sonar: brand(siSonarqubeserver),
  kubernetes: brand(siKubernetes),
  gcp: brand(siGooglecloud),
  terraform: brand(siTerraform),
  cilium: brand(siCilium),
  traefik: brand(siTraefikproxy),
  postgresql: brand(siPostgresql),
  openbao: light(siOpenbao),
  // Not brands: the design's own icons. LiteLLM is in neither icon set.
  litellm: drawing('M3 6h11V3l7 5-7 5v-3H3zM21 14H10v-3l-7 5 7 5v-3h11z', 'var(--mute)'),
  job: drawing(
    'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2.5a7.5 7.5 0 1 1 0 15 7.5 7.5 0 0 1 0-15zM10.8 7h2.4v4.6l3.3 2-1.2 2-4.5-2.7z',
    LIGHT,
  ),
  plus: drawing('M10.5 4h3v6.5H20v3h-6.5V20h-3v-6.5H4v-3h6.5z', LIGHT),
} satisfies Record<string, BrandIcon>;

export type BrandIconName = keyof typeof BRAND_ICONS;
