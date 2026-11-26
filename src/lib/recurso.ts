/** Ruta a un archivo de /public respetando la base del build (raíz en producción, relativa en la vista previa). */
export const recurso = (ruta: string) => `${import.meta.env.BASE_URL}${ruta.replace(/^\//, '')}`
