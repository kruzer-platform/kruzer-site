# Landing page — Tasks

Status: **approved** on 2026-12-29.

Tasks run in order and are grouped into **PRs**: one branch per group (`landing/<topic>`), squash merge. Claude merges with CI green, except changes to `spec.md` or `plan.md`, PR 3 and PR 7, which Juank merges (plan D3).

**Closing a task**: implement it → every line of "Verify" passes → commit → mark `[x]`. From T3 on, `npm run verify` is green before every push. New checks are seen failing once. 👤 marks what only Juank can do.

---

## First commit — on `main`, before it is protected

- [x] **T1 — Create the repo** (plan Q10)
  - `git init`, with `.gitignore`, `.gitleaks.toml`, `.githooks/`, `CLAUDE.md`, a short `README.md` and `specs/`. gitleaks runs before the commit. The repo's own Git config uses Juank's GitHub noreply address, because commit emails are public.
  - Create `kruzer-platform/kruzer-site`: public, with the topic `kruzer-platform-component`. Push. Merge options: squash only, delete the branch on merge.
  - Verify: `gitleaks git` is clean. `git log --format='%ae %ce'` shows only the noreply address, and no file contains a personal email. `git ls-files` lists only the expected files. A test file with a fake key is rejected by the hook. The repo is public and has the topic.

## PR 1 — `landing/scaffold` · an empty page online

- [x] **T2 — Astro project**
  - `package.json` with the exact versions of plan §7, lockfile, `.nvmrc`, `tsconfig.json` (strict), `astro.config.mjs`, `src/config/site.ts`, and a page with only the title and the footer notice. `404.astro`.
  - Verify: `npm ci && npm run build` works from a clean clone on Node 24. No version in `package.json` has `^` or `~`.

- [x] **T3 — `npm run verify` and CI**
  - ESLint, Prettier, Vitest and Playwright with one real test each. `scripts/verify.mjs` runs the independent checks at the same time and prints only the output of what fails. `ci.yml` with the jobs `static`, `e2e` and `gitleaks`. PR template.
  - Verify: `verify` passes locally and CI is green. Each check is seen failing once: a type error, a lint error, a bad format, a failing test and a fake secret. `verify` exits with an error when any one of them fails.

- [x] **T4 — Cloudflare**
  - `wrangler.jsonc` and `public/_headers`.
  - 👤 Juank connects the repo in Cloudflare, once PR 1 is merged: its first build needs the project on `main`. What needs a real URL is checked in the next PR.
  - Verify: `npx wrangler deploy --dry-run` passes. The PR has a comment with its preview URL, which answers 200 with the headers of `_headers`. An unknown path answers 404 with our page. After the merge, the production URL answers. `SITE` holds that URL.

- [x] **T5 — Protect `main`**
  - Run `protect-main.sh` from `kruzer-platform` with the three check names, after the first green CI.
  - Verify: a direct push to `main` is rejected. A PR with a failing check cannot be merged. Running the script twice changes nothing.

## PR 2 — `landing/foundations` · colors, type and shared pieces

- [x] **T6 — Tokens, fonts and layout**
  - The cyan theme's colors, the type scale, both fonts, the base layout, focus styles and the header.
  - Verify: contrast test of every text and background pair, at least 4.5:1. The browser requests only our own origin. The fonts load, and layout shift is below 0.05.

- [x] **T7 — Step engine**
  - `clock.ts`, `player.ts`, `main.ts` and the type of the definitions (plan §5).
  - Verify: unit tests with fake time: starts at step 1, 2.6 s per step, loops, pause and resume, reset on leaving, stop on a hidden tab. A definition that names an unknown piece fails the type check or a test.

- [x] **T8 — Shared pieces**: moved to the loop's PR, their first real use, instead of a test page nobody sees. States other than `on` arrive with the diagram that needs them.

## PR 3 — `landing/loop` · the loop alone

- [x] **T9 — Hero and loop on desktop**
  - Verify: screenshots at 1280 and 1920 px, with the loop at step 5, next to `design/direction/desktop.png`. The eight steps match the reference: node, connector, caption.

- [x] **T10 — Loop on a phone** (plan §6)
  - Vertical list, return rail, sticky caption.
  - Verify: at 360 and 768 px, in each of the eight steps, the active node and the caption are both inside the screen, checked on a 360 × 640 one. No horizontal scroll and no clipped text.

- [x] **T11 — Loop behavior**
  - Verify: tests of criteria 5 and 6 on the loop: starts at step 1 when it comes into view, stops on leaving, Pause and Play with the keyboard, reduced motion, and JavaScript off. `seek()` twice with the same arguments gives the same image, but for one level of color of 255 in a few pixels, which the browser rounds differently. Lighthouse on the preview: performance ≥ 95 and accessibility 100.

> ### ✅ Juank approved the loop on 2026-12-30
> 👤 On his computer and **on his phone**, with the preview URL. Nothing of PR 4 or later starts before his approval. His changes to the look or the rhythm go into `plan.md` first, because the other five animations inherit them.

## PR 4 — `landing/build-and-rogue` · the two diagrams with connectors

- [x] **T12 — Build: from a task to production**
  - Verify: the seven steps match the reference, including the texts that change ("Running tests", "In review"). On a phone, the active step and the caption are both on screen in every step.

- [x] **T13 — What if an agent goes rogue?**
  - Verify: the five steps match the reference. "Blocked" is told by text too, not only by color. The "Destroyed" state passes the contrast check.

## PR 5 — `landing/services-intake-close` · the other three

- [x] **T14 — Designed for companies with many services**
  - Verify: on desktop, 250 squares with the same mix per project as the reference, and the same ones lit. At 360 px, the five strips fit without scrolling sideways. Screenshots of the phone version with all the squares and with fewer, larger ones; the better-looking one stays.

- [x] **T15 — Intake**
  - Verify: the seven fields fill one by one. Without JavaScript and with reduced motion all are filled.

- [x] **T16 — Close, and its three limits**
  - Verify: the six steps match their points on the chart. The chart has a text alternative.

- [x] **T17 — All the animations together**
  - Verify: the tests of T11 run on the six diagrams. Each has a reachable Pause button (plan Q6). Two diagrams on screen keep separate clocks.

## PR 6 — `landing/static-sections` · the rest of the page

- [x] **T18 — Icons**
  - Simple Icons at build time, the two Devicon files with their license, and the generic one for LiteLLM. Credits in the README.
  - Verify: each logo's drawing equals its source's. The page contains only the logos it uses. No icon is requested over the network.

- [x] **T19 — Two ways in, stack, decisions and footer**
  - With the answers of plan §2.
  - Verify: the copy test passes on the whole page: 11 sections in order, and only the approved differences. Screenshots at the four widths.

- [x] **T20 — 👤 Juank confirms the look of the whole page**

## PR 7 — `landing/launch` · accessibility, performance and sharing

- [x] **T21 — Metadata and social image**
  - Title, description, canonical URL, favicon, `robots.txt` and the 1200×630 image.
  - Verify: metadata test. The image measures 1200×630 and is under 300 KB. Changing the site URL in `site.ts` changes every place that uses it, and nothing else holds it (`grep`).

- [x] **T22 — Accessibility and performance**
  - Verify: axe is clean at 360 and 1280 px in every step. Compressed JavaScript ≤ 30 KB. The whole page can be used with only the keyboard. Lighthouse on the preview passes all but SEO (plan D12).

- [ ] **T23 — Check production, after the merge**
  - Verify: Lighthouse on mobile, median of 3: performance ≥ 95, accessibility 100, best practices ≥ 95, SEO 100, layout shift < 0.05. Every link answers. gitleaks is clean over the whole history.
  - 👤 LinkedIn Post Inspector shows the title, description and image. The LinkedIn link works. The page is right on Juank's phone.

- [ ] **T28 — `kruzer.app`** (`landing/custom-domain`)
  - The custom domain in `wrangler.jsonc`, and `SITE_URL`.
  - Verify: `https://kruzer.app` serves the page, and its canonical URL and social tags use it. The previews still work.

## PR 8 — `landing/gif-export`

- [x] **T24 — `npm run export:gifs`**
  - Verify: it creates both GIFs and both MP4s, each GIF under 4 MB. Two runs give the same frames. The text can be read at 838 px wide, about the width of a GitHub README. The last frame joins the first without a jump.

## PR 9 — in `kruzer-platform` · its README

- [ ] **T25 — GIF and link in the README**
  - In that repo, with its own rules, branch and CI. The loop GIF goes in `docs/assets/`, with a text alternative and a link to the site.
  - Verify: the README shows it on GitHub, in light and dark themes, on a computer and a phone. `make lint` passes.

## PR 10 — `landing/new-cycle` · the cycle of seven stages

- [x] **T27 — New cycle and names**
  - The loop, the three sections that detail it, "No agent approves its own work", the social image and the GIFs (plan §15).
  - Verify: the copy test passes with the approved differences, and fails if one is missing. Every step is whole and readable at the four widths. 👤 Juank approves and merges.

## Closing

- [ ] **T26 — Acceptance table and retro**
  - A table with the 14 criteria, their result and the evidence. What we learned goes to `plan.md`, or as a lesson to `kruzer-platform` if it can happen again.
  - Verify: no criterion without evidence. 👤 Juank approves.
