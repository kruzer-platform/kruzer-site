import { defineDiagram } from './types';

export const rogue = defineDiagram({
  id: 'rogue-diagram',
  // Without motion: what the agent reaches, and what stays closed.
  still: 1,
  pieces: [
    'sandbox',
    'models',
    'tools',
    'github',
    'unknown',
    'merge',
    'to-models',
    'to-tools',
    'to-github',
    'to-unknown',
    'to-merge',
  ],
  steps: [
    { caption: 'Each run gets its own disposable sandbox.', pieces: { sandbox: 'on' } },
    {
      caption: 'The agent reaches only what it needs.',
      pieces: {
        sandbox: 'on',
        models: 'on',
        tools: 'on',
        github: 'on',
        'to-models': 'on',
        'to-tools': 'on',
        'to-github': 'on',
      },
    },
    {
      caption: 'It tries an unknown host. Blocked.',
      pieces: { sandbox: 'on', unknown: 'bad', 'to-unknown': 'bad' },
    },
    {
      caption: 'It tries to merge its own pull request. Denied.',
      pieces: { sandbox: 'on', merge: 'bad', 'to-merge': 'bad' },
    },
    { caption: 'The run ends and the sandbox is gone.', pieces: { sandbox: 'off' } },
  ],
});

/** Texts that change, one per step. */
export const rogueTexts = {
  sandbox: ['Created for this run', 'Working', 'Working', 'Working', 'Destroyed'],
  unknown: ['Closed', 'Closed', 'Blocked', 'Closed', 'Closed'],
  merge: ['Closed', 'Closed', 'Closed', 'Blocked', 'Closed'],
};
