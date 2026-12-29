# cv

My personal portfolio/CV site, built with [Astro](https://astro.build) and deployed to GitHub Pages at [jea.com.ph](https://jea.com.ph).

## Development

```bash
npm install       # install dependencies
npm run dev       # start dev server at localhost:4321
npm run build     # build static site to dist/
npm run preview   # preview the production build locally
```

## Structure

- `src/pages/` — home page with the latest posts, plus Posts (a list and a page per post), Notes, References, and About (resume) pages
- `src/content/` — Markdown/JSON content for the Posts, Notes, and References collections
- `src/layouts/`, `src/components/` — shared Astro layouts and components
- `public/` — static assets (styles, images, favicon, CNAME) copied as-is to the build output
- `src/admin/` - Sveltia CMS configuration for the `/admin` page

## Editing content

Posts, notes and references can be edited at [jea.com.ph/admin](https://jea.com.ph/admin/), which runs [Sveltia CMS](https://sveltiacms.app).

**Every save commits straight to `master` and goes live** once the deploy finishes, usually within a few minutes. There is no draft step.

To sign in, you need a GitHub token:

1. On GitHub, go to Settings > Developer settings > Personal access tokens > Fine-grained tokens and generate a new token.
2. Set an expiration date.
3. Under Repository access, choose "Only select repositories" and pick `jess-alejo/cv`.
4. Under Repository permissions, set Contents to "Read and write". Leave everything else as it is.
5. Open `/admin`, click "Sign In Using Access Token" and paste it in.

The token is kept in that browser's local storage, so only sign in on a device you trust, and sign out when you are done on a shared one. If it leaks, revoke it on GitHub. Never commit it to this repo.

Use `/admin` on the live site rather than with `npm run dev`. The dev server reloads the page when a file changes, which can interrupt a save to a local folder.

If you add or rename a field, change both `src/admin/config.ts` and `src/content.config.ts`. The CMS version is pinned in `package.json`, so update it there from time to time to get security fixes.

## Deploy

Pushing to `master` triggers `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
