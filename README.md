# kruzer-site

The landing page of [Kruzer](https://github.com/kruzer-platform), an AI software factory. One static page, built with Astro and served by Cloudflare.

- [What it has to be](specs/landing/spec.md), [how it is built](specs/landing/plan.md) and [the steps](specs/landing/tasks.md).
- Working and security rules: [`CLAUDE.md`](CLAUDE.md).

After cloning, enable the Git hooks (they need `gitleaks`):

```sh
git config core.hooksPath .githooks
```

## Develop

Needs Node 24 (`.nvmrc`).

```sh
npm ci
npx playwright install chromium --only-shell   # once
npm run dev                                    # http://localhost:4321
npm run verify                                 # everything CI checks
```

A merge to `main` publishes the site.

## License

No license is granted yet: all rights reserved. The code is public for reference. Logos belong to their owners.
