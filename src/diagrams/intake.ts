import { defineDiagram, type State } from './types';

export const fields = [
  { id: 'receive', name: 'Receive', value: 'Slack, from a developer' },
  { id: 'record', name: 'Record', value: 'GitHub Issue, no duplicates found' },
  { id: 'locate', name: 'Locate', value: 'Service orders, with its owner and autonomy level' },
  { id: 'assess', name: 'Assess', value: 'Clear, useful, low risk' },
  { id: 'decide', name: 'Decide', value: 'Accepted by an agent' },
  { id: 'plan', name: 'Plan', value: 'Scope, approach and acceptance criteria' },
  { id: 'approve', name: 'Approve', value: 'Low risk, allowed to start alone' },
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
      caption: 'A triage agent reads the docs and past decisions, then rates the risk.',
      pieces: at(3),
    },
    {
      caption: 'Accept, ask for information or drop. Risky tasks need a person.',
      pieces: at(4),
    },
    {
      caption: 'Another agent writes a short plan that says what done means.',
      pieces: at(5),
    },
    {
      caption: 'Fixed rules decide who approves: an agent or a person.',
      pieces: at(6),
    },
  ],
});
