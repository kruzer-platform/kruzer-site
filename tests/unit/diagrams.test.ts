import { describe, expect, it } from 'vitest';
import { build, buildTexts } from '../../src/diagrams/build';
import { close } from '../../src/diagrams/close';
import { intake } from '../../src/diagrams/intake';
import { loop } from '../../src/diagrams/loop';
import { rogue, rogueTexts } from '../../src/diagrams/rogue';
import { catalog, services } from '../../src/diagrams/services';

describe('diagrams', () => {
  it('use every piece in some step', () => {
    for (const { pieces, steps } of [loop, services, intake, build, close, rogue]) {
      const used = new Set(steps.flatMap((step) => Object.keys(step.pieces)));
      expect([...used].sort()).toEqual([...pieces].sort());
    }
  });

  it('show the same 250 services in every build', () => {
    expect(catalog.map((project) => project.services.length)).toEqual([50, 50, 50, 50, 50]);
    const react = catalog.map(({ services: all }) => all.filter((kind) => kind === 'react').length);
    expect(react).toEqual([12, 6, 9, 15, 10]);
  });

  it('have one text per step wherever a text changes', () => {
    for (const texts of Object.values(buildTexts)) expect(texts).toHaveLength(build.steps.length);
    for (const texts of Object.values(rogueTexts)) expect(texts).toHaveLength(rogue.steps.length);
  });
});
