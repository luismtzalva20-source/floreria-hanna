import { Clock } from 'lucide-react'
import clsx from 'clsx'
import { sitio } from '@/config/sitio'
import { textoRestante, useCuentaRegresiva } from '@/hooks/useHoraCdmx'

/** Aviso en vivo: cuánto falta para pedir con entrega hoy (hora de CDMX). */
export function AvisoMismoDia({ className }: { className?: string }) {
  const { minutos, abierto } = useCuentaRegresiva()
  const limite = `${sitio.horaLimiteMismoDia > 12 ? sitio.horaLimiteMismoDia - 12 : sitio.horaLimiteMismoDia} pm`
  return (
    <p
      className={clsx(
        'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm',
        abierto ? 'bg-salvia-100 text-verde-800' : 'bg-crema-200 text-tinta-suave',
        className,
      )}
    >
      <span className="relative grid h-2.5 w-2.5 place-items-center" aria-hidden>
        {abierto && <span className="absolute h-full w-full animate-ping rounded-full bg-verde-600/50" />}
        <span className={clsx('h-2 w-2 rounded-full', abierto ? 'bg-verde-600' : 'bg-borde-control')} />
      </span>
      {abierto ? (
        <span>
          Entrega hoy si pides en las próximas <strong className="font-semibold">{textoRestante(minutos)}</strong>
        </span>
      ) : (
        <span>
          <Clock className="mr-1 inline h-4 w-4 align-[-3px]" aria-hidden />
          Pide antes de las {limite} para entrega el mismo día
        </span>
      )}
    </p>
  )
}
