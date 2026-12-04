-- Server-only provisioning ticket for administrator-created staff accounts.
-- Supabase GoTrue inserts auth.users before updating raw_app_meta_data, so an
-- AFTER INSERT trigger on auth.users cannot observe new.raw_app_meta_data yet.
-- Keeping an explicit service_role ticket closes public /signup escalation
-- while allowing createStaff() and scripts/seed.ts to provision accounts cleanly.
begin;

create table if not exists praams_private.staff_provisioning_tickets (
  email text primary key,
  staff_role public.user_role not null,
  created_by uuid references public.profiles(id) on delete cascade,
  expires_at timestamptz not null default (clock_timestamp() + interval '2 minutes')
);

alter table praams_private.staff_provisioning_tickets
  alter column created_by drop not null;

alter table praams_private.staff_provisioning_tickets enable row level security;
revoke all on praams_private.staff_provisioning_tickets from public, anon, authenticated;

create or replace function public.prepare_staff_provisioning(
  p_email text,
  p_role public.user_role,
  p_actor_id uuid
) returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1 from public.profiles p
    where p.id = p_actor_id and p.role = 'administrator' and p.status = 'active'
  ) then
    raise exception 'Only active administrators can provision staff accounts';
  end if;

  delete from praams_private.staff_provisioning_tickets
  where expires_at <= clock_timestamp() or email = lower(btrim(p_email));

  insert into praams_private.staff_provisioning_tickets (email, staff_role, created_by)
  values (lower(btrim(p_email)), p_role, p_actor_id);
end;
$$;

create or replace function public.prepare_seed_staff_provisioning(
  p_email text,
  p_role public.user_role
) returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from praams_private.staff_provisioning_tickets
  where expires_at <= clock_timestamp() or email = lower(btrim(p_email));

  insert into praams_private.staff_provisioning_tickets (email, staff_role, created_by)
  values (lower(btrim(p_email)), p_role, null);
end;
$$;

create or replace function public.clear_staff_provisioning(p_email text)
returns void
language sql
security definer
set search_path = ''
as $$
  delete from praams_private.staff_provisioning_tickets
  where email = lower(btrim(p_email));
$$;

revoke all on function public.prepare_staff_provisioning(text, public.user_role, uuid),
  public.prepare_seed_staff_provisioning(text, public.user_role),
  public.clear_staff_provisioning(text) from public, anon, authenticated;
grant execute on function public.prepare_staff_provisioning(text, public.user_role, uuid),
  public.prepare_seed_staff_provisioning(text, public.user_role),
  public.clear_staff_provisioning(text) to service_role;

create or replace function public.handle_new_user() returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_role public.user_role;
begin
  if new.raw_app_meta_data->>'praams_staff' = 'true'
    and coalesce(new.raw_app_meta_data->>'staff_role', '') in
      ('administrator', 'receptionist', 'healthcare_professional') then
    v_role := (new.raw_app_meta_data->>'staff_role')::public.user_role;
  else
    delete from praams_private.staff_provisioning_tickets
    where email = lower(new.email)
      and expires_at > clock_timestamp()
    returning staff_role into v_role;
  end if;

  if v_role is null then
    raise exception 'Staff accounts must be provisioned by an administrator';
  end if;

  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email,
    v_role
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

revoke all on function public.handle_new_user() from public, anon, authenticated;

commit;
