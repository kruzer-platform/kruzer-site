import { defineConfig } from '@playwright/test';

const PORT = 4330;

// Runs against the built site (npm run build first), served by Cloudflare's own local
// runtime, so headers and the 404 page behave as in production.
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  // The runner has nothing else to do; on a computer Playwright leaves half the cores free.
  ...(process.env.CI ? { workers: '100%' } : {}),
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: `http://localhost:${PORT}`, browserName: 'chromium' },
  webServer: {
    command: `npx wrangler dev --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 45_000,
    env: { WRANGLER_HIDE_BANNER: 'true' },
  },
});
