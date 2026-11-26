import { useSyncExternalStore } from 'react'

const consulta = '(prefers-reduced-motion: reduce)'

const suscribir = (cb: () => void) => {
  const mq = window.matchMedia(consulta)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

/** true si la persona pidió reducir el movimiento en su sistema. */
export const useMovimientoReducido = () =>
  useSyncExternalStore(
    suscribir,
    () => window.matchMedia(consulta).matches,
    () => false,
  )

export const prefiereMenosMovimiento = () =>
  typeof window !== 'undefined' && window.matchMedia(consulta).matches
