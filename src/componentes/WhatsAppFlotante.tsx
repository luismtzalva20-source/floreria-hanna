import { useLocation } from 'react-router'
import { enlaceWhatsApp } from '@/config/sitio'
import { IconoWhatsApp } from './Iconos'

/** Botón flotante. En la ficha de producto se oculta en móvil porque ahí está la barra de pedido. */
export function WhatsAppFlotante() {
  const { pathname } = useLocation()
  const enFicha = pathname.startsWith('/arreglos/')
  return (
    <a
      href={enlaceWhatsApp('Hola, quiero hacer un pedido.')}
      target="_blank"
      rel="noopener"
      aria-label="Pedir por WhatsApp"
      className={`fixed z-30 inline-flex h-14 items-center gap-2 rounded-full bg-verde-800 text-[15px] font-semibold text-crema-100 shadow-flotante transition-transform duration-150 ease-[var(--ease-salida)] active:scale-[0.97] max-sm:w-14 max-sm:justify-center sm:px-6 sm:pl-4 ${enFicha ? 'max-lg:hidden' : ''}`}
      style={{ right: 'max(16px, env(safe-area-inset-right))', bottom: 'max(16px, env(safe-area-inset-bottom))' }}
    >
      <IconoWhatsApp className="h-6 w-6" />
      <span className="max-sm:sr-only">Pedir por WhatsApp</span>
    </a>
  )
}
