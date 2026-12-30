import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { APPROVED } from './approved-copy';

const reference = readFileSync('specs/landing/design/landing-reference.html', 'utf8');
const clean = (text: string) => text.replace(/\s+/g, ' ').trim();

function approved(text: string) {
  return APPROVED.reduce((result, { from, to }) => result.replace(from, to), text);
}

/** The texts written in the markup of the reference. */
function markupTexts() {
  const body = reference.slice(reference.indexOf('<header'), reference.indexOf('</footer>'));
  return [...body.matchAll(/>([^<>]+)</g)]
    .map(([, text = '']) => clean(text))
    .filter((text) => text && !text.includes('{{'));
}

/** The texts written in its script: captions, names and states. */
function scriptTexts() {
  const start = reference.indexOf('renderVals()');
  const code = reference.slice(start, reference.indexOf('</script>', start));
  return [...code.matchAll(/'((?:[^'\\]|\\.)*)'/g)]
    .map(([, text = '']) => clean(text))
    .filter((text) => /^[A-Z]/.test(text));
}

test('carries every text of the reference, except the approved differences', async ({ page }) => {
  await page.goto('/');
  const text = clean((await page.locator('body').textContent()) ?? '');
  const expected = [...markupTexts(), ...scriptTexts()].map(approved);
  expect(expected.length).toBeGreaterThan(150);
  expect(expected.filter((one) => !text.includes(one))).toEqual([]);
  for (const { from } of APPROVED) expect(text).not.toContain(from);
});

test('has the 11 sections in order', async ({ page }) => {
  await page.goto('/');
  const titles = (await page.locator('h1, h2').allTextContents()).map(clean);
  const expected = [...reference.matchAll(/<h[12][^>]*>([^<]+)</g)].map(([, text = '']) => text);
  expect(expected).toHaveLength(11);
  expect(titles).toEqual(expected);
});

test('links only to places that exist, and never to a personal address', async ({ page }) => {
  await page.goto('/');
  const links = await page
    .locator('a')
    .evaluateAll((all) => all.map((link) => link.getAttribute('href') ?? ''));
  for (const href of links.filter((link) => link.startsWith('#')))
    await expect(page.locator(href)).toHaveCount(1);
  expect([...new Set(links.filter((link) => !link.startsWith('#')))].sort()).toEqual([
    'https://github.com/kruzer-platform',
    'https://github.com/kruzer-platform/kruzer-platform',
    'https://www.linkedin.com/in/juank-dev/',
  ]);
  expect(await page.content()).not.toMatch(/mailto:|[\w.]+@[\w-]+\.\w+/);
});
