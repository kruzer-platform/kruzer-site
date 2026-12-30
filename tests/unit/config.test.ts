import { readdirSync, readFileSync, statSync } from 'node:fs';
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

  it('keeps the site URL in one place, and its domain in the Cloudflare route', () => {
    const host = new URL(SITE_URL).host;
    const files = ['src', 'public', 'astro.config.mjs', 'wrangler.jsonc'].flatMap((path) =>
      statSync(path).isDirectory()
        ? readdirSync(path, { recursive: true, encoding: 'utf8' }).map((file) => `${path}/${file}`)
        : [path],
    );
    const holders = files.filter(
      (file) => statSync(file).isFile() && readFileSync(file, 'utf8').includes(host),
    );
    expect(holders).toEqual(['src/config/site.ts', 'wrangler.jsonc']);
    expect(readFileSync('wrangler.jsonc', 'utf8')).toContain(
      `"routes": [{ "pattern": "${host}", "custom_domain": true }]`,
    );
  });

  it('has a description that search engines show whole', () => {
    expect(META.description.length).toBeLessThanOrEqual(160);
  });
});
