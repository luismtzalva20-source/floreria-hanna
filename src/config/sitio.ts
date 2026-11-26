/**
 * Datos del negocio en un solo lugar. Lo marcado con PENDIENTE lo tiene que confirmar Adrián
 * antes de publicar (dirección, horario, correo, redes, dominio).
 */
export const sitio = {
  nombre: 'Florería Hanna',
  url: 'https://floreria-hanna.vercel.app', // PENDIENTE: cambiar al dominio propio cuando exista
  descripcion:
    'Arreglos florales hechos a mano el mismo día, con entrega en Naucalpan, Tecamachalco, Lomas de Chapultepec, Polanco y alrededores.',
  telefono: '5518154496',
  telefonoVisible: '55 1815 4496',
  whatsapp: '525518154496',
  correo: '', // PENDIENTE
  direccion: {
    calle: '', // PENDIENTE: calle y número
    colonia: '', // PENDIENTE
    municipio: 'Naucalpan de Juárez',
    estado: 'Estado de México',
    cp: '', // PENDIENTE
    referencia: 'Pegado a Tecamachalco y Lomas de Chapultepec, a minutos de Polanco',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Florer%C3%ADa+Hanna+Naucalpan',
  },
  /** PENDIENTE: horario real. Mientras esté vacío, el sitio invita a confirmarlo por WhatsApp. */
  horario: [] as { dias: string; horas: string }[],
  redes: {
    instagram: '', // PENDIENTE
    facebook: '', // PENDIENTE
  },
  /** Hora límite (hora de CDMX) para entregar el mismo día. */
  horaLimiteMismoDia: 14,
  franjas: [
    { clave: 'manana', etiqueta: '9 a 12 h', inicio: 9 },
    { clave: 'mediodia', etiqueta: '12 a 15 h', inicio: 12 },
    { clave: 'tarde', etiqueta: '15 a 19 h', inicio: 15 },
  ],
  /** Fechas con alta demanda (mes-día). */
  fechasAltas: ['02-14', '05-10', '11-01', '11-02', '12-24'],
  fases: {
    /** Etapa 2: rutas /admin del sistema interno. */
    sistemaInterno: false,
    /** Etapa 3: carrito y pago en línea. */
    tiendaEnLinea: false,
  },
} as const

export const enlaceWhatsApp = (mensaje?: string) =>
  `https://wa.me/${sitio.whatsapp}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ''}`

export const formatoPrecio = (n: number) =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(n)
