/**
 * Approved differences from the reference: the same list as plan.md §14. `from` is a whole text of
 * the reference and `to` the one on the page.
 */
export const APPROVED: readonly { from: string; to: string }[] = [
  {
    from: 'The runtime passes in a task and expects a branch back. Claude Code is the default, and another harness can take its place.',
    to: 'The runtime passes in a task and expects a patch back. Claude Code is the default, and another harness can take its place.',
  },
  { from: 'OpenTofu', to: 'Terraform' },

  // The cycle of seven stages.
  { from: 'The factory is a closed loop', to: 'From request to production, and back' },
  { from: 'From people and agents', to: 'One door for all work' },
  { from: 'Approval', to: 'Triage' },
  { from: 'A policy or a person', to: 'Type, priority and risk' },
  { from: 'Runtime', to: 'Build' },
  { from: 'PR and review', to: 'Review' },
  { from: 'Agent review, human merge', to: 'A different agent checks' },
  { from: 'SRE and quality agents', to: 'Observe' },
  {
    from: "People step in for approvals, risky changes and anything an agent can't decide.",
    to: 'Each project sets how much agents can do on their own. The higher the risk, the sooner a person steps in.',
  },
  {
    from: 'Work comes in, from a person or an agent.',
    to: 'Requests, bugs and findings arrive in one place.',
  },
  {
    from: 'Fixed rules let it start, or a person decides.',
    to: 'An agent accepts or drops the task. Risky ones wait for a person.',
  },
  {
    from: 'An agent builds it in isolation.',
    to: 'An agent writes the code and tests in isolation.',
  },
  {
    from: 'Another agent reviews. A person merges.',
    to: 'It passes, or goes back to Build with comments.',
  },
  {
    from: 'Production gets it once it is approved.',
    to: 'The change goes live, and can be rolled back.',
  },
  {
    from: 'Agents look for the cause, or ask a person.',
    to: 'Agents look for the cause and open a new task.',
  },

  // Intake, Triage and Plan.
  {
    from: 'Intake: from a signal to an approved task',
    to: 'Intake, Triage and Plan: from a request to an approved plan',
  },
  {
    from: 'All work comes in through one door, whether a person or an agent asks for it. Nothing reaches the runtime without context and an authorization.',
    to: 'All work comes in through one door, whether a person or an agent asks for it. Nothing gets built without context and an approval.',
  },
  { from: 'Makes sense, clear, low risk', to: 'Clear, useful, low risk' },
  {
    from: 'A triage agent reads the docs and past decisions. If something is missing, it asks.',
    to: 'A triage agent reads the docs and past decisions, then rates the risk.',
  },
  { from: 'Spec', to: 'Plan' },
  {
    from: 'Problem, scope and acceptance criteria',
    to: 'Scope, approach and acceptance criteria',
  },
  {
    from: 'It writes a short spec that says what done means.',
    to: 'Another agent writes a short plan that says what done means.',
  },
  { from: 'Authorize', to: 'Approve' },
  {
    from: 'A policy with fixed rules decides, not the agent. Anything risky waits for a person.',
    to: 'Fixed rules decide who approves: an agent or a person.',
  },

  // Build, Review and Deploy.
  {
    from: 'Build: from a task to production',
    to: 'Build, Review and Deploy: from a plan to production',
  },
  { from: 'Approved task', to: 'Approved plan' },
  { from: 'Comments, never approves', to: 'Approves, or sends it back' },
  { from: 'Approves and merges', to: 'Steps in when the risk is high' },
  { from: 'An approved task leaves the queue.', to: 'An approved plan leaves the queue.' },
  { from: 'A second agent reviews it.', to: 'A different agent reviews it.' },
  {
    from: 'A person approves and merges.',
    to: 'Low risk, so the review agent approves and merges.',
  },

  // Observe.
  {
    from: 'Close: from production to a new task',
    to: 'Observe: from production to a new task',
  },
  { from: 'Open a ticket', to: 'Open a task' },
  {
    from: 'The SRE agent opens tickets. It never authorizes them or touches production.',
    to: 'The SRE agent opens tasks. It never accepts them or touches production.',
  },

  // Decisions.
  { from: "Agents can't merge", to: 'No agent approves its own work' },
  {
    from: "They work under their own GitHub identity, which can't bypass branch protection. Merging stays with a person.",
    to: 'Another agent or a person reviews every change. Each project sets how much agents can decide, and high-risk changes always need a person.',
  },
];

/** Texts of the reference with nothing in their place. */
export const REMOVED: readonly string[] = [
  'Production',
  'Investigate, read only',
  'Ticket',
  'With cause and evidence',
  'Production sends back signals.',
  'The finding becomes a new task.',
  'Hand over',
  'In the runtime queue',
  'The task moves on with its context and a recorded authorization.',
];

/** Approved texts that the reference does not have. */
export const ADDED: readonly string[] = [
  'Spec and approach',
  'An agent writes the plan. Risky ones need a person.',
  'A person, depending on risk',
  'Improve',
  'The factory learns too. Agents study retries, rejected changes and human corrections, then propose better rules. A person always approves them.',
  'Assess',
  'Decide',
  'Accepted by an agent',
  'Accept, ask for information or drop. Risky tasks need a person.',
];
