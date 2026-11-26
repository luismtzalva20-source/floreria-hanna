import { useRef } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Clock, Hand, MapPin, MessageCircle, Phone, Truck } from 'lucide-react'
import { enlaceWhatsApp, sitio } from '@/config/sitio'
import { OCASIONES, productos as todos } from '@/datos/catalogo'
import { zonas } from '@/datos/zonas'
import { repositorio } from '@/datos/repositorio'
import { useDatos } from '@/hooks/useDatos'
import { gsap, useGSAP } from '@/lib/gsap'
import { prefiereMenosMovimiento } from '@/hooks/useMovimiento'
import { Seo } from '@/componentes/Seo'
import { metaInicio } from '@/seo/metadatos'
import { Foto } from '@/componentes/Foto'
import { Revelar } from '@/componentes/Revelar'
import { TarjetaProducto } from '@/componentes/TarjetaProducto'
import { EsqueletoRejilla } from '@/componentes/Esqueletos'
import { AvisoMismoDia } from '@/componentes/AvisoMismoDia'
import { Marquesina } from '@/componentes/Marquesina'
import { IconoWhatsApp } from '@/componentes/Iconos'
import SplitText from '@/componentes/reactbits/SplitText'
import ScrollReveal from '@/componentes/reactbits/ScrollReveal'

const fotoDe = (slug: string) => todos.find((p) => p.fotos.some((f) => f.archivo === slug))!.fotos.find((f) => f.archivo === slug)!

export default function Inicio() {
  return (
    <>
      <Seo meta={metaInicio()} />
      <Portada />
      <Promesas />
      <Ocasiones />
      <Favoritos />
      <Manifiesto />
      <ComoPedir />
      <Zonas />
      <Eventos />
      <Visitanos />
    </>
  )
}

/* ---------------------------------------------------------------- Portada */
function Portada() {
  const raiz = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefiereMenosMovimiento()) return
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('[data-foto-principal]', { clipPath: 'inset(12% 8% 12% 8% round 24px)', scale: 1.08, duration: 1.4, ease: 'expo.out' }, 0)
        .from('[data-foto-secundaria]', { y: 60, autoAlpha: 0, duration: 1.1 }, 0.45)
        .from('[data-entra]', { y: 18, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, 0.55)
      // Parallax leve al hacer scroll (sólo transform).
      gsap.to('[data-foto-principal] img', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: { trigger: raiz.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('[data-foto-secundaria]', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: { trigger: raiz.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: raiz },
  )

  return (
    <section ref={raiz} aria-labelledby="titulo-portada" className="relative overflow-hidden">
      <div className="contenedor grid items-center gap-10 pb-16 pt-6 sm:pt-10 lg:min-h-[calc(100dvh-80px)] lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-20 lg:pt-6">
        <div className="relative z-10 flex flex-col items-start">
          <p data-entra className="eyebrow mb-5 flex items-center gap-3">
            <span className="filete" aria-hidden /> Florería · Naucalpan
          </p>
          <h1 id="titulo-portada" className="titulo-display mb-6 text-verde-800">
            <span className="sr-solo">Flores que dicen lo que sientes</span>
            <span aria-hidden="true" className="block">
              <SplitText tag="span" aria="none" text="Flores que dicen" className="block" textAlign="left" splitType="words" delay={70} duration={1.1} trigger="load" mask effect="rise" />
              <SplitText tag="span" aria="none" text="lo que sientes" className="acento block" textAlign="left" splitType="words" delay={70} duration={1.1} trigger="load" mask effect="rise" />
            </span>
          </h1>
          <p data-entra className="mb-8 max-w-[34rem] text-[17px] leading-7 text-tinta-suave">
            Arreglos hechos a mano el mismo día, con entrega en Tecamachalco, Lomas de Chapultepec, Polanco, Naucalpan y alrededores.
          </p>
          <div data-entra className="mb-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href={enlaceWhatsApp('Hola, quiero hacer un pedido.')} target="_blank" rel="noopener" className="btn btn-primario">
              <IconoWhatsApp />
              Pedir por WhatsApp
            </a>
            <Link to="/catalogo" className="btn btn-delineado">
              Ver arreglos
              <ArrowRight aria-hidden />
            </Link>
          </div>
          <div data-entra>
            <AvisoMismoDia />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
          <div data-foto-principal className="overflow-hidden rounded-lg shadow-tarjeta [clip-path:inset(0_0_0_0_round_24px)]">
            <Foto foto={fotoDe('jardin-rosa')} prioridad sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <div
            data-foto-secundaria
            className="absolute -bottom-8 -left-4 w-[38%] overflow-hidden rounded-md border-4 border-crema-100 shadow-flotante sm:-left-10 lg:-left-14 lg:w-[34%]"
          >
            <Foto foto={fotoDe('ternura')} sizes="20vw" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- Promesas */
function Promesas() {
  const items = [
    { icono: Hand, titulo: 'Hecho a mano el día de la entrega', texto: 'Flor fresca, armada en la florería.' },
    { icono: Truck, titulo: 'Entrega a domicilio', texto: 'Naucalpan y alrededores, por franja horaria.' },
    { icono: MessageCircle, titulo: 'Pedidos por WhatsApp', texto: 'Te respondemos y confirmamos tu pedido.' },
  ]
  return (
    <section aria-label="Lo que prometemos" className="bg-salvia-100">
      <Revelar escalonar={0.1} className="contenedor grid gap-6 py-10 sm:grid-cols-3 sm:py-12">
        {items.map(({ icono: Icono, titulo, texto }) => (
          <div key={titulo} className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-crema-50 text-verde-800">
              <Icono className="h-6 w-6" strokeWidth={1.8} aria-hidden />
            </span>
            <div>
              <h2 className="font-sans text-[15px] font-semibold text-verde-800">{titulo}</h2>
              <p className="text-sm text-tinta-suave">{texto}</p>
            </div>
          </div>
        ))}
      </Revelar>
    </section>
  )
}

/* ---------------------------------------------------------------- Encabezado de sección */
function TituloSeccion({ eyebrow, titulo, acento, id, accion }: { eyebrow: string; titulo: string; acento?: string; id: string; accion?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="eyebrow mb-3 flex items-center gap-3">
          <span className="filete" aria-hidden /> {eyebrow}
        </p>
        <h2 id={id} className="titulo-1">
          {titulo} {acento && <span className="acento">{acento}</span>}
        </h2>
      </div>
      {accion}
    </div>
  )
}

/* ---------------------------------------------------------------- Ocasiones */
function Ocasiones() {
  return (
    <section aria-labelledby="titulo-ocasiones" className="seccion">
      <div className="contenedor">
        <TituloSeccion eyebrow="Ocasiones" titulo="Para cada" acento="ocasión" id="titulo-ocasiones" />
      </div>
      <Revelar
        escalonar={0.08}
        className="sin-barra contenedor flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible lg:grid-cols-6"
      >
        {OCASIONES.map((o) => (
          <Link key={o.clave} to={`/catalogo?ocasion=${o.clave}`} className="group w-[62vw] max-w-[260px] shrink-0 snap-start sm:w-auto sm:max-w-none">
            <div className="overflow-hidden rounded-md">
              <Foto
                foto={fotoDe(o.foto)}
                sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 62vw"
                imgClassName="transition-transform duration-700 ease-[var(--ease-salida)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105"
              />
            </div>
            <h3 className="mt-3 flex items-center gap-2 font-display text-[24px] font-semibold leading-tight text-verde-800">
              {o.nombre}
              <ArrowRight className="h-4 w-4 -translate-x-1 text-rosa-700 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
            </h3>
            <p className="text-[13px] text-tinta-suave">{o.frase}</p>
          </Link>
        ))}
      </Revelar>
    </section>
  )
}

/* ---------------------------------------------------------------- Favoritos */
function Favoritos() {
  const { datos, cargando } = useDatos('favoritos', async () => {
    const lista = await repositorio.listar()
    const destacados = lista.filter((p) => p.destacado)
    return [...destacados, ...lista.filter((p) => !p.destacado && p.modoPrecio === 'variantes')].slice(0, 8)
  })
  return (
    <section aria-labelledby="titulo-favoritos" className="seccion bg-crema-200">
      <div className="contenedor">
        <TituloSeccion
          eyebrow="Los más pedidos"
          titulo="Favoritos"
          acento="de la casa"
          id="titulo-favoritos"
          accion={
            <Link to="/catalogo" className="btn btn-delineado self-start">
              Ver todo el catálogo <ArrowRight aria-hidden />
            </Link>
          }
        />
        {cargando || !datos ? (
          <EsqueletoRejilla n={8} />
        ) : (
          <Revelar escalonar={0.06} className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {datos.map((p) => (
              <TarjetaProducto key={p.slug} producto={p} />
            ))}
          </Revelar>
        )}
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- Manifiesto */
function Manifiesto() {
  return (
    <section aria-label="Cómo trabajamos" className="seccion">
      <div className="contenedor max-w-[980px] text-center">
        <p className="eyebrow mb-6">Nuestra forma de hacerlo</p>
        <ScrollReveal
          mode="enter"
          effect="rise"
          splitBy="words"
          baseOpacity={0}
          enableBlur
          blurStrength={4}
          stagger={0.035}
          duration={0.9}
          baseRotation={0}
          containerClassName="mx-auto"
          textClassName="font-display text-[clamp(1.75rem,1.2rem+2.4vw,3.25rem)] leading-[1.15] text-verde-800"
          rotationEnd="bottom center"
          wordAnimationEnd="bottom center"
        >
          Cada arreglo se arma a mano el mismo día que lo entregamos. Escogemos la flor en la mañana, la cuidamos como si fuera para nosotros y la llevamos hasta la puerta de quien más quieres.
        </ScrollReveal>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- Cómo pedir */
function ComoPedir() {
  const pasos = [
    { n: '01', titulo: 'Elige tu arreglo', texto: 'Revisa el catálogo o cuéntanos la ocasión y te sugerimos algo.' },
    { n: '02', titulo: 'Escríbenos por WhatsApp', texto: 'Dinos a quién va, la dirección y la franja de entrega. Te confirmamos el total.' },
    { n: '03', titulo: 'Lo llevamos', texto: 'Pagas por transferencia o en efectivo y lo entregamos en la franja acordada.' },
  ]
  return (
    <section aria-labelledby="titulo-pasos" className="seccion bg-crema-50">
      <div className="contenedor grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <TituloSeccion eyebrow="Cómo pedir" titulo="Tres pasos," acento="sin complicaciones" id="titulo-pasos" />
          <div className="hidden overflow-hidden rounded-lg lg:block">
            <Foto foto={fotoDe('pequeno-detalle')} sizes="40vw" />
          </div>
        </div>
        <div>
          <Revelar escalonar={0.12} role="list" className="flex flex-col">
            {pasos.map((p) => (
              <div role="listitem" key={p.n} className="grid grid-cols-[auto_1fr] gap-6 border-t border-crema-300 py-8 first:border-t-0 first:pt-0 lg:py-12">
                <span className="font-display text-5xl italic leading-none text-rosa-700 lg:text-7xl" aria-hidden>
                  {p.n}
                </span>
                <div>
                  <h3 className="titulo-2 mb-2">{p.titulo}</h3>
                  <p className="max-w-md text-tinta-suave">{p.texto}</p>
                </div>
              </div>
            ))}
          </Revelar>
          <a href={enlaceWhatsApp('Hola, quiero hacer un pedido.')} target="_blank" rel="noopener" className="btn btn-primario mt-2">
            <IconoWhatsApp /> Empezar mi pedido
          </a>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- Zonas */
function Zonas() {
  const nombres = zonas.flatMap((z) => z.colonias.slice(0, 2))
  return (
    <section aria-labelledby="titulo-zonas" className="seccion overflow-hidden">
      <div className="contenedor">
        <TituloSeccion
          eyebrow="Zonas de entrega"
          titulo="Llevamos tus flores"
          acento="a toda la zona"
          id="titulo-zonas"
          accion={
            <Link to="/envios" className="btn btn-delineado self-start">
              Ver costos de envío <ArrowRight aria-hidden />
            </Link>
          }
        />
        <p className="mb-10 max-w-xl text-tinta-suave">
          El costo depende de la zona y la franja horaria. Con el tráfico de la zona, te recomendamos pedir con anticipación.
        </p>
      </div>
      <Marquesina elementos={nombres} className="border-y border-crema-300 py-6 font-display text-[clamp(2rem,1.4rem+2.6vw,3.75rem)] italic leading-none text-verde-800" />
    </section>
  )
}

/* ---------------------------------------------------------------- Eventos */
function Eventos() {
  const raiz = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (prefiereMenosMovimiento()) return
      gsap.fromTo(
        '[data-foto-evento] img',
        { yPercent: -6, scale: 1.12 },
        { yPercent: 6, scale: 1.12, ease: 'none', scrollTrigger: { trigger: raiz.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
    },
    { scope: raiz },
  )
  return (
    <section ref={raiz} aria-labelledby="titulo-eventos" className="bg-verde-800 text-crema-100">
      <div className="contenedor grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div data-foto-evento className="overflow-hidden rounded-lg">
          <Foto foto={fotoDe('eterno-amor-instalada')} sizes="(min-width: 1024px) 50vw, 100vw" className="!aspect-[5/4]" />
        </div>
        <Revelar>
          <p className="eyebrow mb-4 !text-rosa-200">Eventos y despedidas</p>
          <h2 id="titulo-eventos" className="titulo-1 mb-5 !text-crema-50">
            Iglesia, salón <span className="italic text-rosa-200">y momentos difíciles</span>
          </h2>
          <p className="mb-8 max-w-md text-crema-300">
            Arreglos de piso, pedestales, cubre caja y centros de mesa hechos a la medida del espacio. Cuéntanos la fecha y el lugar y te mandamos una propuesta.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={enlaceWhatsApp('Hola, quiero cotizar flores para un evento.')} target="_blank" rel="noopener" className="btn btn-claro">
              <IconoWhatsApp /> Cotizar por WhatsApp
            </a>
            <Link to="/catalogo?familia=especiales" className="btn border-crema-300 text-crema-100 hover:border-crema-50">
              Ver especiales
            </Link>
          </div>
        </Revelar>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- Visítanos */
function Visitanos() {
  const d = sitio.direccion
  return (
    <section id="visitanos" aria-labelledby="titulo-visitanos" className="seccion">
      <div className="contenedor grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Revelar>
          <TituloSeccion eyebrow="Visítanos" titulo="Florería Hanna" acento="en Naucalpan" id="titulo-visitanos" />
          <ul className="mb-8 flex flex-col gap-5 text-tinta">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-verde-600" aria-hidden />
              <span>
                {d.calle ? `${d.calle}, ${d.colonia}` : d.referencia}
                <br />
                <span className="text-tinta-suave">
                  {d.municipio}, {d.estado}
                  {d.cp && `, C.P. ${d.cp}`}
                </span>
              </span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-verde-600" aria-hidden />
              {sitio.horario.length ? (
                <span>
                  {sitio.horario.map((h) => (
                    <span key={h.dias} className="block">
                      {h.dias}: {h.horas}
                    </span>
                  ))}
                </span>
              ) : (
                <span>Escríbenos por WhatsApp para confirmar el horario de hoy.</span>
              )}
            </li>
          </ul>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={d.mapa} target="_blank" rel="noopener" className="btn btn-primario">
              <MapPin aria-hidden /> Cómo llegar
            </a>
            <a href={`tel:+52${sitio.telefono}`} className="btn btn-delineado">
              <Phone aria-hidden /> Llamar
            </a>
          </div>
        </Revelar>
        <Revelar retraso={0.1} className="grid grid-cols-2 gap-3">
          <Foto foto={fotoDe('aurora')} sizes="25vw" className="rounded-md" />
          <Foto foto={fotoDe('amistad')} sizes="25vw" className="mt-10 rounded-md" />
        </Revelar>
      </div>
    </section>
  )
}
