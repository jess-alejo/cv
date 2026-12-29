import type { CmsConfig } from '@sveltia/cms';

// type: 'url' alone accepts spaces and javascript: links
const url = {
  widget: 'string' as const,
  type: 'url' as const,
  pattern: ['^https?://\\S+$', 'Enter a full http(s) URL without spaces.'] as [string, string],
};

// Keep the fields in sync with src/content.config.ts
export const config: CmsConfig = {
  load_config_file: false,
  backend: {
    name: 'github',
    repo: 'jess-alejo/cv',
    branch: 'master',
    auth_methods: ['token'],
  },
  media_folder: 'public/uploads',
  public_folder: '/uploads',
  slug: { encoding: 'ascii', clean_accents: true },
  output: {
    omit_empty_optional_fields: true,
    yaml: { quote: 'double' }, // unquoted text like 2026-12-29 would be read as a date
  },
  collections: [
    {
      name: 'posts',
      label: 'Posts',
      label_singular: 'Post',
      folder: 'src/content/posts',
      create: true,
      slug: '{{slug}}',
      fields: [
        { name: 'title', label: 'Title', widget: 'string' },
        { name: 'date', label: 'Date', widget: 'datetime', type: 'date', format: 'YYYY-MM-DD', default: '{{now}}' },
        { name: 'hook', label: 'Hook', widget: 'text', hint: "One or two sentences. Shown on the post card and the post's own page." },
        {
          name: 'outline',
          label: 'Outline',
          label_singular: 'Point',
          widget: 'list',
          min: 1,
          field: { name: 'point', label: 'Point', widget: 'text' },
        },
        {
          name: 'sources',
          label: 'Sources',
          label_singular: 'Source',
          widget: 'list',
          min: 1,
          summary: '{{title}}',
          fields: [
            { name: 'title', label: 'Title', widget: 'string' },
            { name: 'url', label: 'URL', ...url },
          ],
        },
        { name: 'body', label: 'Body', widget: 'markdown', required: false, hint: "Optional. Shown on the post's own page after the outline." },
      ],
    },
    {
      name: 'notes',
      label: 'Notes',
      label_singular: 'Note',
      folder: 'src/content/notes',
      create: true,
      slug: '{{slug}}',
      fields: [
        { name: 'title', label: 'Title', widget: 'string' },
        {
          name: 'category',
          label: 'Categories',
          label_singular: 'Category',
          widget: 'list',
          min: 1,
          hint: 'One per row. Add "TIL" for a Today I Learned entry, or remove it to make this a regular note.',
        },
        { name: 'date', label: 'Date', widget: 'datetime', type: 'date', format: 'YYYY-MM-DD', required: false },
        { name: 'tags', label: 'Tags', label_singular: 'Tag', widget: 'list', required: false, hint: 'One per row.' },
        { name: 'source', label: 'Source URL', ...url, required: false },
        { name: 'body', label: 'Body', widget: 'markdown' },
      ],
    },
    {
      name: 'references',
      label: 'References',
      label_singular: 'Reference category',
      folder: 'src/content/references',
      extension: 'json',
      format: 'json',
      create: true,
      identifier_field: 'category',
      slug: '{{slug}}',
      fields: [
        { name: 'category', label: 'Category', widget: 'string' },
        { name: 'icon', label: 'Icon', widget: 'string', hint: 'A Bootstrap Icons class, such as bi-tools. See icons.getbootstrap.com.' },
        {
          name: 'links',
          label: 'Links',
          label_singular: 'Link',
          widget: 'list',
          summary: '{{title}}',
          fields: [
            { name: 'title', label: 'Title', widget: 'string' },
            { name: 'url', label: 'URL', ...url },
            { name: 'description', label: 'Description', widget: 'string', required: false },
          ],
        },
      ],
    },
  ],
};
