// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Your production domain — required for sitemap and canonical URLs
  site: 'https://alexerdev.com',

  // Enable compression for smaller HTML output
  compressHTML: true,

  build: {
    // Inline small stylesheets for faster first paint
    inlineStylesheets: 'auto',
  },
});
