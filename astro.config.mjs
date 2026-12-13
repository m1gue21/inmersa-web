import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://inmersa.example',
  compressHTML: true,
  prefetch: false,
  build: { inlineStylesheets: 'auto' },
});
