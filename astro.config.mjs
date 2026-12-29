import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://jea.com.ph',
  output: 'static',
  compressHTML: true, // the default removes spaces between inline elements
  redirects: {
    '/til': '/notes',
  },
  integrations: [mdx()],
});
