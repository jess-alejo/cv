import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://jea.com.ph',
  output: 'static',
  redirects: {
    '/til': '/notes',
  },
  integrations: [mdx()],
});
