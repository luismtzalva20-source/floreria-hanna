import type { HTMLAttributes, ReactNode } from 'react'
import AnimatedContent from './reactbits/AnimatedContent'

interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'> {
  children: ReactNode
  className?: string
  retraso?: number
  /** Escalonar los hijos directos. */
  escalonar?: number
  distancia?: number
}

/**
 * Aparición corta al entrar en pantalla (AnimatedContent de React Bits, GSAP + ScrollTrigger).
 * Sube 32 px y se desvanece, sin escala desde cero ni rebotes, como pide el sistema de diseño.
 */
export function Revelar({ children, className, retraso = 0, escalonar, distancia = 32, ...resto }: Props) {
  return (
    <AnimatedContent
      {...resto}
      className={className}
      distance={distancia}
      duration={0.9}
      ease="power3.out"
      initialOpacity={0}
      threshold={0.12}
      delay={retraso}
      stagger={escalonar}
    >
      {children}
    </AnimatedContent>
  )
}
