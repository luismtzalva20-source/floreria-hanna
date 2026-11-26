---
name: react-bits
description: Agregar, adaptar o depurar componentes animados de React Bits (reactbits.dev) en este proyecto — animaciones de texto, apariciones, fondos y microinteracciones en TypeScript + Tailwind. Úsala cuando se pida un efecto de React Bits, un componente animado nuevo o al revisar los que ya están en src/componentes/reactbits/.
license: MIT + Commons Clause (React Bits, David Haz). Esta guía la escribió Claude para Florería Hanna; el catálogo en references/ es el llms.txt oficial del repositorio DavidHDev/react-bits.
---

# React Bits en Florería Hanna

React Bits es una colección de componentes animados para React en cuatro variantes (JS/TS × CSS/Tailwind). Este proyecto usa **TypeScript + Tailwind** (`TS-TW`).

## Qué hay instalado

Copiados del repositorio oficial a `src/componentes/reactbits/` (se editan como código propio):

| Componente | Dónde se usa | Depende de |
|---|---|---|
| `SplitText` | Título de la portada (`trigger="load"`, `mask`, `aria="none"` con texto `sr-solo` en el `h1`) | gsap, SplitText, ScrollTrigger, @gsap/react |
| `AnimatedContent` | Envoltura `Revelar` (aparición al entrar en pantalla, 32 px, sin escala) | gsap, ScrollTrigger |
| `ScrollReveal` | Manifiesto de la portada (`mode="enter"`, `baseOpacity={0}` para no dejar texto de bajo contraste) | gsap, ScrollTrigger |

Cambios locales respecto al original: `SplitText` acepta `aria`; `ScrollReveal` ya no fija tamaño ni peso de letra (lo pone `textClassName`).

## Cómo agregar uno nuevo

1. Busca el componente en `references/catalogo-react-bits.md` (lista oficial con enlaces y dependencias).
2. Prefiere los que sólo usan **GSAP** (ya está en el paquete). Evita los que piden `motion`, `three` u `ogl` salvo que valga el peso extra.
3. Instálalo con `npx shadcn@latest add @react-bits/<Componente>-TS-TW` o copia el archivo de `src/ts-tailwind/...` del repositorio a `src/componentes/reactbits/`.
4. Adáptalo a las reglas del sistema de diseño de Hanna:
   - Respeta `prefers-reduced-motion` (sólo cambios de opacidad o nada).
   - Anima `transform` y `opacity`; nada de escala desde 0 ni rebotes.
   - Usa los tokens (`text-verde-800`, `text-rosa-700`, `font-display`) en vez de colores sueltos.
   - Texto partido en letras o palabras: deja una versión legible para lectores de pantalla (`aria-label` en un elemento con rol válido o un `span.sr-solo`).
5. Si usa ScrollTrigger, no crees otro reloj: Lenis ya avanza con `gsap.ticker` (ver `src/componentes/DesplazamientoSuave.tsx` y la skill `lenis`).
6. Corre `npm run build` y revisa accesibilidad (Lighthouse ≥ 95) antes de dar por bueno el efecto.

## Licencia

Los componentes gratuitos de React Bits se pueden usar en proyectos de clientes; la cláusula Commons Clause prohíbe revender la librería en sí. Ver `LICENSE.md`.
