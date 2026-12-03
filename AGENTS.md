# AGENTS.md

This file provides guidance to coding agents when working in this repository.

## Project Overview

DocJacket Help Center is a Docusaurus 3.8 static documentation site (TypeScript, React 19, MDX) for DocJacket, an AI-powered real estate transaction coordination platform. Production is hosted on Cloudflare at `https://help.docjacket.com`.

## Related Repos

- Help site: `/Users/casey/RiderProjects/docjacket-help`
- Product app, API, dashboard, and sign-in: `/Users/casey/RiderProjects/docjacket-v3`
- Marketing site: `/Users/casey/RiderProjects/docjacket-marketing`

When help docs describe product behavior, audit against the current `docjacket-v3` UI/source before editing. Treat `docjacket-v3` as the product source of truth when the docs and app disagree.

## Commands

- `npm start` - dev server with hot reload
- `npm run prebuild` - regenerate `static/llms-full.txt` and mirrored markdown docs
- `npm run build` - production Docusaurus build; npm lifecycle also runs `prebuild` and `postbuild`
- `npm run fetch-spec` - refresh `spec/dj-api.json` from `api.docjacket.com/openapi.json`
- `npm run gen-api-reference` - regenerate `docs/api/reference.mdx` from that spec
- `npm run typecheck` - TypeScript type checking
- `npm run clear` - clear Docusaurus cache
- `npm run serve` - serve the production build locally
- `npm run deploy` - production build and `wrangler deploy`

## Required Validation

Run these before merging docs changes:

```bash
npm run prebuild
git diff --exit-code -- static/llms-full.txt static/docs
npm run typecheck
git diff --check
npm exec docusaurus build
```

For product-facing docs, also run a focused stale-terminology scan over the changed files.

**Absence claims expire.** A sentence saying DocJacket can't do something *yet* (or that something is "on the roadmap") must be followed by `<!-- until: docjacket-v3#<issue> -->` naming the open docjacket-v3 issue that would make it false. No issue, no "yet": state the current behavior without promising a change. `npm run check-until-markers` (and the daily `until-markers` workflow) fails once that issue closes — rewrite the sentence then. Ask AI quotes these pages verbatim; a stale "can't yet" became a wrong answer to a customer on 2026-11-05.

## Deployment

Production hosting is Cloudflare Workers/static assets configured by `wrangler.jsonc`.

GitHub Actions validate the site; they do not deploy unless a workflow explicitly runs `wrangler deploy`.

After merge, verify production with:

```bash
curl -fsSL https://help.docjacket.com/build-info.json
curl -I -L https://help.docjacket.com/<changed-path>
curl -fsSL https://help.docjacket.com/<changed-path>.md
```

See `DEPLOYMENT.md` for the full deployment contract, production verification steps, and Cloudflare token guidance.

## Architecture

- `docusaurus.config.ts` - site config
- `sidebars.ts` - auto-generated `helpSidebar` from `docs/`
- `docs/` - authored help articles grouped by category
- `static/docs/` - generated markdown mirrors for LLMs and answer engines
- `static/llms-full.txt` - generated full-docs text bundle
- `spec/dj-api.json` - committed copy of the DocJacket OpenAPI document (refresh with `npm run fetch-spec`)
- `docs/api/reference.mdx` - GENERATED from that spec; never hand-edit. After any public API change: `npm run fetch-spec && npm run gen-api-reference`, then commit both. Excluded from `static/help-corpus.json` on purpose (the app's Help Chat loads that corpus in full, and 115 endpoint rows would crowd out customer-facing help)
- `scripts/write-build-info.mjs` - writes `build/build-info.json` after production build
- `src/pages/index.tsx` - help center homepage
- `src/components/HelpCategories/` - homepage category cards
- `src/css/custom.css` - DocJacket app color palette and theme overrides

## Sofia in help articles

Sofia is DocJacket's AI assistant. Articles that name her follow these rules. The source of truth is the main app
repo (`caseyspaulding/docjacket-v3`): `docs/strategy/sofia-strategy.md` and the brand section of
`docs/strategy/docjacket-basis-direction-2026-11-24.md`. If this section and those disagree, those win.

- **One name and one look** for every customer and under every white-label brand. Use `static/img/sofia/sofia-256.png`.
- **Call her "Sofia" or "your AI assistant".** Never an "AI transaction coordinator", an "autonomous TC" or a
  replacement for a TC.
- **She is an AI and never claims to be human.** Emails and texts she drafts go out under the user's name.
- **Say who approves.** Describe what Sofia prepares and where the user approves it ("Sofia preps. You approve.").
  Do not write that she sends, files or changes something on her own unless the app really does that for that
  action, and then name the setting that controls it.
- **Only what ships today.** A help article describes current behaviour step by step. Planned capabilities and
  strategy language ("digital human emulator", "AI coworker with responsibilities") stay out.

## Conventions

- `onBrokenLinks: 'throw'` means broken doc links fail the build.
- Sidebar ordering is controlled by `_category_.json` and frontmatter positions.
- Blog is disabled; this is a help center, not a content site.
- Colors should match the DocJacket app design system, not the marketing site.
- Do not commit Cloudflare credentials or user-specific local config.
