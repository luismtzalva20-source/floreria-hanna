# Florería Hanna · web

- Español de México, de tú. Textos y nombres de código en español (componentes, variables, archivos).
- Sistema de diseño: tokens en `src/estilos/global.css` (`@theme`). `rosa-500` y `salvia-400` sólo decoran; texto rosa en `rosa-700`. Cormorant Garamond ≥ 20 px para títulos; Montserrat para todo lo demás.
- Datos sólo a través de `src/datos/repositorio.ts`. Metadatos sólo en `src/seo/metadatos.ts`.
- Animación: GSAP con `useGSAP` y `scope`; Lenis avanza con `gsap.ticker` (un solo reloj). Todo efecto respeta `prefers-reduced-motion`. Skills en `.claude/skills/` (gsap-*, lenis, react-bits).
- Cada carga asíncrona lleva skeleton con la forma final (`src/componentes/Esqueletos.tsx`).
- Antes de entregar: `npm run build` sin errores y Lighthouse de Accesibilidad, Buenas prácticas y SEO en 100.
