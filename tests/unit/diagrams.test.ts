import { describe, expect, it } from 'vitest';
import { build, buildTexts } from '../../src/diagrams/build';
import { loop } from '../../src/diagrams/loop';
import { rogue, rogueTexts } from '../../src/diagrams/rogue';

describe('diagrams', () => {
  it('use every piece in some step', () => {
    for (const { pieces, steps } of [loop, build, rogue]) {
      const used = new Set(steps.flatMap((step) => Object.keys(step.pieces)));
      expect([...used].sort()).toEqual([...pieces].sort());
    }
  });

  it('have one text per step wherever a text changes', () => {
    for (const texts of Object.values(buildTexts)) expect(texts).toHaveLength(build.steps.length);
    for (const texts of Object.values(rogueTexts)) expect(texts).toHaveLength(rogue.steps.length);
  });
});
