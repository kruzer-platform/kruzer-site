// Records the loop and the "agent goes rogue" animations of the built site, as GIF and MP4.
// Every frame is asked for by step and progress, so two runs give the same frames.
// Needs ffmpeg. Run it on a computer, not in CI: npm run export:gifs
import { execFile, spawn } from 'node:child_process';
import { mkdir, rm, stat, writeFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import { chromium } from '@playwright/test';

const run = promisify(execFile);
const PORT = 4331;
const FPS = 20;
const STEP_SECONDS = 2.6; // STEP_MS in src/engine/clock.ts
const WIDTH = 960;
const WORKERS = 4;
const MAX_BYTES = 4 * 1000 * 1000;
const OUT = 'exports';
const DIAGRAMS = [
  { id: 'loop-diagram', name: 'loop' },
  { id: 'rogue-diagram', name: 'rogue' },
];

await run('npx', ['astro', 'build']);
const server = spawn('npx', ['astro', 'preview', '--port', String(PORT)], { stdio: 'ignore' });
const browser = await chromium.launch();

async function openPage() {
  const page = await browser.newPage({ viewport: { width: WIDTH, height: 900 }, bypassCSP: true });
  await page.goto(`http://localhost:${PORT}/`);
  // The button does nothing in a recording, and an even background compresses much better.
  await page.addStyleTag({
    content: '.caption button { visibility: hidden } .part { background: none !important }',
  });
  await page.evaluate(() => document.fonts.ready);
  return page;
}

/** The diagram with some air around it, for its glow. Even sizes, as H.264 needs. */
function area(page, id) {
  return page.evaluate((target) => {
    const box = document.getElementById(target).getBoundingClientRect();
    return {
      top: Math.round(box.top + scrollY) - 24,
      height: 2 * Math.ceil((box.height + 48) / 2),
    };
  }, id);
}

async function record({ id, name }, pages) {
  const frames = `${OUT}/frames-${name}`;
  await mkdir(frames, { recursive: true });
  const steps = await pages[0].evaluate(
    (target) => Number(document.getElementById(target).dataset.steps),
    id,
  );
  const { top, height } = await area(pages[0], id);
  const perStep = STEP_SECONDS * FPS;
  const total = steps * perStep;
  let next = 0;
  await Promise.all(
    pages.map(async (page) => {
      await page.setViewportSize({ width: WIDTH, height });
      await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), top);
      while (next < total) {
        const frame = next++;
        await page.evaluate(
          ([target, step, progress]) => window.__kruzer.seek(target, step, progress),
          [id, Math.floor(frame / perStep), (frame % perStep) / perStep],
        );
        const file = `${frames}/${String(frame).padStart(4, '0')}.png`;
        await writeFile(file, await page.screenshot());
      }
    }),
  );

  const input = ['-v', 'error', '-y', '-framerate', String(FPS), '-i', `${frames}/%04d.png`];
  const palette =
    'split[a][b];[a]palettegen=stats_mode=full[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle';
  await Promise.all([
    run('ffmpeg', [...input, '-vf', palette, '-loop', '0', `${OUT}/${name}.gif`]),
    run('ffmpeg', [
      ...input,
      ...['-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart'],
      `${OUT}/${name}.mp4`,
    ]),
  ]);
  await rm(frames, { recursive: true });
  const { size } = await stat(`${OUT}/${name}.gif`);
  console.log(`${name}: ${total} frames, ${WIDTH}x${height}, GIF ${(size / 1e6).toFixed(2)} MB`);
  if (size > MAX_BYTES) {
    console.error(`${name}.gif is over 4 MB`);
    process.exitCode = 1;
  }
}

try {
  for (let i = 0; i < 50; i++) {
    const up = await fetch(`http://localhost:${PORT}/`).then(
      (response) => response.ok,
      () => false,
    );
    if (up) break;
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  const pages = await Promise.all(Array.from({ length: WORKERS }, openPage));
  for (const diagram of DIAGRAMS) await record(diagram, pages);
} finally {
  await browser.close();
  server.kill();
  // Astro keeps the preview running on its own after its command ends.
  await run('npx', ['astro', 'preview', 'stop']);
}
