import { defineDiagram } from './types';

export const loop = defineDiagram({
  id: 'loop-diagram',
  pieces: [
    'intake',
    'triage',
    'plan',
    'build',
    'review',
    'deploy',
    'observe',
    'to-intake',
    'to-triage',
    'to-plan',
    'to-build',
    'to-review',
    'to-deploy',
    'to-observe',
    'from-review',
  ],
  steps: [
    {
      caption: 'Requests, bugs and findings arrive in one place.',
      pieces: { intake: 'on', 'to-intake': 'on' },
    },
    {
      caption: 'An agent accepts or drops the task. Risky ones wait for a person.',
      pieces: { triage: 'on', 'to-triage': 'on' },
    },
    {
      caption: 'An agent writes the plan. Risky ones need a person.',
      pieces: { plan: 'on', 'to-plan': 'on' },
    },
    {
      caption: 'An agent writes the code and tests in isolation.',
      pieces: { build: 'on', 'to-build': 'on' },
    },
    {
      caption: 'It passes, or goes back to Build with comments.',
      pieces: { review: 'on', 'to-review': 'on', 'from-review': 'on' },
    },
    {
      caption: 'The change goes live, and can be rolled back.',
      pieces: { deploy: 'on', 'to-deploy': 'on' },
    },
    {
      caption: 'Agents look for the cause and open a new task.',
      pieces: { observe: 'on', 'to-observe': 'on' },
    },
  ],
});
