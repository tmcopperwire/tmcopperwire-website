// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // The live address of the website. Used for canonical URLs, sitemap and social previews.
  site: 'https://tmcopperwire.com',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Inline the (small) stylesheet into every page so nothing blocks the first paint.
    inlineStylesheets: 'always',
  },
  // Pages start loading when a visitor hovers or taps a link, so clicks feel instant.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      changefreq: 'monthly',
      priority: 0.7,
    }),
  ],
});
