// Renders the images of public/: the social image, favicon.ico and the iPhone icon.
// They are committed, so run it only when the look changes: npm run render:images
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const font = (path) =>
  `url(data:font/woff2;base64,${readFileSync(`node_modules/${path}`).toString('base64')})`;
const favicon = readFileSync('public/favicon.svg', 'utf8');
const tokens = readFileSync('src/styles/tokens.css', 'utf8');
const steps = 'Intake,Approval,Runtime,PR and review,Deploy,Production,Agents,Ticket'.split(',');

const social = `<!doctype html><meta charset="utf-8"><style>
${tokens}
@font-face { font-family: Chakra; src: ${font('@fontsource/chakra-petch/files/chakra-petch-latin-600-normal.woff2')}; }
* { box-sizing: border-box; margin: 0; }
body { position: relative; width: 1200px; height: 630px; padding: 60px 72px; display: flex; flex-direction: column;
  justify-content: space-between; color: var(--ink); font: 600 20px Chakra;
  background: radial-gradient(50% 80% at 90% 8%, rgb(69 208 230 / 24%), transparent), var(--bg); }
body::before { content: ''; position: absolute; inset: 0;
  background: linear-gradient(rgb(160 200 255 / 7%) 1px, transparent 1px) 0 0 / 100% 56px,
    linear-gradient(90deg, rgb(160 200 255 / 7%) 1px, transparent 1px) 0 0 / 56px 100%;
  mask-image: radial-gradient(80% 95% at 75% 15%, #000, transparent); }
.brand { display: flex; align-items: center; gap: 18px; font-size: 38px; }
h1 { font-size: 88px; line-height: 1.06; letter-spacing: -.02em; white-space: nowrap; }
h1 span { display: block; width: fit-content; padding-bottom: .12em; margin-bottom: -.12em; }
h1 .agents { font-size: 82px; color: transparent; background: linear-gradient(95deg, var(--acc), var(--acc-light)) text; }
.loop { display: flex; align-items: center; }
.loop b { padding: 15px 14px; border: 1px solid var(--line); border-radius: 12px; background: var(--card); white-space: nowrap; }
.loop i { flex: 1; height: 2px; background: var(--line); }
.loop b.on { border-color: var(--acc); background: var(--active);
  box-shadow: 0 0 0 5px rgb(69 208 230 / 14%), 0 12px 50px rgb(69 208 230 / 45%); }
</style>
<div class="brand"><svg width="50" height="50" viewBox="0 0 34 34"><path d="M17 2 30 26 17 20 4 26Z" fill="var(--acc)"/><path d="M10 28 17 25 24 28 17 32Z" fill="var(--ink)"/></svg>Kruzer</div>
<h1><span>People hold the helm.</span><span class="agents">Agents build the software.</span></h1>
<div class="loop">${steps.map((step, at) => `<b${at === 3 ? ' class="on"' : ''}>${step}</b>`).join('<i></i>')}</div>`;

/** An .ico that holds one PNG. */
function ico(png, size) {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // one image
  header.writeUInt8(size, 6);
  header.writeUInt8(size, 7);
  header.writeUInt16LE(1, 10); // planes
  header.writeUInt16LE(32, 12); // bits per pixel
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(header.length, 18);
  return Buffer.concat([header, png]);
}

const browser = await chromium.launch();
const page = await browser.newPage();
async function render(html, width, height) {
  await page.setViewportSize({ width, height });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  return page.screenshot({ omitBackground: true });
}
const icon = (svg) =>
  `<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>${svg}`;

writeFileSync('public/og.png', await render(social, 1200, 630));
writeFileSync('public/favicon.ico', ico(await render(icon(favicon), 32, 32), 32));
// iOS rounds the corners itself.
writeFileSync(
  'public/apple-touch-icon.png',
  await render(icon(favicon.replace(' rx="7"', '')), 180, 180),
);
await browser.close();
