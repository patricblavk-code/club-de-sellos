-- La función del trigger no debe poder llamarse desde la app
revoke all on function public._bump_trg() from public, anon, authenticated;
alter function public._pedido_json(public.pedidos) set search_path = public;
alter function public._merge_items(jsonb, jsonb) set search_path = public;
