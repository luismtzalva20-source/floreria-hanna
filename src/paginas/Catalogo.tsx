import { useDeferredValue, useEffect, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Search, X } from 'lucide-react'
import type { Familia, Ocasion } from '@/dominio/tipos'
import { enlaceWhatsApp } from '@/config/sitio'
import { FAMILIAS, OCASIONES } from '@/datos/catalogo'
import { repositorio } from '@/datos/repositorio'
import { useDatos } from '@/hooks/useDatos'
import { ScrollTrigger } from '@/lib/gsap'
import { Seo } from '@/componentes/Seo'
import { metaCatalogo } from '@/seo/metadatos'
import { EsqueletoRejilla } from '@/componentes/Esqueletos'
import { TarjetaProducto } from '@/componentes/TarjetaProducto'
import { precioMinimo } from '@/datos/precios'
import { IconoWhatsApp } from '@/componentes/Iconos'
import { recurso } from '@/lib/recurso'

const ORDENES = [
  { clave: 'destacados', texto: 'Destacados' },
  { clave: 'precio-asc', texto: 'Precio: menor a mayor' },
  { clave: 'precio-desc', texto: 'Precio: mayor a menor' },
  { clave: 'nombre', texto: 'Nombre (A–Z)' },
] as const

const normalizar = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export default function Catalogo() {
  const [params, setParams] = useSearchParams()
  const ocasion = (params.get('ocasion') as Ocasion | null) ?? undefined
  const familia = (params.get('familia') as Familia | null) ?? undefined
  const q = params.get('q') ?? ''
  const orden = params.get('orden') ?? 'destacados'
  const qDiferida = useDeferredValue(q)

  const { datos, cargando, error } = useDatos('catalogo', () => repositorio.listar())

  const cambiar = (clave: string, valor?: string) => {
    const p = new URLSearchParams(params)
    if (valor) p.set(clave, valor)
    else p.delete(clave)
    setParams(p, { replace: true, preventScrollReset: true })
  }

  const lista = useMemo(() => {
    if (!datos) return []
    const n = normalizar(qDiferida.trim())
    const r = datos
      .filter((p) => (familia ? p.familia === familia : true))
      .filter((p) => (ocasion ? p.ocasiones.includes(ocasion) : true))
      .filter((p) => (n ? normalizar(`${p.nombre} ${p.resumen} ${p.descripcion}`).includes(n) : true))
    const s = [...r]
    if (orden === 'precio-asc') s.sort((a, b) => precioMinimo(a) - precioMinimo(b))
    else if (orden === 'precio-desc') s.sort((a, b) => precioMinimo(b) - precioMinimo(a))
    else if (orden === 'nombre') s.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
    else s.sort((a, b) => Number(b.destacado ?? 0) - Number(a.destacado ?? 0) || a.orden - b.orden)
    return s
  }, [datos, familia, ocasion, qDiferida, orden])

  // La altura de la página cambia al filtrar.
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [lista.length])

  const ocasionActual = OCASIONES.find((o) => o.clave === ocasion)
  const familiaActual = FAMILIAS.find((f) => f.clave === familia)
  const titulo = ocasionActual ? ocasionActual.nombre : familiaActual ? familiaActual.nombre : 'Catálogo'
  const hayFiltros = Boolean(ocasion || familia || q)

  return (
    <>
      <Seo meta={metaCatalogo(ocasion)} />
      <section className="contenedor pb-6 pt-8 lg:pt-12">
        <nav aria-label="Ruta" className="mb-4 text-sm text-tinta-suave">
          <Link to="/" className="hover:text-verde-800">Inicio</Link> <span aria-hidden>/</span> <span aria-current="page">Catálogo</span>
        </nav>
        <h1 className="titulo-1 mb-3">
          {titulo === 'Catálogo' ? (
            <>
              Nuestros <span className="acento">arreglos</span>
            </>
          ) : (
            titulo
          )}
        </h1>
        <p className="max-w-xl text-tinta-suave">
          {ocasionActual?.frase ?? 'Elige el arreglo y el tamaño. Te confirmamos disponibilidad y total por WhatsApp.'}
        </p>
      </section>

      {/* Filtros: barra fija bajo el encabezado */}
      <div className="sticky top-16 z-30 border-y border-crema-300 bg-crema-100/95 backdrop-blur-md">
        <div className="contenedor flex flex-col gap-3 py-3 lg:flex-row lg:items-center">
          <div role="group" aria-label="Ocasión" className="sin-barra -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-1 lg:flex-wrap lg:px-0" data-lenis-prevent-horizontal>
            <button type="button" className="chip" aria-pressed={!ocasion} onClick={() => cambiar('ocasion')}>
              Todas
            </button>
            {OCASIONES.map((o) => (
              <button key={o.clave} type="button" className="chip" aria-pressed={ocasion === o.clave} onClick={() => cambiar('ocasion', ocasion === o.clave ? undefined : o.clave)}>
                {o.nombre}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <label className="relative flex-1 lg:w-56 lg:flex-none">
              <span className="sr-solo">Buscar arreglo</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-tinta-suave" aria-hidden />
              <input
                type="search"
                inputMode="search"
                enterKeyHint="search"
                value={q}
                onChange={(e) => cambiar('q', e.target.value || undefined)}
                placeholder="Buscar: rosas, girasol…"
                className="h-10 w-full rounded-full border-[1.5px] border-crema-300 bg-crema-50 pl-9 pr-3 text-base placeholder:text-tinta-suave/80 focus-visible:border-verde-800"
              />
            </label>
            <label className="relative">
              <span className="sr-solo">Ordenar</span>
              <select
                value={orden}
                onChange={(e) => cambiar('orden', e.target.value === 'destacados' ? undefined : e.target.value)}
                className="h-10 appearance-none rounded-full border-[1.5px] border-crema-300 bg-crema-50 pl-4 pr-8 text-sm font-medium text-verde-800"
              >
                {ORDENES.map((o) => (
                  <option key={o.clave} value={o.clave}>
                    {o.texto}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-verde-800" aria-hidden>▾</span>
            </label>
          </div>
        </div>
      </div>

      <section className="contenedor pb-20 pt-6" aria-labelledby="titulo-lista">
        <h2 id="titulo-lista" className="sr-solo">Arreglos</h2>
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Tipo de arreglo" className="sin-barra -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            {FAMILIAS.map((f) => (
              <button
                key={f.clave}
                type="button"
                aria-pressed={familia === f.clave}
                onClick={() => cambiar('familia', familia === f.clave ? undefined : f.clave)}
                className="whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium text-verde-600 underline-offset-4 hover:underline aria-pressed:bg-rosa-100 aria-pressed:text-rosa-700"
              >
                {f.nombre}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-5 flex items-center justify-between gap-3 text-sm text-tinta-suave" aria-live="polite">
          <span>{cargando ? 'Cargando…' : `${lista.length} ${lista.length === 1 ? 'arreglo' : 'arreglos'}`}</span>
          {hayFiltros && (
            <button type="button" onClick={() => setParams({}, { replace: true })} className="inline-flex items-center gap-1 font-medium text-rosa-700 underline underline-offset-4">
              <X className="h-4 w-4" aria-hidden /> Quitar filtros
            </button>
          )}
        </div>

        {error ? (
          <p role="alert" className="rounded-md bg-rosa-100 p-6 text-rosa-800">
            No pudimos cargar el catálogo. Revisa tu conexión o escríbenos por WhatsApp.
          </p>
        ) : cargando ? (
          <EsqueletoRejilla n={12} />
        ) : lista.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-lg bg-crema-200 px-6 py-16 text-center">
            <img src={recurso('/marca/icono.webp')} alt="" width={120} height={69} className="w-24 opacity-40" />
            <h2 className="titulo-3">No encontramos ese arreglo</h2>
            <p className="max-w-sm text-tinta-suave">Cuéntanos qué buscas y lo armamos para ti.</p>
            <a href={enlaceWhatsApp(`Hola, busco un arreglo${q ? ` con ${q}` : ''}.`)} target="_blank" rel="noopener" className="btn btn-primario">
              <IconoWhatsApp /> Preguntar por WhatsApp
            </a>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {lista.map((p, i) => (
              <li key={p.slug} className="animate-[aparecer_500ms_var(--ease-salida)_both]" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
                <TarjetaProducto producto={p} prioridad={i < 4} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
