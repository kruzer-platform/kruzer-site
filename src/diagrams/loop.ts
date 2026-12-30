import { defineDiagram } from './types';

export const loop = defineDiagram({
  id: 'loop-diagram',
  pieces: [
    'intake',
    'approval',
    'runtime',
    'review',
    'deploy',
    'production',
    'agents',
    'ticket',
    'to-intake',
    'to-approval',
    'to-runtime',
    'to-review',
    'to-deploy',
    'to-production',
    'to-agents',
    'to-ticket',
  ],
  steps: [
    {
      caption: 'Work comes in, from a person or an agent.',
      pieces: { intake: 'on', 'to-intake': 'on' },
    },
    {
      caption: 'Fixed rules let it start, or a person decides.',
      pieces: { approval: 'on', 'to-approval': 'on' },
    },
    {
      caption: 'An agent builds it in isolation.',
      pieces: { runtime: 'on', 'to-runtime': 'on' },
    },
    {
      caption: 'Another agent reviews. A person merges.',
      pieces: { review: 'on', 'to-review': 'on' },
    },
    {
      caption: 'Production gets it once it is approved.',
      pieces: { deploy: 'on', 'to-deploy': 'on' },
    },
    {
      caption: 'Production sends back signals.',
      pieces: { production: 'on', 'to-production': 'on' },
    },
    {
      caption: 'Agents look for the cause, or ask a person.',
      pieces: { agents: 'on', 'to-agents': 'on' },
    },
    {
      caption: 'The finding becomes a new task.',
      pieces: { ticket: 'on', 'to-ticket': 'on' },
    },
  ],
});
