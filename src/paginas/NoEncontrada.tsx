import { Link } from 'react-router'
import { Seo } from '@/componentes/Seo'
import { recurso } from '@/lib/recurso'

export default function NoEncontrada() {
  return (
    <section className="contenedor flex min-h-[60dvh] flex-col items-center justify-center gap-5 py-20 text-center">
      <Seo meta={{ ruta: '/404', titulo: 'Página no encontrada', descripcion: 'Esta página no existe.' }} noIndexar />
      <img src={recurso('/marca/icono.webp')} alt="" width={360} height={207} className="w-32 opacity-50" />
      <h1 className="titulo-1">
        Esta flor <span className="acento">no está aquí</span>
      </h1>
      <p className="max-w-md text-tinta-suave">La página que buscas no existe o cambió de nombre.</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link to="/catalogo" className="btn btn-primario">Ver el catálogo</Link>
        <Link to="/" className="btn btn-delineado">Ir al inicio</Link>
      </div>
    </section>
  )
}
