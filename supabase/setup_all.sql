-- ============================================================================
-- PRAAMS — Complete Single-File Supabase Database Setup
-- ============================================================================
-- Target: a brand-new, empty Supabase project.
-- Usage:
--   1. Create a new Supabase project and copy NEXT_PUBLIC_SUPABASE_URL,
--      NEXT_PUBLIC_SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY into
--      .env.local at the repository root.
--   2. Paste this entire file into Supabase Dashboard → SQL Editor → Run (once).
--   3. Run `npm run db:seed` to create the initial staff accounts & demo data,
--      then `npm run dev`.
--
-- Combines migrations:
--   - 20260827000000_init_praams.sql
--   - 20260827000010_login_security.sql
--   - 20260827000020_role_permissions.sql
--   - 20260827000030_appointment_slots.sql
--   - 20260827000040_profiles_directory_rls.sql
--   - 20261103000000_authorization_sessions_and_registration_review.sql
--   - 20261126000000_staff_provisioning_ticket.sql
-- ============================================================================

begin;

-- ----------------------------------------------------------------------------
-- 1. Enums & Core Application Tables (public schema)
-- ----------------------------------------------------------------------------
create type public.user_role as enum (
  'receptionist',
  'healthcare_professional',
  'administrator'
);

create type public.appointment_status as enum (
  'scheduled',
  'completed',
  'cancelled',
  'no_show'
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role public.user_role not null,
  phone text,
  status text not null default 'active' check (status in ('active', 'inactive')),
  created_at timestamptz not null default now()
);

create table public.patients (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  date_of_birth date not null,
  gender text not null,
  phone text,
  address text,
  emergency_contact text,
  registered_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- Human-readable patient code (continues past seeded codes P-0198 / P-0231)
alter table public.patients add column patient_code text not null unique;
create sequence public.patient_code_seq start with 232 owned by public.patients.patient_code;
alter table public.patients
  alter column patient_code
  set default 'P-' || lpad(nextval('public.patient_code_seq')::text, 4, '0');

create table public.medical_records (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id) on delete cascade,
  author_id uuid not null references public.profiles(id),
  visit_date timestamptz not null default now(),
  diagnosis text not null,
  notes text,
  attachment_url text, -- reserved for future use
  created_at timestamptz not null default now()
);

create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id) on delete cascade,
  staff_id uuid not null references public.profiles(id),     -- healthcare professional
  scheduled_by uuid not null references public.profiles(id), -- scheduler
  date_time timestamptz not null,
  status public.appointment_status not null default 'scheduled',
  reason text,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  action text not null,
  target_entity text,
  target_id uuid,
  timestamp timestamptz not null default now()
);

create table public.login_throttle (
  email text primary key,
  failed_attempts integer not null default 0,
  locked_until timestamptz,
  updated_at timestamptz not null default now()
);

create table public.role_permissions (
  role public.user_role not null,
  permission text not null,
  primary key (role, permission)
);

-- Default role capability matrix (admin-configurable, bounded by RLS ceilings)
insert into public.role_permissions (role, permission) values
  ('receptionist',            'patients.create'),
  ('administrator',           'patients.create'),
  ('receptionist',            'patients.edit'),
  ('healthcare_professional', 'patients.edit'),
  ('administrator',           'patients.edit'),
  ('healthcare_professional', 'records.add'),
  ('receptionist',            'appointments.schedule'),
  ('administrator',           'appointments.schedule'),
  ('administrator',           'reports.generate'),
  ('administrator',           'staff.manage')
on conflict do nothing;

-- ----------------------------------------------------------------------------
-- 2. Lookup & Slot Integrity Indexes
-- ----------------------------------------------------------------------------
create index patients_full_name_idx on public.patients (full_name);
create index patients_phone_idx on public.patients (phone);
create index appointments_date_time_idx on public.appointments (date_time);
create index appointments_staff_id_idx on public.appointments (staff_id);
create index medical_records_patient_id_idx on public.medical_records (patient_id);

-- Race-safe double-booking prevention (cancelled/completed slots free automatically)
create unique index appointments_one_active_per_slot
  on public.appointments (staff_id, date_time)
  where status = 'scheduled';

create unique index appointments_patient_one_active_per_slot
  on public.appointments (patient_id, date_time)
  where status = 'scheduled';

-- ----------------------------------------------------------------------------
-- 3. Private Server-Only Security Schema (praams_private)
-- ----------------------------------------------------------------------------
create schema if not exists praams_private;
revoke all on schema praams_private from public, anon;
grant usage on schema praams_private to authenticated;

create table praams_private.staff_sessions (
  session_id uuid primary key references auth.sessions(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  last_active timestamptz not null default clock_timestamp(),
  revoked boolean not null default false
);
alter table praams_private.staff_sessions enable row level security;
revoke all on praams_private.staff_sessions from public, anon, authenticated;

create table praams_private.registration_reviews (
  token uuid primary key default gen_random_uuid(),
  session_id uuid not null references praams_private.staff_sessions(session_id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  fields jsonb not null,
  candidate_ids uuid[] not null,
  expires_at timestamptz not null default (clock_timestamp() + interval '10 minutes')
);
alter table praams_private.registration_reviews enable row level security;
revoke all on praams_private.registration_reviews from public, anon, authenticated;

create table praams_private.staff_provisioning_tickets (
  email text primary key,
  staff_role public.user_role not null,
  created_by uuid references public.profiles(id) on delete cascade,
  expires_at timestamptz not null default (clock_timestamp() + interval '2 minutes')
);
alter table praams_private.staff_provisioning_tickets enable row level security;
revoke all on praams_private.staff_provisioning_tickets from public, anon, authenticated;

-- ----------------------------------------------------------------------------
-- 4. Authorization, Session, Lockout, Provisioning & Registration Functions
-- ----------------------------------------------------------------------------
create function praams_private.active_role() returns public.user_role
language sql stable security definer set search_path = '' as $$
  select p.role
  from public.profiles p
  join praams_private.staff_sessions s on s.user_id = p.id
  where p.id = auth.uid()
    and p.status = 'active'
    and not s.revoked
    and s.session_id::text = auth.jwt()->>'session_id'
    and s.last_active > now() - interval '30 minutes';
$$;

create function public.auth_role() returns public.user_role
language sql stable security definer set search_path = '' as $$
  select praams_private.active_role();
$$;

create function praams_private.has_capability(p_permission text) returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(case
    when p_permission = 'staff.manage' then r = 'administrator'
    when p_permission = 'patients.create' and r in ('receptionist', 'administrator')
      or p_permission = 'patients.edit' and r in ('receptionist', 'healthcare_professional', 'administrator')
      or p_permission = 'records.add' and r = 'healthcare_professional'
      or p_permission = 'appointments.schedule' and r in ('receptionist', 'administrator')
      or p_permission = 'reports.generate' and r = 'administrator'
    then exists(
      select 1 from public.role_permissions g
      where g.role = r and g.permission = p_permission
    )
    else false
  end, false)
  from (select praams_private.active_role() as r) own_role;
$$;

create function praams_private.audit_read_allowed() returns boolean
language plpgsql volatile security definer set search_path = '' as $$
begin
  if praams_private.has_capability('reports.generate') then
    return true;
  end if;
  insert into public.audit_logs(user_id, action, target_entity)
    values((select id from public.profiles where id = auth.uid()), 'ACCESS_DENIED audit_logs.read', 'authorization');
  return false;
end;
$$;

revoke all on function praams_private.active_role(),
  praams_private.has_capability(text),
  praams_private.audit_read_allowed(),
  public.auth_role() from public, anon;
grant execute on function praams_private.active_role(),
  praams_private.has_capability(text),
  praams_private.audit_read_allowed(),
  public.auth_role() to authenticated;

-- Login throttling (5 consecutive failed attempts → 30-minute lockout)
create function public.is_login_locked(p_email text) returns timestamptz
language sql stable security definer set search_path = '' as $$
  select case when locked_until > now() then locked_until end
  from public.login_throttle
  where email = lower(p_email);
$$;

create function public.register_failed_login(p_email text) returns timestamptz
language plpgsql volatile security definer set search_path = '' as $$
declare
  v_attempts integer := 0;
begin
  insert into public.login_throttle (email, failed_attempts, locked_until)
  values (lower(p_email), 1, null)
  on conflict (email) do update
    set failed_attempts = case
          when public.login_throttle.locked_until is not null
               and public.login_throttle.locked_until <= now() then 1
          else public.login_throttle.failed_attempts + 1
        end,
        locked_until = null,
        updated_at = now();

  select failed_attempts into v_attempts
  from public.login_throttle
  where email = lower(p_email);

  if v_attempts >= 5 then
    update public.login_throttle
    set locked_until = now() + interval '30 minutes'
    where email = lower(p_email);
  end if;

  return (select locked_until from public.login_throttle where email = lower(p_email));
end;
$$;

create function public.reset_failed_logins(p_email text) returns void
language sql volatile security definer set search_path = '' as $$
  delete from public.login_throttle where email = lower(p_email);
$$;

-- Server-owned inactivity session tracking (30-minute idle expiry)
create function public.start_staff_session(p_user_id uuid, p_session_id uuid) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  if not exists(
    select 1 from public.profiles p
    join auth.sessions a on a.user_id = p.id
    where p.id = p_user_id and p.status = 'active' and a.id = p_session_id
  ) then
    return false;
  end if;
  insert into praams_private.staff_sessions(session_id, user_id)
    values(p_session_id, p_user_id)
    on conflict do nothing;
  return exists(
    select 1 from praams_private.staff_sessions
    where session_id = p_session_id
      and user_id = p_user_id
      and not revoked
      and last_active > clock_timestamp() - interval '30 minutes'
  );
end;
$$;

create function public.staff_session_state(p_user_id uuid, p_session_id uuid) returns jsonb
language sql volatile security definer set search_path = '' as $$
  select coalesce((
    select jsonb_build_object(
      'active', p.status = 'active' and not s.revoked and s.last_active > clock_timestamp() - interval '30 minutes',
      'remainingMs', greatest(0, extract(epoch from (s.last_active + interval '30 minutes' - clock_timestamp())) * 1000)::bigint,
      'sessionId', s.session_id
    )
    from praams_private.staff_sessions s
    join public.profiles p on p.id = s.user_id
    where s.session_id = p_session_id and s.user_id = p_user_id
  ), '{"active":false}'::jsonb);
$$;

create function public.touch_staff_session(p_user_id uuid, p_session_id uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  update praams_private.staff_sessions s
  set last_active = clock_timestamp()
  where s.session_id = p_session_id
    and s.user_id = p_user_id
    and not s.revoked
    and s.last_active > clock_timestamp() - interval '30 minutes'
    and exists(select 1 from public.profiles p where p.id = p_user_id and p.status = 'active');
  return public.staff_session_state(p_user_id, p_session_id);
end;
$$;

create function public.end_staff_session(p_user_id uuid, p_session_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare v_last timestamptz;
begin
  update praams_private.staff_sessions
  set revoked = true
  where session_id = p_session_id and user_id = p_user_id and not revoked
  returning last_active into v_last;
  if found then
    insert into public.audit_logs(user_id, action, target_entity)
    values(
      p_user_id,
      case
        when v_last <= clock_timestamp() - interval '30 minutes' then 'SESSION_IDLE_EXPIRED'
        else 'LOGOUT'
      end,
      'session'
    );
  end if;
end;
$$;

-- Staff provisioning ticket helpers (used by createStaff() and scripts/seed.ts)
create function public.prepare_staff_provisioning(
  p_email text,
  p_role public.user_role,
  p_actor_id uuid
) returns void
language plpgsql security definer set search_path = '' as $$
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

create function public.prepare_seed_staff_provisioning(
  p_email text,
  p_role public.user_role
) returns void
language plpgsql security definer set search_path = '' as $$
begin
  delete from praams_private.staff_provisioning_tickets
  where expires_at <= clock_timestamp() or email = lower(btrim(p_email));

  insert into praams_private.staff_provisioning_tickets (email, staff_role, created_by)
  values (lower(btrim(p_email)), p_role, null);
end;
$$;

create function public.clear_staff_provisioning(p_email text) returns void
language sql security definer set search_path = '' as $$
  delete from praams_private.staff_provisioning_tickets
  where email = lower(btrim(p_email));
$$;

revoke all on function
  public.is_login_locked(text),
  public.register_failed_login(text),
  public.reset_failed_logins(text),
  public.start_staff_session(uuid, uuid),
  public.staff_session_state(uuid, uuid),
  public.touch_staff_session(uuid, uuid),
  public.end_staff_session(uuid, uuid),
  public.prepare_staff_provisioning(text, public.user_role, uuid),
  public.prepare_seed_staff_provisioning(text, public.user_role),
  public.clear_staff_provisioning(text)
  from public, anon, authenticated;

grant execute on function
  public.is_login_locked(text),
  public.register_failed_login(text),
  public.reset_failed_logins(text),
  public.start_staff_session(uuid, uuid),
  public.staff_session_state(uuid, uuid),
  public.touch_staff_session(uuid, uuid),
  public.end_staff_session(uuid, uuid),
  public.prepare_staff_provisioning(text, public.user_role, uuid),
  public.prepare_seed_staff_provisioning(text, public.user_role),
  public.clear_staff_provisioning(text)
  to service_role;

-- Atomic pre-save duplicate patient check + tamper-proof confirmation receipt
create function public.register_patient_reviewed(p_fields jsonb, p_confirmation uuid default null)
returns jsonb
language plpgsql volatile security definer set search_path = '' as $$
declare
  v_actor uuid := auth.uid();
  v_session uuid;
  v_candidates uuid[];
  v_matches jsonb;
  v_token uuid;
  v_id uuid;
  v_name text := btrim(p_fields->>'fullName');
  v_dob date := (p_fields->>'dateOfBirth')::date;
begin
  if not praams_private.has_capability('patients.create') then
    raise insufficient_privilege using message = 'Insufficient permissions';
  end if;
  v_session := (auth.jwt()->>'session_id')::uuid;
  if v_name is null or length(v_name) not between 3 and 100 or v_dob is null
    or v_dob > (now() at time zone 'Africa/Addis_Ababa')::date
    or coalesce(p_fields->>'gender', '') not in ('male', 'female', 'other')
    or length(coalesce(p_fields->>'phone', '')) > 20
    or length(coalesce(p_fields->>'address', '')) > 200
    or length(coalesce(p_fields->>'emergencyContact', '')) > 120 then
    raise exception 'Invalid patient information';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(lower(v_name), 0));

  select coalesce(array_agg(id order by id), '{}'::uuid[]),
    coalesce(jsonb_agg(jsonb_build_object('id', id, 'patient_code', patient_code, 'full_name', full_name) order by id), '[]'::jsonb)
    into v_candidates, v_matches
  from public.patients
  where lower(full_name) = lower(v_name)
    and (date_of_birth = v_dob or (nullif(p_fields->>'phone', '') is not null and phone = p_fields->>'phone'));

  if cardinality(v_candidates) > 0 then
    delete from praams_private.registration_reviews
    where token = p_confirmation
      and user_id = v_actor
      and session_id = v_session
      and fields = p_fields
      and candidate_ids = v_candidates
      and expires_at > clock_timestamp()
    returning token into v_token;

    if not found then
      delete from praams_private.registration_reviews
      where user_id = v_actor and (expires_at <= clock_timestamp() or session_id = v_session);

      insert into praams_private.registration_reviews(session_id, user_id, fields, candidate_ids)
      values(v_session, v_actor, p_fields, v_candidates)
      returning token into v_token;

      return jsonb_build_object('status', 'duplicate-review', 'reviewToken', v_token, 'duplicates', v_matches);
    end if;
  end if;

  if not praams_private.has_capability('patients.create') then
    raise insufficient_privilege using message = 'Insufficient permissions';
  end if;

  insert into public.patients(full_name, date_of_birth, gender, phone, address, emergency_contact, registered_by)
  values(
    v_name,
    v_dob,
    p_fields->>'gender',
    nullif(p_fields->>'phone', ''),
    nullif(p_fields->>'address', ''),
    nullif(p_fields->>'emergencyContact', ''),
    v_actor
  )
  returning id into v_id;

  insert into public.audit_logs(user_id, action, target_entity, target_id)
  values(v_actor, 'INSERT_PATIENT', 'patients', v_id);

  return jsonb_build_object('status', 'saved', 'id', v_id);
end;
$$;

revoke all on function public.register_patient_reviewed(jsonb, uuid) from public, anon;
grant execute on function public.register_patient_reviewed(jsonb, uuid) to authenticated;

-- ----------------------------------------------------------------------------
-- 5. Trusted Auth User Provisioning Trigger
-- ----------------------------------------------------------------------------
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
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

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ----------------------------------------------------------------------------
-- 6. Hardened Row Level Security Policies
-- ----------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.patients enable row level security;
alter table public.medical_records enable row level security;
alter table public.appointments enable row level security;
alter table public.audit_logs enable row level security;
alter table public.login_throttle enable row level security;
alter table public.role_permissions enable row level security;

-- profiles
create policy profiles_active_read on public.profiles
  for select to authenticated
  using ((select praams_private.active_role()) is not null);

create policy profiles_active_admin_write on public.profiles
  for all to authenticated
  using ((select praams_private.has_capability('staff.manage')))
  with check ((select praams_private.has_capability('staff.manage')));

-- patients (no delete policy)
create policy patients_active_read on public.patients
  for select to authenticated
  using ((select praams_private.active_role()) is not null);

create policy patients_capability_insert on public.patients
  for insert to authenticated
  with check ((select praams_private.has_capability('patients.create')) and registered_by = auth.uid());

create policy patients_capability_update on public.patients
  for update to authenticated
  using ((select praams_private.has_capability('patients.edit')))
  with check ((select praams_private.has_capability('patients.edit')));

-- medical_records (append-only by healthcare_professional; no update/delete policy)
create policy medrec_active_read on public.medical_records
  for select to authenticated
  using ((select praams_private.active_role()) is not null);

create policy medrec_capability_insert on public.medical_records
  for insert to authenticated
  with check ((select praams_private.has_capability('records.add')) and author_id = auth.uid());

-- appointments
create policy appt_active_read on public.appointments
  for select to authenticated
  using ((select praams_private.active_role()) is not null);

create policy appt_capability_insert on public.appointments
  for insert to authenticated
  with check ((select praams_private.has_capability('appointments.schedule')) and scheduled_by = auth.uid());

create policy appt_capability_update on public.appointments
  for update to authenticated
  using ((select praams_private.has_capability('appointments.schedule')))
  with check ((select praams_private.has_capability('appointments.schedule')));

-- role_permissions
create policy rp_active_read on public.role_permissions
  for select to authenticated
  using ((select praams_private.active_role()) is not null);

create policy rp_active_admin on public.role_permissions
  for all to authenticated
  using ((select praams_private.has_capability('staff.manage')))
  with check ((select praams_private.has_capability('staff.manage')));

-- audit_logs (server-only writes; admin-only reads with ACCESS_DENIED logging)
revoke insert, update, delete on public.audit_logs from anon, authenticated;
create policy audit_active_admin_read on public.audit_logs
  for select to authenticated
  using ((select praams_private.audit_read_allowed()));

commit;
