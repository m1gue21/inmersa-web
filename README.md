# Inmersa · sitio web

Landing de Inmersa (recorridos virtuales 360°), hecha con [Astro](https://astro.build). Genera HTML estático: sin framework de JavaScript en el navegador, imágenes en WebP y tipografía propia.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:4321
```

El demo se sirve desde el servidor `tours360` (puerto 3000), que el entorno de desarrollo reenvía por proxy (`/t`, `/api`, `/uploads`, `/vendor`). Arráncalo con `ADMIN_PASSWORD=<clave> npm start` en la carpeta `tours360`.

## Producción

```bash
npm run build      # genera dist/
```

Sube `dist/` a cualquier hosting estático. Define `PUBLIC_DEMO_URL` con la dirección pública del tour antes de construir (ver `.env.example`).

## Qué editar

- `src/config.ts`: WhatsApp, correo, paquetes y precios. Si WhatsApp o correo están vacíos, esos botones no se muestran.
- `src/components/`: una sección por archivo.
- `src/components/Logo.astro`: isotipo en SVG (cuatro facetas).
- Tipografía: Sora (autoalojada), como sustituto de Neue Spatial, que es de pago.
