import type { ClaveTamano, Familia, Foto, Ocasion, Producto, Variante } from '@/dominio/tipos'
import colores from './colores-fotos.json'

/**
 * Catálogo real de Florería Hanna (fotos de Adrián, nov 2026).
 * Precios: propuesta v1 del 26 nov 2026, pendientes de validar con costos reales.
 * Al conectar Supabase, estos datos se cargan en las tablas `productos`, `variantes` y `fotos`.
 */

const v = (clave: ClaveTamano, etiqueta: string, detalle: string, precio: number): Variante => ({
  clave,
  etiqueta,
  detalle,
  precio,
})

/** Tamaños y precios por familia (tabla de la propuesta). */
const TAMANOS: Record<Exclude<Familia, 'especiales'>, Variante[]> = {
  rosas: [
    v('chico', 'Chico', '12 rosas', 650),
    v('mediano', 'Mediano', '24 rosas', 1150),
    v('grande', 'Grande', '50 rosas', 1950),
  ],
  mixtos: [
    v('chico', 'Chico', '6 rosas y 6 flores', 550),
    v('mediano', 'Mediano', '12 rosas y 12 flores', 950),
    v('grande', 'Grande', '24 rosas y 20 flores', 1500),
  ],
  gerberas: [
    v('chico', 'Chico', '9 flores', 450),
    v('mediano', 'Mediano', '18 flores', 800),
    v('grande', 'Grande', '30 flores', 1250),
  ],
  girasoles: [
    v('chico', 'Chico', '5 girasoles y 12 rosas', 750),
    v('mediano', 'Mediano', '9 girasoles y 24 rosas', 1300),
    v('grande', 'Grande', '14 girasoles y 50 rosas', 2200),
  ],
  arreglos: [
    v('chico', 'Chico', '25 a 30 cm de alto', 700),
    v('mediano', 'Mediano', '40 a 45 cm de alto', 1150),
    v('grande', 'Grande', '60 cm o más', 1800),
  ],
  orquideas: [
    v('una-vara', '1 vara', 'Una vara de orquídea', 850),
    v('dos-varas', '2 varas', 'Dos varas de orquídea', 1350),
    v('tres-varas', '3 varas', 'Tres varas de orquídea', 1850),
  ],
}

const PREMIUM: Variante[] = [
  v('chico', 'Chico', '25 a 30 cm', 1100),
  v('mediano', 'Mediano', '40 a 45 cm', 1700),
  v('grande', 'Grande', '60 cm o más', 2600),
]

const foto = (archivo: string, alt: string): Foto => ({
  archivo,
  alt,
  fondo: (colores as Record<string, string>)[archivo],
  origen: 'real',
})

type Base = Omit<Producto, 'variantes' | 'modoPrecio' | 'orden'> & {
  variantes?: Variante[]
  desde?: number
}

let orden = 0
const p = (b: Base): Producto => {
  orden += 1
  if (b.familia === 'especiales') {
    return {
      ...b,
      orden,
      modoPrecio: 'cotizar',
      variantes: [v('unico', 'A la medida', 'Se cotiza por WhatsApp', b.desde ?? 0)],
    }
  }
  return {
    ...b,
    orden,
    modoPrecio: 'variantes',
    tamanoFoto: b.tamanoFoto ?? 'mediano',
    variantes: b.variantes ?? TAMANOS[b.familia],
  }
}

export const productos: Producto[] = [
  /* ---------- Rosas de un color ---------- */
  p({
    slug: 'ternura',
    nombre: 'Ternura',
    familia: 'rosas',
    ocasiones: ['amor', 'aniversario', 'cumpleanos'],
    resumen: 'Rosas rosa con orilla fucsia, atadas a mano.',
    descripcion:
      'Rosas color rosa con la orilla fucsia, apretadas en un ramo redondo y envueltas en papel verde salvia con moño. Un clásico que nunca falla para decir "te quiero".',
    fotos: [foto('ternura', 'Ramo redondo de rosas rosa con orilla fucsia en papel verde salvia')],
    insignia: 'Más pedido',
    destacado: true,
  }),
  p({
    slug: 'resplandor-de-verano',
    nombre: 'Resplandor de verano',
    familia: 'rosas',
    ocasiones: ['cumpleanos', 'solo-porque-si'],
    resumen: 'Rosas naranja con follaje de pino.',
    descripcion:
      'Rosas naranja intenso con follaje fino, en papel rosa y moño de listón. Alegre y cálido, ideal para felicitar.',
    fotos: [foto('resplandor-de-verano', 'Ramo de rosas naranja con follaje verde en papel rosa')],
    tamanoFoto: 'chico',
  }),

  /* ---------- Mixtos con rosas ---------- */
  p({
    slug: 'aurora',
    nombre: 'Aurora',
    familia: 'mixtos',
    ocasiones: ['amor', 'aniversario', 'cumpleanos'],
    resumen: 'Rosas, claveles, hortensia y lisianthus en rosa.',
    descripcion:
      'Un ramo abundante en todos los tonos de rosa: rosas, claveles, hortensia verde y lisianthus. Se siente como un jardín en primavera.',
    fotos: [foto('aurora', 'Ramo abundante de rosas, claveles y hortensia en tonos rosa')],
    destacado: true,
  }),
  p({
    slug: 'primavera-rosa',
    nombre: 'Primavera rosa',
    familia: 'mixtos',
    ocasiones: ['cumpleanos', 'solo-porque-si', 'amor'],
    resumen: 'Rosas, gerberas, girasoles y alhelí.',
    descripcion:
      'Mezcla de rosas, gerberas, girasoles y alhelí con follaje suelto. Colorido sin perder la suavidad del rosa.',
    fotos: [foto('primavera-rosa', 'Ramo de rosas, gerberas durazno y girasoles con alhelí')],
  }),
  p({
    slug: 'un-abrazo-en-flor',
    nombre: 'Un abrazo en flor',
    familia: 'mixtos',
    ocasiones: ['cumpleanos'],
    resumen: 'Rosas rojas y rosas con listón de cumpleaños.',
    descripcion:
      'Rosas rojas y rosas con nube y follaje plateado, con listón de "Feliz cumpleaños". Pídelo con el listón o sin él.',
    fotos: [foto('un-abrazo-en-flor', 'Ramo de rosas rojas y rosas con listón de feliz cumpleaños')],
    insignia: 'Cumpleaños',
  }),
  p({
    slug: 'carmesi',
    nombre: 'Carmesí',
    familia: 'mixtos',
    ocasiones: ['amor', 'aniversario'],
    resumen: 'Rosas, astromelias y crisantemo en tonos rosa.',
    descripcion:
      'Rosas fucsia y rosa pálido con astromelias y crisantemo botón, en papel rosa de doble capa. Elegante y romántico.',
    fotos: [foto('carmesi', 'Ramo de rosas, astromelias y crisantemos en papel rosa')],
  }),
  p({
    slug: 'ramo-lila',
    nombre: 'Lila',
    familia: 'mixtos',
    ocasiones: ['amor', 'solo-porque-si', 'cumpleanos'],
    resumen: 'Rosas lila y blancas con claveles.',
    descripcion:
      'Rosas lila y blancas rodeadas de claveles fucsia, en papel blanco con moño. Delicado y distinto.',
    fotos: [foto('ramo-lila', 'Ramo de rosas lila y blancas con claveles fucsia en papel blanco')],
  }),
  p({
    slug: 'golden-pink',
    nombre: 'Golden Pink',
    familia: 'mixtos',
    ocasiones: ['amor', 'solo-porque-si'],
    resumen: 'Tulipanes, rosas y astromelias en pastel.',
    descripcion:
      'Tulipanes, rosas y astromelias en tonos pastel, en papel verde agua de cono alto. Fresco y ligero.',
    fotos: [foto('golden-pink', 'Ramo alto de tulipanes y astromelias en tonos pastel')],
  }),
  p({
    slug: 'pequeno-detalle',
    nombre: 'Pequeño detalle',
    familia: 'mixtos',
    ocasiones: ['solo-porque-si', 'cumpleanos', 'amor'],
    resumen: 'Rosas rojas, gerbera y astromelia.',
    descripcion:
      'Un ramo chico con rosas rojas, una gerbera fucsia y astromelias blancas. Para dar las gracias o acordarte de alguien.',
    fotos: [foto('pequeno-detalle', 'Ramo chico de rosas rojas con gerbera fucsia y astromelias')],
    variantes: [v('unico', 'Tamaño único', 'Rosas rojas, gerbera y astromelias', 390)],
    tamanoFoto: 'unico',
  }),

  /* ---------- Gerberas y temporada ---------- */
  p({
    slug: 'dulce-encanto',
    nombre: 'Dulce encanto',
    familia: 'gerberas',
    ocasiones: ['cumpleanos', 'solo-porque-si'],
    resumen: 'Gerberas de colores con rosas.',
    descripcion:
      'Gerberas rojas, naranja, rosa y blancas con rosas, en papel verde salvia. Pura alegría para un cumpleaños.',
    fotos: [foto('dulce-encanto', 'Ramo de gerberas de colores con rosas en papel verde')],
    destacado: true,
  }),
  p({
    slug: 'fiesta-de-color',
    nombre: 'Fiesta de color',
    familia: 'gerberas',
    ocasiones: ['cumpleanos', 'solo-porque-si'],
    resumen: 'Gerberas, lilis y astromelias de colores.',
    descripcion:
      'Gerberas, lilis amarillas, astromelias y statice en todos los colores. El ramo más alegre de la casa.',
    fotos: [
      foto('fiesta-de-color', 'Ramo de gerberas, lilis amarillas y astromelias de colores en papel rosa'),
      foto('fiesta-de-color-alterna', 'Otra versión del ramo Fiesta de color en papel verde'),
    ],
  }),
  p({
    slug: 'brisa-rosa',
    nombre: 'Brisa rosa',
    familia: 'gerberas',
    ocasiones: ['cumpleanos', 'amor'],
    resumen: 'Gerberas rosa y rojas con nube.',
    descripcion: 'Gerberas en rosa, fucsia y rojo con nube, en un ramo redondo y generoso.',
    fotos: [foto('brisa-rosa', 'Ramo redondo de gerberas rosa y rojas con nube')],
    tamanoFoto: 'grande',
  }),
  p({
    slug: 'purple',
    nombre: 'Purple',
    familia: 'gerberas',
    ocasiones: ['solo-porque-si', 'cumpleanos'],
    resumen: 'Áster morado y rosa con nube.',
    descripcion: 'Áster morado y rosa con nube, en papel blanco. Un ramo distinto para quien ama el morado.',
    fotos: [foto('purple', 'Ramo de áster morado y rosa con nube en papel blanco')],
  }),
  p({
    slug: 'jardin-campestre',
    nombre: 'Jardín campestre',
    familia: 'gerberas',
    ocasiones: ['solo-porque-si', 'cumpleanos'],
    resumen: 'Gerberas, margaritas y eucalipto.',
    descripcion: 'Gerberas rosa, margaritas blancas y eucalipto dólar. Fresco, natural y con mucho movimiento.',
    fotos: [foto('jardin-campestre', 'Ramo de gerberas rosa, margaritas y eucalipto')],
    tamanoFoto: 'grande',
  }),

  /* ---------- Girasoles ---------- */
  p({
    slug: 'amistad',
    nombre: 'Amistad',
    familia: 'girasoles',
    ocasiones: ['solo-porque-si', 'cumpleanos', 'amor'],
    resumen: 'Rosas rojas rodeadas de girasoles.',
    descripcion:
      'Un corazón de rosas rojas rodeado de girasoles, en papel rosa. El contraste que siempre sorprende.',
    fotos: [foto('amistad', 'Ramo de rosas rojas al centro rodeadas de girasoles')],
    tamanoFoto: 'grande',
    insignia: 'Favorito',
    destacado: true,
  }),
  p({
    slug: 'invierno-fresco',
    nombre: 'Invierno fresco',
    familia: 'girasoles',
    ocasiones: ['solo-porque-si', 'aniversario'],
    resumen: 'Rosas blancas rodeadas de girasoles.',
    descripcion: 'Rosas blancas al centro y una corona de girasoles, en papel verde salvia. Luminoso y elegante.',
    fotos: [foto('invierno-fresco', 'Ramo de rosas blancas rodeadas de girasoles en papel verde')],
    tamanoFoto: 'grande',
  }),
  p({
    slug: 'sol-de-verano',
    nombre: 'Sol de verano',
    familia: 'girasoles',
    ocasiones: ['amor', 'cumpleanos'],
    resumen: 'Girasoles con chocolates y listón "Te amo".',
    descripcion:
      'Girasoles con chocolates Ferrero entre las flores y listón "Te amo". Pídelo con o sin listón.',
    fotos: [foto('sol-de-verano-chocolates', 'Ramo de girasoles con chocolates Ferrero y listón rojo')],
    tamanoFoto: 'grande',
    insignia: 'Con chocolates',
  }),

  /* ---------- Arreglos en base ---------- */
  p({
    slug: 'jardin-rosa',
    nombre: 'Jardín rosa',
    familia: 'arreglos',
    ocasiones: ['aniversario', 'amor', 'solo-porque-si'],
    resumen: 'Rosas de jardín, ranúnculos y claveles en tazón.',
    descripcion:
      'Rosas de jardín, ranúnculos, claveles y mini rosas en durazno y rosa, en tazón de cerámica blanca. Nuestro arreglo más especial.',
    fotos: [foto('jardin-rosa', 'Arreglo de rosas de jardín y ranúnculos en tazón de cerámica blanca')],
    variantes: PREMIUM,
    insignia: 'Premium',
    destacado: true,
  }),
  p({
    slug: 'fresca-brisa',
    nombre: 'Fresca brisa',
    familia: 'arreglos',
    ocasiones: ['cumpleanos', 'solo-porque-si'],
    resumen: 'Gerberas, lisianthus y eucalipto en base blanca.',
    descripcion: 'Gerberas, lisianthus y eucalipto en una base de cerámica blanca. Se queda bonito varios días en casa u oficina.',
    fotos: [foto('fresca-brisa', 'Arreglo de gerberas, lisianthus y eucalipto en base blanca')],
  }),
  p({
    slug: 'aroma-rosa',
    nombre: 'Aroma rosa',
    familia: 'arreglos',
    ocasiones: ['aniversario', 'cumpleanos', 'eventos'],
    resumen: 'Florero alto de rosas, gerberas y lisianthus.',
    descripcion: 'Arreglo alto en florero con rosas fucsia y blancas, gerberas y lisianthus. Luce en recepciones y mesas.',
    fotos: [foto('aroma-rosa', 'Arreglo alto en florero con rosas fucsia, blancas y gerberas')],
    tamanoFoto: 'grande',
  }),
  p({
    slug: 'sol-de-verano-florero',
    nombre: 'Sol de verano en florero',
    familia: 'arreglos',
    ocasiones: ['cumpleanos', 'solo-porque-si', 'eventos'],
    resumen: 'Girasoles, lilis y rosas en florero.',
    descripcion: 'Girasoles, lilis blancas, rosas y perritos en florero negro. Alto, luminoso y con mucha presencia.',
    fotos: [foto('sol-de-verano-florero', 'Arreglo en florero con girasoles, lilis blancas y rosas')],
    tamanoFoto: 'grande',
  }),
  p({
    slug: 'esencia-pura-florero',
    nombre: 'Esencia pura en florero',
    familia: 'arreglos',
    ocasiones: ['condolencias', 'eventos'],
    resumen: 'Lilis blancas y rosa morada en florero.',
    descripcion: 'Lilis y rosas blancas con un toque morado, en florero de vidrio. Sereno y respetuoso.',
    fotos: [foto('esencia-pura-florero', 'Arreglo de lilis y rosas blancas con rosa morada en florero')],
  }),
  p({
    slug: 'tranquilidad',
    nombre: 'Tranquilidad',
    familia: 'arreglos',
    ocasiones: ['condolencias', 'eventos'],
    resumen: 'Canasta alta en blancos con follajes.',
    descripcion: 'Rosas blancas, lilis, perritos y follajes en canasta. Para acompañar en momentos difíciles.',
    fotos: [foto('tranquilidad', 'Canasta alta con rosas blancas, lilis y follajes')],
    tamanoFoto: 'grande',
  }),
  p({
    slug: 'esencia-pura',
    nombre: 'Esencia pura',
    familia: 'orquideas',
    ocasiones: ['aniversario', 'condolencias', 'eventos'],
    resumen: 'Orquídeas y rosas blancas en maceta de cerámica.',
    descripcion:
      'Orquídea blanca con rosas blancas e hortensia verde, en maceta de cerámica labrada. Dura semanas y se puede conservar.',
    fotos: [foto('esencia-pura-centro', 'Orquídea blanca con rosas blancas en maceta de cerámica labrada')],
    tamanoFoto: 'una-vara',
  }),

  /* ---------- Especiales (se cotizan) ---------- */
  p({
    slug: 'amor',
    nombre: 'Amor',
    familia: 'especiales',
    ocasiones: ['amor', 'aniversario'],
    resumen: 'Corazón de rosas rojas sobre caja con flores.',
    descripcion:
      'Un corazón de rosas rojas con mariposas sobre una caja con rosas, gerberas y lisianthus. Para una declaración que no se olvida.',
    fotos: [foto('amor', 'Corazón de rosas rojas sobre caja con flores rosas y blancas')],
    desde: 2800,
    insignia: 'Especial',
    destacado: true,
  }),
  p({
    slug: 'susurro-de-rosas',
    nombre: 'Susurro de rosas',
    familia: 'especiales',
    ocasiones: ['condolencias', 'eventos'],
    resumen: 'Arreglo largo de rosas y lisianthus.',
    descripcion:
      'Arreglo largo de rosas, lisianthus y follajes en tonos rosa y blanco. Se hace a la medida para cubre caja o centro de mesa.',
    fotos: [foto('susurro-de-rosas', 'Arreglo largo de rosas rosas y blancas con lisianthus')],
    desde: 1900,
  }),
  p({
    slug: 'eterno-amor',
    nombre: 'Eterno amor',
    familia: 'especiales',
    ocasiones: ['condolencias', 'eventos'],
    resumen: 'Arreglo de piso para altar o capilla.',
    descripcion:
      'Arreglo de piso con rosas blancas y rosa, crisantemo y follajes. Se arma a la medida del espacio en iglesia, capilla o salón.',
    fotos: [
      foto('eterno-amor', 'Arreglo de piso con rosas blancas y rosas y crisantemos'),
      foto('eterno-amor-instalada', 'Arreglo Eterno amor instalado frente al altar'),
    ],
    desde: 2500,
  }),
  p({
    slug: 'jardin-encantado',
    nombre: 'Jardín encantado',
    familia: 'especiales',
    ocasiones: ['eventos', 'condolencias'],
    resumen: 'Pedestal alto para iglesia o salón.',
    descripcion: 'Arreglo alto de pedestal con crisantemos verdes, amarillos y blancos y follajes tropicales.',
    fotos: [foto('jardin-encantado', 'Arreglo alto de pedestal con crisantemos verdes y amarillos')],
    desde: 2500,
  }),
  p({
    slug: 'brisa-de-verano',
    nombre: 'Brisa de verano',
    familia: 'especiales',
    ocasiones: ['eventos'],
    resumen: 'Pedestal de gerberas rojas y naranja.',
    descripcion: 'Arreglo de pedestal con gerberas rojas y naranja, rosas blancas, lilis y heliconias. Lleno de color para eventos.',
    fotos: [foto('brisa-de-verano', 'Arreglo de pedestal con gerberas rojas y naranja y lilis')],
    desde: 2500,
  }),
  p({
    slug: 'elegancia',
    nombre: 'Elegancia',
    familia: 'especiales',
    ocasiones: ['eventos'],
    resumen: 'Centro de mesa largo en blancos.',
    descripcion: 'Centro de mesa largo con rosas blancas, lisianthus e hortensia verde. Para mesas de honor, bodas y cenas.',
    fotos: [foto('elegancia', 'Centro de mesa largo de rosas blancas e hortensia verde')],
    desde: 1800,
  }),
]

export const FAMILIAS: { clave: Familia; nombre: string }[] = [
  { clave: 'rosas', nombre: 'Rosas' },
  { clave: 'mixtos', nombre: 'Mixtos' },
  { clave: 'gerberas', nombre: 'Gerberas y temporada' },
  { clave: 'girasoles', nombre: 'Girasoles' },
  { clave: 'arreglos', nombre: 'Arreglos en base' },
  { clave: 'orquideas', nombre: 'Orquídeas' },
  { clave: 'especiales', nombre: 'Especiales y eventos' },
]

export const OCASIONES: { clave: Ocasion; nombre: string; frase: string; foto: string }[] = [
  { clave: 'amor', nombre: 'Amor', frase: 'Para decirlo sin palabras', foto: 'carmesi' },
  { clave: 'cumpleanos', nombre: 'Cumpleaños', frase: 'Que su día empiece con flores', foto: 'dulce-encanto' },
  { clave: 'aniversario', nombre: 'Aniversario', frase: 'Un año más, un ramo más', foto: 'jardin-rosa' },
  { clave: 'condolencias', nombre: 'Condolencias', frase: 'Acompañar con respeto', foto: 'tranquilidad' },
  { clave: 'solo-porque-si', nombre: 'Sólo porque sí', frase: 'No hace falta un motivo', foto: 'jardin-campestre' },
  { clave: 'eventos', nombre: 'Eventos', frase: 'Iglesia, salón y mesas', foto: 'elegancia' },
]

export const COMPLEMENTOS = [
  { clave: 'chocolates', nombre: 'Chocolates Ferrero (8 piezas)', precio: 190 },
  { clave: 'globo', nombre: 'Globo con helio', precio: 150 },
  { clave: 'florero', nombre: 'Florero de vidrio', precio: 200 },
]
