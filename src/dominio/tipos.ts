/** Tipos del dominio. Etapa 1 usa Producto, Variante, Foto y Zona; Etapas 2 y 3 ya quedan esbozadas. */

export type Familia =
  | 'rosas'
  | 'mixtos'
  | 'gerberas'
  | 'girasoles'
  | 'arreglos'
  | 'orquideas'
  | 'especiales'

export type Ocasion = 'amor' | 'cumpleanos' | 'aniversario' | 'condolencias' | 'solo-porque-si' | 'eventos'

export type ClaveTamano = 'chico' | 'mediano' | 'grande' | 'unico' | 'una-vara' | 'dos-varas' | 'tres-varas'

export interface Variante {
  clave: ClaveTamano
  etiqueta: string
  /** Lo que incluye ese tamaño, en palabras del cliente: "24 rosas", "40 a 45 cm de alto". */
  detalle: string
  /** Precio en pesos MXN, IVA incluido. */
  precio: number
}

export interface Foto {
  /** Nombre base del archivo en /public/fotos, sin tamaño ni extensión. */
  archivo: string
  alt: string
  /** Color del fondo de la foto, para el lugar reservado mientras carga. */
  fondo?: string
  /** "real" = foto del arreglo de la florería; "ilustrativa" = lleva leyenda (LFPC). */
  origen: 'real' | 'ilustrativa'
}

export interface Producto {
  slug: string
  nombre: string
  familia: Familia
  ocasiones: Ocasion[]
  resumen: string
  descripcion: string
  fotos: Foto[]
  /** Si es "cotizar", el precio es "desde" y el pedido se arma por WhatsApp. */
  modoPrecio: 'variantes' | 'cotizar'
  variantes: Variante[]
  /** Tamaño que aparece en la foto. */
  tamanoFoto?: ClaveTamano
  insignia?: string
  destacado?: boolean
  /** Orden manual en el catálogo (menor primero). */
  orden: number
}

export interface Zona {
  slug: string
  nombre: string
  colonias: string[]
  costo: number
  mismoDia: boolean
}

export interface Complemento {
  clave: string
  nombre: string
  precio: number
}

/* ---------- Etapa 2: sistema interno (borrador) ---------- */
export type EstadoPedido = 'nuevo' | 'confirmado' | 'en-preparacion' | 'en-ruta' | 'entregado' | 'cancelado'

export interface Pedido {
  id: string
  productoSlug: string
  variante: ClaveTamano
  fechaEntrega: string
  franja: string
  zona: string
  total: number
  estado: EstadoPedido
}

/* ---------- Etapa 3: tienda en línea (borrador) ---------- */
export interface PartidaCarrito {
  productoSlug: string
  variante: ClaveTamano
  cantidad: number
  precioUnitario: number
}
