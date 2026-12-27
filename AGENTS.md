# Proyecto Web — Dra. Nailin Inga Mayta

Astro + TypeScript estricto + Tailwind CSS v4 (`@tailwindcss/vite`) + `pnpm`, sin React ni otros frameworks UI.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Reglas de arquitectura

1. **Sin React ni frameworks UI:** resolver todo con `.astro`, CSS/Tailwind v4 y `<script>` TypeScript mínimo.
2. **Preservar `plantilla/`:** no borrar `plantilla/Layout.astro`, `plantilla/index.astro` ni `plantilla/imagenes/`.
3. **Páginas ligeras:** `src/pages/` solo orquesta layouts y secciones.
4. **Datos y contenido separados:** `src/data/*.ts` para datos tipados y `src/content/` para artículos o guías.
5. **Imágenes:** `src/assets/` para fotos optimizables por Astro (`astro:assets`); `public/` para archivos estáticos con URL fija (`favicon.ico`, `robots.txt`).
6. **Nombres:** `PascalCase.astro` para layouts y componentes; `kebab-case.ts` para datos, tipos y utilidades.
7. **Imports con alias:** usar `@styles/*`, `@layouts/*`, `@components/*`, `@data/*`, `@lib/*`, `@app-types/*`.
8. **Tailwind v4:** configurado con `@tailwindcss/vite` en `astro.config.mjs` y `@import "tailwindcss";` en `src/styles/global.css`.

## Verificación

Ejecutar `pnpm check` y `pnpm build` antes de cerrar cada tarea.

## Documentation

Full documentation: https://docs.astro.build

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
