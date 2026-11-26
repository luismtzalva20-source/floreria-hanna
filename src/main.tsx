import { lazy, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, createHashRouter, RouterProvider } from 'react-router'

import '@fontsource/montserrat/latin-400.css'
import '@fontsource/montserrat/latin-500.css'
import '@fontsource/montserrat/latin-600.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import './estilos/global.css'
import '@/lib/gsap'

import { Estructura } from '@/componentes/Estructura'
import Inicio from '@/paginas/Inicio'

// La portada va en el paquete principal; las demás páginas se cargan al visitarlas.
const Catalogo = lazy(() => import('@/paginas/Catalogo'))
const Producto = lazy(() => import('@/paginas/Producto'))
const Envios = lazy(() => import('@/paginas/Envios'))
const NoEncontrada = lazy(() => import('@/paginas/NoEncontrada'))

// El HTML prerenderizado trae su <head>; React lo reemplaza con el de cada página.
document.head.querySelectorAll('[data-pre]').forEach((el) => el.remove())

// La vista previa en Claude sólo admite rutas con #; el sitio real usa rutas normales.
const crearRouter = import.meta.env.VITE_ENRUTADOR === 'hash' ? createHashRouter : createBrowserRouter
const router = crearRouter([
  {
    element: <Estructura />,
    children: [
      { path: '/', element: <Inicio /> },
      { path: '/catalogo', element: <Catalogo /> },
      { path: '/arreglos/:slug', element: <Producto /> },
      { path: '/envios', element: <Envios /> },
      { path: '*', element: <NoEncontrada /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
