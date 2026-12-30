import { defineDiagram } from './types';

export const build = defineDiagram({
  id: 'build-diagram',
  // Without motion: the finished run, with every text in its last state.
  still: 6,
  pieces: [
    'task',
    'sandbox',
    'pr',
    'reviewer',
    'person',
    'argo',
    'service',
    'to-sandbox',
    'to-pr',
    'from-reviewer',
    'from-person',
    'to-argo',
    'to-service',
  ],
  steps: [
    { caption: 'An approved plan leaves the queue.', pieces: { task: 'on', 'to-sandbox': 'on' } },
    {
      caption: 'Kruzer starts an agent in an isolated sandbox.',
      pieces: { sandbox: 'on', 'to-sandbox': 'on' },
    },
    { caption: 'The agent writes the code and runs the tests.', pieces: { sandbox: 'on' } },
    { caption: 'It opens a pull request.', pieces: { pr: 'on', 'to-pr': 'on' } },
    {
      caption: 'A different agent reviews it.',
      pieces: { pr: 'on', reviewer: 'on', 'from-reviewer': 'on' },
    },
    {
      caption: 'Low risk, so the review agent approves and merges.',
      // The person is there, but this time nobody needs to step in.
      pieces: {
        pr: 'on',
        reviewer: 'on',
        'from-reviewer': 'on',
        person: 'off',
        'from-person': 'off',
      },
    },
    {
      caption: 'Argo CD deploys the new version.',
      pieces: { argo: 'on', service: 'on', 'to-argo': 'on', 'to-service': 'on' },
    },
  ],
});

/** Texts that change, one per step. */
export const buildTexts = {
  sandbox: [
    'Waiting',
    'Starting',
    'Running tests',
    'Tests passed',
    'Tests passed',
    'Tests passed',
    'Tests passed',
  ],
  pr: ['None yet', 'None yet', 'None yet', 'Opened', 'In review', 'Merged', 'Merged'],
  service: [
    'Current version',
    'Current version',
    'Current version',
    'Current version',
    'Current version',
    'Current version',
    'New version live',
  ],
};
