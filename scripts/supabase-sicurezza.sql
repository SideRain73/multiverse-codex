-- Da eseguire una volta in Supabase: Dashboard > SQL Editor > New query > Run.
-- Non contiene chiavi né dati.

-- 1. Tabella dedicata al keepalive del workflow GitHub:
--    una sola riga, leggibile da chiunque, non modificabile.
create table if not exists public.keepalive (
  id   int primary key,
  nota text not null
);
insert into public.keepalive (id, nota) values (1, 'ping del workflow Keep Supabase Awake')
  on conflict (id) do nothing;

alter table public.keepalive enable row level security;
drop policy if exists "keepalive in sola lettura" on public.keepalive;
create policy "keepalive in sola lettura" on public.keepalive
  for select to anon, authenticated using (true);
revoke insert, update, delete, truncate on public.keepalive from anon, authenticated;
grant select on public.keepalive to anon, authenticated;

-- 2. Chiude la tabella kv del vecchio sito: con la chiave pubblica,
--    ancora presente nella cronologia di git, chiunque poteva leggerla.
--    Il nuovo wiki non la usa. Per riaprirla:
--      grant select, insert, update, delete on public.kv to anon, authenticated;
alter table public.kv enable row level security;
revoke all on public.kv from anon, authenticated;

-- 3. Controllo: deve restituire una riga.
select * from public.keepalive;
