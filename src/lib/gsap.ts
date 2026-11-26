import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

/* Curvas del sistema de diseño: salida rápida y suave, nada de rebotes. */
gsap.defaults({ ease: 'power3.out', duration: 0.8 })

export { gsap, ScrollTrigger, SplitText, useGSAP }
