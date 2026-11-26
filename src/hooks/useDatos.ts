import { useEffect, useState } from 'react'

const cache = new Map<string, unknown>()

/** Carga datos asíncronos con caché por clave. Mientras `cargando` es true se muestran skeletons. */
export function useDatos<T>(clave: string, cargar: () => Promise<T>) {
  const [estado, setEstado] = useState<{ clave: string; datos?: T; error?: Error }>(() =>
    cache.has(clave) ? { clave, datos: cache.get(clave) as T } : { clave },
  )

  useEffect(() => {
    if (cache.has(clave)) {
      setEstado({ clave, datos: cache.get(clave) as T })
      return
    }
    let vivo = true
    setEstado({ clave })
    cargar()
      .then((datos) => {
        cache.set(clave, datos)
        if (vivo) setEstado({ clave, datos })
      })
      .catch((error: Error) => vivo && setEstado({ clave, error }))
    return () => {
      vivo = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clave])

  const vigente = estado.clave === clave
  return {
    datos: vigente ? estado.datos : undefined,
    error: vigente ? estado.error : undefined,
    cargando: !vigente || (estado.datos === undefined && !estado.error),
  }
}
