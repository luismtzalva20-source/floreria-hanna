import { sitio } from '@/config/sitio'
import { tituloCompleto, type Metadatos } from '@/seo/metadatos'

/**
 * Metadatos por página. React 19 sube <title>, <meta>, <link> y <script> al <head>.
 * Los mismos datos salen de src/seo/metadatos.ts, que también usa el prerenderizado.
 */
export function Seo({ meta, noIndexar }: { meta: Metadatos; noIndexar?: boolean }) {
  const completo = tituloCompleto(meta.titulo)
  const canonica = `${sitio.url}${meta.ruta}`
  const imagen = meta.imagen ?? '/og-imagen.jpg'
  const img = imagen.startsWith('http') ? imagen : `${sitio.url}${imagen}`
  return (
    <>
      <title>{completo}</title>
      <meta name="description" content={meta.descripcion} />
      <link rel="canonical" href={canonica} />
      {noIndexar && <meta name="robots" content="noindex" />}
      <meta property="og:title" content={completo} />
      <meta property="og:description" content={meta.descripcion} />
      <meta property="og:url" content={canonica} />
      <meta property="og:image" content={img} />
      {(meta.jsonLd ?? []).map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
    </>
  )
}
