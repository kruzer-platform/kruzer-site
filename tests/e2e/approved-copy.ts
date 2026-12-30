/**
 * Approved differences from the reference: the same list as plan.md §14. `from` is the text of
 * the reference and `to` the one on the page. Differences that only add something are not here.
 */
export const APPROVED = [
  {
    from: 'The runtime passes in a task and expects a branch back.',
    to: 'The runtime passes in a task and expects a patch back.',
  },
  { from: 'OpenTofu', to: 'Terraform' },
] as const;
