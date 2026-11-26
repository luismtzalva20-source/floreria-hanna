# Florería Hanna · sitio web (Etapa 1)

En línea: https://floreria-hanna.vercel.app (Vercel publica automáticamente cada cambio en `main`).

Sitio de promoción y catálogo con pedidos por WhatsApp. React 19 + TypeScript + Vite + Tailwind CSS 4, animaciones con GSAP, desplazamiento suave con Lenis y componentes de React Bits. Backend previsto: Supabase.

## Comandos

```bash
npm install
npm run dev        # desarrollo en http://localhost:5173
npm run build      # compila, genera un HTML por ruta (SEO) y sitemap.xml en dist/
npm run preview    # sirve dist/ (usa `npx serve dist` para probar el HTML por ruta)
```

## Estructura

```
src/
  config/sitio.ts         Datos del negocio (teléfono, dirección, horario, hora límite, franjas). Lo PENDIENTE está marcado.
  datos/catalogo.ts       Los 30 productos con sus tamaños y precios (propuesta del 26 nov 2026).
  datos/zonas.ts          Zonas de entrega, colonias y costos.
  datos/repositorio.ts    Única puerta a los datos: local hoy, Supabase con variables de entorno.
  dominio/tipos.ts        Tipos (Producto, Variante, Foto, Zona; borradores de Etapas 2 y 3).
  seo/metadatos.ts        Título, descripción, Open Graph y JSON-LD de cada página.
  componentes/            Encabezado, pie, foto con skeleton, esqueletos, tarjeta, marquesina…
  componentes/reactbits/  SplitText, AnimatedContent y ScrollReveal (React Bits, adaptados).
  paginas/                Inicio, Catálogo, Producto, Envíos, 404.
public/fotos/             Fotos del catálogo en WebP 4:5 (640 y 1200 px).
public/og/                Imagen de vista previa (1200×630 JPG) por arreglo para WhatsApp/Facebook.
scripts/prerender.mjs     Escribe dist/<ruta>/index.html con su <head> y el sitemap.
supabase/migrations/      Tablas productos, variantes y fotos con RLS de lectura pública.
supabase/planeado/        Borrador de la Etapa 2 (no aplicar).
.claude/skills/           Skills oficiales de GSAP (8), Lenis y una guía de React Bits.
```

## Antes de publicar (pendientes de Adrián)

- Dirección exacta, código postal, horario, correo y redes → `src/config/sitio.ts`.
- Dominio definitivo → `sitio.url` en `src/config/sitio.ts` y `public/robots.txt`.
- Costos reales de envío por zona → `src/datos/zonas.ts`.
- Validar precios contra costos reales → `src/datos/catalogo.ts`.
- Logo en SVG (hoy son PNG/WebP).

## Cambiar fotos

Pon la foto nueva en `public/fotos/<nombre>-640.webp` y `-1200.webp` (formato 4:5) y actualiza el `archivo` del producto en `src/datos/catalogo.ts`. La vista previa para redes va en `public/og/<nombre>.jpg` (1200×630).

## Publicar

Funciona en cualquier hosting estático. En Vercel o Netlify basta con `npm run build` y publicar `dist/` (ya incluye `vercel.json` y `_redirects`). Con Supabase, define `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` (ver `.env.example`) y aplica la migración.

## Estándares que cumple

- Lighthouse (celular, red lenta simulada): Accesibilidad 100, Buenas prácticas 100, SEO 100, Rendimiento 82–90.
- `prefers-reduced-motion`: Lenis deja de suavizar y las animaciones no se ejecutan.
- Skeletons mientras cargan el código de cada página, los datos y cada foto; espacio reservado para que nada salte (CLS 0).
- Foco visible, salto al contenido, áreas táctiles de 44 px o más, campos de 16 px, menú móvil con Escape y bloqueo de scroll.
