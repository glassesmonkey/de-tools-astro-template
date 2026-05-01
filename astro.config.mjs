import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL || 'https://example.com';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  prefetch: false,
  build: {
    format: 'directory',
  },
  vite: {
    build: {
      cssCodeSplit: true,
      modulePreload: false,
    },
  },
});
