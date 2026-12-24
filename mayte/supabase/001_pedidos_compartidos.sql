-- Mayte Pedidos: pedidos compartidos entre varios celulares.
-- Nadie toca las tablas directo: todo pasa por funciones que piden la clave del local.
create extension if not exists pgcrypto with schema extensions;

create table public.config (
  id int primary key default 1 check (id = 1),
  clave_hash text not null,
  nombre text not null default 'Mayte',
  mesas int not null default 14 check (mesas between 1 and 200),
  menu jsonb,
  updated_at timestamptz not null default now()
);

create table public.pedidos (
  id uuid primary key,
  fecha date not null,
  num int not null,
  mesa int not null,
  items jsonb not null default '[]',
  nota text not null default '',
  estado text not null default 'pendiente' check (estado in ('pendiente','por_cobrar','cobrado')),
  dispositivo text not null default '',
  created_at timestamptz not null default now(),
  delivered_at timestamptz,
  paid_at timestamptz,
  pago text,
  updated_at timestamptz not null default now(),
  unique (fecha, num)
);
-- Una sola cuenta abierta por mesa y día: evita que dos celulares abran la misma mesa
create unique index pedidos_mesa_abierta on public.pedidos (fecha, mesa) where estado <> 'cobrado';

create table public.bloqueos (
  fecha date not null,
  mesa int not null,
  dev_id text not null,
  dispositivo text not null,
  expira timestamptz not null,
  primary key (fecha, mesa)
);

create table public.operaciones (
  id uuid primary key,
  resultado jsonb,
  created_at timestamptz not null default now()
);

alter table public.config enable row level security;
alter table public.pedidos enable row level security;
alter table public.bloqueos enable row level security;
alter table public.operaciones enable row level security;

insert into public.config (clave_hash) values (extensions.crypt('CAMBIAR-ESTA-CLAVE', extensions.gen_salt('bf'))  -- la clave real se pone al instalar);

create or replace function public._check(p_clave text) returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not exists (select 1 from config where id = 1 and clave_hash = crypt(coalesce(p_clave,''), clave_hash)) then
    raise exception 'CLAVE_INCORRECTA' using errcode = '28000';
  end if;
end $$;

create or replace function public._pedido_json(p pedidos) returns jsonb
language sql immutable as $$
  select jsonb_build_object('id', p.id, 'num', p.num, 'date', p.fecha, 'table', p.mesa, 'items', p.items,
    'note', p.nota, 'status', p.estado, 'device', p.dispositivo,
    'createdAt', (extract(epoch from p.created_at)*1000)::bigint,
    'deliveredAt', (extract(epoch from p.delivered_at)*1000)::bigint,
    'paidAt', (extract(epoch from p.paid_at)*1000)::bigint, 'pay', p.pago)
$$;

-- Junta platos: si ya está el mismo plato con el mismo precio suma la cantidad
create or replace function public._merge_items(a jsonb, b jsonb) returns jsonb
language plpgsql immutable as $$
declare it jsonb; i int; found bool;
begin
  for it in select * from jsonb_array_elements(coalesce(b,'[]')) loop
    found := false;
    for i in 0 .. jsonb_array_length(a) - 1 loop
      if a->i->>'name' = it->>'name' and (a->i->>'price')::numeric = (it->>'price')::numeric then
        a := jsonb_set(a, array[i::text,'qty'], to_jsonb((a->i->>'qty')::int + (it->>'qty')::int));
        found := true; exit;
      end if;
    end loop;
    if not found then
      a := a || jsonb_build_array(jsonb_build_object('name', it->>'name', 'price', (it->>'price')::numeric,
                                                     'qty', (it->>'qty')::int, 'delivered', 0));
    end if;
  end loop;
  return a;
end $$;

create or replace function public.estado(p_clave text, p_fecha date) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform _check(p_clave);
  delete from bloqueos where expira < now();
  return jsonb_build_object(
    'config', (select jsonb_build_object('name', nombre, 'mesas', mesas, 'menu', menu,
                 'v', (extract(epoch from updated_at)*1000)::bigint) from config where id = 1),
    'pedidos', coalesce((select jsonb_agg(_pedido_json(p) order by p.created_at) from pedidos p where p.fecha = p_fecha), '[]'),
    'bloqueos', coalesce((select jsonb_agg(jsonb_build_object('mesa', mesa, 'dev_id', dev_id, 'device', dispositivo))
                          from bloqueos where fecha = p_fecha), '[]'));
end $$;

create or replace function public.tomar_mesa(p_clave text, p_fecha date, p_mesa int, p_dev_id text, p_dispositivo text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare r bloqueos;
begin
  perform _check(p_clave);
  insert into bloqueos as b values (p_fecha, p_mesa, p_dev_id, p_dispositivo, now() + interval '3 minutes')
  on conflict (fecha, mesa) do update set dev_id = excluded.dev_id, dispositivo = excluded.dispositivo, expira = excluded.expira
    where b.dev_id = excluded.dev_id or b.expira < now();
  select * into r from bloqueos where fecha = p_fecha and mesa = p_mesa;
  return jsonb_build_object('ok', r.dev_id = p_dev_id, 'por', r.dispositivo);
end $$;

create or replace function public.soltar_mesa(p_clave text, p_fecha date, p_mesa int, p_dev_id text) returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform _check(p_clave);
  delete from bloqueos where fecha = p_fecha and mesa = p_mesa and dev_id = p_dev_id;
end $$;

create or replace function public.registrar(p_clave text, p_op uuid, p_id uuid, p_fecha date, p_mesa int,
  p_items jsonb, p_nota text, p_dispositivo text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare prev jsonb; p pedidos; res jsonb; n int;
begin
  perform _check(p_clave);
  select resultado into prev from operaciones where id = p_op;
  if found then return prev; end if;
  perform pg_advisory_xact_lock(hashtext('pedidos:' || p_fecha::text));
  select * into p from pedidos where fecha = p_fecha and mesa = p_mesa and estado <> 'cobrado';
  if found then
    update pedidos set items = _merge_items(items, p_items),
      nota = trim(both ' ·' from nota || case when coalesce(p_nota,'') <> '' then ' · ' || p_nota else '' end),
      estado = 'pendiente', delivered_at = null, updated_at = now()
    where id = p.id returning * into p;
    res := jsonb_build_object('id', p.id, 'num', p.num, 'merged', true);
  else
    select coalesce(max(num), 0) + 1 into n from pedidos where fecha = p_fecha;
    insert into pedidos (id, fecha, num, mesa, items, nota, dispositivo)
    values (p_id, p_fecha, n, p_mesa, _merge_items('[]', p_items), coalesce(p_nota,''), coalesce(p_dispositivo,''))
    returning * into p;
    res := jsonb_build_object('id', p.id, 'num', p.num, 'merged', false);
  end if;
  delete from bloqueos where fecha = p_fecha and mesa = p_mesa;
  insert into operaciones values (p_op, res);
  return res;
end $$;

-- Acciones sobre un pedido: marcar, entregar_todo, volver, cobrar, descobrar, anular, agregar
create or replace function public.accion(p_clave text, p_op uuid, p_id uuid, p_accion text, p_dato jsonb default '{}') returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare p pedidos; it jsonb; i int; res jsonb := '{"ok":true}';
begin
  perform _check(p_clave);
  if exists (select 1 from operaciones where id = p_op) then return res; end if;
  select * into p from pedidos where id = p_id for update;
  if not found then
    insert into operaciones values (p_op, '{"ok":false}');
    return '{"ok":false,"error":"NO_EXISTE"}';
  end if;
  if p_accion = 'marcar' then
    i := (p_dato->>'i')::int;
    if i < jsonb_array_length(p.items) then
      p.items := jsonb_set(p.items, array[i::text,'delivered'],
        to_jsonb(least(greatest((p_dato->>'delivered')::int, 0), (p.items->i->>'qty')::int)));
    end if;
    if p.estado = 'pendiente' and not exists (select 1 from jsonb_array_elements(p.items) x
         where (x->>'delivered')::int < (x->>'qty')::int) then
      p.estado := 'por_cobrar'; p.delivered_at := now();
    end if;
  elsif p_accion = 'entregar_todo' then
    select jsonb_agg(jsonb_set(x, '{delivered}', x->'qty')) into p.items from jsonb_array_elements(p.items) x;
    p.estado := 'por_cobrar'; p.delivered_at := now();
  elsif p_accion = 'volver' then
    select jsonb_agg(jsonb_set(x, '{delivered}', '0')) into p.items from jsonb_array_elements(p.items) x;
    p.estado := 'pendiente'; p.delivered_at := null;
  elsif p_accion = 'cobrar' then
    p.estado := 'cobrado'; p.paid_at := now(); p.pago := p_dato->>'pago';
  elsif p_accion = 'descobrar' then
    if exists (select 1 from pedidos where fecha = p.fecha and mesa = p.mesa and estado <> 'cobrado' and id <> p.id) then
      insert into operaciones values (p_op, '{"ok":false}');
      return '{"ok":false,"error":"MESA_OCUPADA"}';
    end if;
    p.estado := 'por_cobrar'; p.paid_at := null; p.pago := null;
  elsif p_accion = 'agregar' then
    p.items := _merge_items(p.items, p_dato->'items');
    p.estado := case when p.estado = 'cobrado' then 'cobrado' else 'pendiente' end;
    if p.estado = 'pendiente' then p.delivered_at := null; end if;
  elsif p_accion = 'anular' then
    delete from pedidos where id = p.id;
    insert into operaciones values (p_op, res);
    return res;
  else
    raise exception 'ACCION_DESCONOCIDA';
  end if;
  update pedidos set items = p.items, estado = p.estado, delivered_at = p.delivered_at,
    paid_at = p.paid_at, pago = p.pago, updated_at = now() where id = p.id;
  insert into operaciones values (p_op, res);
  return res;
end $$;

create or replace function public.guardar_config(p_clave text, p_nombre text, p_mesas int, p_menu jsonb) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform _check(p_clave);
  update config set nombre = coalesce(nullif(trim(p_nombre),''), nombre), mesas = coalesce(p_mesas, mesas),
    menu = coalesce(p_menu, menu), updated_at = now() where id = 1;
  return '{"ok":true}';
end $$;

create or replace function public.dias(p_clave text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform _check(p_clave);
  return coalesce((select jsonb_agg(d order by d->>'date' desc) from (
    select jsonb_build_object('date', fecha, 'n', count(*),
      'platos', sum((select coalesce(sum((x->>'qty')::int),0) from jsonb_array_elements(items) x)),
      'cobrado', sum(case when estado = 'cobrado' then (select coalesce(sum((x->>'qty')::int * (x->>'price')::numeric),0) from jsonb_array_elements(items) x) else 0 end),
      'pend', sum(case when estado <> 'cobrado' then (select coalesce(sum((x->>'qty')::int * (x->>'price')::numeric),0) from jsonb_array_elements(items) x) else 0 end)) d
    from pedidos group by fecha) s), '[]');
end $$;

create or replace function public.borrar_pedidos(p_clave text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform _check(p_clave);
  delete from pedidos where true;
  delete from bloqueos where true;
  return '{"ok":true}';
end $$;

create or replace function public.cambiar_clave(p_clave text, p_nueva text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform _check(p_clave);
  if length(coalesce(p_nueva,'')) < 6 then raise exception 'CLAVE_CORTA'; end if;
  update config set clave_hash = crypt(p_nueva, gen_salt('bf')) where id = 1;
  return '{"ok":true}';
end $$;

revoke all on function public._check(text) from public, anon, authenticated;
revoke all on function public._pedido_json(pedidos) from public, anon, authenticated;
revoke all on function public._merge_items(jsonb, jsonb) from public, anon, authenticated;
revoke all on all tables in schema public from anon, authenticated;
grant execute on function public.estado(text,date), public.tomar_mesa(text,date,int,text,text),
  public.soltar_mesa(text,date,int,text), public.registrar(text,uuid,uuid,date,int,jsonb,text,text),
  public.accion(text,uuid,uuid,text,jsonb), public.guardar_config(text,text,int,jsonb),
  public.dias(text), public.borrar_pedidos(text), public.cambiar_clave(text,text) to anon;
