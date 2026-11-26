/** Entrada SSR mínima para el prerenderizado: sólo datos, sin React. */
import { productos, OCASIONES } from '@/datos/catalogo'
import { sitio } from '@/config/sitio'
import { metaCatalogo, metaEnvios, metaInicio, metaProducto, tituloCompleto } from './metadatos'

export const rutas = () => [
  metaInicio(),
  metaCatalogo(),
  metaEnvios(),
  ...productos.map(metaProducto),
]

export const enlacesNoscript = () => [
  { a: '/catalogo', texto: 'Catálogo' },
  { a: '/envios', texto: 'Envíos y zonas' },
  ...OCASIONES.map((o) => ({ a: `/catalogo?ocasion=${o.clave}`, texto: `Flores para ${o.nombre.toLowerCase()}` })),
  ...productos.map((p) => ({ a: `/arreglos/${p.slug}`, texto: p.nombre })),
]

export { sitio, tituloCompleto }
