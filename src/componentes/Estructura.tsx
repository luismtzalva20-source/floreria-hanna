import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { DesplazamientoSuave } from './DesplazamientoSuave'
import { Encabezado } from './Encabezado'
import { EsqueletoPagina } from './Esqueletos'
import { Pie } from './Pie'
import { WhatsAppFlotante } from './WhatsAppFlotante'

export function Estructura() {
  return (
    <>
      <a href="#contenido" className="saltar-contenido">
        Saltar al contenido
      </a>
      <DesplazamientoSuave />
      <Encabezado />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <Suspense fallback={<EsqueletoPagina />}>
          <Outlet />
        </Suspense>
      </main>
      <Pie />
      <WhatsAppFlotante />
    </>
  )
}
