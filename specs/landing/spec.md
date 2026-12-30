# Landing page — kruzer-site

## Goal

Build and publish a one-page site that shows **Kruzer** as a piece of engineering work: what it is, how it works and the decisions behind it. The approved design becomes a fast, accessible, static site.

**Verifiable result**: the site is online on its Cloudflare URL, follows the approved visual direction, works on a phone, and the README of `kruzer-platform` shows a GIF exported from the same animations.

## Why

- **Audience**: people who hire, and other platform engineers. It is a portfolio piece, not a product page: no pricing, sign-up or waitlist.
- **Main message**: *People hold the helm. Agents build the software.*
- **Second message**: Kruzer is an internal platform for many services and projects, not a tool for a single repo.

## Sources of truth

| What | Where |
|---|---|
| Exact copy, icons and animation states | `specs/landing/design/landing-reference.html` |
| **How it should look** | `specs/landing/design/direction/`: a mockup of the hero and the loop, approved by Juank on 2026-12-29. The other sections extend its style |
| Inspiration for the layout of each section | `specs/landing/design/landing.png`: not to be copied (changed on 2026-12-29) |
| Kruzer's facts | `kruzer-platform/docs/architecture.md` |

- The reference file comes from a design tool. It uses that tool's own tags (`x-dc`, `sc-for`, `{{ }}`) and runtime, so **it does not open on its own**. Read it for markup, CSS, copy and state logic; do not ship its runtime or its tags.
- Start from the **cyan** theme, and ignore the `amber` and `green` variants. **One color family**, as in `landing.png`: night blue, near-white text and cyan (Juank, 2026-12-30).
- If this spec and the reference disagree on copy, the reference wins. On looks, `direction/` wins. On behavior, this spec wins.

## Scope

### 1. Repository
- New repo `kruzer-site` in the `kruzer-platform` GitHub organization, public, with its own `CLAUDE.md` adapted from `kruzer-platform`'s (Git workflow, security rules, English everywhere).
- CI on every PR: type check, lint, build, tests and gitleaks. `main` is protected. Claude merges with CI green, except changes to the spec or the plan, the loop and the launch, which Juank merges (changed on 2026-12-29).
- A single verification command (`npm run verify`) that runs the same checks locally.

### 2. Stack
- **Astro**, static output, TypeScript. Pinned versions and a lockfile.
- **Animations with CSS and a small vanilla script.** The preview proved this is enough, so no animation library and no UI framework.
- Fonts (Chakra Petch, IBM Plex Sans) are self-hosted, not loaded from Google.
- Brand icons are inlined at build time from **Simple Icons**; Slack and Loki come from **Devicon**. LiteLLM is in neither and keeps the generic icon of the reference.

### 3. Page sections, in this order

| # | Section | Visual |
|---|---|---|
| 1 | Header and hero | Title, one paragraph, "Read the code" |
| 2 | From request to production, and back | **Animation**, 7 steps, plus the risk line and Improve |
| 3 | Designed for companies with many services | **Animation**, 5 templates over a 250-square catalog |
| 4 | Intake, Triage and Plan: from a request to an approved plan | **Animation**, 7 steps |
| 5 | Build, Review and Deploy: from a plan to production | **Animation**, 7 steps |
| 6 | Observe: from production to a new task | **Animation**, 6 steps on an incident chart, plus three limits |
| 7 | What if an agent goes rogue? | **Animation**, 5 steps |
| 8 | One platform, two ways in | Small diagram |
| 9 | The stack, all declared in Git | Stack diagram with brand icons |
| 10 | Decisions that shaped it | Four short decisions |
| 11 | Footer | Name, links, development notice |

### 4. Animation behavior
- The drawing stays still. Only the active piece lights up, a dot travels along the active connector, and the caption changes.
- Each step lasts about 2.6 s and the sequence loops.
- **Each animation has its own clock**: it starts at step 1 when it scrolls into view and stops when it leaves it or the tab is hidden. (In the preview they all share one clock.)
- **Pause/Play** is always reachable, by keyboard too, for every animation. One shared state for the whole page is fine.
- With `prefers-reduced-motion`, nothing plays on its own: each diagram shows a complete, readable still frame, and Play still works.
- Without JavaScript, every diagram and all the text are still readable.
- Captions reserve their height, so the page never jumps between steps.
- Captions are not announced by screen readers on every step. Each diagram has a text alternative that lists its steps.

### 5. People in the loop
Keep the small person icon on **Triage**, **Plan**, **Review** and **Deploy**, with its legend and the line about risk under the loop. It means that a person can step in depending on risk, not that one always does. It must stay subtle: no extra section about it. (Changed by Juank on 2026-12-30, with the cycle of seven stages: `plan.md` §15.)

### 6. Responsive
- Must work at 360, 768, 1280 and 1920 px, with no horizontal scroll.
- On a phone, the loop and the build flow become vertical, and the active step stays visible next to its caption.
- The preview was only checked on desktop, so **the phone layout needs real design attention**, not just stacking.

### 7. Publishing
- Static hosting on **Cloudflare**, outside the Kruzer cluster, so the site stays online when staging is scaled to zero.
- A preview URL for every PR. Production deploys from `main`.
- Start on the free Cloudflare URL. The custom domain comes later and must be a configuration change only (site URL defined in one place).
- Title, description, canonical URL, favicon and a 1200×630 social image for LinkedIn.
- No analytics and no cookies.

### 8. GIF export
- A script (`npm run export:gifs`) records the loop and the "agent goes rogue" animations with Playwright and ffmpeg, as GIF and MP4.
- The animations expose a way to set the exact step and progress, so frames are deterministic.
- Target: under 4 MB per GIF, readable at the width of a GitHub README.
- The GIF is added to the README of `kruzer-platform` in a separate PR in that repo.

## Content rules

- All copy is in English.
- **Never claim more than exists**: no usage numbers, customers, uptime or "in production" claims. The page describes a design.
- The footer keeps: *"Kruzer is in active development. This page describes its design."*
- Sample data stays labeled as an example (task, run, incident, company).
- Keep *"Logos belong to their owners."* next to the stack. Do not alter the logos, other than using a single light color where the brand color is unreadable on the dark background.

## Out of scope

- Blog, contact form, CMS, live demo, Spanish version, light theme.
- The amber and green themes.
- Buying or configuring the custom domain.
- Any change to Kruzer itself.
- The detailed Eraser and Mermaid diagrams for the docs.

## Assumptions (confirm before approving the plan)

| Assumption | Proposed value |
|---|---|
| Repo | `kruzer-platform/kruzer-site`, public |
| Repos linked from the page | **Confirmed**: public for now. If they go private, "Read the code" and "See the full architecture" must be removed |
| Contact | **Confirmed**: LinkedIn only, `https://www.linkedin.com/in/juank-dev/`. No email address anywhere in the page or the repo (changed by Juank on 2026-12-29). Defined in one place |
| Logo | The provisional mark from the reference |
| Secrets backend shown in the stack | OpenBao, as in the current specs (staging is moving to GCP Secret Manager) |
| Cloudflare connection | Git integration, so no API token is stored in GitHub |

## Acceptance criteria

1. `npm run verify` passes locally and CI is green.
2. The 11 sections are present, in order, with the copy of the reference and the approved differences (`plan.md` §14).
3. The page looks modern and follows `design/direction/` in every section (👤 Juank confirms).
4. At 360, 768, 1280 and 1920 px there is no horizontal scroll, overlapping or cut-off text (automated check plus screenshots in the PR).
5. Each animation starts at step 1 when it enters the screen, stops when it leaves, and responds to Pause and Play with the keyboard.
6. With reduced motion, nothing moves on its own; with JavaScript off, all content is readable.
7. Lighthouse on mobile, on the deployed URL: Performance ≥ 95, Accessibility 100, Best Practices ≥ 95, SEO 100. Layout shift below 0.05.
8. JavaScript shipped to the page is at most 30 KB compressed. No requests to third parties.
9. An automated accessibility check (axe) finds no violations, and text contrast is at least 4.5:1.
10. No placeholders on the published page, and every link works, including LinkedIn.
11. Sharing the URL shows the right title, description and image.
12. `npm run export:gifs` produces both GIFs and MP4s within the size limit.
13. gitleaks is clean across the whole history.
14. Juank approves the page on his own phone (👤).

## Suggested order of work

1. Repo, CI and an empty page deployed on Cloudflare.
2. Colors, type and shared pieces (node, connector, caption, controls).
3. **The loop animation alone, on desktop and phone. Stop for Juank's review before going on.**
4. The remaining animations.
5. Static sections, stack icons and footer.
6. Accessibility, performance and social image.
7. GIF export and the README PR.

## Open questions for the plan

- Cloudflare Pages or Workers static assets: which one Cloudflare recommends today for a static Astro site.
- How the animations share code (one step engine plus one definition per diagram) and how the export script drives them.
- Phone layout of the loop: vertical list, or a compact version of the ring.
- How the 250-square catalog behaves on a phone without becoming unreadable.
- Which pinned versions of Astro, Simple Icons and Devicon, and whether any icon has usage limits in its brand guidelines.
