# kruzer-site

The landing page of **Kruzer**, an AI software factory. One static page that shows Kruzer as a piece of engineering work. It is a portfolio piece, not a product page.

- What to build and the acceptance criteria: `specs/landing/spec.md`.
- How: `specs/landing/plan.md`. Steps: `specs/landing/tasks.md`.
- Look: `specs/landing/design/direction/`, the approved mockup. `landing.png` is only inspiration.
- Exact copy and animation states: `specs/landing/design/landing-reference.html`. It comes from a design tool and does not open on its own. **Never ship its runtime or its tags** (`x-dc`, `sc-for`, `{{ }}`).
- Facts about Kruzer: `docs/architecture.md` in the `kruzer-platform` repo. Read it there; do not copy it here.

## How we work (lightweight SDD)

1. Read `spec.md`, then propose `plan.md` and `tasks.md`. **Do not implement anything until Juank approves the plan.**
2. Execute one task at a time: implement → verify → commit. A task is marked `[x]` only when every line of its "Verify" passes. 👤 items go to Juank.
3. **If the spec, the design and the architecture disagree, or something is missing, stop and ask.** On copy the reference wins, on looks `design/direction/`, on behavior the spec. Neither wins over Kruzer's facts: ask.
4. If the spec and reality clash (for example, a tool does not behave as expected), document it in `plan.md` and ask before changing approach.
5. **Stop points are real.** After the loop animation works on desktop and phone, wait for Juank's review before building the others.

## Content rules

- **Never claim more than exists**: no usage numbers, customers, uptime or "in production" claims. The page describes a design.
- Sample data stays labeled as an example.
- The footer keeps *"Kruzer is in active development. This page describes its design."* and the stack keeps *"Logos belong to their owners."*
- Do not change copy on your own. Approved differences from the reference are listed in `plan.md`; the copy test reads the same list.
- Do not alter logos, other than using a single light color where the brand color is unreadable on the dark background.

## Technical principles

- **Static output.** No server code, UI framework or animation library. At most 30 KB of compressed JavaScript.
- **No third-party requests, analytics or cookies.** Fonts and icons are served from this site.
- **The page works without JavaScript and with reduced motion.** Animation is an enhancement.
- **Phone first-class**: check 360, 768, 1280 and 1920 px on every visual change.
- **Configuration in one place**: the site URL, repo links and contact links live in `src/config/site.ts`, never repeated.
- **Pinned versions**: exact versions in `package.json`, a committed lockfile, `npm ci` in CI, GitHub Actions pinned by commit SHA. Never `latest`. A new version is adopted at least 7 days after its release, except for security fixes.
- **Few dependencies.** Adding one needs a reason in the PR.
- **Everything in English**: code, names, comments, commits, PRs, docs and specs.

## Git workflow

- **`main` is protected**: no direct pushes. Changes land through pull requests with CI green. **Claude merges once CI is green**, except three cases that only Juank merges: changes to `spec.md` or `plan.md`, the loop animation (PR 3) and the launch (PR 7). In doubt, it is Juank's.
- One branch and one PR per group of related tasks. Branch names: `landing/<short-topic>`.
- Always branch from an up-to-date `origin/main`: `git fetch origin && git switch -c <branch> origin/main`.
- Squash merge. Commits and PR titles follow Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`).
- A merge to `main` publishes the site. Every branch gets a preview URL.
- Commit or push only when Juank asks or an approved task calls for it.

## Security rules (mandatory, no exceptions)

The repo is public: the history must stay clean.

1. **No personal email** in files or commits: the repo's Git config uses the GitHub noreply address.
2. **Never write secret values** in files, commits, PRs, issues or messages. This site needs none: if something seems to need a secret, stop and ask.
3. **`.gitignore` from the first commit**: `.env*`, keys (`*.pem`, `*.key`), `.dev.vars*`, `.wrangler/` and any local credentials file.
4. **gitleaks** as a pre-commit hook and as a CI job over the whole history. If it fails, nothing is committed.
5. **Never print secrets** in scripts or in CI.
6. **CI on GitHub-hosted runners**, with `permissions: contents: read`. Do not use `pull_request_target`.
7. **No Cloudflare token in GitHub.** Cloudflare builds from its own Git integration.
8. If a secret leaks, report it immediately so it can be rotated. Removing it from history is not enough.
9. Never run the scripts of a branch someone else wrote before reading them.

## Verification

- **`npm run verify`** runs everything CI runs. Its independent checks run at the same time; keep it that way when adding one.
- Every new check was seen failing once for the right reason.
- Visual changes include screenshots at 360, 768, 1280 and 1920 px.
- CI is green on the PR before asking for a review.

## Token use

- Trim command output (`| tail -n 40`, `| grep -E 'error|FAIL'`) and read only the failing part of a log.
- `landing-reference.html` is large and has a 41,000-character line with the icons: find the place with `grep -n` and read ranges.
- One session per PR. What the next one needs goes into `tasks.md` or `plan.md`, not the chat.
