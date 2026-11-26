import clsx from 'clsx'

/** Bloques de carga con la misma forma que el contenido real, para que nada salte al llegar. */
export function Esqueleto({ className }: { className?: string }) {
  return <div aria-hidden className={clsx('esqueleto', className)} />
}

export function EsqueletoTarjeta() {
  return (
    <div aria-hidden className="flex flex-col overflow-hidden rounded-[var(--radius-md)] bg-crema-50 shadow-tarjeta">
      <Esqueleto className="aspect-[4/5] w-full rounded-none" />
      <div className="flex flex-col gap-2 p-4">
        <Esqueleto className="h-6 w-3/4" />
        <Esqueleto className="h-4 w-full" />
        <div className="mt-2 flex items-center justify-between">
          <Esqueleto className="h-5 w-20" />
          <Esqueleto className="h-4 w-12" />
        </div>
      </div>
    </div>
  )
}

export function EsqueletoRejilla({ n = 8 }: { n?: number }) {
  return (
    <div role="status" aria-live="polite" className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
      <span className="sr-solo">Cargando arreglos…</span>
      {Array.from({ length: n }, (_, i) => (
        <EsqueletoTarjeta key={i} />
      ))}
    </div>
  )
}

export function EsqueletoProducto() {
  return (
    <div role="status" className="contenedor grid gap-8 py-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16 lg:py-12">
      <span className="sr-solo">Cargando arreglo…</span>
      <div className="flex flex-col gap-3">
        <Esqueleto className="aspect-[4/5] w-full rounded-[var(--radius-lg)]" />
        <div className="flex gap-3">
          <Esqueleto className="h-20 w-16" />
          <Esqueleto className="h-20 w-16" />
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <Esqueleto className="h-4 w-32" />
        <Esqueleto className="h-12 w-3/4" />
        <Esqueleto className="h-7 w-28" />
        <Esqueleto className="h-20 w-full" />
        <div className="grid grid-cols-3 gap-3">
          <Esqueleto className="h-16" />
          <Esqueleto className="h-16" />
          <Esqueleto className="h-16" />
        </div>
        <Esqueleto className="h-14 w-full" />
        <Esqueleto className="h-12 w-full rounded-full" />
      </div>
    </div>
  )
}

/** Pantalla de carga de una ruta (mientras llega su código). */
export function EsqueletoPagina() {
  return (
    <div role="status" className="contenedor py-10 lg:py-16">
      <span className="sr-solo">Cargando página…</span>
      <Esqueleto className="mb-3 h-4 w-28" />
      <Esqueleto className="mb-8 h-12 w-2/3 max-w-xl" />
      <EsqueletoRejilla n={4} />
    </div>
  )
}
