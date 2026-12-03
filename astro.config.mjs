import { defineConfig } from 'astro/config';

const base = process.env.SITE_BASE ?? '/bruto-wiki';
const site = process.env.SITE_URL ?? 'https://example.github.io';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});

