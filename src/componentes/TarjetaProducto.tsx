import { Link } from 'react-router'
import { formatoPrecio } from '@/config/sitio'
import type { Producto } from '@/dominio/tipos'
import { precioMinimo } from '@/datos/precios'
import { Foto } from './Foto'

export function TarjetaProducto({ producto, prioridad }: { producto: Producto; prioridad?: boolean }) {
  const varios = producto.variantes.length > 1 || producto.modoPrecio === 'cotizar'
  return (
    <Link
      to={`/arreglos/${producto.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-md bg-crema-50 shadow-tarjeta outline-offset-4 transition-shadow duration-300 hover:shadow-[0_2px_4px_rgb(46_77_50/0.06),0_12px_32px_rgb(46_77_50/0.10)]"
    >
      <div className="relative">
        <Foto
          foto={producto.fotos[0]}
          prioridad={prioridad}
          imgClassName="transition-transform duration-700 ease-[var(--ease-salida)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.04]"
        />
        {producto.insignia && <span className="insignia absolute left-3 top-3">{producto.insignia}</span>}
      </div>
      <div className="flex flex-1 flex-col gap-1 px-3 pb-4 pt-3 sm:px-4">
        <h3 className="font-display text-[21px] font-semibold leading-tight text-verde-800 sm:text-[22px]">{producto.nombre}</h3>
        <p className="line-clamp-2 text-[13px] leading-5 text-tinta-suave sm:text-sm">{producto.resumen}</p>
        <p className="mt-auto pt-2 text-[17px] font-semibold tabular-nums text-tinta">
          {varios && <span className="mr-1 text-xs font-medium text-tinta-suave">desde</span>}
          {formatoPrecio(precioMinimo(producto))}
        </p>
      </div>
    </Link>
  )
}
