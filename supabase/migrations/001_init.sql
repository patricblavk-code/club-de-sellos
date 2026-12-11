-- Club de Sellos: esquema inicial
create extension if not exists pgcrypto with schema extensions;

create table businesses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null check (slug ~ '^[a-z0-9-]{3,40}$'),
  name text not null,
  color text not null default '#3b2418',
  goal int not null default 10 check (goal between 3 and 20),
  prize text not null default 'Un producto gratis',
  lat double precision, lng double precision,       -- para aviso por cercanía
  created_at timestamptz default now()
);

create table staff (
  business_id uuid references businesses on delete cascade,
  user_id uuid references auth.users on delete cascade,
  role text not null default 'cajero' check (role in ('dueno','cajero')),
  primary key (business_id, user_id)
);

create table cards (
  id uuid primary key default gen_random_uuid(),
  token text unique not null default encode(extensions.gen_random_bytes(12),'hex'), -- va en el QR
  business_id uuid not null references businesses on delete cascade,
  customer_name text not null check (length(customer_name) between 1 and 80),
  phone text, birthday date,
  stamps int not null default 0,
  rewards int not null default 0,
  last_visit timestamptz,
  created_at timestamptz default now()
);
create index on cards(business_id);

create table events (
  id bigint generated always as identity primary key,
  card_id uuid not null references cards on delete cascade,
  kind text not null check (kind in ('stamp','undo','redeem')),
  by_user uuid references auth.users,
  created_at timestamptz default now()
);

alter table businesses enable row level security;
alter table staff enable row level security;
alter table cards enable row level security;
alter table events enable row level security;

create function is_staff(b uuid) returns boolean language sql stable security definer set search_path=public as
$$ select exists(select 1 from staff where business_id=b and user_id=auth.uid()) $$;

create policy "negocio público lectura" on businesses for select using (true);
create policy "dueño edita" on businesses for update using (exists(select 1 from staff where business_id=id and user_id=auth.uid() and role='dueno'));
create policy "staff ve su equipo" on staff for select using (user_id=auth.uid() or is_staff(business_id));
create policy "staff ve tarjetas" on cards for select using (is_staff(business_id));
create policy "staff ve eventos" on events for select using (exists(select 1 from cards c where c.id=card_id and is_staff(c.business_id)));

-- Crear negocio: quien lo crea queda como dueño
create function create_business(p_slug text, p_name text) returns uuid
language plpgsql security definer set search_path=public as $$
declare b uuid;
begin
  if auth.uid() is null then raise exception 'login requerido'; end if;
  insert into businesses(slug,name) values (lower(p_slug),p_name) returning id into b;
  insert into staff values (b, auth.uid(), 'dueno');
  return b;
end $$;

-- Cliente se une (público, sin login). Devuelve el token de su tarjeta.
create function join_program(p_slug text, p_name text, p_phone text, p_birthday date) returns text
language plpgsql security definer set search_path=public as $$
declare b uuid; t text;
begin
  select id into b from businesses where slug=lower(p_slug);
  if b is null then raise exception 'negocio no existe'; end if;
  insert into cards(business_id,customer_name,phone,birthday)
    values (b, trim(p_name), nullif(trim(p_phone),''), p_birthday) returning token into t;
  return t;
end $$;

-- Ver la tarjeta con su token (público: el token es el secreto)
create function get_card(p_token text) returns json
language sql stable security definer set search_path=public as $$
  select json_build_object('token',c.token,'name',c.customer_name,'stamps',c.stamps,'rewards',c.rewards,
    'business',json_build_object('name',b.name,'slug',b.slug,'color',b.color,'goal',b.goal,'prize',b.prize))
  from cards c join businesses b on b.id=c.business_id where c.token=p_token
$$;

-- Personal: sellar / deshacer / canjear
create function card_action(p_token text, p_kind text) returns json
language plpgsql security definer set search_path=public as $$
declare c cards; g int;
begin
  select * into c from cards where token=p_token for update;
  if c.id is null then raise exception 'tarjeta no encontrada'; end if;
  if not is_staff(c.business_id) then raise exception 'no autorizado'; end if;
  select goal into g from businesses where id=c.business_id;
  if p_kind='stamp' then
    if c.stamps>=g then raise exception 'tarjeta completa: canjea el premio'; end if;
    update cards set stamps=stamps+1,last_visit=now() where id=c.id;
  elsif p_kind='undo' then
    if c.stamps=0 then raise exception 'no hay sellos'; end if;
    update cards set stamps=stamps-1 where id=c.id;
  elsif p_kind='redeem' then
    if c.stamps<g then raise exception 'faltan sellos'; end if;
    update cards set stamps=0,rewards=rewards+1 where id=c.id;
  else raise exception 'acción inválida'; end if;
  insert into events(card_id,kind,by_user) values (c.id,p_kind,auth.uid());
  return get_card(p_token);
end $$;

revoke execute on function create_business, card_action from anon;
grant execute on function join_program, get_card to anon, authenticated;
grant execute on function create_business, card_action, is_staff to authenticated;
