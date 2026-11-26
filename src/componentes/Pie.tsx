import { Link } from 'react-router'
import { MapPin, Phone } from 'lucide-react'
import { enlaceWhatsApp, sitio } from '@/config/sitio'
import { IconoFacebook, IconoInstagram, IconoWhatsApp } from './Iconos'
import { recurso } from '@/lib/recurso'

export function Pie() {
  const anio = new Date().getFullYear()
  const { redes } = sitio
  return (
    <footer className="bg-verde-900 text-crema-100">
      <div className="contenedor grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-20">
        <div className="flex flex-col gap-4">
          <img src={recurso('/marca/logo-secundario-inverso.webp')} alt="Florería Hanna" width={320} height={256} loading="lazy" className="h-24 w-auto self-start" />
          <p className="max-w-xs text-sm text-crema-300">
            Arreglos hechos a mano el mismo día en Naucalpan, junto a Tecamachalco y Lomas de Chapultepec.
          </p>
        </div>

        <nav aria-label="Tienda" className="flex flex-col gap-3">
          <h2 className="eyebrow !text-crema-300">Tienda</h2>
          <Link className="text-rosa-200 hover:text-crema-50" to="/catalogo">Catálogo</Link>
          <Link className="text-rosa-200 hover:text-crema-50" to="/catalogo?ocasion=eventos">Eventos</Link>
          <Link className="text-rosa-200 hover:text-crema-50" to="/catalogo?ocasion=condolencias">Condolencias</Link>
          <Link className="text-rosa-200 hover:text-crema-50" to="/envios">Envíos y zonas</Link>
        </nav>

        <div className="flex flex-col gap-3">
          <h2 className="eyebrow !text-crema-300">Contacto</h2>
          <a className="inline-flex items-center gap-2 text-rosa-200 hover:text-crema-50" href={enlaceWhatsApp()} target="_blank" rel="noopener">
            <IconoWhatsApp className="h-4 w-4" /> WhatsApp {sitio.telefonoVisible}
          </a>
          <a className="inline-flex items-center gap-2 text-rosa-200 hover:text-crema-50" href={`tel:+52${sitio.telefono}`}>
            <Phone className="h-4 w-4" aria-hidden /> Llamar
          </a>
          {sitio.correo && (
            <a className="text-rosa-200 hover:text-crema-50" href={`mailto:${sitio.correo}`}>
              {sitio.correo}
            </a>
          )}
          <a className="inline-flex items-start gap-2 text-rosa-200 hover:text-crema-50" href={sitio.direccion.mapa} target="_blank" rel="noopener">
            <MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden /> {sitio.direccion.calle || 'Naucalpan de Juárez, Edo. Méx.'}
          </a>
        </div>

        {(redes.instagram || redes.facebook) && (
          <div className="flex flex-col gap-3">
            <h2 className="eyebrow !text-crema-300">Síguenos</h2>
            <div className="flex gap-3">
              {redes.instagram && (
                <a href={redes.instagram} target="_blank" rel="noopener" className="grid h-11 w-11 place-items-center rounded-full bg-verde-800 hover:bg-verde-600">
                  <IconoInstagram className="h-5 w-5" titulo="Instagram" />
                </a>
              )}
              {redes.facebook && (
                <a href={redes.facebook} target="_blank" rel="noopener" className="grid h-11 w-11 place-items-center rounded-full bg-verde-800 hover:bg-verde-600">
                  <IconoFacebook className="h-5 w-5" titulo="Facebook" />
                </a>
              )}
            </div>
          </div>
        )}
      </div>
      <div className="border-t border-verde-800">
        <div className="contenedor flex flex-col gap-2 py-6 pb-24 text-sm text-crema-300 sm:flex-row sm:justify-between sm:pb-6">
          <p>© {anio} Florería Hanna · Naucalpan, Estado de México</p>
          <p>Precios en pesos mexicanos, IVA incluido. Envío aparte.</p>
        </div>
      </div>
    </footer>
  )
}
