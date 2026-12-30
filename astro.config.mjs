import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rishipappu.github.io',
  // Write about.html rather than about/index.html, so the old site's addresses still work.
  build: { format: 'file' },
  redirects: { '/about': '/', '/work': '/' },
});
