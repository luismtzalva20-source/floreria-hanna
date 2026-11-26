import { useEffect, useState } from 'react'
import { sitio } from '@/config/sitio'

/** Hora y fecha actuales en CDMX, sin depender de la zona horaria del equipo. */
export function ahoraCdmx(fecha = new Date()) {
  const partes = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Mexico_City',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(fecha)
  const v = (t: string) => Number(partes.find((p) => p.type === t)?.value)
  return { anio: v('year'), mes: v('month'), dia: v('day'), hora: v('hour'), minuto: v('minute'), segundo: v('second') }
}

/** Minutos que faltan para la hora límite de entrega el mismo día (negativo si ya pasó). */
export function useCuentaRegresiva() {
  const [ahora, setAhora] = useState(() => ahoraCdmx())
  useEffect(() => {
    const t = window.setInterval(() => setAhora(ahoraCdmx()), 30_000)
    return () => window.clearInterval(t)
  }, [])
  const minutos = sitio.horaLimiteMismoDia * 60 - (ahora.hora * 60 + ahora.minuto)
  return { ahora, minutos, abierto: minutos > 0 }
}

export const textoRestante = (min: number) => {
  const h = Math.floor(min / 60)
  const m = min % 60
  if (h === 0) return `${m} min`
  return m === 0 ? `${h} h` : `${h} h ${m} min`
}
