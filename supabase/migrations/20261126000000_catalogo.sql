-- Florería Hanna · Etapa 1: catálogo público (sólo lectura desde la web).
-- Tablas: productos, variantes (tamaño y precio) y fotos.

create table if not exists public.productos (
  slug          text primary key,
  nombre        text not null,
  familia       text not null check (familia in ('rosas','mixtos','gerberas','girasoles','arreglos','orquideas','especiales')),
  ocasiones     text[] not null default '{}',
  resumen       text not null default '',
  descripcion   text not null default '',
  modo_precio   text not null default 'variantes' check (modo_precio in ('variantes','cotizar')),
  tamano_foto   text,
  insignia      text,
  destacado     boolean not null default false,
  orden         integer not null default 0,
  activo        boolean not null default true,
  creado        timestamptz not null default now(),
  actualizado   timestamptz not null default now()
);

create table if not exists public.variantes (
  id            bigint generated always as identity primary key,
  producto_slug text not null references public.productos(slug) on update cascade on delete cascade,
  clave         text not null,          -- chico | mediano | grande | unico | una-vara | dos-varas | tres-varas
  etiqueta      text not null,          -- "Mediano"
  detalle       text not null,          -- "24 rosas"
  precio        integer not null check (precio >= 0),  -- pesos MXN, IVA incluido
  orden         integer not null default 0,
  unique (producto_slug, clave)
);

create table if not exists public.fotos (
  id            bigint generated always as identity primary key,
  producto_slug text not null references public.productos(slug) on update cascade on delete cascade,
  archivo       text not null,          -- nombre base en /fotos o en el bucket "fotos"
  alt           text not null,
  fondo         text,
  origen        text not null default 'real' check (origen in ('real','ilustrativa')),
  orden         integer not null default 0
);

create index if not exists variantes_producto_idx on public.variantes (producto_slug);
create index if not exists fotos_producto_idx on public.fotos (producto_slug);
create index if not exists productos_ocasiones_idx on public.productos using gin (ocasiones);

-- Seguridad: cualquiera puede leer el catálogo activo; nadie escribe con la llave pública.
alter table public.productos enable row level security;
alter table public.variantes enable row level security;
alter table public.fotos enable row level security;

create policy "lectura publica productos" on public.productos for select using (activo);
create policy "lectura publica variantes" on public.variantes for select using (
  exists (select 1 from public.productos p where p.slug = producto_slug and p.activo)
);
create policy "lectura publica fotos" on public.fotos for select using (
  exists (select 1 from public.productos p where p.slug = producto_slug and p.activo)
);

-- Bucket público para fotos (las versiones web 640/1200 en WebP).
insert into storage.buckets (id, name, public) values ('fotos', 'fotos', true)
on conflict (id) do nothing;
