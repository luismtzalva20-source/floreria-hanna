import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'
import clsx from 'clsx'
import { useLenis } from 'lenis/react'
import { enlaceWhatsApp } from '@/config/sitio'
import { gsap, useGSAP } from '@/lib/gsap'
import { prefiereMenosMovimiento } from '@/hooks/useMovimiento'
import { IconoWhatsApp } from './Iconos'
import { recurso } from '@/lib/recurso'

const NAV = [
  { a: '/', texto: 'Inicio' },
  { a: '/catalogo', texto: 'Catálogo' },
  { a: '/catalogo?ocasion=eventos', texto: 'Eventos' },
  { a: '/envios', texto: 'Envíos' },
  { a: '/#visitanos', texto: 'Contacto' },
]

export function Encabezado() {
  const [compacto, setCompacto] = useState(false)
  const [abierto, setAbierto] = useState(false)
  const { pathname, search } = useLocation()
  const lenis = useLenis()
  const panel = useRef<HTMLDivElement>(null)
  const botonMenu = useRef<HTMLButtonElement>(null)

  useLenis(({ scroll }) => setCompacto(scroll > 24))
  useEffect(() => {
    const f = () => setCompacto(window.scrollY > 24)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  // Cerrar el menú al navegar (estado derivado de la ruta, sin efecto).
  const [rutaMenu, setRutaMenu] = useState(pathname + search)
  if (rutaMenu !== pathname + search) {
    setRutaMenu(pathname + search)
    if (abierto) setAbierto(false)
  }

  // Bloquear el scroll de fondo y cerrar con Escape mientras el menú está abierto.
  useEffect(() => {
    if (!abierto) return
    lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    const boton = botonMenu.current
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(false)
    window.addEventListener('keydown', tecla)
    panel.current?.querySelector<HTMLElement>('a')?.focus()
    return () => {
      lenis?.start()
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', tecla)
      boton?.focus()
    }
  }, [abierto, lenis])

  useGSAP(
    () => {
      if (!abierto || !panel.current) return
      const items = panel.current.querySelectorAll('[data-item]')
      if (prefiereMenosMovimiento()) return
      gsap.from(items, { y: 24, opacity: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out' })
    },
    { dependencies: [abierto], scope: panel },
  )

  const activo = (a: string) => {
    if (a === '/') return pathname === '/'
    if (a.includes('?')) return pathname + search === a
    if (a.includes('#')) return false
    return pathname.startsWith(a) && !search.includes('ocasion=eventos')
  }

  return (
    <header
      className={clsx(
        'sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300',
        compacto ? 'border-crema-300 bg-crema-100/90 shadow-[0_1px_0_rgb(46_77_50/0.04)] backdrop-blur-md' : 'border-transparent bg-crema-100',
      )}
    >
      <div
        className={clsx(
          'contenedor flex items-center justify-between gap-6 transition-[height] duration-300 ease-[var(--ease-salida)]',
          compacto ? 'h-16' : 'h-16 lg:h-20',
        )}
      >
        <Link to="/" aria-label="Florería Hanna, inicio" className="shrink-0">
          <img
            src={recurso('/marca/logo-horizontal.webp')}
            alt="Florería Hanna"
            width={500}
            height={112}
            className={clsx('w-auto transition-[height] duration-300', compacto ? 'h-9 lg:h-10' : 'h-10 lg:h-12')}
          />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.texto}
              to={n.a}
              aria-current={activo(n.a) ? 'page' : undefined}
              className="relative py-2 text-[15px] font-medium text-verde-800 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-rosa-500 after:transition-transform after:duration-300 after:ease-[var(--ease-salida)] hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
            >
              {n.texto}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={enlaceWhatsApp('Hola, quiero hacer un pedido.')} target="_blank" rel="noopener" className="btn btn-primario hidden lg:inline-flex">
            <IconoWhatsApp />
            Pedir
          </a>
          <button
            ref={botonMenu}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full text-verde-800 lg:hidden"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setAbierto((a) => !a)}
          >
            {abierto ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>

      {abierto && (
        <div
          id="menu-movil"
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Menú"
          className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto bg-crema-100 px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-6 lg:hidden"
          data-lenis-prevent
        >
          <nav aria-label="Menú móvil" className="flex flex-col">
            {NAV.map((n) => (
              <Link
                key={n.texto}
                to={n.a}
                data-item
                aria-current={activo(n.a) ? 'page' : undefined}
                className="border-b border-crema-300 py-4 font-display text-[34px] leading-tight text-verde-800 aria-[current=page]:text-rosa-700"
              >
                {n.texto}
              </Link>
            ))}
          </nav>
          <a data-item href={enlaceWhatsApp('Hola, quiero hacer un pedido.')} target="_blank" rel="noopener" className="btn btn-primario mt-auto w-full">
            <IconoWhatsApp />
            Pedir por WhatsApp
          </a>
        </div>
      )}
    </header>
  )
}
