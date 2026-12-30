import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { LINKS, META, SITE_URL } from '../../src/config/site';

const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as Record<
  'dependencies' | 'devDependencies',
  Record<string, string>
>;

describe('configuration', () => {
  it('pins every version exactly', () => {
    const all = Object.entries({ ...pkg.dependencies, ...pkg.devDependencies });
    expect(all.filter(([, version]) => !/^\d+\.\d+\.\d+$/.test(version))).toEqual([]);
  });

  it('has an https site URL with no path, and https links', () => {
    expect(new URL(SITE_URL).origin).toBe(SITE_URL);
    for (const url of [SITE_URL, ...Object.values(LINKS)]) expect(url).toMatch(/^https:\/\//);
  });

  it('has a description that search engines show whole', () => {
    expect(META.description.length).toBeLessThanOrEqual(160);
  });
});
