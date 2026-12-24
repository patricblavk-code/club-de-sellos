-- Ahorro de datos (plan gratis): cada cambio sube un número de versión.
-- Los celulares preguntan cada 4 segundos "¿hay cambios?"; si no, la respuesta es casi vacía.
alter table public.config add column version bigint not null default 1;

create or replace function public._bump() returns void
language sql security definer set search_path = public as $$ update config set version = version + 1 where id = 1 $$;
revoke all on function public._bump() from public, anon, authenticated;

drop function public.estado(text, date);
create or replace function public.estado(p_clave text, p_fecha date, p_ver bigint default 0) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare v bigint;
begin
  perform _check(p_clave);
  select version into v from config where id = 1;
  if p_ver = v then return jsonb_build_object('v', v); end if;
  return jsonb_build_object('v', v,
    'config', (select jsonb_build_object('name', nombre, 'mesas', mesas, 'menu', menu) from config where id = 1),
    'pedidos', coalesce((select jsonb_agg(_pedido_json(p) order by p.created_at) from pedidos p where p.fecha = p_fecha), '[]'),
    'bloqueos', coalesce((select jsonb_agg(jsonb_build_object('mesa', mesa, 'dev_id', dev_id, 'device', dispositivo,
                          'expira', (extract(epoch from expira)*1000)::bigint))
                          from bloqueos where fecha = p_fecha and expira > now()), '[]'));
end $$;
grant execute on function public.estado(text, date, bigint) to anon;

create or replace function public.tomar_mesa(p_clave text, p_fecha date, p_mesa int, p_dev_id text, p_dispositivo text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare r bloqueos; nuevo bool;
begin
  perform _check(p_clave);
  nuevo := not exists (select 1 from bloqueos where fecha = p_fecha and mesa = p_mesa and dev_id = p_dev_id and expira > now());
  insert into bloqueos as b values (p_fecha, p_mesa, p_dev_id, p_dispositivo, now() + interval '3 minutes')
  on conflict (fecha, mesa) do update set dev_id = excluded.dev_id, dispositivo = excluded.dispositivo, expira = excluded.expira
    where b.dev_id = excluded.dev_id or b.expira < now();
  select * into r from bloqueos where fecha = p_fecha and mesa = p_mesa;
  if nuevo and r.dev_id = p_dev_id then perform _bump(); end if;
  return jsonb_build_object('ok', r.dev_id = p_dev_id, 'por', r.dispositivo);
end $$;

create or replace function public.soltar_mesa(p_clave text, p_fecha date, p_mesa int, p_dev_id text) returns void
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform _check(p_clave);
  delete from bloqueos where fecha = p_fecha and mesa = p_mesa and dev_id = p_dev_id;
  if found then perform _bump(); end if;
end $$;

create or replace function public._bump_trg() returns trigger
language plpgsql security definer set search_path = public as $$ begin perform _bump(); return null; end $$;
create trigger pedidos_bump after insert or update or delete on public.pedidos for each statement execute function public._bump_trg();
create trigger config_menu_bump after update of nombre, mesas, menu on public.config for each statement execute function public._bump_trg();
