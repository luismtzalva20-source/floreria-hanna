import { useState } from 'react'
import clsx from 'clsx'
import type { Foto as TFoto } from '@/dominio/tipos'
import { recurso } from '@/lib/recurso'

interface Props {
  foto: TFoto
  /** Tamaño que ocupa en pantalla, para que el navegador elija 640 o 1200 px. */
  sizes?: string
  prioridad?: boolean
  className?: string
  imgClassName?: string
}

/**
 * Foto 4:5 con lugar reservado (sin saltos de diseño): mientras carga se ve un skeleton
 * del color del fondo de la foto, y al llegar aparece con un desvanecido corto.
 */
export function Foto({ foto, sizes = '(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw', prioridad, className, imgClassName }: Props) {
  // Las fotos prioritarias (la principal de cada página) se muestran sin desvanecido: cuentan para el LCP.
  const [lista, setLista] = useState(Boolean(prioridad))
  const base = recurso(`/fotos/${foto.archivo}`)
  return (
    <div className={clsx('relative aspect-[4/5] overflow-hidden', className)} style={{ backgroundColor: foto.fondo ?? 'var(--color-foto)' }}>
      {!lista && <div aria-hidden className="esqueleto absolute inset-0 rounded-none opacity-60" />}
      <img
        src={`${base}-640.webp`}
        srcSet={`${base}-640.webp 640w, ${base}-1200.webp 1200w`}
        sizes={sizes}
        width={640}
        height={800}
        alt={foto.alt}
        loading={prioridad ? 'eager' : 'lazy'}
        fetchPriority={prioridad ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => setLista(true)}
        ref={(img) => {
          if (img?.complete && img.naturalWidth > 0) setLista(true)
        }}
        className={clsx(
          'h-full w-full object-cover',
          !prioridad && 'transition-opacity duration-500 ease-[var(--ease-salida)]',
          lista ? 'opacity-100' : 'opacity-0',
          imgClassName,
        )}
      />
      {foto.origen === 'ilustrativa' && (
        <span className="absolute bottom-2 left-2 rounded-full bg-crema-50/90 px-2 py-0.5 text-[11px] font-medium text-tinta-suave">
          Imagen ilustrativa
        </span>
      )}
    </div>
  )
}
