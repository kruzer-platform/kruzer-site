import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { BRAND_ICONS } from '../../src/icons/brand';

const reference = readFileSync('specs/landing/design/landing-reference.html', 'utf8');

describe('brand icons', () => {
  it('are the drawings of the design, whole', () => {
    // Newer drawing (plan §9), and the logo that replaces OpenTofu (plan §14).
    const different = ['postgresql', 'terraform'];
    for (const [name, { paths }] of Object.entries(BRAND_ICONS)) {
      expect(paths.length, name).toBeGreaterThan(0);
      if (different.includes(name)) continue;
      for (const { d } of paths)
        expect(reference.replaceAll(/\.(\d)00(?!\d)/g, '.$1').includes(d), name).toBe(true);
    }
  });
});
