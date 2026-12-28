# Portafolio de Yeilin Moya

Portafolio personal de una desarrolladora full stack junior. Sitio en español e inglés, con estética de videojuego retro y navegación normal: todo el contenido está a la vista.

## Tecnologías

Next.js, React, TypeScript, Tailwind CSS, Framer Motion, i18next, Base UI, Vitest y Testing Library.

## Cómo correrlo

```bash
pnpm install
pnpm dev
```

Otros comandos:

| Comando | Qué hace |
| --- | --- |
| `pnpm typecheck` | Revisa los tipos de TypeScript |
| `pnpm test` | Corre las pruebas |
| `pnpm build` | Genera la versión de producción |

## Estructura

```text
app/          Páginas, layout, íconos e imagen para redes
components/   Interfaz, un componente por archivo
  layout/     Encabezado, pie, enlace de salto y cambio de idioma
  sections/   Las secciones de la página: hero, about, projects, stack, contact
  projects/   Ventana de detalle, galería e insignia de estado de un proyecto
  ui/         Piezas reutilizables: caja de diálogo, marca pixel, reveal, título de sección
  providers/  Proveedores de contexto (idioma)
hooks/        Hooks de React reutilizables
lib/          Contenido, configuración y utilidades sin interfaz
  i18n/       Configuración de idiomas
locales/      Textos en español (es.json) y en inglés (en.json)
public/       Imágenes y el CV en PDF
tests/        Pruebas de componentes y de contenido
```

## Cómo cambiar el contenido

- **Contacto y CV:** `lib/site.ts`. Un canal vacío se muestra como pendiente.
- **Proyectos (stack, enlaces y capturas):** `lib/content.ts`.
- **Textos de cada proyecto y de cada sección:** `locales/es.json` y `locales/en.json`. Ambos archivos deben tener las mismas claves; las pruebas lo verifican.
- **Capturas de un proyecto:** guardar los archivos en `public/images/` y agregar sus rutas a `gallery` en `lib/content.ts`.
- **El CV:** un PDF por idioma, `public/cv-yeilin-moya-es.pdf` y `public/cv-yeilin-moya-en.pdf`. El botón descarga el que coincide con el idioma de la página.

## Integración continua

Cada Pull Request y cada push a `main` ejecuta typecheck, pruebas y build (`.github/workflows/ci.yml`).
