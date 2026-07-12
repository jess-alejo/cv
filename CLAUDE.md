# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Jess Alejo's personal portfolio/CV site, built with Astro (static output) and deployed to GitHub Pages at the domain in `public/CNAME`. Originally a single hardcoded `index.html`; migrated to Astro (`be0aa8d`) to add content-collection-driven TIL, References, and Notes pages alongside the resume.

## Development

```bash
npm install       # install deps (astro, @astrojs/mdx, sass)
npm run dev       # start Astro dev server (localhost:4321)
npm run build     # build static site to dist/
npm run preview   # preview the production build locally
```

No test suite or lint script is configured.

## Architecture

- **Pages** (`src/pages/*.astro`, file-based routing): `index.astro` is the resume/CV home page; `til.astro`, `references.astro`, `notes.astro` render their respective content collections.
- **Layouts**: `src/layouts/BaseLayout.astro` holds the shared `<head>` and global scripts (Bootstrap JS, tooltip init, profile slider). `src/layouts/PageLayout.astro` wraps it and adds the top social bar, nav, and profile header used by `til`/`references`/`notes` — but that markup is duplicated inline rather than reusing `src/components/Nav.astro`. `index.astro` doesn't use `PageLayout` at all; it composes `BaseLayout` + `Nav` directly with its own copy of the same header markup. Editing the shared header/nav means keeping `index.astro`, `PageLayout.astro`, and `Nav.astro` in sync.
- **Content collections** (`src/content.config.ts`, Astro v6 `glob()` loader):
  - `til` — `src/content/til/YYYY-MM-DD-slug.md`; frontmatter: `title`, `date`, `tags[]`, `source?`
  - `references` — `src/content/references/*.json`, one file per category; shape: `category`, `icon` (Bootstrap Icons class), `links[]`
  - `notes` — `src/content/notes/*.md`; frontmatter: `title`, `category[]`
  - Astro v6 specifics: collection config lives at `src/content.config.ts` (not `src/content/config.ts`); render entries with `render(entry)` from `astro:content`, not `entry.render()`.
- **Static assets** (`public/`, served as-is / copied verbatim to `dist/`): `public/styles/risen.css` (Bootstrap-based theme, do not edit) + `public/styles/custom.css` (overrides). `public/assets/profile-slider.js` cycles through 7 profile photos on click, referenced from `BaseLayout.astro` with `is:inline` since it's a `public/` script, not a bundled module.
- **Legacy root `index.html`** (~808 lines): the pre-Astro single-file version of the CV. It's outside `src/pages/`, so Astro's routing never builds it — dead code left over from before the migration.

## Deploy

`.github/workflows/deploy.yml` runs on push to `master`: `npm ci` → `npm run build` → uploads `dist/` via `actions/upload-pages-artifact` + `actions/deploy-pages`.

## Git Conventions

- Do not add `Co-Authored-By` trailers to commit messages (e.g. `Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>`)
