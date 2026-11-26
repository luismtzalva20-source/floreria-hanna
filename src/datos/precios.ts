import type { Producto } from '@/dominio/tipos'

export const precioMinimo = (p: Producto) => Math.min(...p.variantes.map((v) => v.precio))
