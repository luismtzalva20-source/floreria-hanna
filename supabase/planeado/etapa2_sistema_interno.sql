-- BORRADOR · Etapa 2 (sistema interno). No aplicar todavía.
-- Según la propuesta v5: inventario por conteo, costo estimado por tamaño e historial de compras.
-- Sin merma ni recetas.

create table public.costos_variante (
  variante_id   bigint primary key references public.variantes(id) on delete cascade,
  costo_estimado integer not null check (costo_estimado >= 0),  -- flores + materiales, para margen aproximado
  actualizado   timestamptz not null default now()
);

create table public.insumos (
  id     bigint generated always as identity primary key,
  nombre text not null unique,          -- "Rosa roja", "Papel coreano verde"
  unidad text not null default 'pieza'
);

create table public.conteos (            -- "hoy tengo 120 rosas"
  id        bigint generated always as identity primary key,
  insumo_id bigint not null references public.insumos(id),
  cantidad  numeric not null,
  fecha     date not null default current_date
);

create table public.compras_insumo (
  id        bigint generated always as identity primary key,
  insumo_id bigint not null references public.insumos(id),
  proveedor text,
  cantidad  numeric not null,
  costo_total integer not null,
  fecha     date not null default current_date
);

create table public.pedidos (
  id            uuid primary key default gen_random_uuid(),
  producto_slug text references public.productos(slug),
  variante      text,
  complementos  text[] default '{}',
  fecha_entrega date not null,
  franja        text,
  colonia       text,
  costo_envio   integer default 0,
  total         integer not null,
  mensaje_tarjeta text,
  cliente_nombre text,
  cliente_telefono text,
  estado        text not null default 'nuevo'
    check (estado in ('nuevo','confirmado','en-preparacion','en-ruta','entregado','cancelado')),
  pagado        boolean not null default false,
  creado        timestamptz not null default now()
);
-- RLS: sólo usuarios autenticados del equipo (definir roles al construir la Etapa 2).
