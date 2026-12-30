import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { ADDED, APPROVED, REMOVED } from './approved-copy';

const reference = readFileSync('specs/landing/design/landing-reference.html', 'utf8');
const clean = (text: string) => text.replace(/\s+/g, ' ').trim();

function approved(text: string) {
  return APPROVED.find(({ from }) => from === text)?.to ?? text;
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
  const original = [...markupTexts(), ...scriptTexts()];
  const gone = [...APPROVED.map(({ from }) => from), ...REMOVED];
  // A difference whose text is not in the reference is a typing mistake in the list.
  expect(gone.filter((one) => !original.includes(one))).toEqual([]);
  const expected = [...original.filter((one) => !REMOVED.includes(one)).map(approved), ...ADDED];
  expect(expected.length).toBeGreaterThan(150);
  expect(expected.filter((one) => !text.includes(one))).toEqual([]);
  // Whole texts: "Spec" is gone, "Spec and approach" is not.
  const whole = await page
    .locator('body *')
    .evaluateAll((all) =>
      all.flatMap((element) => [...element.childNodes].map((node) => node.textContent ?? '')),
    );
  expect(whole.map(clean).filter((one) => gone.includes(one))).toEqual([]);
});

test('has the 11 sections in order', async ({ page }) => {
  await page.goto('/');
  const titles = (await page.locator('h1, h2').allTextContents()).map(clean);
  const expected = [...reference.matchAll(/<h[12][^>]*>([^<]+)</g)].map(([, text = '']) =>
    approved(clean(text)),
  );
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
