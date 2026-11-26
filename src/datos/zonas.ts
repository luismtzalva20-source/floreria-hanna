import type { Zona } from '@/dominio/tipos'

/** Zonas de entrega. Costos de ejemplo: PENDIENTE que Adrián confirme costos reales. */
export const zonas: Zona[] = [
  {
    slug: 'tecamachalco',
    nombre: 'Tecamachalco',
    colonias: ['Lomas de Tecamachalco', 'Tecamachalco', 'Bosques de las Lomas', 'Lomas de las Palmas'],
    costo: 100,
    mismoDia: true,
  },
  {
    slug: 'lomas-polanco',
    nombre: 'Lomas de Chapultepec y Polanco',
    colonias: ['Lomas de Chapultepec', 'Polanco', 'Lomas de Virreyes', 'Lomas Barrilaco', 'Anzures', 'Granada'],
    costo: 130,
    mismoDia: true,
  },
  {
    slug: 'naucalpan-satelite',
    nombre: 'Naucalpan y Satélite',
    colonias: ['Naucalpan centro', 'Ciudad Satélite', 'Echegaray', 'San Mateo', 'El Molinito', 'Las Américas'],
    costo: 150,
    mismoDia: true,
  },
  {
    slug: 'interlomas',
    nombre: 'Interlomas y La Herradura',
    colonias: ['Interlomas', 'La Herradura', 'Bosque Real', 'Huixquilucan', 'Jesús del Monte'],
    costo: 180,
    mismoDia: true,
  },
  {
    slug: 'lomas-verdes-atizapan',
    nombre: 'Lomas Verdes y Atizapán',
    colonias: ['Lomas Verdes', 'Atizapán', 'Ciudad López Mateos', 'Zona Esmeralda', 'Valle Escondido'],
    costo: 220,
    mismoDia: true,
  },
  {
    slug: 'santa-fe-condesa-roma',
    nombre: 'Santa Fe, Condesa y Roma',
    colonias: ['Santa Fe', 'Condesa', 'Roma Norte', 'Roma Sur', 'Hipódromo', 'Juárez'],
    costo: 250,
    mismoDia: false,
  },
]

const normalizar = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

export const buscarZona = (texto: string) => {
  const q = normalizar(texto)
  if (q.length < 2) return []
  const res: { zona: Zona; colonia: string }[] = []
  for (const zona of zonas) {
    for (const colonia of zona.colonias) {
      if (normalizar(colonia).includes(q)) res.push({ zona, colonia })
    }
    if (!zona.colonias.some((c) => normalizar(c).includes(q)) && normalizar(zona.nombre).includes(q)) {
      res.push({ zona, colonia: zona.nombre })
    }
  }
  return res.slice(0, 8)
}

export const todasLasColonias = zonas.flatMap((z) => z.colonias.map((c) => ({ colonia: c, zona: z })))
