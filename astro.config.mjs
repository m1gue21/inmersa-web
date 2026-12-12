import { defineConfig } from 'astro/config';

// En desarrollo, el demo del recorrido lo sirve el servidor de tours360 (puerto 3000).
// En producción, define PUBLIC_DEMO_URL con la dirección pública del tour.
const tours = 'http://localhost:3000';

export default defineConfig({
  site: 'https://inmersa.example',
  compressHTML: true,
  prefetch: false,
  build: { inlineStylesheets: 'auto' },
  vite: {
    server: {
      proxy: {
        '/t': tours,
        '/api': tours,
        '/uploads': tours,
        '/vendor': tours,
      },
    },
  },
});
