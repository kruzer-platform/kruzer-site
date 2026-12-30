import { defineDiagram } from './types';

const templates = ['go', 'react', 'job', 'mcp', 'plus'] as const;
type Template = (typeof templates)[number];

export const services = defineDiagram({
  id: 'services-diagram',
  still: 1,
  pieces: templates,
  steps: [
    {
      caption: 'A new backend is ready to deploy from its first commit.',
      pieces: { go: 'on' },
    },
    { caption: 'Frontends follow the same path as everything else.', pieces: { react: 'on' } },
    {
      caption: 'Jobs get the same tests, alerts and owner as any service.',
      pieces: { job: 'on' },
    },
    { caption: 'A service can also offer its tools to agents.', pieces: { mcp: 'on' } },
    {
      caption: 'Need something else? Add a template and every team can use it.',
      pieces: { plus: 'on' },
    },
  ],
});

/** Services of the example company: how many of each template, in the order of `templates`. */
const projects = [
  { name: 'Store', mix: [22, 12, 8, 5, 3] },
  { name: 'Payments', mix: [27, 6, 9, 5, 3] },
  { name: 'Logistics', mix: [20, 9, 13, 4, 4] },
  { name: 'Accounts', mix: [21, 15, 6, 5, 3] },
  { name: 'Analytics', mix: [14, 10, 17, 5, 4] },
];

/** The design's shuffle: the same seed gives the same squares in every build. */
function shuffle(items: Template[], seed: number) {
  let random = seed;
  for (let i = items.length - 1; i > 0; i--) {
    random = (random * 1103515245 + 12345) % 2147483648;
    const j = Math.floor((random / 2147483648) * (i + 1));
    [items[i], items[j]] = [items[j] as Template, items[i] as Template];
  }
  return items;
}

export const catalog = projects.map(({ name, mix }, index) => ({
  name,
  services: shuffle(
    templates.flatMap((template, at) => Array<Template>(mix[at] ?? 0).fill(template)),
    7 + index * 31,
  ),
}));
