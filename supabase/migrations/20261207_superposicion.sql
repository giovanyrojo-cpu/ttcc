-- PILOTO "PROSPECTO EN SUPERPOSICIÓN" (Paquete Cuántico TTP, dic 2026)
-- Solo AGREGA 3 tablas nuevas. No toca ni borra nada de lo que ya existe.

create table lead_destinos (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references profiles(id) default auth.uid(),
  lead_id uuid not null references leads(id) on delete cascade,
  destino text not null,
  peso numeric not null check (peso >= 0 and peso <= 100),
  created_at timestamptz not null default now()
);

create table lead_senales (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references profiles(id) default auth.uid(),
  lead_id uuid not null references leads(id) on delete cascade,
  destino_id uuid not null references lead_destinos(id) on delete cascade,
  efecto text not null check (efecto in ('refuerza','contradice')),
  fuerza int not null check (fuerza between 1 and 3),
  nota text not null,
  fecha timestamptz not null default now()
);

create table lead_colapsos (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references profiles(id) default auth.uid(),
  lead_id uuid not null references leads(id) on delete cascade,
  destino_predicho text not null,
  destino_real text not null,
  acierto boolean not null,
  fecha timestamptz not null default now()
);

create index idx_destinos_lead on lead_destinos(lead_id);
create index idx_senales_lead on lead_senales(lead_id);
create index idx_colapsos_lead on lead_colapsos(lead_id);

alter table lead_destinos enable row level security;
alter table lead_senales enable row level security;
alter table lead_colapsos enable row level security;

create policy "destinos_owner" on lead_destinos
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "senales_owner" on lead_senales
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "colapsos_owner" on lead_colapsos
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
