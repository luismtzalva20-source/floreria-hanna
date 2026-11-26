import type { Familia, Ocasion, Producto } from '@/dominio/tipos'
import { productos as locales } from './catalogo'

/**
 * Las páginas sólo hablan con esta interfaz. Hoy los datos viven en el código;
 * con VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY se leen de Supabase sin tocar pantallas.
 */
export interface RepositorioCatalogo {
  listar(filtro?: { familia?: Familia; ocasion?: Ocasion }): Promise<Producto[]>
  obtener(slug: string): Promise<Producto | null>
}

const repoLocal: RepositorioCatalogo = {
  async listar(filtro) {
    return locales
      .filter((p) => (filtro?.familia ? p.familia === filtro.familia : true))
      .filter((p) => (filtro?.ocasion ? p.ocasiones.includes(filtro.ocasion) : true))
      .sort((a, b) => a.orden - b.orden)
  },
  async obtener(slug) {
    return locales.find((p) => p.slug === slug) ?? null
  },
}

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const llave = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/** Supabase (sólo lectura, RLS pública). Se carga bajo demanda para no pesar en la primera visita. */
const repoSupabase = (supabaseUrl: string, anonKey: string): RepositorioCatalogo => {
  const cliente = import('@supabase/supabase-js').then(({ createClient }) => createClient(supabaseUrl, anonKey))
  const columnas =
    'slug,nombre,familia,ocasiones,resumen,descripcion,modo_precio,tamano_foto,insignia,destacado,orden,' +
    'variantes(clave,etiqueta,detalle,precio,orden),fotos(archivo,alt,fondo,origen,orden)'

  type Fila = Record<string, unknown> & {
    variantes: { clave: string; etiqueta: string; detalle: string; precio: number; orden: number }[]
    fotos: { archivo: string; alt: string; fondo: string | null; origen: string; orden: number }[]
  }
  const aProducto = (f: Fila): Producto => ({
    slug: f.slug as string,
    nombre: f.nombre as string,
    familia: f.familia as Familia,
    ocasiones: (f.ocasiones as Ocasion[]) ?? [],
    resumen: (f.resumen as string) ?? '',
    descripcion: (f.descripcion as string) ?? '',
    modoPrecio: f.modo_precio as Producto['modoPrecio'],
    tamanoFoto: (f.tamano_foto as Producto['tamanoFoto']) ?? undefined,
    insignia: (f.insignia as string) ?? undefined,
    destacado: Boolean(f.destacado),
    orden: Number(f.orden ?? 0),
    variantes: [...f.variantes].sort((a, b) => a.orden - b.orden).map(({ orden: _o, ...x }) => x as Producto['variantes'][number]),
    fotos: [...f.fotos]
      .sort((a, b) => a.orden - b.orden)
      .map((x) => ({ archivo: x.archivo, alt: x.alt, fondo: x.fondo ?? undefined, origen: x.origen as 'real' | 'ilustrativa' })),
  })

  return {
    async listar(filtro) {
      const sb = await cliente
      let q = sb.from('productos').select(columnas).eq('activo', true).order('orden')
      if (filtro?.familia) q = q.eq('familia', filtro.familia)
      if (filtro?.ocasion) q = q.contains('ocasiones', [filtro.ocasion])
      const { data, error } = await q
      if (error) throw error
      return (data as unknown as Fila[]).map(aProducto)
    },
    async obtener(slug) {
      const sb = await cliente
      const { data, error } = await sb.from('productos').select(columnas).eq('slug', slug).maybeSingle()
      if (error) throw error
      return data ? aProducto(data as unknown as Fila) : null
    },
  }
}

export const repositorio: RepositorioCatalogo = url && llave ? repoSupabase(url, llave) : repoLocal
