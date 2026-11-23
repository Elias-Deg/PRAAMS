-- Live database authorization, trusted provisioning, server-held inactivity,
-- and atomic pre-insert duplicate review. Apply after the existing migrations.
begin;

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

create function praams_private.active_role() returns public.user_role
language sql stable security definer set search_path = '' as $$
  select p.role from public.profiles p
  join praams_private.staff_sessions s on s.user_id = p.id
  where p.id = auth.uid() and p.status = 'active' and not s.revoked
    and s.session_id::text = auth.jwt()->>'session_id'
    and s.last_active > now() - interval '30 minutes';
$$;

create or replace function public.auth_role() returns public.user_role
language sql stable security definer set search_path = '' as $$
  select praams_private.active_role();
$$;

create function praams_private.has_capability(p_permission text) returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(case
    when p_permission = 'staff.manage' then r = 'administrator'
    when p_permission = 'patients.create' and r in ('receptionist','administrator')
      or p_permission = 'patients.edit' and r in ('receptionist','healthcare_professional','administrator')
      or p_permission = 'records.add' and r = 'healthcare_professional'
      or p_permission = 'appointments.schedule' and r in ('receptionist','administrator')
      or p_permission = 'reports.generate' and r = 'administrator'
    then exists(select 1 from public.role_permissions g where g.role = r and g.permission = p_permission)
    else false end, false)
  from (select praams_private.active_role() as r) own_role;
$$;

create function public.start_staff_session(p_user_id uuid, p_session_id uuid) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  if not exists(select 1 from public.profiles p join auth.sessions a on a.user_id = p.id
    where p.id = p_user_id and p.status = 'active' and a.id = p_session_id) then return false; end if;
  insert into praams_private.staff_sessions(session_id, user_id) values(p_session_id, p_user_id)
    on conflict do nothing;
  return exists(select 1 from praams_private.staff_sessions where session_id = p_session_id
    and user_id = p_user_id and not revoked and last_active > clock_timestamp() - interval '30 minutes');
end;
$$;

create function public.staff_session_state(p_user_id uuid, p_session_id uuid) returns jsonb
language sql volatile security definer set search_path = '' as $$
  select coalesce((select jsonb_build_object('active', p.status = 'active' and not s.revoked
      and s.last_active > clock_timestamp() - interval '30 minutes',
      'remainingMs', greatest(0, extract(epoch from (s.last_active + interval '30 minutes' - clock_timestamp())) * 1000)::bigint,
      'sessionId', s.session_id)
    from praams_private.staff_sessions s join public.profiles p on p.id = s.user_id
    where s.session_id = p_session_id and s.user_id = p_user_id), '{"active":false}'::jsonb);
$$;

create function public.touch_staff_session(p_user_id uuid, p_session_id uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  -- Never recreate or revive an expired/revoked session, even with a valid JWT.
  update praams_private.staff_sessions s set last_active = clock_timestamp()
    where s.session_id = p_session_id and s.user_id = p_user_id and not s.revoked
      and s.last_active > clock_timestamp() - interval '30 minutes'
      and exists(select 1 from public.profiles p where p.id = p_user_id and p.status = 'active');
  return public.staff_session_state(p_user_id, p_session_id);
end;
$$;

create function public.end_staff_session(p_user_id uuid, p_session_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare v_last timestamptz;
begin
  update praams_private.staff_sessions set revoked = true where session_id = p_session_id
    and user_id = p_user_id and not revoked returning last_active into v_last;
  if found then
    insert into public.audit_logs(user_id,action,target_entity)
      values(p_user_id, case when v_last <= clock_timestamp() - interval '30 minutes'
        then 'SESSION_IDLE_EXPIRED' else 'LOGOUT' end, 'session');
  end if;
end;
$$;

-- Only trusted server-side code can establish/update session activity. Client
-- cookies, JWT refreshes, background reads and direct REST calls cannot renew it.
revoke all on function public.start_staff_session(uuid,uuid), public.staff_session_state(uuid,uuid),
  public.touch_staff_session(uuid,uuid), public.end_staff_session(uuid,uuid),
  public.is_login_locked(text), public.register_failed_login(text), public.reset_failed_logins(text)
  from public, anon, authenticated;
grant execute on function public.start_staff_session(uuid,uuid), public.staff_session_state(uuid,uuid),
  public.touch_staff_session(uuid,uuid), public.end_staff_session(uuid,uuid),
  public.is_login_locked(text), public.register_failed_login(text), public.reset_failed_logins(text) to service_role;

-- user_metadata is editable by users. app_metadata is set only by the trusted
-- Auth admin API after the application has authorized the administrator.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.raw_app_meta_data->>'praams_staff' is distinct from 'true'
    or coalesce(new.raw_app_meta_data->>'staff_role','') not in
      ('administrator','receptionist','healthcare_professional') then
    raise exception 'Staff accounts must be provisioned by an administrator';
  end if;
  insert into public.profiles(id,full_name,email,role)
    values(new.id, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email,'@',1)),
      new.email, (new.raw_app_meta_data->>'staff_role')::public.user_role);
  return new;
end;
$$;
revoke all on function public.handle_new_user() from public, anon, authenticated;

-- Replace permissive baseline policies; additional permissive policies would
-- otherwise be ORed with these and bypass the live capability check.
drop policy profiles_self_or_admin_select on public.profiles;
drop policy profiles_staff_read on public.profiles;
drop policy profiles_admin_write on public.profiles;
create policy profiles_active_read on public.profiles for select to authenticated
  using ((select praams_private.active_role()) is not null);
create policy profiles_active_admin_write on public.profiles for all to authenticated
  using ((select praams_private.has_capability('staff.manage')))
  with check ((select praams_private.has_capability('staff.manage')));

drop policy patients_select_staff on public.patients;
drop policy patients_insert_receptionist on public.patients;
drop policy patients_update_staff on public.patients;
create policy patients_active_read on public.patients for select to authenticated
  using ((select praams_private.active_role()) is not null);
create policy patients_capability_insert on public.patients for insert to authenticated
  with check ((select praams_private.has_capability('patients.create')) and registered_by = auth.uid());
create policy patients_capability_update on public.patients for update to authenticated
  using ((select praams_private.has_capability('patients.edit')))
  with check ((select praams_private.has_capability('patients.edit')));

drop policy medrec_select_staff on public.medical_records;
drop policy medrec_insert_hp on public.medical_records;
create policy medrec_active_read on public.medical_records for select to authenticated
  using ((select praams_private.active_role()) is not null);
create policy medrec_capability_insert on public.medical_records for insert to authenticated
  with check ((select praams_private.has_capability('records.add')) and author_id = auth.uid());

drop policy appt_select_staff on public.appointments;
drop policy appt_write_receptionist on public.appointments;
create policy appt_active_read on public.appointments for select to authenticated
  using ((select praams_private.active_role()) is not null);
create policy appt_capability_insert on public.appointments for insert to authenticated
  with check ((select praams_private.has_capability('appointments.schedule')) and scheduled_by = auth.uid());
create policy appt_capability_update on public.appointments for update to authenticated
  using ((select praams_private.has_capability('appointments.schedule')))
  with check ((select praams_private.has_capability('appointments.schedule')));

drop policy rp_select_staff on public.role_permissions;
drop policy rp_admin_all on public.role_permissions;
create policy rp_active_read on public.role_permissions for select to authenticated
  using ((select praams_private.active_role()) is not null);
create policy rp_active_admin on public.role_permissions for all to authenticated
  using ((select praams_private.has_capability('staff.manage')))
  with check ((select praams_private.has_capability('staff.manage')));

-- Audit writes are server-owned. A denied SELECT records a fixed, trusted event
-- once per statement through an uncorrelated subquery, not once per audit row.
drop policy audit_insert_all on public.audit_logs;
drop policy audit_select_admin on public.audit_logs;
revoke insert,update,delete on public.audit_logs from anon, authenticated;
create function praams_private.audit_read_allowed() returns boolean
language plpgsql volatile security definer set search_path = '' as $$
begin
  if praams_private.has_capability('reports.generate') then return true; end if;
  insert into public.audit_logs(user_id,action,target_entity)
    values((select id from public.profiles where id = auth.uid()), 'ACCESS_DENIED audit_logs.read','authorization');
  return false;
end;
$$;
create policy audit_active_admin_read on public.audit_logs for select to authenticated
  using ((select praams_private.audit_read_allowed()));

revoke all on function praams_private.active_role(), praams_private.has_capability(text),
  praams_private.audit_read_allowed(), public.auth_role() from public, anon;
grant execute on function praams_private.active_role(), praams_private.has_capability(text),
  praams_private.audit_read_allowed(), public.auth_role() to authenticated;

-- The review receipt is server-issued, one-use, session/user/details/candidate
-- bound. A forged Server Action state or boolean confirmation cannot replace it.
create function public.register_patient_reviewed(p_fields jsonb, p_confirmation uuid default null)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  v_actor uuid := auth.uid(); v_session uuid;
  v_candidates uuid[]; v_matches jsonb; v_token uuid; v_id uuid;
  v_name text := btrim(p_fields->>'fullName'); v_dob date := (p_fields->>'dateOfBirth')::date;
begin
  if not praams_private.has_capability('patients.create') then
    raise insufficient_privilege using message = 'Insufficient permissions';
  end if;
  v_session := (auth.jwt()->>'session_id')::uuid;
  if v_name is null or length(v_name) not between 3 and 100 or v_dob is null
    or v_dob > (now() at time zone 'Africa/Addis_Ababa')::date
    or coalesce(p_fields->>'gender','') not in ('male','female','other')
    or length(coalesce(p_fields->>'phone','')) > 20
    or length(coalesce(p_fields->>'address','')) > 200
    or length(coalesce(p_fields->>'emergencyContact','')) > 120 then
    raise exception 'Invalid patient information';
  end if;
  -- Serialize registrations of the same normalized name, including the first
  -- registration when no matching row yet exists.
  perform pg_advisory_xact_lock(hashtextextended(lower(v_name),0));
  select coalesce(array_agg(id order by id),'{}'::uuid[]),
    coalesce(jsonb_agg(jsonb_build_object('id',id,'patient_code',patient_code,'full_name',full_name) order by id),'[]'::jsonb)
    into v_candidates,v_matches from public.patients where lower(full_name) = lower(v_name)
      and (date_of_birth = v_dob or (nullif(p_fields->>'phone','') is not null and phone = p_fields->>'phone'));
  if cardinality(v_candidates) > 0 then
    delete from praams_private.registration_reviews where token = p_confirmation
      and user_id = v_actor and session_id = v_session and fields = p_fields
      and candidate_ids = v_candidates and expires_at > clock_timestamp() returning token into v_token;
    if not found then
      delete from praams_private.registration_reviews where user_id = v_actor
        and (expires_at <= clock_timestamp() or session_id = v_session);
      insert into praams_private.registration_reviews(session_id,user_id,fields,candidate_ids)
        values(v_session,v_actor,p_fields,v_candidates) returning token into v_token;
      return jsonb_build_object('status','duplicate-review','reviewToken',v_token,'duplicates',v_matches);
    end if;
  end if;
  -- Permission can have changed while waiting for the registration lock.
  if not praams_private.has_capability('patients.create') then
    raise insufficient_privilege using message = 'Insufficient permissions';
  end if;
  insert into public.patients(full_name,date_of_birth,gender,phone,address,emergency_contact,registered_by)
    values(v_name,v_dob,p_fields->>'gender',nullif(p_fields->>'phone',''),nullif(p_fields->>'address',''),
      nullif(p_fields->>'emergencyContact',''),v_actor) returning id into v_id;
  insert into public.audit_logs(user_id,action,target_entity,target_id) values(v_actor,'INSERT_PATIENT','patients',v_id);
  return jsonb_build_object('status','saved','id',v_id);
end;
$$;
revoke all on function public.register_patient_reviewed(jsonb,uuid) from public, anon;
grant execute on function public.register_patient_reviewed(jsonb,uuid) to authenticated;
commit;
