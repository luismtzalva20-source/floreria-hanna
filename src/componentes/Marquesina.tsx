import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { prefiereMenosMovimiento } from '@/hooks/useMovimiento'

/**
 * Cinta de texto infinita. Avanza sola y acelera un poco con la velocidad del scroll
 * (inspirada en ScrollVelocity de React Bits, hecha con GSAP para no sumar otra librería).
 * Con "reducir movimiento" queda quieta.
 */
export function Marquesina({ elementos, className }: { elementos: string[]; className?: string }) {
  const raiz = useRef<HTMLDivElement>(null)
  const pista = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (prefiereMenosMovimiento() || !pista.current) return
      const tween = gsap.to(pista.current, { xPercent: -50, ease: 'none', duration: 38, repeat: -1 })
      const st = ScrollTrigger.create({
        trigger: raiz.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = Math.min(Math.abs(self.getVelocity()) / 400, 4)
          gsap.to(tween, { timeScale: 1 + v, duration: 0.25, overwrite: true })
          gsap.to(tween, { timeScale: 1, duration: 1.2, delay: 0.25, ease: 'power2.out' })
        },
      })
      return () => st.kill()
    },
    { scope: raiz },
  )

  const fila = (copia: number) =>
    elementos.map((e, i) => (
      <span key={`${copia}-${i}`} className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={copia > 0 || undefined}>
        <span>{e}</span>
        <svg viewBox="0 0 12 12" className="h-3 w-3 text-rosa-500" aria-hidden>
          <path d="M6 0c.6 3 2.4 4.8 6 6-3.6 1.2-5.4 3-6 6-.6-3-2.4-4.8-6-6 3.6-1.2 5.4-3 6-6Z" fill="currentColor" />
        </svg>
      </span>
    ))

  return (
    <div ref={raiz} className={`overflow-hidden ${className ?? ''}`}>
      <p className="sr-solo">{elementos.join(', ')}</p>
      <div ref={pista} className="flex w-max will-change-transform" aria-hidden>
        {fila(0)}
        {fila(1)}
      </div>
    </div>
  )
}
