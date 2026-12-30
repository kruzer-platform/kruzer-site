# Landing page — Plan

Status: **approved** by Juank on 2026-12-29.

Written on 2026-12-29 from `spec.md`, `design/`, and the current documentation of Astro and Cloudflare (sources in §13).

## 1. Summary

- **Astro 7, static output**, no adapter, no UI framework, no animation library.
- **Cloudflare Workers with static assets**, connected through Cloudflare's own Git integration. No token in GitHub.
- **One small step engine** and one definition per diagram. The markup carries the states, so the engine knows nothing about any particular diagram, and the page is complete without it.
- **On a phone the loop is a vertical list with a return rail** that closes the circle, and a caption that sticks to the top of the diagram.
- **The catalog becomes five horizontal strips on a phone**, with as many squares as look good.

### Visual direction

`landing.png` is inspiration, not a target. The look comes from `design/direction/` (approved mockup of the hero and the loop; its fonts are not copied there, so it opens with system ones):

- very large two-line title in two colors, generous space, a darker background (`#050d16`), 1 px borders, pill-shaped buttons;
- the loop is one continuous track with a light running along it, and the caption in the middle;
- after seeing the loop (2026-12-30), Juank asked for a person icon instead of the mockup's "Person" label, and for more color: a cyan gradient in the title, soft lights and a fine grid behind the hero, and a glow on the active step. A warm tone for people was tried and rejected: everything stays in the cyan family of `landing.png`. The other sections follow it;
- the mockup lacks each node's icon and the line under the loop: the page has both.

Same palette family, fonts, mark, copy and sections as the reference. Where this plan says "the design", it means the reference for copy and states, and `direction/` for looks.

## 2. Questions, answered

Juank answered all of them on 2026-12-29. None is open.

| # | Question | Found | Answer |
|---|---|---|---|
| Q1 | Terraform or OpenTofu in the stack? | The design shows OpenTofu. Kruzer uses Terraform (`specs/gke-migration/plan.md` D13, ADR 0031) | **Terraform** |
| Q2 | Is OpenBao still right? | It is the backend of `local`, which is frozen. `staging` uses GCP Secret Manager | **Keep OpenBao** |
| Q3 | "expects a branch back" in "Bring your own agent"? | ADR 0020: the sandbox returns a patch, and the runtime pushes the branch | **"expects a patch back"** |
| Q4 | "Agents can't merge" | True today. The autonomy policy plans automatic merges for low-risk changes as its last step, behind a flag that is off by default | Kept at first. **Replaced on 2026-12-30** by "No agent approves its own work": the page now shows the vision (§15) |
| Q5 | Jira, Sonar, the SRE agent and the quality agent | None of the four is a planned component in `architecture.md`, which the page links to | **Keep them.** `architecture.md` is updated later, in its own PR. It does not block the launch |
| Q6 | Where do the missing Pause buttons go? | The spec wants one reachable for every animation; the design has it in two of six | **By the caption in the other four** |
| Q7 | Logos with strict brand rules (§9) | Read strictly, several owners ask for prior permission | **Keep the logos**, accepting a small risk. Each can be removed at once |
| Q8 | Title, description and social image | Missing in the design | **The proposal in §8** and `design/og-proposal.png` |
| Q9 | Cloudflare account and domain | The free URL shows the account's subdomain | **The account that holds `kruzer.app`.** The site starts on the free URL; its custom domain will be `kruzer.app`, without a subdomain |
| Q10 | Who creates the GitHub repo? | It does not exist yet | **Claude**, public, once this plan is approved |
| Q11 | Who merges? | The spec said Juank | **Claude, with CI green**, except the three cases in D3 |

## 3. Decisions

Approving the plan approves these.

| # | Decision | Reason |
|---|---|---|
| D1 | **Workers static assets**, not Pages | Answers the spec's first open question. Astro's documentation says "Cloudflare recommends using Cloudflare Workers for new projects", and Cloudflare's own Pages guide for Astro now redirects to the Workers one. Static requests are free |
| D2 | `wrangler`, not the new `cf` CLI | Astro's guide already shows `cf`, but Workers Builds defaults to `npx wrangler deploy` and `npx wrangler preview`, and Cloudflare's Astro guide uses `wrangler.jsonc`. Fewer moving parts |
| D3 | **Claude merges with CI green**, except three cases that are Juank's: changes to `spec.md` or `plan.md`, the loop (PR 3) and the launch (PR 7). No `risk-tier` workflow | Approved by Juank: it is a landing page, and a bad merge is easy to revert. ADR 0017's tiers would add a `pull_request_target` workflow to a repo with few PRs. It is a trust rule: Claude uses Juank's GitHub identity |
| D4 | TypeScript **6.0.3**, not 7.1 | `@astrojs/check` accepts 5 or 6, and `typescript-eslint` accepts below 6.1 |
| D5 | Node **24** (LTS) | `eslint-plugin-astro` and `vitest` do not support Node 25, which is what Juank's Mac has (25.8.1) |
| D6 | Versions at least 7 days old when adopted | A cheap guard against a compromised release. Several packages had releases on the day of this plan |
| D7 | Two Devicon files copied into the repo, not the package | The package has 2,366 files, and its download took minutes; only Slack and Loki are needed. They are copied with their source, version and MIT license |
| D8 | IBM Plex Sans as one **variable** file; Chakra Petch only in weight 600 | 49 KB instead of 77 KB in three files. The design loads Chakra Petch 500 but never uses it |
| D9 | The light travels **once per step, in 1.5 s** | As in the approved mockup. It ends before the step does, so the GIF loops without a jump |
| D10 | In the two **static** diagrams (sections 8 and 9) the dots stay still | The spec does not list them as animations. In the design they move forever, with no clock or pause |
| D11 | The "Destroyed" sandbox uses a dashed border and muted text, not 45% opacity | With that opacity the text contrast is 3.9:1 and 2.7:1, below the required 4.5:1 |
| D12 | SEO is measured on production, not on a preview | Cloudflare adds `X-Robots-Tag: noindex` to every preview, which is good for us but lowers Lighthouse's SEO score |

## 4. Folder structure

```
kruzer-site/
├── .github/
│   ├── workflows/ci.yml
│   └── pull_request_template.md
├── .githooks/{pre-commit,pre-push}     # gitleaks; refuse pushes to main
├── public/
│   ├── _headers                        # security and cache headers
│   ├── favicon.svg, favicon.ico, apple-touch-icon.png
│   ├── og.png                          # 1200×630
│   └── robots.txt
├── scripts/
│   ├── verify.mjs                      # runs the checks in parallel
│   ├── export-gifs.mjs
│   └── render-og.mjs
├── specs/landing/                      # spec, plan, tasks, design
├── src/
│   ├── config/site.ts                  # site URL, repos, contact: the only place
│   ├── diagrams/                       # one definition per animation: steps, captions, states
│   │   ├── types.ts
│   │   └── loop.ts, services.ts, intake.ts, build.ts, close.ts, rogue.ts
│   ├── engine/
│   │   ├── clock.ts                    # pure step clock, no DOM: unit-tested
│   │   ├── player.ts                   # binds a clock to a diagram's DOM
│   │   └── main.ts                     # visibility, shared Pause/Play, export hook
│   ├── components/                     # Node, Connector, Caption, PlayButton, StepList, Diagram, Icon
│   ├── sections/                       # one .astro file per page section, 1 to 11
│   ├── icons/
│   │   ├── brand.ts                    # which logo, which color
│   │   ├── ui.ts                       # the design's line icons, LiteLLM's generic one
│   │   └── vendor/                     # slack.svg, loki.svg and their license
│   ├── layouts/Base.astro              # head, metadata, fonts
│   ├── styles/{tokens,base,diagram}.css
│   └── pages/{index,404}.astro
├── tests/
│   ├── unit/                           # clock, definitions, contrast, JavaScript budget
│   └── e2e/                            # copy, layout, animations, accessibility, network, links
├── astro.config.mjs, wrangler.jsonc, playwright.config.ts, vitest.config.ts
├── eslint.config.js, .prettierrc.json, tsconfig.json
└── package.json, package-lock.json, .nvmrc, .gitignore, .gitleaks.toml, README.md
```

`exports/` (GIF and MP4) is ignored by Git: the GIF lives in `kruzer-platform`.

## 5. How the animations share code

**One engine, one definition per diagram.** A definition is typed data: the steps, with their caption and what each piece looks like in each step.

```ts
export const loop = defineDiagram({
  id: 'loop',
  steps: [{ caption: 'Requests, bugs and findings arrive in one place.', on: ['intake', 'to-intake'] } /* … */],
});
```

At build time Astro renders from it:

- every piece, with the list of its states per step in a `data-states` attribute (`on`, `bad`, `off`, `todo` or nothing);
- **every caption and changing text** (for example "Running tests"), stacked in the same grid cell. Only the current one is visible, so the tallest reserves the height at any width, and the page never jumps;
- an ordered list with all the steps: the text alternative.

In the browser the engine only reads those attributes and switches classes. It carries no copy and no per-diagram code, so a new diagram adds no JavaScript.

**Clock.** Each diagram has its own, of 2.6 s per step. An `IntersectionObserver` on the central band of the screen starts it at step 1 and stops it on leaving. A share-of-element threshold would never trigger on a phone, where a diagram can be taller than the screen. `visibilitychange` stops it when the tab is hidden and resumes the same step.

**Pause and Play** share one state for the whole page. They are real `<button>`s, and all change together. JavaScript reveals them, so nobody sees a button that does nothing.

**The dot** is a CSS animation that uses `transform`, so it does not cost layout work.

**Still frame.** Without JavaScript, or with reduced motion, each diagram shows its complete state (for example, every intake field filled) and the list of steps becomes visible under it. Play then starts the animation as usual.

**Screen readers.** The changing drawing is hidden from them and replaced by the list of steps, so nothing is announced on each step. Buttons stay outside the hidden part.

**Export hook.** `window.__kruzer.seek(diagram, step, progress)` pauses everything, sets the step, and sets `currentTime` on every CSS animation and transition of the diagram through the Web Animations API. A frame then depends only on its arguments. The hook is a few lines and harmless in production, so the exported page is the published one. The screenshot tests use it too.

**Screenshots for review** seek to fixed steps, so two versions can be compared: loop step 5, services 2, intake 3, build 3, close 1, rogue 2, the same as `landing.png`.

## 6. Phone layout

Below 860 px, the breakpoint of the design.

**The loop: a vertical list with a return rail.** A compact ring was discarded: at 360 px, a ring leaves about 70 px for each node, too little for its texts.

- Seven rows of about 56 px: icon, name, detail, and the person icon where it applies. Short connectors between them.
- **A rail on the left joins Observe back to Intake**, and the dot travels up it in step 1. A short dashed one on the right goes from Review back to Build. It keeps the closed loop, which is the message of the section. The design hides that connector on phones.
- The caption and the Pause button **stick to the top** of the diagram while it is on screen, so the active step and its caption are always seen together. The list and caption need about 615 px; on a shorter screen, sticking is what keeps the caption in view.

**Build**: one vertical path. The review agent and the person sit side by side as two branches of the pull request, then the path goes on to Argo CD and the service. Same sticky caption.

**Services: five strips.** Five projects of 50 squares, as on desktop, would be about 900 px tall. On a phone each project is a strip of 25 × 2 squares of about 9.6 px, with its name above. All 250 fit in about 280 px, and are read as they should be: as a pattern, not one by one. The five templates become compact rows above, with all their text.

The number is only an example, so **what looks best wins** (Juank, 2026-12-29). If the strips look crowded, the phone shows fewer and larger squares. The text alternative therefore does not state a number.

**Intake**: the sources become a row of chips without connectors, as in the design. Each field puts its name above its value.

**Close**: the chart keeps its full width, and the six steps go in two columns.

**Rogue**: the sandbox on top, and the five destinations below on a vertical rail.

This is the riskiest part of the page, so PR 3 builds only the loop and waits for Juank to see it on his phone.

## 7. Versions

Exact versions, all at least 7 days old on 2026-12-29.

| Package | Version | For |
|---|---|---|
| Node | 24.24.0 | `.nvmrc`, read by CI and by Cloudflare |
| `astro` | 7.5.3 | The site; the only runtime dependency |
| `typescript` / `@astrojs/check` | 6.0.3 / 0.9.12 | Type check |
| `simple-icons` | 16.41.0 | Brand icons, inlined at build time |
| Devicon (two copied files) | 2.18.0 | Slack; Loki, which is named `grafanaloki` there |
| `@fontsource/chakra-petch` | 5.3.1 | Titles. Open Font License |
| `@fontsource-variable/ibm-plex-sans` | 5.3.1 | Text. Open Font License |
| `wrangler` | 4.177.0 | Deploy; previews need 4.135.0 or later |
| `eslint`, `@eslint/js` | 10.17.0, 10.0.1 | Lint |
| `eslint-plugin-astro`, `typescript-eslint` | 3.2.3, 8.77.0 | Lint |
| `prettier`, `prettier-plugin-astro` | 3.10.3, 1.1.2 | Format |
| `vitest` | 5.1.2 | Unit tests |
| `@playwright/test`, `@axe-core/playwright` | 1.66.1, 4.14.1 | Browser tests, accessibility, GIF export |
| `@lhci/cli` | 0.18.0 | Lighthouse, run with `npx` at that exact version so it does not weigh on every install |
| `@types/node` | 24.19.5 | Types for the scripts |

**Checked together** in a throwaway project outside this repo, with one test page: `npm install` finds no peer conflict; the build, the type check, ESLint and `wrangler deploy --dry-run` pass; the local font is preloaded, and the CSP hashes are written. Not checked yet: Node 24 (the trial ran on 25.8.1, with the expected engine warnings), Lighthouse, the browser tests and a real deployment. T2 to T4 cover them.

## 8. Page metadata, fonts and headers

- **Site URL** in `src/config/site.ts`; `astro.config.mjs`, the canonical URL and the social tags read it. The custom domain, `kruzer.app`, will be that line plus a `routes` entry in `wrangler.jsonc`.
- **Title** (approved): *Kruzer: People hold the helm. Agents build the software.*
- **Description** (approved, from the hero): *Kruzer is an AI software factory for teams that run many services. It takes in work, builds it, ships it and watches it in production.*
- **Social image** (approved, `design/og-proposal.png`): dark background, the mark and name, the hero's title, and a thin row of the loop's stages (seven since 2026-12-30; the proposal shows the first eight). Rendered by Playwright from a local HTML file, and committed.
- **Favicon**: the provisional mark.
- **Fonts** through Astro's Fonts API with the local provider, from the npm files: self-hosted, preloaded, with adjusted fallback fonts to avoid layout shift.
- **Content Security Policy** from Astro (`security.csp`), which writes the hashes of its own scripts and styles. By default it has no `default-src`, so we add `default-src 'self'`. This means **no `style` attributes in the markup**; dynamic values go through classes.
- **`_headers`**: `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and a one-year immutable cache for `/_astro/*`, whose names contain a hash.

## 9. Icons

- 21 of the design's logos come from Simple Icons, and 20 are the same drawings. **PostgreSQL** has a newer drawing there; we use the newer one. "Sonar" in the design is Simple Icons' `sonarqubeserver`; the new `sonar` icon is a different logo, so we keep the design's.
- Slack and Loki match Devicon's `slack-original` and `grafanaloki-plain`. LiteLLM keeps the generic icon.
- GitHub, Jira, MCP, OpenTelemetry and OpenBao use the light ink color, as in the design: their brand color is unreadable on the dark background.
- Every logo sits next to its name, so it is decorative for screen readers.

**Usage limits found** (not legal advice). Simple Icons is CC0, but that does not cover the brands.

| Brand | What its guidelines say |
|---|---|
| Go | Use the name "in word mark form, i.e., plain text"; the logo needs permission |
| Claude | Anthropic: use "only in materials we approve beforehand"; no color changes |
| Kubernetes, Argo CD, Prometheus, OpenTelemetry, Cilium and other Linux Foundation projects | Written permission for logos in marketing material; do not change colors, which our light ink on OpenTelemetry and OpenBao does |
| Google Cloud | Product icons are requested through an approval form |
| Grafana, Loki | Do not alter; they ask for a specific attribution text |
| PostgreSQL | Do not modify; an attribution line "wherever possible" |
| GitHub, Jira, Docker | Published conditions: no alterations, approved colors, enough contrast, no implied endorsement |
| Slack | Offers its assets for use under its guidelines, and can withdraw the permission |
| OpenTelemetry, OpenBao | Simple Icons lists the drawings as CC BY 4.0 and CC BY-SA 4.0: credit them in the README |

## 10. Checks

`npm run verify` runs the same as CI. Independent checks run at the same time, to stay near one minute:

1. In parallel: type check, ESLint, Prettier, unit tests, gitleaks, build.
2. On the build: the browser tests, in parallel workers.

| Acceptance criterion | Check |
|---|---|
| 1 | `npm run verify`; CI jobs `static`, `e2e` and `gitleaks` |
| 2 | Copy test: every visible text of the reference is on the page, in order, except the approved differences |
| 3 | Screenshots of every section; 👤 Juank confirms |
| 4 | At the four widths: no horizontal scroll, no clipped text, no overlapping pieces. Screenshots attached to the CI run and linked in the PR |
| 5 | Playwright with a controlled clock: starts at step 1, stops on leaving and on a hidden tab, Pause and Play with the keyboard |
| 6 | The same page with reduced motion and with JavaScript off |
| 7 | `npm run lighthouse -- <url>`: median of 3 runs on production. Not part of `verify`: it needs the deployed URL, and performance varies on shared runners |
| 8 | Size of the compressed JavaScript; every request goes to our own origin |
| 9 | axe at 360 and 1280 px, in every step's state; a unit test of the contrast of each color pair |
| 10 | Internal links in the tests. External ones with a script; 👤 LinkedIn by hand, because LinkedIn blocks automated requests |
| 11 | Metadata test; 👤 LinkedIn Post Inspector on production |
| 12 | `npm run export:gifs` fails above 4 MB |
| 13 | gitleaks over the whole history |
| 14 | 👤 Juank's phone |

CI needs no secrets, runs with read-only permissions and pins its actions by commit SHA.

## 11. Publishing

- `wrangler.jsonc`: name `kruzer-site`, `assets.directory: ./dist`, `not_found_handling: 404-page`, `preview_urls: true`, and an empty `previews` block. No Worker script.
- **Workers Builds** (set up once by Juank): production branch `main`, build `npm run build`, deploy `npx wrangler deploy`, preview `npx wrangler preview`, preview builds on.
- Each branch gets a stable URL, `<preview>-kruzer-site.<subdomain>.workers.dev`, and Cloudflare comments it on the PR.
- Free plan: 3,000 build minutes a month, one build at a time, 100 previews. More than enough.
- Cloudflare creates its own build token and keeps it on its side. Nothing is stored in GitHub.
- Rolling back is one click in Cloudflare, or a revert PR.

## 12. GIF export and risks

`npm run export:gifs` builds the site, serves it locally, and for the loop and the rogue diagram seeks frame by frame and takes a screenshot. ffmpeg turns the frames into a GIF (one palette per file, 960 px wide, starting at 20 frames per second) and an MP4 (H.264). Flat colors and a still drawing compress well. If a GIF is over 4 MB, first lower the frame rate to 10, then the width. It runs on Juank's Mac, not in CI.

| Risk | Mitigation |
|---|---|
| The phone layout does not convince | Only the loop is built before the review |
| The page shows things the architecture does not mention (Q5) | Accepted; `architecture.md` is updated later, and the footer notice stays |
| A brand owner objects to a logo (Q7) | One line per logo; the page works with names only |
| Lighthouse below 95 on mobile | Little JavaScript, two fonts, no images on the page. First measured in PR 1, then in PR 3 and PR 7 |
| Cloudflare's previews are recent | If they fail, the PR still has screenshots, and `npm run preview` works locally |
| Preview builds for forks | Not described in the documentation we read. Not needed: only Juank opens PRs |

## 13. Sources

Read on 2026-12-29:

- Astro: [Deploy to Cloudflare](https://docs.astro.build/en/guides/deploy/cloudflare/), [Fonts](https://docs.astro.build/en/guides/fonts/), [Configuration reference](https://docs.astro.build/en/reference/configuration-reference/)
- Cloudflare: [Astro on Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/), [Astro on Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/), [Migrate from Pages](https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/), [Previews](https://developers.cloudflare.com/workers/previews/), [Build branches](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/), [Build image](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/), [Limits](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/), [Headers](https://developers.cloudflare.com/workers/static-assets/headers/)
- Brands: [Simple Icons disclaimer](https://github.com/simple-icons/simple-icons/blob/16.41.0/DISCLAIMER.md), [Go](https://go.dev/brand), [Anthropic](https://www.anthropic.com/legal/trademark-guidelines), [Linux Foundation](https://www.linuxfoundation.org/legal/trademark-usage), [Grafana](https://grafana.com/trademark-policy/), [PostgreSQL](https://www.postgresql.org/about/policies/trademarks/), [GitHub](https://brand.github.com/foundations/logo), [Atlassian](https://atlassian.design/foundations/logos/), [Docker](https://www.docker.com/company/newsroom/media-resources/), [Slack](https://slack.com/media-kit)

## 14. Approved differences from the reference

Filled in as Juank answers. The copy test reads this list from `tests/e2e/approved-copy.ts`, which must match it.

| Where | Reference | Page | Approved |
|---|---|---|---|
| Footer links | GitHub, LinkedIn, Email | LinkedIn only | 2026-12-29 |
| Bring your own agent | "expects a branch back" | "expects a patch back" | 2026-12-29 |
| Services, text alternative | "250 services spread over five projects…" | The same, without the number | 2026-12-29 |
| Stack, Foundation | OpenTofu | Terraform | 2026-12-29 |
| Services, Intake, Close and Rogue | No Pause button | Pause button by the caption | 2026-12-29 |
| Loop, Intake, Build, Close and "Agents can't merge" | The cycle of eight nodes | The cycle of seven stages (§15). Every text is in `approved-copy.ts` | 2026-12-30 |

## 15. The cycle of seven stages

Agreed with Juank on 2026-12-30. The page shows the vision, and some of it goes further than `architecture.md` does today.

**Intake → Triage → Plan → Build → Review → Deploy → Observe**, and back to Intake. **Improve** is apart: it learns from all of them.

- **One door.** Requests from developers and findings from agents enter through Intake and go through the same triage. A ticket is what travels, not a stage.
- **Four gates, one question each**: Triage (is it worth doing?), Plan (is it the right way?), Review (is it well done?), Deploy (does it go live?). With low risk an agent decides, and the pipeline deploys. With high risk, a person does.
- **Each project has a flag** for how much agents can decide. A project that sets nothing starts strict.
- **Authentication, payments, data migrations and the rules of the factory always need a person**, whatever the flag says.
- **No agent approves its own work.** The one that opens a task cannot accept it, and the one that writes the code cannot merge it. The review agent can merge a low-risk change.

**To bring into `architecture.md`, in its own PR**: the names Triage and Improve, the approvals of Triage, and a review agent that approves and merges. Today it only comments, and every deploy to production needs a person.
