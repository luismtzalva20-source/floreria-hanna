import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { ReactLenis, useLenis, type LenisRef } from 'lenis/react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

/** Mantiene ScrollTrigger al día con el scroll de Lenis (skill oficial de Lenis). */
function SincronizarScrollTrigger() {
  useLenis(ScrollTrigger.update)
  return null
}

/** Al cambiar de página: arriba sin animación, o al ancla si la URL trae #. */
function ReiniciarAlNavegar() {
  const { pathname, hash } = useLocation()
  const lenis = useLenis()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        if (lenis) lenis.scrollTo(el, { offset: -88 })
        else el.scrollIntoView()
        return
      }
    }
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
    // Las páginas nuevas cambian la altura del documento.
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [pathname, hash, lenis])
  return null
}

/**
 * Lenis con GSAP como único reloj (lerp suave, sin suavizar el touch).
 * Con "reducir movimiento" Lenis deja de suavizar por sí solo (respectReducedMotion).
 */
export function DesplazamientoSuave() {
  const ref = useRef<LenisRef>(null)

  useEffect(() => {
    const avanzar = (tiempo: number) => ref.current?.lenis?.raf(tiempo * 1000)
    gsap.ticker.add(avanzar)
    gsap.ticker.lagSmoothing(0)
    return () => gsap.ticker.remove(avanzar)
  }, [])

  return (
    <ReactLenis
      root
      ref={ref}
      options={{ autoRaf: false, lerp: 0.11, anchors: { offset: -88 }, stopInertiaOnNavigate: true, allowNestedScroll: true }}
    >
      <SincronizarScrollTrigger />
      <ReiniciarAlNavegar />
    </ReactLenis>
  )
}
