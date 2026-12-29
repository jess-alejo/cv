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

- `src/pages/` — home page with the latest posts, plus Posts, Notes, References, and About (resume) pages
- `src/content/` — Markdown/JSON content for the Posts, Notes, and References collections
- `src/layouts/`, `src/components/` — shared Astro layouts and components
- `public/` — static assets (styles, images, favicon, CNAME) copied as-is to the build output

## Deploy

Pushing to `master` triggers `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
