import { useId, useState } from 'react'
import { Link } from 'react-router'
import { Check, Clock, MapPin, Search, X } from 'lucide-react'
import { enlaceWhatsApp, formatoPrecio, sitio } from '@/config/sitio'
import { buscarZona, zonas } from '@/datos/zonas'
import { Seo } from '@/componentes/Seo'
import { metaEnvios, PREGUNTAS_ENVIO as PREGUNTAS } from '@/seo/metadatos'
import { Revelar } from '@/componentes/Revelar'
import { AvisoMismoDia } from '@/componentes/AvisoMismoDia'
import { IconoWhatsApp } from '@/componentes/Iconos'


export default function Envios() {
  const [q, setQ] = useState('')
  const resultados = buscarZona(q)
  const idBuscar = useId()

  return (
    <>
      <Seo meta={metaEnvios()} />
      <section className="contenedor pb-10 pt-8 lg:pb-14 lg:pt-12">
        <nav aria-label="Ruta" className="mb-4 text-sm text-tinta-suave">
          <Link to="/" className="hover:text-verde-800">Inicio</Link> <span aria-hidden>/</span> <span aria-current="page">Envíos</span>
        </nav>
        <h1 className="titulo-1 mb-4">
          Envíos y <span className="acento">zonas de entrega</span>
        </h1>
        <p className="mb-6 max-w-xl text-tinta-suave">
          Salimos desde Naucalpan, junto a Tecamachalco. El costo depende de la zona; te lo confirmamos con el total de tu pedido.
        </p>
        <AvisoMismoDia />
      </section>

      {/* Buscador */}
      <section aria-labelledby="titulo-buscar" className="bg-crema-200">
        <div className="contenedor py-10 lg:py-14">
          <h2 id="titulo-buscar" className="titulo-3 mb-4">¿Llegamos a tu colonia?</h2>
          <div className="relative max-w-xl">
            <label htmlFor={idBuscar} className="sr-solo">Escribe tu colonia</label>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-tinta-suave" aria-hidden />
            <input
              id={idBuscar}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Escribe tu colonia, por ejemplo Polanco"
              autoComplete="address-level3"
              className="h-14 w-full rounded-full border-[1.5px] border-borde-control bg-crema-50 pl-12 pr-4 text-base focus-visible:border-verde-800"
            />
          </div>
          <div aria-live="polite" className="mt-4 max-w-xl">
            {q.trim().length >= 2 &&
              (resultados.length ? (
                <ul className="flex flex-col gap-2">
                  {resultados.map(({ zona, colonia }) => (
                    <li key={zona.slug + colonia} className="flex items-center justify-between gap-3 rounded-md bg-crema-50 px-4 py-3">
                      <span>
                        <strong className="font-semibold text-verde-800">{colonia}</strong>
                        <span className="block text-sm text-tinta-suave">{zona.nombre}</span>
                      </span>
                      <span className="text-right">
                        <span className="block font-semibold tabular-nums">{formatoPrecio(zona.costo)}</span>
                        <span className={`text-xs ${zona.mismoDia ? 'text-verde-600' : 'text-tinta-suave'}`}>{zona.mismoDia ? 'Mismo día' : 'Día siguiente'}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="rounded-md bg-crema-50 px-4 py-3">
                  No la tenemos en la lista, pero puede que sí lleguemos.{' '}
                  <a href={enlaceWhatsApp(`Hola, ¿entregan en ${q.trim()}?`)} target="_blank" rel="noopener" className="font-medium text-rosa-700 underline underline-offset-4">
                    Pregúntanos por WhatsApp
                  </a>
                </p>
              ))}
          </div>
        </div>
      </section>

      {/* Tabla de zonas */}
      <section aria-labelledby="titulo-zonas" className="contenedor py-14 lg:py-20">
        <h2 id="titulo-zonas" className="titulo-2 mb-8">Costos por zona</h2>
        <Revelar escalonar={0.06} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {zonas.map((z) => (
            <article key={z.slug} className="flex flex-col gap-3 rounded-md bg-crema-50 p-5 shadow-tarjeta">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-2xl font-semibold leading-tight text-verde-800">{z.nombre}</h3>
                <p className="text-lg font-semibold tabular-nums">{formatoPrecio(z.costo)}</p>
              </div>
              <p className={`inline-flex items-center gap-1.5 text-sm font-medium ${z.mismoDia ? 'text-verde-600' : 'text-tinta-suave'}`}>
                {z.mismoDia ? <Check className="h-4 w-4" aria-hidden /> : <X className="h-4 w-4" aria-hidden />}
                {z.mismoDia ? 'Entrega el mismo día' : 'Entrega a partir del día siguiente'}
              </p>
              <p className="flex gap-2 text-sm text-tinta-suave">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                {z.colonias.join(', ')}
              </p>
            </article>
          ))}
        </Revelar>
        <p className="mt-6 flex items-center gap-2 text-sm text-tinta-suave">
          <Clock className="h-4 w-4" aria-hidden /> Franjas: {sitio.franjas.map((f) => f.etiqueta).join(' · ')}
        </p>
      </section>

      {/* Preguntas */}
      <section aria-labelledby="titulo-preguntas" className="bg-crema-50">
        <div className="contenedor grid gap-10 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-20">
          <div>
            <h2 id="titulo-preguntas" className="titulo-2 mb-4">Preguntas <span className="acento">frecuentes</span></h2>
            <a href={enlaceWhatsApp('Hola, tengo una pregunta sobre los envíos.')} target="_blank" rel="noopener" className="btn btn-primario">
              <IconoWhatsApp /> Preguntar por WhatsApp
            </a>
          </div>
          <div className="flex flex-col">
            {PREGUNTAS.map((x) => (
              <details key={x.p} className="group border-b border-crema-300 py-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display text-[22px] font-semibold text-verde-800">
                  {x.p}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-crema-200 text-lg transition-transform duration-200 group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-2 max-w-prose text-tinta-suave">{x.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
