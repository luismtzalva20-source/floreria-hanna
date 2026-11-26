/**
 * Metadatos de cada página en un solo lugar. Los usan las páginas (<Seo>) y el
 * prerenderizado del build (scripts/prerender.mjs), que escribe un HTML por ruta
 * para que buscadores y vistas previas de WhatsApp/Facebook vean título, foto y descripción.
 */
import type { Ocasion, Producto } from '@/dominio/tipos'
import { formatoPrecio, sitio } from '@/config/sitio'
import { FAMILIAS, OCASIONES } from '@/datos/catalogo'

export interface Metadatos {
  ruta: string
  titulo: string
  descripcion: string
  imagen?: string
  /** Imagen principal para precargar (mejora el LCP). */
  precargar?: { archivo: string; sizes: string }
  jsonLd?: object[]
}

export const jsonLdFlorist = () => ({
  '@context': 'https://schema.org',
  '@type': 'Florist',
  name: sitio.nombre,
  url: sitio.url,
  image: `${sitio.url}/og-imagen.jpg`,
  logo: `${sitio.url}/icon-512.png`,
  telephone: `+52${sitio.telefono}`,
  priceRange: '$390 – $2,800',
  address: {
    '@type': 'PostalAddress',
    streetAddress: sitio.direccion.calle || undefined,
    addressLocality: sitio.direccion.municipio,
    addressRegion: sitio.direccion.estado,
    postalCode: sitio.direccion.cp || undefined,
    addressCountry: 'MX',
  },
  areaServed: ['Naucalpan', 'Tecamachalco', 'Lomas de Chapultepec', 'Polanco', 'Interlomas', 'Ciudad Satélite', 'Atizapán'],
})

export const metaInicio = (): Metadatos => ({
  ruta: '/',
  titulo: 'Florería Hanna · Flores a domicilio en Naucalpan',
  descripcion: `${sitio.descripcion} Pide por WhatsApp.`,
  precargar: { archivo: 'jardin-rosa', sizes: '(min-width: 1024px) 50vw, 100vw' },
  jsonLd: [jsonLdFlorist()],
})

export const metaCatalogo = (ocasion?: Ocasion): Metadatos => {
  const o = OCASIONES.find((x) => x.clave === ocasion)
  return {
    ruta: `/catalogo${o ? `?ocasion=${o.clave}` : ''}`,
    titulo: o ? `Flores para ${o.nombre.toLowerCase()}` : 'Catálogo de arreglos florales',
    descripcion:
      'Ramos de rosas, gerberas, girasoles, arreglos en base, orquídeas y especiales para eventos. Precios por tamaño y entrega en Naucalpan y alrededores.',
  }
}

export const PREGUNTAS_ENVIO = [
  {
    p: '¿Hasta qué hora puedo pedir para hoy?',
    r: `Si pides antes de las ${sitio.horaLimiteMismoDia - 12} pm te lo llevamos el mismo día en las zonas marcadas. Después de esa hora lo programamos para el día siguiente.`,
  },
  { p: '¿Cómo pago?', r: 'Por transferencia o en efectivo. Te confirmamos el total por WhatsApp antes de preparar tu arreglo.' },
  {
    p: '¿Puedo elegir la hora exacta?',
    r: 'Entregamos por franjas de tres horas (9 a 12, 12 a 15 y 15 a 19 h). Con el tráfico de la zona no podemos prometer una hora exacta, pero te avisamos cuando vamos en camino.',
  },
  {
    p: '¿Entregan en funerarias, iglesias u oficinas?',
    r: 'Sí. Dinos el nombre del lugar, la sala o la persona que recibe, y el horario del servicio.',
  },
  { p: '¿Y si no está mi colonia?', r: 'Escríbenos. Muchas veces sí llegamos; sólo cambia el costo de envío.' },
]

export const metaEnvios = (): Metadatos => ({
  ruta: '/envios',
  titulo: 'Envíos y zonas de entrega',
  descripcion: `Costos de envío por zona: Tecamachalco, Lomas de Chapultepec, Polanco, Naucalpan, Satélite, Interlomas y Atizapán. Entrega el mismo día pidiendo antes de las ${sitio.horaLimiteMismoDia - 12} pm.`,
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: PREGUNTAS_ENVIO.map((x) => ({ '@type': 'Question', name: x.p, acceptedAnswer: { '@type': 'Answer', text: x.r } })),
    },
  ],
})

export const metaProducto = (p: Producto): Metadatos => {
  const familia = FAMILIAS.find((f) => f.clave === p.familia)
  const min = Math.min(...p.variantes.map((v) => v.precio))
  const max = Math.max(...p.variantes.map((v) => v.precio))
  return {
    ruta: `/arreglos/${p.slug}`,
    titulo: `${p.nombre} · ${familia?.nombre ?? 'Arreglo floral'}`,
    descripcion: `${p.descripcion} Desde ${formatoPrecio(min)}. Entrega en Naucalpan y alrededores.`,
    imagen: `/og/${p.fotos[0].archivo}.jpg`,
    precargar: { archivo: p.fotos[0].archivo, sizes: '(min-width: 1024px) 55vw, 100vw' },
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: p.nombre,
        description: p.descripcion,
        image: p.fotos.map((f) => `${sitio.url}/fotos/${f.archivo}-1200.webp`),
        brand: { '@type': 'Brand', name: sitio.nombre },
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'MXN',
          lowPrice: min,
          highPrice: max,
          offerCount: p.variantes.length,
          availability: 'https://schema.org/InStock',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${sitio.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Catálogo', item: `${sitio.url}/catalogo` },
          { '@type': 'ListItem', position: 3, name: p.nombre, item: `${sitio.url}/arreglos/${p.slug}` },
        ],
      },
    ],
  }
}

export const tituloCompleto = (t: string) => (t.includes(sitio.nombre) ? t : `${t} · ${sitio.nombre}`)
