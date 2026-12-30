import { defineDiagram, type State } from './types';

export const fields = [
  { id: 'receive', name: 'Receive', value: 'Slack, from a developer' },
  { id: 'record', name: 'Record', value: 'GitHub Issue, no duplicates found' },
  { id: 'locate', name: 'Locate', value: 'Service orders, with its owner and autonomy level' },
  { id: 'triage', name: 'Triage', value: 'Makes sense, clear, low risk' },
  { id: 'spec', name: 'Spec', value: 'Problem, scope and acceptance criteria' },
  { id: 'authorize', name: 'Authorize', value: 'Low risk, allowed to start alone' },
  { id: 'hand-over', name: 'Hand over', value: 'In the runtime queue' },
] as const;

/** The fields fill one by one: the current one is lit and the next ones wait. */
const at = (step: number): Partial<Record<(typeof fields)[number]['id'], State>> =>
  Object.fromEntries(
    fields.flatMap(({ id }, index) =>
      index < step ? [] : [[id, index === step ? 'on' : 'todo'] as const],
    ),
  );

export const intake = defineDiagram({
  id: 'intake-diagram',
  // Without motion: every field filled.
  still: 6,
  pieces: ['slack', 'to-task', ...fields.map(({ id }) => id)],
  steps: [
    {
      caption: 'Every source is translated into the same format.',
      pieces: { slack: 'on', 'to-task': 'on', ...at(0) },
    },
    {
      caption:
        'The backlog lives in GitHub Issues. Repeated requests add evidence to the existing one.',
      pieces: at(1),
    },
    {
      caption: 'The catalog says which service it is, who owns it and how much autonomy it has.',
      pieces: at(2),
    },
    {
      caption:
        'A triage agent reads the docs and past decisions. If something is missing, it asks.',
      pieces: at(3),
    },
    { caption: 'It writes a short spec that says what done means.', pieces: at(4) },
    {
      caption:
        'A policy with fixed rules decides, not the agent. Anything risky waits for a person.',
      pieces: at(5),
    },
    {
      caption: 'The task moves on with its context and a recorded authorization.',
      pieces: at(6),
    },
  ],
});
