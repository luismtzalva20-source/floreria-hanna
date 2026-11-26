// Escribe un index.html por ruta con su <head> (título, descripción, Open Graph, JSON-LD,
// precarga de la foto principal) y un sitemap.xml. El cuerpo sigue siendo la app de React.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = 'dist'
const ssr = '.ssr'
const { rutas, enlacesNoscript, sitio, tituloCompleto } = await import(pathToFileURL(join(ssr, 'rutas.js')).href)

const plantilla = await readFile(join(dist, 'index.html'), 'utf8')
const manifiesto = JSON.parse(await readFile(join(dist, '.vite', 'manifest.json'), 'utf8'))
// Código de la página que se precarga junto con el HTML (evita una vuelta extra de red).
const paginaDe = (ruta) =>
  ruta === '/' ? null : ruta.startsWith('/arreglos/') ? 'src/paginas/Producto.tsx' : ruta.startsWith('/catalogo') ? 'src/paginas/Catalogo.tsx' : ruta.startsWith('/envios') ? 'src/paginas/Envios.tsx' : null
const precargasJs = (entrada) => {
  const vistos = new Set()
  const visitar = (k) => {
    const e = manifiesto[k]
    if (!e || vistos.has(e.file)) return
    vistos.add(e.file)
    for (const i of e.imports ?? []) visitar(i)
  }
  if (entrada) visitar(entrada)
  return [...vistos].map((f) => `<link data-pre rel="modulepreload" crossorigin href="/${f}" />`)
}
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const noscript = `<noscript><nav style="font-family:sans-serif;padding:24px"><p>${esc(sitio.nombre)} · Naucalpan. WhatsApp ${esc(sitio.telefonoVisible)}</p><ul>${enlacesNoscript()
  .map((e) => `<li><a href="${esc(e.a)}">${esc(e.texto)}</a></li>`)
  .join('')}</ul></nav></noscript>`

const cabecera = (m) => {
  const url = `${sitio.url}${m.ruta}`
  const img = `${sitio.url}${m.imagen ?? '/og-imagen.jpg'}`
  const t = tituloCompleto(m.titulo)
  const partes = [
    `<title data-pre>${esc(t)}</title>`,
    `<meta data-pre name="description" content="${esc(m.descripcion)}" />`,
    `<link data-pre rel="canonical" href="${esc(url)}" />`,
    `<meta data-pre property="og:title" content="${esc(t)}" />`,
    `<meta data-pre property="og:description" content="${esc(m.descripcion)}" />`,
    `<meta data-pre property="og:url" content="${esc(url)}" />`,
    `<meta data-pre property="og:image" content="${esc(img)}" />`,
  ]
  if (m.precargar) {
    const b = `/fotos/${m.precargar.archivo}`
    partes.push(
      `<link data-pre rel="preload" as="image" type="image/webp" href="${b}-640.webp" imagesrcset="${b}-640.webp 640w, ${b}-1200.webp 1200w" imagesizes="${esc(m.precargar.sizes)}" fetchpriority="high" />`,
    )
  }
  partes.push(...precargasJs(paginaDe(m.ruta)))
  for (const j of m.jsonLd ?? []) partes.push(`<script data-pre type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`)
  return partes.join('\n    ')
}

const quitarPorDefecto = (html) =>
  html
    .replace(/\s*<title[^>]*>[\s\S]*?<\/title>/, '')
    .replace(/\s*<meta[^>]*name="description"[^>]*>/, '')
    .replace(/\s*<meta[^>]*property="og:image"[^>]*>/, '')
    .replace(/\s*<noscript>[\s\S]*?<\/noscript>/, '')

const base = quitarPorDefecto(plantilla)
const lista = rutas()
for (const m of lista) {
  const html = base.replace('</head>', `    ${cabecera(m)}\n  </head>`).replace('<div id="root"></div>', `<div id="root"></div>\n    ${noscript}`)
  const destino = m.ruta === '/' ? join(dist, 'index.html') : join(dist, m.ruta.split('?')[0].replace(/^\//, ''), 'index.html')
  await mkdir(dirname(destino), { recursive: true })
  await writeFile(destino, html)
}

// 404 para hosts estáticos
await writeFile(join(dist, '404.html'), base.replace('</head>', `    <title data-pre>Página no encontrada · ${esc(sitio.nombre)}</title>\n    <meta name="robots" content="noindex" />\n  </head>`))

const hoy = new Date().toISOString().slice(0, 10)
const urls = lista
  .filter((m) => !m.ruta.includes('?'))
  .map((m) => `  <url><loc>${sitio.url}${m.ruta}</loc><lastmod>${hoy}</lastmod></url>`)
await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
await rm(ssr, { recursive: true, force: true })
await rm(join(dist, '.vite'), { recursive: true, force: true })
console.log(`Prerenderizado: ${lista.length} rutas + sitemap.xml`)
