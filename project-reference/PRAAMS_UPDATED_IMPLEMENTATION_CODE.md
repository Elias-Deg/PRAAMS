# PRAAMS — Updated Implementation Code Extraction for Final Report

Extraction date: **2026-11-25 (EAT, UTC+03:00)**.
Scope: Source-only extraction of all implementation changes since the baseline report commit (`72ac881b8783d63c363e7b9d673fd8b2e25765f6`). No application code was modified, no tests or builds were run, and no runtime verification is claimed for the post-baseline changes.

---

## 1. Repository Revision and Changed-File Summary

| Field | Observed Value |
|---|---|
| Current Git branch | `main` |
| Current HEAD commit | `6c04e7ccfb81ba05ffb02ae435113e0b260d8d4a` (`final updates made to pass all tests`) |
| Baseline report commit | `72ac881b8783d63c363e7b9d673fd8b2e25765f6` (`updated look`) |
| Uncommitted changes in working tree | None (`git status --short` returned empty; working tree matches `HEAD`) |
| New SQL migration filename | `supabase/migrations/20261103000000_authorization_sessions_and_registration_review.sql` |

### Summary of the Six Implemented Fixes

1. **Database-level role-based permission enforcement (`TC-04`):** Replaced permissive baseline RLS policies on `profiles`, `patients`, `medical_records`, `appointments`, `role_permissions`, and `audit_logs` with policies backed by `praams_private.active_role()` and `praams_private.has_capability(text)` so live `role_permissions` revocations and role ceilings are enforced by PostgreSQL as well as application guards (`lib/permissions/data.ts`, `app/(app)/admin/reports/page.tsx`, `app/(app)/admin/reports/export/route.ts`).
2. **Pre-registration duplicate patient review (`TC-05`):** Replaced unconditional post-save `?dup=` flagging in `createPatient` with the `public.register_patient_reviewed(jsonb, uuid)` SQL RPC and a `duplicate-review` step in `PatientForm` that pauses before insertion, lists matches, and requires a one-use, session/user/fields/candidate-bound `reviewToken` to confirm distinctness.
3. **Unauthorized-access handling and security audit logging (`TC-14`):** Added `app/(app)/access-denied/page.tsx`, updated `requireAdministrator()`, `requirePermission()`, and the CSV export route to log `ACCESS_DENIED ...` and redirect/respond with 403, added `praams_private.audit_read_allowed()` to log denied `audit_logs` reads in SQL, revoked direct `audit_logs` writes from `anon`/`authenticated`, and added `writeAuthenticationAudit()` for login events and session termination audits (`LOGOUT` / `SESSION_IDLE_EXPIRED`).
4. **Server-backed automatic 30-minute inactivity logout (`TC-15`):** Replaced the client-writable `praams_last_active` cookie check with `praams_private.staff_sessions` and RPCs (`start_staff_session`, `staff_session_state`, `touch_staff_session`, `end_staff_session`), `/api/session`, `/api/session/logout`, updated `proxy.ts`, and an automatic client deadline timer + cross-tab `localStorage` sync in `IdleCookieWatcher`.
5. **Prevention of unauthorized Administrator role assignment:** Hardened `public.handle_new_user()` so account creation fails unless `raw_app_meta_data->>'praams_staff' = 'true'` and `staff_role` is valid (server-controlled `app_metadata` set by `createStaff` via GoTrue admin API rather than user-editable `user_metadata`).
6. **Prevention of direct REST API permission bypass:** Enforced `praams_private.active_role()` (requiring active profile, non-revoked session, matching JWT `session_id`, and non-expired 30-minute `last_active`), `praams_private.has_capability(...)`, actor-ID checks (`registered_by = auth.uid()`, `author_id = auth.uid()`, `scheduled_by = auth.uid()`), removed `FOR ALL` `DELETE` access on `appointments`, and revoked `PUBLIC`/`anon`/`authenticated` `EXECUTE` privileges on login-throttle, session, and `handle_new_user` functions.

### Modified and Newly Created Code/SQL Files (`72ac881` → `HEAD`)

**Modified application files (11):**
- `app/(app)/admin/reports/export/route.ts`
- `app/(app)/admin/reports/page.tsx`
- `components/idle-cookie-watcher.tsx`
- `components/patient-form.tsx`
- `lib/actions/auth.ts`
- `lib/actions/patients.ts`
- `lib/actions/staff.ts`
- `lib/audit.ts`
- `lib/auth/session.ts`
- `lib/permissions/data.ts`
- `lib/validation/patient.ts`
- `proxy.ts` *(12 modified files total)*

**Newly created application/SQL files (5):**
- `app/(app)/access-denied/page.tsx`
- `app/api/session/logout/route.ts`
- `app/api/session/route.ts`
- `lib/auth/activity.ts`
- `supabase/migrations/20261103000000_authorization_sessions_and_registration_review.sql`

*(Note: Commit `6c04e7c` also added academic/test-evidence files such as `PRAAMS_CODEBASE_HANDOVER.md`, `PRAAMS_IMPLEMENTATION_SOURCE_PACK.md`, diagram PNGs, DOCX/PDF artifacts, and `project-reference/testing-evidence/PRAAMS_TEST_RUN_20261102_2052_EAT/`.)*

---

## 2. Original 20-Listing Change Matrix

*Boundary note: The external Google Doc's exact original line boundaries are not stored in the repository; each original listing below is matched against `git diff 72ac881b8783d63c363e7b9d673fd8b2e25765f6 HEAD` and `PRAAMS_IMPLEMENTATION_SOURCE_PACK.md` (which captured commit `72ac881`).*

| Listing | Functionality | Status | Current Source Path & Line Range | Notes / Replacement |
|---|---|---|---|---|
| 01 | Authentication and account lockout | **UPDATED** | `lib/actions/auth.ts:1–142` | `signIn` / `signOut` updated with `writeAuthenticationAudit`, `start_staff_session`, `endSession`. Lockout SQL (`20260827000010_login_security.sql:1–79`) is unchanged, with `EXECUTE` revoked from `public, anon, authenticated` in `20261103000000...sql:107–113`. |
| 02 | Administrator and capability guards | **UPDATED** | `lib/auth/session.ts:1–65` | `requireAdministrator` and `requirePermission` now log `ACCESS_DENIED ...` and redirect to `/access-denied` (or `/login` if unauthenticated/inactive). |
| 03 | Session inactivity enforcement | **UPDATED** | `proxy.ts:1–60`, `lib/auth/activity.ts:1–36`, `components/idle-cookie-watcher.tsx:1–95`, `app/api/session/route.ts:1–23`, `app/api/session/logout/route.ts:1–12` | Cookie-based `praams_last_active` enforcement replaced by server-held `praams_private.staff_sessions` + RPCs + `/api/session*` + deadline timer. |
| 04 | Staff creation and role assignment | **UPDATED** | `lib/actions/staff.ts:39–118`, `supabase/migrations/20261103000000_authorization_sessions_and_registration_review.sql:117–131` | `createStaff` now writes `app_metadata: { praams_staff: true, staff_role: fields.role }` instead of `user_metadata.role`; `handle_new_user()` rejects signups without `praams_staff`. |
| 05 | Staff deletion | **UNCHANGED** | `lib/actions/staff.ts:264–314` | Function body `deleteStaff` is unchanged; lines shifted by +1 (`263–312` → `264–314`) due to `app_metadata` line in `createStaff`. |
| 06 | Role permission changes | **UNCHANGED** (mutation action) / **UPDATED** (enforcement) | Action: `lib/actions/permissions.ts:1–63` (UNCHANGED); Capability ceiling & DB RLS: `lib/permissions/data.ts:64–77` (**UPDATED**) and `20261103000000...sql:43–55,135–178` (**UPDATED**) | `toggleRolePermission` itself did not change; `can()` added role-ceiling checks and DB RLS now queries `praams_private.has_capability()`. |
| 07 | Patient duplicate detection | **REMOVED** (replaced) | Old inline scan in `lib/actions/patients.ts` removed; replaced by `20261103000000...sql:204–254` (`register_patient_reviewed`), `lib/actions/patients.ts:60–81`, `components/patient-form.tsx:53–74` | Pre-save duplicate review now runs inside an advisory-locked SQL transaction returning `duplicate-review` + `reviewToken`. |
| 08 | Patient creation | **UPDATED** | `lib/actions/patients.ts:29–87` (and `20261103000000...sql:204–254`) | `createPatient` calls `supabase.rpc("register_patient_reviewed", ...)` which atomically checks duplicates, inserts `patients`, and writes `INSERT_PATIENT` to `audit_logs`. |
| 09 | Patient search | **UNCHANGED** | `app/(app)/patients/page.tsx:30–72`, `app/api/patients/search/route.ts:10–32` | No changes since `72ac881`. |
| 10 | Medical-record creation | **UNCHANGED** | `lib/actions/patients.ts:161–223` | `addMedicalRecord` body is unchanged; lines shifted (`191–251` → `161–223`) due to shorter `createPatient` above it. |
| 11 | Medical-history retrieval | **UNCHANGED** | `app/(app)/patients/[id]/page.tsx:85–92,241–306` | No changes since `72ac881`. |
| 12 | Appointment-slot generation | **UNCHANGED** | `lib/constants.ts:40–53`, `app/api/appointments/slots/route.ts:12–57` | No changes since `72ac881`. |
| 13 | Appointment insertion | **UNCHANGED** | `lib/actions/appointments.ts:32–128` | `scheduleAppointment` unchanged in TS (DB RLS updated in `20261103000000...sql:166–167`). |
| 14 | Appointment uniqueness SQL indexes | **UNCHANGED** | `supabase/migrations/20260827000030_appointment_slots.sql:12–20` | No changes since `72ac881`. |
| 15 | Appointment rescheduling | **UNCHANGED** | `lib/actions/appointments.ts:132–207` | `rescheduleAppointment` unchanged in TS (DB RLS updated in `20261103000000...sql:168–170`). |
| 16 | Administrative reporting | **UPDATED** (page gate) / **UNCHANGED** (engine) | `app/(app)/admin/reports/page.tsx:22–41` (**UPDATED**); `lib/reports/data.ts:56–174` (**UNCHANGED**) | `ReportsPage` gate changed from `requireAdministrator()` to `requirePermission("reports.generate")`; `buildReport` is unchanged. |
| 17 | CSV generation | **UNCHANGED** | `lib/reports/data.ts:176–181` | `toCsv` unchanged since `72ac881`. |
| 18 | Administrative report export | **UPDATED** | `app/(app)/admin/reports/export/route.ts:1–41` | Gate changed from `profile.role !== "administrator"` to `!await can(profile.role, "reports.generate")` + `writeAuditLog(..., "ACCESS_DENIED reports.export", ...)`. |
| 19 | Audit logging | **UPDATED** | `lib/audit.ts:1–28` | Switched from RLS-scoped insert to `service_role` insert after validating active session; added `writeAuthenticationAudit`. |
| 20 | Role-specific navigation | **UNCHANGED** | `components/shell-nav.tsx:22–65`, `components/app-shell.tsx:34–35,85–110` | No changes since `72ac881`. |

---

## 3. Updated Authentication and Session Code

### `lib/actions/auth.ts` (lines 1–142)

```typescript
"use server";

import { redirect } from "next/navigation";

import { LOCKOUT_MAX_ATTEMPTS } from "@/lib/constants";
import { writeAuthenticationAudit } from "@/lib/audit";
import { endSession, getSessionIdentity } from "@/lib/auth/activity";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { formatLockoutUntil, LoginActionState, LoginFormSchema } from "@/lib/validation/auth";

function fallbackUnexpected(): LoginActionState {
  return {
    status: "rejected",
    message: "Something went wrong signing you in. Please try again.",
  };
}

export async function signIn(
  _prevState: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  const emailInput = String(formData.get("email") ?? "");
  const rawPassword = String(formData.get("password") ?? "");

  const parsed = LoginFormSchema.safeParse({ email: emailInput, password: rawPassword });
  if (!parsed.success) {
    const flat = parsed.error.flatten().fieldErrors;
    return {
      status: "field-error",
      values: { email: emailInput },
      fieldErrors: {
        email: flat.email?.[0],
        password: flat.password?.[0],
      },
    };
  }

  const email = parsed.data.email.toLowerCase();
  // NOTE: the password never leaves this scope except inside the Supabase
  // Auth request; it is never logged or echoed back (NFR-03).

  const admin = createSupabaseAdminClient();
  const { data: attemptedAccount } = await admin.from("profiles").select("id").eq("email", email).maybeSingle();

  // 1. Honor an active lockout before touching Auth (UC-01).
  const { data: lockedUntil, error: lockErr } = await admin.rpc("is_login_locked", {
    p_email: email,
  });
  if (lockErr) return fallbackUnexpected();
  if (lockedUntil) {
    await writeAuthenticationAudit("LOGIN_LOCKED", null, attemptedAccount?.id ?? null);
    return {
      status: "locked",
      values: { email },
      message: `This account is temporarily locked after too many failed attempts. You can try again after ${formatLockoutUntil(lockedUntil)}.`,
    };
  }

  // 2. Verify credentials through Supabase Auth (anon key; RLS-bound client).
  const supabase = await createSupabaseServerClient();
  const { error: signInError } = await supabase.auth.signInWithPassword({
    email,
    password: parsed.data.password,
  });

  if (signInError) {
    const { data: newLockUntil, error: throttleErr } = await admin.rpc("register_failed_login", {
      p_email: email,
    });
    if (throttleErr) return fallbackUnexpected();
    await writeAuthenticationAudit(newLockUntil ? "LOGIN_LOCKED" : "LOGIN_FAILED", null, attemptedAccount?.id ?? null);

    if (newLockUntil) {
      return {
        status: "locked",
        values: { email },
        message: `This account is now locked after ${LOCKOUT_MAX_ATTEMPTS} consecutive failed attempts. You can try again after ${formatLockoutUntil(newLockUntil)}.`,
      };
    }

    return {
      status: "rejected",
      values: { email },
      message: "Incorrect email or password. Please try again.",
    };
  }

  // 3. Success → reset the throttle counter and resolve the operator profile.
  const { error: resetErr } = await admin.rpc("reset_failed_logins", { p_email: email });
  if (resetErr) return fallbackUnexpected();

  const { data: userData } = await supabase.auth.getUser();
  const userId = userData.user?.id;
  if (!userId) return fallbackUnexpected();

  // A new session has no database access until the server registers it below.
  const { data: profile } = await admin
    .from("profiles")
    .select("status")
    .eq("id", userId)
    .maybeSingle();

  if (!profile || profile.status !== "active") {
    await writeAuthenticationAudit("INACTIVE_LOGIN_DENIED", profile ? userId : null, profile ? userId : null);
    await supabase.auth.signOut();
    return {
      status: "rejected",
      values: { email },
      message: "This account is deactivated. Please contact your administrator.",
    };
  }

  const identity = await getSessionIdentity(supabase);
  if (!identity) { await supabase.auth.signOut({ scope: "local" }); return fallbackUnexpected(); }
  const { data: started, error: startError } = await admin.rpc("start_staff_session", {
    p_user_id: identity.userId, p_session_id: identity.sessionId,
  });
  if (startError || started !== true) {
    await supabase.auth.signOut({ scope: "local" });
    return fallbackUnexpected();
  }
  try {
    await writeAuthenticationAudit("LOGIN_SUCCESS", userId, userId);
  } catch {
    await endSession(identity);
    await supabase.auth.signOut({ scope: "local" });
    return fallbackUnexpected();
  }

  // Auth cookies and server-owned inactivity state now identify the same session.
  redirect("/dashboard");
}

/** Signs the operator out of Supabase Auth and returns to the login screen. */
export async function signOut(): Promise<void> {
  const supabase = await createSupabaseServerClient();
  const identity = await getSessionIdentity(supabase);
  if (identity) await endSession(identity);
  await supabase.auth.signOut();
  redirect("/login");
}
```

**Explanation:** `signIn` checks email lockout before Auth (`is_login_locked`), logs `LOGIN_LOCKED`, `LOGIN_FAILED`, `INACTIVE_LOGIN_DENIED`, and `LOGIN_SUCCESS` via `writeAuthenticationAudit`, verifies active profile status via the admin client (necessary because RLS `profiles_active_read` requires an already-registered `staff_sessions` row), extracts the Auth `session_id` claim, registers the session in `praams_private.staff_sessions` via `start_staff_session`, and rolls back the session if login auditing throws. `signOut` marks the server session revoked via `endSession` (writing `LOGOUT` or `SESSION_IDLE_EXPIRED`) before signing out of Supabase Auth.

---

### `lib/auth/activity.ts` (lines 1–36)

```typescript
import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export interface SessionIdentity { userId: string; sessionId: string }
export interface SessionState { active: boolean; remainingMs?: number; sessionId?: string }

/** Decode claims only after Auth has validated this client's user/token. */
export async function getSessionIdentity(client: Pick<SupabaseClient, "auth">): Promise<SessionIdentity | null> {
  const { data: { user }, error } = await client.auth.getUser();
  if (error || !user) return null;
  const { data: { session } } = await client.auth.getSession();
  if (!session) return null;
  try {
    const claims = JSON.parse(Buffer.from(session.access_token.split(".")[1], "base64url").toString("utf8"));
    if (claims.sub !== user.id || typeof claims.session_id !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(claims.session_id)) return null;
    return { userId: user.id, sessionId: claims.session_id };
  } catch { return null; }
}

export async function getSessionState(identity: SessionIdentity, activity = false): Promise<SessionState> {
  const { data, error } = await createSupabaseAdminClient().rpc(
    activity ? "touch_staff_session" : "staff_session_state",
    { p_user_id: identity.userId, p_session_id: identity.sessionId },
  );
  if (error) throw new Error("Session status is unavailable.");
  return data as SessionState;
}

export async function endSession(identity: SessionIdentity): Promise<void> {
  const { error } = await createSupabaseAdminClient().rpc("end_staff_session", {
    p_user_id: identity.userId, p_session_id: identity.sessionId,
  });
  if (error) throw new Error("Session could not be ended.");
}
```

**Explanation:** `getSessionIdentity` validates the JWT with Auth (`getUser()`) first, then reads the access token's `session_id` UUID claim and ensures `claims.sub === user.id`. `getSessionState` queries `staff_session_state` (read-only) or `touch_staff_session` (when `activity = true`) via `service_role`. `endSession` invokes `end_staff_session`.

---

### `proxy.ts` (lines 1–60)

```typescript
import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { endSession, getSessionIdentity, getSessionState } from "@/lib/auth/activity";

const PUBLIC_PATHS = new Set(["/", "/login"]);

/** Refresh Auth cookies, then check the server-held session deadline. Reads,
 * polling and a user-editable cookie cannot renew the database session. */
export async function proxy(request: NextRequest): Promise<NextResponse> {
  let response = NextResponse.next({ request });
  const client = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const path = request.nextUrl.pathname;
  // These handlers must be able to inspect/revoke an already-expired session.
  if (path === "/api/session" || path === "/api/session/logout") return response;

  let authenticated = false;
  let expired = false;
  try {
    const identity = await getSessionIdentity(client);
    if (identity) {
      authenticated = (await getSessionState(identity)).active;
      expired = !authenticated;
      if (expired) {
        await endSession(identity);
        await client.auth.signOut({ scope: "local" });
      }
    }
  } catch {
    // Fail closed when session verification is unavailable; never renew here.
    authenticated = false;
  }

  function carryCookies(result: NextResponse): NextResponse {
    response.cookies.getAll().forEach((cookie) => result.cookies.set(cookie));
    if (expired) {
      request.cookies.getAll().filter(c => c.name.startsWith("sb-")).forEach(c => result.cookies.delete(c.name));
    }
    return result;
  }
  if (!authenticated && !PUBLIC_PATHS.has(path)) {
    if (path.startsWith("/api/")) return carryCookies(NextResponse.json({ error: "Session expired or authentication required." }, { status: 401 }));
    return carryCookies(NextResponse.redirect(new URL(expired ? "/login?reason=idle" : "/login", request.url)));
  }
  if (authenticated && path === "/login") return carryCookies(NextResponse.redirect(new URL("/dashboard", request.url)));
  if (path === "/") return carryCookies(NextResponse.redirect(new URL(authenticated ? "/dashboard" : "/login", request.url)));
  return carryCookies(response);
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml|woff2?)$).*)"],
};
```

**Explanation:** On every non-static request (except `/api/session` and `/api/session/logout`, which handle their own state/revocation), `proxy` validates the JWT and queries `staff_session_state` without renewing activity. If expired or revoked, it calls `endSession`, clears `sb-*` cookies, returns HTTP `401` JSON for `/api/*` paths, or redirects pages to `/login?reason=idle` (or `/login` when unauthenticated).

---

### `app/api/session/route.ts` (lines 1–23)

```typescript
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSessionIdentity, getSessionState } from "@/lib/auth/activity";

async function state(activity: boolean): Promise<NextResponse> {
  const identity = await getSessionIdentity(await createSupabaseServerClient());
  if (!identity) return NextResponse.json({ active: false }, { status: 401 });
  try {
    const session = await getSessionState(identity, activity);
    return NextResponse.json(session, { status: session.active ? 200 : 401, headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Session status unavailable." }, { status: 503 });
  }
}

/** Reads/polling do not count as activity. */
export async function GET(): Promise<NextResponse> { return state(false); }
export async function POST(request: NextRequest): Promise<NextResponse> {
  if (request.headers.get("origin") !== request.nextUrl.origin || request.headers.get("x-praams-activity") !== "1") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return state(true);
}
```

**Explanation:** `GET /api/session` checks `staff_session_state` read-only (`activity = false`). `POST /api/session` enforces same-origin (`origin === nextUrl.origin`) and the custom `x-praams-activity: 1` header before calling `touch_staff_session` (`activity = true`).

---

### `app/api/session/logout/route.ts` (lines 1–12)

```typescript
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { endSession, getSessionIdentity } from "@/lib/auth/activity";

export async function POST(request: NextRequest): Promise<NextResponse> {
  if (request.headers.get("origin") !== request.nextUrl.origin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const client = await createSupabaseServerClient();
  const identity = await getSessionIdentity(client);
  if (identity) await endSession(identity);
  await client.auth.signOut({ scope: "local" });
  return NextResponse.json({ active: false }, { headers: { "Cache-Control": "no-store" } });
}
```

**Explanation:** Same-origin `POST /api/session/logout` endpoint called by `IdleCookieWatcher` when the 30-minute deadline expires on an untouched page. It calls `endSession` (recording `SESSION_IDLE_EXPIRED` or `LOGOUT` in `audit_logs`) and clears local Auth cookies.

---

### `components/idle-cookie-watcher.tsx` (lines 1–95)

```typescript
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { INACTIVITY_TIMEOUT_MS } from "@/lib/constants";

const CHANNEL = "praams-session-activity";

/** Keeps the existing root-layout component, but no longer trusts an activity
 * cookie. Only genuine input schedules activity writes; polling is read-only. */
export function IdleCookieWatcher(): null {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname === "/login" || pathname === "/") return;
    let disposed = false, leaving = false, sessionId = "", lastSent = 0;
    let expiresAt = Date.now() + INACTIVITY_TIMEOUT_MS;
    let deadlineTimer: ReturnType<typeof setTimeout> | undefined;
    let activityTimer: ReturnType<typeof setTimeout> | undefined;
    const controller = new AbortController();

    const publish = (value: object): void => {
      try { localStorage.setItem(CHANNEL, JSON.stringify(value)); } catch { /* Storage may be disabled. */ }
    };
    const expire = async (): Promise<void> => {
      if (disposed || leaving) return;
      leaving = true;
      publish({ sessionId, expired: true });
      try {
        await fetch("/api/session/logout", { method: "POST", credentials: "same-origin",
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(5_000)]) });
      } catch { /* Server-side expiry already blocks access, including offline. */ }
      if (!disposed) window.location.replace("/login?reason=idle");
    };
    const check = async (activity = false): Promise<void> => {
      if (disposed || leaving) return;
      try {
        const response = await fetch("/api/session", {
          method: activity ? "POST" : "GET", cache: "no-store", credentials: "same-origin",
          headers: activity ? { "x-praams-activity": "1" } : undefined,
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(5_000)]),
        });
        if (disposed) return;
        if (response.status === 401) { await expire(); return; }
        if (!response.ok) throw new Error("Session status unavailable");
        const state = await response.json() as { active: boolean; remainingMs: number; sessionId: string };
        if (disposed) return;
        if (!state.active || !Number.isFinite(state.remainingMs) || state.remainingMs <= 0) { await expire(); return; }
        sessionId = state.sessionId;
        expiresAt = Date.now() + state.remainingMs;
        clearTimeout(deadlineTimer);
        // Recheck the server at the deadline: another tab may have been active.
        deadlineTimer = setTimeout(() => { void check(); }, state.remainingMs);
        if (activity) publish({ sessionId, activity: true });
      } catch {
        if (!disposed) {
          clearTimeout(deadlineTimer);
          if (expiresAt > 0 && Date.now() >= expiresAt) { await expire(); return; }
          deadlineTimer = setTimeout(() => { void check(); }, 5_000);
        }
      }
    };
    const activity = (event: Event): void => {
      if (!event.isTrusted || leaving || disposed || activityTimer !== undefined) return;
      // A trailing write reports coalesced real input; no periodic heartbeat
      // writes activity or counts background polling as a user interaction.
      activityTimer = setTimeout(() => {
        activityTimer = undefined;
        lastSent = Date.now();
        void check(true);
      }, Math.max(0, 15_000 - (Date.now() - lastSent)));
    };
    const visible = (): void => { if (document.visibilityState === "visible") void check(); };
    const focus = (): void => { void check(); };
    const storage = (event: StorageEvent): void => { if (event.key === CHANNEL) void check(); };
    const events = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart"] as const;
    events.forEach(event => window.addEventListener(event, activity, { passive: true }));
    document.addEventListener("visibilitychange", visible);
    window.addEventListener("focus", focus);
    window.addEventListener("storage", storage);
    const statusPoll = setInterval(() => { if (document.visibilityState === "visible") void check(); }, 60_000);
    void check();
    return () => {
      disposed = true;
      controller.abort();
      clearTimeout(deadlineTimer);
      clearTimeout(activityTimer);
      clearInterval(statusPoll);
      events.forEach(event => window.removeEventListener(event, activity));
      document.removeEventListener("visibilitychange", visible);
      window.removeEventListener("focus", focus);
      window.removeEventListener("storage", storage);
    };
  }, [pathname]);
  return null;
}
```

**Explanation:** Mounted in `app/layout.tsx`, `IdleCookieWatcher` skips `/login` and `/`. On protected routes, it runs an initial read-only `GET /api/session`, schedules `deadlineTimer` for `state.remainingMs` (default 30 min), polls every 60s while visible, and listens for `visibilitychange`, `focus`, and cross-tab `storage` events. Only trusted user input events (`event.isTrusted` on pointer/key/wheel/touch, throttled to 15s) issue `POST /api/session` with `x-praams-activity: 1`. When the server returns `401` or `remainingMs <= 0` (or the local deadline elapses offline), `expire()` notifies other tabs via `localStorage`, calls `POST /api/session/logout`, and redirects via `window.location.replace("/login?reason=idle")`.

### Execution Sequence: Login to Inactivity Logout

1. Operator submits email/password on `/login` → `signIn` (`lib/actions/auth.ts`) checks `is_login_locked`, calls `supabase.auth.signInWithPassword`, resets throttle (`reset_failed_logins`), verifies `profiles.status === "active"`, extracts `{ userId, sessionId }`, inserts `praams_private.staff_sessions` via `start_staff_session`, writes `LOGIN_SUCCESS`, and redirects to `/dashboard`.
2. On page load, `IdleCookieWatcher` calls `GET /api/session` → `staff_session_state` returns `{ active: true, remainingMs, sessionId }` and arms `deadlineTimer`.
3. Trusted user interactions (`pointerdown`, `pointermove`, `keydown`, `wheel`, `touchstart`) coalesce up to once per 15s into `POST /api/session` (`x-praams-activity: 1`), calling `touch_staff_session` to bump `last_active = clock_timestamp()`.
4. If the tab stays idle for 30 minutes:
   - **Open tab:** `deadlineTimer` fires → `GET /api/session` sees `last_active <= clock_timestamp() - interval '30 minutes'` → returns `401` → `expire()` calls `POST /api/session/logout` (`end_staff_session` marks `revoked = true` and logs `SESSION_IDLE_EXPIRED`) and redirects to `/login?reason=idle`.
   - **Navigation or API request:** `proxy.ts` calls `getSessionState(identity)` → `active` is `false` → calls `endSession`, signs out locally, deletes `sb-*` cookies, and returns `401` (for `/api/*`) or redirects to `/login?reason=idle`.
   - **Direct Supabase REST/Data API call:** PostgreSQL `praams_private.active_role()` checks `s.last_active > now() - interval '30 minutes'` and `not s.revoked`, returning `NULL` and denying access.

---

## 4. Updated Role-Based Permission Code

### `lib/auth/session.ts` (lines 1–65)

```typescript
import { cache } from "react";
import { redirect } from "next/navigation";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ProfileRow } from "@/types/database";
import { writeAuditLog } from "@/lib/audit";

/**
 * Resolves the signed-in operator's profile row inside a single render pass.
 * Cached per request so layouts/pages/actions can call freely without extra
 * round-trips. Uses getUser() — the JWT is validated with the Auth server —
 * then reads `profiles` through RLS (self-read policy). Authorization checks
 * built on this run server-side, satisfying §7's requirement that roles are
 * enforced beyond hiding UI elements.
 */
export const getCurrentProfile = cache(async (): Promise<ProfileRow | null> => {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getUser();
  const userId = data.user?.id;
  if (!userId) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();

  return (profile as unknown as ProfileRow) ?? null;
});

/**
 * Server-side gate for administrator-only routes and actions (UC-02, UC-03).
 * Safe against direct POSTs to Server Actions — caller must hold an active
 * administrator profile or navigation lands on /access-denied. Used together
 * with RLS, which stays the true enforcement boundary underneath.
 */
export async function requireAdministrator(): Promise<ProfileRow> {
  const profile = await getCurrentProfile();
  if (!profile || profile.status !== "active") redirect("/login");
  if (profile.role !== "administrator") {
    await writeAuditLog(profile.id, "ACCESS_DENIED administrator", "authorization", null);
    redirect("/access-denied");
  }
  return profile;
}

/**
 * Generalized capability gate (UC-03 doctrine): caller must be an active
 * staff member whose role holds the capability grant. Applies the same
 * redirect-on-failure posture as requireAdministrator; reads the live
 * role_permissions matrix so toggles take effect immediately.
 */
export async function requirePermission(permission: string): Promise<ProfileRow> {
  const profile = await getCurrentProfile();
  if (!profile || profile.status !== "active") {
    redirect("/login");
  }
  const { can } = await import("@/lib/permissions/data");
  const allowed = await can(profile.role, permission);
  if (!allowed) {
    await writeAuditLog(profile.id, `ACCESS_DENIED ${permission}`, "authorization", null);
    redirect("/access-denied");
  }
  return profile;
}
```

**Explanation:** `getCurrentProfile` validates the Auth user and reads `profiles` under RLS (which itself requires an active session via `praams_private.active_role()`). `requireAdministrator` and `requirePermission` redirect missing/inactive profiles to `/login`, and for active unauthorized roles write an `ACCESS_DENIED ...` audit entry and redirect to `/access-denied`.

---

### `lib/permissions/data.ts` (lines 1–79)

```typescript
import { cache } from "react";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { UserRole } from "@/types/database";

/**
 * UC-03 capability catalogue.
 *
 * Toggleable grants narrow the effective capabilities of a role beneath the
 * Postgres RLS baseline (they can never widen it — the database remains the
 * final authority). `staff.manage` is deliberately fixed: administrators must
 * always retain control of accounts, otherwise the permissions screen itself
 * could become unreachable.
 */

export const TOGGLEABLE_PERMISSIONS = [
  "patients.create",
  "patients.edit",
  "records.add",
  "appointments.schedule",
  "reports.generate",
] as const;

export type ToggleablePermission = (typeof TOGGLEABLE_PERMISSIONS)[number];

export const PERMISSION_LABELS: Record<string, string> = {
  "patients.create": "Register new patients",
  "patients.edit": "Edit patient information",
  "records.add": "Add medical record entries",
  "appointments.schedule": "Schedule / cancel appointments",
  "reports.generate": "Generate administrative reports",
  "staff.manage": "Manage staff accounts",
};

const ROLES: UserRole[] = ["receptionist", "healthcare_professional", "administrator"];

/**
 * Per-request cached view of the granted matrix: role → set of permissions.
 * Missing rows mean "not granted". Defaults drift toward fail-closed.
 */
export const getGrantedMatrix = cache(
  async (): Promise<Record<UserRole, Set<string>>> => {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.from("role_permissions").select("role, permission");

    const matrix: Record<UserRole, Set<string>> = {
      receptionist: new Set<string>(),
      healthcare_professional: new Set<string>(),
      administrator: new Set<string>(),
    };
    for (const row of (data ?? []) as { role: UserRole; permission: string }[]) {
      matrix[row.role].add(row.permission);
    }
    // Fixed built-in rule.
    ROLES.forEach((r) =>
      r === "administrator"
        ? matrix[r].add("staff.manage")
        : matrix[r].delete("staff.manage"),
    );
    return matrix;
  },
);

export async function can(role: UserRole, permission: string): Promise<boolean> {
  if (permission === "staff.manage") return role === "administrator";
  // Match the database's role ceiling: grants can narrow, never widen it.
  const ceilings: Record<string, readonly UserRole[]> = {
    "patients.create": ["receptionist", "administrator"],
    "patients.edit": ROLES,
    "records.add": ["healthcare_professional"],
    "appointments.schedule": ["receptionist", "administrator"],
    "reports.generate": ["administrator"],
  };
  if (!ceilings[permission]?.includes(role)) return false;
  const matrix = await getGrantedMatrix();
  return matrix[role].has(permission);
}

export const ALL_ROLES = ROLES;
```

**Explanation:** `can()` now mirrors `praams_private.has_capability()` by enforcing role ceilings in application code (`records.add` restricted to `healthcare_professional`, `reports.generate` restricted to `administrator`, `patients.create` & `appointments.schedule` restricted to `receptionist`/`administrator`, `patients.edit` allowed for all three, `staff.manage` fixed to `administrator`), then checking the live `role_permissions` grant set.

---

### `lib/actions/staff.ts` — Trusted Staff Provisioning (`createStaff`, lines 39–118)

```typescript
export async function createStaff(
  _prevState: StaffActionState,
  formData: FormData,
): Promise<StaffActionState> {
  const actor = await requireAdministrator();

  const rawValues = {
    fullName: String(formData.get("fullName") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    role: String(formData.get("role") ?? ""),
    password: String(formData.get("password") ?? ""),
  };

  const parsed = StaffCreateSchema.safeParse(rawValues);
  if (!parsed.success) {
    return {
      status: "field-error",
      values: rawValues,
      fieldErrors: fieldErrorsOf(parsed.error),
    };
  }
  const fields = parsed.data;

  const supabase = await createSupabaseServerClient();
  const admin = createSupabaseAdminClient();

  // Duplicate identity guard — clear messaging beats a buried Auth error.
  const { data: existing } = await supabase
    .from("profiles")
    .select("id")
    .eq("email", fields.email)
    .maybeSingle();
  if (existing) {
    return {
      status: "failed",
      values: rawValues,
      message: "An account with this email already exists.",
    };
  }

  const { data: created, error: createErr } = await admin.auth.admin.createUser({
    email: fields.email,
    password: fields.password,
    email_confirm: true,
    user_metadata: { full_name: fields.fullName },
    app_metadata: { praams_staff: true, staff_role: fields.role },
  });

  if (createErr || !created.user) {
    return {
      status: "failed",
      values: rawValues,
      message: "Could not create the account. Please try again.",
    };
  }

  // The handle_new_user trigger built the base row; upsert fills phone and
  // acts as a belt-and-braces backstop for every field.
  const { error: profileErr } = await admin.from("profiles").upsert({
    id: created.user.id,
    full_name: fields.fullName,
    email: fields.email,
    role: fields.role,
    phone: fields.phone ?? null,
    status: "active",
  }, { onConflict: "id" });
  if (profileErr) {
    return {
      status: "failed",
      values: rawValues,
      message: "Account created but the profile could not be finalized. Contact IT support.",
    };
  }

  await writeAudit(actor.id, "CREATE_STAFF", created.user.id);

  revalidatePath("/admin/staff");
  redirect("/admin/staff?notice=created");
}
```

**Explanation:** `createStaff` requires an active administrator (`requireAdministrator()`), validates inputs with `StaffCreateSchema`, checks for duplicate email, and calls `admin.auth.admin.createUser` setting `app_metadata: { praams_staff: true, staff_role: fields.role }` (which only `service_role` can set, preventing users from escalating roles via public `user_metadata`). *Note from source inspection:* `scripts/seed.ts` (lines 86–91) has not yet been updated to pass `app_metadata` alongside `user_metadata`.

### How Application Checks and PostgreSQL RLS Work Together

1. **Request & Session Layer (`proxy.ts`, `lib/auth/activity.ts`):** Every navigation checks a valid Auth JWT and active, unrevoked, non-idle `praams_private.staff_sessions` row.
2. **Application Guards (`lib/auth/session.ts`, `lib/permissions/data.ts`):** Server Components, Server Actions, and Route Handlers call `requireAdministrator()`, `requirePermission()`, or `can()`, which enforce active `profiles.status`, role ceilings, and the live `role_permissions` table, redirecting denied UI requests to `/access-denied` (or returning `403` JSON on export) and writing `ACCESS_DENIED` audits.
3. **Database RLS Floor (`20261103000000...sql`):** Even if an authenticated client bypasses Next.js and queries Supabase PostgREST directly, PostgreSQL evaluates `praams_private.active_role()` and `praams_private.has_capability()`. Inactive accounts, expired/revoked sessions, missing `role_permissions` grants, spoofed `registered_by`/`author_id`/`scheduled_by` IDs, and direct `audit_logs` inserts/unauthorized reads are all rejected at the database boundary.

---

## 5. New SQL Migration Excerpts

**File:** `supabase/migrations/20261103000000_authorization_sessions_and_registration_review.sql` (lines 1–255).

> **Deployment status:** There is **no evidence in the repository** that this migration has been executed against a database or verified in a test run; the recorded test run (`PRAAMS_TEST_RUN_20261102_2052_EAT`) predates this migration and ran against the five earlier migrations.

### 5.1 Private Schema, Session Tables, Role/Capability Functions, and Session RPCs (lines 1–113)

```sql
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
```

### 5.2 Trusted Provisioning, RLS Policy Replacements, Audit Hardening, and Duplicate Review RPC (lines 115–255)

```sql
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
```

### Purpose of Each SQL Construct
- **`praams_private` schema & tables (`staff_sessions`, `registration_reviews`):** RLS enabled with zero grants to `public`/`anon`/`authenticated`; accessible only via `SECURITY DEFINER` functions or `service_role`. `staff_sessions` links to `auth.sessions(id)` and `profiles(id)` (`ON DELETE CASCADE`); `registration_reviews` expires after 10 minutes.
- **`praams_private.active_role()` & `public.auth_role()`:** Returns the caller's role only if `profiles.status = 'active'`, `staff_sessions.revoked = false`, JWT `session_id` matches, and `last_active` is within 30 minutes.
- **`praams_private.has_capability(p_permission)`:** Enforces fixed `staff.manage` for admin, role ceilings per permission, and membership in `public.role_permissions`.
- **`start_staff_session`, `staff_session_state`, `touch_staff_session`, `end_staff_session`:** Server-only session lifecycle RPCs (`EXECUTE` granted only to `service_role`, revoked from `public`, `anon`, `authenticated`, along with the login-throttle RPCs). `touch_staff_session` refuses to revive expired/revoked rows. `end_staff_session` writes `SESSION_IDLE_EXPIRED` or `LOGOUT` into `audit_logs`.
- **`public.handle_new_user()` trigger function:** Rejects any `auth.users` insert unless `raw_app_meta_data->>'praams_staff' = 'true'` and `staff_role` is one of the three valid roles, blocking public signup privilege escalation (`DEF-013`).
- **Replaced RLS policies (`profiles_*`, `patients_*`, `medrec_*`, `appt_*`, `rp_*`):** Drops all permissive baseline policies so Postgres cannot `OR` them with the new policies. Every read requires `active_role() is not null`; every write requires `has_capability(...)` and binds `registered_by = auth.uid()`, `author_id = auth.uid()`, and `scheduled_by = auth.uid()`. Note also that `appointments` replaces `FOR ALL` with explicit `INSERT` and `UPDATE` policies (eliminating client-side `DELETE`).
- **`audit_logs` hardening (`praams_private.audit_read_allowed()`, `audit_active_admin_read`):** Revokes `INSERT`/`UPDATE`/`DELETE` from `anon` and `authenticated`; `SELECT` checks `has_capability('reports.generate')`, and on failure logs one `ACCESS_DENIED audit_logs.read` row per statement (via uncorrelated subquery evaluation) before returning `false`.
- **`public.register_patient_reviewed(p_fields, p_confirmation)`:** Acquires an advisory transaction lock on `lower(v_name)`, queries matching `full_name` + (`date_of_birth` or non-empty `phone`), issues a one-use `registration_reviews` token if unconfirmed matches exist, or atomically inserts the patient (assigning `patient_code` via `patient_code_seq` default) and `INSERT_PATIENT` audit log once confirmed.

---

## 6. Updated Patient Registration Code

### `lib/validation/patient.ts` (lines 18–57)

```typescript
export const PatientFieldsSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, { error: "Enter the full name (at least 3 characters)." })
    .max(100, { error: "Name must be 100 characters or fewer." }),
  dateOfBirth: dobRule,
  gender: z.enum(GENDERS, { error: "Choose a gender." }),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()\-]{7,20}$/, {
      error: "Phone looks invalid — digits, spaces, dashes, parentheses, optional +.",
    })
    .optional()
    .or(z.literal("").transform(() => undefined)),
  address: z.string().trim().max(200, { error: "Keep the address under 200 characters." })
    .optional().or(z.literal("").transform(() => undefined)),
  emergencyContact: z
    .string()
    .trim()
    .max(120, { error: "Keep the emergency contact under 120 characters." })
    .optional()
    .or(z.literal("").transform(() => undefined)),
});

/** Demographics editable after registration — identical surface, kept separate
 * semantically so UC-05 can drift without touching UC-04 rules. */
export const PatientUpdateSchema = PatientFieldsSchema;

export const PatientIdSchema = z.uuid({ error: "Invalid patient reference." });

export interface PatientActionState {
  status: "idle" | "field-error" | "failed" | "saved" | "duplicate-review";
  values?: Record<string, string>;
  fieldErrors?: Record<string, string>;
  message?: string;
  reviewToken?: string;
  duplicates?: { id: string; patient_code: string; full_name: string }[];
}
```

### `lib/actions/patients.ts` (lines 1–87)

```typescript
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { writeAuditLog } from "@/lib/audit";
import { requirePermission } from "@/lib/auth/session";
import {
  MedicalRecordSchema,
  PatientActionState,
  PatientFieldsSchema,
  PatientIdSchema,
} from "@/lib/validation/patient";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function fieldErrorsOf(error: unknown): Record<string, string> {
  const flat =
    (error as {
      flatten?: () => { fieldErrors?: Record<string, string[] | undefined> };
    }).flatten?.().fieldErrors ?? {};
  const out: Record<string, string> = {};
  Object.entries(flat).forEach(([key, messages]) => {
    const message = messages?.[0];
    if (message) out[key] = message;
  });
  return out;
}

/**
 * UC-04 · FR-06/FR-07 — database transaction checks duplicates before insert.
 * Confirmation requires a one-use receipt bound to this session and details.
 */
export async function createPatient(
  _prevState: PatientActionState,
  formData: FormData,
): Promise<PatientActionState> {
  await requirePermission("patients.create");

  const rawValues = {
    fullName: String(formData.get("fullName") ?? ""),
    dateOfBirth: String(formData.get("dateOfBirth") ?? ""),
    gender: String(formData.get("gender") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    address: String(formData.get("address") ?? ""),
    emergencyContact: String(formData.get("emergencyContact") ?? ""),
  };

  const parsed = PatientFieldsSchema.safeParse(rawValues);
  if (!parsed.success) {
    return {
      status: "field-error",
      values: rawValues,
      fieldErrors: fieldErrorsOf(parsed.error),
    };
  }
  const fields = parsed.data;

  const supabase = await createSupabaseServerClient();

  const submittedToken = String(formData.get("reviewToken") ?? "");
  const confirmation = formData.get("intent") === "confirm-distinct" &&
    PatientIdSchema.safeParse(submittedToken).success ? submittedToken : null;
  const { data, error } = await supabase.rpc("register_patient_reviewed", {
    p_fields: fields, p_confirmation: confirmation,
  });
  const result = data as { status: string; id?: string; reviewToken?: string;
    duplicates?: { id: string; patient_code: string; full_name: string }[] } | null;
  if (error || !result) {
    return {
      status: "failed",
      values: rawValues,
      message: "Could not register the patient. Please try again.",
    };
  }

  if (result.status === "duplicate-review") {
    return { status: "duplicate-review", values: rawValues,
      message: "Possible duplicate patients found. Review these records before registering another patient.",
      reviewToken: result.reviewToken, duplicates: result.duplicates };
  }
  if (result.status !== "saved" || !result.id) return { status: "failed", values: rawValues, message: "Patient registration could not be completed." };

  // The RPC commits the patient and its audit event atomically.

  revalidatePath("/patients");
  redirect(`/patients/${result.id}?notice=created`);
}
```

### `components/patient-form.tsx` (lines 40–75 and 200–217)

```tsx
export function PatientForm({
  mode,
  patientId,
  initial,
}: {
  mode: "create" | "edit";
  patientId?: string;
  initial?: PatientFormInitial;
}): React.ReactElement {
  const [state, formAction, pending] = useActionState(
    mode === "create" ? createPatient : updatePatient,
    INITIAL_STATE,
  );
  const [reviewDismissed, setReviewDismissed] = useState(false);
  const reviewing = mode === "create" && state.status === "duplicate-review" && !reviewDismissed;

  return (
    <form action={formAction} onSubmit={() => setReviewDismissed(false)} className="space-y-5" noValidate>
      {mode === "edit" && <input type="hidden" name="id" value={patientId} />}
      {reviewing && <input type="hidden" name="reviewToken" value={state.reviewToken} />}

      {reviewing && (
        <section aria-label="Review possible duplicate patients" className="rounded-2xl border-l-4 border-accent bg-navy-tint p-4">
          <h2 className="font-bold text-gray-900">Review possible duplicates before saving</h2>
          <ul className="mt-3 space-y-2">
            {state.duplicates?.map((patient) => (
              <li key={patient.id}><Link className="font-semibold text-navy underline" href={`/patients/${patient.id}`}>
                Open {patient.full_name} ({patient.patient_code})
              </Link></li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-gray-600">No new record has been created. Open an existing record, edit the details, or confirm below that this is a different patient.</p>
          <button type="button" disabled={pending} onClick={() => setReviewDismissed(true)} className="mt-3 font-semibold text-navy underline">Return to editing</button>
        </section>
      )}
```

```tsx
      <button
        type="submit"
        name="intent"
        value={reviewing ? "confirm-distinct" : "save"}
        disabled={pending}
        className="w-full rounded-full bg-accent py-3.5 text-center font-display text-sm font-bold text-white shadow-pop transition-all hover:-translate-y-0.5 hover:bg-navy-light hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98] sm:w-auto sm:min-w-[160px]"
      >
        {pending
          ? mode === "create"
            ? "Registering…"
            : "Saving…"
          : mode === "create"
            ? reviewing ? "Confirm this is a different patient" : "Register patient"
            : "Save changes"}
      </button>
    </form>
  );
}
```

**How the revised workflow differs from the old implementation:**
- **Old (`72ac881`):** `createPatient` queried `patients` for matches, unconditionally inserted the new patient row regardless of matches, logged `INSERT_PATIENT` in a separate query, and redirected to `/patients/[id]?notice=created&dup=<ids>`, showing an amber warning only *after* saving.
- **New (`6c04e7c`):** `createPatient` passes validated `fields` and any `reviewToken` (when `intent === "confirm-distinct"`) to `register_patient_reviewed`. Under an advisory transaction lock on `lower(full_name)`, PostgreSQL scans for matching `full_name` + (`date_of_birth` or non-empty `phone`). If matches exist and no valid unconsumed `reviewToken` is supplied, **no row is inserted**; instead, a 10-minute, session-, user-, fields-, and `candidate_ids`-bound receipt token is stored in `praams_private.registration_reviews` and returned to `PatientForm`, which displays links to the matching patients and changes the submit button to `"Confirm this is a different patient"`. Only on confirmed resubmission (with identical fields, same user/session, and matching candidate set) does the RPC consume the token, insert the patient (with `patient_code` generated by `patient_code_seq`), and atomically write `INSERT_PATIENT` to `audit_logs`.

---

## 7. Updated Access-Denied and Audit Logging Code

### `lib/audit.ts` (lines 1–28)

```typescript
import "server-only";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSessionIdentity, getSessionState } from "@/lib/auth/activity";

/** No public action/route accepts arbitrary audit payloads. */
export async function writeAuditLog(userId: string, action: string, targetEntity: string, targetId: string | null): Promise<void> {
  const identity = await getSessionIdentity(await createSupabaseServerClient());
  if (!identity || identity.userId !== userId || !(await getSessionState(identity)).active) {
    throw new Error("An active staff session is required.");
  }
  const { error } = await createSupabaseAdminClient().from("audit_logs").insert({
    user_id: identity.userId, action, target_entity: targetEntity, target_id: targetId,
  });
  if (error) throw new Error("The audit event could not be recorded.");
}

/** Failed login actors are unknown, not the account whose email was entered.
 * Never log emails, passwords or tokens. Called only by trusted server code. */
export async function writeAuthenticationAudit(
  action: "LOGIN_SUCCESS" | "LOGIN_FAILED" | "LOGIN_LOCKED" | "INACTIVE_LOGIN_DENIED",
  userId: string | null, targetId: string | null = null,
): Promise<void> {
  const { error } = await createSupabaseAdminClient().from("audit_logs").insert({
    user_id: userId, action, target_entity: "authentication", target_id: targetId,
  });
  if (error) throw new Error("The authentication audit event could not be recorded.");
}
```

### `app/(app)/access-denied/page.tsx` (lines 1–11)

```tsx
import Link from "next/link";

export default function AccessDeniedPage(): React.ReactElement {
  return (
    <section className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow-soft" aria-labelledby="denied-title">
      <h1 id="denied-title" className="font-display text-2xl font-bold text-gray-900">Access denied</h1>
      <p role="alert" className="mt-3 text-gray-600">You have insufficient permissions to access this page or perform this action. Contact your administrator if you need access.</p>
      <Link href="/dashboard" className="mt-6 inline-block rounded-full bg-accent px-5 py-3 font-semibold text-white">Return to dashboard</Link>
    </section>
  );
}
```

### `app/(app)/admin/reports/page.tsx` (lines 1–41)

```tsx
import type { Metadata } from "next";
import Link from "next/link";

import { PrintButton } from "@/components/print-button";import { requirePermission } from "@/lib/auth/session";
import { todayInAddis } from "@/lib/constants";
import {
  buildReport,
  isReportType,
  REPORT_LABELS,
  REPORT_TYPES,
  validRange,
} from "@/lib/reports/data";

export const metadata: Metadata = {
  title: "Reports",
};

const inputClasses =
  "mt-1.5 block w-full rounded-full border-2 border-gray-200 bg-surface px-5 py-3 text-sm text-gray-900 outline-none transition-all duration-200 focus:border-accent focus:bg-white focus:shadow-pop";
const labelClasses = "block text-sm font-bold text-gray-900";

/** UC-12 · FR-18/19 — generate, view, print or export administrative reports. */
export default async function ReportsPage({
  searchParams,
}: PageProps<"/admin/reports">): Promise<React.ReactElement> {
  await requirePermission("reports.generate");
  const sp = await searchParams;

  const rawType = typeof sp.type === "string" ? sp.type : "registrations";
  const type = isReportType(rawType) ? rawType : "registrations";

  const today = todayInAddis();
  const defaultFrom = new Date(Date.parse(`${today}T00:00:00Z`) - 29 * 86_400_000)
    .toISOString()
    .slice(0, 10);
  const from = typeof sp.from === "string" && /^\d{4}-\d{2}-\d{2}$/.test(sp.from) ? sp.from : defaultFrom;
  const to = typeof sp.to === "string" && /^\d{4}-\d{2}-\d{2}$/.test(sp.to) ? sp.to : today;
  const rangeOk = validRange(from, to);

  const report = rangeOk ? await buildReport({ type, from, to }) : null;
  const exportHref = `/admin/reports/export?type=${type}&from=${from}&to=${to}`;
```

### `app/(app)/admin/reports/export/route.ts` (lines 1–41)

```typescript
import { NextResponse, type NextRequest } from "next/server";

import { getCurrentProfile } from "@/lib/auth/session";
import { can } from "@/lib/permissions/data";
import { writeAuditLog } from "@/lib/audit";
import { buildReport, isReportType, toCsv } from "@/lib/reports/data";

/**
 * FR-19 — CSV export for generated reports. Administrator-only (FR-03);
 * output streams as an attachment with a descriptive filename.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  const profile = await getCurrentProfile();
  if (!profile || profile.status !== "active") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!await can(profile.role, "reports.generate")) {
    await writeAuditLog(profile.id, "ACCESS_DENIED reports.export", "authorization", null);
    return NextResponse.json({ error: "Access denied: insufficient permissions." }, { status: 403 });
  }

  const sp = request.nextUrl.searchParams;
  const rawType = sp.get("type") ?? "";
  const from = sp.get("from") ?? "";
  const to = sp.get("to") ?? "";

  if (!isReportType(rawType) || !/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to) || from > to) {
    return NextResponse.json({ error: "Invalid report parameters." }, { status: 400 });
  }

  const report = await buildReport({ type: rawType, from, to });
  const csv = toCsv(report.columns, report.rows);

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="praams-${rawType}-${from}_to_${to}.csv"`,
    },
  });
}
```

### Which Events Are Recorded vs. Not Recorded (Code-Level vs. Intended Behavior)
- **Recorded in `audit_logs` by code:**
  - Domain mutations: `INSERT_PATIENT` (atomic inside `register_patient_reviewed`), `UPDATE_PATIENT`, `INSERT_MEDICAL_RECORD`, `INSERT_APPOINTMENT`, `RESCHEDULE_APPOINTMENT`, `CANCEL_APPOINTMENT`, `CREATE_STAFF`, `UPDATE_STAFF`, `DEACTIVATE_STAFF`, `REACTIVATE_STAFF`, `DELETE_STAFF`, `UPDATE_ROLE_PERMISSION ...`.
  - Authentication & sessions: `LOGIN_SUCCESS` (`user_id = userId`), `LOGIN_FAILED` (`user_id = null`, `target_id = attemptedAccount?.id ?? null`), `LOGIN_LOCKED` (`user_id = null`, `target_id = attemptedAccount?.id ?? null`), `INACTIVE_LOGIN_DENIED`, `LOGOUT`, `SESSION_IDLE_EXPIRED`.
  - Authorization denials: `ACCESS_DENIED administrator`, `ACCESS_DENIED <permission>`, `ACCESS_DENIED reports.export`, `ACCESS_DENIED audit_logs.read` (SQL RLS function).
- **Actor & visibility rules:** Direct `INSERT`/`UPDATE`/`DELETE` on `audit_logs` are revoked from `anon`/`authenticated`; `writeAuditLog` enforces `identity.userId === userId` and active `staff_sessions` before inserting via `service_role`. Reading `audit_logs` requires `audit_read_allowed()`, which requires `has_capability('reports.generate')` (administrator-only ceiling).
- **Gaps relative to broad NFR-10 wording:** Authorized read-only patient-file views (`app/(app)/patients/[id]/page.tsx`) and authorized report views/CSV exports still do not write read-access audit entries; non-registration mutations (`updatePatient`, `addMedicalRecord`, `scheduleAppointment`, etc.) still call `writeAuditLog` as a separate request after the primary write rather than inside one SQL transaction; and `ACTION_LABELS` in `app/(app)/dashboard/page.tsx:32–45` does not map the new auth/session/denial tokens (they display as raw uppercase strings).

---

## 8. Other Changed Listings and Remaining Code Observations

- All application source differences between `72ac881` and `HEAD` (`6c04e7c`) are covered by the 12 modified and 5 new files in Section 1.
- Shifted line ranges in unchanged functions inside modified files:
  - `lib/actions/staff.ts`: `updateStaff` (`122–191`), `toggleStaffStatus` (`194–256`), `deleteStaff` (`264–314`).
  - `lib/actions/patients.ts`: `updatePatient` (`92–159`), `addMedicalRecord` (`162–223`).
- Residual unused/unsynced items observed in the working tree:
  - `scripts/seed.ts:86–91` still calls `admin.auth.admin.createUser` with `user_metadata` only (no `app_metadata: { praams_staff: true, staff_role }`).
  - `app/(app)/patients/[id]/page.tsx:71–83,215–239` retains the legacy `?dup=` post-save duplicate banner markup even though `createPatient` no longer emits `?dup=`.
  - `README.md` lists only the first five SQL migrations.

---

## 9. Updated Algorithms and Mermaid Flowcharts

### 9.1 Algorithm 1: Role-Based Permissions and Database Enforcement

```text
ALGORITHM EnforceRoleCapability(request, requiredPermission):
1. Resolve active operator profile via getCurrentProfile() (validates JWT via Auth getUser() and reads profiles under RLS).
2. IF profile is null OR profile.status != "active":
     Redirect to "/login" (or return HTTP 401 on route handlers).
3. Evaluate can(profile.role, requiredPermission):
     a. IF requiredPermission == "staff.manage": allow iff profile.role == "administrator".
     b. Check role ceiling for requiredPermission; if role is outside ceiling, return FALSE.
     c. Read live public.role_permissions matrix; return TRUE iff (profile.role, requiredPermission) exists.
4. IF NOT allowed:
     Call writeAuditLog(profile.id, "ACCESS_DENIED " + requiredPermission, "authorization", null).
     Redirect to "/access-denied" (or return HTTP 403 JSON on /admin/reports/export).
5. Execute database query/mutation using user-scoped Supabase client:
     a. PostgreSQL RLS calls praams_private.active_role(), verifying auth.uid() == profiles.id,
        profiles.status == 'active', non-revoked staff_sessions matching JWT session_id, and last_active > now() - 30 min.
     b. For writes, RLS calls praams_private.has_capability(requiredPermission) and verifies actor column == auth.uid().
     c. If direct REST call violates policy, PostgreSQL rejects with 42501 (or audit_read_allowed() logs ACCESS_DENIED and returns 0 rows).
```

```mermaid
flowchart TD
    A["Request reaches server guard or Route Handler"] --> B["getCurrentProfile(): validate JWT and read profile"]
    B --> C{"Profile exists and status == active?"}
    C -- No --> D["Redirect /login or return 401"]
    C -- Yes --> E{"can(role, permission): ceiling + role_permissions?"}
    E -- No --> F["writeAuditLog('ACCESS_DENIED ...')"]
    F --> G["Redirect /access-denied or return 403"]
    E -- Yes --> H["Execute user-scoped Supabase query/mutation"]
    H --> I{"Postgres RLS: active_role() and has_capability() pass?"}
    I -- No --> J["DB denies (42501 or empty SELECT + audit_read_allowed log)"]
    I -- Yes --> K["Commit and return authorized response"]
```

### 9.2 Algorithm 2: Patient Registration with Pre-Save Duplicate Review

```text
ALGORITHM RegisterPatientWithDuplicateReview(formData):
1. Gate caller via requirePermission("patients.create").
2. Validate rawValues with PatientFieldsSchema; if invalid, return { status: "field-error", values, fieldErrors }.
3. Extract confirmationToken iff intent == "confirm-distinct" AND PatientIdSchema validates reviewToken.
4. Call user-scoped RPC register_patient_reviewed(p_fields, p_confirmation):
     a. Check praams_private.has_capability('patients.create'); raise insufficient_privilege if false.
     b. Validate field bounds in SQL; raise exception if invalid.
     c. Acquire pg_advisory_xact_lock(hashtextextended(lower(fullName), 0)).
     d. Query public.patients where lower(full_name) == lower(v_name) AND (date_of_birth == v_dob OR matching non-empty phone).
     e. IF candidate_ids is non-empty:
          Attempt DELETE FROM praams_private.registration_reviews matching token, user_id, session_id, fields, candidate_ids, expires_at > clock_timestamp().
          IF NOT FOUND:
            Delete expired/prior-session review receipts for actor; insert new review receipt with 10-min TTL.
            Return { status: "duplicate-review", reviewToken, duplicates } without inserting patient.
     f. Re-check praams_private.has_capability('patients.create').
     g. INSERT into public.patients (patient_code assigned by patient_code_seq default) and INSERT_PATIENT into public.audit_logs atomically.
     h. Return { status: "saved", id }.
5. If status == "duplicate-review", PatientForm renders matching patient links, stores reviewToken, and relabels submit to "Confirm this is a different patient".
6. If status == "saved", revalidate "/patients" and redirect to "/patients/{id}?notice=created".
```

```mermaid
flowchart TD
    A["Submit PatientForm"] --> B["requirePermission('patients.create') + Zod parse"]
    B --> C{"Zod valid?"}
    C -- No --> D["Return field-error state"]
    C -- Yes --> E["Call RPC register_patient_reviewed(fields, confirmation)"]
    E --> F["Acquire advisory xact lock on lower(fullName) & scan patients"]
    F --> G{"Potential duplicates found?"}
    G -- No --> K["Re-check capability, INSERT patient + INSERT_PATIENT audit"]
    G -- Yes --> H{"Valid unconsumed reviewToken matching session/user/fields/candidates?"}
    H -- No --> I["Store 10-min review receipt & return duplicate-review"]
    I --> J["Show matches + 'Confirm this is a different patient' button"]
    H -- Yes --> K
    K --> L["Redirect /patients/{id}?notice=created"]
```

### 9.3 Algorithm 3: Unauthorized Access and Security Auditing

```text
ALGORITHM HandleUnauthorizedAccessAndAudit(actor, resource):
1. Case A — UI/Server Guard (requireAdministrator / requirePermission):
     a. Verify active profile; if missing/inactive -> redirect "/login".
     b. If role/capability check fails -> call writeAuditLog(profile.id, "ACCESS_DENIED <target>", "authorization", null).
     c. Inside writeAuditLog: verify active server session via getSessionIdentity & getSessionState, then insert via service_role.
     d. Redirect to "/access-denied" rendering AccessDeniedPage (role="alert").
2. Case B — Export Route Handler (GET /admin/reports/export):
     a. If missing/inactive profile -> return JSON 401.
     b. If !can(profile.role, "reports.generate") -> writeAuditLog(profile.id, "ACCESS_DENIED reports.export", "authorization", null) -> return JSON 403.
3. Case C — Direct DB Audit Read (audit_logs SELECT RLS):
     a. Policy evaluates (select praams_private.audit_read_allowed()) once per statement.
     b. If praams_private.has_capability('reports.generate') is true -> return TRUE.
     c. Otherwise -> insert (auth.uid(), 'ACCESS_DENIED audit_logs.read', 'authorization') into public.audit_logs and return FALSE.
4. Case D — Authentication Events (signIn / end_staff_session):
     a. WriteAuthenticationAudit records LOGIN_LOCKED, LOGIN_FAILED, INACTIVE_LOGIN_DENIED, LOGIN_SUCCESS via service_role.
     b. end_staff_session writes LOGOUT or SESSION_IDLE_EXPIRED when revoking a staff session.
```

```mermaid
flowchart TD
    A["Access attempt"] --> B{"Entry point"}
    B -- "Page / Action Guard" --> C{"Authorized?"}
    C -- No --> D["writeAuditLog('ACCESS_DENIED ...')"]
    D --> E["Redirect /access-denied"]
    B -- "CSV Export Route" --> F{"can('reports.generate')?"}
    F -- No --> G["writeAuditLog('ACCESS_DENIED reports.export')"]
    G --> H["Return 403 JSON"]
    B -- "Direct SELECT audit_logs" --> I["audit_read_allowed()"]
    I -- "Not reports.generate" --> J["Insert 'ACCESS_DENIED audit_logs.read' & return false (0 rows)"]
    I -- "Allowed" --> K["Return audit rows"]
```

### 9.4 Algorithm 4: Automatic Session Timeout and Logout

```text
ALGORITHM EnforceServerBackedSessionTimeout():
1. On login (signIn):
     Extract { userId, sessionId } from validated JWT, insert praams_private.staff_sessions(session_id, user_id, last_active=clock_timestamp(), revoked=false).
2. In browser (IdleCookieWatcher on protected routes):
     a. Call GET /api/session -> staff_session_state returns { active, remainingMs, sessionId }.
     b. Schedule deadlineTimer for remainingMs; poll GET /api/session every 60s while tab visible and on focus/visibility/storage events.
     c. On trusted input event (isTrusted == true), throttle to 15s and call POST /api/session (header x-praams-activity: 1) -> touch_staff_session updates last_active iff unrevoked, active profile, and < 30 min idle.
     d. When remainingMs <= 0, response is 401, or local deadline expires:
          Publish expired flag via localStorage, call POST /api/session/logout (end_staff_session sets revoked=true and logs SESSION_IDLE_EXPIRED), and navigate to "/login?reason=idle".
3. On server navigation/API request (proxy.ts):
     a. Validate JWT and call getSessionState(identity) without renewing activity.
     b. If not active -> call endSession, sign out locally, delete sb-* cookies, return 401 (/api/*) or redirect "/login?reason=idle".
```

```mermaid
flowchart TD
    A["Authenticated session in IdleCookieWatcher"] --> B["GET /api/session -> remainingMs"]
    B --> C{"active && remainingMs > 0?"}
    C -- Yes --> D["Arm deadlineTimer(remainingMs)"]
    D --> E{"Trusted user input?"}
    E -- Yes --> F["Throttle 15s -> POST /api/session (touch_staff_session)"]
    F --> C
    E -- "Idle until deadline / poll / proxy check" --> G{"Server session still < 30m?"}
    G -- Yes --> D
    C -- No --> H["POST /api/session/logout -> end_staff_session (SESSION_IDLE_EXPIRED)"]
    G -- No --> H
    H --> I["Clear session cookies & redirect /login?reason=idle"]
```

---

## 10. Function-Level Internal Documentation

### 10.1 TypeScript Functions, Components, and Route Handlers

1. **`signIn` & `signOut`** (`lib/actions/auth.ts:19–142`)
   - **Purpose:** Authenticates staff via Supabase Auth, enforces 5-failure email lockout, activates server-tracked `staff_sessions`, audits login outcomes, and revokes sessions on sign-out.
   - **Inputs / Outputs:** `signIn(_prevState, formData)` → `Promise<LoginActionState>` or redirect `/dashboard`; `signOut()` → `Promise<void>` redirect `/login`.
   - **Authorization:** Public entry; verifies `profiles.status === "active"` via `admin` client after Auth.
   - **DB Operations:** RPCs `is_login_locked`, `register_failed_login`, `reset_failed_logins`, `start_staff_session`, `end_staff_session`; reads `profiles`; inserts `audit_logs`.
   - **Error Handling / Decisions:** Rolls back session and signs out locally if `start_staff_session` or `LOGIN_SUCCESS` audit fails.
   - **Dependencies:** `LoginFormSchema`, `createSupabaseAdminClient`, `createSupabaseServerClient`, `getSessionIdentity`, `endSession`, `writeAuthenticationAudit`.
   - **Traceability:** `FR-02`, `UC-01`, `NFR-03`, `NFR-10`, `TC-01`, `TC-02`.

2. **`getSessionIdentity`, `getSessionState`, `endSession`** (`lib/auth/activity.ts:9–36`)
   - **Purpose:** Server-only session identity extraction and RPC wrappers for `praams_private.staff_sessions`.
   - **Inputs / Outputs:** `getSessionIdentity(client)` → `SessionIdentity | null`; `getSessionState(identity, activity?)` → `SessionState`; `endSession(identity)` → `void`.
   - **Authorization:** Calls `auth.getUser()` before decoding `session.access_token` `session_id` UUID claim; RPC calls use `service_role`.
   - **DB Operations:** RPCs `staff_session_state`, `touch_staff_session`, `end_staff_session`.
   - **Error Handling / Decisions:** Rejects malformed/non-UUID `session_id` or `sub !== user.id`; throws explicit errors on RPC failure so `proxy.ts` fails closed.
   - **Dependencies:** `server-only`, `createSupabaseAdminClient`.
   - **Traceability:** `FR-05`, `FR-03`, `TC-15`.

3. **`proxy`** (`proxy.ts:9–56`)
   - **Purpose:** Request gate refreshing Auth cookies and enforcing server-backed session validity/idle expiry on all non-static routes except `/api/session*`.
   - **Inputs / Outputs:** `NextRequest` → `NextResponse` (pass-through, JSON `401`, or redirect).
   - **Authorization:** Validates JWT + `getSessionState(identity).active`; never renews `last_active`.
   - **DB Operations:** `staff_session_state` and (on expiry) `end_staff_session`.
   - **Error Handling / Decisions:** Fail-closed on catch (`authenticated = false`); strips `sb-*` cookies on expired redirect.
   - **Dependencies:** `createServerClient`, `getSessionIdentity`, `getSessionState`, `endSession`.
   - **Traceability:** `FR-03`, `FR-05`, `TC-14`, `TC-15`.

4. **`GET` / `POST` `/api/session` & `POST` `/api/session/logout`** (`app/api/session/route.ts:1–23`, `app/api/session/logout/route.ts:1–12`)
   - **Purpose:** Read-only session polling (`GET`), activity timestamp renewal (`POST /api/session`), and explicit idle/client logout (`POST /api/session/logout`).
   - **Inputs / Outputs:** `NextRequest` → JSON `{ active, remainingMs?, sessionId? }` with `Cache-Control: no-store`.
   - **Authorization:** `POST` endpoints validate `origin === nextUrl.origin`; `/api/session` `POST` additionally requires `x-praams-activity: 1`.
   - **DB Operations:** `staff_session_state`, `touch_staff_session`, `end_staff_session`.
   - **Error Handling / Decisions:** Returns `401` when unauthenticated/inactive, `403` on CSRF/header check failure, `503` if session RPC fails.
   - **Dependencies:** `createSupabaseServerClient`, `lib/auth/activity`.
   - **Traceability:** `FR-05`, `NFR-10`, `TC-15`.

5. **`IdleCookieWatcher`** (`components/idle-cookie-watcher.tsx:11–95`)
   - **Purpose:** Client watcher mounted in root layout that reports coalesced trusted input and triggers automatic open-page logout at 30-minute idle expiration.
   - **Inputs / Outputs:** No props; returns `null`.
   - **Authorization:** Same-origin fetch with credentials to `/api/session*`.
   - **Error Handling / Decisions:** Uses `event.isTrusted`, 15s activity throttle, `localStorage` cross-tab sync, `deadlineTimer`, and offline fallback expiry check.
   - **Dependencies:** `usePathname`, `INACTIVITY_TIMEOUT_MS`.
   - **Traceability:** `FR-05`, `TC-15`.

6. **`requireAdministrator` & `requirePermission`** (`lib/auth/session.ts:37–65`)
   - **Purpose:** Server-side authorization gates for pages and Server Actions.
   - **Inputs / Outputs:** `requirePermission(permission)` / `requireAdministrator()` → `Promise<ProfileRow>` or Next redirect.
   - **Authorization:** Active profile required (`/login` otherwise); administrator role or `can(profile.role, permission)` required (`/access-denied` otherwise).
   - **DB Operations:** Reads `profiles` (via `getCurrentProfile`), `role_permissions` (via `can`), and inserts `ACCESS_DENIED ...` into `audit_logs`.
   - **Dependencies:** `getCurrentProfile`, `can`, `writeAuditLog`.
   - **Traceability:** `FR-03`, `FR-04`, `NFR-10`, `TC-04`, `TC-14`.

7. **`can`** (`lib/permissions/data.ts:64–77`)
   - **Purpose:** Evaluates whether `role` holds `permission` under both static role ceilings and live `role_permissions` grants.
   - **Inputs / Outputs:** `(role: UserRole, permission: string)` → `Promise<boolean>`.
   - **DB Operations:** Reads `role_permissions` via cached `getGrantedMatrix()`.
   - **Error Handling / Decisions:** Fixed `staff.manage` for admin only; role ceilings prevent accidental UI/app widening beyond DB RLS.
   - **Traceability:** `FR-03`, `FR-04`, `UC-03`, `TC-04`.

8. **`createStaff`** (`lib/actions/staff.ts:39–118`)
   - **Purpose:** Creates a confirmed Supabase Auth user and `profiles` row with server-trusted `app_metadata`.
   - **Inputs / Outputs:** `(_prevState, formData)` → `Promise<StaffActionState>` or redirect `/admin/staff?notice=created`.
   - **Authorization:** `requireAdministrator()`.
   - **DB Operations:** Checks duplicate email in `profiles`, calls `admin.auth.admin.createUser`, upserts `profiles`, writes `CREATE_STAFF` audit log.
   - **Error Handling / Decisions:** Sets `app_metadata: { praams_staff: true, staff_role: fields.role }` required by `handle_new_user()`.
   - **Traceability:** `FR-01`, `UC-02`, `TC-03`.

9. **`createPatient` & `PatientForm`** (`lib/actions/patients.ts:33–87`, `components/patient-form.tsx:40–217`)
   - **Purpose:** Validates demographics, runs pre-insert duplicate detection, renders duplicate-review confirmation UI, and completes atomic registration.
   - **Inputs / Outputs:** `(_prevState, formData)` → `Promise<PatientActionState>` (`field-error`, `failed`, `duplicate-review`) or redirect `/patients/{id}?notice=created`.
   - **Authorization:** `requirePermission("patients.create")` + SQL `has_capability('patients.create')`.
   - **DB Operations:** Calls `supabase.rpc("register_patient_reviewed", { p_fields, p_confirmation })`.
   - **Error Handling / Decisions:** Only passes `p_confirmation` when `intent === "confirm-distinct"` and `reviewToken` is a valid UUID.
   - **Traceability:** `FR-06`, `FR-07`, `NFR-10`, `UC-04`, `TC-05`.

10. **`writeAuditLog` & `writeAuthenticationAudit`** (`lib/audit.ts:7–28`)
    - **Purpose:** Centralized server-only writers to `public.audit_logs` after direct client writes were revoked.
    - **Inputs / Outputs:** `(userId, action, targetEntity, targetId)` → `Promise<void>`.
    - **Authorization:** `writeAuditLog` enforces `identity.userId === userId` and active `staff_sessions`; `writeAuthenticationAudit` is restricted to `server-only` auth flows.
    - **DB Operations:** `service_role` insert into `audit_logs`.
    - **Error Handling / Decisions:** Throws on session failure or DB insert error so audited mutations fail loudly.
    - **Traceability:** `FR-12`, `NFR-10`, `TC-08`, `TC-14`.

11. **`AccessDeniedPage`, `ReportsPage`, `GET /admin/reports/export`** (`app/(app)/access-denied/page.tsx:3–11`, `app/(app)/admin/reports/page.tsx:23–41`, `app/(app)/admin/reports/export/route.ts:12–41`)
    - **Purpose:** Explicit denial screen (`role="alert"`) and capability-gated reporting (`reports.generate`) with audited `403` export denials.
    - **Traceability:** `FR-03`, `FR-04`, `FR-18`, `FR-19`, `NFR-10`, `TC-04`, `TC-13`, `TC-14`.

### 10.2 SQL Functions and Trigger (`20261103000000_authorization_sessions_and_registration_review.sql`)

| Symbol & Lines | Purpose | Inputs / Returns | Security / Operations | Trace |
|---|---|---|---|---|
| `praams_private.active_role()` (`29–36`) | Resolves active role for current session | `()` → `user_role` | `SECURITY DEFINER`, `search_path=''`; joins `profiles` + `staff_sessions` (`active`, `!revoked`, JWT `session_id`, 30m window) | `FR-03`, `FR-05` |
| `public.auth_role()` (`38–41`) | Public alias used by RLS/compatibility | `()` → `user_role` | Delegates to `praams_private.active_role()` | `FR-03` |
| `praams_private.has_capability(text)` (`43–55`) | Enforces role ceiling + `role_permissions` | `(p_permission)` → `boolean` | Evaluates `active_role()`; hardcodes `staff.manage` for admin | `FR-03`, `FR-04`, `TC-04` |
| `public.start_staff_session(uuid, uuid)` (`57–67`) | Registers login session row | `(p_user_id, p_session_id)` → `boolean` | `service_role` only; verifies active profile + `auth.sessions` row | `FR-05`, `TC-15` |
| `public.staff_session_state(uuid, uuid)` (`69–77`) | Read-only check of active/remaining ms | `(p_user_id, p_session_id)` → `jsonb` | `service_role` only; computes `remainingMs` from `last_active + 30m` | `FR-05`, `TC-15` |
| `public.touch_staff_session(uuid, uuid)` (`79–89`) | Extends `last_active` on real user input | `(p_user_id, p_session_id)` → `jsonb` | `service_role` only; never revives expired/revoked/inactive session | `FR-05`, `TC-15` |
| `public.end_staff_session(uuid, uuid)` (`91–103`) | Revokes session & logs `LOGOUT`/`SESSION_IDLE_EXPIRED` | `(p_user_id, p_session_id)` → `void` | `service_role` only; sets `revoked = true` and inserts into `audit_logs` | `FR-05`, `NFR-10`, `TC-15` |
| `public.handle_new_user()` (`117–130`) | Trigger creating `profiles` on `auth.users` insert | Trigger → `trigger` | Rejects signup unless `app_metadata.praams_staff = 'true'` & valid `staff_role` | `FR-01`, `FR-03` |
| `praams_private.audit_read_allowed()` (`185–193`) | RLS `SELECT` predicate for `audit_logs` | `()` → `boolean` | Allows `reports.generate`; else inserts `ACCESS_DENIED audit_logs.read` & returns `false` | `FR-03`, `NFR-10`, `TC-14` |
| `public.register_patient_reviewed(jsonb, uuid)` (`204–252`) | Atomic duplicate-review & patient registration | `(p_fields, p_confirmation)` → `jsonb` | Requires `patients.create`, advisory lock, 10m one-use receipt in `registration_reviews`, atomic insert + `INSERT_PATIENT` audit | `FR-06`, `FR-07`, `FR-12`, `TC-05` |

---

## 11. Requirement and Test-Case Mapping

*Note: All entries below describe source-code implementation evidence at `HEAD` (`6c04e7c`). No post-fix test execution is claimed.*

| Requirement / TC | How the Updated Code Addresses It | Primary Evidence |
|---|---|---|
| **FR-01** (Staff management) | Trusted `app_metadata` provisioning in `createStaff` + hardened `handle_new_user()` trigger; `staff.manage` enforced in RLS (`profiles_active_admin_write`) and `requireAdministrator()`. | `lib/actions/staff.ts:80–86`, `20261103000000...sql:117–142` |
| **FR-03** (Role-based access) | Active-session + active-profile + capability checks enforced in both server guards (`requireAdministrator`, `requirePermission`, `/access-denied`) and PostgreSQL RLS (`active_role()`, `has_capability()`), plus actor-ID binding and privilege revocations. | `lib/auth/session.ts:37–65`, `app/(app)/access-denied/page.tsx:3–11`, `20261103000000...sql:29–55,135–178` |
| **FR-04** (Permission configuration) | `can()` enforces role ceilings + `role_permissions`; `ReportsPage` and `GET /admin/reports/export` now honor `reports.generate`; DB RLS enforces `has_capability(...)` on writes and `audit_read_allowed()`. | `lib/permissions/data.ts:64–77`, `app/(app)/admin/reports/page.tsx:26`, `app/(app)/admin/reports/export/route.ts:17–20`, `20261103000000...sql:43–55` |
| **FR-05** (Automatic inactivity logout) | Server-held `praams_private.staff_sessions` with 30-min deadline; `IdleCookieWatcher` enforces automatic open-page expiry via `deadlineTimer` + `/api/session/logout`; `proxy.ts` and `active_role()` reject expired/revoked sessions. | `lib/auth/activity.ts`, `proxy.ts`, `app/api/session/route.ts`, `app/api/session/logout/route.ts`, `components/idle-cookie-watcher.tsx`, `20261103000000...sql:9–113` |
| **FR-07** (Duplicate patient detection) | `register_patient_reviewed` checks duplicates under an advisory transaction lock *before* insertion and requires a session/user/fields/candidate-bound one-use receipt token before saving. | `lib/actions/patients.ts:60–81`, `components/patient-form.tsx:53–74,200–215`, `20261103000000...sql:204–252` |
| **FR-12** (Audit integrity) | Revokes `INSERT`/`UPDATE`/`DELETE` on `audit_logs` from `anon`/`authenticated`; `writeAuditLog` validates active session via `service_role`; `register_patient_reviewed` commits patient insert + `INSERT_PATIENT` atomically in one transaction. | `lib/audit.ts:7–28`, `20261103000000...sql:182–195,246–250` |
| **NFR-10** (Security-event auditing) | Adds `LOGIN_SUCCESS`, `LOGIN_FAILED`, `LOGIN_LOCKED`, `INACTIVE_LOGIN_DENIED`, `LOGOUT`, `SESSION_IDLE_EXPIRED`, `ACCESS_DENIED ...` (app guards, export route, and SQL `audit_read_allowed()`). *(Authorized patient-file/report reads remain unaudited.)* | `lib/audit.ts:20–28`, `lib/actions/auth.ts:52,72,105,124`, `lib/auth/session.ts:41,61`, `20261103000000...sql:98–100,185–193` |
| **TC-04** | Targets `DEF-014` by enforcing `role_permissions` in PostgreSQL RLS (`has_capability`) and gating reports via `reports.generate`. *(Pending re-execution after migration.)* | `20261103000000...sql:43–55,149–178`, `lib/permissions/data.ts:64–77` |
| **TC-05** | Targets `DEF-008` by moving duplicate detection + review confirmation strictly *before* `patients` insert. *(Pending re-execution.)* | `lib/actions/patients.ts:60–81`, `components/patient-form.tsx:53–74`, `20261103000000...sql:204–252` |
| **TC-14** | Targets `DEF-009` & `DEF-010` by redirecting unauthorized UI navigation to `/access-denied` (`role="alert"`) and logging `ACCESS_DENIED` events in both server guards and `audit_logs` RLS. *(Pending re-execution.)* | `app/(app)/access-denied/page.tsx`, `lib/auth/session.ts:40–43,60–63`, `20261103000000...sql:185–195` |
| **TC-15** | Targets `DEF-011` with server-held 30-minute session expiry, trusted-input tracking, and an active browser `deadlineTimer` calling `/api/session/logout`. *(Pending re-execution.)* | `components/idle-cookie-watcher.tsx`, `app/api/session/route.ts`, `app/api/session/logout/route.ts`, `proxy.ts`, `20261103000000...sql:57–103` |

---

## 12. Final Source-File and Line-Number Index

| Relative Path | Status vs. `72ac881` | Key Symbols / Sections & Line Ranges |
|---|---|---|
| `supabase/migrations/20261103000000_authorization_sessions_and_registration_review.sql` | **NEW** | `praams_private` (`5–27`), `active_role`/`auth_role`/`has_capability` (`29–55`), session RPCs & grants (`57–113`), `handle_new_user` (`117–131`), RLS replacements (`135–178`), `audit_read_allowed` & `audit_logs` revokes (`182–200`), `register_patient_reviewed` (`204–254`) |
| `lib/actions/auth.ts` | **UPDATED** | `signIn` (`19–133`), `signOut` (`136–142`) |
| `lib/auth/activity.ts` | **NEW** | `getSessionIdentity` (`9–20`), `getSessionState` (`22–29`), `endSession` (`31–36`) |
| `lib/auth/session.ts` | **UPDATED** | `getCurrentProfile` (`16–29`), `requireAdministrator` (`37–45`), `requirePermission` (`53–65`) |
| `lib/audit.ts` | **UPDATED** | `writeAuditLog` (`7–16`), `writeAuthenticationAudit` (`20–28`) |
| `lib/permissions/data.ts` | **UPDATED** | `TOGGLEABLE_PERMISSIONS` (`16–22`), `getGrantedMatrix` (`41–62`), `can` (`64–77`) |
| `lib/actions/staff.ts` | **UPDATED** | `createStaff` (`39–118`), `updateStaff` (`122–191`), `toggleStaffStatus` (`194–256`), `deleteStaff` (`264–314`) |
| `lib/actions/patients.ts` | **UPDATED** | `createPatient` (`33–87`), `updatePatient` (`92–159`), `addMedicalRecord` (`162–223`) |
| `lib/validation/patient.ts` | **UPDATED** | `PatientFieldsSchema` (`18–42`), `PatientActionState` (`50–57`), `MedicalRecordSchema` (`60–79`) |
| `components/patient-form.tsx` | **UPDATED** | `PatientForm` duplicate review banner (`40–74`), confirmation submit (`200–215`) |
| `components/idle-cookie-watcher.tsx` | **UPDATED** | `IdleCookieWatcher` (`11–95`) |
| `proxy.ts` | **UPDATED** | `proxy` (`9–56`), `config` (`58–60`) |
| `app/api/session/route.ts` | **NEW** | `state` (`5–14`), `GET` (`17`), `POST` (`18–23`) |
| `app/api/session/logout/route.ts` | **NEW** | `POST` (`5–12`) |
| `app/(app)/access-denied/page.tsx` | **NEW** | `AccessDeniedPage` (`3–11`) |
| `app/(app)/admin/reports/page.tsx` | **UPDATED** | `ReportsPage` (`23–183`; gate at `26`) |
| `app/(app)/admin/reports/export/route.ts` | **UPDATED** | `GET` (`12–41`; `can` + audit at `17–20`) |
| `lib/actions/permissions.ts` | **UNCHANGED** | `toggleRolePermission` (`23–63`) |
| `lib/actions/appointments.ts` | **UNCHANGED** | `scheduleAppointment` (`33–128`), `rescheduleAppointment` (`133–207`), `cancelAppointment` (`210–239`) |
| `lib/constants.ts` | **UNCHANGED** | Security & clinic constants (`11–32`), `todayInAddis` (`35–37`), `generateDaySlots` (`40–53`) |
| `lib/reports/data.ts` | **UNCHANGED** | `buildReport` (`56–174`), `toCsv` (`177–181`) |
| `app/(app)/patients/page.tsx` | **UNCHANGED** | `PatientsPage` search & pagination (`30–72`) |
| `app/(app)/patients/[id]/page.tsx` | **UNCHANGED** | `PatientDetailPage` medical history (`85–92,241–306`) |
| `app/api/appointments/slots/route.ts` | **UNCHANGED** | `GET` (`12–57`) |
| `components/shell-nav.tsx` | **UNCHANGED** | `NAV` & `ShellNav` (`22–65`) |
| `components/app-shell.tsx` | **UNCHANGED** | `AppShell` (`23–128`) |
| `supabase/migrations/20260827000030_appointment_slots.sql` | **UNCHANGED** | Slot uniqueness partial indexes (`12–20`) |
