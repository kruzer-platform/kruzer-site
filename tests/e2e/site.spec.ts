import { AxeBuilder } from '@axe-core/playwright';
import { gzipSync } from 'node:zlib';
import { expect, test } from '@playwright/test';
import { META, SITE_URL } from '../../src/config/site';

test('serves the page with its metadata and security headers', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  expect(response?.headers()).toMatchObject({
    'x-content-type-options': 'nosniff',
    'x-frame-options': 'DENY',
  });
  await expect(page).toHaveTitle(META.title);
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `${SITE_URL}/`);
});

test('answers an unknown path with our 404 page', async ({ page }) => {
  const response = await page.goto('/nope');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});

test('asks nothing of third parties, breaks no CSP rule and caches the fonts', async ({
  page,
  baseURL,
}) => {
  const urls: string[] = [];
  const errors: string[] = [];
  const fontCache: (string | undefined)[] = [];
  page.on('request', (request) => urls.push(request.url()));
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  page.on('response', (r) => {
    if (r.url().endsWith('.woff2')) fontCache.push(r.headers()['cache-control']);
  });
  await page.goto('/', { waitUntil: 'networkidle' });
  expect(urls.filter((url) => !url.startsWith(baseURL ?? '-'))).toEqual([]);
  expect(errors).toEqual([]);
  expect(fontCache).toHaveLength(2);
  for (const value of fontCache) expect(value).toBe('public, max-age=31536000, immutable');
});

test('ships at most 30 KB of compressed JavaScript', async ({ page }) => {
  const scripts: string[] = [];
  page.on('response', async (response) => {
    if (response.request().resourceType() === 'script') scripts.push(await response.text());
  });
  await page.goto('/', { waitUntil: 'networkidle' });
  scripts.push(...(await page.locator('script').allTextContents()));
  const size = gzipSync(scripts.join('\n')).length;
  expect(size).toBeGreaterThan(100);
  expect(size).toBeLessThanOrEqual(30 * 1024);
});

for (const width of [360, 768, 1280, 1920]) {
  test(`has no horizontal scroll and no axe violations at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}
