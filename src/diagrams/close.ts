import { defineDiagram } from './types';

export const moments = [
  { id: 'detect', name: 'Detect', does: 'A rule in Prometheus, Loki or Sonar fires.' },
  { id: 'group', name: 'Group', does: 'Related signals become one case.' },
  {
    id: 'investigate',
    name: 'Investigate',
    does: 'Deploys, logs and code, with read-only access.',
  },
  {
    id: 'conclude',
    name: 'Conclude',
    does: 'Likely cause, evidence and confidence. If unsure, a person takes over.',
  },
  {
    id: 'open',
    name: 'Open a ticket',
    does: 'Same intake, same rules. Serious incidents also alert a person at once.',
  },
  {
    id: 'verify',
    name: 'Verify',
    does: 'The signal is gone: close it and save the lesson. If not, reopen.',
  },
] as const;

export const close = defineDiagram({
  id: 'close-diagram',
  pieces: moments.map(({ id }) => id),
  steps: moments.map(({ id, name }) => ({ caption: name, pieces: { [id]: 'on' as const } })),
});
