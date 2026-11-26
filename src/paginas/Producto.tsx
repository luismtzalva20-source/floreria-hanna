import { useId, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { CalendarHeart, Check, Copy, Gift, Leaf, Truck } from 'lucide-react'
import clsx from 'clsx'
import type { ClaveTamano, Producto as TProducto } from '@/dominio/tipos'
import { enlaceWhatsApp, formatoPrecio, sitio } from '@/config/sitio'
import { COMPLEMENTOS, FAMILIAS } from '@/datos/catalogo'
import { todasLasColonias } from '@/datos/zonas'
import { repositorio } from '@/datos/repositorio'
import { useDatos } from '@/hooks/useDatos'
import { ahoraCdmx } from '@/hooks/useHoraCdmx'
import { gsap, useGSAP } from '@/lib/gsap'
import { prefiereMenosMovimiento } from '@/hooks/useMovimiento'
import { Seo } from '@/componentes/Seo'
import { metaProducto } from '@/seo/metadatos'
import { Foto } from '@/componentes/Foto'
import { EsqueletoProducto, EsqueletoRejilla } from '@/componentes/Esqueletos'
import { TarjetaProducto } from '@/componentes/TarjetaProducto'
import { IconoWhatsApp } from '@/componentes/Iconos'
import NoEncontrada from './NoEncontrada'

export default function Producto() {
  const { slug = '' } = useParams()
  const { datos: producto, cargando } = useDatos(`producto:${slug}`, () => repositorio.obtener(slug))
  if (cargando) return <EsqueletoProducto />
  if (!producto) return <NoEncontrada />
  return <Ficha key={producto.slug} producto={producto} />
}

/* ------------------------------------------------------------ fechas */
const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb']
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']

function proximosDias(n: number) {
  const hoy = ahoraCdmx()
  const base = Date.UTC(hoy.anio, hoy.mes - 1, hoy.dia)
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(base + i * 86_400_000)
    const mes = d.getUTCMonth() + 1
    const dia = d.getUTCDate()
    const clave = `${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`
    return {
      iso: d.toISOString().slice(0, 10),
      dia,
      semana: i === 0 ? 'hoy' : i === 1 ? 'mañana' : DIAS[d.getUTCDay()],
      mes: MESES[mes - 1],
      texto: i === 0 ? 'hoy' : i === 1 ? 'mañana' : `el ${DIAS[d.getUTCDay()]} ${dia} de ${MESES[mes - 1]}`,
      alta: (sitio.fechasAltas as readonly string[]).includes(clave),
      esHoy: i === 0,
    }
  })
}

/* ------------------------------------------------------------ ficha */
function Ficha({ producto }: { producto: TProducto }) {
  const cotizar = producto.modoPrecio === 'cotizar'
  const inicial = (producto.variantes.find((v) => v.clave === producto.tamanoFoto) ?? producto.variantes[0]).clave
  const [tamano, setTamano] = useState<ClaveTamano>(inicial)
  const [fotoActiva, setFotoActiva] = useState(0)
  const [fecha, setFecha] = useState<string>()
  const [franja, setFranja] = useState<string>()
  const [colonia, setColonia] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [extras, setExtras] = useState<string[]>([])
  const [copiado, setCopiado] = useState(false)
  const raiz = useRef<HTMLDivElement>(null)
  const ids = { tam: useId(), fecha: useId(), franja: useId(), colonia: useId(), msg: useId() }

  const variante = producto.variantes.find((v) => v.clave === tamano)!
  const dias = useMemo(() => proximosDias(14), [])
  const ahora = ahoraCdmx()
  const diaElegido = dias.find((d) => d.iso === fecha)
  const zona = todasLasColonias.find((c) => c.colonia === colonia)?.zona
  const hoyCerrado = ahora.hora >= sitio.horaLimiteMismoDia || (zona ? !zona.mismoDia : false)
  const complementos = COMPLEMENTOS.filter((c) => extras.includes(c.clave))
  const subtotal = variante.precio + complementos.reduce((s, c) => s + c.precio, 0)
  const total = subtotal + (zona?.costo ?? 0)
  const familia = FAMILIAS.find((f) => f.clave === producto.familia)

  const textoMensaje = [
    cotizar
      ? `Hola, quiero cotizar el arreglo *${producto.nombre}*`
      : `Hola, quiero pedir el *${producto.nombre}* (${variante.etiqueta.toLowerCase()}, ${variante.detalle}) de ${formatoPrecio(variante.precio)}`,
    complementos.length ? `con ${complementos.map((c) => c.nombre.charAt(0).toLowerCase() + c.nombre.slice(1)).join(' y ')}` : '',
    diaElegido ? `para ${diaElegido.texto}${franja ? `, de ${sitio.franjas.find((f) => f.clave === franja)?.etiqueta}` : ''}` : '',
    colonia ? `con entrega en ${colonia}` : '',
  ]
    .filter(Boolean)
    .join(' ')
    .concat('.')
    .concat(mensaje.trim() ? `\n\nTarjeta: "${mensaje.trim()}"` : '')

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(textoMensaje)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      /* el portapapeles puede no estar disponible */
    }
  }

  useGSAP(
    () => {
      if (prefiereMenosMovimiento()) return
      gsap.from('[data-entra]', { y: 20, autoAlpha: 0, duration: 0.7, stagger: 0.06, ease: 'power3.out' })
      gsap.from('[data-galeria]', { clipPath: 'inset(6% 6% 6% 6% round 24px)', duration: 1.1, ease: 'expo.out' })
    },
    { scope: raiz },
  )

  return (
    <div ref={raiz}>
      <Seo meta={metaProducto(producto)} />

      <div className="contenedor pb-28 pt-6 lg:pb-20 lg:pt-10">
        <nav aria-label="Ruta" className="mb-6 text-sm text-tinta-suave">
          <Link to="/" className="hover:text-verde-800">Inicio</Link> <span aria-hidden>/</span>{' '}
          <Link to="/catalogo" className="hover:text-verde-800">Catálogo</Link> <span aria-hidden>/</span>{' '}
          <span aria-current="page" className="text-tinta">{producto.nombre}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
          {/* Galería */}
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <div data-galeria className="relative overflow-hidden rounded-lg [clip-path:inset(0_0_0_0_round_24px)]">
              <Foto foto={producto.fotos[fotoActiva]} prioridad sizes="(min-width: 1024px) 55vw, 100vw" />
              {producto.insignia && <span className="insignia absolute left-4 top-4">{producto.insignia}</span>}
            </div>
            {producto.fotos.length > 1 && (
              <div className="mt-3 flex gap-3" role="group" aria-label="Fotos del arreglo">
                {producto.fotos.map((f, i) => (
                  <button
                    key={f.archivo}
                    type="button"
                    onClick={() => setFotoActiva(i)}
                    aria-pressed={fotoActiva === i}
                    aria-label={`Ver foto ${i + 1}`}
                    className="w-20 overflow-hidden rounded-md border-2 border-transparent aria-pressed:border-rosa-700"
                  >
                    <Foto foto={f} sizes="80px" />
                  </button>
                ))}
              </div>
            )}
            {producto.tamanoFoto && !cotizar && producto.variantes.length > 1 && (
              <p className="mt-3 text-sm text-tinta-suave">
                La foto muestra el tamaño {producto.variantes.find((v) => v.clave === producto.tamanoFoto)?.etiqueta.toLowerCase()}.
              </p>
            )}
          </div>

          {/* Pedido */}
          <div className="flex min-w-0 flex-col">
            <p data-entra className="eyebrow mb-3">{familia?.nombre}</p>
            <h1 data-entra className="titulo-1 mb-3">{producto.nombre}</h1>
            <p data-entra className="mb-1 text-2xl font-semibold tabular-nums text-tinta" aria-live="polite">
              {cotizar && <span className="mr-1 text-base font-medium text-tinta-suave">desde</span>}
              {formatoPrecio(variante.precio)}
            </p>
            <p data-entra className="mb-6 text-sm text-tinta-suave">IVA incluido · envío aparte</p>
            <p data-entra className="mb-8 max-w-prose text-tinta">{producto.descripcion}</p>

            <form data-entra className="flex min-w-0 flex-col gap-7" onSubmit={(e) => e.preventDefault()}>
              {!cotizar && producto.variantes.length > 1 && (
                <fieldset>
                  <legend id={ids.tam} className="etiqueta mb-3 text-sm font-semibold text-verde-800">Tamaño</legend>
                  <div role="radiogroup" aria-labelledby={ids.tam} className="grid grid-cols-3 gap-2 sm:gap-3">
                    {producto.variantes.map((v) => (
                      <button
                        key={v.clave}
                        type="button"
                        role="radio"
                        aria-checked={tamano === v.clave}
                        onClick={() => setTamano(v.clave)}
                        className={clsx(
                          'flex min-h-[76px] flex-col items-center justify-center gap-0.5 rounded-md border-[1.5px] px-2 py-3 text-center transition-colors duration-150',
                          tamano === v.clave ? 'border-verde-800 bg-verde-800 text-crema-100' : 'border-borde-control bg-crema-50 text-verde-800 hover:border-verde-800',
                        )}
                      >
                        <span className="text-[15px] font-semibold">{v.etiqueta}</span>
                        <span className={clsx('text-xs leading-4', tamano === v.clave ? 'text-crema-200' : 'text-tinta-suave')}>{v.detalle}</span>
                        <span className="mt-1 text-sm font-semibold tabular-nums">{formatoPrecio(v.precio)}</span>
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}

              <fieldset className="min-w-0">
                <legend id={ids.fecha} className="mb-3 text-sm font-semibold text-verde-800">¿Para cuándo?</legend>
                <div role="radiogroup" aria-labelledby={ids.fecha} className="sin-barra -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0" data-lenis-prevent-horizontal>
                  {dias.map((d) => {
                    const deshabilitado = d.esHoy && hoyCerrado
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        role="radio"
                        aria-checked={fecha === d.iso}
                        disabled={deshabilitado}
                        onClick={() => setFecha(d.iso)}
                        className={clsx(
                          'relative flex w-[60px] shrink-0 flex-col items-center rounded-md border-[1.5px] py-2 transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-40',
                          fecha === d.iso ? 'border-verde-800 bg-verde-800 text-crema-100' : 'border-crema-300 bg-crema-50 text-verde-800 enabled:hover:border-verde-800',
                        )}
                      >
                        <span className="text-[11px] font-medium uppercase tracking-wide">{d.semana}</span>
                        <span className="font-display text-2xl font-semibold leading-tight">{d.dia}</span>
                        <span className="text-[11px]">{d.mes}</span>
                        {d.alta && <span className="absolute -top-1 right-1 h-2 w-2 rounded-full bg-rosa-500" title="Fecha de alta demanda" />}
                      </button>
                    )
                  })}
                </div>
                {diaElegido?.alta && (
                  <p className="mt-2 text-sm text-rosa-700">Es una fecha de mucha demanda: pide con anticipación y confirma la franja.</p>
                )}
              </fieldset>

              {fecha && (
                <fieldset className="animate-[aparecer_300ms_var(--ease-salida)_both]">
                  <legend id={ids.franja} className="mb-3 text-sm font-semibold text-verde-800">Franja de entrega</legend>
                  <div role="radiogroup" aria-labelledby={ids.franja} className="flex flex-wrap gap-2">
                    {sitio.franjas.map((f) => {
                      const pasada = diaElegido?.esHoy && ahora.hora >= f.inicio + 1
                      return (
                        <button key={f.clave} type="button" role="radio" aria-checked={franja === f.clave} disabled={pasada} onClick={() => setFranja(f.clave)} className="chip disabled:opacity-40">
                          {f.etiqueta}
                        </button>
                      )
                    })}
                  </div>
                </fieldset>
              )}

              <div className="campo">
                <label htmlFor={ids.colonia}>Colonia de entrega</label>
                <select id={ids.colonia} value={colonia} onChange={(e) => setColonia(e.target.value)} autoComplete="address-level3">
                  <option value="">Elige la colonia</option>
                  {Array.from(new Set(todasLasColonias.map((c) => c.zona.nombre))).map((nombreZona) => (
                    <optgroup key={nombreZona} label={nombreZona}>
                      {todasLasColonias
                        .filter((c) => c.zona.nombre === nombreZona)
                        .map((c) => (
                          <option key={c.colonia} value={c.colonia}>
                            {c.colonia}
                          </option>
                        ))}
                    </optgroup>
                  ))}
                </select>
                <small>
                  {zona
                    ? `Envío ${formatoPrecio(zona.costo)}${zona.mismoDia ? ' · entrega el mismo día disponible' : ' · entrega a partir del día siguiente'}`
                    : '¿No está tu colonia? Escríbenos y lo revisamos.'}
                </small>
              </div>

              {!cotizar && (
                <fieldset>
                  <legend className="mb-3 text-sm font-semibold text-verde-800">Agrega un detalle</legend>
                  <div className="flex flex-col gap-2">
                    {COMPLEMENTOS.map((c) => {
                      const on = extras.includes(c.clave)
                      return (
                        <label key={c.clave} className={clsx('flex min-h-12 cursor-pointer items-center gap-3 rounded-md border-[1.5px] px-4 py-2 transition-colors', on ? 'border-verde-800 bg-salvia-100' : 'border-crema-300 bg-crema-50')}>
                          <input
                            type="checkbox"
                            className="h-5 w-5 accent-[var(--color-verde-800)]"
                            checked={on}
                            onChange={() => setExtras((x) => (on ? x.filter((k) => k !== c.clave) : [...x, c.clave]))}
                          />
                          <span className="flex-1 text-[15px]">{c.nombre}</span>
                          <span className="text-sm font-semibold tabular-nums">+{formatoPrecio(c.precio)}</span>
                        </label>
                      )
                    })}
                  </div>
                </fieldset>
              )}

              <div className="campo">
                <label htmlFor={ids.msg}>Mensaje para la tarjeta <span className="font-normal text-tinta-suave">(opcional)</span></label>
                <textarea id={ids.msg} rows={3} maxLength={240} value={mensaje} onChange={(e) => setMensaje(e.target.value)} placeholder="Feliz cumpleaños, mamá. Te quiero mucho." />
                <small>{mensaje.length}/240</small>
              </div>

              {/* Resumen */}
              <div className="rounded-md bg-crema-200 p-5">
                {!cotizar && (
                  <dl className="mb-4 flex flex-col gap-1.5 text-[15px]">
                    <div className="flex justify-between"><dt>{producto.nombre} · {variante.etiqueta}</dt><dd className="tabular-nums">{formatoPrecio(variante.precio)}</dd></div>
                    {complementos.map((c) => (
                      <div key={c.clave} className="flex justify-between"><dt>{c.nombre}</dt><dd className="tabular-nums">{formatoPrecio(c.precio)}</dd></div>
                    ))}
                    <div className="flex justify-between text-tinta-suave"><dt>Envío</dt><dd className="tabular-nums">{zona ? formatoPrecio(zona.costo) : 'elige colonia'}</dd></div>
                    <div className="mt-2 flex justify-between border-t border-crema-300 pt-2 text-lg font-semibold"><dt>Total estimado</dt><dd className="tabular-nums">{formatoPrecio(total)}</dd></div>
                  </dl>
                )}
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-verde-600">Tu mensaje se enviará así</p>
                <p className="whitespace-pre-line rounded-sm bg-crema-50 p-3 text-sm text-tinta">{textoMensaje}</p>
                <button type="button" onClick={copiar} className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-rosa-700 underline underline-offset-4">
                  {copiado ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                  {copiado ? 'Copiado' : 'Copiar mensaje'}
                </button>
              </div>

              <a href={enlaceWhatsApp(textoMensaje)} target="_blank" rel="noopener" className="btn btn-primario hidden w-full lg:inline-flex">
                <IconoWhatsApp />
                {cotizar ? 'Cotizar por WhatsApp' : 'Pedir por WhatsApp'}
              </a>
            </form>

            <ul className="mt-8 flex flex-col gap-4 border-t border-crema-300 pt-6 text-[15px]">
              <li className="flex gap-3"><Truck className="mt-0.5 h-5 w-5 shrink-0 text-verde-600" aria-hidden /><span><strong className="font-semibold">Entrega el mismo día</strong> pidiendo antes de las {sitio.horaLimiteMismoDia - 12} pm. <Link to="/envios" className="text-rosa-700 underline underline-offset-4">Ver zonas y costos</Link></span></li>
              <li className="flex gap-3"><Gift className="mt-0.5 h-5 w-5 shrink-0 text-verde-600" aria-hidden /><span><strong className="font-semibold">Tarjeta con mensaje</strong> incluida.</span></li>
              <li className="flex gap-3"><CalendarHeart className="mt-0.5 h-5 w-5 shrink-0 text-verde-600" aria-hidden /><span>La flor puede variar un poco según la temporada; te confirmamos colores por WhatsApp.</span></li>
              <li className="flex gap-3"><Leaf className="mt-0.5 h-5 w-5 shrink-0 text-verde-600" aria-hidden /><span><strong className="font-semibold">Cuidados:</strong> corta 2 cm del tallo y cambia el agua cada dos días.</span></li>
            </ul>
          </div>
        </div>

        <Relacionados producto={producto} />
      </div>

      {/* Barra fija de pedido en celular */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-crema-300 bg-crema-100/95 px-4 pt-3 backdrop-blur-md lg:hidden" style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}>
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm text-tinta-suave">{producto.nombre}{!cotizar && ` · ${variante.etiqueta}`}</p>
            <p className="text-lg font-semibold tabular-nums">{cotizar ? `desde ${formatoPrecio(variante.precio)}` : formatoPrecio(total)}</p>
          </div>
          <a href={enlaceWhatsApp(textoMensaje)} target="_blank" rel="noopener" className="btn btn-primario shrink-0">
            <IconoWhatsApp /> {cotizar ? 'Cotizar' : 'Pedir'}
          </a>
        </div>
      </div>
    </div>
  )
}

function Relacionados({ producto }: { producto: TProducto }) {
  const { datos, cargando } = useDatos(`relacionados:${producto.slug}`, async () => {
    const todos = await repositorio.listar()
    const misma = todos.filter((p) => p.slug !== producto.slug && p.familia === producto.familia)
    const ocasion = todos.filter((p) => p.slug !== producto.slug && p.familia !== producto.familia && p.ocasiones.some((o) => producto.ocasiones.includes(o)))
    return [...misma, ...ocasion].slice(0, 4)
  })
  return (
    <section aria-labelledby="titulo-relacionados" className="mt-20 border-t border-crema-300 pt-12">
      <h2 id="titulo-relacionados" className="titulo-2 mb-8">
        También te puede <span className="acento">gustar</span>
      </h2>
      {cargando || !datos ? (
        <EsqueletoRejilla n={4} />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {datos.map((p) => (
            <TarjetaProducto key={p.slug} producto={p} />
          ))}
        </div>
      )}
    </section>
  )
}
