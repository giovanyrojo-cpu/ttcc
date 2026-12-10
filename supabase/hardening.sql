-- Endurecimiento de seguridad TTCC. APLICADO en producción el 2026-12-10 como
-- las migraciones ttcc_hardening_perfiles y ttcc_hardening_limpiar_advertencias.

-- 1) Crear el perfil automáticamente al registrarse un usuario.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name')
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2) Que nadie pueda cambiarse su propio rol desde la API.
drop policy if exists "profiles_self" on profiles;
create policy "profiles_select_self" on profiles for select using (auth.uid() = id);
create policy "profiles_insert_self" on profiles for insert with check (auth.uid() = id);
create policy "profiles_update_self" on profiles for update
  using (auth.uid() = id) with check (auth.uid() = id);

create or replace function public.protect_profile_role()
returns trigger language plpgsql as $$
begin
  if new.role is distinct from old.role and auth.uid() is not null then
    raise exception 'No puedes cambiar tu propio rol';
  end if;
  return new;
end $$;

drop trigger if exists protect_role on profiles;
create trigger protect_role before update on profiles
  for each row execute function public.protect_profile_role();

-- 3) Limpieza de advertencias del linter de Supabase.
revoke execute on function public.handle_new_user() from public, anon, authenticated;
alter function public.protect_profile_role() set search_path = public;

-- 4) Manual, en el panel de Supabase (no es SQL):
--    Authentication > Providers > Email > desactivar "Allow new users to sign up".
