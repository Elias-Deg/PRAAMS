# PRAAMS Implementation Source Pack

Verbatim implementation evidence for the HiLCoE Implementation Report. **Extraction date: 2 November 2026, Africa/Nairobi (UTC+3).** This Markdown file supplies actual repository code, derived algorithms and explanations; it is not a replacement implementation or a completed test report.

## 1. Repository identity, branch, commit and extraction date

| Item | Observed identity |
|---|---|
| Project | Patient Record and Appointment Management System for Addis Ababa Private Clinics (PRAAMS) |
| Repository root | `C:\Users\imkin\Desktop\PRAAMS` |
| Branch | `main` (`main...origin/main`) |
| Commit | `72ac881b8783d63c363e7b9d673fd8b2e25765f6` |
| Commit summary | `72ac881`, 2026-10-09, `updated look` |
| Extraction date | 2 November 2026, Africa/Nairobi |
| Initial tracked worktree | No tracked modifications; `git diff --stat` returned no output |
| Existing untracked content | `Chapter_2_redrawn/`, `Chapter_3/`, `PRAAMS_CODEBASE_HANDOVER.md`, `PRAAMS_Figures.zip`, `project-reference/` |
| Permitted deliverable | Only the new `PRAAMS_IMPLEMENTATION_SOURCE_PACK.md`; application files, previous handover and reference documents remain unchanged |

Source and required reference-file hashes were captured before extraction. Each verbatim block carries its own source path, inclusive source line range and SHA-256 marker, allowing exact comparison with the original bytes. Source line endings, whitespace, comments, names and conditions are retained. If a selected source range has no final newline, one boundary LF is added solely to place the closing Markdown fence on its own line; `fence_newline_added` records that separator and verification removes it before comparing. No source statement or comment is inserted, normalized, reformatted or rewritten. There are no line-number prefixes inside code blocks.

A complete file is used for tightly coupled backend modules. A few explicitly identified contiguous body/query blocks or complete JSX nodes avoid copying unrelated decorative page markup. Such body blocks rely on their named enclosing function and surrounding module imports; they are not represented as standalone runnable modules. Code is always the real contiguous source region. Algorithms and flowcharts are separately labeled derived documentation.

## 2. Evidence and reference-document inventory

| Reference | Availability and use | Evidence qualification |
|---|---|---|
| `project-reference/Senior Doc.docx` | Read relevant Chapter 2 requirements, Chapter 3 design, Chapter 4 implementation/testing and Chapter 6 manual text via DOCX XML | Draft narrative; Chapter 4 contains source placeholders and test-result placeholders. Section/table locators are used, not guessed rendered page numbers. |
| `project-reference/PRAAMS Test Plan (2).docx` | Read all 15 Part Two test-case tables, prerequisites, objectives, expected-result cells and result columns | Actual Result / Successful-Failed / environment / log cells are blank; plan is not execution evidence. Section 17 retains expected results from these tables. |
| `project-reference/Requirement analysis and specification.pdf` | Read FR/NFR tables and material use cases; PDF has 29 pages | Available baseline: Table 1 pp.8–9, Table 2 pp.9–10, UC-04 Table 10 p.15 and other UC tables pp.13–19. **Version identity with the submitted SRS is not established.** |
| `PRAAMS_Software_Requirements_Specification.docx` | Not found under this exact name in the repository/reference inventory | **NOT VERIFIED AGAINST ORIGINAL DOCUMENT.** Do not call the available PDF an identical copy of the named submitted DOCX. |
| School guideline | Found and text-read: `project-reference/Senior Project Deleverables Guideline & References+/Senior Project Deleverables Guideline & References+/Project deliverables guideline V 1.4.3.pdf` | PDF p.12 requires algorithms, major source code, internal documentation and testing specifications/results; final-report/user-manual structure pp.12–14. No Word/PDF visual-layout certification was performed. |
| `PRAAMS_CODEBASE_HANDOVER.md` | Read existing audit dated 30 October 2026 at the same revision | Contains prior static-check execution and limited pure probes. These are historical dated evidence, **not checks rerun during extraction**. |
| `package.json`, lockfile, TS/TSX, SQL | Current disk source and relevant manifests inspected | Primary implementation evidence; complete required backend modules and all five migrations are reproduced below. |
| Older supporting documents | `README.md`, `Documentation.MD`, `PRAAMS_Architecture_Dossier.md`, `docs/PRAAMS_Audit_Report.md`, older plan/requirements copies | Claims must be attributed to their date/revision; they cannot override the source or fill blank current test results. |

The user task context identifies submitted requirements as awaiting adviser feedback. No signed adviser approval or completed UAT record was established. Senior Doc §1.5.4 says the plan was approved, but the plan's approval entry criterion does not prove approval. This discrepancy is retained in Section 19.

The four HiLCoE requirements are addressed by: Sections 14–15 algorithms/flowcharts; Sections 3–13 genuine source blocks; the explanation after every block plus Section 16 internal documentation; Section 17 testing specifications and separate existing-versus-missing results. The final editable Word report is a later deliverable; this task creates the requested Markdown source pack only.

**Safety and evidence boundary:** no app server, build, lint/typecheck, unit/integration test, seed, migration, dependency installation, authentication attempt, database connection or remote write was executed in this extraction task. Only local reading, document text extraction, source copying and source-pack integrity verification were performed. `.env` values and credential-bearing seed/README sections are excluded from verbatim extraction. Environment references in source contain names, not values. No real patient records were requested or retrieved.

## 3. Actual implementation architecture and technology stack

PRAAMS uses Next.js App Router server pages and Server Actions, interactive React Client Components and Supabase Auth/PostgreSQL. `proxy.ts` refreshes session cookies and performs request-level idle/authentication gating; active-profile and capability checks occur in server guards. Most data queries use the public key plus the current user session and remain subject to RLS. Privileged Auth management/throttle operations use a separate `server-only` service-role factory. Business changes and audit inserts are separate requests, not one shared transaction. The browser has no direct-query UI in normal workflows, but absence of that UI does not establish that public Auth/Data API endpoints are inaccessible independently.

Declared stack: Next 16.3.3, React/React DOM 19.2.8, Supabase SSR ^0.12.5 and JS ^2.112.4, Zod ^4.4.3, TypeScript ^5, Tailwind ^4, ESLint ^9. The prior audit read locked/installed TypeScript 5.9.3, Tailwind 4.3.3, ESLint 9.39.5 and the corresponding exact Supabase/Zod lower versions; current `package-lock.json` is part of the unchanged source snapshot. A Node `@types` version is not a runtime requirement. No automated test-runner or native PDF generator is declared. Do not infer live PostgreSQL/Auth server versions from npm packages.

Environment variable names only: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`. The first two appear in normal clients; the private key appears in the server-only factory and seed. No actual values are included.

### INF-01 — Application manifest and commands

- **Relative source:** `package.json`
- **Symbols / block:** package metadata, scripts, dependencies
- **Exact inclusive lines:** 1–32
- **Traceability:** NFR-07; infrastructure context
- **Source status:** VERBATIM; no redactions required for this selected block. Existing comments are source text, not newly certified claims.

<!-- PRAAMS_EXCERPT {"id": "INF-01", "path": "package.json", "start": 1, "end": 32, "sha256": "71a69e0530de80af6da84bf0eae3699d037869ae5ae6e1dbba6ee2c3d4aa8bf5", "fence_newline_added": false} -->
```json
{
  "name": "praams",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "db:seed": "tsx --env-file=.env.local scripts/seed.ts"
  },
  "dependencies": {
    "@supabase/ssr": "^0.12.5",
    "@supabase/supabase-js": "^2.112.4",
    "next": "16.3.3",
    "react": "19.2.8",
    "react-dom": "19.2.8",
    "server-only": "^0.0.1",
    "zod": "^4.4.3"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "16.3.3",
    "tailwindcss": "^4",
    "tsx": "^4.23.12",
    "typescript": "^5"
  }
}
```

**Actual behavior.** Defines framework/dependency choices and dev/build/start/lint/seed commands; there is no test script.

**Internal documentation (outside the source).**

- Lines 5–10 define commands. The seed command explicitly loads .env.local and is a write operation, not a verification command.
- Lines 12–30 distinguish runtime and development dependencies.

**Limitations / discrepancies.** The manifest does not prove deployed versions, passing tests, encryption, uptime or compliance.

### INF-02 — TypeScript configuration

- **Relative source:** `tsconfig.json`
- **Symbols / block:** compilerOptions, include, exclude
- **Exact inclusive lines:** 1–34
- **Traceability:** NFR-07
- **Source status:** VERBATIM; no redactions required for this selected block. Existing comments are source text, not newly certified claims.

<!-- PRAAMS_EXCERPT {"id": "INF-02", "path": "tsconfig.json", "start": 1, "end": 34, "sha256": "be18523b23b78b6e1a876ddd107d330f0168bddf09d751b57e0b5edce69c66f3", "fence_newline_added": false} -->
```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts"
  ],
  "exclude": ["node_modules"]
}
```

**Actual behavior.** Enables strict checking, no emit, bundler resolution, React JSX and root imports.

**Internal documentation (outside the source).**

- Lines 7–8 enable strict/noEmit.
- Lines 15–19 enable incremental/Next plugin behavior. Lines 25–33 include source and pre-existing generated Next type declarations.

**Limitations / discrepancies.** A historical no-emit check used existing generated types; no fresh build/type generation was run for this extraction.

### INF-03 — Next configuration

- **Relative source:** `next.config.ts`
- **Symbols / block:** nextConfig
- **Exact inclusive lines:** 1–14
- **Traceability:** NFR-07; deployment context
- **Source status:** VERBATIM; no redactions required for this selected block. Existing comments are source text, not newly certified claims.

<!-- PRAAMS_EXCERPT {"id": "INF-03", "path": "next.config.ts", "start": 1, "end": 14, "sha256": "6dea65297a917238b4ba7131084105736fc2262f17592d09bb6f7cb8b1d7a996", "fence_newline_added": false} -->
```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root so Turbopack ignores the stray package-lock.json
  // in the user's home directory (removes the recurring build warning).
  turbopack: {
    root: __dirname,
  },
  // The red "N" bubble in the corner is the Next.js dev-tools indicator —
  // disabled deliberately now that the app has its own chrome.
  devIndicators: false,
};

export default nextConfig;
```

**Actual behavior.** Pins Turbopack to this repository and disables the development indicator.

**Internal documentation (outside the source).**

- Lines 6–8 set the bundler root.
- Line 11 disables the development tool indicator.

**Limitations / discrepancies.** There is no application-specific security-header or deployment configuration in this file.

### INF-04 — Cookie-aware user-scoped client

- **Relative source:** `lib/supabase/server.ts`
- **Symbols / block:** createSupabaseServerClient
- **Exact inclusive lines:** 1–36
- **Traceability:** FR-02/03; NFR-02/07
- **Source status:** VERBATIM; no redactions required for this selected block. Existing comments are source text, not newly certified claims.

<!-- PRAAMS_EXCERPT {"id": "INF-04", "path": "lib/supabase/server.ts", "start": 1, "end": 36, "sha256": "9a99916cd5a98f87dbfc23e0bb0ebbcb70302aff6feb46d8f6087abefdf2e810", "fence_newline_added": true} -->
```typescript
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Server-side Supabase client factory for Server Components, Server Actions,
 * and Route Handlers. Reads/writes auth session cookies through next/headers.
 * Uses the anon key — every query runs as the signed-in user and stays
 * subject to RLS. Never use this to bypass policies.
 *
 * Note: cookie writes silently no-op inside Server Component render (the
 * response has already started); session refresh happens in proxy.ts (Phase 1).
 */
export async function createSupabaseServerClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Called from a Server Component — safe to ignore; proxy.ts refreshes.
          }
        },
      },
    },
  );
}
```

**Actual behavior.** Creates an SSR client using public configuration and the current Next cookie store.

**Internal documentation (outside the source).**

- Line 14 reads cookies. Lines 21–27 connect reads/writes to the cookie store.
- Lines 29–31 suppress cookie-write errors during Server Component rendering; proxy refresh is expected to handle updates.

**Limitations / discrepancies.** The factory does not enforce activity or capabilities itself. RLS and callers must do so; environment values/platform TLS settings are not inspected.

### INF-05 — Privileged server-only client

- **Relative source:** `lib/supabase/admin.ts`
- **Symbols / block:** createSupabaseAdminClient
- **Exact inclusive lines:** 1–23
- **Traceability:** FR-01/02/03; NFR-02/03/09
- **Source status:** VERBATIM; no redactions required for this selected block. Existing comments are source text, not newly certified claims.

<!-- PRAAMS_EXCERPT {"id": "INF-05", "path": "lib/supabase/admin.ts", "start": 1, "end": 23, "sha256": "8e16209d36621c56ec83e417f9e8acd7fccab857f48a082523f575613b50069a", "fence_newline_added": true} -->
```typescript
import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Service-role Supabase client — BYPASSES ALL RLS.
 *
 * Guardrails:
 * - `server-only` makes any import from Client Components fail at build time.
 * - Server-only utility for privileged operations that are genuinely outside
 *   RLS's reach (admin staff provisioning, re-authenticated flows).
 * - The service-role key is never prefixed NEXT_PUBLIC_, so it is never
 *   bundled into client code even by accident.
 *
 * Every mutation performed here must still write its own audit_logs row —
 * see lib/audit.ts when Phase 1+ wires it into flows.
 */
export function createSupabaseAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
}
```

**Actual behavior.** Creates a service-role Supabase client, guarded by the server-only import.

**Internal documentation (outside the source).**

- Line 1 blocks Client Component import through the framework.
- Lines 18–21 read the URL/private key names and disable automatic token refresh/persisted client sessions.

**Limitations / discrepancies.** The service role bypasses RLS. Server-only isolation does not replace explicit caller authorization; the seed independently uses privileged access.

### INF-06 — Browser client factory

- **Relative source:** `lib/supabase/client.ts`
- **Symbols / block:** createSupabaseBrowserClient
- **Exact inclusive lines:** 1–12
- **Traceability:** FR-02/03; NFR-07
- **Source status:** VERBATIM; no redactions required for this selected block. Existing comments are source text, not newly certified claims.

<!-- PRAAMS_EXCERPT {"id": "INF-06", "path": "lib/supabase/client.ts", "start": 1, "end": 12, "sha256": "a6e560b1a82615ea3712702c83ccc5256fe686930b9b23d5e0d5494c1c8524aa", "fence_newline_added": true} -->
```typescript
import { createBrowserClient } from "@supabase/ssr";

/**
 * Browser-side Supabase client factory (Client Components only).
 * Uses the public anon key — every query is subject to RLS.
 */
export function createSupabaseBrowserClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
```

**Actual behavior.** Defines the public-key browser client factory.

**Internal documentation (outside the source).**

- Lines 8–11 pass public environment names to createBrowserClient.

**Limitations / discrepancies.** No application caller was found in the inspected source search. This factory is not itself evidence of a live direct-query UI or an inaccessible external Data API.

### INF-07 — Hand-written database row and mutation types

- **Relative source:** `types/database.ts`
- **Symbols / block:** UserRole, AppointmentStatus, ProfileRow, PatientRow, MedicalRecordRow, AppointmentRow, AuditLogRow, RolePermissionRow and mutation types
- **Exact inclusive lines:** 1–98
- **Traceability:** FR-01–FR-19; NFR-07
- **Source status:** VERBATIM; no redactions required for this selected block. Existing comments are source text, not newly certified claims.

<!-- PRAAMS_EXCERPT {"id": "INF-07", "path": "types/database.ts", "start": 1, "end": 98, "sha256": "01a9fa216936c5f297b8b6c592ef960ca349747ec8ba7f97ff602bd9cd15b030", "fence_newline_added": false} -->
```typescript
/**
 * Hand-written mirror of supabase/migrations/20260827000000_init_praams.sql.
 * Regenerate via `npx supabase gen types typescript` once the CLI is linked;
 * until then keep this file in lockstep with the migration.
 */

export type UserRole =
  | "receptionist"
  | "healthcare_professional"
  | "administrator";

export type AppointmentStatus =
  | "scheduled"
  | "completed"
  | "cancelled"
  | "no_show";

export type ProfileStatus = "active" | "inactive";

export interface ProfileRow {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  phone: string | null;
  status: ProfileStatus;
  created_at: string;
}

export interface PatientRow {
  id: string;
  /** Display code (e.g. P-0198) — flagged addition, see migration comments. */
  patient_code: string;
  full_name: string;
  date_of_birth: string;
  gender: string;
  phone: string | null;
  address: string | null;
  emergency_contact: string | null;
  registered_by: string | null;
  created_at: string;
}

export type PatientInsert = Omit<PatientRow, "id" | "created_at">;

export type PatientUpdate = Partial<
  Omit<PatientRow, "id" | "created_at" | "patient_code">
>;

export interface MedicalRecordRow {
  id: string;
  patient_id: string;
  author_id: string;
  visit_date: string;
  diagnosis: string;
  notes: string | null;
  attachment_url: string | null;
  created_at: string;
}

/** FR-12: medical records are permanent — insert-only model, no update type. */
export type MedicalRecordInsert = Omit<
  MedicalRecordRow,
  "id" | "created_at"
>;

export interface AppointmentRow {
  id: string;
  patient_id: string;
  staff_id: string;
  scheduled_by: string;
  date_time: string;
  status: AppointmentStatus;
  reason: string | null;
  created_at: string;
}

export type AppointmentInsert = Omit<AppointmentRow, "id" | "created_at">;

export type AppointmentUpdate = Partial<Omit<AppointmentRow, "id" | "created_at">>;

export interface AuditLogRow {
  id: string;
  user_id: string | null;
  action: string;
  target_entity: string | null;
  target_id: string | null;
  timestamp: string;
}

export type AuditLogInsert = Pick<AuditLogRow, "action"> &
  Partial<Pick<AuditLogRow, "user_id" | "target_entity" | "target_id">>;

/** UC-03 capability grant row — see migration 20260827000020. */
export interface RolePermissionRow {
  role: UserRole;
  permission: string;
}
```

**Actual behavior.** Mirrors row shapes with TypeScript interfaces/unions; clinical update/delete types are deliberately absent.

**Internal documentation (outside the source).**

- Lines 7–18 enumerate roles and statuses.
- Lines 20–98 describe fields and insert/update aliases. PatientUpdate omits patient_code; that omission is a type convention, not a DB column restriction.

**Limitations / discrepancies.** These are hand-written types, not a generated Database contract. Supabase clients are not instantiated with this as a schema generic; casts do not prove actual deployed schema agreement.

## 4. Actual source-code excerpts for authentication

The entire login action, guard, validation, proxy and browser-activity modules follow. Their SQL implementation is reproduced completely as SQL-02 in Section 13: is_login_locked, register_failed_login and reset_failed_logins. The timeout/lockout constants are in APT-01 (Section 9). The form-to-action connection is UI-10 (Section 12).

### AUTH-01 — Sign-in, failure handling and signout

- **Relative source:** `lib/actions/auth.ts`
- **Symbols / block:** fallbackUnexpected, signIn, signOut
- **Exact inclusive lines:** 1–116
- **Traceability:** UC-01; FR-02/03/05; TC-01/02/15; NFR-03/10
- **Source status:** VERBATIM; no redactions required for this selected block. Existing comments are source text, not newly certified claims.

<!-- PRAAMS_EXCERPT {"id": "AUTH-01", "path": "lib/actions/auth.ts", "start": 1, "end": 116, "sha256": "6442dad81a9eea54bf2c515fa99e778c797d3a285432501aabe642f4523d71dc", "fence_newline_added": true} -->
```typescript
"use server";

import { redirect } from "next/navigation";

import { LOCKOUT_MAX_ATTEMPTS } from "@/lib/constants";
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

  // 1. Honor an active lockout before touching Auth (UC-01).
  const { data: lockedUntil, error: lockErr } = await admin.rpc("is_login_locked", {
    p_email: email,
  });
  if (lockErr) return fallbackUnexpected();
  if (lockedUntil) {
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

  const { data: profile } = await supabase
    .from("profiles")
    .select("status")
    .eq("id", userId)
    .maybeSingle();

  if (!profile || profile.status !== "active") {
    await supabase.auth.signOut();
    return {
      status: "rejected",
      values: { email },
      message: "This account is deactivated. Please contact your administrator.",
    };
  }

  // Session cookies were set by step 2's successful auth exchange.
  redirect("/dashboard");
}

/** Signs the operator out of Supabase Auth and returns to the login screen. */
export async function signOut(): Promise<void> {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/login");
}
```

**Actual behavior.** Validates credentials, normalizes email, checks email lockout, calls Supabase Auth, registers failures or resets the counter, rejects missing/inactive profiles, and redirects on success; signout delegates Auth signout.

**Internal documentation (outside the source).**

- Lines 24–35 return field errors without echoing the password.
- Lines 43–54 check an existing lock before calling Auth; 63–81 count failed Auth results and return lock/generic errors.
- Lines 84–105 clear the counter, get user/profile and sign out inactive/missing profiles.
- Lines 112–115 sign out and redirect; no audit entry is issued.

**Limitations / discrepancies.** The custom counter is email-based, not IP-based or a provider Auth ban. RPC errors after successful Auth may return rejection with cookies already set. Login success/failure/denied access and signout are not application-audited. Direct Auth/RPC settings remain unverified.

### AUTH-02 — Profile resolution and server authorization guards

- **Relative source:** `lib/auth/session.ts`
- **Symbols / block:** getCurrentProfile, requireAdministrator, requirePermission
- **Exact inclusive lines:** 1–61
- **Traceability:** FR-01/03/04; UC-02/03; TC-04/14
- **Source status:** VERBATIM; no redactions required for this selected block. Existing comments are source text, not newly certified claims.

<!-- PRAAMS_EXCERPT {"id": "AUTH-02", "path": "lib/auth/session.ts", "start": 1, "end": 61, "sha256": "d9fcf1a8f74e1efbc29434640f4cba8675d970c8eab5deac1d94086f2fde854e", "fence_newline_added": true} -->
```typescript
import { cache } from "react";
import { redirect } from "next/navigation";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ProfileRow } from "@/types/database";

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
 * administrator profile or navigation lands on /dashboard. Used together
 * with RLS, which stays the true enforcement boundary underneath.
 */
export async function requireAdministrator(): Promise<ProfileRow> {
  const profile = await getCurrentProfile();
  if (!profile || profile.status !== "active" || profile.role !== "administrator") {
    redirect("/dashboard");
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
    redirect("/dashboard");
  }
  return profile;
}
```

**Actual behavior.** Caches a profile lookup per render/request and exposes active-administrator and dynamic-capability gates.

**Internal documentation (outside the source).**

- Lines 15–27 call getUser, select the matching profile and return null if absent.
- Lines 36–41 require active administrator; failure redirects to dashboard.
- Lines 50–60 require an active profile and can(role,permission); inactive/absent goes to login, denied grant to dashboard.

**Limitations / discrepancies.** The profile query error is not separately handled. Denial redirects do not write audit events. RLS does not use these JavaScript guards, and administrator report gates do not consult reports.generate.

### AUTH-03 — Login schema, state contract and lock-time formatting

- **Relative source:** `lib/validation/auth.ts`
- **Symbols / block:** LoginFormSchema, LoginActionState, formatLockoutUntil
- **Exact inclusive lines:** 1–36
- **Traceability:** FR-02; UC-01; TC-01/02
- **Source status:** VERBATIM; no redactions required for this selected block. Existing comments are source text, not newly certified claims.

<!-- PRAAMS_EXCERPT {"id": "AUTH-03", "path": "lib/validation/auth.ts", "start": 1, "end": 36, "sha256": "e20e96dc584bf551b1150787e7fab4d7369e7135cda35df95544de9c6c06d9ff", "fence_newline_added": true} -->
```typescript
import { z } from "zod";

/** Shared between the login form (client) and the signIn server action (server). */
export const LoginFormSchema = z.object({
  email: z
    .email({ error: "Enter a valid email address." })
    .trim()
    .max(254),
  password: z.string().min(1, { error: "Enter your password." }),
});

export type LoginFields = z.infer<typeof LoginFormSchema>;

export type FieldErrors = Partial<Record<"email" | "password", string>>;

/**
 * State shape exchanged between the signIn Server Action and the login form
 * via useActionState. `_form` holds non-field errors (invalid credentials,
 * lockout notices, deactivated accounts).
 */
export interface LoginActionState {
  status: "idle" | "field-error" | "rejected" | "locked";
  values?: Pick<LoginFields, "email">;
  fieldErrors?: FieldErrors;
  /** Non-field message shown in the alert banner. */
  message?: string;
}

/** Formats a UTC ISO lockout instant as HH:mm (Addis Ababa time). */
export function formatLockoutUntil(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Africa/Addis_Ababa",
  }).format(new Date(iso)) + " East Africa Time";
}
```

**Actual behavior.** Defines email/password validation, form-result state and EAT unlock-time formatting.

**Internal documentation (outside the source).**

- Lines 4–10 require a valid email and nonempty password; email trim occurs after email validation.
- Lines 21–27 list states/returned email and errors. Lines 30–35 format the lockout time with Africa/Addis_Ababa.

**Limitations / discrepancies.** This schema is executed in signIn; LoginForm imports the state type, not a client-side schema parse. Login does not enforce a new-account complexity policy.

### AUTH-04 — Request proxy and inactivity enforcement

- **Relative source:** `proxy.ts`
- **Symbols / block:** proxy, PUBLIC_PATHS, PROTECTED_PREFIXES, config
- **Exact inclusive lines:** 1–98
- **Traceability:** FR-02/03/05; TC-01/14/15
- **Source status:** VERBATIM; no redactions required for this selected block. Existing comments are source text, not newly certified claims.

<!-- PRAAMS_EXCERPT {"id": "AUTH-04", "path": "proxy.ts", "start": 1, "end": 98, "sha256": "e248a790f49ec8a5ba9ac177ad38084164e2c995e134bbece2a2024230813c66", "fence_newline_added": true} -->
```typescript
import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

import { INACTIVITY_TIMEOUT_MS, LAST_ACTIVE_COOKIE } from "@/lib/constants";

/** Routes reachable without a session. Everything below a protected prefix requires one. */
const PUBLIC_PATHS = new Set(["/", "/login"]);
const PROTECTED_PREFIXES = [
  "/dashboard",
  "/patients",
  "/appointments",
  "/admin",
  "/api",
];

/**
 * Request proxy (Next.js 16's renamed middleware):
 * 1. refreshes Supabase Auth cookies on every navigation,
 * 2. enforces FR-05 inactivity termination,
 * 3. gates protected paths behind an authenticated session.
 *
 * Optimistic checks only — role-level authorization is enforced where it is
 * trustworthy (server components/server actions backed by RLS), never here.
 */
export async function proxy(request: NextRequest): Promise<NextResponse> {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll(): { name: string; value: string }[] {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options?: object }[]): void {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // getUser() validates the JWT against the Auth server (never trust raw
  // session contents) and transparently refreshes expired tokens.
  let user: object | null = null;
  try {
    user = (await supabase.auth.getUser()).data.user ?? null;
  } catch {
    user = null; // network hiccup → treat as guest; protected pages will bounce to /login
  }

  const path = request.nextUrl.pathname;

  // FR-05: end sessions whose recorded last activity is older than the timeout.
  if (user && PROTECTED_PREFIXES.some((prefix) => path.startsWith(prefix))) {
    const lastActive = Number(request.cookies.get(LAST_ACTIVE_COOKIE)?.value ?? 0);
    if (Number.isFinite(lastActive) && lastActive > 0 && Date.now() - lastActive > INACTIVITY_TIMEOUT_MS) {
      await supabase.auth.signOut();
      const idleRedirect = NextResponse.redirect(
        new URL("/login?reason=idle", request.nextUrl.origin),
      );
      // The signOut above ran through setAll against `response`; mirror those
      // clearances onto the redirect we are actually returning.
      request.cookies
        .getAll()
        .filter((c) => c.name.startsWith("sb-"))
        .forEach((c) => idleRedirect.cookies.delete(c.name));
      idleRedirect.cookies.delete(LAST_ACTIVE_COOKIE);
      return idleRedirect;
    }
  }

  if (!user && !PUBLIC_PATHS.has(path)) {
    return NextResponse.redirect(new URL("/login", request.nextUrl.origin));
  }

  if (user && path === "/login") {
    return NextResponse.redirect(new URL("/dashboard", request.nextUrl.origin));
  }

  if (path === "/") {
    return NextResponse.redirect(
      new URL(user ? "/dashboard" : "/login", request.nextUrl.origin),
    );
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml|woff2?)$).*)",
  ],
};
```

**Actual behavior.** Refreshes Supabase cookies, validates the user, checks a stale activity timestamp on protected paths and redirects guests/entry/login navigation.

**Internal documentation (outside the source).**

- Lines 28–45 bridge Supabase cookie changes to the request/response.
- Lines 47–54 validate/refresh getUser and treat thrown failures as guests.
- Lines 58–74 only expire finite positive timestamps older than the timeout; signout cookie clearances are copied onto the redirect.
- Lines 77–89 route guests/authenticated users and root requests.

**Limitations / discrepancies.** There is no active-profile lookup here, no authoritative server idle clock and no open-page timer. Missing/zero/invalid/future or expired activity cookies can skip expiration; activity can renew before navigation. API guests may receive a redirect before a handler JSON 401.

### AUTH-05 — Browser last-activity tracking

- **Relative source:** `components/idle-cookie-watcher.tsx`
- **Symbols / block:** IdleCookieWatcher
- **Exact inclusive lines:** 1–42
- **Traceability:** FR-05; TC-15
- **Source status:** VERBATIM; no redactions required for this selected block. Existing comments are source text, not newly certified claims.

<!-- PRAAMS_EXCERPT {"id": "AUTH-05", "path": "components/idle-cookie-watcher.tsx", "start": 1, "end": 42, "sha256": "2974607c490e66475e0e7a454304df3c6083ce3981b47d85a04103f1e4ad177e", "fence_newline_added": true} -->
```tsx
"use client";

import { useEffect } from "react";

import { INACTIVITY_TIMEOUT_MS, LAST_ACTIVE_COOKIE } from "@/lib/constants";

/**
 * Records operator activity into a timestamp cookie consumed by proxy.ts.
 * Throttled to one write per 15s of continuous activity. Mounted globally —
 * it writes nothing privileged, just "when the browser was last touched".
 */
export function IdleCookieWatcher(): null {
  useEffect(() => {
    let lastWritten = 0;

    const write = (): void => {
      const now = Date.now();
      if (now - lastWritten < 15_000) return;
      lastWritten = now;
      document.cookie =
        `${LAST_ACTIVE_COOKIE}=${now}` +
        `; path=/; samesite=lax; max-age=${Math.ceil((INACTIVITY_TIMEOUT_MS / 1000) * 2)}`;
    };

    write(); // mount counts as activity, so brand-new sessions are never flagged stale

    const events: (keyof WindowEventMap)[] = [
      "pointerdown",
      "pointermove",
      "keydown",
      "wheel",
      "focus",
    ];
    events.forEach((event) => window.addEventListener(event, write, { passive: true }));

    return () => {
      events.forEach((event) => window.removeEventListener(event, write));
    };
  }, []);

  return null;
}
```

**Actual behavior.** Updates the activity cookie on mount and browser interaction, throttled to one update per 15 seconds.

**Internal documentation (outside the source).**

- Lines 16–23 write an epoch timestamp with SameSite Lax, path / and 60-minute max-age.
- Line 25 treats mounting as activity; lines 27–37 register/remove pointer, keyboard, wheel and focus handlers.

**Limitations / discrepancies.** The cookie is client-controlled, expires after twice the configured timeout and can be refreshed by returning focus/activity. No automatic logout timer runs while an untouched page remains open.

## 5. Actual source-code excerpts for staff management

STAFF-01 includes all helpers/imports and all four lifecycle actions. INF-05 provides the privileged factory; SQL-01/SQL-03 provide profile creation and FK behavior. The actual form is UI-12 in Section 12.

### STAFF-01 — Complete staff lifecycle actions and safeguards

- **Relative source:** `lib/actions/staff.ts`
- **Symbols / block:** writeAudit adapter, fieldErrorsOf, createStaff, updateStaff, toggleStaffStatus, deleteStaff
- **Exact inclusive lines:** 1–313
- **Traceability:** UC-02; FR-01/03; FR-12; NFR-03/06/10; TC-03/14
- **Source status:** VERBATIM; no redactions required for this selected block. Existing comments are source text, not newly certified claims.

<!-- PRAAMS_EXCERPT {"id": "STAFF-01", "path": "lib/actions/staff.ts", "start": 1, "end": 313, "sha256": "57dce666f0073de8a68d0962163017cf40ff344f1fb3b5d35ca83a5bce7f82d5", "fence_newline_added": false} -->
```typescript
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdministrator } from "@/lib/auth/session";
import {
  StaffActionState,
  StaffCreateSchema,
  StaffIdSchema,
  StaffUpdateSchema,
} from "@/lib/validation/staff";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { writeAuditLog } from "@/lib/audit";

/** Profiles-domain audit adapter keeping call sites terse. */
async function writeAudit(
  actorId: string,
  action: string,
  targetProfileId: string,
): Promise<void> {
  await writeAuditLog(actorId, action, "profiles", targetProfileId);
}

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
    user_metadata: { full_name: fields.fullName, role: fields.role },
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

// --- lifecycle actions (update / deactivate / reactivate / delete) ---

export async function updateStaff(
  _prevState: StaffActionState,
  formData: FormData,
): Promise<StaffActionState> {
  const actor = await requireAdministrator();

  const idParsed = StaffIdSchema.safeParse(String(formData.get("id") ?? ""));
  if (!idParsed.success) {
    return { status: "failed", message: "Invalid staff reference." };
  }
  const id = idParsed.data;

  const rawValues = {
    fullName: String(formData.get("fullName") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    role: String(formData.get("role") ?? ""),
  };

  const parsed = StaffUpdateSchema.safeParse(rawValues);
  if (!parsed.success) {
    return {
      status: "field-error",
      values: rawValues,
      fieldErrors: fieldErrorsOf(parsed.error),
    };
  }

  if (id === actor.id && parsed.data.role !== actor.role) {
    return {
      status: "failed",
      values: rawValues,
      message: "You cannot change your own role.",
    };
  }

  const supabase = await createSupabaseServerClient();

  const { data: target } = await supabase
    .from("profiles")
    .select("id")
    .eq("id", id)
    .maybeSingle();
  if (!target) {
    return { status: "failed", values: rawValues, message: "That account no longer exists." };
  }

  // Uses the RLS path on purpose: profiles_admin_write permits administrators.
  const { error: updateErr } = await supabase
    .from("profiles")
    .update({
      full_name: parsed.data.fullName,
      phone: parsed.data.phone ?? null,
      role: parsed.data.role,
    })
    .eq("id", id);

  if (updateErr) {
    return {
      status: "failed",
      values: rawValues,
      message: "The account could not be updated. Please try again.",
    };
  }

  await writeAudit(actor.id, "UPDATE_STAFF", id);

  revalidatePath("/admin/staff");
  revalidatePath(`/admin/staff/${id}`);
  return { status: "saved" };
}

/** Desired end-state ("active"/"inactive") submitted from inline row forms. */
export async function toggleStaffStatus(formData: FormData): Promise<void> {
  const actor = await requireAdministrator();

  const idParsed = StaffIdSchema.safeParse(String(formData.get("id") ?? ""));
  const targetStatus = String(formData.get("targetStatus") ?? "");
  const valid =
    idParsed.success && (targetStatus === "active" || targetStatus === "inactive");
  if (!valid) redirect("/admin/staff?notice=error");

  const id = idParsed.data!;

  if (id === actor.id && targetStatus === "inactive") {
    redirect("/admin/staff?notice=err-self-deactivate");
  }

  const supabase = await createSupabaseServerClient();
  const admin = createSupabaseAdminClient();

  const { data: target } = await supabase
    .from("profiles")
    .select("email, role, status")
    .eq("id", id)
    .maybeSingle();
  if (!target) redirect("/admin/staff?notice=err-not-found");

  // Deactivation must never strand the clinic without an active administrator.
  if (targetStatus === "inactive" && target.role === "administrator") {
    const { count } = await supabase
      .from("profiles")
      .select("id", { count: "exact" })
      .eq("role", "administrator")
      .eq("status", "active")
      .neq("id", id);
    if ((count ?? 0) < 1) redirect("/admin/staff?notice=err-last-admin");
  }

  const changed = target.status !== targetStatus;
  const { error: updateErr } = await supabase
    .from("profiles")
    .update({ status: targetStatus })
    .eq("id", id);
  if (updateErr) redirect("/admin/staff?notice=error");

  if (changed) {
    await writeAudit(
      actor.id,
      targetStatus === "inactive" ? "DEACTIVATE_STAFF" : "REACTIVATE_STAFF",
      id,
    );
    if (targetStatus === "active") {
      // Fresh slate for a returning account: clear failed-login counters.
      await admin.rpc("reset_failed_logins", { p_email: target.email });
    }
  }

  revalidatePath("/admin/staff");
  revalidatePath(`/admin/staff/${id}`);
  redirect(
    `/admin/staff?notice=${
      changed ? (targetStatus === "inactive" ? "deactivated" : "reactivated") : "noop"
    }`,
  );
}

/**
 * Hard account removal (FR-01). Refuses to orphan permanent clinical data:
 * staff who authored medical records or are linked to appointments cannot be
 * deleted — deactivation is offered instead. Deleting the last active
 * administrator is blocked as well.
 */
export async function deleteStaff(formData: FormData): Promise<void> {
  const actor = await requireAdministrator();

  const idParsed = StaffIdSchema.safeParse(String(formData.get("id") ?? ""));
  if (!idParsed.success) redirect("/admin/staff?notice=error");
  const id = idParsed.data!;

  if (id === actor.id) redirect("/admin/staff?notice=err-self-delete");

  const supabase = await createSupabaseServerClient();
  const admin = createSupabaseAdminClient();

  const { data: target } = await supabase
    .from("profiles")
    .select("email, role, status")
    .eq("id", id)
    .maybeSingle();
  if (!target) redirect("/admin/staff?notice=err-not-found");

  // FR-12 permanence: authored entries must keep their authorship context.
  const [recordsRef, apptStaffRef, apptBookerRef] = await Promise.all([
    supabase.from("medical_records").select("id", { count: "exact" }).limit(1).eq("author_id", id),
    supabase.from("appointments").select("id", { count: "exact" }).limit(1).eq("staff_id", id),
    supabase.from("appointments").select("id", { count: "exact" }).limit(1).eq("scheduled_by", id),
  ]);
  if ((recordsRef.count ?? 0) > 0) redirect("/admin/staff?notice=err-authored-records");
  if ((apptStaffRef.count ?? 0) > 0 || (apptBookerRef.count ?? 0) > 0) {
    redirect("/admin/staff?notice=err-linked-appointments");
  }

  if (target.role === "administrator") {
    const { count } = await supabase
      .from("profiles")
      .select("id", { count: "exact" })
      .eq("role", "administrator")
      .eq("status", "active")
      .neq("id", id);
    if ((count ?? 0) < 1) redirect("/admin/staff?notice=err-last-admin");
  }

  // Audit first: after deleteUser() cascades the profile away, target_id persists.
  await writeAudit(actor.id, "DELETE_STAFF", id);

  const { error: deleteErr } = await admin.auth.admin.deleteUser(id);
  if (deleteErr) redirect("/admin/staff?notice=error");

  await admin.rpc("reset_failed_logins", { p_email: target.email });

  revalidatePath("/admin/staff");
  redirect("/admin/staff?notice=deleted");
}
```

**Actual behavior.** Creates Auth users and profiles, edits name/phone/role, activates/deactivates profiles and deletes eligible accounts through Auth administration, with explicit guards and mutation audits.

**Internal documentation (outside the source).**

- Lines 39–77 gate A, validate creation and reject duplicate profile email. Lines 80–113 create an email-confirmed Auth account, finalize profile and audit.
- Lines 121–189 validate edits, reject self-role change, verify target, update via RLS and audit.
- Lines 193–254 validate status, reject self-deactivation, count other active administrators, update status, audit only changes and clear lockout on changed reactivation.
- Lines 263–312 reject self-deletion, authored clinical/appointment links and last-admin removal; write DELETE_STAFF before Auth delete, then reset throttle.

**Limitations / discrepancies.** Creation/profile/audit are not atomic; profile-finalization failure can leave an account created. Deactivation does not ban/revoke Auth sessions. Guards/counts are not DB invariants against concurrent/direct writes. Existing email/password are not editable. Failure states can return rawValues including the initial password; code is preserved, not fixed.

### STAFF-02 — Staff input schemas and action state

- **Relative source:** `lib/validation/staff.ts`
- **Symbols / block:** PHONE_REGEX, StaffFieldsSchema, StaffCreateSchema, StaffUpdateSchema, StaffIdSchema, StaffActionState
- **Exact inclusive lines:** 1–52
- **Traceability:** FR-01/03; NFR-03; TC-03
- **Source status:** VERBATIM; no redactions required for this selected block. Existing comments are source text, not newly certified claims.

<!-- PRAAMS_EXCERPT {"id": "STAFF-02", "path": "lib/validation/staff.ts", "start": 1, "end": 52, "sha256": "5bf9ac328a166c9febea9f29dc471c68e21fbb0a79dd8101fa0e2957912aa7ff", "fence_newline_added": true} -->
```typescript
import { z } from "zod";

/** Shared validation for UC-02 staff account forms (client + server). */

export const PHONE_REGEX = /^\+?[0-9 ()\-]{7,20}$/;

export const StaffFieldsSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, { error: "Enter the full name (at least 3 characters)." })
    .max(80, { error: "Name must be 80 characters or fewer." }),
  email: z.email({ error: "Enter a valid email address." }).trim().toLowerCase().max(254),
  phone: z
    .string()
    .trim()
    .regex(PHONE_REGEX, {
      error: "Phone looks invalid — digits, spaces, dashes, parentheses, optional +.",
    })
    .optional()
    .or(z.literal("").transform(() => undefined)),
  role: z.enum(["receptionist", "healthcare_professional", "administrator"], {
    error: "Choose a role.",
  }),
});

export const StaffCreateSchema = StaffFieldsSchema.extend({
  // Initial temporary credentials handed to the staff member in person.
  password: z
    .string()
    .min(8, { error: "Be at least 8 characters." })
    .regex(/[a-zA-Z]/, { error: "Contain at least one letter." })
    .regex(/[0-9]/, { error: "Contain at least one number." })
    .regex(/[^a-zA-Z0-9]/, { error: "Contain at least one symbol." })
    .trim(),
});

export const StaffUpdateSchema = StaffFieldsSchema.pick({
  fullName: true,
  phone: true,
  role: true,
});

export const StaffIdSchema = z.uuid({ error: "Invalid staff reference." });

export interface StaffActionState {
  status: "idle" | "field-error" | "failed" | "saved";
  values?: Record<string, string>;
  fieldErrors?: Record<string, string>;
  /** Populated on non-field failures (duplicate email, server errors…). */
  message?: string;
}
```

**Actual behavior.** Defines name/email/phone/role rules, creation password checks, limited edit fields, UUIDs and result states.

**Internal documentation (outside the source).**

- Lines 7–25 require 3–80-character name, valid lowercased email, optional phone and one of three roles.
- Lines 27–35 require minimum length/letter/number/symbol before trim.
- Lines 38–44 permit name/phone/role edits only and validate UUIDs.

**Limitations / discrepancies.** Trimming after password validation can shorten an accepted value before passing it to Auth; provider policy may reject it later. Phone regex does not require a digit. No recovery/change-password schema exists.

## 6. Actual source-code excerpts for role permissions

Server guards are reproduced in AUTH-02. SQL-01, SQL-03 and SQL-05 in Section 13 provide the independent DB authorization layer. UI-06/UI-07/UI-18/UI-19 show role-aware navigation and permission forms.

### RBAC-01 — Grant mutation action

- **Relative source:** `lib/actions/permissions.ts`
- **Symbols / block:** ToggleSchema, toggleRolePermission
- **Exact inclusive lines:** 1–63
- **Traceability:** UC-03; FR-03/04; NFR-10; TC-04/14
- **Source status:** VERBATIM; no redactions required for this selected block. Existing comments are source text, not newly certified claims.

<!-- PRAAMS_EXCERPT {"id": "RBAC-01", "path": "lib/actions/permissions.ts", "start": 1, "end": 63, "sha256": "bab9f3e429de5363fe6846201614fa3cb859f00ef9a1f44dba9e87bc9118f1ef", "fence_newline_added": true} -->
```typescript
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { requireAdministrator } from "@/lib/auth/session";
import { TOGGLEABLE_PERMISSIONS } from "@/lib/permissions/data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { writeAuditLog } from "@/lib/audit";

const ToggleSchema = z.object({
  role: z.enum(["receptionist", "healthcare_professional", "administrator"]),
  permission: z.string(),
  enable: z.enum(["true", "false"]),
});

/**
 * UC-03 — flips one capability grant for one role. Grants may only narrow
 * what Postgres RLS already allows; `staff.manage` is a fixed built-in rule
 * handled in application code and rejected here.
 */
export async function toggleRolePermission(formData: FormData): Promise<void> {
  const actor = await requireAdministrator();

  const parsed = ToggleSchema.safeParse({
    role: String(formData.get("role") ?? ""),
    permission: String(formData.get("permission") ?? ""),
    enable: String(formData.get("enable") ?? ""),
  });
  if (!parsed.success) redirect("/admin/permissions?notice=error");

  const { role, permission, enable } = parsed.data;
  const toggleable = (TOGGLEABLE_PERMISSIONS as readonly string[]).includes(permission);
  if (!toggleable) redirect("/admin/permissions?notice=error");

  const supabase = await createSupabaseServerClient();

  if (enable === "true") {
    const { error } = await supabase
      .from("role_permissions")
      .upsert({ role, permission }, { onConflict: "role,permission" });
    if (error) redirect("/admin/permissions?notice=error");
  } else {
    const { error } = await supabase
      .from("role_permissions")
      .delete()
      .eq("role", role)
      .eq("permission", permission);
    if (error) redirect("/admin/permissions?notice=error");
  }

  await writeAuditLog(
    actor.id,
    `UPDATE_ROLE_PERMISSION role=${role} permission=${permission} enabled=${enable}`,
    "role_permissions",
    null,
  );

  revalidatePath("/admin/permissions");
  revalidatePath("/dashboard");
  redirect("/admin/permissions?notice=saved");
}
```

**Actual behavior.** Allows active administrators to upsert/delete a catalogue permission for a role and then records an audit event.

**Internal documentation (outside the source).**

- Lines 24–35 require administrator, parse role/enable and reject non-toggleable permission names.
- Lines 39–50 upsert grant or delete the role/permission pair.
- Lines 53–62 log role/permission/enabled details, revalidate and redirect.

**Limitations / discrepancies.** Audit is a separate request. The action accepts combinations the RLS ceiling cannot support; it does not rewrite policies. reports.generate changes persist but are not used by the fixed report gates.

### RBAC-02 — Capability catalogue, matrix cache and lookup

- **Relative source:** `lib/permissions/data.ts`
- **Symbols / block:** TOGGLEABLE_PERMISSIONS, PERMISSION_LABELS, ALL_ROLES, getGrantedMatrix, can
- **Exact inclusive lines:** 1–70
- **Traceability:** FR-03/04; UC-03; TC-04/14
- **Source status:** VERBATIM; no redactions required for this selected block. Existing comments are source text, not newly certified claims.

<!-- PRAAMS_EXCERPT {"id": "RBAC-02", "path": "lib/permissions/data.ts", "start": 1, "end": 70, "sha256": "41cd7d46847cd9a7893edf04234cb4d7a57c3cf81284419143b07fa3a48406dd", "fence_newline_added": true} -->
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
  const matrix = await getGrantedMatrix();
  return matrix[role].has(permission);
}

export const ALL_ROLES = ROLES;
```

**Actual behavior.** Loads role grant rows into sets, caches them for the render/request and applies the fixed staff.manage administrator exception.

**Internal documentation (outside the source).**

- Lines 16–33 define the five toggles and labels.
- Lines 41–61 build sets from role_permissions, with missing data treated as no grants, then force staff.manage for A only.
- Lines 64–67 special-case staff.manage and otherwise check the matrix.

**Limitations / discrepancies.** RLS does not consult this matrix. Revocation narrows guarded app actions, not independent allowed Data API writes. The server report page/export and navigation are role checks, not can(reports.generate). Comments claiming system-wide narrowing are preserved as original commentary, not proof.

The three access layers must be described separately: interface visibility (UI-06/UI-07), guarded server actions (AUTH-02/RBAC-01), and SQL policies (SQL-01/03/05). Default grants are R: patient create/edit and appointment schedule; H: patient edit and record add; A: patient create/edit, appointment schedule, reports and fixed staff management. Only H may insert clinical entries under RLS; enabling records.add for A/R does not override that. Reports remain A-only even if the reports.generate grant is removed or assigned elsewhere. No RLS check currently includes profile status or role_permissions. These are implemented limitations, not suggested replacement policies.

## 7. Actual source-code excerpts for patient registration/search

The action excerpt includes complete imports, field-error helper, createPatient and updatePatient. addMedicalRecord follows separately in Section 8 without changing its original file context. Patient-code generation and database inserts/authorization are fully reproduced in SQL-01/SQL-03. UI-11 supplies the patient form binding.

### PAT-01 — Registration, duplicate scan and demographic update

- **Relative source:** `lib/actions/patients.ts`
- **Symbols / block:** fieldErrorsOf, createPatient, updatePatient; complete module prefix
- **Exact inclusive lines:** 1–188
- **Traceability:** UC-04/05; FR-06/07/08/12; NFR-06/10; TC-05/06
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "PAT-01", "path": "lib/actions/patients.ts", "start": 1, "end": 188, "sha256": "58609cecb648d3c415be89eb157a911c7b98a3082455fe0a832cd99cd0b21338", "fence_newline_added": false} -->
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
 * UC-04 · FR-06/FR-07 — registers a patient. Before inserting we look for
 * potential duplicates on name **and** (phone or DOB); matches are *flagged*,
 * never blocking (FR-07), via ?dup=<ids> surfaced on the detail page.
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

  // --- FR-07 duplicate scan: same name AND (same phone OR same DOB). --------
  const safeName = fields.fullName.replace(/[%_,()]/g, "");
  const [byPhone, byDob] = await Promise.all([
    fields.phone
      ? supabase
          .from("patients")
          .select("id")
          .ilike("full_name", safeName)
          .eq("phone", fields.phone)
          .limit(5)
      : Promise.resolve({ data: [] as unknown[] }),
    supabase
      .from("patients")
      .select("id")
      .ilike("full_name", safeName)
      .eq("date_of_birth", fields.dateOfBirth)
      .limit(5),
  ]);
  const dupIds = Array.from(
    new Set(
      [...((byPhone.data ?? []) as { id: string }[]), ...((byDob.data ?? []) as { id: string }[])].map(
        (row) => row.id,
      ),
    ),
  );

  const actor = await requirePermission("patients.create");
  const { data: inserted, error } = await supabase
    .from("patients")
    .insert({
      full_name: fields.fullName,
      date_of_birth: fields.dateOfBirth,
      gender: fields.gender,
      phone: fields.phone ?? null,
      address: fields.address ?? null,
      emergency_contact: fields.emergencyContact ?? null,
      registered_by: actor.id,
    })
    .select("id")
    .single();

  if (error || !inserted) {
    return {
      status: "failed",
      values: rawValues,
      message: "Could not register the patient. Please try again.",
    };
  }

  await writeAuditLog(actor.id, "INSERT_PATIENT", "patients", inserted.id);

  revalidatePath("/patients");
  redirect(
    `/patients/${inserted.id}?notice=created${dupIds.length > 0 ? `&dup=${dupIds.join(",")}` : ""}`,
  );
}

// --- UC-05 demographic updates & UC-07 clinical entries ---

/** UC-05 · FR-08 — updates demographics; stays on the edit page with "Saved.". */
export async function updatePatient(
  _prevState: PatientActionState,
  formData: FormData,
): Promise<PatientActionState> {
  const actor = await requirePermission("patients.edit");

  const idParsed = PatientIdSchema.safeParse(String(formData.get("id") ?? ""));
  if (!idParsed.success) {
    return { status: "failed", message: "Invalid patient reference." };
  }
  const id = idParsed.data;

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

  const supabase = await createSupabaseServerClient();

  const { data: target } = await supabase
    .from("patients")
    .select("id")
    .eq("id", id)
    .maybeSingle();
  if (!target) {
    return { status: "failed", values: rawValues, message: "That patient no longer exists." };
  }

  // RLS path (patients_update_staff) — no service-role involvement.
  const { error } = await supabase
    .from("patients")
    .update({
      full_name: parsed.data.fullName,
      date_of_birth: parsed.data.dateOfBirth,
      gender: parsed.data.gender,
      phone: parsed.data.phone ?? null,
      address: parsed.data.address ?? null,
      emergency_contact: parsed.data.emergencyContact ?? null,
    })
    .eq("id", id);

  if (error) {
    return {
      status: "failed",
      values: rawValues,
      message: "Could not save the changes. Please try again.",
    };
  }

  await writeAuditLog(actor.id, "UPDATE_PATIENT", "patients", id);

  revalidatePath(`/patients/${id}`);
  revalidatePath("/patients");
  return { status: "saved" };
}
```

**Actual behavior.** Validates demographics; scans potential duplicates before insertion; inserts and audits; redirects with matching IDs for a post-save warning. Updates check existence, persist validated fields and audit.

**Internal documentation (outside the source).**

- Lines 38 and 87 apply patients.create. Lines 49–57 reject invalid demographics.
- Lines 61–85 query case-insensitive exact name with phone OR DOB, limit each query to five, and deduplicate UUIDs.
- Lines 88–100 insert without a duplicate-confirmation stop; 110–115 audit then redirect to a saved patient with optional dup IDs.
- Lines 125–159 gate editing, validate ID/fields and handle missing patient. Lines 163–187 update, audit and invalidate paths.

**Limitations / discrepancies.** Operator duplicate review is after creation, despite the scan being before insertion. Match-query errors are discarded; there is no unique-person constraint/merge workflow. Audit is separate; edits have no version check. Original SRS-version identity remains unverified, but the available UC-04/TC-05 explicitly expects pre-creation review.

### PAT-02 — Patient demographics, identifier and state schema

- **Relative source:** `lib/validation/patient.ts`
- **Symbols / block:** GENDERS, dobRule, PatientFieldsSchema, PatientUpdateSchema, PatientIdSchema, PatientActionState
- **Exact inclusive lines:** 1–55
- **Traceability:** FR-06/08/09; TC-05/06
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "PAT-02", "path": "lib/validation/patient.ts", "start": 1, "end": 55, "sha256": "5a0f897de1adf40fdc257cece2f795c10adc8c84b0baa66192fec98aae7016da", "fence_newline_added": false} -->
```typescript
import { z } from "zod";

/** Shared validation for UC-04..08 patient demographics (client + server). */

export const GENDERS = ["male", "female", "other"] as const;
export type Gender = (typeof GENDERS)[number];

const dobRule = z
  .string()
  .min(1, { error: "Enter the date of birth." })
  .refine((value) => !Number.isNaN(new Date(value).getTime()), {
    error: "Enter a valid date.",
  })
  .refine((value) => new Date(value) <= new Date(), {
    error: "Date of birth cannot be in the future.",
  });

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
  status: "idle" | "field-error" | "failed" | "saved";
  values?: Record<string, string>;
  fieldErrors?: Record<string, string>;
  message?: string;
}
```

**Actual behavior.** Defines demographic server validation, a semantic update alias, UUID check and action-result states.

**Internal documentation (outside the source).**

- Lines 8–16 require a parseable nonfuture DOB. Lines 18–25 constrain name and gender.
- Lines 26–41 make phone/address/emergency contact optional with length/character limits.
- Lines 46–54 define update alias, UUID and state; updatePatient currently calls PatientFieldsSchema directly.

**Limitations / discrepancies.** JavaScript date parsing is not a strict calendar-date validator; phone pattern allows punctuation-only strings. Form schemas are server-enforced, not executed as client Zod parses.

### PAT-03 — Patient-list search, browse pagination and live counts

- **Relative source:** `app/(app)/patients/page.tsx`
- **Symbols / block:** PatientsPage contiguous query/statistics body (enclosing function lines 30–291)
- **Exact inclusive lines:** 33–84
- **Traceability:** UC-06; FR-09; NFR-01/08; TC-07
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "PAT-03", "path": "app/(app)/patients/page.tsx", "start": 33, "end": 84, "sha256": "0da2e1226a79d1027dc8ac8f61e58d3f49773790b25750e9ef18f330d29b5f97", "fence_newline_added": false} -->
```tsx
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login");
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.trim() : "";
  const page = Math.max(1, Number(params.page ?? 1) || 1);
  const mayRegister = await can(profile.role, "patients.create");

  const supabase = await createSupabaseServerClient();

  let rows: PatientRow[] = [];
  let totalCount = 0;
  let searched = false;

  if (q.length > 0) {
    searched = true;
    const term = q.replace(/[%_,()]/g, "");
    const [byName, byPhone, byCode] = await Promise.all([
      supabase.from("patients").select("*").ilike("full_name", `%${term}%`).limit(30),
      supabase.from("patients").select("*").ilike("phone", `%${term}%`).limit(30),
      supabase.from("patients").select("*").eq("patient_code", q.toUpperCase()).limit(10),
    ]);
    const map = new Map<string, PatientRow>();
    for (const res of [byName, byPhone, byCode]) {
      for (const row of (res.data ?? []) as unknown as PatientRow[]) {
        map.set(row.id, row);
      }
    }
    rows = Array.from(map.values()).sort((a, b) =>
      a.full_name.localeCompare(b.full_name),
    );
  } else {
    const from = (page - 1) * PAGE_SIZE;
    const base = supabase.from("patients").select("*", { count: "exact" });
    const res = await base
      .order("created_at", { ascending: false })
      .range(from, from + PAGE_SIZE - 1);
    rows = (res.data ?? []) as unknown as PatientRow[];
    totalCount = res.count ?? 0;
  }

  // Hero stats — always live.
  const monthStart = `${todayInAddis().slice(0, 7)}-01`;
  const [totalC, newC] = await Promise.all([
    supabase.from("patients").select("id", { count: "exact" }).limit(1),
    supabase
      .from("patients")
      .select("id", { count: "exact" })
      .gte("created_at", `${monthStart}T00:00:00${ADDIS_UTC_OFFSET}`)
      .limit(1),
  ]);

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
```

**Actual behavior.** Resolves profile/query/page/capability; combines three capped search queries or requests a 20-row browse page; computes total/month registrations.

**Internal documentation (outside the source).**

- Lines 33–40 establish profile, URL state and server client. PAGE_SIZE=20 and imports are in PAT-07.
- Lines 46–62 search name/phone/display code, merge by ID and sort names.
- Lines 63–70 apply exact-count range pagination only when not searching. Lines 74–84 calculate hero counts and browse page count.

**Limitations / discrepancies.** This is a complete contiguous query-body region, not the whole JSX-returning page. Search is not paginated: caps are 30/30/10. Raw UUID search is not a dedicated mode; query errors become empty/zero. No three-second benchmark follows from these queries.

### PAT-04 — Booking patient-lookup API

- **Relative source:** `app/api/patients/search/route.ts`
- **Symbols / block:** GET /api/patients/search
- **Exact inclusive lines:** 1–32
- **Traceability:** FR-09/13; UC-06/09; TC-07/10/14
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "PAT-04", "path": "app/api/patients/search/route.ts", "start": 1, "end": 32, "sha256": "bca9683d0b35f332df3da53ddef4478e40455f524461191bb10ca7b5e108c594", "fence_newline_added": true} -->
```typescript
import { NextResponse, type NextRequest } from "next/server";

import { getCurrentProfile } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/**
 * Lightweight patient lookup for booking comboboxes (UC-09). Returns only the
 * fields needed to identify a patient — never full records (NFR-02/NFR-09).
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  const profile = await getCurrentProfile();
  if (!profile || profile.status !== "active") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const raw = (request.nextUrl.searchParams.get("q") ?? "")
    .trim()
    .replace(/[%_,()]/g, "");
  if (raw.length < 2) {
    return NextResponse.json({ results: [] });
  }

  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("patients")
    .select("id, full_name, patient_code, phone")
    .or(`full_name.ilike.*${raw}*,patient_code.ilike.*${raw}*,phone.ilike.*${raw}*`)
    .order("full_name")
    .limit(8);

  return NextResponse.json({ results: data ?? [] });
}
```

**Actual behavior.** Provides up to eight patient identification matches after active-profile and minimum-query checks.

**Internal documentation (outside the source).**

- Lines 11–14 reject missing/inactive profile. Lines 16–21 trim/remove selected metacharacters and enforce two characters.
- Lines 24–29 query only id/name/code/phone, combine substring filters, sort and cap at eight.

**Limitations / discrepancies.** No scheduling capability or maximum query length is checked; Supabase query errors are ignored. This read does not issue a patient-file access audit. Proxy guest redirects may precede the handler 401.

### PAT-05 — Registration screen and explicit warning timing

- **Relative source:** `app/(app)/patients/new/page.tsx`
- **Symbols / block:** NewPatientPage
- **Exact inclusive lines:** 1–36
- **Traceability:** UC-04; FR-06/07; TC-05
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "PAT-05", "path": "app/(app)/patients/new/page.tsx", "start": 1, "end": 36, "sha256": "561494c5a2118084e73c58d6a99149efa650cd20545fef48d505ac930e12f887", "fence_newline_added": false} -->
```tsx
import type { Metadata } from "next";
import Link from "next/link";

import { PatientForm } from "@/components/patient-form";import { requirePermission } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Register Patient",
};

export default async function NewPatientPage(): Promise<React.ReactElement> {
  const actor = await requirePermission("patients.create");

  return (
    <div className="mx-auto w-full max-w-2xl">
      <Link
        href="/patients"
        className="text-sm font-medium text-navy underline-offset-2 hover:underline focus-visible:underline focus-visible:outline-none"
      >
        ← Back to patients
      </Link>

      <h1 className="mt-4 font-display text-2xl font-bold text-gray-900">Register new patient</h1>
      <p className="mt-1 text-sm text-gray-600">
        Registering as {actor.full_name}. If the name matches an existing record with the
        same phone or date of birth, the system will flag possible duplicates after
        saving — it never blocks registration (FR-07).
      </p>

      <section className="mt-6 rounded-3xl bg-white p-6 shadow-soft">
        <PatientForm mode="create" />
      </section>
    </div>
  );
}


```

**Actual behavior.** Requires patients.create and renders the create form with text explicitly stating duplicates are flagged after saving.

**Internal documentation (outside the source).**

- Line 11 gates the page. Lines 24–26 state the implementation policy; line 30 binds PatientForm in create mode.

**Limitations / discrepancies.** The prose describes current behavior but does not amend UC-04/TC-05. A post-save warning cannot prevent the duplicate insert.

### PAT-06 — Saved-patient duplicate warning

- **Relative source:** `app/(app)/patients/[id]/page.tsx`
- **Symbols / block:** PatientDetailPage complete duplicate-warning JSX expression
- **Exact inclusive lines:** 215–239
- **Traceability:** FR-07; UC-04; TC-05
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "PAT-06", "path": "app/(app)/patients/[id]/page.tsx", "start": 215, "end": 239, "sha256": "ac6b8db9a213bba6404c6351ef2e16a481a79397a7709610521ddb9009254d17", "fence_newline_added": false} -->
```tsx
      {duplicates.length > 0 && (
        <div
          role="status"
          className="mt-5 animate-pop-in rounded-2xl border-l-4 border-status-no-show bg-[#f5ebd8]/60 px-4 py-3 text-sm text-gray-800 shadow-soft"
        >
          <p className="font-semibold">Possible duplicate patient{duplicates.length > 1 ? "s" : ""} (FR-07):</p>
          <ul className="mt-2 list-inside list-disc">
            {duplicates.map((dup) => (
              <li key={dup.id}>
                <Link
                  href={`/patients/${dup.id}`}
                  className="font-medium text-navy underline underline-offset-2"
                >
                  {dup.full_name} ({dup.patient_code})
                </Link>{" "}
                shares the same name with a matching phone or date of birth.
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-gray-500">
            This registration was still saved — review both records and contact the desk
            if a merge is needed.
          </p>
        </div>
      )}
```

**Actual behavior.** Displays links to the duplicate candidates on the already-created patient detail page.

**Internal documentation (outside the source).**

- Lines 215–233 render conditional matches and links.
- Lines 234–236 explicitly say registration was still saved and suggest asking the desk about merging.

**Limitations / discrepancies.** No merge implementation is present; the warning is presentation after insertion. Duplicate data/loading context is MED-04. This is an exact complete JSX expression, not a reconstructed component.

### PAT-07 — Patient-list imports and paging/age helper

- **Relative source:** `app/(app)/patients/page.tsx`
- **Symbols / block:** imports, metadata, PAGE_SIZE, ageFrom
- **Exact inclusive lines:** 1–23
- **Traceability:** FR-09; NFR-01/08; TC-07
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "PAT-07", "path": "app/(app)/patients/page.tsx", "start": 1, "end": 23, "sha256": "3aa2144b49b61976c0d753873b780c5411840a83fd7e6e235692b657ee76ad9f", "fence_newline_added": false} -->
```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Avatar } from "@/components/avatar";
import { Icon } from "@/components/icons";
import { getCurrentProfile } from "@/lib/auth/session";
import { can } from "@/lib/permissions/data";
import { ADDIS_UTC_OFFSET, todayInAddis } from "@/lib/constants";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { PatientRow } from "@/types/database";

export const metadata: Metadata = {
  title: "Patients",
};

const PAGE_SIZE = 20;

function ageFrom(dob: string): number {
  const born = new Date(dob);
  const diff = Date.now() - born.getTime();
  return Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
}
```

**Actual behavior.** Supplies dependencies and paging constant for PAT-03 plus approximate age calculation.

**Internal documentation (outside the source).**

- Lines 5–11 connect UI/profile/capability/EAT/Supabase/types.
- Line 17 sets PAGE_SIZE to 20; lines 19–23 compute age using 365.25-day years.

**Limitations / discrepancies.** Approximate age is not exact birthday-aware arithmetic; page/search behavior must be described separately.

**Actual registration order:** page/form -> patients.create -> schema -> duplicate queries -> patients.create again -> INSERT patient -> INSERT_PATIENT audit -> revalidate -> redirect -> duplicate banner. The database generates UUID/patient_code during insert (SQL-01 lines 25–35 and 86–90). No review screen, conditional confirmation token, duplicate blocking or merge is implemented. The available Requirements PDF UC-04 alternative 4a and named plan TC-05 step 3 differ; Senior Doc §4.1.2.1 also incorrectly puts saving before scanning.

## 8. Actual source-code excerpts for medical records/history

The clinical action shares imports/fieldErrorsOf with PAT-01; no additional imports have been invented. Clinical schema shares its Zod import with PAT-02. SQL-01 supplies table/default timestamps and insert-only ordinary-client RLS. MED-04 includes the actual profile/patient/duplicate/history query context.

### MED-01 — Permanent clinical-entry action

- **Relative source:** `lib/actions/patients.ts`
- **Symbols / block:** addMedicalRecord; complete function and preceding comment
- **Exact inclusive lines:** 190–252
- **Traceability:** UC-07; FR-10/12; NFR-06/10; TC-08
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "MED-01", "path": "lib/actions/patients.ts", "start": 190, "end": 252, "sha256": "d5b04fe40217a4119b27bb63e3120440e58f33aa972de9a65b11f250937aef09", "fence_newline_added": false} -->
```typescript
/** UC-07 · FR-10 — appends a permanent clinical entry; HP capability enforced. */
export async function addMedicalRecord(
  _prevState: PatientActionState,
  formData: FormData,
): Promise<PatientActionState> {
  const actor = await requirePermission("records.add");

  const patientId = String(formData.get("patientId") ?? "");
  const idParsed = PatientIdSchema.safeParse(patientId);
  if (!idParsed.success) {
    return { status: "failed", message: "Invalid patient reference." };
  }

  const rawValues = {
    visitDate: String(formData.get("visitDate") ?? ""),
    diagnosis: String(formData.get("diagnosis") ?? ""),
    notes: String(formData.get("notes") ?? ""),
  };
  const parsed = MedicalRecordSchema.safeParse(rawValues);
  if (!parsed.success) {
    return {
      status: "field-error",
      values: rawValues,
      fieldErrors: fieldErrorsOf(parsed.error),
    };
  }

  const supabase = await createSupabaseServerClient();

  const { data: patient } = await supabase
    .from("patients")
    .select("id")
    .eq("id", idParsed.data)
    .maybeSingle();
  if (!patient) {
    return { status: "failed", values: rawValues, message: "That patient no longer exists." };
  }

  const { data: record, error } = await supabase
    .from("medical_records")
    .insert({
      patient_id: idParsed.data,
      author_id: actor.id,
      visit_date: new Date(parsed.data.visitDate).toISOString(),
      diagnosis: parsed.data.diagnosis,
      notes: parsed.data.notes ?? null,
    })
    .select("id")
    .single();

  if (error || !record) {
    return {
      status: "failed",
      values: rawValues,
      message: "Could not add the entry. Please try again.",
    };
  }

  await writeAuditLog(actor.id, "INSERT_MEDICAL_RECORD", "medical_records", record.id);

  revalidatePath(`/patients/${idParsed.data}`);
  redirect(`/patients/${idParsed.data}?notice=record-added`);
}
```

**Actual behavior.** Requires records.add, validates patient reference and clinical fields, checks patient existence, inserts authenticated actor as author, logs and redirects.

**Internal documentation (outside the source).**

- Lines 195–201 gate and validate patient ID. Lines 203–215 validate visitDate/diagnosis/notes.
- Lines 219–225 reject missing patient. Lines 228–238 insert clinical data and convert visit input using new Date(...).toISOString().
- Lines 240–251 return insert failure or write INSERT_MEDICAL_RECORD and redirect.

**Limitations / discrepancies.** No attachment upload/update/delete path exists. Timezone-free input is interpreted in server timezone. Audit insertion is separate. DB author policy does not independently bind author_id to auth.uid().

### MED-02 — Clinical visit, diagnosis and notes validation

- **Relative source:** `lib/validation/patient.ts`
- **Symbols / block:** MedicalRecordSchema
- **Exact inclusive lines:** 57–77
- **Traceability:** FR-10/12; UC-07; TC-08
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "MED-02", "path": "lib/validation/patient.ts", "start": 57, "end": 77, "sha256": "c6290b59b94c0d33a11a78d94470ccd7a53445ca2310ca71d41594e680650319", "fence_newline_added": true} -->
```typescript
/** Clinical entry form (UC-07). */
export const MedicalRecordSchema = z.object({
  visitDate: z
    .string()
    .min(1, { error: "Enter the visit date and time." })
    .refine((v) => !Number.isNaN(new Date(v).getTime()), { error: "Invalid date." })
    .refine((v) => new Date(v) <= new Date(), {
      error: "The visit time cannot be in the future.",
    }),
  diagnosis: z
    .string()
    .trim()
    .min(3, { error: "Enter a diagnosis (at least 3 characters)." })
    .max(200, { error: "Keep the diagnosis under 200 characters." }),
  notes: z
    .string()
    .trim()
    .max(2000, { error: "Keep the notes under 2000 characters." })
    .optional()
    .or(z.literal("").transform(() => undefined)),
});
```

**Actual behavior.** Validates parseable nonfuture visit datetime, 3–200-character trimmed diagnosis and optional notes up to 2,000.

**Internal documentation (outside the source).**

- Lines 59–65 validate visit time with JavaScript Date. Lines 66–70 constrain diagnosis. Lines 71–76 constrain optional notes.

**Limitations / discrepancies.** Parsing does not enforce a clinic offset, explicit timezone or actual appointment link; SQL does not duplicate the date/text checks.

### MED-03 — Patient-detail imports, formatters and history type

- **Relative source:** `app/(app)/patients/[id]/page.tsx`
- **Symbols / block:** DATE_FMT, DATETIME_FMT, ageFrom, HistoryEntry and imports
- **Exact inclusive lines:** 1–33
- **Traceability:** FR-09/11; UC-06/08; TC-07/09
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "MED-03", "path": "app/(app)/patients/[id]/page.tsx", "start": 1, "end": 33, "sha256": "9c48b69eaed741a6b2ca45b1bfd8dc42bb1c7a20c2aa32842fe868be4766894a", "fence_newline_added": false} -->
```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { Avatar } from "@/components/avatar";
import { Icon } from "@/components/icons";
import { Toast } from "@/components/toast";
import { getCurrentProfile } from "@/lib/auth/session";
import { can } from "@/lib/permissions/data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { PatientRow } from "@/types/database";

export const metadata: Metadata = {
  title: "Patient Record",
};

const DATE_FMT = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" });
const DATETIME_FMT = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
});

function ageFrom(dob: string): number {
  return Math.floor((Date.now() - new Date(dob).getTime()) / (365.25 * 24 * 60 * 60 * 1000));
}

interface HistoryEntry {
  id: string;
  visit_date: string;
  diagnosis: string;
  notes: string | null;
  author: { full_name: string } | null;
}
```

**Actual behavior.** Provides patient-detail dependencies, display formatting and history row shape.

**Internal documentation (outside the source).**

- Lines 8–11 import profile/capability/client/types.
- Lines 17–21 create date/time formatters without an explicit timezone; lines 27–33 define displayed clinical history fields.

**Limitations / discrepancies.** History type/formatters are not live schema verification. Default timezone varies by runtime; age is approximate.

### MED-04 — Patient existence, allowed UI actions, duplicate retrieval and full-history query

- **Relative source:** `app/(app)/patients/[id]/page.tsx`
- **Symbols / block:** PatientDetailPage contiguous data-loading body
- **Exact inclusive lines:** 46–91
- **Traceability:** UC-04/05/06/08; FR-07/08/09/11; TC-05/06/07/09
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "MED-04", "path": "app/(app)/patients/[id]/page.tsx", "start": 46, "end": 91, "sha256": "59e20bcc11ea47691625aa79ec3b618be6d782358f8040fcc0d47aef83c06c82", "fence_newline_added": false} -->
```tsx
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login");
  const { id } = await params;
  const sp = await searchParams;

  const supabase = await createSupabaseServerClient();

  const { data: patientData } = await supabase
    .from("patients")
    .select("*, registrar:profiles(full_name)")
    .eq("id", id)
    .maybeSingle();
  const patient = (patientData ?? null) as unknown as
    | (PatientRow & { registrar: { full_name: string } | null })
    | null;
  if (!patient) notFound();

  const [canEdit, canAddRecord, maySchedule] = profile
    ? [
        await can(profile.role, "patients.edit"),
        await can(profile.role, "records.add"),
        await can(profile.role, "appointments.schedule"),
      ]
    : [false, false, false];

  // FR-07 flag surfaced post-registration (?dup=<ids> from createPatient).
  const dupIds =
    typeof sp.dup === "string" && sp.dup.length > 0
      ? sp.dup.split(",").filter((v) => v !== id)
      : [];
  const { data: dupRows } =
    dupIds.length > 0
      ? await supabase
          .from("patients")
          .select("id, full_name, patient_code")
          .in("id", dupIds)
      : { data: [] as { id: string; full_name: string; patient_code: string }[] };
  const duplicates = (dupRows ?? []) as { id: string; full_name: string; patient_code: string }[];

  // UC-08 · FR-11 — full medical history, newest first, with author attribution.
  const { data: historyRows } = await supabase
    .from("medical_records")
    .select("id, visit_date, diagnosis, notes, author:profiles(full_name)")
    .eq("patient_id", id)
    .order("visit_date", { ascending: false });
  const history = (historyRows ?? []) as unknown as HistoryEntry[];
```

**Actual behavior.** Loads the operator, patient and registrar; computes capabilities; loads duplicate candidates from query parameters; retrieves newest-first clinical entries with author names.

**Internal documentation (outside the source).**

- Lines 46–61 resolve profile and patient or redirect/notFound.
- Lines 63–69 compute edit/add/schedule UI grants.
- Lines 71–83 read duplicate IDs and select display labels.
- Lines 85–91 select clinical fields joined to author, filter patient, order visit_date descending.

**Limitations / discrepancies.** The enclosing async page signature is at lines 39–45; this body is not a standalone module. It queries history for all roles admitted by the layout, not a dedicated H read gate. No pagination/explicit cap/read-audit or query-error display is present.

### MED-05 — Medical-history presentation and empty state

- **Relative source:** `app/(app)/patients/[id]/page.tsx`
- **Symbols / block:** PatientDetailPage complete history section JSX
- **Exact inclusive lines:** 241–306
- **Traceability:** FR-11/12; UC-08; TC-09
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "MED-05", "path": "app/(app)/patients/[id]/page.tsx", "start": 241, "end": 306, "sha256": "439ea0bf7fc9cf6bb05f397587a8f39854a04f8e5f683f30ab63c07b22417454", "fence_newline_added": false} -->
```tsx
      {/* --- MEDICAL HISTORY (UC-08 / FR-11) --- */}
      <section
        aria-label="Medical history"
        className="mt-5 animate-pop-in rounded-3xl bg-white p-5 shadow-soft [animation-delay:240ms]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold text-gray-900">Medical history</h2>
          <span className="rounded-full bg-navy-tint px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-navy">
            {history.length} entr{history.length === 1 ? "y" : "ies"} · permanent (FR-12)
          </span>
        </div>

        {history.length === 0 ? (
          <div className="mt-4 rounded-2xl bg-surface p-8 text-center">
            <p className="text-sm font-semibold text-gray-800">No clinical entries yet</p>
            <p className="mt-1 text-sm text-gray-500">
              Entries are added by healthcare professionals during visits.
            </p>
            {canAddRecord && (
              <Link
                href={`/patients/${patient.id}/records/new`}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-bold text-white shadow-pop transition-all hover:-translate-y-0.5 hover:bg-navy-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                <Icon name="plus" className="h-4 w-4" />
                Add the first entry
              </Link>
            )}
          </div>
        ) : (
          <ol className="relative ml-3 mt-4 list-none space-y-3 border-l-2 border-accent/20 p-0">
            {history.map((entry, index) => (
              <li
                key={entry.id}
                className="relative animate-pop-in pl-6"
                style={{ animationDelay: `${Math.min(index, 10) * 60}ms` }}
              >
                <span
                  aria-hidden
                  className={`absolute -left-[9px] top-5 h-4 w-4 rounded-full border-2 border-white ${
                    index === 0 ? "bg-accent" : "bg-accent-light"
                  }`}
                />
                <div className="rounded-2xl bg-surface px-4 py-3 transition-colors hover:bg-navy-tint/60">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-gray-900">{entry.diagnosis}</p>
                    <time
                      dateTime={entry.visit_date}
                      className="text-xs font-medium text-gray-500"
                    >
                      {DATETIME_FMT.format(new Date(entry.visit_date))}
                    </time>
                  </div>
                  {entry.notes && (
                    <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-gray-600">
                      {entry.notes}
                    </p>
                  )}
                  <p className="mt-2 text-xs text-gray-400">
                    Authored by {entry.author?.full_name ?? "unknown staff"} — permanent entry
                  </p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>
```

**Actual behavior.** Shows history count, no-entry state, conditional add-entry link and newest-first diagnosis/time/notes/author timeline.

**Internal documentation (outside the source).**

- Lines 253–268 show an empty state and optional first-entry action.
- Lines 270–304 render query-order entries, visit_date, diagnosis, notes and author fallback.

**Limitations / discrepancies.** The permanent label expresses the ordinary-client model, not immunity from owner/service-role/cascade deletion. No attachment display, paging or correction relationship is implemented.

### MED-06 — Clinical-entry route guard and form integration

- **Relative source:** `app/(app)/patients/[id]/records/new/page.tsx`
- **Symbols / block:** NewRecordPage
- **Exact inclusive lines:** 1–50
- **Traceability:** FR-10; UC-07; TC-08/14
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "MED-06", "path": "app/(app)/patients/[id]/records/new/page.tsx", "start": 1, "end": 50, "sha256": "6c6c589ce08b4126c2a2936aad6cddfdc91da1196a5d5eda7c684795030658a1", "fence_newline_added": false} -->
```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { RecordForm } from "@/components/record-form";import { requirePermission } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { PatientRow } from "@/types/database";

export const metadata: Metadata = {
  title: "Add Clinical Entry",
};

export default async function NewRecordPage({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<React.ReactElement> {
  await requirePermission("records.add");
  const { id } = await params;

  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.from("patients").select("*").eq("id", id).maybeSingle();
  const patient = (data ?? null) as unknown as PatientRow | null;
  if (!patient) notFound();

  return (
    <div className="mx-auto w-full max-w-2xl">
      <Link
        href={`/patients/${patient.id}`}
        className="text-sm font-medium text-navy underline-offset-2 hover:underline focus-visible:underline focus-visible:outline-none"
      >
        ← Back to patient record
      </Link>

      <h1 className="mt-4 font-display text-2xl font-bold text-gray-900">Add clinical entry</h1>
      <p className="mt-1 flex items-center gap-2 text-sm text-gray-600">
        For{" "}
        <span className="font-semibold text-gray-900">{patient.full_name}</span>
        <span className="rounded-full bg-navy-tint px-2 py-0.5 text-xs font-bold text-navy">
          {patient.patient_code}
        </span>
      </p>

      <section className="mt-6 rounded-3xl bg-white p-6 shadow-soft">
        <RecordForm patientId={patient.id} />
      </section>
    </div>
  );
}

```

**Actual behavior.** Requires records.add, resolves patient, notFound on absent data, and renders RecordForm for the patient.

**Internal documentation (outside the source).**

- Lines 18–24 gate and check the target.
- Line 45 passes patientId to the clinical form.

**Limitations / discrepancies.** Missing patient and query errors can both become notFound. The capability grant cannot override the H-only insert policy.

### MED-07 — Clinical form and local datetime input

- **Relative source:** `components/record-form.tsx`
- **Symbols / block:** RecordForm, FieldError
- **Exact inclusive lines:** 1–106
- **Traceability:** FR-10/12; NFR-05; UC-07; TC-08
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "MED-07", "path": "components/record-form.tsx", "start": 1, "end": 106, "sha256": "a9eaa12e03bbeedc3557034863e238baac396ba9d0386a44df91fc41fab78080", "fence_newline_added": false} -->
```tsx
"use client";

import { useActionState } from "react";

import { addMedicalRecord } from "@/lib/actions/patients";
import type { PatientActionState } from "@/lib/validation/patient";

const INITIAL_STATE: PatientActionState = { status: "idle" };

const inputClasses =
  "mt-1.5 block w-full rounded-full border-2 border-gray-200 bg-surface px-5 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-accent focus:bg-white focus:shadow-pop";
const labelClasses = "block text-sm font-bold text-gray-900";

function FieldError({ message }: { message?: string }): React.ReactElement | null {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-xs font-medium text-status-cancelled">
      {message}
    </p>
  );
}

/** UC-07 · FR-10 — permanent clinical entry form (healthcare professionals only). */
export function RecordForm({ patientId }: { patientId: string }): React.ReactElement {
  const [state, formAction, pending] = useActionState(addMedicalRecord, INITIAL_STATE);

  // Default to the current local date/time (datetime-local expects YYYY-MM-DDTHH:mm).
  const now = new Date();
  const localNow =
    `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}` +
    `-${String(now.getDate()).padStart(2, "0")}T${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <input type="hidden" name="patientId" value={patientId} />

      {state.message && (
        <div
          role="alert"
          className="animate-pop-in rounded-2xl border-l-4 border-status-cancelled bg-[#fae3e2]/60 px-4 py-3 text-sm text-gray-800"
        >
          {state.message}
        </div>
      )}

      <p className="animate-pop-in rounded-2xl border-l-4 border-status-no-show bg-[#f5ebd8]/60 px-4 py-3 text-sm text-gray-600">
        Entries are permanent once saved — they cannot be edited or removed (FR-12).
      </p>

      <div>
        <label htmlFor="visitDate" className={labelClasses}>
          Visit date &amp; time
        </label>
        <input
          id="visitDate"
          name="visitDate"
          type="datetime-local"
          max={localNow}
          defaultValue={localNow}
          aria-invalid={state.fieldErrors?.visitDate ? true : undefined}
          className={`${state.fieldErrors?.visitDate ? "border-status-cancelled" : ""} ${inputClasses}`}
        />
        <FieldError message={state.fieldErrors?.visitDate} />
      </div>

      <div>
        <label htmlFor="diagnosis" className={labelClasses}>
          Diagnosis
        </label>
        <input
          id="diagnosis"
          name="diagnosis"
          defaultValue=""
          aria-invalid={state.fieldErrors?.diagnosis ? true : undefined}
          placeholder="e.g. Follow-up — pharyngitis resolved"
          className={`${state.fieldErrors?.diagnosis ? "border-status-cancelled" : ""} ${inputClasses}`}
        />
        <FieldError message={state.fieldErrors?.diagnosis} />
      </div>

      <div>
        <label htmlFor="notes" className={labelClasses}>
          Clinical notes <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={6}
          aria-invalid={state.fieldErrors?.notes ? true : undefined}
          placeholder="Presenting symptoms, examination findings, treatment given, advice…"
          className={`${state.fieldErrors?.notes ? "border-status-cancelled" : ""} mt-2 block w-full resize-y rounded-3xl border-2 border-gray-200 bg-surface px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-accent focus:bg-white focus:shadow-pop`}
        />
        <FieldError message={state.fieldErrors?.notes} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-accent py-3.5 text-center font-display text-sm font-bold text-white shadow-pop transition-all hover:-translate-y-0.5 hover:bg-navy-light hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98] sm:w-auto sm:min-w-[180px]"
      >
        {pending ? "Adding entry…" : "Add entry"}
      </button>
    </form>
  );
}

```

**Actual behavior.** Connects useActionState to addMedicalRecord, submits patient ID/visit/diagnosis/notes, shows permanent-entry warning/errors and disables pending submits.

**Internal documentation (outside the source).**

- Line 25 binds the server action. Lines 27–31 derive a local-wall-clock string with local Date getters.
- Lines 34–35 submit hidden patientId; lines 54–59 use datetime-local with local max/default.
- Lines 96–101 disable pending submission.

**Limitations / discrepancies.** The posted datetime lacks offset and the server parses it in its own zone; EAT correctness is not established. Form noValidate plus type-only schema import means no client Zod execution. Existing schema validation happens in MED-01.

## 9. Actual source-code excerpts for appointment scheduling

The complete action/schema/helper/API/slot-picker modules retain all checks and errors. Booking/reschedule forms and the detail page are UI-13/UI-14/UI-17. Both partial unique indexes are SQL-04; core appointment schema/RLS is SQL-01.

### APT-01 — Authentication constants and clinic-slot generator

- **Relative source:** `lib/constants.ts`
- **Symbols / block:** LOCKOUT_MAX_ATTEMPTS, LOCKOUT_DURATION_MINUTES, INACTIVITY_TIMEOUT_MS, LAST_ACTIVE_COOKIE, clinic constants, todayInAddis, generateDaySlots
- **Exact inclusive lines:** 1–53
- **Traceability:** FR-02/05/13/14; UC-01/09; TC-02/10/15
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "APT-01", "path": "lib/constants.ts", "start": 1, "end": 53, "sha256": "92dd093623b2ffb695ca1df3e78d1d253c63df882cade4ae31ffb521b0010e02", "fence_newline_added": true} -->
```typescript
/**
 * Auth policy constants — single source of truth for Phase 1 security limits.
 *
 * Assumptions (flagged, conservative defaults):
 * - UC-01 lockout: 5 consecutive failures locks the account for 30 minutes.
 *   Mirrored in supabase/migrations/20260827000010_login_security.sql — keep
 *   the two definitions in sync if requirements change.
 * - FR-05 session auto-termination: sessions terminate after 30 minutes of
 *   browser inactivity (activity = pointer moves, keys, clicks, scrolling).
 */
export const LOCKOUT_MAX_ATTEMPTS = 5;
export const LOCKOUT_DURATION_MINUTES = 30;
export const INACTIVITY_TIMEOUT_MINUTES = 30;

export const INACTIVITY_TIMEOUT_MS = INACTIVITY_TIMEOUT_MINUTES * 60 * 1000;

/** Cookie storing the epoch-ms timestamp of the user's last interaction. */
export const LAST_ACTIVE_COOKIE = "praams_last_active";

/* ---------------------------------------------------------------------------
 * Clinic scheduling parameters (Phase 4 assumptions — flagged):
 *  - Working day 09:00–17:00 East Africa Time (fixed UTC+3, no DST in Ethiopia),
 *    30-minute slots, last slot starts 16:30.
 *  - Sundays closed; Monday–Saturday open.
 *  - No lunch-break hole (keep the model simple unless the SRS says otherwise).
 * ------------------------------------------------------------------------- */
export const ADDIS_UTC_OFFSET = "+03:00";
export const CLINIC_OPEN_HOUR = 9;
export const CLINIC_CLOSE_HOUR = 17;
export const CLINIC_SLOT_MINUTES = 30;
/** 0 = Sunday (getUTCDay semantics). */
export const CLINIC_CLOSED_WEEKDAYS = [0];

/** Today's calendar date as seen in Addis Ababa (YYYY-MM-DD). */
export function todayInAddis(): string {
  return new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/** Generates the clinic's bookable slot instants for an Addis calendar date. */
export function generateDaySlots(dateISO: string): string[] {
  const weekday = new Date(`${dateISO}T00:00:00Z`).getUTCDay();
  if (CLINIC_CLOSED_WEEKDAYS.includes(weekday)) return [];

  const slots: string[] = [];
  const openMinutes = CLINIC_OPEN_HOUR * 60;
  const closeMinutes = CLINIC_CLOSE_HOUR * 60;
  for (let m = openMinutes; m <= closeMinutes - CLINIC_SLOT_MINUTES; m += CLINIC_SLOT_MINUTES) {
    const hh = String(Math.floor(m / 60)).padStart(2, "0");
    const mm = String(m % 60).padStart(2, "0");
    slots.push(`${dateISO}T${hh}:${mm}:00${ADDIS_UTC_OFFSET}`);
  }
  return slots;
}
```

**Actual behavior.** Defines five attempts, 30-minute lockout/idle intervals, fixed EAT offset, Monday–Saturday clinic hours and a 30-minute slot list.

**Internal documentation (outside the source).**

- Lines 11–18 define security constants/cookie name.
- Lines 27–32 define +03:00, 09:00 opening, 17:00 closing, 30-minute slots and Sunday closure.
- Lines 40–52 return zero Sunday slots or append starts through 16:30 with explicit EAT offsets.

**Limitations / discrepancies.** One schedule is shared by all clinicians; there is no roster/leave/lunch model. The generator does not validate calendar inputs or filter past slots; callers do that. Constants describe assumptions, not adviser-approved clinic policy.

### APT-02 — EAT calendar and display helpers

- **Relative source:** `lib/time.ts`
- **Symbols / block:** dayBounds, addisDateKey, lastNDayKeys, relativeTime, mondayOf, slotLabels, addisTimeLabel
- **Exact inclusive lines:** 1–62
- **Traceability:** FR-14/17/18; NFR-01/07; TC-10/12/13
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "APT-02", "path": "lib/time.ts", "start": 1, "end": 62, "sha256": "ceb02777bad1c607b34fff867b8ae3d56c9ad344be277d9d2df599269b76a944", "fence_newline_added": true} -->
```typescript
import { ADDIS_UTC_OFFSET, CLINIC_CLOSE_HOUR, CLINIC_OPEN_HOUR, CLINIC_SLOT_MINUTES, todayInAddis } from "@/lib/constants";

/** Start/end instants for one Addis calendar date. */
export function dayBounds(date: string): { gte: string; lte: string } {
  return {
    gte: `${date}T00:00:00${ADDIS_UTC_OFFSET}`,
    lte: `${date}T23:59:59${ADDIS_UTC_OFFSET}`,
  };
}

/** Groups any instant under its Addis calendar date (YYYY-MM-DD). */
export function addisDateKey(iso: string): string {
  return new Date(Date.parse(iso) + 3 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/** n calendar dates ending today (Addis), oldest first. */
export function lastNDayKeys(n: number): string[] {
  const today = todayInAddis();
  const out: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    out.push(new Date(Date.parse(`${today}T00:00:00Z`) - i * 86_400_000).toISOString().slice(0, 10));
  }
  return out;
}

/** "just now" · "5m ago" · "2h ago" · "3d ago" · date beyond that. */
export function relativeTime(iso: string): string {
  const minutes = Math.floor((Date.now() - Date.parse(iso)) / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" }).format(new Date(iso));
}

/** Monday of the week containing the given Addis calendar date. */
export function mondayOf(dateISO: string): string {
  const d = new Date(`${dateISO}T00:00:00Z`);
  const shift = (d.getUTCDay() + 6) % 7; // Mon=0 … Sun=6
  return new Date(d.getTime() - shift * 86_400_000).toISOString().slice(0, 10);
}

/** The clinic's slot start labels ("09:00" … "16:30"), independent of date. */
export function slotLabels(): string[] {
  const out: string[] = [];
  for (let m = CLINIC_OPEN_HOUR * 60; m <= CLINIC_CLOSE_HOUR * 60 - CLINIC_SLOT_MINUTES; m += CLINIC_SLOT_MINUTES) {
    out.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  }
  return out;
}

/** Addis wall-clock "HH:mm" for a stored instant. */
export function addisTimeLabel(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Africa/Addis_Ababa",
  }).format(new Date(iso));
}
```

**Actual behavior.** Creates EAT day bounds/date keys, date windows, week starts, labels and relative display text.

**Internal documentation (outside the source).**

- Lines 4–8 use inclusive 23:59:59 end; lines 12–23 shift instants by three hours for date keys.
- Lines 39–42 find Monday; 46–51 generate wall labels; 55–61 use Africa/Addis_Ababa for time display.

**Limitations / discrepancies.** Inclusive end omits fractional instants after 23:59:59; relativeTime long-date fallback has no explicit EAT zone. Helpers do not impose scheduling write constraints.

### APT-03 — Appointment action schemas

- **Relative source:** `lib/validation/appointments.ts`
- **Symbols / block:** ReasonSchema, slotInstant, ScheduleSchema, RescheduleSchema, AppointmentIdSchema, AppointmentActionState
- **Exact inclusive lines:** 1–41
- **Traceability:** FR-13/15/16; UC-09/10; TC-10/11
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "APT-03", "path": "lib/validation/appointments.ts", "start": 1, "end": 41, "sha256": "7779ff312aa5f1ea0d56464c5deb08b514e5285b39786cf796116a4fa06ba5eb", "fence_newline_added": true} -->
```typescript
import { z } from "zod";

/** Shared validation for UC-09/10 appointment forms (client + server). */

export const ReasonSchema = z
  .string()
  .trim()
  .max(200, { error: "Keep the reason under 200 characters." })
  .optional()
  .or(z.literal("").transform(() => undefined));

/** Slot instant as produced by the SlotPicker (`YYYY-MM-DDTHH:mm:ss+03:00`). */
const slotInstant = z
  .string()
  .min(1, { error: "Choose an available time slot." })
  .refine((v) => !Number.isNaN(Date.parse(v)), { error: "Invalid slot." })
  .refine((v) => Date.parse(v) > Date.now() - 60_000, {
    error: "Choose a slot in the future.",
  });

export const ScheduleSchema = z.object({
  patientId: z.uuid({ error: "Choose a patient." }),
  staffId: z.uuid({ error: "Choose a healthcare professional." }),
  dateTime: slotInstant,
  reason: ReasonSchema,
});

export const RescheduleSchema = z.object({
  id: z.uuid({ error: "Invalid appointment reference." }),
  dateTime: slotInstant,
  reason: ReasonSchema,
});

export const AppointmentIdSchema = z.uuid({ error: "Invalid appointment reference." });

export interface AppointmentActionState {
  status: "idle" | "field-error" | "failed";
  values?: Record<string, string>;
  fieldErrors?: Record<string, string>;
  message?: string;
}
```

**Actual behavior.** Requires UUID references, parseable selected timestamp and optional <=200-character reason; accepts instants later than now minus 60 seconds.

**Internal documentation (outside the source).**

- Lines 13–19 validate timestamp existence/parseability and the one-minute grace threshold.
- Lines 21–32 define booking/rescheduling inputs.

**Limitations / discrepancies.** No Sunday, hours, 30-minute alignment, zero-seconds or generated-slot-membership check occurs here. A parseable future timestamp is not independently a valid clinic slot.

### APT-04 — Booking, rescheduling and cancellation actions

- **Relative source:** `lib/actions/appointments.ts`
- **Symbols / block:** fieldErrorsOf, SLOT_TAKEN, scheduleAppointment, rescheduleAppointment, cancelAppointment
- **Exact inclusive lines:** 1–239
- **Traceability:** FR-13/14/15/16; UC-09/10; NFR-06/10; TC-10/11/14
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "APT-04", "path": "lib/actions/appointments.ts", "start": 1, "end": 239, "sha256": "d81ae3625e2cc4b5e474bf324d387d3a67284c033b9c73e5a2caff7b2128e05d", "fence_newline_added": false} -->
```typescript
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { writeAuditLog } from "@/lib/audit";
import { requirePermission } from "@/lib/auth/session";
import {
  AppointmentActionState,
  AppointmentIdSchema,
  RescheduleSchema,
  ScheduleSchema,
} from "@/lib/validation/appointments";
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

const SLOT_TAKEN =
  "That slot was just taken. Please pick a different time (FR-15 conflict handling).";

/** UC-09 · FR-13/15 — books a patient with an available HP at a free slot. */
export async function scheduleAppointment(
  _prevState: AppointmentActionState,
  formData: FormData,
): Promise<AppointmentActionState> {
  const actor = await requirePermission("appointments.schedule");

  const rawValues = {
    patientId: String(formData.get("patientId") ?? ""),
    staffId: String(formData.get("staffId") ?? ""),
    dateTime: String(formData.get("dateTime") ?? ""),
    reason: String(formData.get("reason") ?? ""),
  };

  const parsed = ScheduleSchema.safeParse(rawValues);
  if (!parsed.success) {
    return {
      status: "field-error",
      values: rawValues,
      fieldErrors: fieldErrorsOf(parsed.error),
    };
  }
  const fields = parsed.data;
  const instant = new Date(fields.dateTime).toISOString();

  const supabase = await createSupabaseServerClient();

  // The booking target must be an ACTIVE healthcare professional.
  const { data: staff } = await supabase
    .from("profiles")
    .select("role, status")
    .eq("id", fields.staffId)
    .maybeSingle();
  if (!staff || staff.role !== "healthcare_professional" || staff.status !== "active") {
    return {
      status: "field-error",
      values: rawValues,
      fieldErrors: { staffId: "Choose an active healthcare professional." },
    };
  }

  // Patient must exist.
  const { data: patient } = await supabase
    .from("patients")
    .select("id")
    .eq("id", fields.patientId)
    .maybeSingle();
  if (!patient) {
    return {
      status: "field-error",
      values: rawValues,
      fieldErrors: { patientId: "That patient no longer exists." },
    };
  }

  // Alternative flow (UC-09): the slot may have been taken while the form was
  // open — recheck before insert; the partial unique index is the final arbiter.
  const { data: clash } = await supabase
    .from("appointments")
    .select("id")
    .eq("staff_id", fields.staffId)
    .eq("date_time", instant)
    .eq("status", "scheduled")
    .maybeSingle();
  if (clash) {
    return { status: "failed", values: rawValues, message: SLOT_TAKEN };
  }

  const { data: booked, error } = await supabase
    .from("appointments")
    .insert({
      patient_id: fields.patientId,
      staff_id: fields.staffId,
      scheduled_by: actor.id,
      date_time: instant,
      reason: fields.reason ?? null,
      status: "scheduled",
    })
    .select("id")
    .single();

  if (error || !booked) {
    if (error?.code === "23505") {
      return { status: "failed", values: rawValues, message: SLOT_TAKEN };
    }
    return {
      status: "failed",
      values: rawValues,
      message: "Could not schedule the appointment. Please try again.",
    };
  }

  await writeAuditLog(actor.id, "INSERT_APPOINTMENT", "appointments", booked.id);

  revalidatePath("/appointments");
  redirect(`/appointments?notice=scheduled&date=${instant.slice(0, 10)}`);
}

// --- UC-10 reschedule / cancel ---

/** UC-10 · FR-16 — moves a scheduled appointment to a new free slot. */
export async function rescheduleAppointment(
  _prevState: AppointmentActionState,
  formData: FormData,
): Promise<AppointmentActionState> {
  const actor = await requirePermission("appointments.schedule");

  const rawValues = {
    id: String(formData.get("id") ?? ""),
    dateTime: String(formData.get("dateTime") ?? ""),
    reason: String(formData.get("reason") ?? ""),
  };

  const parsed = RescheduleSchema.safeParse(rawValues);
  if (!parsed.success) {
    return {
      status: "field-error",
      values: rawValues,
      fieldErrors: fieldErrorsOf(parsed.error),
    };
  }

  const supabase = await createSupabaseServerClient();
  const instant = new Date(parsed.data.dateTime).toISOString();

  const { data: appt } = await supabase
    .from("appointments")
    .select("status, staff_id, patient_id")
    .eq("id", parsed.data.id)
    .maybeSingle();
  if (!appt) {
    return { status: "failed", values: rawValues, message: "That appointment no longer exists." };
  }
  if (appt.status !== "scheduled") {
    return {
      status: "failed",
      values: rawValues,
      message: "Completed or cancelled appointments cannot be rescheduled.",
    };
  }

  // Slot-taken race (UC-10 alternative flow), excluding this appointment itself.
  const { data: clash } = await supabase
    .from("appointments")
    .select("id")
    .eq("staff_id", appt.staff_id)
    .eq("date_time", instant)
    .eq("status", "scheduled")
    .neq("id", parsed.data.id)
    .maybeSingle();
  if (clash) {
    return { status: "failed", values: rawValues, message: SLOT_TAKEN };
  }

  const { error } = await supabase
    .from("appointments")
    .update({ date_time: instant, reason: parsed.data.reason ?? null })
    .eq("id", parsed.data.id);

  if (error) {
    if (error.code === "23505") {
      return { status: "failed", values: rawValues, message: SLOT_TAKEN };
    }
    return {
      status: "failed",
      values: rawValues,
      message: "Could not reschedule. Please try again.",
    };
  }

  await writeAuditLog(actor.id, "RESCHEDULE_APPOINTMENT", "appointments", parsed.data.id);

  revalidatePath(`/appointments/${parsed.data.id}`);
  revalidatePath("/appointments");
  redirect(`/appointments?notice=rescheduled&date=${instant.slice(0, 10)}`);
}

/** UC-10 · FR-16 — cancels a scheduled appointment (confirm dialog upstream). */
export async function cancelAppointment(formData: FormData): Promise<void> {
  const actor = await requirePermission("appointments.schedule");

  const idParsed = AppointmentIdSchema.safeParse(String(formData.get("id") ?? ""));
  if (!idParsed.success) redirect("/appointments?notice=error");

  const supabase = await createSupabaseServerClient();
  const { data: appt } = await supabase
    .from("appointments")
    .select("status, date_time")
    .eq("id", idParsed.data)
    .maybeSingle();
  if (!appt) redirect("/appointments?notice=err-not-found");

  if (appt.status !== "scheduled") {
    redirect(`/appointments/${idParsed.data}?notice=err-terminal`);
  }

  const { error } = await supabase
    .from("appointments")
    .update({ status: "cancelled" })
    .eq("id", idParsed.data);
  if (error) redirect("/appointments?notice=error");

  await writeAuditLog(actor.id, "CANCEL_APPOINTMENT", "appointments", idParsed.data);

  revalidatePath("/appointments");
  revalidatePath(`/appointments/${idParsed.data}`);
  redirect(`/appointments?notice=cancelled&date=${appt.date_time.slice(0, 10)}`);
}
```

**Actual behavior.** Checks scheduling capability, validates inputs, verifies booking target professional/patient, checks exact slot clashes, persists, maps unique errors and audits.

**Internal documentation (outside the source).**

- Lines 37–85 validate and require an active H and existing patient for new booking.
- Lines 89–115 precheck scheduled staff instant; DB 23505 covers either partial index. Lines 124–127 audit then redirect.
- Lines 137–181 read existing scheduled appointment and exclude its ID from clash query. Lines 186–206 update time/reason, map conflict, audit and redirect.
- Lines 211–238 check scheduled row then update status to cancelled, audit and redirect.

**Limitations / discrepancies.** No action verifies generator membership. Reschedule does not repeat the active-H query. Status is checked before an update filtered only by ID, allowing races; audit is separate. No completed/no_show mutation is defined. Redirect date uses stored/UTC slicing rather than a common EAT date helper, though normal clinic slots stay on the same date.

### APT-05 — Professional slot-availability API

- **Relative source:** `app/api/appointments/slots/route.ts`
- **Symbols / block:** GET /api/appointments/slots
- **Exact inclusive lines:** 1–57
- **Traceability:** FR-14/15; UC-09; TC-10
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "APT-05", "path": "app/api/appointments/slots/route.ts", "start": 1, "end": 57, "sha256": "4e87973c70c2e82afe5c81bfe5bd18300ab3fc3c840ad725fd82341a2407b203", "fence_newline_added": true} -->
```typescript
import { NextResponse, type NextRequest } from "next/server";

import { ADDIS_UTC_OFFSET, generateDaySlots, todayInAddis } from "@/lib/constants";
import { getCurrentProfile } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/**
 * FR-14 — available time slots per healthcare professional for one Addis
 * calendar date. Returns only future, clinic-hours slots; booked ones carry
 * available:false so the UI can render them greyed out.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  const profile = await getCurrentProfile();
  if (!profile || profile.status !== "active") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const staffId = request.nextUrl.searchParams.get("staff") ?? "";
  const date = request.nextUrl.searchParams.get("date") ?? "";
  if (!/^[0-9a-f-]{36}$/i.test(staffId) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: "Invalid query." }, { status: 400 });
  }
  if (date < todayInAddis()) {
    return NextResponse.json({ slots: [] });
  }

  const slots = generateDaySlots(date);
  if (slots.length === 0) {
    return NextResponse.json({ slots: [], closed: true });
  }

  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("appointments")
    .select("date_time")
    .eq("staff_id", staffId)
    .eq("status", "scheduled")
    .gte("date_time", `${date}T00:00:00${ADDIS_UTC_OFFSET}`)
    .lte("date_time", `${date}T23:59:59${ADDIS_UTC_OFFSET}`);

  const booked = new Set(
    ((data ?? []) as { date_time: string }[]).map((row) => Date.parse(row.date_time)),
  );
  const nowMs = Date.now();

  return NextResponse.json({
    slots: slots.map((iso) => {
      const ms = Date.parse(iso);
      return {
        iso,
        label: iso.slice(11, 16),
        available: ms > nowMs && !booked.has(ms),
      };
    }),
    closed: false,
  });
}
```

**Actual behavior.** Rejects inactive callers/malformed query shape, returns empty past dates/Sunday closure, reads scheduled professional bookings and marks future unbooked instants available.

**Internal documentation (outside the source).**

- Lines 13–24 check active profile and query shape/past date. Lines 27–29 handle no generated slots.
- Lines 33–43 select scheduled dates within EAT day bounds and build a millisecond set.
- Lines 46–55 return iso/label/available and closure flag.

**Limitations / discrepancies.** No scheduling grant or selected-professional role/activity check; query errors are treated as no bookings. Patient conflicts are not part of this response. Slot availability is a read snapshot, not a reservation.

### APT-06 — Slot lookup, stale response handling and UI restrictions

- **Relative source:** `components/slot-picker.tsx`
- **Symbols / block:** SlotPicker, SlotState
- **Exact inclusive lines:** 1–158
- **Traceability:** FR-14/15/16; NFR-05; TC-10/11
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "APT-06", "path": "components/slot-picker.tsx", "start": 1, "end": 158, "sha256": "4c0c7b9a046cc2190ec51bbb5ff5d5a27485e56662ed296084ff0492e4a6298f", "fence_newline_added": false} -->
```tsx
"use client";

import { useEffect, useState } from "react";

import { todayInAddis } from "@/lib/constants";

interface Slot {
  iso: string;
  label: string;
  available: boolean;
}

interface SlotState {
  /** The (staff|date|exclude) request this state answers — stale renders as loading. */
  key: string;
  slots: Slot[] | null;
  closed: boolean;
  error: string | null;
}

/**
 * FR-14 — fetches and renders the available slots for one (staff, date) pair.
 * State is keyed by the request parameters: renders with a stale key show the
 * loading state without synchronous setState inside the effect.
 */
export function SlotPicker({
  staffId,
  date,
  selected,
  onSelect,
  excludeIso,
}: {
  staffId: string;
  date: string;
  selected: string | null;
  onSelect: (iso: string) => void;
  /** While rescheduling, the appointment's current slot is not "taken". */
  excludeIso?: string | null;
}): React.ReactElement {
  const requestKey = `${staffId}|${date}|${excludeIso ?? ""}`;
  const [state, setState] = useState<SlotState>({ key: "", slots: null, closed: false, error: null });

  const validParams =
    /^[0-9a-f-]{36}$/i.test(staffId) && /^\d{4}-\d{2}-\d{2}$/.test(date);
  const stale = state.key !== requestKey;

  useEffect(() => {
    if (!validParams) return;
    let cancelled = false;
    fetch(`/api/appointments/slots?staff=${staffId}&date=${date}`)
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return (await res.json()) as { slots: Slot[]; closed?: boolean };
      })
      .then((body) => {
        if (cancelled) return;
        const normalized = body.slots.map((slot) => {
          if (excludeIso && Date.parse(slot.iso) === Date.parse(excludeIso)) {
            return { ...slot, available: Date.parse(slot.iso) > Date.now() };
          }
          return slot;
        });
        setState({ key: requestKey, slots: normalized, closed: Boolean(body.closed), error: null });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setState({
          key: requestKey,
          slots: [],
          closed: false,
          error: err instanceof Error ? err.message : "Could not load slots.",
        });
      });
    return () => {
      cancelled = true;
    };
  }, [requestKey, staffId, date, excludeIso, validParams]);

  if (!validParams) {
    return (
      <p className="rounded-2xl bg-surface px-4 py-3 text-sm text-gray-500">
        Choose a healthcare professional to load available slots.
      </p>
    );
  }

  if (stale) {
    return (
      <p className="text-sm text-gray-500" aria-live="polite">
        Loading available slots…
      </p>
    );
  }

  if (state.error) {
    return (
      <p role="alert" className="animate-pop-in rounded-2xl border-l-4 border-status-cancelled bg-[#fae3e2]/60 px-4 py-3 text-sm text-gray-700">
        Could not load time slots. Please try again.
      </p>
    );
  }

  if (state.closed) {
    return (
      <p className="rounded-2xl bg-surface px-4 py-3 text-sm text-gray-500">
        The clinic is closed on {date} (Sundays). Pick another day.
      </p>
    );
  }

  const slots = state.slots ?? [];
  const selectable = slots.filter((slot) => slot.available);
  if (selectable.length === 0) {
    return (
      <p className="rounded-2xl bg-surface px-4 py-3 text-sm text-gray-500">
        No free slots on {date}
        {date === todayInAddis() ? " (remaining today)" : ""}. Try another day.
      </p>
    );
  }

  return (
    <fieldset>
      <legend className="text-xs font-bold uppercase tracking-wider text-gray-400">
        Available time slots
      </legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {slots.map((slot) => {
          const isSelected = selected !== null && Date.parse(selected) === Date.parse(slot.iso);
          const enabled = slot.available || isSelected;
          return (
            <button
              key={slot.iso}
              type="button"
              disabled={!enabled}
              aria-pressed={isSelected}
              onClick={() => enabled && onSelect(slot.iso)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy active:scale-[0.95] ${
                isSelected
                  ? "border-accent bg-accent text-white shadow-pop"
                  : enabled
                    ? "border-gray-200 bg-white text-navy hover:-translate-y-0.5 hover:border-accent hover:shadow-soft"
                    : "cursor-not-allowed border-gray-100 bg-surface text-gray-300"
              }`}
            >
              {slot.label}
              {!slot.available && !isSelected ? " (booked)" : ""}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-xs text-gray-400">
        {selectable.length} of {slots.length} slots free · 30-minute visits · 09:00–17:00
      </p>
    </fieldset>
  );
}

```

**Actual behavior.** Fetches when professional/date/exclusion changes, avoids stale updates, adjusts the current reschedule slot and renders loading/error/closed/free-slot states.

**Internal documentation (outside the source).**

- Lines 40–45 key state and validate query shape. Lines 47–77 fetch and ignore cancelled/stale work.
- Lines 57–60 treat the current reschedule instant as selectable only if future.
- Lines 79–118 provide loading/error/closed/no-free states. Lines 128–147 set disabled and selected states.

**Limitations / discrepancies.** No polling or realtime refresh exists. A slot becoming past/taken after selection is not independently prevented by the UI until a new lookup; server/index checks remain necessary. A conflict action does not automatically refresh the same request parameters.

### APT-07 — Calendar constants, date shifts and status parsing

- **Relative source:** `app/(app)/appointments/page.tsx`
- **Symbols / block:** ALL_STATUSES, ZERO_UUID, shiftDate, monthShift, monthEnd, parseStatuses, SELECT
- **Exact inclusive lines:** 31–70
- **Traceability:** FR-17; UC-11; TC-12
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "APT-07", "path": "app/(app)/appointments/page.tsx", "start": 31, "end": 70, "sha256": "4f247d0629654b15abc119d268d1e703b16fe05dbb68f2be5f2c6f093d04a104", "fence_newline_added": false} -->
```tsx
const ALL_STATUSES: AppointmentStatus[] = [
  "scheduled",
  "completed",
  "cancelled",
  "no_show",
];

const ZERO_UUID = "00000000-0000-0000-0000-000000000000";

function shiftDate(dateISO: string, days: number): string {
  return new Date(Date.parse(`${dateISO}T00:00:00Z`) + days * 86_400_000)
    .toISOString()
    .slice(0, 10);
}

function monthShift(dateISO: string, delta: number): string {
  const d = new Date(`${dateISO.slice(0, 7)}-01T00:00:00Z`);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + delta, 1))
    .toISOString()
    .slice(0, 10);
}

function monthEnd(dateISO: string): string {
  const d = new Date(`${dateISO.slice(0, 7)}-01T00:00:00Z`);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0))
    .toISOString()
    .slice(0, 10);
}

function parseStatuses(raw: unknown): AppointmentStatus[] {
  if (typeof raw !== "string" || raw.length === 0) return [...ALL_STATUSES];
  const set = raw
    .split(",")
    .map((s) => s.trim())
    .filter((s): s is AppointmentStatus => (ALL_STATUSES as string[]).includes(s));
  return [...new Set(set)];
}

const SELECT =
  "id, date_time, status, reason, patient_id, patient:patients(id, full_name, patient_code), hp:profiles!appointments_staff_id_fkey(full_name)";
```

**Actual behavior.** Defines accepted status filters, date shifts/month bounds and selected event fields.

**Internal documentation (outside the source).**

- Lines 40–57 use UTC calendar arithmetic.
- Lines 60–66 treat missing/empty status as all statuses, sanitize known values and remove duplicates.

**Limitations / discrepancies.** Query date shape elsewhere is not true calendar validation. Empty-string filter semantics interact with APT-09 to prevent selecting zero statuses.

### APT-08 — Calendar role/context, range queries and now-line calculations

- **Relative source:** `app/(app)/appointments/page.tsx`
- **Symbols / block:** AppointmentsPage contiguous query/view-model body
- **Exact inclusive lines:** 80–174
- **Traceability:** FR-17; UC-11; TC-12
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "APT-08", "path": "app/(app)/appointments/page.tsx", "start": 80, "end": 174, "sha256": "acc67a200d52cdac4345724ab903a00e01cd0f2842928de00f650dae488f1228", "fence_newline_added": false} -->
```tsx
  const profile = await getCurrentProfile();
  if (!profile || profile.status !== "active") redirect("/login");

  const params = await searchParams;
  const rawDate = typeof params.date === "string" ? params.date : "";
  const date = /^\d{4}-\d{2}-\d{2}$/.test(rawDate) ? rawDate : todayInAddis();
  const view = params.view === "day" || params.view === "month" ? params.view : "week";
  const staffFilter =
    typeof params.staff === "string" && /^[0-9a-f-]{36}$/i.test(params.staff)
      ? params.staff
      : "";
  const tab = params.tab === "service" ? "service" : "team";
  const shownStatuses = parseStatuses(params.status);
  const notice =
    typeof params.notice === "string" ? NOTICES[params.notice] : undefined;
  const today = todayInAddis();

  const maySchedule = await can(profile.role, "appointments.schedule");

  const supabase = await createSupabaseServerClient();
  const { data: hpsData } = await supabase
    .from("profiles")
    .select("id, full_name")
    .eq("role", "healthcare_professional")
    .eq("status", "active")
    .order("full_name");
  const hps = (hpsData ?? []) as { id: string; full_name: string }[];
  const weekStart = mondayOf(date);
  const monthFirst = `${date.slice(0, 7)}-01`;
  const rangeStart =
    view === "month" ? monthFirst : view === "week" ? weekStart : date;
  const rangeEnd =
    view === "month" ? monthEnd(date) : view === "week" ? shiftDate(weekStart, 6) : date;

  // Range rows (grid + chips) and month rows (mini-cal dots + month view).
  const load = async (start: string, end: string): Promise<ScheduleEvent[]> => {
    let q = supabase
      .from("appointments")
      .select(SELECT)
      .gte("date_time", `${start}T00:00:00${ADDIS_UTC_OFFSET}`)
      .lte("date_time", `${end}T23:59:59${ADDIS_UTC_OFFSET}`)
      .order("date_time", { ascending: true });
    if (staffFilter) q = q.eq("staff_id", staffFilter);
    if (shownStatuses.length === 0) q = q.eq("id", ZERO_UUID);
    else if (shownStatuses.length < ALL_STATUSES.length)
      q = q.in("status", shownStatuses);
    const { data } = await q;
    return (data ?? []) as unknown as ScheduleEvent[];
  };
  const [events, monthEvents] = await Promise.all([
    load(rangeStart, rangeEnd),
    load(monthFirst, monthEnd(date)),
  ]);

  const days =
    view === "week"
      ? Array.from({ length: 7 }, (_, i) => shiftDate(weekStart, i))
      : [date];
  const eventDays = [...new Set(monthEvents.map((e) => addisDateKey(e.date_time)))];

  const nowLabel = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Africa/Addis_Ababa",
  }).format(new Date());
  const [nh, nm] = nowLabel.split(":").map(Number);
  const nowMinutes = nh * 60 + nm;
  const now =
    days.includes(today) && nowMinutes >= 9 * 60 && nowMinutes <= 17 * 60
      ? { minutes: nowMinutes, label: nowLabel }
      : null;

  const step = view === "week" ? 7 : view === "day" ? 1 : 0;
  const prevDate = view === "month" ? monthShift(date, -1) : shiftDate(date, -step);
  const nextDate = view === "month" ? monthShift(date, 1) : shiftDate(date, step);

  const fmt = (iso: string, opts: Intl.DateTimeFormatOptions): string =>
    new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: "UTC" }).format(
      new Date(`${iso}T12:00:00Z`),
    );
  const rangeLabel =
    view === "month"
      ? fmt(date, { month: "long", year: "numeric" })
      : view === "day"
        ? fmt(date, {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        : `${fmt(weekStart, { day: "numeric", month: "short" })} – ${fmt(
            shiftDate(weekStart, 6),
            { day: "numeric", month: "short", year: "numeric" },
          )}`;
```

**Actual behavior.** Checks active profile, chooses day/week/month, loads active professionals, queries filtered date ranges/month events, derives highlighted dates and current EAT line.

**Internal documentation (outside the source).**

- Lines 80–105 resolve active operator, URL options and H choices.
- Lines 109–132 load range/month appointment joins with optional staff/status filters.
- Lines 140–174 derive EAT now and date labels/navigation.

**Limitations / discrepancies.** Internal body statements rely on module imports and helpers in APT-01/02/07. H calendar is clinic-wide unless filtered. No application pagination/error handling; now-line is calculated at request render, not a continuously updated timer.

### APT-09 — Calendar URL state preservation

- **Relative source:** `app/(app)/appointments/page.tsx`
- **Symbols / block:** ScheduleScreen nested urlFor function
- **Exact inclusive lines:** 221–234
- **Traceability:** FR-17; NFR-05; TC-12
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "APT-09", "path": "app/(app)/appointments/page.tsx", "start": 221, "end": 234, "sha256": "debdd3142ef1491ac815eb2f25f2888464c84ddf46cda823db838d9b5d76f21d", "fence_newline_added": false} -->
```tsx
  const urlFor = (over: Record<string, string | undefined>): string => {
    const merged: Record<string, string | undefined> = {
      view: p.view,
      date: p.date,
      staff: p.staffFilter || undefined,
      status: p.shownStatuses.length < 4 ? p.shownStatuses.join(",") : undefined,
      tab: p.tab === "service" ? "service" : undefined,
      ...over,
    };
    const sp = new URLSearchParams();
    for (const [k, v] of Object.entries(merged)) if (v) sp.set(k, v);
    const qs = sp.toString();
    return qs ? `/appointments?${qs}` : "/appointments";
  };
```

**Actual behavior.** Combines current view/date/staff/status/tab with overrides to produce calendar links.

**Internal documentation (outside the source).**

- Lines 222–229 merge URL state.
- Line 231 skips falsy values before building query text.

**Limitations / discrepancies.** An empty status set becomes an empty string and is omitted, returning to all statuses. Other month-to-day components do not retain every filter. This is the complete nested function expression, not a replacement implementation.

**DB versus UI restrictions:** generated slots/API/picker enforce presentation of 09:00–16:30 EAT starts and Sunday closure; the action schema enforces UUIDs and a parseable future-ish instant; SQL-04 enforces uniqueness only for equal scheduled starts per H or patient. There is no interval-exclusion constraint or independent database clinic-hours/alignment rule. Cancelling/completing removes a row from the partial uniqueness predicate. Simultaneous exact-slot saves should be arbitrated by the indexes when installed, but no concurrency test was executed during extraction.

## 10. Actual source-code excerpts for reporting

### REP-01 — Complete report engine and CSV serializer

- **Relative source:** `lib/reports/data.ts`
- **Symbols / block:** REPORT_TYPES, REPORT_LABELS, ReportParams/Result, rangeBounds, isReportType, validRange, buildReport, toCsv
- **Exact inclusive lines:** 1–181
- **Traceability:** FR-18/19; UC-12; NFR-01/08/10; TC-13
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "REP-01", "path": "lib/reports/data.ts", "start": 1, "end": 181, "sha256": "d2672c34d4052b79db9c79a43d3a494b94fc3245812c6e890e47d461e8f10537", "fence_newline_added": false} -->
```typescript
import { ADDIS_UTC_OFFSET } from "@/lib/constants";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { AppointmentStatus } from "@/types/database";

/**
 * UC-12 · FR-18 — report engine shared by the on-screen page and the CSV
 * exporter. Every report is a date-range query with a row cap (NFR-01/08:
 * lists that can grow must be bounded) and a normalised tabular shape.
 */

export const REPORT_TYPES = ["registrations", "appointments", "staff-activity"] as const;
export type ReportType = (typeof REPORT_TYPES)[number];

export const REPORT_LABELS: Record<ReportType, string> = {
  registrations: "Patient registrations",
  appointments: "Appointment statistics",
  "staff-activity": "Staff activity (audit trail)",
};

export interface ReportParams {
  type: ReportType;
  from: string; // YYYY-MM-DD (Addis calendar)
  to: string;
}

export interface ReportResult {
  title: string;
  columns: string[];
  rows: string[][];
  summary: { label: string; value: string }[];
  truncated: boolean;
}

const ROW_CAP = 500;

function rangeBounds(from: string, to: string): { gte: string; lte: string } {
  return {
    gte: `${from}T00:00:00${ADDIS_UTC_OFFSET}`,
    lte: `${to}T23:59:59${ADDIS_UTC_OFFSET}`,
  };
}

const dateFmt = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" });
const timeFmt = new Intl.DateTimeFormat("en-GB", { timeStyle: "short" });

export function isReportType(value: string | undefined): value is ReportType {
  return (REPORT_TYPES as readonly string[]).includes(value ?? "");
}

export function validRange(from: string, to: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(from) && /^\d{4}-\d{2}-\d{2}$/.test(to) && from <= to;
}

// --- buildReport ---

export async function buildReport(params: ReportParams): Promise<ReportResult> {
  const supabase = await createSupabaseServerClient();
  const { gte, lte } = rangeBounds(params.from, params.to);

  if (params.type === "registrations") {
    const { data, count } = await supabase
      .from("patients")
      .select("patient_code, full_name, date_of_birth, gender, phone, created_at, registrar:profiles(full_name)", { count: "exact" })
      .gte("created_at", gte)
      .lte("created_at", lte)
      .order("created_at", { ascending: false })
      .limit(ROW_CAP);

    const rows = (data ?? []) as unknown as {
      patient_code: string; full_name: string; date_of_birth: string;
      gender: string; phone: string | null; created_at: string;
      registrar: { full_name: string } | null;
    }[];

    return {
      title: REPORT_LABELS.registrations,
      columns: ["Code", "Full name", "Date of birth", "Gender", "Phone", "Registered at", "Registered by"],
      rows: rows.map((r) => [
        r.patient_code,
        r.full_name,
        dateFmt.format(new Date(r.date_of_birth)),
        r.gender.charAt(0).toUpperCase() + r.gender.slice(1),
        r.phone ?? "—",
        dateFmt.format(new Date(r.created_at)),
        r.registrar?.full_name ?? "—",
      ]),
      summary: [{ label: "Total registrations", value: String(count ?? rows.length) }],
      truncated: (count ?? 0) > ROW_CAP,
    };
  }

  if (params.type === "appointments") {
    const { data, count } = await supabase
      .from("appointments")
      .select("date_time, status, reason, patient:patients(full_name, patient_code), hp:profiles!appointments_staff_id_fkey(full_name)", { count: "exact" })
      .gte("date_time", gte)
      .lte("date_time", lte)
      .order("date_time", { ascending: false })
      .limit(ROW_CAP);

    const rows = (data ?? []) as unknown as {
      date_time: string; status: AppointmentStatus; reason: string | null;
      patient: { full_name: string; patient_code: string } | null;
      hp: { full_name: string } | null;
    }[];

    const byStatus = rows.reduce<Record<string, number>>((acc, r) => {
      acc[r.status] = (acc[r.status] ?? 0) + 1;
      return acc;
    }, {});

    return {
      title: REPORT_LABELS.appointments,
      columns: ["Date", "Time", "Patient", "Code", "Professional", "Status", "Reason"],
      rows: rows.map((r) => [
        dateFmt.format(new Date(r.date_time)),
        timeFmt.format(new Date(r.date_time)),
        r.patient?.full_name ?? "—",
        r.patient?.patient_code ?? "—",
        r.hp?.full_name ?? "—",
        r.status === "no_show" ? "No-show" : r.status.charAt(0).toUpperCase() + r.status.slice(1),
        r.reason ?? "—",
      ]),
      summary: [
        { label: "Total appointments", value: String(count ?? rows.length) },
        { label: "Scheduled", value: String(byStatus.scheduled ?? 0) },
        { label: "Completed", value: String(byStatus.completed ?? 0) },
        { label: "Cancelled", value: String(byStatus.cancelled ?? 0) },
        { label: "No-shows", value: String(byStatus.no_show ?? 0) },
      ],
      truncated: (count ?? 0) > ROW_CAP,
    };
  }

  // staff-activity
  const { data, count } = await supabase
    .from("audit_logs")
    .select("timestamp, action, target_entity, target_id, actor:profiles(full_name)", { count: "exact" })
    .gte("timestamp", gte)
    .lte("timestamp", lte)
    .order("timestamp", { ascending: false })
    .limit(ROW_CAP);

  const rows = (data ?? []) as unknown as {
    timestamp: string; action: string; target_entity: string | null;
    target_id: string | null; actor: { full_name: string } | null;
  }[];

  const byStaff = rows.reduce<Record<string, number>>((acc, r) => {
    const name = r.actor?.full_name ?? "—";
    acc[name] = (acc[name] ?? 0) + 1;
    return acc;
  }, {});

  return {
    title: REPORT_LABELS["staff-activity"],
    columns: ["Timestamp", "Staff", "Action", "Target entity", "Target id"],
    rows: rows.map((r) => [
      new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date(r.timestamp)),
      r.actor?.full_name ?? "(deleted account)",
      r.action,
      r.target_entity ?? "—",
      r.target_id ?? "—",
    ]),
    summary: [
      { label: "Total events in range", value: String(count ?? rows.length) },
      ...Object.entries(byStaff)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([name, n]) => ({ label: `Events by ${name}`, value: String(n) })),
    ],
    truncated: (count ?? 0) > ROW_CAP,
  };
}

/** CSV serialisation with proper quoting/escaping (FR-19). */
export function toCsv(columns: string[], rows: string[][]): string {
  const cell = (value: string): string =>
    /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
  return [columns.map(cell).join(","), ...rows.map((r) => r.map(cell).join(","))].join("\r\n");
}
```

**Actual behavior.** Builds patient registration, appointment and staff-audit reports over EAT bounds; limits detail rows to 500; formats output and serializes CSV.

**Internal documentation (outside the source).**

- Lines 11–34 define types/shapes and ROW_CAP=500. Lines 36–51 form bounds and perform type/date-shape validation.
- Lines 60–89 query patient created_at and exact total. Lines 92–131 query appointments and reduce status counts only from fetched rows.
- Lines 135–172 query audit timestamps and group the fetched subset by actor display name for top staff.
- Lines 177–180 quote comma/quote/LF cells, escape double quotes and join CRLF rows.

**Limitations / discrepancies.** Calendar-invalid dates pass shape checks; many formatters use server timezone; end bound omits fractional last-second instants; totals can be full-range while status/staff subtotals use 500 rows. Query errors are ignored. CSV lacks formula neutralization and CR-only quoting; export truncation/summary is not encoded in CSV.

### REP-02 — Administrator-only CSV export route

- **Relative source:** `app/(app)/admin/reports/export/route.ts`
- **Symbols / block:** GET /admin/reports/export
- **Exact inclusive lines:** 1–38
- **Traceability:** FR-03/18/19; UC-12; TC-13/14
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "REP-02", "path": "app/(app)/admin/reports/export/route.ts", "start": 1, "end": 38, "sha256": "97f690816c1e522fb2017aeb7cc6b831f07638b6582204ef22c87b2bac475d5e", "fence_newline_added": true} -->
```typescript
import { NextResponse, type NextRequest } from "next/server";

import { getCurrentProfile } from "@/lib/auth/session";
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
  if (profile.role !== "administrator") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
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

**Actual behavior.** Requires active administrator, validates report/date query, calls the shared builder and returns a CSV attachment.

**Internal documentation (outside the source).**

- Lines 11–16 return 401 or 403 for profile/role failure.
- Lines 19–29 validate parameters and build/serialize. Lines 31–36 set CSV type and attachment filename.

**Limitations / discrepancies.** The route does not consult reports.generate; report and CSV share the cap/calculation issues in REP-01. No native PDF response or explicit sensitive-response cache directive is implemented here.

### REP-03 — Report controls, range generation, summaries and output states

- **Relative source:** `app/(app)/admin/reports/page.tsx`
- **Symbols / block:** ReportsPage
- **Exact inclusive lines:** 1–186
- **Traceability:** FR-18/19; UC-12; TC-13/14
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "REP-03", "path": "app/(app)/admin/reports/page.tsx", "start": 1, "end": 186, "sha256": "76c2cd229ff021f473ea2610918b202488de601c52eae21441c2e30c50186bf8", "fence_newline_added": false} -->
```tsx
import type { Metadata } from "next";
import Link from "next/link";

import { PrintButton } from "@/components/print-button";import { requireAdministrator } from "@/lib/auth/session";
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
  await requireAdministrator();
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

  return (
    <div className="mx-auto w-full max-w-6xl">
      <Link
        href="/dashboard"
        className="text-sm font-medium text-navy underline-offset-2 hover:underline focus-visible:underline focus-visible:outline-none print:hidden"
      >
        ← Back to dashboard
      </Link>

      <h1 className="mt-4 font-display text-2xl font-bold text-gray-900">Administrative reports</h1>
      <p className="mt-1 text-sm text-gray-600">
        Generate date-range reports, view them on screen, print (or save as PDF) and
        export CSV — UC-12.
      </p>

      {/* --- PARAMETERS (hidden in print) --- */}
      <form
        action="/admin/reports"
        method="get"
        className="mt-6 grid items-end gap-4 rounded-3xl bg-white p-5 shadow-soft sm:grid-cols-[1.4fr_1fr_1fr_auto] print:hidden"
      >
        <div>
          <label htmlFor="type" className={labelClasses}>
            Report
          </label>
          <select id="type" name="type" defaultValue={type} className={inputClasses}>
            {REPORT_TYPES.map((value) => (
              <option key={value} value={value}>
                {REPORT_LABELS[value]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="from" className={labelClasses}>
            From
          </label>
          <input id="from" name="from" type="date" defaultValue={from} max={today} className={inputClasses} />
        </div>
        <div>
          <label htmlFor="to" className={labelClasses}>
            To
          </label>
          <input id="to" name="to" type="date" defaultValue={to} max={today} className={inputClasses} />
        </div>
        <button
          type="submit"
          className="h-[42px] rounded-full bg-accent px-6 font-display text-sm font-bold text-white shadow-pop transition-all hover:-translate-y-0.5 hover:bg-navy-light hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
        >
          Generate
        </button>
      </form>

      {!rangeOk && (
        <p role="alert" className="mt-6 rounded-2xl border-l-4 border-status-cancelled bg-white px-4 py-3 text-sm text-gray-800 shadow-soft">
          The date range is invalid — “From” must be on or before “To”.
        </p>
      )}

      {report && (
        <section className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-gray-900">{report.title}</h2>
              <p className="text-sm text-gray-500">
                {from} → {to}
              </p>
            </div>
            <div className="flex gap-3 print:hidden">
              <PrintButton />
              <a
                href={exportHref}
                className="rounded-full bg-accent px-5 py-2.5 font-display text-sm font-bold text-white shadow-pop transition-all hover:-translate-y-0.5 hover:bg-navy-light hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                Export CSV
              </a>
            </div>
          </div>

          {/* --- SUMMARY CHIPS --- */}
          <div className="mt-4 flex flex-wrap gap-2">
            {report.summary.map((chip) => (
              <span
                key={chip.label}
                className="inline-flex items-center gap-2 rounded-full bg-navy-tint px-3 py-1 text-xs font-semibold text-navy"
              >
                {chip.label}
                <span className="rounded-full bg-white px-2 py-0.5">{chip.value}</span>
              </span>
            ))}
          </div>

          {report.truncated && (
            <p className="mt-3 rounded-2xl border-l-4 border-status-no-show bg-[#f5ebd8]/60 px-4 py-2.5 text-xs text-gray-600">
              Showing the latest 500 rows — the full count is in the summary. Narrow the
              date range to see everything on screen.
            </p>
          )}

          {/* --- REPORT TABLE --- */}
          {report.rows.length === 0 ? (
            <div className="mt-4 rounded-3xl bg-white p-10 text-center shadow-soft">
              <p className="text-sm font-semibold text-gray-800">No data for this range</p>
              <p className="mt-1 text-sm text-gray-500">Try a wider date range.</p>
            </div>
          ) : (
            <>
              <p className="mt-4 text-xs text-gray-400 lg:hidden">
                Swipe the table sideways to see all columns.
              </p>
              <div className="mt-2 overflow-x-auto rounded-3xl bg-white shadow-soft lg:mt-4">
                <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-navy-tint text-xs uppercase tracking-wider text-navy">
                  <tr>
                    {report.columns.map((column) => (
                      <th key={column} scope="col" className="px-4 py-3 first:rounded-tl-2xl last:rounded-tr-2xl">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {report.rows.map((row, index) => (
                    <tr key={index} className="even:bg-gray-50/60">
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex} className="px-4 py-2.5 text-gray-700">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
}



```

**Actual behavior.** Gates administrator, defaults to a 30-day window, validates range, builds report and renders type/date controls, summary, cap/empty/table states and output controls.

**Internal documentation (outside the source).**

- Line 26 requires A directly. Lines 29–41 choose type/range, build only when rangeOk and form export link.
- Lines 96–99 show range errors; 111–118 expose printing and CSV.
- Lines 135–146 show row-cap and no-data messages.

**Limitations / discrepancies.** reports.generate is not checked. Date controls max=today are UI restrictions only; shape-valid future/invalid dates can reach server logic. Detail cap notice does not fix capped subtotals. Printing has not been visually tested.

### REP-04 — Browser print-to-PDF control

- **Relative source:** `components/print-button.tsx`
- **Symbols / block:** PrintButton
- **Exact inclusive lines:** 1–14
- **Traceability:** FR-19; UC-12; TC-13
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "REP-04", "path": "components/print-button.tsx", "start": 1, "end": 14, "sha256": "0575146ccea4cd0989e711903a50a963c48de37c6e40340df829d28d11cd72ca", "fence_newline_added": false} -->
```tsx
"use client";

/** FR-19 — print (→ print-to-PDF) support for the report view. */
export function PrintButton(): React.ReactElement {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-xl border border-navy bg-white px-4 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-navy-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
    >
      Print / Save as PDF
    </button>
  );
}
```

**Actual behavior.** Calls the browser print dialog.

**Internal documentation (outside the source).**

- Line 8 invokes window.print(); line 11 labels Print / Save as PDF.

**Limitations / discrepancies.** This is browser printing with a possible PDF destination, not a native PDF generator/download service. The available FR-19 permits PDF or CSV, so a native generator is not automatically a scope gap.

## 11. Actual source-code excerpts for audit logging

### AUD-01 — Shared audit insert and failure propagation

- **Relative source:** `lib/audit.ts`
- **Symbols / block:** writeAuditLog
- **Exact inclusive lines:** 1–30
- **Traceability:** FR-12; NFR-10/06; UC-02–UC-10; TC-05/08/10/11/14
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "AUD-01", "path": "lib/audit.ts", "start": 1, "end": 30, "sha256": "e928b82531c0f8bed3f8fc2fc4af15e49fa676c3a7ce687bd082a21c0f193a83", "fence_newline_added": true} -->
```typescript
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { AuditLogInsert } from "@/types/database";

/**
 * Shared audit writer (§4 rule: every mutating action on clinic data writes an
 * audit_logs row; FR-12 permanence / NFR-10 trail).
 *
 * Server-side only — call from Server Actions / Route Handlers. The row is
 * inserted through the RLS-scoped anon client under `audit_insert_all`, never
 * through the service-role client, so least privilege stays intact.
 *
 * Throws on failure: mutating actions must fail loudly rather than succeed
 * silently without their audit entry.
 */
export async function writeAuditLog(
  userId: string,
  action: string,
  targetEntity: string,
  targetId: string | null,
): Promise<void> {
  const supabase = await createSupabaseServerClient();
  const payload = {
    user_id: userId,
    action,
    target_entity: targetEntity,
    target_id: targetId,
  } satisfies AuditLogInsert;
  const { error } = await supabase.from("audit_logs").insert(payload);
  if (error) throw error;
}
```

**Actual behavior.** Builds actor/action/entity/target payload and inserts through the current user-scoped client; throws the returned error.

**Internal documentation (outside the source).**

- Lines 15–20 define userId/action/entity and nullable target UUID input.
- Lines 21–27 create user-scoped client/payload.
- Lines 28–29 insert and throw on error; no transaction or rollback of a prior caller write occurs.

**Limitations / discrepancies.** The caller supplies actor ID; SQL-01 does not bind it to auth.uid(). Business mutations are already committed before most audit calls. Throwing is not rollback. Staff deletion writes its event before Auth deletion, which can later fail.

### Actual event catalogue and complete call locations

Calls remain within the complete verbatim functions above; this catalogue points to them instead of turning isolated one-line calls into fabricated standalone examples. `lib/actions/staff.ts:18–24` is the adapter used by staff calls.

| Event | Actual call / operation | Target and order |
|---|---|---|
| INSERT_PATIENT | `lib/actions/patients.ts:110`, PAT-01 | patients; after patient insert |
| UPDATE_PATIENT | `lib/actions/patients.ts:183`, PAT-01 | patients; after update |
| INSERT_MEDICAL_RECORD | `lib/actions/patients.ts:248`, MED-01 | medical_records; after insert |
| INSERT_APPOINTMENT | `lib/actions/appointments.ts:124`, APT-04 | appointments; after booking |
| RESCHEDULE_APPOINTMENT | `lib/actions/appointments.ts:202`, APT-04 | appointments; after update |
| CANCEL_APPOINTMENT | `lib/actions/appointments.ts:234`, APT-04 | appointments; after cancelled status update |
| CREATE_STAFF | `lib/actions/staff.ts:113`, STAFF-01 | profiles; after Auth create and profile upsert |
| UPDATE_STAFF | `lib/actions/staff.ts:185`, STAFF-01 | profiles; after profile update |
| DEACTIVATE_STAFF / REACTIVATE_STAFF | `lib/actions/staff.ts:237–241`, STAFF-01 | profiles; only if status changed |
| DELETE_STAFF | `lib/actions/staff.ts:304`, STAFF-01 | profiles target UUID; **before** Auth deletion |
| UPDATE_ROLE_PERMISSION with role/permission/enabled suffix | `lib/actions/permissions.ts:53–58`, RBAC-01 | role_permissions; after grant write, target UUID null |

**Missing application events:** login attempts/success/failure/lockout, signout, denied access, patient detail/history/search reads, and report view/export are not logged through this helper in the inspected source. Provider Auth logs, if any, were not inspected and must not be claimed as the specified application audit trail. Schema/policies are SQL-01 lines 59–66 and 134–138; SQL-03 lines 60–64 changes deleted actors to null.

**Atomicity:** normal clinic writes and audit inserts are independent Supabase requests. An audit error throws after an earlier change can already exist, making retries ambiguous. DELETE_STAFF can record an intended deletion even if Auth refuses it. RLS gives ordinary users no update/delete audit policy, but authenticated inserts can supply arbitrary valid actor/action/target/time values; owner/service-role/FK behavior is an exception to absolute immutability. The audit log stores no before/after clinical value snapshots. These limitations are documentation facts; no changes are made here.

## 12. Dashboard and interface integration excerpts

These blocks demonstrate role selection, live metrics, audit activity, navigation and actual form-to-action bindings. Complete form components retain their error/pending handling and hidden inputs; no classes/comments are rewritten. Dashboard display snippets are complete small JSX nodes rather than unrelated decorative cards. Source queries and form bindings are the evidence; actual responsive/keyboard/browser behavior was not executed in this extraction.

### UI-01 — Complete role-specific dashboard query/controller

- **Relative source:** `app/(app)/dashboard/page.tsx`
- **Symbols / block:** ACTION_LABELS, pctOf, countStatuses, outcomesOf, weekBars, DashboardPage
- **Exact inclusive lines:** 1–362
- **Traceability:** FR-02/03/09/17/18; NFR-01/08/10; UC-01/11/12; TC-01/12/13
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-01", "path": "app/(app)/dashboard/page.tsx", "start": 1, "end": 362, "sha256": "211308f3c8a0109bc4daa93f921ea5b1b085573cc88e0d5a307669b649efe1b8", "fence_newline_added": true} -->
```tsx
import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AdminDashboard } from "@/components/dashboard/admin-dashboard";
import type { StatusCounts } from "@/components/dashboard/card";
import { HpDashboard } from "@/components/dashboard/hp-dashboard";
import { ReceptionistDashboard } from "@/components/dashboard/receptionist-dashboard";
import { getCurrentProfile } from "@/lib/auth/session";
import { can } from "@/lib/permissions/data";
import { todayInAddis } from "@/lib/constants";
import {
  addisDateKey,
  addisTimeLabel,
  dayBounds,
  lastNDayKeys,
  mondayOf,
  relativeTime,
} from "@/lib/time";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { AppointmentStatus } from "@/types/database";

export const metadata: Metadata = {
  title: "Dashboard",
};

interface ApptRow {
  status: AppointmentStatus;
  date_time: string;
}

/** Human labels for audited actions (§6.4 catalogue). */
const ACTION_LABELS: Record<string, string> = {
  INSERT_PATIENT: "New patient registered",
  UPDATE_PATIENT: "Patient details updated",
  INSERT_MEDICAL_RECORD: "Medical record added",
  INSERT_APPOINTMENT: "Appointment booked",
  RESCHEDULE_APPOINTMENT: "Appointment rescheduled",
  CANCEL_APPOINTMENT: "Appointment cancelled",
  CREATE_STAFF: "Staff account created",
  UPDATE_STAFF: "Staff account updated",
  DEACTIVATE_STAFF: "Staff deactivated",
  REACTIVATE_STAFF: "Staff reactivated",
  DELETE_STAFF: "Staff account deleted",
  UPDATE_ROLE_PERMISSION: "Role permissions changed",
};

function pctOf(part: number, total: number): number {
  return total > 0 ? Math.round((part / total) * 100) : 0;
}

/** Live status counts for the split card. */
function countStatuses(rows: { status: AppointmentStatus }[]): StatusCounts {
  const counts: StatusCounts = { scheduled: 0, completed: 0, cancelled: 0, no_show: 0 };
  for (const row of rows) counts[row.status] += 1;
  return counts;
}

function outcomesOf(
  rows: ApptRow[],
): { title: string; icon: "check" | "close" | "clock"; pct: number }[] {
  const total = rows.length;
  return [
    {
      title: "Visit completion",
      icon: "check",
      pct: pctOf(rows.filter((r) => r.status === "completed").length, total),
    },
    {
      title: "Cancellation rate",
      icon: "close",
      pct: pctOf(rows.filter((r) => r.status === "cancelled").length, total),
    },
    {
      title: "No-show rate",
      icon: "clock",
      pct: pctOf(rows.filter((r) => r.status === "no_show").length, total),
    },
  ];
}

function weekBars(
  rows: ApptRow[],
  weekKeys: string[],
): { label: string; booked: number; completed: number }[] {
  return weekKeys.map((key) => {
    const dayRows = rows.filter((r) => addisDateKey(r.date_time) === key);
    return {
      label: new Date(`${key}T00:00:00Z`).toLocaleDateString("en-GB", {
        weekday: "short",
        timeZone: "UTC",
      }),
      booked: dayRows.length,
      completed: dayRows.filter((r) => r.status === "completed").length,
    };
  });
}

/**
 * Role-specific workspace (§14). Each role gets a genuinely different page:
 * administrators see clinic-wide throughput, staff load and the audit trail;
 * receptionists see today's front-desk flow and fresh registrations;
 * clinicians see their own day, load and documentation. Every number is a
 * live query — nothing on this page is static.
 */
export default async function DashboardPage(): Promise<React.ReactElement> {
  const profile = await getCurrentProfile();
  if (!profile || profile.status !== "active") redirect("/login");

  const supabase = await createSupabaseServerClient();
  const today = todayInAddis();
  const day = dayBounds(today);
  const weekKeys = lastNDayKeys(7);
  const start30 = new Date(Date.parse(`${today}T00:00:00Z`) - 29 * 86_400_000)
    .toISOString()
    .slice(0, 10);
  const isHp = profile.role === "healthcare_professional";

  /** Appointments in a day range — scoped to the clinician when HP. */
  const rowsFor = async (fromKey: string, toKey: string): Promise<ApptRow[]> => {
    const cols = "status, date_time";
    const from = dayBounds(fromKey).gte;
    const to = dayBounds(toKey).lte;
    const { data } =
      isHp === true
        ? await supabase
            .from("appointments")
            .select(cols)
            .eq("staff_id", profile.id)
            .gte("date_time", from)
            .lte("date_time", to)
            .order("date_time", { ascending: true })
            .limit(2000)
        : await supabase
            .from("appointments")
            .select(cols)
            .gte("date_time", from)
            .lte("date_time", to)
            .order("date_time", { ascending: true })
            .limit(2000);
    return (data ?? []) as unknown as ApptRow[];
  };

  const [appt30, apptWeek] = await Promise.all([
    rowsFor(start30, today),
    rowsFor(weekKeys[0], today),
  ]);
  const statusCounts = countStatuses(appt30);
  const week = weekBars(apptWeek, weekKeys);

  /* ---------------- ADMINISTRATOR: clinic-wide + staff + audit ------------- */
  if (profile.role === "administrator") {
    const [patientsC, todayC, staffC, auditC, dayRows, activityRows] = await Promise.all([
      supabase.from("patients").select("id", { count: "exact" }).limit(1),
      supabase
        .from("appointments")
        .select("id", { count: "exact" })
        .gte("date_time", day.gte)
        .lte("date_time", day.lte)
        .limit(1),
      supabase
        .from("profiles")
        .select("id", { count: "exact" })
        .eq("status", "active")
        .limit(1),
      supabase
        .from("audit_logs")
        .select("id", { count: "exact" })
        .gte("timestamp", dayBounds(weekKeys[0]).gte)
        .limit(1),
      supabase
        .from("appointments")
        .select("staff_id, hp:profiles!appointments_staff_id_fkey(id, full_name)")
        .gte("date_time", day.gte)
        .lte("date_time", day.lte)
        .limit(500),
      supabase
        .from("audit_logs")
        .select("id, action, timestamp, actor:profiles(full_name)")
        .order("timestamp", { ascending: false })
        .limit(6),
    ]);

    const duty = new Map<string, { id: string; name: string; count: number }>();
    for (const row of (dayRows.data ?? []) as unknown as {
      hp: { id: string; full_name: string } | null;
    }[]) {
      if (!row.hp) continue;
      const entry = duty.get(row.hp.id) ?? {
        id: row.hp.id,
        name: row.hp.full_name,
        count: 0,
      };
      entry.count += 1;
      duty.set(row.hp.id, entry);
    }

    const activity = (
      (activityRows.data ?? []) as unknown as {
        id: string;
        action: string;
        timestamp: string;
        actor: { full_name: string } | null;
      }[]
    ).map((row) => ({
      id: row.id,
      text: ACTION_LABELS[row.action] ?? row.action,
      actor: row.actor?.full_name ?? "System",
      when: relativeTime(row.timestamp),
    }));

    return (
      <AdminDashboard
        patientsTotal={patientsC.count ?? 0}
        todayCount={todayC.count ?? 0}
        activeStaff={staffC.count ?? 0}
        audit7={auditC.count ?? 0}
        outcomes={outcomesOf(appt30)}
        week={week}
        statusCounts={statusCounts}
        staffOnDuty={Array.from(duty.values())
          .sort((a, b) => b.count - a.count)
          .slice(0, 6)}
        activity={activity}
      />
    );
  }
/* ------------- RECEPTIONIST: today's flow + fresh registrations ---------- */
  if (profile.role === "receptionist") {
    const next7End = new Date(Date.parse(`${today}T00:00:00Z`) + 7 * 86_400_000)
      .toISOString()
      .slice(0, 10);
    const week7Start = new Date(Date.parse(`${today}T00:00:00Z`) - 6 * 86_400_000)
      .toISOString()
      .slice(0, 10);

    const [dayRows, next7C, newC, newRows, patientsC] = await Promise.all([
      supabase
        .from("appointments")
        .select(
          "id, date_time, status, patient:patients(id, full_name, patient_code), hp:profiles!appointments_staff_id_fkey(full_name)",
        )
        .gte("date_time", day.gte)
        .lte("date_time", day.lte)
        .order("date_time", { ascending: true })
        .limit(200),
      supabase
        .from("appointments")
        .select("id", { count: "exact" })
        .eq("status", "scheduled")
        .gte("date_time", day.gte)
        .lte("date_time", dayBounds(next7End).lte)
        .limit(1),
      supabase
        .from("patients")
        .select("id", { count: "exact" })
        .gte("created_at", dayBounds(week7Start).gte)
        .limit(1),
      supabase
        .from("patients")
        .select("id, full_name, patient_code, created_at")
        .gte("created_at", dayBounds(week7Start).gte)
        .order("created_at", { ascending: false })
        .limit(5),
      supabase.from("patients").select("id", { count: "exact" }).limit(1),
    ]);

    const dayList = ((dayRows.data ?? []) as unknown as {
      id: string;
      date_time: string;
      status: AppointmentStatus;
      patient: { id: string; full_name: string; patient_code: string } | null;
      hp: { full_name: string } | null;
    }[]).map((row) => ({
      id: row.id,
      time: addisTimeLabel(row.date_time),
      patient: row.patient?.full_name ?? "Unknown patient",
      patientId: row.patient?.id ?? "",
      code: row.patient?.patient_code ?? "—",
      clinician: row.hp?.full_name ?? "—",
      status: row.status,
    }));

    return (
      <ReceptionistDashboard
        todayCount={dayList.length}
        next7={next7C.count ?? 0}
        newThisWeek={newC.count ?? 0}
        patientsTotal={patientsC.count ?? 0}
        today={dayList.slice(0, 8)}
        newPatients={(
          (newRows.data ?? []) as unknown as {
            id: string;
            full_name: string;
            patient_code: string;
            created_at: string;
          }[]
        ).map((p) => ({
          id: p.id,
          full_name: p.full_name,
          patient_code: p.patient_code,
          when: relativeTime(p.created_at),
        }))}
        statusCounts={statusCounts}
        mayRegister={await can(profile.role, "patients.create")}
      />
    );
  }

  /* ------------------- HEALTHCARE PROFESSIONAL: my own day ---------------- */
  const weekStartHp = mondayOf(today);
  const [myDayRows, seenC, entriesC] = await Promise.all([
    supabase
      .from("appointments")
      .select("id, date_time, status, patient:patients(id, full_name, patient_code)")
      .eq("staff_id", profile.id)
      .gte("date_time", day.gte)
      .lte("date_time", day.lte)
      .order("date_time", { ascending: true })
      .limit(100),
    supabase
      .from("appointments")
      .select("id", { count: "exact" })
      .eq("staff_id", profile.id)
      .eq("status", "completed")
      .gte("date_time", dayBounds(weekStartHp).gte)
      .lte("date_time", day.lte)
      .limit(1),
    supabase
      .from("medical_records")
      .select("id", { count: "exact" })
      .eq("author_id", profile.id)
      .gte("visit_date", dayBounds(start30).gte)
      .limit(1),
  ]);

  const myDay = ((myDayRows.data ?? []) as unknown as {
    id: string;
    date_time: string;
    status: AppointmentStatus;
    patient: { id: string; full_name: string; patient_code: string } | null;
  }[]).map((row) => ({
    id: row.id,
    time: addisTimeLabel(row.date_time),
    patient: row.patient?.full_name ?? "Unknown patient",
    patientId: row.patient?.id ?? "",
    code: row.patient?.patient_code ?? "—",
    status: row.status,
  }));

  return (
    <HpDashboard
      todayCount={myDay.length}
      seenThisWeek={seenC.count ?? 0}
      entries30={entriesC.count ?? 0}
      completionPct={outcomesOf(appt30)[0].pct}
      today={myDay.slice(0, 8)}
      week={week}
      outcomes={outcomesOf(appt30)}
      statusCounts={statusCounts}
    />
  );
}
```

**Actual behavior.** Queries and derives actual role-specific panels: A clinic metrics/audit/staff load, R desk bookings/new patients, H personal visits/entries/outcomes.

**Internal documentation (outside the source).**

- Lines 32–45 map audit labels; 47–95 calculate percentages/status counts and trailing-week series.
- Lines 105–148 resolve active profile and scoped 30-day/7-day query arrays capped at 2,000.
- Lines 151–224 compute A counts, inferred staff on duty and six audit events.
- Lines 228–305 compute R counts/lists; lines 310–359 compute H-only appointments/completed count/authored entries and choose HpDashboard.

**Limitations / discrepancies.** Most read errors become zero/empty. Booked series counts all statuses; H patients-seen counts appointments, not distinct persons. Array caps can truncate analytics; R next-seven-day end includes today through day+7. Completed/no-show displays do not imply mutation controls exist.

### UI-02 — Administrator metric display

- **Relative source:** `components/dashboard/admin-dashboard.tsx`
- **Symbols / block:** AdminDashboard complete stat-grid JSX node
- **Exact inclusive lines:** 50–55
- **Traceability:** FR-18; UC-01/12; TC-01/13
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-02", "path": "components/dashboard/admin-dashboard.tsx", "start": 50, "end": 55, "sha256": "f1be1df75cf3b7ed032d69ae948060381e280fde31ca6d7938052de26c72c891", "fence_newline_added": false} -->
```tsx
      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        <StatTile label="Registered patients" value={patientsTotal} delay={0} />
        <StatTile label="Appointments today" value={todayCount} delay={80} />
        <StatTile label="Active staff" value={activeStaff} delay={160} />
        <StatTile label="Audit events · 7 days" value={audit7} delay={240} />
      </div>
```

**Actual behavior.** Displays four values supplied by UI-01: patients, today appointments, active staff and seven-day audit events.

**Internal documentation (outside the source).**

- Lines 51–54 bind live supplied props to StatTile labels.

**Limitations / discrepancies.** A prop rendering is not proof of query success, uptime or measured performance. Surrounding component imports/types are in this same module; data source is fully included as UI-01.

### UI-03 — Recent audit activity and empty state

- **Relative source:** `components/dashboard/admin-dashboard.tsx`
- **Symbols / block:** AdminDashboard complete Recent activity Card
- **Exact inclusive lines:** 78–99
- **Traceability:** NFR-10; FR-18; UC-12; TC-13
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-03", "path": "components/dashboard/admin-dashboard.tsx", "start": 78, "end": 99, "sha256": "2f18e312b9b78ebdd8f82a95f80cb68a09e13709d55bb4f23752a1aa24231742", "fence_newline_added": false} -->
```tsx
          <Card title="Recent activity" href="/admin/reports" delay={120}>
            {activity.length === 0 ? (
              <EmptyNote text="No audited activity yet." />
            ) : (
              <ul className="mt-3 list-none divide-y divide-gray-100 p-0">
                {activity.map((row) => (
                  <li key={row.id} className="flex items-start gap-3 py-3 first:pt-1 last:pb-0">
                    <span
                      aria-hidden
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-gray-800">{row.text}</p>
                      <p className="mt-0.5 text-xs text-gray-400">
                        {row.actor} · {row.when}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
```

**Actual behavior.** Renders the latest queried audit actions, actor label/time or an empty message.

**Internal documentation (outside the source).**

- Lines 79–81 choose empty/populated branch.
- Lines 83–96 map rows and show text/actor/relative time.

**Limitations / discrepancies.** Only six events are supplied; this is not a comprehensive audit-log screen. Missing event types cannot appear merely because the Card exists.

### UI-04 — Healthcare-professional metric display

- **Relative source:** `components/dashboard/hp-dashboard.tsx`
- **Symbols / block:** HpDashboard complete stat-grid JSX node
- **Exact inclusive lines:** 51–56
- **Traceability:** FR-11/17; UC-01/08/11; TC-01/09/12
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-04", "path": "components/dashboard/hp-dashboard.tsx", "start": 51, "end": 56, "sha256": "adfa0d7968d26b30eadd2b5fb56f163d07b457addc00b978f2c2eede0e72e693", "fence_newline_added": false} -->
```tsx
      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        <StatTile label="My appointments today" value={todayCount} delay={0} />
        <StatTile label="Patients seen · this week" value={seenThisWeek} delay={80} />
        <StatTile label="Entries authored · 30 days" value={entries30} delay={160} />
        <StatTile label="My completion rate" value={`${completionPct}%`} delay={240} />
      </div>
```

**Actual behavior.** Displays personal today appointments, completed-appointment count, entries and completion rate.

**Internal documentation (outside the source).**

- Lines 52–55 bind metric props from UI-01 to the displayed labels.

**Limitations / discrepancies.** Patients seen is a label for a count of completed appointments in current controller code. This UI does not mark appointments completed.

### UI-05 — Receptionist metric display

- **Relative source:** `components/dashboard/receptionist-dashboard.tsx`
- **Symbols / block:** ReceptionistDashboard complete stat-grid JSX node
- **Exact inclusive lines:** 51–56
- **Traceability:** FR-06/09/13/17; UC-01/04/09/11; TC-01/05/10/12
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-05", "path": "components/dashboard/receptionist-dashboard.tsx", "start": 51, "end": 56, "sha256": "0782e13943c237cb307c8a5927788612427bfe98adaab41e143ac2db125111aa", "fence_newline_added": false} -->
```tsx
      <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        <StatTile label="Appointments today" value={todayCount} delay={0} />
        <StatTile label="Booked · next 7 days" value={next7} delay={80} />
        <StatTile label="New registrations · 7 days" value={newThisWeek} delay={160} />
        <StatTile label="Patients on file" value={patientsTotal} delay={240} />
      </div>
```

**Actual behavior.** Displays today appointments, upcoming scheduled count, new registrations and patient total.

**Internal documentation (outside the source).**

- Lines 52–55 display computed props from UI-01.

**Limitations / discrepancies.** Caps/window details come from UI-01, not these labels. Source-present metrics are not executed browser evidence.

### UI-06 — Role-filtered navigation

- **Relative source:** `components/shell-nav.tsx`
- **Symbols / block:** NavItem, NAV, ShellNav
- **Exact inclusive lines:** 1–65
- **Traceability:** FR-03; UC-01/02/03/12; TC-01/14
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-06", "path": "components/shell-nav.tsx", "start": 1, "end": 65, "sha256": "5bf98ab6657decb2f8ffdd3e72ddddfea83fd4a2e8974fca86049d9ed929e97d", "fence_newline_added": true} -->
```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Icon, type IconName } from "@/components/icons";
import type { UserRole } from "@/types/database";

interface NavItem {
  href: string;
  label: string;
  icon: IconName;
  roles: UserRole[];
}

const ALL_ROLES: UserRole[] = [
  "receptionist",
  "healthcare_professional",
  "administrator",
];

const NAV: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: "grid", roles: ALL_ROLES },
  { href: "/patients", label: "Patients", icon: "users", roles: ALL_ROLES },
  { href: "/appointments", label: "Appointments", icon: "calendar", roles: ALL_ROLES },
  { href: "/admin/staff", label: "Staff", icon: "userCog", roles: ["administrator"] },
  { href: "/admin/permissions", label: "Permissions", icon: "shield", roles: ["administrator"] },
  { href: "/admin/reports", label: "Reports", icon: "chart", roles: ["administrator"] },
];

/**
 * Sidebar navigation (client so the active section tracks the real pathname —
 * drill-down pages like /patients/[id] keep their section highlighted).
 * Dashboard-v2 styling: blue active pill on the dark sidebar.
 */
export function ShellNav({ role }: { role: UserRole }): React.ReactElement {
  const pathname = usePathname();

  const isActive = (href: string): boolean =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <ul className="flex list-none gap-1 overflow-x-auto p-3 lg:flex-col lg:overflow-visible lg:px-3 lg:py-4">
      {NAV.filter((item) => item.roles.includes(role)).map((item) => {
        const active = isActive(item.href);
        return (
          <li key={item.href} className="shrink-0 lg:w-full">
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`group flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98] lg:w-full ${
                active
                  ? "bg-accent font-semibold text-white shadow-pop"
                  : "font-medium text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon name={item.icon} className="h-5 w-5 shrink-0" />
              <span>{item.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
```

**Actual behavior.** Defines dashboard/patients/appointments for all roles and staff/permissions/reports for A, with active-path highlighting.

**Internal documentation (outside the source).**

- Lines 22–29 define allowed navigation roles.
- Lines 39–45 detect active path and filter by role.

**Limitations / discrepancies.** It filters by role, not role_permissions; hiding/showing links is not independent authorization or data restriction.

### UI-07 — Persistent shell, logout and role-based shortcut

- **Relative source:** `components/app-shell.tsx`
- **Symbols / block:** AppShell, WIDTHS
- **Exact inclusive lines:** 1–128
- **Traceability:** FR-02/03/06; NFR-05; TC-01/05/14
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-07", "path": "components/app-shell.tsx", "start": 1, "end": 128, "sha256": "546028c4f0e1ea1835962f07186a8c40dbdac69632dd7602ccfde836bb48295b", "fence_newline_added": false} -->
```tsx
import Link from "next/link";

import { Icon } from "@/components/icons";
import { ShellNav } from "@/components/shell-nav";
import { Topbar } from "@/components/topbar";
import { signOut } from "@/lib/actions/auth";
import type { ProfileRow } from "@/types/database";

const WIDTHS = {
  narrow: "max-w-2xl",
  medium: "max-w-3xl",
  wide: "max-w-5xl",
  xwide: "max-w-7xl",
} as const;

/**
 * Persistent authenticated shell (dashboard-v2 design, §14): full-height dark
 * sidebar with brand mark, live patients hero card, role-filtered nav and
 * quick actions; the content column carries the Topbar (section title,
 * patient search, user chip). Rendered by the (app) layout so the shell never
 * remounts — loading skeletons appear inside it, already wearing the design.
 */
export function AppShell({
  profile,
  patientCount,
  children,
  width = "wide",
}: {
  profile: ProfileRow;
  patientCount: number;
  children: React.ReactNode;
  width?: keyof typeof WIDTHS;
}): React.ReactElement {
  const mayRegister =
    profile.role === "receptionist" || profile.role === "administrator";

  return (
    <div className="min-h-dvh bg-surface lg:grid lg:grid-cols-[248px_1fr]">
      <aside className="bg-sidebar text-white lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col print:hidden">
        {/* Brand + mobile sign-out */}
        <div className="group flex h-16 shrink-0 items-center gap-2.5 border-b border-white/10 px-5">
          <span
            aria-hidden
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent shadow-pop group-hover:animate-wiggle"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.4}
              strokeLinecap="round"
              className="h-4 w-4 text-white"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
          <span className="font-display text-base font-bold tracking-wide">
            PRAAMS Clinic
          </span>
          <form action={signOut} className="ml-auto lg:hidden">
            <button
              type="submit"
              aria-label="Sign out"
              title="Sign out"
              className="rounded-2xl p-2 text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Icon name="logout" className="h-5 w-5" />
            </button>
          </form>
        </div>

        {/* Hero count — desktop only */}
        <div className="hidden px-4 pt-5 lg:block">
          <div className="animate-pop-in rounded-2xl bg-gradient-to-br from-accent-light to-accent p-4 shadow-pop">
            <p className="font-display text-3xl font-bold leading-none">
              {patientCount.toLocaleString("en-US")}
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-white/85">
              <Icon name="users" className="h-3.5 w-3.5" />
              Registered patients
            </p>
          </div>
        </div>

        {/* Mobile: horizontal icon nav / Desktop: full sidebar */}
        <nav aria-label="Primary" className="lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
          <ShellNav role={profile.role} />
        </nav>

        {/* Quick actions — desktop only (mobile signs out from the brand row) */}
        <div className="hidden border-t border-white/10 px-3 py-4 lg:block">
          {mayRegister && (
            <Link
              href="/patients/new"
              className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/60 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98]"
            >
              <Icon name="plus" className="h-5 w-5" />
              New patient
            </Link>
          )}
          <form action={signOut}>
            <button
              type="submit"
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/60 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98]"
            >
              <Icon name="logout" className="h-5 w-5" />
              Log out
            </button>
          </form>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <Topbar
          fullName={profile.full_name}
          role={profile.role}
          patientCount={patientCount}
        />
        <main
          id="main-content"
          className={`mx-auto w-full ${WIDTHS[width]} flex-1 animate-fade-in px-4 py-8 sm:px-6 lg:px-10 lg:py-8`}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
```

**Actual behavior.** Builds shell/navigation/topbar/main content with identity/count and actual logout forms.

**Internal documentation (outside the source).**

- Lines 34–35 hardcode patient-registration shortcut by R/A.
- Lines 60–69 provide small-screen logout; 86–88 render role navigation; 101–108 provide desktop logout.
- Lines 113–124 render topbar and main landmark.

**Limitations / discrepancies.** Shortcut may remain visible after dynamic revocation; action guard still applies. Logout is not in Topbar, contrary to the Senior Doc manual wording.

### UI-08 — Authenticated route-group layout

- **Relative source:** `app/(app)/layout.tsx`
- **Symbols / block:** AppLayout
- **Exact inclusive lines:** 1–35
- **Traceability:** FR-02/03; TC-01/14
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-08", "path": "app/(app)/layout.tsx", "start": 1, "end": 35, "sha256": "9ed8fe477e5ba4bd7cce3b0b5f43a9de9415152046cfd7cae0252f83d74e6f92", "fence_newline_added": true} -->
```tsx
import { redirect } from "next/navigation";

import { AppShell } from "@/components/app-shell";
import { getCurrentProfile } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/**
 * Shared authenticated layout (route group "(app)" — URL-preserving).
 * Owns the persistent AppShell so the sidebar never remounts between pages;
 * segment loading.tsx files render inside it, already wearing the final design.
 * Re-verifies the session server-side (proxy stays the outer gate).
 * Also feeds the sidebar hero card its live registered-patients count.
 */
export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}): Promise<React.ReactElement> {
  const profile = await getCurrentProfile();
  if (!profile || profile.status !== "active") {
    redirect("/login");
  }

  const supabase = await createSupabaseServerClient();
  const { count: patientCount } = await supabase
    .from("patients")
    .select("id", { count: "exact" })
    .limit(1);

  return (
    <AppShell profile={profile} patientCount={patientCount ?? 0} width="xwide">
      {children}
    </AppShell>
  );
}
```

**Actual behavior.** Checks active profile, queries patient count and supplies the shared AppShell.

**Internal documentation (outside the source).**

- Lines 19–22 redirect missing/inactive profile.
- Lines 24–32 obtain count and pass profile/count/children.

**Limitations / discrepancies.** Layout guards do not replace explicit route-handler/action/RLS checks. Count failures default to zero; fixed proxy login redirect can interact with inactive sessions.

### UI-09 — Root activity watcher and accessibility integration

- **Relative source:** `app/layout.tsx`
- **Symbols / block:** RootLayout, metadata, font declarations
- **Exact inclusive lines:** 1–38
- **Traceability:** FR-05; NFR-05/07; TC-15
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-09", "path": "app/layout.tsx", "start": 1, "end": 38, "sha256": "fd93bbd86d486ce6b6a54e0050994be27e79118e5c0f3e5a1a899649c0ef80b5", "fence_newline_added": false} -->
```tsx
import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

import { IdleCookieWatcher } from "@/components/idle-cookie-watcher";
import { SkipLink } from "@/components/skip-link";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "PRAAMS",
    template: "%s | PRAAMS",
  },
  description:
    "Patient Record and Appointment Management System — internal staff portal for Addis Ababa Private Clinic.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-surface font-sans text-gray-900">
        <SkipLink />
        <IdleCookieWatcher />
        {children}
      </body>
    </html>
  );
}
```

**Actual behavior.** Loads global styling/fonts, sets English language, mounts SkipLink and IdleCookieWatcher around pages.

**Internal documentation (outside the source).**

- Lines 2–17 use Google font integration.
- Lines 28–35 attach language, skip link and global activity tracking to public/protected screens.

**Limitations / discrepancies.** Watcher mounts even at login. Fonts/build behavior may involve external resources; no build/start was run. Landmarks/reduced-motion source do not prove accessibility UAT.

### UI-10 — Login form-to-action binding and returned feedback

- **Relative source:** `app/login/login-form.tsx`
- **Symbols / block:** LoginForm, FieldError
- **Exact inclusive lines:** 1–92
- **Traceability:** FR-02; UC-01; TC-01/02
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-10", "path": "app/login/login-form.tsx", "start": 1, "end": 92, "sha256": "60c74cc18fefaadb1f5e2d53d767dbf23ad6b7e5dbc4abc9b25d58e79621bce0", "fence_newline_added": false} -->
```tsx
"use client";

import { useActionState } from "react";

import { signIn } from "@/lib/actions/auth";
import type { LoginActionState } from "@/lib/validation/auth";

const INITIAL_STATE: LoginActionState = { status: "idle" };

/**
 * Pill-style inputs (§14 login v2) — playful focus: fill lifts to white and
 * a soft blue ring shadow pops around the pill.
 */
const inputClasses =
  "mt-2 block w-full rounded-full border-2 bg-surface px-5 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-accent focus:bg-white focus:shadow-pop";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-status-cancelled">
      {message}
    </p>
  );
}

export function LoginForm(): React.ReactElement {
  const [state, formAction, pending] = useActionState(signIn, INITIAL_STATE);

  const showAlert = state.status === "locked" || state.status === "rejected";

  return (
    <form action={formAction} className="mt-8 space-y-6" noValidate>
      {showAlert && (
        <div
          role="alert"
          className="animate-pop-in rounded-2xl border-l-4 border-status-cancelled bg-status-cancelled/10 px-4 py-3 text-sm text-gray-800"
        >
          {state.message}
        </div>
      )}

      <div>
        <label htmlFor="email" className="block text-sm font-bold text-gray-900">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={state.values?.email ?? ""}
          aria-invalid={state.fieldErrors?.email ? true : undefined}
          aria-describedby={state.fieldErrors?.email ? "email-error" : undefined}
          placeholder="Enter your email"
          className={`${inputClasses} ${
            state.fieldErrors?.email ? "border-status-cancelled" : "border-gray-200"
          }`}
        />
        <FieldError id="email-error" message={state.fieldErrors?.email} />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-bold text-gray-900">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          aria-invalid={state.fieldErrors?.password ? true : undefined}
          aria-describedby={state.fieldErrors?.password ? "password-error" : undefined}
          placeholder="Enter your password"
          className={`${inputClasses} ${
            state.fieldErrors?.password ? "border-status-cancelled" : "border-gray-200"
          }`}
        />
        <FieldError id="password-error" message={state.fieldErrors?.password} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className={`w-full rounded-full bg-accent py-3 font-display text-sm font-bold text-white shadow-pop transition-all hover:-translate-y-0.5 hover:bg-navy-light hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98] ${
          pending ? "animate-pulse" : ""
        }`}
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
```

**Actual behavior.** Binds signIn through useActionState, sends email/password and renders validation/lock/rejection states.

**Internal documentation (outside the source).**

- Line 27 binds signIn and pending state; lines 29–38 show rejected/locked messages.
- Lines 46–77 provide email/password inputs with autocomplete and aria feedback.
- Lines 81–88 disable while pending.

**Limitations / discrepancies.** noValidate disables native form validation; only the action executes LoginFormSchema. There is no recovery/change-password link/action in this form.

### UI-11 — Patient demographic form-to-action integration

- **Relative source:** `components/patient-form.tsx`
- **Symbols / block:** PatientForm, FieldError, GENDER_OPTIONS
- **Exact inclusive lines:** 1–197
- **Traceability:** FR-06/08; UC-04/05; TC-05/06
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-11", "path": "components/patient-form.tsx", "start": 1, "end": 197, "sha256": "34467040a2ef6ce9fcb3268178456a2415290c1d9477828c0093a8c489730578", "fence_newline_added": false} -->
```tsx
"use client";

import { useActionState } from "react";

import { createPatient, updatePatient } from "@/lib/actions/patients";
import type { PatientActionState } from "@/lib/validation/patient";

const INITIAL_STATE: PatientActionState = { status: "idle" };

const inputClasses =
  "mt-1.5 block w-full rounded-full border-2 border-gray-200 bg-surface px-5 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-accent focus:bg-white focus:shadow-pop";
const labelClasses = "block text-sm font-bold text-gray-900";

function FieldError({ message }: { message?: string }): React.ReactElement | null {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-xs font-medium text-status-cancelled">
      {message}
    </p>
  );
}

const GENDER_OPTIONS = [
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
  { value: "other", label: "Other" },
];

interface PatientFormInitial {
  fullName?: string;
  dateOfBirth?: string;
  gender?: string;
  phone?: string;
  address?: string;
  emergencyContact?: string;
}

/** UC-04 / UC-05 demographic form (create|edit) shared across routes. */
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

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {mode === "edit" && <input type="hidden" name="id" value={patientId} />}

      {state.message && (
        <div
          role="alert"
          className="animate-pop-in rounded-2xl border-l-4 border-status-cancelled bg-[#fae3e2]/60 px-4 py-3 text-sm text-gray-800"
        >
          {state.message}
        </div>
      )}
      {state.status === "saved" && (
        <p
          role="status"
          className="animate-pop-in rounded-2xl border-l-4 border-status-completed bg-[#dcf0e7]/60 px-4 py-3 text-sm text-gray-800"
        >
          Saved.
        </p>
      )}

      {/* --- IDENTITY FIELDS --- */}
      <div>
        <label htmlFor="fullName" className={labelClasses}>
          Full name
        </label>
        <input
          id="fullName"
          name="fullName"
          autoComplete="off"
          defaultValue={initial?.fullName ?? ""}
          aria-invalid={state.fieldErrors?.fullName ? true : undefined}
          placeholder="e.g. Selam Tesfaye"
          className={`${state.fieldErrors?.fullName ? "border-status-cancelled" : ""} ${inputClasses}`}
        />
        <FieldError message={state.fieldErrors?.fullName} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="dateOfBirth" className={labelClasses}>
            Date of birth
          </label>
          <input
            id="dateOfBirth"
            name="dateOfBirth"
            type="date"
            max={new Date().toISOString().slice(0, 10)}
            defaultValue={initial?.dateOfBirth ?? ""}
            aria-invalid={state.fieldErrors?.dateOfBirth ? true : undefined}
            className={`${state.fieldErrors?.dateOfBirth ? "border-status-cancelled" : ""} ${inputClasses}`}
          />
          <FieldError message={state.fieldErrors?.dateOfBirth} />
        </div>
        <div>
          <label htmlFor="gender" className={labelClasses}>
            Gender
          </label>
          <select
            id="gender"
            name="gender"
            defaultValue={initial?.gender ?? ""}
            aria-invalid={state.fieldErrors?.gender ? true : undefined}
            className={`${state.fieldErrors?.gender ? "border-status-cancelled" : ""} ${inputClasses}`}
          >
            <option value="" disabled>
              Choose…
            </option>
            {GENDER_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <FieldError message={state.fieldErrors?.gender} />
        </div>
      </div>

      {/* --- CONTACT FIELDS --- */}
      <div>
        <label htmlFor="phone" className={labelClasses}>
          Phone <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          defaultValue={initial?.phone ?? ""}
          aria-invalid={state.fieldErrors?.phone ? true : undefined}
          placeholder="+251911402002"
          className={`${state.fieldErrors?.phone ? "border-status-cancelled" : ""} ${inputClasses}`}
        />
        <FieldError message={state.fieldErrors?.phone} />
      </div>

      <div>
        <label htmlFor="address" className={labelClasses}>
          Address <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <textarea
          id="address"
          name="address"
          rows={2}
          defaultValue={initial?.address ?? ""}
          aria-invalid={state.fieldErrors?.address ? true : undefined}
          placeholder="Sub-city, woreda, house number…"
          className={`${state.fieldErrors?.address ? "border-status-cancelled" : ""} mt-2 block w-full resize-y rounded-3xl border-2 border-gray-200 bg-surface px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-accent focus:bg-white focus:shadow-pop`}
        />
        <FieldError message={state.fieldErrors?.address} />
      </div>

      <div>
        <label htmlFor="emergencyContact" className={labelClasses}>
          Emergency contact <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <input
          id="emergencyContact"
          name="emergencyContact"
          autoComplete="off"
          defaultValue={initial?.emergencyContact ?? ""}
          aria-invalid={state.fieldErrors?.emergencyContact ? true : undefined}
          placeholder="Name and phone, e.g. Yonas Tesfaye +251911402003"
          className={`${state.fieldErrors?.emergencyContact ? "border-status-cancelled" : ""} ${inputClasses}`}
        />
        <FieldError message={state.fieldErrors?.emergencyContact} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-accent py-3.5 text-center font-display text-sm font-bold text-white shadow-pop transition-all hover:-translate-y-0.5 hover:bg-navy-light hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98] sm:w-auto sm:min-w-[160px]"
      >
        {pending
          ? mode === "create"
            ? "Registering…"
            : "Saving…"
          : mode === "create"
            ? "Register patient"
            : "Save changes"}
      </button>
    </form>
  );
}

```

**Actual behavior.** Selects createPatient or updatePatient by mode, supplies hidden UUID for edit, demographic controls, field errors/saved state and pending behavior.

**Internal documentation (outside the source).**

- Lines 48–55 bind the chosen action and hidden ID.
- Lines 57–70 show failure/saved feedback.
- Lines 79–174 define actual editable names, DOB, gender and optional contact fields; 182–190 handle pending labels.

**Limitations / discrepancies.** No pre-create duplicate-review UI exists. It imports state types, not a client schema parser; default values primarily come from initial props, so returned rawValues are not generally restored. Date input max uses UTC ISO slicing.

### UI-12 — Staff creation/edit form and initial-password UI

- **Relative source:** `components/staff-account-form.tsx`
- **Symbols / block:** StaffAccountForm, FieldError, ROLE_OPTIONS
- **Exact inclusive lines:** 1–194
- **Traceability:** FR-01/03; UC-02; TC-03
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-12", "path": "components/staff-account-form.tsx", "start": 1, "end": 194, "sha256": "255e59d59d0981d8e833f9262affa64e8602a53239f42edbbb2083dfc274d702", "fence_newline_added": false} -->
```tsx
"use client";

import { useActionState } from "react";

import { createStaff, updateStaff } from "@/lib/actions/staff";
import type { StaffActionState } from "@/lib/validation/staff";

const INITIAL_STATE: StaffActionState = { status: "idle" };

const inputClasses =
  "mt-1.5 block w-full rounded-full border-2 border-gray-200 bg-surface px-5 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-accent focus:bg-white focus:shadow-pop";
const labelClasses = "block text-sm font-bold text-gray-900";

function FieldError({ message }: { message?: string }): React.ReactElement | null {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-xs font-medium text-status-cancelled">
      {message}
    </p>
  );
}

const ROLE_OPTIONS = [
  { value: "receptionist", label: "Receptionist" },
  { value: "healthcare_professional", label: "Healthcare Professional" },
  { value: "administrator", label: "Administrator" },
];

interface StaffFormInitial {
  fullName?: string;
  email?: string;
  phone?: string;
  role?: string;
}

/**
 * Shared account form for UC-02 — create mode asks for an initial temporary
 * password (handed over in person); edit mode locks the email identity and
 * manages name / phone / role.
 */
export function StaffAccountForm({
  mode,
  profileId,
  initial,
}: {
  mode: "create" | "edit";
  profileId?: string;
  initial?: StaffFormInitial;
}): React.ReactElement {
  const [state, formAction, pending] = useActionState(
    mode === "create" ? createStaff : updateStaff,
    INITIAL_STATE,
  );

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {mode === "edit" && <input type="hidden" name="id" value={profileId} />}

      {state.message && (
        <div
          role="alert"
          className="animate-pop-in rounded-2xl border-l-4 border-status-cancelled bg-[#fae3e2]/60 px-4 py-3 text-sm text-gray-800"
        >
          {state.message}
        </div>
      )}
      {state.status === "saved" && (
        <p
          role="status"
          className="animate-pop-in rounded-2xl border-l-4 border-status-completed bg-[#dcf0e7]/60 px-4 py-3 text-sm text-gray-800"
        >
          Saved.
        </p>
      )}

      {/* --- NAME / EMAIL / PHONE --- */}
      <div>
        <label htmlFor="fullName" className={labelClasses}>
          Full name
        </label>
        <input
          id="fullName"
          name="fullName"
          autoComplete="name"
          defaultValue={initial?.fullName ?? ""}
          aria-invalid={state.fieldErrors?.fullName ? true : undefined}
          placeholder="e.g. Hiwot Bekele"
          className={`${state.fieldErrors?.fullName ? "border-status-cancelled" : ""} ${inputClasses}`}
        />
        <FieldError message={state.fieldErrors?.fullName} />
      </div>

      <div>
        <label htmlFor="email" className={labelClasses}>
          Email address{" "}
          {mode === "edit" && (
            <span className="font-normal text-gray-400">(cannot be changed)</span>
          )}
        </label>
        <input
          id="email"
          name="email"
          type={mode === "create" ? "email" : undefined}
          autoComplete="email"
          defaultValue={initial?.email ?? ""}
          readOnly={mode === "edit"}
          tabIndex={mode === "edit" ? -1 : undefined}
          placeholder="name@praams.clinic"
          className={`${
            mode === "edit" ? "cursor-not-allowed bg-gray-50 text-gray-500" : ""
          } ${inputClasses}`}
        />
        {mode === "edit" && (
          <p className="mt-1.5 text-xs text-gray-500">
            The email is this account&apos;s sign-in identity and stays fixed.
          </p>
        )}
        {mode === "create" && <FieldError message={state.fieldErrors?.email} />}
      </div>

      <div>
        <label htmlFor="phone" className={labelClasses}>
          Phone <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          defaultValue={initial?.phone ?? ""}
          aria-invalid={state.fieldErrors?.phone ? true : undefined}
          placeholder="+251911234567"
          className={`${state.fieldErrors?.phone ? "border-status-cancelled" : ""} ${inputClasses}`}
        />
        <FieldError message={state.fieldErrors?.phone} />
      </div>

      {/* --- ROLE / PASSWORD / SUBMIT --- */}
      <div>
        <label htmlFor="role" className={labelClasses}>
          Role
        </label>
        <select
          id="role"
          name="role"
          defaultValue={initial?.role ?? ""}
          aria-invalid={state.fieldErrors?.role ? true : undefined}
          className={`${state.fieldErrors?.role ? "border-status-cancelled" : ""} ${inputClasses}`}
        >
          <option value="" disabled>
            Choose a role…
          </option>
          {ROLE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <FieldError message={state.fieldErrors?.role} />
      </div>

      {mode === "create" && (
        <div>
          <label htmlFor="password" className={labelClasses}>
            Initial temporary password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            aria-invalid={state.fieldErrors?.password ? true : undefined}
            className={`${state.fieldErrors?.password ? "border-status-cancelled" : ""} ${inputClasses}`}
          />
          <FieldError message={state.fieldErrors?.password} />
          <p className="mt-1.5 text-xs text-gray-500">
            At least 8 characters, including a letter, a number and a symbol. Hand these
            credentials to the staff member in person; they should change their password at
            first sign-in (self-service change arrives with a later phase).
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-accent py-3.5 text-center font-display text-sm font-bold text-white shadow-pop transition-all hover:-translate-y-0.5 hover:bg-navy-light hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98] sm:w-auto sm:min-w-[160px]"
      >
        {pending ? (mode === "create" ? "Creating…" : "Saving…") : mode === "create" ? "Create account" : "Save changes"}
      </button>
    </form>
  );
}

```

**Actual behavior.** Binds createStaff/updateStaff, locks email during editing, includes password only for new account, shows state/errors and pending labels.

**Internal documentation (outside the source).**

- Lines 50–57 bind action/mode and hidden ID.
- Lines 93–118 make existing email read-only.
- Lines 162–179 provide initial-password input/help; 184–189 handle submission.

**Limitations / discrepancies.** No password-reset/change flow. The form does not visibly refill the password, but STAFF-01 can return it in state on failures. This code block contains field names and placeholders, not actual login credential values.

### UI-13 — Booking form, patient search and slot selection

- **Relative source:** `components/appointment-booking-form.tsx`
- **Symbols / block:** AppointmentBookingForm
- **Exact inclusive lines:** 1–146
- **Traceability:** FR-13/14/15; UC-09; TC-10
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-13", "path": "components/appointment-booking-form.tsx", "start": 1, "end": 146, "sha256": "6b6073da8f2a623a3f46c106a7505b575f573f7651048ba3da1cfcf38584495f", "fence_newline_added": false} -->
```tsx
"use client";

import { useActionState, useState } from "react";

import { PatientSearchCombobox } from "@/components/patient-search-combobox";
import { SlotPicker } from "@/components/slot-picker";
import { scheduleAppointment } from "@/lib/actions/appointments";
import { todayInAddis } from "@/lib/constants";
import type { AppointmentActionState } from "@/lib/validation/appointments";

const INITIAL_STATE: AppointmentActionState = { status: "idle" };

const inputClasses =
  "mt-1.5 block w-full rounded-full border-2 border-gray-200 bg-surface px-5 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-accent focus:bg-white focus:shadow-pop";
const labelClasses = "block text-sm font-bold text-gray-900";

/** UC-09 · FR-13/14 — patient → HP → day → slot → reason booking flow. */
export function AppointmentBookingForm({
  hps,
  preselectedPatient,
}: {
  hps: { id: string; full_name: string }[];
  preselectedPatient?: { id: string; label: string };
}): React.ReactElement {
  const [state, formAction, pending] = useActionState(scheduleAppointment, INITIAL_STATE);
  const [staffId, setStaffId] = useState("");
  const [date, setDate] = useState(todayInAddis());
  const [slot, setSlot] = useState<string | null>(null);

  return (
    <form action={formAction} className="space-y-6" noValidate>
      {state.message && (
        <div
          role="alert"
          className="animate-pop-in rounded-2xl border-l-4 border-status-cancelled bg-[#fae3e2]/60 px-4 py-3 text-sm text-gray-800"
        >
          {state.message}
        </div>
      )}

      <div>
        <span className={labelClasses}>Patient</span>
        <div className="mt-1.5">
          <PatientSearchCombobox
            preselectedId={preselectedPatient?.id}
            preselectedLabel={preselectedPatient?.label}
          />
        </div>
        {state.fieldErrors?.patientId && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-status-cancelled">
            {state.fieldErrors.patientId}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="staffId" className={labelClasses}>
          Healthcare professional
        </label>
        <select
          id="staffId"
          name="staffId"
          value={staffId}
          onChange={(event) => {
            setStaffId(event.target.value);
            setSlot(null);
          }}
          aria-invalid={state.fieldErrors?.staffId ? true : undefined}
          className={`${state.fieldErrors?.staffId ? "border-status-cancelled" : ""} ${inputClasses}`}
        >
          <option value="" disabled>
            Choose…
          </option>
          {hps.map((hp) => (
            <option key={hp.id} value={hp.id}>
              {hp.full_name}
            </option>
          ))}
        </select>
        {state.fieldErrors?.staffId && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-status-cancelled">
            {state.fieldErrors.staffId}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="apptDate" className={labelClasses}>
          Date
        </label>
        <input
          id="apptDate"
          type="date"
          min={todayInAddis()}
          value={date}
          onChange={(event) => {
            setDate(event.target.value);
            setSlot(null);
          }}
          className={`${inputClasses} sm:w-56`}
        />
        {staffId !== "" && (
          <div className="mt-3">
            <SlotPicker
              staffId={staffId}
              date={date}
              selected={slot}
              onSelect={setSlot}
            />
          </div>
        )}
        {state.fieldErrors?.dateTime && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-status-cancelled">
            {state.fieldErrors.dateTime}
          </p>
        )}
        <input type="hidden" name="dateTime" value={slot ?? ""} />
      </div>

      <div>
        <label htmlFor="reason" className={labelClasses}>
          Reason for visit <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <textarea
          id="reason"
          name="reason"
          rows={3}
          placeholder="e.g. General check-up"
          className={`mt-2 block w-full resize-y rounded-3xl border-2 border-gray-200 bg-surface px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-accent focus:bg-white focus:shadow-pop`}
        />
      </div>

      <button
        type="submit"
        disabled={pending || slot === null}
        className="w-full rounded-full bg-accent py-3.5 text-center font-display text-sm font-bold text-white shadow-pop transition-all hover:-translate-y-0.5 hover:bg-navy-light hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.98] sm:w-auto sm:min-w-[200px]"
      >
        {pending ? "Booking…" : "Confirm booking"}
      </button>
      {slot === null && (
        <p className="text-xs text-gray-500">Choose a free slot to enable booking.</p>
      )}
    </form>
  );
}

```

**Actual behavior.** Binds scheduleAppointment; maintains selected H/date/slot; submits patient selection, staffId, hidden dateTime and optional reason.

**Internal documentation (outside the source).**

- Lines 25–28 bind action and local state.
- Lines 44–47 connect patient lookup; 60–79 provide professional selection, resetting slot on change.
- Lines 91–117 choose date/picker and submit selected timestamp; 134–138 disable while pending/no slot.

**Limitations / discrepancies.** UI constraints are not authoritative slot validation. No automatic post-conflict refresh; reason errors from server are not separately displayed next to the reason field.

### UI-14 — Reschedule form binding and current-slot exception

- **Relative source:** `components/appointment-reschedule-form.tsx`
- **Symbols / block:** AppointmentRescheduleForm
- **Exact inclusive lines:** 1–91
- **Traceability:** FR-16; UC-10; TC-11
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-14", "path": "components/appointment-reschedule-form.tsx", "start": 1, "end": 91, "sha256": "aea60c3fc68ef155a48a475b1bfe24da66614d9cb5ff1ffc6f5792d73aa50071", "fence_newline_added": false} -->
```tsx
"use client";

import { useActionState, useState } from "react";

import { SlotPicker } from "@/components/slot-picker";
import { rescheduleAppointment } from "@/lib/actions/appointments";
import type { AppointmentActionState } from "@/lib/validation/appointments";

const INITIAL_STATE: AppointmentActionState = { status: "idle" };

const inputClasses =
  "mt-1.5 block w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-900 outline-none transition-colors focus:border-navy-light focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-navy-light";

/** UC-10 · FR-16 — pick a new free slot for an existing appointment. */
export function AppointmentRescheduleForm({
  id,
  staffId,
  currentIso,
  currentReason,
}: {
  id: string;
  staffId: string;
  currentIso: string;
  currentReason: string;
}): React.ReactElement {
  const [state, formAction, pending] = useActionState(rescheduleAppointment, INITIAL_STATE);
  const [date, setDate] = useState(currentIso.slice(0, 10));
  const [slot, setSlot] = useState<string | null>(currentIso);

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="dateTime" value={slot ?? ""} />

      {state.message && (
        <div
          role="alert"
          className="animate-pop-in rounded-2xl border-l-4 border-status-cancelled bg-[#fae3e2]/60 px-4 py-3 text-sm text-gray-800"
        >
          {state.message}
        </div>
      )}

      <div>
        <label htmlFor="rescheduleDate" className="block text-sm font-medium text-gray-700">
          New date
        </label>
        <input
          id="rescheduleDate"
          type="date"
          value={date}
          onChange={(event) => {
            setDate(event.target.value);
            setSlot(null);
          }}
          className={`${inputClasses} sm:w-56`}
        />
      </div>

      <SlotPicker
        staffId={staffId}
        date={date}
        selected={slot}
        onSelect={setSlot}
        excludeIso={currentIso}
      />

      <div>
        <label htmlFor="rescheduleReason" className="block text-sm font-medium text-gray-700">
          Reason <span className="font-normal text-gray-400">(optional)</span>
        </label>
        <textarea
          id="rescheduleReason"
          name="reason"
          rows={2}
          defaultValue={currentReason}
          className={`mt-2 block w-full resize-y rounded-3xl border-2 border-gray-200 bg-surface px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-accent focus:bg-white focus:shadow-pop`}
        />
      </div>

      <button
        type="submit"
        disabled={pending || slot === null}
        className="w-full rounded-full bg-accent py-3.5 text-center font-display text-sm font-bold text-white shadow-pop transition-all hover:-translate-y-0.5 hover:bg-navy-light hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98] sm:w-auto sm:min-w-[180px]"
      >
        {pending ? "Rescheduling…" : "Confirm new time"}
      </button>
    </form>
  );
}

```

**Actual behavior.** Binds rescheduleAppointment, submits appointment ID/new timestamp/reason and uses current instant as the picker exclusion.

**Internal documentation (outside the source).**

- Lines 26–33 bind action/state and hidden references.
- Lines 60–66 pass staff/date/currentIso exclusion to SlotPicker.
- Lines 81–86 disable pending/null selection.

**Limitations / discrepancies.** Current date uses ISO slicing and the initial slot can remain selected. Returned fieldErrors are not rendered individually here; actor/time/race enforcement is in APT-04, with its documented gaps.

### UI-15 — Debounced booking patient selector

- **Relative source:** `components/patient-search-combobox.tsx`
- **Symbols / block:** PatientSearchCombobox
- **Exact inclusive lines:** 1–160
- **Traceability:** FR-09/13; UC-06/09; TC-07/10
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-15", "path": "components/patient-search-combobox.tsx", "start": 1, "end": 160, "sha256": "ae01e5845f9ab42e942919961c4215081d12aa52e7ba4268533bf106245b4991", "fence_newline_added": false} -->
```tsx
"use client";

import { Avatar } from "@/components/avatar";
import { useEffect, useRef, useState } from "react";

interface PatientHit {
  id: string;
  full_name: string;
  patient_code: string;
  phone: string | null;
}

/**
 * UC-09 patient selector — debounced lookup against /api/patients/search.
 * Keeps only identification fields client-side (no full records).
 */
export function PatientSearchCombobox({
  name = "patientId",
  preselectedId,
  preselectedLabel,
}: {
  name?: string;
  preselectedId?: string;
  preselectedLabel?: string;
}): React.ReactElement {
  const [query, setQuery] = useState("");
  const [state, setState] = useState<{ key: string; hits: PatientHit[] | null; error: boolean }>({
    key: "",
    hits: null,
    error: false,
  });
  const [chosen, setChosen] = useState<PatientHit | null>(
    preselectedId
      ? { id: preselectedId, full_name: preselectedLabel ?? "Selected patient", patient_code: "", phone: null }
      : null,
  );
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  const trimmed = query.trim().replace(/[%_,()]/g, "");
  const searchKey = trimmed.length >= 2 ? trimmed.toLowerCase() : "";
  const stale = state.key !== searchKey;

  useEffect(() => {
    if (chosen || searchKey === "") return;
    let cancelled = false;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      fetch(`/api/patients/search?q=${encodeURIComponent(searchKey)}`, {
        signal: controller.signal,
      })
        .then(async (res) => {
          if (!res.ok) throw new Error(String(res.status));
          return (await res.json()) as { results: PatientHit[] };
        })
        .then((body) => {
          if (cancelled) return;
          setState({ key: searchKey, hits: body.results, error: false });
          setOpen(true);
        })
        .catch((err: unknown) => {
          if (cancelled || (err as Error).name === "AbortError") return;
          setState({ key: searchKey, hits: [], error: true });
        });
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchKey, chosen]);

  // Close the dropdown on outside clicks.
  useEffect(() => {
    const onClick = (event: MouseEvent): void => {
      if (boxRef.current && !boxRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  if (chosen) {
    return (
      <div className="flex items-center justify-between rounded-full border-2 border-accent/30 bg-navy-tint px-4 py-3">
        <span className="text-sm font-semibold text-navy">
          {chosen.full_name}
          {chosen.patient_code && (
            <span className="ml-2 rounded-full bg-white px-2 py-0.5 text-xs font-bold">
              {chosen.patient_code}
            </span>
          )}
        </span>
        <button
          type="button"
          onClick={() => {
            setChosen(null);
            setQuery("");
            setState({ key: "", hits: null, error: false });
          }}
          className="text-xs font-medium text-navy underline underline-offset-2 focus-visible:outline-none"
        >
          Change
        </button>
        <input type="hidden" name={name} value={chosen.id} />
      </div>
    );
  }

  return (
    <div ref={boxRef} className="relative">
      <input
        type="search"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
        }}
        onFocus={() => !stale && state.hits && setOpen(true)}
        placeholder="Type a name, code (P-0198) or phone…"
        aria-label="Search for the patient"
        autoComplete="off"
        className="block w-full rounded-full border-2 border-gray-200 bg-surface px-5 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-accent focus:bg-white focus:shadow-pop"
      />
      {open && !stale && state.hits && state.hits.length > 0 && (
        <ul className="absolute z-10 mt-1 max-h-64 w-full list-none overflow-auto rounded-2xl border border-gray-100 bg-white p-1.5 shadow-pop">
          {state.hits.map((hit) => (
            <li key={hit.id}>
              <button
                type="button"
                onClick={() => {
                  setChosen(hit);
                  setOpen(false);
                }}
                className="block w-full px-4 py-2.5 text-left text-sm text-gray-800 transition-colors hover:bg-navy-tint focus-visible:bg-navy-tint focus-visible:outline-none"
              >
                <span className="flex items-center gap-2.5">
                  <Avatar name={hit.full_name} size="sm" />
                  <span className="font-medium">{hit.full_name}</span>
                  <span className="rounded-full bg-navy-tint px-2 py-0.5 text-xs font-bold text-navy">
                    {hit.patient_code}
                  </span>
                  {hit.phone && <span className="text-xs text-gray-500">{hit.phone}</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {open && !stale && state.hits !== null && state.hits.length === 0 && (
        <p className="mt-1 text-sm text-gray-500">No patients match — check the spelling or register them first.</p>
      )}
      <p className="mt-1.5 text-xs text-gray-500">
        Type at least 2 characters to search the register.
      </p>
    </div>
  );
}

```

**Actual behavior.** Requests identifying fields after two characters/250ms, cancels stale requests, handles selection/change and submits chosen patient UUID.

**Internal documentation (outside the source).**

- Lines 40–71 sanitize/debounce/fetch and handle AbortController cancellation.
- Lines 84–107 render chosen patient with hidden input.
- Lines 113–155 show query/results/no-match text.

**Limitations / discrepancies.** The error flag is stored but not rendered as a distinct failure. It lacks full combobox/listbox keyboard semantics. No patient-file read audit is issued by this request path.

### UI-16 — Booking page authorization and available professional list

- **Relative source:** `app/(app)/appointments/new/page.tsx`
- **Symbols / block:** NewAppointmentPage
- **Exact inclusive lines:** 1–64
- **Traceability:** FR-13/14; UC-09; TC-10/14
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-16", "path": "app/(app)/appointments/new/page.tsx", "start": 1, "end": 64, "sha256": "36d813d83f5add8f67905e71388f98bf2e8c03d6a24882ba0115545abd9c6ef5", "fence_newline_added": false} -->
```tsx
import type { Metadata } from "next";
import Link from "next/link";

import { AppointmentBookingForm } from "@/components/appointment-booking-form";import { requirePermission } from "@/lib/auth/session";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "New Booking",
};

/** UC-09 · FR-13/14 — schedule a patient with an available professional. */
export default async function NewAppointmentPage({
  searchParams,
}: PageProps<"/appointments/new">): Promise<React.ReactElement> {
  const actor = await requirePermission("appointments.schedule");
  const params = await searchParams;

  const supabase = await createSupabaseServerClient();

  const { data: hps } = await supabase
    .from("profiles")
    .select("id, full_name")
    .eq("role", "healthcare_professional")
    .eq("status", "active")
    .order("full_name");
  const hpList = (hps ?? []) as { id: string; full_name: string }[];

  let preselected: { id: string; label: string } | undefined;
  const patientParam = typeof params.patient === "string" ? params.patient : "";
  if (/^[0-9a-f-]{36}$/i.test(patientParam)) {
    const { data: patient } = await supabase
      .from("patients")
      .select("full_name, patient_code")
      .eq("id", patientParam)
      .maybeSingle();
    if (patient) {
      const row = patient as { full_name: string; patient_code: string };
      preselected = { id: patientParam, label: `${row.full_name} (${row.patient_code})` };
    }
  }

  return (
    <div className="mx-auto w-full max-w-2xl">
      <Link
        href="/appointments"
        className="text-sm font-medium text-navy underline-offset-2 hover:underline focus-visible:underline focus-visible:outline-none"
      >
        ← Back to calendar
      </Link>

      <h1 className="mt-4 font-display text-2xl font-bold text-gray-900">Schedule appointment</h1>
      <p className="mt-1 text-sm text-gray-600">
        Booking as {actor.full_name}. Slots update live; if someone books the same slot
        first, the system will tell you before anything is saved (FR-15).
      </p>

      <section className="mt-6 rounded-3xl bg-white p-6 shadow-soft">
        <AppointmentBookingForm hps={hpList} preselectedPatient={preselected} />
      </section>
    </div>
  );
}


```

**Actual behavior.** Requires scheduling capability, queries active H identities, optionally preselects a real patient and renders booking form.

**Internal documentation (outside the source).**

- Line 15 gates booking. Lines 20–38 load H choices/preselected patient.
- Line 58 connects those props to AppointmentBookingForm.

**Limitations / discrepancies.** This only queries a shared directory, not availability/rosters. Text saying slots update live means lookups, not a realtime subscription.

### UI-17 — Appointment detail, terminal state and management controls

- **Relative source:** `app/(app)/appointments/[id]/page.tsx`
- **Symbols / block:** AppointmentDetailPage
- **Exact inclusive lines:** 1–189
- **Traceability:** FR-16/17; UC-10/11; TC-11/12/14
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-17", "path": "app/(app)/appointments/[id]/page.tsx", "start": 1, "end": 189, "sha256": "15315fad70a6be4585192bd029b76b8158aa7815cfa760579fe6c9e40f2636be", "fence_newline_added": false} -->
```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { ConfirmSubmitButton } from "@/components/confirm-submit-button";
import { AppointmentRescheduleForm } from "@/components/appointment-reschedule-form";import { cancelAppointment } from "@/lib/actions/appointments";
import { getCurrentProfile } from "@/lib/auth/session";
import { can } from "@/lib/permissions/data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { AppointmentRow } from "@/types/database";

export const metadata: Metadata = {
  title: "Appointment",
};

const DATETIME_FMT = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Africa/Addis_Ababa",
});

/** UC-10 · FR-16 — reschedule or cancel a scheduled appointment. */
export default async function AppointmentDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}): Promise<React.ReactElement> {
  const profile = await getCurrentProfile();
  if (!profile || profile.status !== "active") redirect("/login");

  const { id } = await params;
  const sp = await searchParams;

  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("appointments")
    .select(
      "*, patient:patients(id, full_name, patient_code), hp:profiles!appointments_staff_id_fkey(full_name), booker:profiles!appointments_scheduled_by_fkey(full_name)",
    )
    .eq("id", id)
    .maybeSingle();
  const appt = (data ?? null) as unknown as
    | (AppointmentRow & {
        patient: { id: string; full_name: string; patient_code: string } | null;
        hp: { full_name: string } | null;
        booker: { full_name: string } | null;
      })
    | null;
  if (!appt) notFound();

  const mayManage = await can(profile.role, "appointments.schedule");
  const isScheduled = appt.status === "scheduled";
  const terminalError = sp.notice === "err-terminal";

  return (
    <div className="mx-auto w-full max-w-3xl">
      <Link
        href={`/appointments?date=${appt.date_time.slice(0, 10)}`}
        className="text-sm font-medium text-navy underline-offset-2 hover:underline focus-visible:underline focus-visible:outline-none"
      >
        ← Back to calendar
      </Link>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold text-gray-900">
          {DATETIME_FMT.format(new Date(appt.date_time))}
        </h1>
        <span
          className={`inline-block rounded-full px-3 py-1 text-xs font-semibold text-white ${
            appt.status === "scheduled"
              ? "bg-status-scheduled"
              : appt.status === "completed"
                ? "bg-status-completed"
                : appt.status === "cancelled"
                  ? "bg-status-cancelled"
                  : "bg-status-no-show"
          }`}
        >
          {appt.status === "no_show" ? "No-show" : appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
        </span>
      </div>

      {terminalError && (
        <p role="alert" className="mt-5 rounded-2xl border-l-4 border-status-cancelled bg-white px-4 py-3 text-sm text-gray-800 shadow-soft">
          This appointment is no longer scheduled, so it cannot be rescheduled or cancelled.
        </p>
      )}

      {/* --- SUMMARY --- */}
      <section className="mt-6 rounded-3xl bg-white p-6 shadow-soft">
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-gray-400">Patient</dt>
            <dd className="mt-0.5 text-sm">
              {appt.patient ? (
                <Link
                  href={`/patients/${appt.patient.id}`}
                  className="font-medium text-navy underline-offset-2 hover:underline focus-visible:underline focus-visible:outline-none"
                >
                  {appt.patient.full_name}
                  <span className="ml-2 rounded-full bg-navy-tint px-2 py-0.5 text-xs font-bold">
                    {appt.patient.patient_code}
                  </span>
                </Link>
              ) : (
                "—"
              )}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-gray-400">
              Healthcare professional
            </dt>
            <dd className="mt-0.5 text-sm text-gray-800">{appt.hp?.full_name ?? "—"}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-gray-400">
              Booked by
            </dt>
            <dd className="mt-0.5 text-sm text-gray-800">{appt.booker?.full_name ?? "—"}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-gray-400">
              Reason
            </dt>
            <dd className="mt-0.5 text-sm text-gray-800">{appt.reason ?? "—"}</dd>
          </div>
        </dl>
      </section>

      {/* --- MANAGE (UC-10) --- */}
      {isScheduled ? (
        mayManage ? (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_auto]">
            <div className="rounded-3xl bg-white p-6 shadow-soft">
              <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                Reschedule
              </h2>
              <div className="mt-4">
                <AppointmentRescheduleForm
                  id={appt.id}
                  staffId={appt.staff_id}
                  currentIso={appt.date_time}
                  currentReason={appt.reason ?? ""}
                />
              </div>
            </div>

            <div className="h-fit rounded-2xl border border-status-cancelled/40 bg-white p-6 shadow-soft lg:w-72">
              <h2 className="text-sm font-bold uppercase tracking-wider text-status-cancelled">
                Cancel visit
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Frees the slot immediately. The patient keeps their record; the entry
                stays on the audit trail.
              </p>
              <form action={cancelAppointment} className="mt-4">
                <input type="hidden" name="id" value={appt.id} />
                <ConfirmSubmitButton
                  confirmation={`Cancel ${appt.patient?.full_name ?? "this patient"}'s appointment on ${DATETIME_FMT.format(new Date(appt.date_time))}?`}
                  className="w-full rounded-full border border-status-cancelled bg-white px-5 py-2.5 text-sm font-bold text-status-cancelled transition-all hover:-translate-y-0.5 hover:bg-[#fae3e2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  Cancel appointment…
                </ConfirmSubmitButton>
              </form>
            </div>
          </section>
        ) : (
          <p className="mt-8 animate-pop-in rounded-2xl border-l-4 border-accent bg-navy-tint px-4 py-3 text-sm text-navy-dark">
            Rescheduling and cancellation are handled by reception. Contact the front
            desk for changes to this visit.
          </p>
        )
      ) : (
        <p className="mt-8 rounded-2xl bg-surface px-4 py-3 text-sm text-gray-500">
          This appointment is <strong>{appt.status === "no_show" ? "marked as a no-show" : appt.status}</strong>{" "}
          and is read-only.
        </p>
      )}
    </div>
  );
}

```

**Actual behavior.** Loads appointment with patient/professional/booker, uses EAT formatter, determines management permission/scheduled state and renders reschedule/cancel or read-only state.

**Internal documentation (outside the source).**

- Lines 34–59 verify active profile, retrieve target and calculate capability/status.
- Lines 95–134 display joined identities/reason; subsequent branch renders AppointmentRescheduleForm/cancelAppointment.
- Terminal branch explains why current non-scheduled rows cannot be changed through UI.

**Limitations / discrepancies.** Terminal-state protection in UI is not DB enforcement; action read/update races remain. This view does not provide completed/no-show marking.

### UI-18 — Role-permission form binding

- **Relative source:** `components/permission-toggle.tsx`
- **Symbols / block:** PermissionToggle, SubmitLabel
- **Exact inclusive lines:** 1–43
- **Traceability:** FR-04; UC-03; TC-04
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-18", "path": "components/permission-toggle.tsx", "start": 1, "end": 43, "sha256": "f54b313ae99e3f402424e5eeaac79babd4dec167d5cc79e2c06f7ddc23cf529b", "fence_newline_added": true} -->
```tsx
"use client";

import { useFormStatus } from "react-dom";

import { toggleRolePermission } from "@/lib/actions/permissions";

function SubmitLabel({ granted }: { granted: boolean }): React.ReactElement {
  const { pending } = useFormStatus();
  if (pending) return <span>Updating…</span>;
  return <span>{granted ? "Granted" : "Denied"}</span>;
}

/**
 * Pill button toggling one (role, permission) grant via a Server Action.
 * Announces its state with aria-pressed; the server response revalidates the
 * page so the control always reflects persisted reality after refresh.
 */
export function PermissionToggle({
  role,
  permission,
  granted,
}: {
  role: string;
  permission: string;
  granted: boolean;
}): React.ReactElement {
  return (
    <form action={toggleRolePermission}>
      <input type="hidden" name="role" value={role} />
      <input type="hidden" name="permission" value={permission} />
      <input type="hidden" name="enable" value={granted ? "false" : "true"} />
      <button
        type="submit"
        aria-pressed={granted}
        className={`inline-block min-w-[92px] rounded-full px-3 py-1 text-xs font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-wait disabled:opacity-70 active:scale-[0.95] ${
          granted ? "bg-accent hover:bg-navy-light" : "bg-gray-400 hover:bg-gray-500"
        }`}
      >
        <SubmitLabel granted={granted} />
      </button>
    </form>
  );
}
```

**Actual behavior.** Submits role/permission/desired enable value to toggleRolePermission and announces granted/pending state.

**Internal documentation (outside the source).**

- Lines 28–34 send hidden role/permission/enable and aria-pressed.
- Lines 7–10 use form status for Updating label.

**Limitations / discrepancies.** Pending label does not disable the button. Permission strings are untrusted input until validated by RBAC-01; UI state does not prove RLS effect.

### UI-19 — Permission screen and fixed staff-management rule

- **Relative source:** `app/(app)/admin/permissions/page.tsx`
- **Symbols / block:** PermissionsPage, ROLE_SUBTITLES
- **Exact inclusive lines:** 1–104
- **Traceability:** FR-03/04; UC-03; TC-04/14
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-19", "path": "app/(app)/admin/permissions/page.tsx", "start": 1, "end": 104, "sha256": "783103d6e34f34b3fccb81c3815e0af06c1ae63f6a82b7069aa16458aeb16465", "fence_newline_added": false} -->
```tsx
import type { Metadata } from "next";
import Link from "next/link";

import { RoleBadge } from "@/components/role-badge";
import { PermissionToggle } from "@/components/permission-toggle";import { Toast } from "@/components/toast";
import { requireAdministrator } from "@/lib/auth/session";
import {
  ALL_ROLES,
  getGrantedMatrix,
  PERMISSION_LABELS,
  TOGGLEABLE_PERMISSIONS,
} from "@/lib/permissions/data";

export const metadata: Metadata = {
  title: "Role Permissions",
};

const ROLE_SUBTITLES: Record<string, string> = {
  receptionist: "Front desk · registration & scheduling",
  healthcare_professional: "Clinical care · records & history",
  administrator: "Administration · accounts, settings, reports",
};

export default async function PermissionsPage({
  searchParams,
}: PageProps<"/admin/permissions">): Promise<React.ReactElement> {
  const actor = await requireAdministrator();
  const params = await searchParams;
  const saved = params.notice === "saved";
  const failed = params.notice === "error";

  const matrix = await getGrantedMatrix();

  return (
    <div className="mx-auto w-full max-w-5xl">
      <h1 className="font-display text-2xl font-bold text-gray-900">Role-based access permissions</h1>
      <p className="mt-1 max-w-3xl text-sm text-gray-600">
        Configure which capabilities each role holds (UC-03). Toggles can only{" "}
        <strong>narrow</strong> what the database&apos;s Row Level Security baseline already
        permits — they can never widen access beyond it (NFR-09 least privilege).
      </p>

      {saved && <Toast message="Permission updated." />}
      {failed && <Toast message="The permission change could not be saved. Please try again." tone="error" />}

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {ALL_ROLES.map((role) => (
          <section
            key={role}
            className="rounded-3xl bg-white p-5 shadow-soft"
          >
            <header className="border-b border-gray-100 pb-3">
              <RoleBadge role={role} />
              <p className="mt-2 text-xs text-gray-500">{ROLE_SUBTITLES[role]}</p>
            </header>

            <ul className="divide-y divide-gray-100">
              {TOGGLEABLE_PERMISSIONS.map((permission) => {
                const granted = matrix[role].has(permission);
                return (
                  <li key={permission} className="flex items-center justify-between gap-3 py-3">
                    <span className="text-sm text-gray-700">
                      {PERMISSION_LABELS[permission]}
                    </span>
                    <PermissionToggle role={role} permission={permission} granted={granted} />
                  </li>
                );
              })}

              {/* Fixed built-in rule */}
              <li className="flex items-center justify-between gap-3 py-3">
                <div>
                  <span className="text-sm text-gray-700">{PERMISSION_LABELS["staff.manage"]}</span>
                  <p className="text-xs text-gray-400">Built-in rule — not toggleable</p>
                </div>
                <span
                  className={`inline-block min-w-[92px] rounded-full px-3 py-1 text-center text-xs font-semibold ${
                    role === "administrator"
                      ? "bg-navy-tint text-navy"
                      : "bg-surface text-gray-400"
                  }`}
                >
                  {role === "administrator" ? "Always on" : "—"}
                </span>
              </li>
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-8 animate-pop-in rounded-2xl border-l-4 border-accent bg-navy-tint px-4 py-3 text-sm text-navy-dark">
        Signed in as {actor.full_name}. Every toggle here is written to the audit trail,
        and grants take effect immediately across all admin screens and server actions.
        Need staff changes instead? Head to{" "}
        <Link href="/admin/staff" className="font-semibold underline underline-offset-2">
          Manage staff accounts
        </Link>
        .
      </p>
    </div>
  );
}


```

**Actual behavior.** Requires A, reads the grant matrix, renders five toggles for each role and fixed staff-management status.

**Internal documentation (outside the source).**

- Lines 27–32 gate/read the matrix.
- Lines 47–85 enumerate roles and permissions plus fixed A rule.

**Limitations / discrepancies.** The UI claims immediate system-wide application but reports.generate is ignored by report gates and policies do not consult grants. Impossible role/permission combinations are offered.

### UI-20 — Destructive-action confirmation

- **Relative source:** `components/confirm-submit-button.tsx`
- **Symbols / block:** ConfirmSubmitButton
- **Exact inclusive lines:** 1–40
- **Traceability:** FR-01/16; NFR-05; UC-02/10; TC-03/11
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "UI-20", "path": "components/confirm-submit-button.tsx", "start": 1, "end": 40, "sha256": "7353a5d9b1c888cbb3991b0753fc542b5ecf0d6be7e405ee5da5930cfa32229c", "fence_newline_added": true} -->
```tsx
"use client";

import type { ReactNode } from "react";

/**
 * Submit button that asks for confirmation first (NFR-05: confirm dialogs
 * before destructive actions such as deactivating staff or deleting
 * accounts). Uses a native dialog so keyboard/screen-reader interaction and
 * focus handling come free.
 */
export function ConfirmSubmitButton({
  confirmation,
  className,
  disabled,
  title,
  children,
}: {
  confirmation: string;
  className?: string;
  disabled?: boolean;
  /** Native tooltip — used to explain why a guarded action is disabled. */
  title?: string;
  children: ReactNode;
}): React.ReactElement {
  return (
    <button
      type="submit"
      disabled={disabled}
      title={title}
      className={`active:scale-[0.98] ${className ?? ""}`}
      onClick={(event) => {
        if (!window.confirm(confirmation)) {
          event.preventDefault();
        }
      }}
    >
      {children}
    </button>
  );
}
```

**Actual behavior.** Uses a native browser confirm prompt before submit and preserves disabled/title/children props.

**Internal documentation (outside the source).**

- Lines 26–35 render submit button and prevent submission when confirmation is cancelled.

**Limitations / discrepancies.** Client confirmation is usability protection, not authorization or transactional safety. Server actions still enforce their own checks.

## 13. Database schema, migrations and SQL policies

All five migrations are reproduced completely, in filename order. They define all seven application tables: profiles, patients, medical_records, appointments, audit_logs, login_throttle and role_permissions. Supabase-managed auth.users is referenced, not redefined. Existing comments claiming approval, impossible double bookings or display-fields-only access are preserved verbatim; the explanations distinguish those comments from guarantees actually encoded by SQL. No SQL was executed.

### SQL-01 — Initial schema, identifier sequence, RLS and Auth trigger

- **Relative source:** `supabase/migrations/20260827000000_init_praams.sql`
- **Symbols / block:** user_role, appointment_status; five core tables; lookup indexes; patient_code_seq; auth_role; RLS policies; handle_new_user; on_auth_user_created
- **Exact inclusive lines:** 1–167
- **Traceability:** FR-01–FR-19; NFR-01/03/06/08/09/10; UC-01–UC-12; TC-03–TC-14
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "SQL-01", "path": "supabase/migrations/20260827000000_init_praams.sql", "start": 1, "end": 167, "sha256": "702026e39d39e73fa57ac7261b5998e55caa41d2a92820ad077d32bf7e839fa4", "fence_newline_added": false} -->
```sql
-- ============================================================================
-- PRAAMS — Initial schema + RLS (Phase 0)
-- Data model taken from PRAAMS_Coding_Agent_Brief.md §4, applied verbatim.
-- Additions beyond the contract are explicitly marked with "-- DEVIATION:".
--
-- Run order: Supabase Dashboard → SQL Editor → paste entire file → Run.
-- ============================================================================

-- Enums ----------------------------------------------------------------------
create type user_role as enum ('receptionist', 'healthcare_professional', 'administrator');
create type appointment_status as enum ('scheduled', 'completed', 'cancelled', 'no_show');

-- Staff accounts (profile row created alongside each Supabase auth.users row --
-- see the handle_new_user() trigger at the bottom of this file) ---------------
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role user_role not null,
  phone text,
  status text not null default 'active' check (status in ('active', 'inactive')),
  created_at timestamptz not null default now()
);

create table patients (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  date_of_birth date not null,
  gender text not null,
  phone text,
  address text,
  emergency_contact text,
  registered_by uuid references profiles(id),
  created_at timestamptz not null default now()
);

create table medical_records (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references patients(id) on delete cascade,
  author_id uuid not null references profiles(id),
  visit_date timestamptz not null default now(),
  diagnosis text not null,
  notes text,
  attachment_url text, -- reserved for future use; no upload UI required for MVP
  created_at timestamptz not null default now()
);

create table appointments (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references patients(id) on delete cascade,
  staff_id uuid not null references profiles(id),       -- the healthcare professional
  scheduled_by uuid not null references profiles(id),   -- the receptionist who booked it
  date_time timestamptz not null,
  status appointment_status not null default 'scheduled',
  reason text,
  created_at timestamptz not null default now()
);

create table audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  action text not null,
  target_entity text,
  target_id uuid,
  timestamp timestamptz not null default now()
);

-- Helpful indexes (NFR-01, NFR-08)
create index on patients (full_name);
create index on patients (phone);
create index on appointments (date_time);
create index on appointments (staff_id);
create index on medical_records (patient_id);

-- ============================================================================
-- DEVIATION: human-readable patient code (one flagged addition to §4)
--
-- Why: FR-09 requires patient lookup "by name, ID, or phone", and §10 seeds
-- identities carrying codes like `P-0231`, yet the §4 contract has no such
-- column. This adds the smallest possible field to satisfy both: a unique,
-- sequentially-generated display code. It does not replace the uuid PK — it
-- is an additional, immutable label shown in the UI. The Postgres sequence
-- guarantees race-safe uniqueness; its start value sits just above the
-- highest seeded code (P-0231) so new codes continue the same series.
-- ============================================================================
alter table patients add column patient_code text not null unique;
create sequence patient_code_seq start with 232 owned by patients.patient_code;
alter table patients
  alter column patient_code
  set default 'P-' || lpad(nextval('patient_code_seq')::text, 4, '0');

-- ============================================================================
-- Row Level Security — starter policies (§4 baseline)
-- ============================================================================
alter table profiles enable row level security;
alter table patients enable row level security;
alter table medical_records enable row level security;
alter table appointments enable row level security;
alter table audit_logs enable row level security;

create or replace function auth_role() returns user_role as $$
  select role from profiles where id = auth.uid();
$$ language sql security definer stable
set search_path = public; -- DEVIATION(hardening): pin search_path on SECURITY DEFINER fn

-- profiles
create policy "profiles_self_or_admin_select" on profiles for select
  using (id = auth.uid() or auth_role() = 'administrator');
create policy "profiles_admin_write" on profiles for all
  using (auth_role() = 'administrator');

-- patients: all authenticated staff can read; receptionist/admin create; broader staff can update
create policy "patients_select_staff" on patients for select
  using (auth.role() = 'authenticated');
create policy "patients_insert_receptionist" on patients for insert
  with check (auth_role() in ('receptionist', 'administrator'));
create policy "patients_update_staff" on patients for update
  using (auth_role() in ('receptionist', 'healthcare_professional', 'administrator'));
-- No delete policy on purpose: no use case deletes patient rows.

-- medical_records: readable by staff, insert-only by healthcare professionals (never editable — FR-12)
create policy "medrec_select_staff" on medical_records for select
  using (auth.role() = 'authenticated');
create policy "medrec_insert_hp" on medical_records for insert
  with check (auth_role() = 'healthcare_professional');
-- Deliberately no update/delete policy: entries are permanent once created.

-- appointments
create policy "appt_select_staff" on appointments for select
  using (auth.role() = 'authenticated');
create policy "appt_write_receptionist" on appointments for all
  using (auth_role() in ('receptionist', 'administrator'));

-- audit_logs: any authenticated action can write a log row; only admins can read them
create policy "audit_insert_all" on audit_logs for insert
  with check (auth.role() = 'authenticated');
create policy "audit_select_admin" on audit_logs for select
  using (auth_role() = 'administrator');

-- ============================================================================
-- Auto-create a profiles row whenever a new auth.users row appears.
-- Seeds name/role from raw_user_meta_data (the seed script sets these when
-- calling auth.admin.createUser). Falls back to email local-part and
-- 'receptionist' if metadata is absent; admins can correct afterwards (FR-01).
-- ============================================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email,
    coalesce((new.raw_user_meta_data->>'role')::user_role, 'receptionist')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
```

**Actual behavior.** Defines relational core, generated identifiers/timestamps, foreign keys and initial authorization plus profile creation on Auth signup.

**Internal documentation (outside the source).**

- Lines 10–11 define the three roles/four appointment statuses. Lines 15–66 define profiles/patients/medical_records/appointments/audit_logs and FK actions.
- Lines 69–73 create lookup indexes. Lines 86–90 add unique display code and sequence default.
- Lines 95–138 enable RLS and create policies using auth role/profile role.
- Lines 146–167 create profile bootstrap from new Auth metadata and attach after-insert trigger.

**Limitations / discrepancies.** No status/capability/self-actor checks in policies; appointment FOR ALL includes DELETE. Medical/audit no-update/delete rules apply to ordinary RLS clients, not owner/service role/cascades. signup metadata role is trusted at creation if signup is allowed. Clinical/name/date/slot constraints are less strict than Zod. Fixed lpad width risks truncation beyond four digits. Comments do not prove deployed policy tests.

### SQL-02 — Email throttle table and definer RPCs

- **Relative source:** `supabase/migrations/20260827000010_login_security.sql`
- **Symbols / block:** login_throttle, is_login_locked, register_failed_login, reset_failed_logins
- **Exact inclusive lines:** 1–79
- **Traceability:** FR-02; UC-01; TC-02; NFR-09
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "SQL-02", "path": "supabase/migrations/20260827000010_login_security.sql", "start": 1, "end": 79, "sha256": "a017392e80b59d233898070bacf21760cf393da0dd2e92c485058726ad2e058c", "fence_newline_added": true} -->
```sql
-- ============================================================================
-- PRAAMS — Login security: consecutive-failure lockout (UC-01)
--
-- Rule: after 5 consecutive failed password attempts for one email, that
-- account cannot be signed into for 30 minutes. Counters reset on success
-- and automatically once a lock has expired. Constants mirrored in
-- lib/constants.ts (LOCKOUT_MAX_ATTEMPTS / LOCKOUT_DURATION_MINUTES).
--
-- Applied via Dashboard → SQL Editor (paste-and-run), like migration 00001.
-- ============================================================================

create table if not exists public.login_throttle (
  email text primary key,
  failed_attempts integer not null default 0,
  locked_until timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.login_throttle enable row level security;
-- Deliberately zero policies: rows are read/written only through the
-- security-definer functions below, called from trusted server-side code
-- with the service-role key (which bypasses RLS entirely).

create or replace function public.is_login_locked(p_email text)
returns timestamptz
language sql stable
security definer
set search_path = public
as $$
  select case when locked_until > now() then locked_until end
  from public.login_throttle
  where email = lower(p_email);
$$;

create or replace function public.register_failed_login(p_email text)
returns timestamptz
language plpgsql
volatile
security definer
set search_path = public
as $$
declare
  v_attempts integer := 0;
begin
  insert into public.login_throttle (email, failed_attempts, locked_until)
  values (lower(p_email), 1, null)
  on conflict (email) do update
    set failed_attempts =
          -- Counter restarts once any previous lock has expired (consecutive model)
          case
            when login_throttle.locked_until is not null
                 and login_throttle.locked_until <= now() then 1
            else login_throttle.failed_attempts + 1
          end,
        locked_until = null, -- recomputed below if threshold reached
        updated_at = now();

  select failed_attempts into v_attempts
  from public.login_throttle where email = lower(p_email);

  if v_attempts >= 5 then
    update public.login_throttle
    set locked_until = now() + interval '30 minutes'
    where email = lower(p_email);
  end if;

  return (select locked_until from public.login_throttle where email = lower(p_email));
end;
$$;

create or replace function public.reset_failed_logins(p_email text)
returns void
language sql
volatile
security definer
set search_path = public
as $$
  delete from public.login_throttle where email = lower(p_email);
$$;
```

**Actual behavior.** Stores failures/lock-until by email and implements the five-failure/30-minute application lockout with lowercasing/reset after expiry.

**Internal documentation (outside the source).**

- Lines 12–22 create RLS-protected table without ordinary policies.
- Lines 24–33 return a future lock. Lines 35–69 insert/increment and lock at >=5.
- Lines 71–79 delete the throttle row on successful/reset path.

**Limitations / discrepancies.** All three are security definer; the migration contains no explicit EXECUTE revocation/selective grants. Actual project grants/defaults/exposure are unverified. Table RLS alone does not establish that only the server can call RPCs. There is no IP dimension or durable login audit trail.

### SQL-03 — Role grant table, defaults and account-deletion FK adjustments

- **Relative source:** `supabase/migrations/20260827000020_role_permissions.sql`
- **Symbols / block:** role_permissions, rp_select_staff, rp_admin_all, default grants, audit/patient FK changes
- **Exact inclusive lines:** 1–70
- **Traceability:** FR-01/03/04/12; UC-02/03; TC-03/04/14; NFR-10
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "SQL-03", "path": "supabase/migrations/20260827000020_role_permissions.sql", "start": 1, "end": 70, "sha256": "81187e34724b89094d77f6d74331815872a8e40cc36e852774d4a7404fe45f34", "fence_newline_added": true} -->
```sql
-- ============================================================================
-- PRAAMS — User management foundations (Phase 2: UC-02, UC-03)
--
-- 1. role_permissions: stores the administrator-configurable capability
--    matrix behind FR-04/UC-03. DEVIATION (flagged): §4's contract had no
--    permissions table; this adds the smallest possible store — (role,
--    permission) grant rows. Grants can only NARROW what Postgres RLS
--    already permits, never widen it, so security stays anchored in the DB.
--
--    Fixed exception: `staff.manage` is intentionally non-toggleable and is
--    enforced as administrator-only in application code — otherwise an
--    administrator could lock themselves out of account administration.
--
-- 2. Referential adjustments needed because FR-01 allows DELETING accounts:
--    - audit_logs.user_id        → ON DELETE SET NULL (audit rows survive;
--                                  the deleted actor is anonymized, which is
--                                  the correct posture for a permanent log).
--    - patients.registered_by    → ON DELETE SET NULL (patient survives).
--    App-side guards additionally refuse deleting a healthcare professional
--    who authored medical records (FR-12 forbids losing authorship context);
--    deactivation is offered for those cases instead.
--
-- Applied via Dashboard → SQL Editor, like the earlier migrations.
-- ============================================================================

create table if not exists public.role_permissions (
  role public.user_role not null,
  permission text not null,
  primary key (role, permission)
);

alter table public.role_permissions enable row level security;

-- Every signed-in staff member can evaluate capabilities server-side.
create policy "rp_select_staff" on public.role_permissions for select
  using (auth.role() = 'authenticated');

-- Administrators manage the grant set.
create policy "rp_admin_all" on public.role_permissions for all
  using (auth_role() = 'administrator')
  with check (auth_role() = 'administrator');

-- Defaults mirroring current behaviour exactly (UC-03 starts from status quo).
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

-- ---------------------------------------------------------------------------
-- FK relaxations for FR-01 account deletion (see header rationale)
-- ---------------------------------------------------------------------------
alter table public.audit_logs
  drop constraint audit_logs_user_id_fkey,
  add constraint audit_logs_user_id_fkey
    foreign key (user_id) references public.profiles(id)
    on delete set null;

alter table public.patients
  drop constraint patients_registered_by_fkey,
  add constraint patients_registered_by_fkey
    foreign key (registered_by) references public.profiles(id)
    on delete set null;
```

**Actual behavior.** Creates per-role capability rows, grants read to authenticated and writes to A, seeds defaults, preserves patients/audit rows when a profile is deleted by nulling actor/registrar.

**Internal documentation (outside the source).**

- Lines 26–41 define composite key, RLS and policies. Lines 44–55 insert ten default rows.
- Lines 60–70 replace user/registrar FKs with ON DELETE SET NULL.

**Limitations / discrepancies.** Permission text has no DB catalogue constraint; defaults are not proof of the current live matrix. Capability removal does not alter core policies. Nulling an audit actor preserves row but removes identity attribution; referenced clinical/appointment authors still restrict ordinary profile deletion.

### SQL-04 — Both exact scheduled-slot uniqueness guarantees

- **Relative source:** `supabase/migrations/20260827000030_appointment_slots.sql`
- **Symbols / block:** appointments_one_active_per_slot, appointments_patient_one_active_per_slot
- **Exact inclusive lines:** 1–20
- **Traceability:** FR-13/15/16; UC-09/10; TC-10/11
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "SQL-04", "path": "supabase/migrations/20260827000030_appointment_slots.sql", "start": 1, "end": 20, "sha256": "d1602743f1c2f834958ae986eba155c7a124da339c0e9ba9470c5ae64a5cc14b", "fence_newline_added": true} -->
```sql
-- ============================================================================
-- PRAAMS — Appointment slot integrity (Phase 4: FR-13/14/15)
--
-- Double-booking is impossible at the database level: only ONE appointment may
-- hold a 'scheduled' status for a given (staff_id, date_time) pair. Cancelling
-- or completing frees the slot; reschedule moves it atomically.
-- A parallel index keeps a patient from being booked into two rooms at once.
--
-- Applied via Dashboard → SQL Editor, like the earlier migrations.
-- ============================================================================

-- One active booking per healthcare-professional slot (FR-15).
create unique index if not exists appointments_one_active_per_slot
  on public.appointments (staff_id, date_time)
  where status = 'scheduled';

-- A patient cannot be in two appointments at the same instant either.
create unique index if not exists appointments_patient_one_active_per_slot
  on public.appointments (patient_id, date_time)
  where status = 'scheduled';
```

**Actual behavior.** Defines one scheduled row per professional/instant and one per patient/instant.

**Internal documentation (outside the source).**

- Lines 13–15 enforce professional/date_time uniqueness only for scheduled.
- Lines 18–20 enforce patient/date_time uniqueness with the same predicate.

**Limitations / discrepancies.** Indexes protect equal starts/concurrent duplicates when installed, not arbitrary 30-minute overlap or clinic schedule membership. Cancellation/completion/no_show free the unique keys. No database concurrency test was run.

### SQL-05 — Authenticated staff-directory row access

- **Relative source:** `supabase/migrations/20260827000040_profiles_directory_rls.sql`
- **Symbols / block:** profiles_staff_read
- **Exact inclusive lines:** 1–14
- **Traceability:** FR-03/13/14/17; UC-09/11; TC-10/12/14
- **Source status:** VERBATIM; no redactions required for this selected block.

<!-- PRAAMS_EXCERPT {"id": "SQL-05", "path": "supabase/migrations/20260827000040_profiles_directory_rls.sql", "start": 1, "end": 14, "sha256": "50a1eea4533e45a3b00e7c24a9ba0612ffecd820810cb21b42fcc2c3cf22669e", "fence_newline_added": true} -->
```sql
-- ============================================================================
-- PRAAMS — Staff directory visibility (approved during visual pass §3)
--
-- Why: colleague names are required by FR-13/FR-14 (booking dropdown for
-- receptionists), FR-17 (schedule attribution) and the dashboard tooltips.
-- The original self-or-admin SELECT policy hid colleagues from non-admin
-- staff. This policy widens read access to the staff directory (display
-- fields only — patients are never users of this system) for any
-- authenticated staff member. Write access stays administrator-only.
-- Owner-approved: yes (visual pass §3 decision).
-- ============================================================================

create policy "profiles_staff_read" on public.profiles for select
  using (auth.role() = 'authenticated');
```

**Actual behavior.** Adds an authenticated-user SELECT policy to profiles so colleagues can be resolved in booking/calendar/attribution queries.

**Internal documentation (outside the source).**

- Lines 13–14 define the actual row predicate auth.role()=authenticated.

**Limitations / discrepancies.** Despite the display-fields-only comment, a row policy does not restrict which columns are selected: email/phone/status are readable subject to object grants. The owner-approved source comment is not evidence of adviser approval or a signed baseline change.

### Database enforcement versus application validation

| Invariant | Database source | Application source / remaining difference |
|---|---|---|
| Profile role/status values | SQL-01 role enum/status CHECK | STAFF-02 validates role; activity is checked in app guards but not core RLS. |
| Patient identity | SQL-01 UUID PK and patient_code UNIQUE/default | PAT-01 does advisory duplicate queries; no name/phone/DOB uniqueness. patient_code immutability is a type/UI convention, not a column privilege/trigger. |
| Patient/author/booker relationships | SQL-01 FK definitions; SQL-03 nulling adjustments | Actions verify patient/active H selectively; DB does not require staff_id role/activity or actor fields equal auth.uid(). |
| Clinical validity | SQL-01 diagnosis NOT NULL, visit timestamp and author FK | MED-02 has length/nonfuture rules absent in DB; author-self check only by app assignment. |
| Clinical/audit permanence | No ordinary UPDATE/DELETE policies | Privileged clients/owner and patient cascades remain exceptions; audit actor can be nulled. |
| Booking conflicts | SQL-04 partial unique indexes | APT-03/04 do not enforce generated-slot membership; different overlapping starts can coexist. |
| Event provenance | SQL-01 audit insert requires authenticated role only | AUD-01 supplies actor by caller; authenticated direct inserts can forge metadata. |
| Permissions | SQL-03 protects grant-row management | Core table policies do not read role_permissions; interface/action restrictions are separate. |
| Valid dates, strings, phone | SQL types/NOT NULL only in relevant columns | Zod/JS validation adds rules but is not exhaustive and is bypassable by allowed direct writes. |

No database object beyond these migrations was invented. The installed schema, object privileges, trigger owner, function grants, data API configuration, backups, encryption/availability and actual records remain uninspected. Migration-file order is evidence of intended initialization, not proof every migration is applied.

## 14. Algorithms and pseudocode

The following is **derived documentation of actual source**, not verbatim code, proposed fixes or executable replacement implementations. Error paths and ordering deliberately preserve current behavior. `RETURN` means the action returns a state/HTTP response; `REDIRECT` is the framework control flow. `AUDIT` is a separate request that can throw without rolling back an earlier write. Role policy assumptions and deployment uncertainties remain as documented in Sections 6/13.

### ALG-01 — Staff login, lockout and session checks

**Objective:** authenticate an active operator through the application, count failures by lowercase email and gate protected requests. **Inputs:** FormData email/password; later request cookies/path. **Preconditions:** reachable Auth and throttle RPCs/configuration; matching profile for successful entry. **Outputs:** field-error/rejected/locked state, login/dashboard redirect or refreshed response. **Source:** AUTH-01/02/03/04/05, SQL-02; `lib/actions/auth.ts:17–115`, `proxy.ts:25–91`. **Coverage:** UC-01, FR-02/03/05, TC-01/02/15.

```text
1. Parse email/password with LoginFormSchema.
   If invalid, return field-error with email and field messages; do not echo password.
2. Lowercase accepted email; create privileged client.
3. Call is_login_locked(email).
   If RPC error, return generic rejection.
   If a future lock time exists, return locked state with EAT unlock display.
4. Call Supabase Auth signInWithPassword with accepted email/password.
5. If Auth returns an error:
   5.1 Call register_failed_login(email).
       SQL upserts/increments counter; expired lock restarts at one;
       counter >= 5 sets locked_until = database now + 30 minutes.
   5.2 If RPC fails, return generic rejection.
   5.3 If a lock time is returned, return locked; otherwise incorrect-credentials state.
6. If Auth succeeds, cookies have already been set.
7. Call reset_failed_logins(email); on failure return generic rejection.
8. Resolve Auth user; if missing, return generic rejection.
9. Read profile status; if missing/inactive, sign out and return deactivated message.
10. Redirect to /dashboard, where role-specific data/presentation is selected.
11. On later matched requests, proxy creates cookie-aware client and calls getUser.
    A thrown getUser failure is treated as unauthenticated.
12. For an authenticated protected-prefix request, parse last-activity cookie.
    Only if finite, positive and older than 30 minutes: sign out, clear cookies,
    redirect /login?reason=idle. Otherwise no idle termination occurs.
13. Redirect guest protected navigation to /login and authenticated /login to /dashboard.
14. In protected app layout/actions, require active profile and appropriate role/grant.
15. Browser watcher renews timestamp on mount/activity/focus at most once per 15 seconds;
    it does not run an automatic open-page logout countdown.
16. Explicit signOut calls Auth signout and redirects to /login; no application audit.
```

**Key limitations:** direct Auth need not call the custom throttle; inactive/idle state is not an independent RLS predicate; a missing/renewed/future activity cookie can avoid expiration; no login/denial/read audit exists. RPC privileges/settings are unknown.

### ALG-02 — Patient registration and duplicate detection

**Objective:** register a patient with advisory matching and generated code. **Inputs:** fullName, dateOfBirth, gender, optional phone/address/emergencyContact. **Preconditions:** active operator with patients.create; insert permitted by RLS. **Outputs:** field/failed state or saved detail redirect with notice/duplicate IDs. **Source:** PAT-01/02/05/06; SQL-01; `lib/actions/patients.ts:34–115`. **Coverage:** UC-04, FR-06/07, NFR-10, TC-05.

```text
1. Require patients.create.
2. Read demographic FormData strings; validate PatientFieldsSchema.
   If invalid, return field-error and entered values.
3. Remove selected filter metacharacters from accepted full name.
4. In parallel find up to five same-name/exact-phone rows when phone exists,
   and up to five same-name/exact-DOB rows. Treat missing data as empty;
   the action does not separately report duplicate-query errors.
5. Combine candidate UUIDs in a set. DO NOT stop for user review.
6. Resolve patients.create actor again.
7. Insert demographic row with registered_by = actor.id;
   database generates UUID, display code and created_at.
8. If insert errors or no returned ID, return failed state.
9. Write INSERT_PATIENT audit with returned patient UUID.
   If audit throws, earlier patient can remain saved.
10. Revalidate patient list and redirect to new detail with notice=created;
    add dup query parameter if matches exist.
11. Detail loads candidates and shows warning/links AFTER record creation.
```

**Update branch:** require patients.edit -> validate UUID/fields -> check target -> update demographics -> if error return failed -> audit UPDATE_PATIENT -> revalidate -> return saved (`lib/actions/patients.ts:121–187`). **Discrepancy:** the readable requirements UC-04/TC-05 expects review before insert; Senior Doc pseudocode also swaps scan/save order. Do not alter this algorithm to make it idealized.

### ALG-03 — Medical-record entry creation

**Objective:** append an attributed clinical entry. **Inputs:** patientId, visitDate, diagnosis, optional notes. **Preconditions:** active records.add grant and H insert role; patient exists. **Outputs:** failed/field-error state or detail redirect. **Source:** MED-01/02/07, SQL-01; `lib/actions/patients.ts:191–251`. **Coverage:** UC-07, FR-10/12, NFR-10, TC-08.

```text
1. Require records.add and obtain actor.
2. Validate patient UUID; if invalid return failed.
3. Validate visit datetime as parseable/nonfuture, diagnosis 3–200 trimmed characters,
   optional notes <= 2,000; if invalid return field-error.
4. Read patient ID; if missing return failed.
5. Convert accepted visitDate with new Date(...).toISOString().
6. Insert patient_id, author_id=actor.id, converted visit_date, diagnosis and notes/null.
7. If insert fails or returned row missing, return failed.
8. Write INSERT_MEDICAL_RECORD audit; throwing does not roll back prior insert.
9. Revalidate patient detail; redirect with record-added notice.
10. History reads all returned patient entries ordered visit_date descending with author.
```

**Decisions/limitations:** browser datetime-local has no offset; server timezone controls conversion. Clinical timestamps/default created_at come from supplied visit time and DB insertion time respectively. No attachment/correction-link/update/delete workflow exists; a correction is a new ordinary entry. DB author-self binding is absent.

### ALG-04 — Slot generation and availability

**Objective:** generate a common clinic day and show free future starts for a professional. **Inputs:** dateISO; API staff/date/current time. **Preconditions:** active API caller; query shapes accepted. **Outputs:** slot list with ISO/label/available, closed flag, empty past date or 400/401. **Source:** APT-01/05/06; `lib/constants.ts:40–52`, slots API:12–56. **Coverage:** FR-14, UC-09, TC-10.

```text
1. API resolves active profile; otherwise return 401.
2. Validate loose UUID/date string shapes; otherwise return 400.
3. If date string sorts earlier than todayInAddis, return empty slots.
4. Determine weekday from calendar date; if Sunday, generator returns empty.
   API interprets empty generated list as closed=true.
5. Otherwise enumerate minutes 09:00 through 16:30 inclusive in 30-minute increments.
   Format each start as date + HH:mm:00 +03:00.
6. Query scheduled appointments for given professional within EAT date bounds.
   Build a set of returned date_time instants; query errors are not separately handled.
7. For each generated start: available = start is after now AND not in booked set.
8. Return slots/closed=false. Picker handles load/error/closed/none/selection states.
9. For rescheduling the picker can re-enable its own current future instant.
```

**Limitations:** no per-professional roster, selected-patient conflict filtering or reservation. SlotPicker restrictions are not duplicated by booking schema/SQL. Current same-parameter availability is not continuously refreshed.

### ALG-05 — Appointment scheduling and conflict detection

**Objective:** insert an attributed scheduled booking and handle exact-start conflicts. **Inputs:** patientId, staffId, dateTime, optional reason. **Preconditions:** active appointments.schedule grant and R/A RLS write role. **Outputs:** field/failed state or calendar redirect. **Source:** APT-03/04, SQL-04; `lib/actions/appointments.ts:33–127`. **Coverage:** UC-09, FR-13/14/15, TC-10.

```text
1. Require appointments.schedule; obtain actor.
2. Parse schema: UUIDs, parseable timestamp later than now minus 60 seconds,
   optional reason <=200. On invalid input return field-error.
3. Convert timestamp to UTC ISO.
4. Read target professional role/status; require active healthcare_professional.
5. Read patient; require existence.
6. Query existing scheduled appointment with same staff_id and exact instant.
   If found, return slot-taken failed state.
7. Insert scheduled patient/staff/booker/time/reason row.
8. If database returns 23505, return same slot-taken message;
   either professional or patient partial unique index can cause this.
9. On other insert error/missing result return generic booking failure.
10. Write INSERT_APPOINTMENT audit after successful insert.
11. Revalidate /appointments; redirect with scheduled notice and ISO date slice.
```

**Limitations:** no check that supplied instant belongs to generated slots. Exact unique keys do not forbid different overlapping starts. Audit is independent, precheck is advisory under concurrency, and actual installed indexes are unverified.

### ALG-06 — Appointment rescheduling and cancellation

**Objective:** modify a currently scheduled row through the staff workflow. **Inputs:** appointment ID, and new timestamp/reason for reschedule. **Preconditions:** active appointments.schedule grant and R/A RLS rights. **Outputs:** failure state/notice or calendar redirect. **Source:** APT-04; `lib/actions/appointments.ts:133–238`. **Coverage:** UC-10, FR-16/15, TC-11.

```text
1. Require appointments.schedule.
2. RESCHEDULE:
   2.1 Validate ID/new datetime/reason; on invalid return field-error.
   2.2 Read existing status/staff/patient; reject missing or not scheduled.
   2.3 Check scheduled exact-start staff clash excluding current ID; if found fail.
   2.4 Update date_time/reason WHERE id=current ID (no status predicate on update).
   2.5 Map 23505 to slot-taken; other DB error to generic failed state.
   2.6 Audit RESCHEDULE_APPOINTMENT, invalidate detail/calendar and redirect.
3. CANCEL:
   3.1 Validate UUID; invalid -> list error notice.
   3.2 Read status/date; missing -> not-found notice.
   3.3 If not scheduled, redirect to detail terminal-error notice.
   3.4 Update status=cancelled WHERE id=current ID (no status predicate on update).
   3.5 On error redirect list error; otherwise audit CANCEL_APPOINTMENT.
   3.6 Invalidate calendar/detail and redirect to prior date with cancellation notice.
```

**Limitations:** read-check-update race is preserved; reschedule does not revalidate assigned professional activity/role. Original scheduled_by/staff/patient remain unchanged. No row deletion/completion/no-show action is part of these functions.

### ALG-07 — Staff account management

**Objective:** provision and manage staff accounts with implemented guardrails. **Inputs:** create/update FormData, ID/desired status, or ID for deletion. **Preconditions:** active Administrator; configured service-role Auth client for privileged paths. **Outputs:** action state or staff-list/detail notices. **Source:** STAFF-01/02; SQL-01/03. **Coverage:** UC-02, FR-01/03/12, TC-03/14.

```text
1. For every operation requireAdministrator.
2. CREATE:
   2.1 Validate name/email/phone/role/password; return field errors if invalid.
   2.2 Query duplicate profile email; if found return duplicate failure.
   2.3 auth.admin.createUser(email,password,email_confirm=true,user_metadata name/role).
   2.4 On error/missing user return failure.
   2.5 Trigger creates base profile; privileged upsert finalizes name/email/role/phone/active.
   2.6 If profile finalization fails return explicit partially-created failure.
   2.7 Audit CREATE_STAFF, invalidate list and redirect.
3. UPDATE:
   3.1 Validate UUID and name/phone/role; reject changing own role.
   3.2 Require target profile exists; update those fields through RLS.
   3.3 On error fail; otherwise audit UPDATE_STAFF, revalidate and return saved.
4. STATUS:
   4.1 Validate UUID and active/inactive target.
   4.2 Refuse own deactivation; require target exists.
   4.3 If deactivating an A, require another active A by a separate count query.
   4.4 Update profile status; on error redirect failure.
   4.5 If changed, audit DEACTIVATE_STAFF/REACTIVATE_STAFF;
       changed reactivation calls reset_failed_logins(email).
   4.6 Revalidate and redirect changed/noop notice.
5. DELETE:
   5.1 Validate UUID; refuse own ID; require target exists.
   5.2 Count authored clinical and staff/booker appointment references.
       Refuse deletion if any; offer deactivation through UI.
   5.3 If target A, require another active A.
   5.4 Write DELETE_STAFF audit BEFORE deleting Auth account.
   5.5 auth.admin.deleteUser; on error redirect failure.
   5.6 Profile cascades; selected audit/registrar links become null.
   5.7 Reset throttle, revalidate list and redirect deleted notice.
```

**Limitations:** separate queries/requests do not guarantee last-admin invariants under concurrency. Deactivation changes profile, not Auth ban/revocation. Existing email/password cannot be changed. Demo credentials/provisioning output are not included in this pack.

### ALG-08 — Role permission configuration and checks

**Objective:** store role grants and consult them in guarded app actions. **Inputs:** role, permission, enable true/false; checks use role/permission strings. **Preconditions:** A for changing grants, active operator for guarded operations. **Outputs:** saved/error redirect; cached matrix/boolean. **Source:** RBAC-01/02, AUTH-02, SQL-03. **Coverage:** UC-03, FR-03/04, TC-04/14.

```text
1. Require active administrator for grant mutation.
2. Parse role enum, permission string, enable enum; malformed -> error redirect.
3. Require permission in five-item toggleable catalogue; fixed/unknown -> error.
4. If enable=true, upsert (role,permission); else delete matching pair.
5. On DB error redirect error. Otherwise write UPDATE_ROLE_PERMISSION suffix event.
6. Revalidate permissions/dashboard and redirect saved.
7. getGrantedMatrix reads all visible role_permissions rows into three role sets;
   missing rows/data mean no grant; force staff.manage on for A and off for others.
8. can returns fixed A-only staff.manage or set membership.
9. requirePermission separately requires active profile and can(...);
   absent/inactive -> login; denied -> dashboard; allowed -> actor.
```

**Limitations:** reports/navigation use fixed roles; core RLS does not call this catalogue. Persistence of a toggle is not proof its advertised effect is supported by database rights.

### ALG-09 — Administrative report generation

**Objective:** build the current three reports and expose screen/CSV/browser print. **Inputs:** type/from/to. **Preconditions:** active A at page/export entry; visible relevant tables. **Outputs:** ReportResult, CSV attachment, screen empty/error/table, or browser print dialog. **Source:** REP-01–04. **Coverage:** UC-12, FR-18/19, TC-13/14.

```text
1. Page requiresAdministrator; export requires active profile and role=A explicitly.
2. Page chooses valid report type or registrations default, shape-valid dates or
   a default last-30-day window. Export rejects unknown type/malformed/reversed dates.
3. Validate range shapes and lexical from<=to; impossible calendar dates are not rejected.
4. Form EAT lower 00:00:00 and inclusive upper 23:59:59 bounds.
5. For registrations query patients.created_at with registrar, exact count, newest first,
   limit 500; map demographic report rows and total.
6. For appointments query date_time with patient/professional, exact count, newest first,
   limit 500; reduce per-status counts over those fetched rows only.
7. For staff-activity query audit timestamp/actor/action/target, exact count, newest first,
   limit 500; group fetched rows by actor display name and show top five.
8. Missing query data is mapped to empty arrays; errors are not separately surfaced.
9. Mark truncated when exact count >500; page shows summary/cap/empty/table states.
10. CSV: quote cells containing comma/quote/LF, double quotes, join comma cells/CRLF rows;
    return text/csv attachment from the SAME capped report result.
11. Print: window.print opens browser print dialog; user may choose PDF destination.
```

**Limitations:** full exact total and capped subtotals may disagree; some times use default host timezone. CSV has no native total/cap warning/formula neutralization. No native PDF generator or test pass is implied.

### ALG-10 — Audit-event writing

**Objective:** persist caller-supplied action attribution. **Inputs:** userId:string, action:string, targetEntity:string, targetId:string|null. **Preconditions:** current authenticated session with audit INSERT policy; valid FK/UUID payload. **Outputs:** Promise<void> or thrown Supabase error. **Source:** AUD-01, SQL-01/03; `lib/audit.ts:15–29`. **Coverage:** FR-12, NFR-10, TC-05/08/10/11/14.

```text
1. Create cookie-aware Supabase client.
2. Construct payload with caller user_id, action, target_entity, target_id.
3. Insert into audit_logs; default DB id/timestamp are supplied when omitted.
4. If error is returned, throw it. Otherwise return normally.
5. Do not infer rollback of a prior caller write; no shared transaction is established.
```

**Limitations:** actor is assigned by action caller and not independently bound by policy; no login/denial/read events, before/after snapshots or automatic DB mutation trigger. Ordinary update/delete absence is not an owner-proof immutable ledger.

## 15. Mermaid flowcharts

These five diagrams are **derived documentation, not verbatim source**. Their branching/order follows the included blocks, including current gaps. They can be rendered later as report figures; rendering/pixel verification is not claimed here.

### FC-01 — Authentication (AUTH-01/04, SQL-02; UC-01)

```mermaid
flowchart TD
    A[Submit email and password] --> B{Login schema valid?}
    B -- No --> C[Return field errors]
    B -- Yes --> D[Lowercase email; is_login_locked RPC]
    D --> E{RPC error or active lock?}
    E -- Error --> F[Generic rejection]
    E -- Locked --> G[Return locked with EAT unlock time]
    E -- Neither --> H[Supabase password authentication]
    H --> I{Auth error?}
    I -- Yes --> J[register_failed_login RPC]
    J --> K{RPC error / threshold?}
    K -- Error --> F
    K -- Five or more --> G
    K -- Below five --> L[Incorrect-credentials state]
    I -- No --> M[Cookies set; reset_failed_logins RPC]
    M --> N{Reset error?}
    N -- Yes --> F
    N -- No --> O[Resolve user and profile]
    O --> P{Profile active?}
    P -- No --> Q[Sign out; deactivated message]
    P -- Yes --> R[Redirect to role dashboard]
    R --> S[Later protected request through proxy]
    S --> T{Finite positive stale activity cookie?}
    T -- Yes --> U[Sign out; clear cookies; login idle redirect]
    T -- No --> V[Continue; active-profile and action guards]
```

Missing/expired/invalid/future activity values and new browser activity can take the continue path. There is no open-page inactivity timer; this annotation is part of the figure interpretation.

### FC-02 — Registration (PAT-01/06; UC-04)

```mermaid
flowchart TD
    A[Patient form] --> B[Require patients.create]
    B --> C{Demographic schema valid?}
    C -- No --> D[Return field errors]
    C -- Yes --> E[Query same name plus phone or DOB]
    E --> F[Collect candidate IDs; no operator review stop]
    F --> G[Resolve authorized actor again]
    G --> H[Insert patient; database generates IDs]
    H --> I{Insert error / missing result?}
    I -- Yes --> J[Return registration failure]
    I -- No --> K[Separate INSERT_PATIENT audit]
    K --> L{Audit error?}
    L -- Yes --> M[Throw; patient may remain saved]
    L -- No --> N[Revalidate; redirect to saved patient]
    N --> O{Candidate IDs present?}
    O -- Yes --> P[Show duplicate warning and links AFTER save]
    O -- No --> Q[Show registration confirmation]
```

The reference use case/TC expects pre-create review; the diagram intentionally documents the existing post-save warning.

### FC-03 — Clinical entry (MED-01/02/07; UC-07)

```mermaid
flowchart TD
    A[Clinical form with local datetime] --> B[Require records.add]
    B --> C{Patient UUID and clinical schema valid?}
    C -- No --> D[Return field or reference errors]
    C -- Yes --> E[Query patient]
    E --> F{Patient found?}
    F -- No --> G[Return missing-patient failure]
    F -- Yes --> H[Parse datetime in server zone; convert ISO]
    H --> I[Insert entry with actor.id as author]
    I --> J{Insert succeeded?}
    J -- No --> K[Return clinical insert failure]
    J -- Yes --> L[Separate INSERT_MEDICAL_RECORD audit]
    L --> M{Audit error?}
    M -- Yes --> N[Throw; entry may remain saved]
    M -- No --> O[Invalidate detail and redirect]
    O --> P[History query orders visit_date descending]
```

No update/delete/attachment/amendment-link branch exists. Ordinary RLS insert-only behavior and privileged exceptions are described in SQL-01.

### FC-04 — Appointments (APT-01/03/04/05, SQL-04; UC-09/10)

```mermaid
flowchart TD
    A[Choose patient, professional and date] --> B[Slots API: generate clinic starts and read bookings]
    B --> C[Picker disables closed/past/booked choices]
    C --> D[Submit action; require appointments.schedule]
    D --> E{Requested operation?}
    E -- Book --> F[Validate schema; require active H and existing patient]
    E -- Reschedule --> G[Validate schema; read existing scheduled row]
    E -- Cancel --> H[Validate ID; read existing scheduled row]
    F --> I[Check exact staff-start clash]
    G --> I
    I --> J{Clash found?}
    J -- Yes --> K[Return slot-taken failure]
    J -- No --> L[Insert booking or update time/reason]
    H --> M[Update status to cancelled by ID]
    L --> N{Database result?}
    N -- Unique conflict --> K
    N -- Other error --> O[Return failure]
    N -- Success --> P[Separate operation audit]
    M --> Q{Update error?}
    Q -- Yes --> O
    Q -- No --> P
    P --> R{Audit error?}
    R -- Yes --> S[Throw; prior mutation may remain]
    R -- No --> T[Invalidate and redirect to calendar]
```

Validation/missing/inactive/terminal checks return their errors before the shown writes. Reschedule does not repeat the active-H lookup. Action validation does not enforce slot-generator membership; unique indexes cover equal scheduled starts only.

### FC-05 — Reporting (REP-01–04; UC-12)

```mermaid
flowchart TD
    A[Request report page or CSV] --> B{Active Administrator?}
    B -- No --> C[Redirect or 401/403 according to entry point]
    B -- Yes --> D[Choose/default type and dates; validate shape/order]
    D --> E{Range/type accepted?}
    E -- No --> F[Page invalid-range state or export 400]
    E -- Yes --> G{Report type}
    G -- Registrations --> H[Query patients.created_at plus registrar]
    G -- Appointments --> I[Query appointment date_time plus patient and H]
    G -- Staff activity --> J[Query audit timestamp plus actor]
    H --> K[Exact overall count; latest 500 detail rows]
    I --> K
    J --> K
    K --> L[Map formatted rows; reduce fetched status/staff subtotals]
    L --> M{Output}
    M -- Screen --> N[Summary, cap notice, empty state or table]
    M -- CSV --> O[Quote/escape cells; send attachment]
    N --> P[Optional browser window.print]
    P --> Q[Browser printer or Save as PDF destination]
```

Query errors are currently mapped to missing data rather than a distinct report failure. No native PDF-generator branch and no dynamic reports.generate check are present.

## 16. Internal function-by-function documentation

This is technical commentary, not source code. Actual signatures/comments/conditions are in the verbatim blocks. The dossiers describe parameter contracts, return/error behavior, authority, reads/writes, audit, dependencies and key statements; original comments are not rewritten to promise stronger guarantees.

### signIn

**Source:** `lib/actions/auth.ts:17–108` (AUTH-01). **Responsibility:** Application login and email lockout.

- **Inputs / return / errors:** (_prevState: LoginActionState, formData: FormData) -> Promise<LoginActionState>; field/rejected/locked state or success redirect; unexpected exceptions may propagate.
- **Authorization / validation:** Public entry; LoginFormSchema then lowercase; active profile checked after Auth success.
- **Database / audit:** Read throttle/Auth/profile; update throttle; Auth sets cookies. No application event.
- **Dependencies:** Schema, privileged/SSR clients, formatter, Next redirect.
- **Key statements:** L44 lock; L58 authenticate; L64 failure count; L85 reset; L98 active; L108 redirect.
- **Edge cases / limits:** Direct Auth/RPCs need not follow this action. Reset failure follows issued cookies; no provider settings proof.

### signOut

**Source:** `lib/actions/auth.ts:112–115` (AUTH-01). **Responsibility:** End application Auth session.

- **Inputs / return / errors:** No args -> Promise<void>; login redirect; Auth result unchecked.
- **Authorization / validation:** Current cookie-aware Auth context.
- **Database / audit:** Auth signOut and cookies. No event.
- **Dependencies:** SSR client, redirect.
- **Key statements:** L114 signout; L115 redirect.
- **Edge cases / limits:** No explicit activity-cookie clearing; remote revocation behavior untested.

### getCurrentProfile

**Source:** `lib/auth/session.ts:15–28` (AUTH-02). **Responsibility:** Resolve operator profile.

- **Inputs / return / errors:** Cached async -> Promise<ProfileRow|null>.
- **Authorization / validation:** getUser validates identity; helper itself admits inactive profiles.
- **Database / audit:** SELECT profiles by Auth UUID. No read event.
- **Dependencies:** React cache, SSR client.
- **Key statements:** L17 Auth; L19 absent user; L21–25 maybeSingle.
- **Edge cases / limits:** Query errors are not distinct from missing profile; cache is not durable session storage.

### requireAdministrator

**Source:** `lib/auth/session.ts:36–42` (AUTH-02). **Responsibility:** Gate fixed administrator functions.

- **Inputs / return / errors:** No args -> Promise<ProfileRow>; redirects dashboard on failure.
- **Authorization / validation:** Requires profile, active status and administrator role.
- **Database / audit:** Reads profile through helper. No denial event.
- **Dependencies:** getCurrentProfile, redirect.
- **Key statements:** L38 combines conditions.
- **Edge cases / limits:** Does not consult role_permissions; this gate sends absent profiles to dashboard too.

### requirePermission

**Source:** `lib/auth/session.ts:50–61` (AUTH-02). **Responsibility:** Gate active capability.

- **Inputs / return / errors:** permission:string -> Promise<ProfileRow>; login/dashboard redirects.
- **Authorization / validation:** Active profile then can(role,permission).
- **Database / audit:** Reads profile/grants. No denial event.
- **Dependencies:** Profile helper, dynamic permission module, redirect.
- **Key statements:** L52 active; L56 can; L57 denied.
- **Edge cases / limits:** JavaScript guard is not used by independent RLS policies.

### formatLockoutUntil

**Source:** `lib/validation/auth.ts:30–36` (AUTH-03). **Responsibility:** Display lock deadline.

- **Inputs / return / errors:** iso:string -> string; invalid date may throw.
- **Authorization / validation:** No authentication/schema inside helper.
- **Database / audit:** No DB. No audit.
- **Dependencies:** Intl.DateTimeFormat.
- **Key statements:** Explicit Africa/Addis_Ababa formatting plus EAT suffix.
- **Edge cases / limits:** Display only; no expiry enforcement.

### proxy

**Source:** `proxy.ts:25–92` (AUTH-04). **Responsibility:** Refresh session cookies and enforce request gating.

- **Inputs / return / errors:** NextRequest -> Promise<NextResponse>.
- **Authorization / validation:** getUser plus stale-positive-cookie/path check; no profile role/status query.
- **Database / audit:** Auth getUser/signOut; cookie mutations. No event.
- **Dependencies:** NextResponse, Supabase SSR, timeout/cookie constants.
- **Key statements:** L36–41 refreshed cookies; L61 stale check; L68–72 redirect clearances; L77–89 redirects.
- **Edge cases / limits:** Missing/future/renewed cookie avoids expiry; no open-page timer; guest APIs may redirect.

### IdleCookieWatcher

**Source:** `components/idle-cookie-watcher.tsx:12–42` (AUTH-05). **Responsibility:** Record client interaction.

- **Inputs / return / errors:** No props -> null; effect handlers and cleanup.
- **Authorization / validation:** No Auth check; global mount.
- **Database / audit:** Writes document.cookie only. No event.
- **Dependencies:** useEffect, timeout/name constants.
- **Key statements:** 15-second throttle, 60-minute lifetime, mount/pointer/key/wheel/focus.
- **Edge cases / limits:** Client cookie/time mutable; focus can renew after idle; no forced logout timer.

### createStaff

**Source:** `lib/actions/staff.ts:39–117` (STAFF-01). **Responsibility:** Provision Auth account/profile.

- **Inputs / return / errors:** StaffActionState + FormData -> Promise<StaffActionState> or redirect; partial creation state possible.
- **Authorization / validation:** Active A; StaffCreateSchema; duplicate profile-email check.
- **Database / audit:** Auth admin create with email confirmed; privileged profile upsert. CREATE_STAFF after success.
- **Dependencies:** Clients, schema, adapter, revalidation/redirect.
- **Key statements:** L80 Auth; L97 profile; L105 partial failure; L113 audit.
- **Edge cases / limits:** Not atomic; failure rawValues may include password; no initial-password rotation UI.

### updateStaff

**Source:** `lib/actions/staff.ts:121–190` (STAFF-01). **Responsibility:** Edit name/phone/role.

- **Inputs / return / errors:** StaffActionState + FormData -> Promise<StaffActionState>.
- **Authorization / validation:** Active A; UUID/schema; cannot change own role.
- **Database / audit:** Target read then profile update via RLS; no email/Auth password change. UPDATE_STAFF after write.
- **Dependencies:** Guard/schema/SSR/audit/revalidation.
- **Key statements:** L148 self role; L163 missing; L168 update.
- **Edge cases / limits:** No version/DB last-admin invariant or affected-row check against concurrent disappearance.

### toggleStaffStatus

**Source:** `lib/actions/staff.ts:193–255` (STAFF-01). **Responsibility:** Set desired profile activity.

- **Inputs / return / errors:** FormData id/targetStatus -> Promise<void> notice redirects.
- **Authorization / validation:** Active A; UUID/enum; no self-deactivation; count another active A when needed.
- **Database / audit:** Read/update profile; reset throttle on changed reactivation. DEACTIVATE_STAFF / REACTIVATE_STAFF only if changed.
- **Dependencies:** Guard, clients, UUID schema, adapter, RPC.
- **Key statements:** L218–226 last A; L229 changed; L236–245 event/reset.
- **Edge cases / limits:** Does not ban Auth/revoke JWT; active-to-active noop does not unlock; checks/write separate.

### deleteStaff

**Source:** `lib/actions/staff.ts:263–313` (STAFF-01). **Responsibility:** Remove eligible Auth/profile account.

- **Inputs / return / errors:** FormData id -> Promise<void> notices/redirects.
- **Authorization / validation:** Active A; UUID; no self/history/linked appointments/last A deletion.
- **Database / audit:** Count links; audit; Auth delete cascades profile; reset throttle. DELETE_STAFF BEFORE deletion.
- **Dependencies:** SSR/admin clients, guard, adapter, schema.
- **Key statements:** L283–290 links; L293–300 active A; L304 audit then L306 delete.
- **Edge cases / limits:** Audit can describe failed deletion; separate counts race; FKs independently restrict links.

### toggleRolePermission

**Source:** `lib/actions/permissions.ts:23–63` (RBAC-01). **Responsibility:** Change role grant.

- **Inputs / return / errors:** FormData role/permission/enable -> Promise<void> redirects.
- **Authorization / validation:** Active A; role/enable enums and five-item allow-list.
- **Database / audit:** Upsert/delete role_permissions. UPDATE_ROLE_PERMISSION with role/permission/enabled; null target.
- **Dependencies:** ToggleSchema, catalogue, guard, SSR/audit.
- **Key statements:** L34 catalogue; L39 branch; L53 log.
- **Edge cases / limits:** Unsupported role/grant combinations persist; reports toggle ignored by report gates; no atomic log.

### getGrantedMatrix

**Source:** `lib/permissions/data.ts:41–62` (RBAC-02). **Responsibility:** Cached role-to-grants map.

- **Inputs / return / errors:** No args -> Promise<Record<UserRole,Set<string>>>.
- **Authorization / validation:** User-scoped read; no active check inside helper.
- **Database / audit:** SELECT role/permission. No event.
- **Dependencies:** cache, SSR, role list.
- **Key statements:** L46 empty sets; L51 DB rows; L55–58 fixed staff.manage.
- **Edge cases / limits:** Read failure becomes empty grants except built-in A management; not RLS enforcement.

### can

**Source:** `lib/permissions/data.ts:64–68` (RBAC-02). **Responsibility:** Answer capability membership.

- **Inputs / return / errors:** role:UserRole, permission:string -> Promise<boolean>.
- **Authorization / validation:** A-only staff.manage; otherwise matrix membership.
- **Database / audit:** Indirect grant SELECT. No event.
- **Dependencies:** getGrantedMatrix.
- **Key statements:** L65 fixed rule; L67 has.
- **Edge cases / limits:** Caller supplies role; helper does not authenticate identity.

### createPatient

**Source:** `lib/actions/patients.ts:34–116` (PAT-01). **Responsibility:** Create demographics and post-save duplicate notice.

- **Inputs / return / errors:** PatientActionState + FormData -> Promise<PatientActionState> or redirect.
- **Authorization / validation:** Active patients.create; PatientFieldsSchema.
- **Database / audit:** Duplicate queries and patient insert with actor registrar/generated code. INSERT_PATIENT after write.
- **Dependencies:** Guard/schema/SSR/fieldErrorsOf/audit/revalidation.
- **Key statements:** L61–85 scan; L87 gate again; L88 insert; L110 audit; L113 redirect.
- **Edge cases / limits:** No pre-save operator review/merge; match errors ignored; save/log not atomic; retry can duplicate.

### updatePatient

**Source:** `lib/actions/patients.ts:121–188` (PAT-01). **Responsibility:** Edit existing demographics.

- **Inputs / return / errors:** PatientActionState + FormData UUID/fields -> Promise<PatientActionState>.
- **Authorization / validation:** Active patients.edit, UUID and demographic schema.
- **Database / audit:** Read target then update permitted app fields. UPDATE_PATIENT after write.
- **Dependencies:** Guard/schema/SSR/audit/revalidation.
- **Key statements:** L127 ID, L142 fields, L153 target, L163 update, L183 audit.
- **Edge cases / limits:** No duplicate re-review, deletion or version conflict check; direct DB rights ignore revoked grant.

### addMedicalRecord

**Source:** `lib/actions/patients.ts:191–252` (MED-01). **Responsibility:** Append clinical entry.

- **Inputs / return / errors:** PatientActionState + FormData -> Promise<PatientActionState> or redirect.
- **Authorization / validation:** Active records.add, patient UUID, MedicalRecordSchema; H-only DB insert.
- **Database / audit:** Read patient; insert actor/time/diagnosis/notes. INSERT_MEDICAL_RECORD after write.
- **Dependencies:** Guard/schema/SSR/Date/audit/revalidation.
- **Key statements:** L219 existence; L232 author; L233 ISO conversion; L248 audit.
- **Edge cases / limits:** No DB author-self rule, attachments/amendment-link/update/delete; host-zone conversion; log separate.

### PatientsPage query body

**Source:** `app/(app)/patients/page.tsx:33–84` (PAT-03; imports PAT-07). **Responsibility:** Search/browse/count preparation.

- **Inputs / return / errors:** Page q/page searchParams -> data for async React page.
- **Authorization / validation:** Profile check and outer active layout; can controls registration UI.
- **Database / audit:** Three capped searches or 20-row range; total/month queries. No read event.
- **Dependencies:** Profile/can/PAGE_SIZE/EAT/SSR/types.
- **Key statements:** L46 search branch; L54 dedup; L68 range; L75 parallel counts.
- **Edge cases / limits:** Internal body, not standalone page; search not paginated; errors empty/zero; no timing proof.

### Patient search GET

**Source:** `app/api/patients/search/route.ts:10–32` (PAT-04). **Responsibility:** Bounded booking lookup.

- **Inputs / return / errors:** NextRequest q -> Promise<NextResponse> results/401.
- **Authorization / validation:** Active profile; two sanitized characters, no capability/max.
- **Database / audit:** SELECT identifying fields with OR substrings and limit eight. No read event.
- **Dependencies:** Profile helper, SSR, NextResponse.
- **Key statements:** L19 short-query empty; L27 OR filter; L29 cap.
- **Edge cases / limits:** Query errors look empty; identity data remains sensitive though clinical fields omitted.

### PatientDetailPage data/history

**Source:** `app/(app)/patients/[id]/page.tsx:46–91,241–306` (MED-04/05). **Responsibility:** Load patient/duplicate links/history.

- **Inputs / return / errors:** Dynamic ID/searchParams -> async React element; redirect/notFound.
- **Authorization / validation:** Profile/active layout; can controls edit/add/book, not history read.
- **Database / audit:** Patient/registrar, candidates and visit-descending clinical author join. No file/history event.
- **Dependencies:** SSR, profile/can, formatters, UI controls.
- **Key statements:** L61 target; L63 grants; L86 history; L270 render rows.
- **Edge cases / limits:** All active roles receive history; provider cap/completeness unknown; no pagination/error distinction; default-zone formatters.

### NewRecordPage

**Source:** `app/(app)/patients/[id]/records/new/page.tsx:13–50` (MED-06). **Responsibility:** Present authorized clinical form.

- **Inputs / return / errors:** Promise<{id:string}> params -> Promise<ReactElement>.
- **Authorization / validation:** records.add before lookup.
- **Database / audit:** SELECT patient or notFound. No read event.
- **Dependencies:** Guard/SSR/RecordForm/notFound.
- **Key statements:** L18 gate; L22 query; L45 form patientId.
- **Edge cases / limits:** No ability to override H policy; missing and failed lookup can share 404.

### generateDaySlots

**Source:** `lib/constants.ts:40–53` (APT-01). **Responsibility:** Generate common clinic starts.

- **Inputs / return / errors:** dateISO:string -> string[].
- **Authorization / validation:** No auth/calendar schema in pure helper.
- **Database / audit:** None. None.
- **Dependencies:** Clinic constants.
- **Key statements:** L41 weekday; L42 Sunday empty; L47 loop; L50 +03:00 string.
- **Edge cases / limits:** No roster/past filtering; malformed calendar dates not rejected.

### Slot-availability GET

**Source:** `app/api/appointments/slots/route.ts:12–57` (APT-05). **Responsibility:** Return future free professional starts.

- **Inputs / return / errors:** NextRequest staff/date -> Promise<NextResponse> slots/400/401.
- **Authorization / validation:** Active profile and loose shapes/past-date check.
- **Database / audit:** SELECT scheduled date_times within EAT day. None.
- **Dependencies:** Profile/SSR/generator/today/Date.parse.
- **Key statements:** L27 slots; L33 bookings; L41 set; L52 available condition.
- **Edge cases / limits:** No scheduling grant, target H/activity or patient-conflict check; query errors look free.

### scheduleAppointment

**Source:** `lib/actions/appointments.ts:33–128` (APT-04). **Responsibility:** Create booking.

- **Inputs / return / errors:** AppointmentActionState + FormData -> Promise<AppointmentActionState> or redirect.
- **Authorization / validation:** Active scheduling grant; ScheduleSchema; active H/existing patient.
- **Database / audit:** Precheck exact scheduled staff start; insert actor-booked row. INSERT_APPOINTMENT after insert.
- **Dependencies:** Guard/schema/SSR/Date/indexes/audit.
- **Key statements:** L55 ISO; L65 H; L89 clash; L114 23505.
- **Edge cases / limits:** One-minute grace; no clinic membership; patient/doctor unique conflicts share message; audit separate.

### rescheduleAppointment

**Source:** `lib/actions/appointments.ts:133–208` (APT-04). **Responsibility:** Move booking time/reason.

- **Inputs / return / errors:** AppointmentActionState + FormData -> Promise<AppointmentActionState> or redirect.
- **Authorization / validation:** Active scheduling grant; schema; existing scheduled row.
- **Database / audit:** Read status/staff/patient; clash excluding own ID; update by ID. RESCHEDULE_APPOINTMENT after update.
- **Dependencies:** Guard/schema/SSR/Date/indexes/audit.
- **Key statements:** L165 terminal guard; L180 exclude ID; L188 update.
- **Edge cases / limits:** No H activity recheck; status not part of update predicate; races remain.

### cancelAppointment

**Source:** `lib/actions/appointments.ts:210–239` (APT-04). **Responsibility:** Cancel while retaining row.

- **Inputs / return / errors:** FormData UUID -> Promise<void> with notices.
- **Authorization / validation:** Active scheduling grant; UUID and scheduled target.
- **Database / audit:** Read then status=cancelled update by ID. CANCEL_APPOINTMENT after update.
- **Dependencies:** Guard/schema/SSR/audit/revalidation.
- **Key statements:** L224 terminal; L230 status; L238 date redirect.
- **Edge cases / limits:** No delete/completion/no-show; nontransactional check/write/log and ambiguous failed response.

### SlotPicker

**Source:** `components/slot-picker.tsx:26–158` (APT-06). **Responsibility:** Choose offered slot.

- **Inputs / return / errors:** staffId/date/selected/onSelect/excludeIso -> ReactElement.
- **Authorization / validation:** Client shapes only; authority in API/action.
- **Database / audit:** fetch slots API, no direct DB. None.
- **Dependencies:** React state/effect/fetch/today.
- **Key statements:** L40 key; L50 fetch; L58 current instant; L95/103/113 states.
- **Edge cases / limits:** No polling/reservation; selected instant can age; conflict does not automatically reload same parameters.

### Calendar loading, status and URL helpers

**Source:** `app/(app)/appointments/page.tsx:31–70,80–174,221–234` (APT-07–09). **Responsibility:** Build day/week/month view model.

- **Inputs / return / errors:** URL date/view/staff/tab/status; load(start,end), urlFor(over).
- **Authorization / validation:** Active profile; can controls booking UI.
- **Database / audit:** Range/month joins, directory query and filters. None.
- **Dependencies:** EAT/time helpers, SSR, status functions.
- **Key statements:** L86 week default; L115 load; L129 parallel; L140 EAT now; L231 falsy omission.
- **Edge cases / limits:** H sees clinic unless filtered; no app pagination/error distinction; zero statuses returns all; line is render snapshot.

### isReportType

**Source:** `lib/reports/data.ts:46–48` (REP-01). **Responsibility:** Recognize report type.

- **Inputs / return / errors:** string|undefined -> ReportType predicate.
- **Authorization / validation:** Catalogue membership.
- **Database / audit:** None. None.
- **Dependencies:** REPORT_TYPES.
- **Key statements:** L47 includes check.
- **Edge cases / limits:** Not authorization.

### validRange / rangeBounds

**Source:** `lib/reports/data.ts:36–41,50–52` (REP-01). **Responsibility:** Check shape/order and compose EAT bounds.

- **Inputs / return / errors:** from/to:string -> boolean or gte/lte object.
- **Authorization / validation:** Regex/lexical order, no calendar validity.
- **Database / audit:** None. None.
- **Dependencies:** EAT offset.
- **Key statements:** L38 midnight; L39 last whole second; L51 regex/order.
- **Edge cases / limits:** Impossible dates and fractional day-end gap remain.

### buildReport

**Source:** `lib/reports/data.ts:56–174` (REP-01). **Responsibility:** Query/format three reports.

- **Inputs / return / errors:** ReportParams -> Promise<ReportResult> rows/columns/summary/truncated.
- **Authorization / validation:** Relies on validated caller; no administrator guard inside helper; user-scoped RLS.
- **Database / audit:** Patients/appointments/audit SELECTs, exact counts, latest500. No report read event.
- **Dependencies:** SSR/rangeBounds/formatters/labels/types.
- **Key statements:** L61 patients; L93 appointments; L107 subset status reduce; L136 audit; L149 name grouping.
- **Edge cases / limits:** Errors empty; default-zone formatting; total/subtotal mismatch; identical staff names merge.

### toCsv

**Source:** `lib/reports/data.ts:177–181` (REP-01). **Responsibility:** Serialize rows.

- **Inputs / return / errors:** columns:string[], rows:string[][] -> string.
- **Authorization / validation:** No auth/schema in pure helper.
- **Database / audit:** None. None.
- **Dependencies:** Regex/map/replace/join.
- **Key statements:** L179 comma/quote/LF escape; L180 CRLF.
- **Edge cases / limits:** No formula neutralization, CR-only quoting, cap metadata or overall summaries.

### ReportsPage

**Source:** `app/(app)/admin/reports/page.tsx:23–185` (REP-03). **Responsibility:** Render report controls/results.

- **Inputs / return / errors:** Page searchParams -> Promise<ReactElement>.
- **Authorization / validation:** Fixed requireAdministrator, defaults, validRange.
- **Database / audit:** buildReport on valid range. No view/print event.
- **Dependencies:** Guard/today/report helpers/PrintButton.
- **Key statements:** L26 A; L40 query; L135 truncation; L143 empty.
- **Edge cases / limits:** reports.generate ignored; UI max date not server rule; print layout unverified.

### CSV export GET

**Source:** `app/(app)/admin/reports/export/route.ts:10–38` (REP-02). **Responsibility:** Download shared report.

- **Inputs / return / errors:** NextRequest -> Promise<NextResponse> 401/403/400/CSV.
- **Authorization / validation:** Active A plus known type/shaped ordered dates.
- **Database / audit:** buildReport, no separate complete export query. No export event.
- **Dependencies:** Profile/report/serializer/NextResponse.
- **Key statements:** L15 A; L24 input; L28 builder; L34–35 headers.
- **Edge cases / limits:** Same cap/issues; no native PDF/dynamic report gate.

### PrintButton

**Source:** `components/print-button.tsx:4–14` (REP-04). **Responsibility:** Expose print dialog.

- **Inputs / return / errors:** No props -> ReactElement; click window.print.
- **Authorization / validation:** No new check, hosted in authorized page.
- **Database / audit:** None. None.
- **Dependencies:** Browser window.
- **Key statements:** L8 print.
- **Edge cases / limits:** PDF is a browser destination, not generator.

### writeAuditLog / staff writeAudit

**Source:** `lib/audit.ts:15–30`; `lib/actions/staff.ts:18–24` (AUD-01/STAFF-01). **Responsibility:** Write event; adapter fixes profiles entity.

- **Inputs / return / errors:** userId/action/entity/targetId -> Promise<void>; insert error thrown; adapter actor/action/target.
- **Authorization / validation:** Session audit-insert policy, no actor-self validation.
- **Database / audit:** INSERT audit_logs with ID/time defaults. Audit itself.
- **Dependencies:** SSR client, AuditLogInsert.
- **Key statements:** L22 payload; L28 insert; L29 throw; staff adapter L23 forwards.
- **Edge cases / limits:** No rollback; forgeable direct actor metadata; no automatic reads/denials/login coverage.

### DashboardPage and analytics helpers

**Source:** `app/(app)/dashboard/page.tsx:32–95,105–362` (UI-01). **Responsibility:** Select role data/panels.

- **Inputs / return / errors:** No page inputs -> Promise<ReactElement>; helper counts/rows/day keys.
- **Authorization / validation:** Active profile; H staff/author query scopes; R/A clinic scope.
- **Database / audit:** Patient/appointment/profile/audit SELECTs/counts with array caps. No read events.
- **Dependencies:** EAT/time helpers, SSR, can, dashboard components.
- **Key statements:** L151 A; L228 R; L310 H; L119 rowsFor scopes; L86 weekly counts.
- **Edge cases / limits:** Metrics labels/window/cap caveats in UI-01; no attendance/completion mutation; errors usually zero.

### Role dashboard renderers

**Source:** `components/dashboard/admin-dashboard.tsx:27–155`; `components/dashboard/hp-dashboard.tsx:30–144`; `components/dashboard/receptionist-dashboard.tsx:30–176` (UI-02–05). **Responsibility:** Render supplied metrics and lists.

- **Inputs / return / errors:** Typed count/list/outcome props -> ReactElement.
- **Authorization / validation:** Controller selects role; renderers do not authenticate.
- **Database / audit:** No independent query in display components. None.
- **Dependencies:** Card/StatTile/StatusSplit/GroupedBars/Avatar/Link.
- **Key statements:** Metric nodes UI-02/04/05; activity Card UI-03.
- **Edge cases / limits:** Prop binding is not evidence of successful query or browser run.

### AppLayout / RootLayout

**Source:** `app/(app)/layout.tsx:14–35`; `app/layout.tsx:28–38` (UI-08/09). **Responsibility:** Mount active shell/global behavior.

- **Inputs / return / errors:** children ReactNode -> async/sync React element.
- **Authorization / validation:** AppLayout active profile; root no auth gate.
- **Database / audit:** AppLayout counts patients; root fonts/watcher. No read event.
- **Dependencies:** Profile/SSR/AppShell/fonts/CSS/watcher/skip link.
- **Key statements:** AppLayout L20 redirect; root L33 global watcher.
- **Edge cases / limits:** Layout cannot replace handler/action/RLS checks; watcher also runs at login.

### AppShell / ShellNav

**Source:** `components/app-shell.tsx:23–128`; `components/shell-nav.tsx:36–65` (UI-06/07). **Responsibility:** Role navigation and logout.

- **Inputs / return / errors:** Profile/count/children/width or role props -> ReactElement.
- **Authorization / validation:** Hardcoded role filter and R/A register link.
- **Database / audit:** No new query; logout action invocation. No nav event.
- **Dependencies:** Link/pathname/icons/Topbar/signOut/types.
- **Key statements:** AppShell L34 shortcut; nav L44 filter; shell L60/101 logout.
- **Edge cases / limits:** Dynamic revocations may leave UI links; actual logout location differs from manual.

### LoginForm / PatientForm / StaffAccountForm

**Source:** `app/login/login-form.tsx:26–92`; `components/patient-form.tsx:39–197`; `components/staff-account-form.tsx:41–194` (UI-10–12). **Responsibility:** Submit actual credentials/demographics/account fields.

- **Inputs / return / errors:** Mode/initial/UUID props as shown -> ReactElement with useActionState state/action/pending.
- **Authorization / validation:** UI is not authority; server schemas/gates decisive; noValidate used.
- **Database / audit:** Only through bound server actions. Actions write applicable events.
- **Dependencies:** React/action modules/FieldError.
- **Key statements:** Login L27; patient L48–55; staff L50–57 binds action/hidden ID.
- **Edge cases / limits:** No client Zod parse, pre-create duplicate review or password recovery. Hidden values untrusted; pending is not idempotency.

### RecordForm / AppointmentBookingForm / AppointmentRescheduleForm

**Source:** `components/record-form.tsx:24–106`; `components/appointment-booking-form.tsx:18–146`; `components/appointment-reschedule-form.tsx:15–91` (MED-07/UI-13/14). **Responsibility:** Submit clinical and scheduling workflows.

- **Inputs / return / errors:** Patient UUID; H list/preselected patient; appointment/staff/current time/reason props -> ReactElement.
- **Authorization / validation:** Action validation/permission checks; UI date/disabled choices only convenience.
- **Database / audit:** Calls actions; fetch helpers through picker/selector. Actions, not rendering, log mutations.
- **Dependencies:** useActionState/useState, domain actions, SlotPicker/PatientSearchCombobox.
- **Key statements:** Record L25/35; booking L25/117; reschedule L26/32–33 bind state and IDs/time.
- **Edge cases / limits:** Clinical local datetime no offset; some fieldErrors/rawValues not displayed/restored; stale selection can persist.

### PatientSearchCombobox

**Source:** `components/patient-search-combobox.tsx:17–160` (UI-15). **Responsibility:** Find/select real patient UUID.

- **Inputs / return / errors:** Optional name/preselectedId/label -> ReactElement, local query/chosen state.
- **Authorization / validation:** API active-profile gate; component not authority.
- **Database / audit:** fetch search API, submit chosen hidden UUID. No event.
- **Dependencies:** React state/effects/ref, AbortController/fetch/Avatar.
- **Key statements:** L48 debounce; L49 request; L106 hidden ID; L151 no match.
- **Edge cases / limits:** Error state not distinguished; no full keyboard combobox model.

### NewAppointmentPage / AppointmentDetailPage

**Source:** `app/(app)/appointments/new/page.tsx:12–64`; `app/(app)/appointments/[id]/page.tsx:27–189` (UI-16/17). **Responsibility:** Provide booking choices/detail controls.

- **Inputs / return / errors:** Search/dynamic params -> Promise<ReactElement>; notFound for missing target.
- **Authorization / validation:** New requires capability; detail active then can controls writes.
- **Database / audit:** Active-H/patient lookup or joined appointment. No read event.
- **Dependencies:** SSR/guards/can/forms/cancel/confirm/EAT formatter.
- **Key statements:** New L20 directory; detail L41 query and L57–58 authority/status.
- **Edge cases / limits:** No completion/no-show control; UI cannot eliminate action race; query failures can look missing.

### PermissionToggle / PermissionsPage / ConfirmSubmitButton

**Source:** `components/permission-toggle.tsx:18–43`; `app/(app)/admin/permissions/page.tsx:24–104`; `components/confirm-submit-button.tsx:11–40` (UI-18–20). **Responsibility:** Grant forms and confirmation UX.

- **Inputs / return / errors:** role/permission/granted; page params; confirmation/disabled/title/children -> elements.
- **Authorization / validation:** Page A gate; action validates; confirm client-only.
- **Database / audit:** Matrix read/action write; confirm no DB. Grant action event only.
- **Dependencies:** useFormStatus/action/catalogue, window.confirm.
- **Key statements:** Toggle L29–31 fields; page L58 loops; confirm L32 cancellation.
- **Edge cases / limits:** Some toggles cannot affect DB/report rights; pending label does not disable button; confirmation is not authorization.

### auth_role SQL

**Source:** `supabase/migrations/20260827000000_init_praams.sql:101–104` (SQL-01). **Responsibility:** Supply authoritative profile role in policies.

- **Inputs / return / errors:** No args -> user_role|null.
- **Authorization / validation:** security definer stable, public search_path; auth.uid lookup.
- **Database / audit:** SELECT profiles.role. None.
- **Dependencies:** auth.uid, profiles, enum.
- **Key statements:** L102 lookup.
- **Edge cases / limits:** No activity/capability filter; deployed owner/grants unknown.

### handle_new_user / on_auth_user_created

**Source:** `supabase/migrations/20260827000000_init_praams.sql:146–167` (SQL-01). **Responsibility:** Create profile on new Auth row.

- **Inputs / return / errors:** Trigger NEW -> NEW.
- **Authorization / validation:** security definer; reads metadata role/default receptionist, no caller-admin predicate.
- **Database / audit:** INSERT profile on Auth AFTER INSERT; ignore ID conflict. No event inside trigger.
- **Dependencies:** Auth metadata/email, profile/enum.
- **Key statements:** L153–159 values; L160 conflict; L165 trigger.
- **Edge cases / limits:** If signup allows chosen metadata role, unsafe bootstrap; not a profile update on later metadata changes; settings unverified.

### is_login_locked SQL

**Source:** `supabase/migrations/20260827000010_login_security.sql:24–33` (SQL-02). **Responsibility:** Read current email lock.

- **Inputs / return / errors:** p_email:text -> timestamptz|null.
- **Authorization / validation:** security definer stable, search_path pinned; no identity check.
- **Database / audit:** SELECT future locked_until by lowercase email. None.
- **Dependencies:** Throttle, database now.
- **Key statements:** L30 future CASE; L32 lowercase.
- **Edge cases / limits:** No explicit EXECUTE restriction in migration; live exposure unknown.

### register_failed_login SQL

**Source:** `supabase/migrations/20260827000010_login_security.sql:35–69` (SQL-02). **Responsibility:** Count failures and set lock.

- **Inputs / return / errors:** p_email:text -> lock timestamp|null.
- **Authorization / validation:** security definer volatile; no caller/email ownership check.
- **Database / audit:** Upsert/increment/reset expired lock, threshold update. Counter is not append-only event history.
- **Dependencies:** Throttle/lower/now/interval.
- **Key statements:** L45 upsert; L51 expired reset; L61 >=5; L63 thirty minutes.
- **Edge cases / limits:** No IP dimension; actual RPC privileges unknown; mutable counter can be cleared.

### reset_failed_logins SQL

**Source:** `supabase/migrations/20260827000010_login_security.sql:71–79` (SQL-02). **Responsibility:** Clear throttle.

- **Inputs / return / errors:** p_email:text -> void.
- **Authorization / validation:** security definer volatile; no caller check.
- **Database / audit:** DELETE lower-email row. None.
- **Dependencies:** Throttle.
- **Key statements:** L78 delete.
- **Edge cases / limits:** Called after success/reactivation/deletion; migration does not explicitly restrict caller.

### Additional pure helpers, validation contracts and feedback routines

These helpers themselves perform no authorization, persistence or audit. Their callers provide the applicable context. The descriptions follow actual included expressions.

| Symbol | Input -> output and important statements | Source and limitation |
|---|---|---|
| todayInAddis | no args -> date string, Date.now plus three hours then ISO slice | `lib/constants.ts:35–37`, APT-01; clock accuracy not proved |
| dayBounds | date -> EAT gte/lte at midnight/last whole second | `lib/time.ts:4–9`, APT-02; no validation/subsecond end |
| addisDateKey | instant -> +3h date key | `lib/time.ts:12–14`; invalid parse may throw |
| lastNDayKeys | n -> trailing oldest-first calendar keys | `lib/time.ts:17–24`; numeric argument not schema-validated |
| relativeTime | instant -> informal minutes/hours/days/date | `lib/time.ts:27–36`; long-date fallback default zone |
| mondayOf | date -> Monday key | `lib/time.ts:39–43`; UTC calendar arithmetic |
| slotLabels | no args -> 09:00–16:30 labels | `lib/time.ts:46–52`; no date-specific availability |
| addisTimeLabel | instant -> HH:mm EAT | `lib/time.ts:55–62`; display only |
| pctOf | part,total -> rounded percentage or zero | `app/(app)/dashboard/page.tsx:47–49`, UI-01; input accuracy controls result |
| countStatuses | rows -> four-status counts | `app/(app)/dashboard/page.tsx:52–56`; fetched subset only |
| outcomesOf | rows -> completion/cancel/no-show rates | `app/(app)/dashboard/page.tsx:58–79`; all fetched rows denominator |
| weekBars | rows/keys -> booked/completed each day | `app/(app)/dashboard/page.tsx:81–96`; booked includes all statuses |
| shiftDate | date/days -> date | `app/(app)/appointments/page.tsx:40–44`, APT-07; UTC arithmetic |
| monthShift | date/delta -> shifted month first | `app/(app)/appointments/page.tsx:46–51`; no own schema |
| monthEnd | date -> month last | `app/(app)/appointments/page.tsx:53–58`; caller shape check only |
| parseStatuses | unknown -> distinct statuses, empty -> all | `app/(app)/appointments/page.tsx:60–67`; empty-selection issue |
| ageFrom | DOB -> floor using 365.25-day years | `app/(app)/patients/page.tsx:19–23`, PAT-07; `app/(app)/patients/[id]/page.tsx:23–25`, MED-03; approximate |
| fieldErrorsOf | flattenable unknown error -> first field message | `lib/actions/staff.ts:26–37`; `lib/actions/patients.ts:16–27`; `lib/actions/appointments.ts:16–27`; repeated local helpers |
| fallbackUnexpected | no args -> generic rejected login state | `lib/actions/auth.ts:10–15`; does not sign out existing cookie by itself |
| FieldError | optional message/id -> null or role-alert paragraph | `app/login/login-form.tsx:17–24`; `components/patient-form.tsx:14–21`; `components/staff-account-form.tsx:14–21`; `components/record-form.tsx:14–21`; driven by returned action state |
| Schema contracts | safeParse -> parsed data or validation errors | AUTH-03, STAFF-02, PAT-02, MED-02, APT-03, RBAC-01; exact rules/limits in those blocks |

The staff writeAudit adapter fixes the entity to profiles; writeAuditLog itself accepts any supplied entity. All event names/order appear in Section 11. These dossiers add explanatory documentation outside the source; no new source comments have been inserted into verbatim blocks.

## 17. TC-01–TC-15 specifications and existing evidence

### Named plan and result rules

The matrix below is extracted from `project-reference/PRAAMS Test Plan (2).docx`, Part Two, Test Cases 1–15. Objective/setup text and numbered expected-result cells come from the document's Word XML text; table layout is flattened for Markdown. Source/status/remarks columns are commentary based on the code, not additions to original expected results. The named plan was found; its identity with any submitted/approved revision has not independently been certified. The exact named SRS DOCX is still absent.

All fifteen test-case tables have blank Actual Result, Successful/Failed, Environment Nbr and Log Number body cells. Therefore every current result is **NOT EXECUTED / NO RESULT EVIDENCE**. No source path, visible button, policy text, older static check or reconstructed example is substituted for an executed integration/UAT result.

| Test case / use case or requirement | Objective from plan | Input/setup from plan | Expected results from plan (step order) | Actual source/functions | Source-supported status | Actual result | Remarks / blockers |
|---|---|---|---|---|---|---|---|

| TC-01 — Login – Valid Credentials; UC-01; FR-02/03 | Verifies that a staff member with a valid account can log in and is routed to their own role-specific dashboard (UC-01). | Pre-conditions for this test case: A seeded staff account exists for each role. Scenario:  A receptionist logs in with correct credentials and lands on their dashboard. | 1. Login page is displayed with email and password fields<br>2. Fields accept input<br>3. Credentials are validated against stored account records<br>4. User is redirected to /dashboard showing role-specific content | AUTH-01/02, UI-01/UI-10; lib/actions/auth.ts:17–108 | Implemented application login/role routing from source; provider setup not demonstrated. | NOT EXECUTED / NO RESULT EVIDENCE | No current browser/Auth result; inactive/token/security paths need separate verification. |
| TC-02 — Login – Invalid Credentials and Account Lockout; UC-01; FR-02 | Verifies the alternative flow of with an invalid login attempt is rejected with a clear message, and the account is temporarily locked after 5 consecutive failed attempts. | Pre-conditions for this test case: A seeded staff account exists and is currently active. Scenario:  A user repeatedly enters the wrong password. | 1. An error message is displayed and user remains on the login page<br>2. After the 5th failed attemp the account is temporarily locked<br>3. Login is rejected with a lockout message, not the normal invalid credentials message | AUTH-01, SQL-02; lib/actions/auth.ts:43–85 | Partial: 5 failures and 30-minute email lock coded. | NOT EXECUTED / NO RESULT EVIDENCE | Direct Auth/custom-RPC privileges and true wait/reset behavior unverified; no login event history. |
| TC-03 — Manage Staff Accounts , Create New Staff; UC-02; FR-01 | Verifies UC-02: an Admin can create a new staff account with a specific role, and that a duplicate email is rejected (FR-01). | Pre-conditions for this test case: Logged in as Administrator; the email to be used does not already exist in the system. | 1. New staff form is displayed<br>2. Fields accept input<br>3. New staff account is created and appears in the staff list with the correct role<br>4. System displays a duplicate-account error and does not create a second record | STAFF-01/02, UI-12; lib/actions/staff.ts:39–116 | Provisioning/duplicate-email branch present; lifecycle guards also exist. | NOT EXECUTED / NO RESULT EVIDENCE | Plan create step omits required initial password. Auth/profile/audit partial failures and other lifecycle paths need testing. |
| TC-04 — Configure Role-Based Access Permissions; UC-03; FR-03/04 | Verifies UC-03: an Administrator can view and edit the permission set assigned to a role, and that the change affect for all users with that role (FR-04). | Pre-conditions for this test case: Logged in as Administrator; at least one Receptionist account exists. | 1. Current permission set for Receptionist is displayed<br>2. Change is saved without error<br>3. The updated permission set is reflected in what the Receptionist can access | RBAC-01/02, AUTH-02, UI-18/19, SQL-03 | Partial: grants persist and guarded actions consult them. | NOT EXECUTED / NO RESULT EVIDENCE | reports.generate ineffective at report gates; direct DB revocation absent; some offered grants exceed RLS. |
| TC-05 — Register New Patient which is including Duplicate Detection; UC-04; FR-06/07; NFR-01 | Verifies UC-04's basic and alternative flows: successful registration, required-field validation, and duplicate-patient flagging (FR-06, FR-07). | Pre-conditions for this test case: Logged in as Receptionist. | 1. form is not submitted and errors are shown<br>2. Patient record is created; a unique patient ID is generated and displayed<br>3. System notifies the entry as a possible duplicate for receptionist review before creating a new record<br>4. Record is retrievable in under 3 seconds (NFR-01) | PAT-01/02/05/06, SQL-01; lib/actions/patients.ts:34–115 | Partial: required validation/generated identifiers; duplicate scan and post-save warning. | NOT EXECUTED / NO RESULT EVIDENCE | Pre-creation duplicate review expected by step 3 is missing. Timing not measured. |
| TC-06 — Update Patient Information; UC-05; FR-08 | Verifies UC-05: an authorized staff member can update an existing patient's details (FR-08). | Pre-conditions for this test case: A patient record exists; logged in as Receptionist or Healthcare Professional. | 1. Editable form is pre-filled with the patient's current data<br>2. Record is updated and the new values are reflected on the patient's page<br>3. Validation error is shown; the invalid save is prevented | PAT-01/02, UI-11; lib/actions/patients.ts:121–187 | Source supports prefilled edit, validation, persistence and audit call. | NOT EXECUTED / NO RESULT EVIDENCE | Revoked permissions at DB, concurrent overwrite and audit failure remain unexecuted. |
| TC-07 — Search  Patient Record; UC-06; FR-09; NFR-01 | Verifies UC-06: authorized users can search by name, patient ID, or phone number, and that a search with no matches is handled gracefully (FR-09). | Pre-conditions for this test case: At least one seeded patient exists. | 1. Matching patient appears in results<br>2. Same patient appears in results<br>3. Same patient appears in results<br>4. A "no results found" message is displayed, not an error or blank crash<br>5. Full patient record is displayed within 3 seconds (NFR-01) | PAT-03/04/07, MED-04; app/(app)/patients/page.tsx:33–84 | Name/phone/display-code lookup and detail source present. | NOT EXECUTED / NO RESULT EVIDENCE | Browse 20/page, searches capped separately; no benchmark/current browser result. |
| TC-08 — Add Medical Record Entry; UC-07; FR-10/12; NFR-10 | Verifies UC-07: a Healthcare Professional can add a diagnosis/notes entry to a patient's file, and that it is timestamped and attributed correctly (FR-10, FR-12). | Pre-conditions for this test case: A patient record exists; logged in as Healthcare Professional. | 1. Entry form is displayed<br>2. Entry is saved and appears in the patient's medical history<br>3. Entry shows the correct timestamp and is attributed to the logged-in professional<br>4. A audit log entry exists (NFR-10) | MED-01/02/06/07, AUD-01, SQL-01 | Clinical insert/author/time/audit call present. | NOT EXECUTED / NO RESULT EVIDENCE | Host/browser timezone, forged direct author, audit atomicity and immutability exceptions need checks. |
| TC-09 — View Medical History; UC-08; FR-11 | Verifies UC-08: a Healthcare Professional can view a patient's full history in chronological order (FR-11). | Pre-conditions for this test case: A patient with two or more medical record entries exists. | 1. All past entries are displayed<br>2. Entries are shown most-recent-first | MED-04/05; app/(app)/patients/[id]/page.tsx:85–91 | Source selects visit_date descending with author. | NOT EXECUTED / NO RESULT EVIDENCE | No explicit paging; complete history subject to API row cap/error handling; no actual result. |
| TC-10 — Schedule Appointment including Double-Booking Prevention; UC-09; FR-13/14/15 | Verifies UC-09's basic and alternative flows: successful booking and rejection of an already-taken slot (FR-13, FR-14, FR-15). | Pre-conditions for this test case: A patient record exists; logged in as Receptionist. | 1. Patient is selected for booking<br>2. Available time slots are displayed<br>3. Appointment is created with status "Scheduled" and appears on the calendar<br>4. System prevents the double-booking and notifies the receptionist the slot is no longer available | APT-01/03/04/05/06, UI-13/16, SQL-04 | Booking/precheck/23505 handling and both unique indexes in source. | NOT EXECUTED / NO RESULT EVIDENCE | No concurrent database proof; arbitrary future off-grid/overlapping starts accepted by schema. |
| TC-11 — Reschedule or Cancel Appointment; UC-10; FR-16 | Verifies UC-10: a Receptionist can change or cancel an existing appointment (FR-16). | Pre-conditions for this test case: An existing "Scheduled" appointment exists; logged in as Receptionist. | 1. An available new slot can be selected<br>2. Appointment is updated to the new date/time<br>3. Confirmation is shown<br>4. Appointment status updates to "Cancelled" | APT-04/06, UI-14/17/20, SQL-04 | Reschedule/cancel branches and confirmation present. | NOT EXECUTED / NO RESULT EVIDENCE | Separate status check/update/log; active-H reschedule recheck missing; no executed race/failure cases. |
| TC-12 — View Appointment Calendar; UC-11; FR-17 | Verifies UC-11: Receptionists and Healthcare Professionals can view scheduled appointments in a calendar view (FR-17). | Pre-conditions for this test case: At least one appointment exists; logged in as Receptionist or Healthcare Professional. | 1. Calendar/list view of appointments is displayed<br>2. Displayed appointments update to match the selected range<br>3. Details match the underlying appointment records | APT-07/08/09, UI-17; app/(app)/appointments/page.tsx:80–174 | Day/week/month and H/status filters in source. | NOT EXECUTED / NO RESULT EVIDENCE | H calendar is clinic-wide unless filtered; empty filter/month navigation/caps need browser checks. |
| TC-13 — Generate Administrative Report; UC-12; FR-18/19 | Verifies UC-12: an Administrator can generate a report over a date range and export it (FR-18, FR-19). | Pre-conditions for this test case: Logged in as Administrator; seeded data exists within the selected date range. | 1. Report is generated and displayed on screen<br>2. File downloads successfully and contains data matching the real report<br>3. System displays a "no records found" message rather than an empty report | REP-01/02/03/04; lib/reports/data.ts:56–180 | Three reports, CSV and browser print present. | NOT EXECUTED / NO RESULT EVIDENCE | Native PDF absent but PDF OR CSV expected; cap/subtotals/time/CSV safety/printing untested. |
| TC-14 — Unauthorized Access Attempt; FR-03; NFR-10; Scenario 004 | Verifies FR-03 and NFR-10: a user attempting to access functionality outside their role is denied, both in the UI and at the database level, and the attempt is logged. This exercises the same scenario as Scenario 004 in the Requirements Analysis and Specification Document. | Pre-conditions for this test case: Logged in as Receptionist. | 1. Access is denied with a clear message; the reports page content is not shown<br>2. Query is denied by Row Level Security, confirming the restriction is enforced at the database level and not only hidden in the UI<br>3. The denied access attempt is recorded | AUTH-02, REP-02/03, SQL-01/03/05 | Partial: A-only page/export and A audit SELECT policy. | NOT EXECUTED / NO RESULT EVIDENCE | Denied-access event missing. Must test real R JWT, not Studio owner; inactive/grant/actor/RPC/signup boundaries unresolved. |
| TC-15 — Session Timeout After Inactivity; FR-05 | Verifies FR-05: a user session is automatically terminated after a defined period of inactivity. | Pre-conditions for this test case: Logged in as any role. | 1. Session expires automatically<br>2. User is redirected to the login page rather than able to continue the expired session | AUTH-04/05, APT-01; proxy.ts:58–74 | Partial request-triggered 30-minute cookie check. | NOT EXECUTED / NO RESULT EVIDENCE | No open-page timer; missing/expired/future/focus-renewed cookie and multitab cases require actual tests. |
### Existing static-check and limited probe evidence

| Evidence/date/revision | Recorded outcome and limit |
|---|---|
| 30 October 2026; commit `72ac881b8783d63c363e7b9d673fd8b2e25765f6`; `PRAAMS_CODEBASE_HANDOVER.md` §11/§19 | Local TypeScript `--noEmit --incremental false`: exit 0, no diagnostics. Existing `.next` declarations were included, not freshly generated. **Not rerun on 2 November.** |
| Same date/revision; same handover sections | ESLint with explicit source paths, `--no-cache`, no `--fix`: exit 0, no diagnostics. Static only; not a build/browser/DB pass. **Not rerun during extraction.** |
| Same prior audit; P01/P02 | In-memory generator returned 16 Monday slots and no Sunday slots. Ad hoc audit probes, not maintained test files or TC-10. |
| Same prior audit; P03–P07 | In-memory probes observed off-hours Sunday schema acceptance, impossible report-date acceptance, CSV formula text retention, punctuation-only phone acceptance and trimming-after-password-validation issue. No remote records were written. These are historical narrow findings, not new execution or TC passes. |
| Older `docs/PRAAMS_Audit_Report.md:7–13,73–110`; `Documentation.MD:321–335,394` | Narrative claims of past checks. No replayable runner/log or filled named TC result sheets were established; attribute as DOCUMENTED ONLY. |

Current extraction found the same Git revision with no tracked source modifications. That supports association with the dated static evidence but does not make the old checks newly executed or establish unchanged deployment/settings. No new tests, lint, compiler, build, probes, browser or Supabase execution occurred in this task. Source-pack byte/coverage checks are document integrity verification only.

### Existing automated test files

No maintained unit/integration/E2E test files, runner script or declared Vitest/Jest/Playwright/Cypress dependency was found in the relevant repository source/config inventory. `package.json:5–10` has dev/build/start/lint/seed only. The seed is a privileged write utility, not a test suite. Documentation and plan filenames containing “Test” are not automated tests. The prior audit's inline probes were not committed reusable test files.

### Unexecuted manual tests

All TC-01–TC-15 require recorded end-to-end runs. Use an independently confirmed disposable synthetic environment and dedicated role accounts, preserve the original expected results and record actual output, date/revision/browser, fixture IDs, defect ID and remarks. TC-03 needs additional lifecycle cases beyond creation; TC-05 duplicate review must stay pre-creation in expected results; TC-08 needs actor/date/error checks; TC-10 needs real simultaneous requests; TC-13 needs zero/500/501+ rows and output comparison. No such run is performed here.

### Security/RLS checks still required

Verify UI, direct Server Action and Data API behavior separately using R/H/A **user JWTs**, guest and inactive accounts. Normal Supabase Studio owner/service-role sessions bypass RLS and cannot demonstrate a receptionist denial. RLS SELECT can legitimately return empty rows rather than an error; compare data and post-state, not HTTP status alone. Check capability revocation/report toggles, profile activity, author/registrar/booker/audit actor binding, allowed appointment DELETE, clinical/audit modification, signup metadata roles, actual function EXECUTE grants/exposure, direct Auth lockout behavior and failure logging. TC-14 requires a denied access event as well as denial; that event is absent in current app code.

### Performance tests still required

Plan §7.3 asks for an expanded synthetic dataset on the order of hundreds of records and browser-visible patient/search/calendar timing. No expanded dataset script or measurements were established. NFR-01's three-second target and NFR-08 growth must be tested with declared volumes, realistic history, network/cache conditions and meaningful visible-load timing. Index presence, 20-row browsing or capped reporting is not a benchmark. Availability, backup/restore and at-rest/transit controls require infrastructure evidence; no 99% or compliance pass is claimed.

### User acceptance testing still required

Plan §7.4 proposes representative staff/adviser performing workflows and giving feedback. No dated participant/task outcome, accepted deviations or signed adviser feedback was established. Senior Doc §4.2's `[Pass / Fail]`, `[x]`, browser/version, `[N]`, `[X]` and acceptance placeholders remain unfilled evidence gaps. Do not replace them with invented pass rates or characterize use-case walkthroughs as automated unit tests.

## 18. FR-01–FR-19 and NFR-01–NFR-10 traceability

Baseline is the available `project-reference/Requirement analysis and specification.pdf`, Tables 1–2, PDF pp.8–10. **NOT VERIFIED AGAINST ORIGINAL DOCUMENT:** the named submitted SRS DOCX was not found. The available PDF, Senior Doc and plan must not be assumed identical/approved. Code status means source-supported behavior; all named manual TCs remain **NOT EXECUTED / NO RESULT EVIDENCE**. Excerpt IDs resolve to exact files/ranges printed above. Historical static/probe evidence is separate in Section 17 and does not fill these TC results.

### Functional requirements

| ID | Intended baseline behavior | Source status | Verbatim evidence and key source | Planned test | Discrepancy / report treatment |
|---|---|---|---|---|---|
| FR-01 | A creates/updates/deactivates/deletes staff accounts | PARTIAL; lifecycle present | STAFF-01/02, SQL-01/03; `lib/actions/staff.ts:39–312` | TC-03; extend lifecycle/security cases | Self/history/last-A guards exist; Auth/profile/audit not atomic, inactive direct sessions not revoked. Describe implemented paths and limitations. |
| FR-02 | Email/password staff authentication | CONFIRMED FROM SOURCE; runtime unverified | AUTH-01/03, SQL-02, UI-10; `lib/actions/auth.ts:17–108` | TC-01/02 | Custom email throttle differs from provider Auth controls; no new login test evidence. |
| FR-03 | Only role-permitted functions/information | PARTIAL | AUTH-02, RBAC-01/02, UI-06, SQL-01/03/05 | TC-14 | UI/server/RLS differ; status/grants/actor constraints absent in DB. Preserve separate layers. |
| FR-04 | A configures role permissions | PARTIAL | RBAC-01/02, UI-18/19, SQL-03 | TC-04 | Report grant not consulted; revocation does not change direct RLS; impossible grants offered. |
| FR-05 | Automatic session termination after defined idle period | PARTIAL | AUTH-04/05, APT-01; `proxy.ts:58–74` | TC-15 | Thirty-minute request check only; no automatic open-page timer; mutable/missing/renewed cookie bypass. |
| FR-06 | R registers patient demographics/contact | CONFIRMED FROM SOURCE; validation/reliability partial | PAT-01/02/05, UI-11, SQL-01 | TC-05 | Required name/DOB/gender, optional contacts; generated ID; phone/date boundaries/audit failure need tests. |
| FR-07 | Check potential duplicates during registration | PARTIAL relative to UC-04 alternative | PAT-01/06; `lib/actions/patients.ts:61–115` | TC-05 step 3 | Scan before insert but operator warning after save; baseline review before creation missing. Do not rewrite expected result. |
| FR-08 | Authorized patient-information updates | PARTIAL | PAT-01/02, UI-11; `lib/actions/patients.ts:121–187` | TC-06 | Guard/schema/persistence/audit present; direct DB revocation, concurrency and logging integrity gaps. |
| FR-09 | Search/retrieve by name/ID/phone | CONFIRMED FROM SOURCE with caps | PAT-03/04/07, MED-04; patient list/API | TC-07 | Display code search, not dedicated UUID search; browse paging versus capped search; no measured latency. |
| FR-10 | H adds clinical entries | PARTIAL | MED-01/02/06/07, SQL-01 | TC-08 | Actor assigned in app, not bound by SQL; datetime-local conversion ambiguous; separate audit. |
| FR-11 | H views complete medical history | PARTIAL / runtime completeness unknown | MED-04/05; `app/(app)/patients/[id]/page.tsx:85–91` | TC-09 | Visit-descending author join present; no explicit pagination; provider cap/errors may conceal entries; broader readers. |
| FR-12 | Permanent non-editable audit log of medical-record changes | PARTIAL | MED-01, AUD-01, SQL-01/03 | TC-08 plus integrity tests | Insert-only clinical rows are a separate design property. Audit can be forged/nontransactional; actor nulling and privileged/cascade exceptions. Preserve original log wording. |
| FR-13 | R books patient with available H | PARTIAL | APT-03/04/05/06, UI-13/16 | TC-10 | Active H/patient checked on new booking; arbitrary future off-grid time accepted by write schema. |
| FR-14 | Available professional time slots | CONFIRMED FROM SOURCE with error/freshness gaps | APT-01/05/06 | TC-10 | Shared 16-start clinic schedule; Sunday/past/booked UI behavior. Errors can appear free; not continuously refreshed. |
| FR-15 | Prevent same-slot double booking | CONFIRMED FROM SOURCE for exact scheduled instants; not runtime-proved | APT-04, SQL-04 | TC-10 plus concurrent writes | Both patient/H partial unique keys; no interval overlap model or slot-alignment enforcement. |
| FR-16 | R reschedules/cancels | PARTIAL | APT-04, UI-14/17/20 | TC-11 | Separate scheduled-state read/update and audit; no H activity recheck during reschedule. |
| FR-17 | R/H calendar of scheduled appointments | CONFIRMED FROM SOURCE; UI runtime unverified | APT-07/08/09, UI-17 | TC-12 | Day/week/month, status/H filters; clinic-wide H calendar, state-loss/cap/error edge cases. |
| FR-18 | A date-filtered patient/appointment/staff reports | PARTIAL | REP-01/02/03 | TC-13 | Three reports present; full total versus capped subcounts, invalid dates/default-zone formatting/query errors. |
| FR-19 | On-screen/printed or PDF-or-CSV reports | CONFIRMED FROM SOURCE via screen/CSV/browser print; output safety partial | REP-01–04 | TC-13 | No native PDF generator; CSV satisfies available OR wording. Formula/CR/cap/print correctness remains untested. |

### Non-functional requirements

| ID | Intended baseline behavior | Evidence/status | Verbatim / source references | Required evidence still missing | Report treatment |
|---|---|---|---|---|---|
| NFR-01 | Patient retrieval/display within 3 seconds under normal network | UNKNOWN measurement; some bounded queries/indexes | PAT-03/04, MED-04, SQL-01 indexes | Timed TC-05/07 and plan §7.3 synthetic-volume runs | Do not call index presence or static checks a performance pass. |
| NFR-02 | Sensitive data encrypted in transit and at rest | UNKNOWN infrastructure configuration | INF-04/05/06 reference URL names; no verified provider/host settings | Actual TLS, DB/backups/log encryption evidence | Do not state achieved solely because Supabase is used. |
| NFR-03 | Strong one-way password hashing, no plaintext storage/logging | PARTIAL: delegated Auth; repository/demo/state exposure | AUTH-01, STAFF-01/02; `scripts/seed.ts:30–51,282–288`; `README.md:58–64` (credential-bearing content intentionally not reproduced) | Provider hashing/config review, controlled credential/history review | No custom password DB column, but literal demo credentials/output and returned raw initial password invalidate blanket “never” claim. |
| NFR-04 | At least 99% operational availability | DOCUMENTED ONLY / UNKNOWN | INF-01 scripts; no hosting/monitoring proof | Agreed window, host/service evidence and actual monitoring | Senior narrows to clinic hours; preserve original target pending adviser-approved change. |
| NFR-05 | Basic-computer-literacy use after short orientation | PARTIAL design support; UAT unknown | UI-06–20, MED-07, REP-03 | Task-based staff/adviser usability and accessibility/responsive results | Source feedback/controls are not participant acceptance evidence. |
| NFR-06 | Already committed data survives browser crash/network interruption | PARTIAL architecture; no durability/failure exercise | PAT-01, MED-01, APT-04, AUD-01 | Controlled interruptions, ambiguous outcome/retry/restore checks | Earlier business commits may survive failed audit/response; not a full transaction guarantee. |
| NFR-07 | Modular maintainability | CONFIRMED FROM SOURCE with quality gaps | INF-01/02/07; separated lib/actions/validation/client/UI modules | Maintained tests/CI/schema typing/reproducible checks | Prior type/lint pass is dated; hand-written types/casts and duplicate styles remain. |
| NFR-08 | Growth without significant performance loss | PARTIAL design / UNKNOWN scale proof | PAT-03, APT-08, REP-01, UI-01, SQL-01/04 | Representative volumes/query plans/provider caps/history/calendar retrieval | Simple substring indexes/caps do not prove scale; fixed-width patient code risk should be stated. |
| NFR-09 | Applicable Ethiopian data-protection compliance | UNKNOWN / NOT ESTABLISHED | AUTH/RBAC/AUD controls, SQL policies; many remaining gaps | Qualified obligations/control mapping and actual deployment/retention/incident evidence | RLS/source review alone is not legal compliance; Senior's weaker wording needs approved change. |
| NFR-10 | Key-action trail including login attempts, record edits, patient-file access | PARTIAL; required event classes missing | AUTH-01/02, MED-04, AUD-01, SQL-01/03 | TC-14 denial audit and trusted login/read/atomicity/provenance tests | Do not narrow to mutation-only trail to hide missing baseline events. |

### All twelve use cases mapped

| UC | Actual source pack | Plan case |
|---|---|---|
| UC-01 Login | AUTH-01–05, SQL-02, UI-01/UI-10 | TC-01/02; timeout TC-15 |
| UC-02 Manage staff | STAFF-01/02, UI-12, SQL-01/03 | TC-03, with lifecycle extensions needed |
| UC-03 Configure permissions | RBAC-01/02, AUTH-02, UI-18/19, SQL-03 | TC-04 |
| UC-04 Register patient | PAT-01/02/05/06, UI-11, SQL-01 | TC-05 |
| UC-05 Update demographics | PAT-01/02, UI-11 | TC-06 |
| UC-06 Search/retrieve patient | PAT-03/04/07, MED-04, UI-15 | TC-07 |
| UC-07 Add medical record | MED-01/02/06/07, SQL-01 | TC-08 |
| UC-08 View history | MED-03/04/05 | TC-09 |
| UC-09 Book appointment | APT-01/03/04/05/06, UI-13/16, SQL-04 | TC-10 |
| UC-10 Reschedule/cancel | APT-04/06, UI-14/17/20, SQL-04 | TC-11 |
| UC-11 Calendar | APT-02/07/08/09, UI-17 | TC-12 |
| UC-12 Reports | REP-01–04, UI-01/02/03 | TC-13; unauthorized access TC-14 |

## 19. Senior Doc versus implementation discrepancies

“Senior” below means `project-reference/Senior Doc.docx`; “Plan” means `project-reference/PRAAMS Test Plan (2).docx`; “Requirements PDF” means the available `project-reference/Requirement analysis and specification.pdf`, with submitted-version identity unverified. The separately described report containing reconstructed TypeScript examples was not supplied as a distinct named artifact; this pack provides canonical replacements and does not claim to have edited or compared every example in that separate report. Senior Chapter 4 has pseudocode/source placeholders and several SQL examples matching current policies/indexes.

| Difference / requirement or document section | Actual current behavior and precise source | Status | Documentation correction or implementation work required (not performed) |
|---|---|---|---|
| Duplicate review: Requirements PDF UC-04/Table 10 alternative 4a p.15; Plan TC-05 step 3; Senior §2.3.4.3, §3.1.3.2, §6.1.1.1 | `lib/actions/patients.ts:61–115` scans first but saves unconditionally; detail warning `app/(app)/patients/[id]/page.tsx:215–239` is after save | PARTIAL versus pre-creation review | Word must state as-built timing and failed/missing acceptance condition. Pre-create review needs code work or adviser-approved baseline change; do not change expected test result silently. |
| Algorithm order: Senior §4.1.2.1 steps 3–4 | Source scans before insert, not after: `lib/actions/patients.ts:61–100` | Implemented order differs from draft pseudocode | Use ALG-02/PAT-01. Correcting algorithm order alone does not fix operator review timing. |
| FR-03/04 dynamic permission claims: Senior Table 3.5, §3.1.2.6, §3.2.2.2 | Guards query role grants; policies do not. Report page `app/(app)/admin/reports/page.tsx:26` and export `app/(app)/admin/reports/export/route.ts:15–16` use fixed A | PARTIAL | Split UI/server/RLS matrices and explain ineffective reports.generate and direct revocation; implementation alignment is future work. |
| Account deactivation: Senior §3.1.2.6/§4.1.1.1 | `lib/actions/staff.ts:230–245` changes profile, not Auth ban/revocation; `supabase/migrations/20260827000000_init_praams.sql:101–138` ignores active status | PARTIAL | State application guards reject inactive profiles but direct JWT rights remain policy-dependent; provider/inactive-session behavior needs testing. |
| Login/file/denial audit: PDF Table 2 NFR-10 p.10, Scenario 004 p.11; Plan TC-14; Senior Table 2.2/§3.1.2.6 narrows to mutations | `lib/actions/auth.ts:17–115`, `lib/auth/session.ts:36–60`, patient detail `app/(app)/patients/[id]/page.tsx:46–91` have no matching writeAudit calls | Required event classes MISSING | Restore original intended scope and label missing events. Do not describe mutation-only logging as NFR-10 complete. |
| FR-12 wording: PDF p.8 versus Senior Table 2.1/§4.1.2.2 | No ordinary clinical update/delete policies, but `lib/audit.ts:28–29` is a separate insert and SQL actor metadata is not bound: initial migration lines124–138 | PARTIAL | Distinguish append-only clinical design from permanent non-editable change-log requirement; state provenance/transaction/privileged exceptions. |
| Audit integrity: Senior §3.2.2.3 “no change goes unrecorded” | Patient write before log `lib/actions/patients.ts:88–110`; booking write before log `lib/actions/appointments.ts:100–124`; delete log before Auth `lib/actions/staff.ts:303–307` | PARTIAL | Explain ambiguous/partial outcomes; atomic/reliable lifecycle logging needs implementation work. Never infer rollback from thrown audit error. |
| Absolute permanence: Senior Table 3.4/§4.1.2.2 | `supabase/migrations/20260827000000_init_praams.sql:39,124–126` includes parent cascade and only ordinary RLS restrictions; SQL-03 actor FK nulling | Implemented ordinary-client restriction; absolute claim unsupported | Qualify service-role/owner/cascade/FK effects and correction-by-new-entry without linked amendment. |
| Slot rules: Senior Table 3.10/§4.1.3.1 | Generator restricts offered slots; `lib/validation/appointments.ts:13–19` accepts arbitrary parseable future-ish time; actions do not check membership | PARTIAL | Differentiate picker/API from action/DB. Fixing source is separate; do not insert ideal checks into verbatim excerpts or flowcharts. |
| Double-booking guarantee: Senior §4.1.3.2 | `supabase/migrations/20260827000030_appointment_slots.sql:13–20` covers exact starts only; 30-minute display duration at `components/schedule/time-grid.tsx:45–46` | Implemented exact-start constraint; overlap gap | Describe exact scheduled-instants and concurrent unique conflict handling, not arbitrary interval exclusion. Real concurrency test pending. |
| Rescheduling checks: Senior §4.1.3.1 says same checks | New booking active-H check `lib/actions/appointments.ts:59–70`; reschedule `lib/actions/appointments.ts:157–189` has no H recheck and update lacks status predicate | PARTIAL | Explain the difference/race instead of copying booking checks into reconstructed reschedule code. |
| Clinical timezone: Senior §3.1.2.5 implies EAT throughout | `components/record-form.tsx:27–31,54–59` submits timezone-free wall clock; `lib/actions/patients.ts:233` uses server Date; detail formatters `app/(app)/patients/[id]/page.tsx:17–21` lack zone | PARTIAL | Say scheduling uses explicit EAT, clinical input/default formatting may not; zone normalization needs implementation and tests. |
| Reports/row limits: Senior §3.1.3.3/§3.2.2.2/§6.1.3.2 | `lib/reports/data.ts:34,93–131,149–172` caps details; exact totals can cover full range but subcounts/top staff only fetched rows | PARTIAL | Report accurate cap and aggregation semantics; no full-range subgroup totals claim until fixed/measured. |
| CSV export: FR-19 / Plan TC-13 / Senior §6.1.3.2 | `lib/reports/data.ts:177–180` quotes comma/quote/LF but not formula prefix/CR-only; export uses same capped rows `app/(app)/admin/reports/export/route.ts:28–35` | Implemented export with limits | Explain text serializer and output limits; CSV safety/complete-count metadata needs future work, no test pass invented. |
| Native PDF: FR-19 PDF OR CSV, Senior §§3.2.2.1/6.1.3.2 | `components/print-button.tsx:8` calls window.print; CSV route returns text/csv | Implemented browser print/CSV; native PDF MISSING | Use exact baseline OR wording and browser destination terminology. Native PDF is optional scope addition unless adviser changes requirement. |
| Inactivity: Senior §4.1.1.1/§6.1 “after 30 minutes” | `proxy.ts:60–61` only checks finite positive stale value; `components/idle-cookie-watcher.tsx:16–38` renews/expires client cookie, no timer | PARTIAL | Explain request trigger and bypasses; leave TC-15 unexecuted. Do not claim inevitable open-page termination. |
| Test placeholders/approval: Senior §1.5.4/§4.2/Table 4.2 | Plan actual-result fields blank; Senior has [Pass/Fail], [x], browser/version/[N]/[X]/acceptance placeholders | NO RESULT EVIDENCE | Write planned/not executed; retain dated old static checks separately; no adviser approval or pass percentage without evidence. |
| All lists paged: Senior §3.2.2.2/§6.1.1.1 | `app/(app)/patients/page.tsx:46–84` pages browse only; clinical history `app/(app)/patients/[id]/page.tsx:85–91` unpaged; reports capped | PARTIAL description | Specify per-view limits and API-cap uncertainty. Do not state all lists use 20/page. |
| H calendar: Senior §6.1.2.1 “own schedule” | `app/(app)/appointments/page.tsx:87–132` only applies explicit staff filter; dashboard `app/(app)/dashboard/page.tsx:315–326` is H-scoped | Implemented broader calendar | Explain Team filter versus automatically personal dashboard; reconcile approved reader scope. |
| Logout location: Senior §6.1 | `components/app-shell.tsx:60–69,101–108` contains logout, not Topbar | Implemented UI / manual mismatch | Update manual/captions to sidebar/brand-row locations. |
| Shared client/server validation: Senior §3.2.2.3/§3.2.4 | Forms import state types and noValidate; `components/patient-form.tsx:5–6,48–54`, staff form UI-12, clinical MED-07 | Server validation implemented; client Zod parsing MISSING | Explain actual action-based schema execution and browser control constraints, not dual parsing. |
| NFR-03 blanket no plaintext: Senior §§3.1.2.6/4.1.1.1 | `scripts/seed.ts:30–51,282–288` and README demo table retain/print demo credentials; `lib/actions/staff.ts:45–58` can return initial password | PARTIAL | Do not reproduce literal credentials; distinguish managed Auth hashing from demo/source/state exposure and required cleanup. |
| NFR-04/NFR-09 wording: PDF Table2 versus Senior Table2.2 | Senior narrows uptime to clinic hours and compliance to supporting design; actual measures/legal evidence absent | Unverified / baseline changed in writing | Preserve original target and propose explicit adviser-reviewed changes; no compliance or availability pass. |
| Source paths/placeholders: Senior Table4.1 and [Code: ...] blocks | Actual export path includes `app/(app)/admin/reports/export/route.ts`; complete code now in REP-02 | Source available | Replace placeholders/reconstructed TypeScript with identified source blocks; do not alter copied code to match prose. |

The school-required internal documentation should explain existing lines and gaps, as Section 16 does. It should not be met by silently inserting new comments into a snippet called “verbatim.” Existing comments saying “impossible,” “owner-approved,” “server-only” or “every action audited” need the scope qualifications documented here; source comments are preserved but are not test/approval evidence.

## 20. Recommended figures, tables and actual code excerpts for the final Word report

### Match the current Chapter 4 while covering all four school requirements

| Senior Doc destination | Genuine source to use | Associated algorithm/figure and explanation |
|---|---|---|
| §4.1.1.1 Sign-In, Lockout and Session Logic | AUTH-01/02/03/04/05; SQL-02; APT-01 security constants | ALG-01, FC-01; email-keyed counter, real RPC/error/active-profile branches, cookie refresh and idle limitations |
| §4.1.1.2 Staff and Permission Management | STAFF-01/02, RBAC-01/02, SQL-01 trigger/SQL-03, UI-12/18/19 | ALG-07/08; show actual self/last-A/history guards, Auth/profile partial creation, permission-layer distinction |
| §4.1.2.1 Patient Registration and Update | PAT-01/02/03/04/05/06/07, UI-11; SQL-01 identifier logic | ALG-02, FC-02; scan-before-insert versus warning-after-save, query caps and generated display code |
| §4.1.2.2 Medical Entry | MED-01/02/03/04/05/06/07; SQL-01 clinical table/policies | ALG-03, FC-03; patient existence, author, date conversion, diagnosis/notes, append-only scope and audit |
| §4.1.3.1 Slots, Booking and Lifecycle | APT-01–09, UI-13/14/16/17/20 | ALG-04/05/06, FC-04; actual future grace, lookup snapshot, conflict handling, race/slot-validation limits |
| §4.1.3.2 Double-Booking Prevention | SQL-04 plus APT-04 complete conflict branches | Explain both named indexes, predicate, 23505 handling and exact-start/concurrency limits; no invented interval constraint |
| Reporting implementation (currently linked to Chapter3 in Table4.1; add a clear Chapter4 subsection if adviser agrees) | REP-01/02/03/04 | ALG-09, FC-05; all three queries, row caps, aggregate/zone/export limits; CSV and browser print |
| Audit implementation (cross-cutting subsection/table) | AUD-01 plus full caller references in Section11, SQL-01/03 | ALG-10; event catalogue, missing events, actor binding and separate transaction/failure behavior |
| Dashboard/UI integration | UI-01–20 with focused query/action-binding excerpts | Role selection, real query metrics, pending/error/hidden-ID connections; exclude unrelated decorative page regions from main narrative |
| §4.2 Testing | Section17 named-case matrix and dated old static evidence | Actual result cells remain NOT EXECUTED / NO RESULT EVIDENCE until real runs are recorded |

The available school guideline's implementation requirements (PDF p.12) are not satisfied by pseudocode alone: use actual code plus statement explanations, algorithm/flowchart and honest test specifications/results. Source snippets should be short enough for main-text legibility while preserving each selected functional block. This pack retains the complete source needed to select coherent extracts; larger modules can be placed in an annex with code-listing IDs and exact references. Never replace omitted errors/guards with newly invented implementations.

### Proposed figure set

1. Application request/data flow: browser -> proxy -> page/action -> user-scoped Supabase/RLS, with service-role exceptions and separate audit insert; reference INF-04/05, AUTH-04, AUD-01.
2. Authentication flow FC-01, including lock and inactive/error branches.
3. Registration flow FC-02, explicitly post-save warning and baseline discrepancy.
4. Clinical entry flow FC-03, including timezone conversion and failed audit after saved entry.
5. Slot/booking/lifecycle flow FC-04 with unique-index arbiter and stated limits.
6. Reporting flow FC-05 with three types, cap, CSV and browser printing.
7. As-built database relation diagram from SQL-01/03: seven application tables plus managed Auth reference, UUID versus display code, nulling/cascade/restrict relationships; do not invent a slots table.
8. Three-layer permission matrix using UI-06, AUTH-02, RBAC-02 and SQL policies; show default versus dynamic rights and fixed report gate.
9. Audit sequence with business write then separate audit, and exceptional audit-before-Auth-deletion sequence.
10. Actual synthetic-data screenshots for the final manual and test results, captured only after authorized runtime execution; none are claimed by this extraction.

Mermaid in Section15 is derived as-built figure source, not existing repository code. Render/inspect it when preparing final graphics; verify labels remain readable in Word. Existing Chapter_2_redrawn/Chapter_3 PNGs and embedded figures were not visually validated during extraction.

### Proposed tables and code-listing register

Use: repository/version/stack; major module functions; roles versus UI/server/RLS; seven-table/schema/invariant summary; audit event catalogue with missing coverage; all FR/NFR/UC traceability; all 15 test specs with expected/actual/remarks; limitations/discrepancy register; and excerpt index from Section22. Label source blocks with ID, exact relative path, symbol and inclusive source lines. Mention audited revision once per chapter/listing register and whenever mixing revisions.

Preserve readable monospaced code, syntax highlighting if available, original comments/indentation and explicit redaction notes. Do not paste line numbers into the actual source text, modify source to make it fit, or describe an explanatory sentence as an original comment. Tables/figures and code should use synthetic/no-health-data examples only. This pack does not authorize capturing real patients or credentials.

### Material that must remain pending in the Word report

Leave actual TC outcomes/pass rate, browser versions, execution dates, dataset sizes/timings, UAT participant/feedback/signoff and availability/encryption/legal review results pending until genuine evidence exists. Reference the 30 October static checks accurately as historical at this revision. Do not call them a new production build, a cross-role RLS test or a unit test suite. Confirm adviser feedback before changing submitted FR/NFR language or scope.

## 21. Implementation limitations and outstanding work

The following describes work that remains, not code inserted by this task.

- **Authorization:** core policies do not require active profile or dynamic grants; arbitrary authenticated readers and actor attribution need approved role/data review. Report capability toggle is ineffective; directory RLS covers whole profile rows. Trigger trusts initial metadata role and login RPCs lack explicit source privilege restrictions; actual signup/grants/exposed schemas require inspection.
- **Audit/account lifecycle:** events omit login/denial/file reads, actor metadata can be forged through permissive inserts, and writes/audits are not atomic. Staff deletion logs before Auth deletion; provisioning can partially succeed. Actor nulling and privileged/cascade operations qualify permanence.
- **Session/login:** email-based application throttle is not a provider Auth ban/IP rate limit. Deactivation does not revoke Auth in this source. Inactivity uses a renewable/mutable/expiring client cookie and request check, with no forced open-page timer. Password reset/change is absent.
- **Patients/clinical:** no pre-create duplicate review or merge; name/phone matching is narrow, phone/date validation imperfect; concurrent edits lack version checks. Clinical datetime-local input is timezone-ambiguous, history retrieval is not paginated and corrections have no link to original entry. Attachment column is reserved only.
- **Appointments:** UI-generated hours/Sunday/alignment are not independently imposed on writes. Equal-start uniqueness does not prevent arbitrary overlap; reschedule does not recheck H activity and check/update races exist. No completion/no-show control, per-H roster/leave or continuous availability refresh is implemented.
- **Reporting/analytics:** capped details can produce misleading subgroup totals; invalid calendar dates/default timezone/end-second bounds and ignored query errors need attention. CSV does not neutralize formula prefixes or encode cap metadata; native PDF generator is absent. Dashboard statistics are actual queries but have caps/derived labels, not attendance or complete clinical workflow evidence.
- **Growth/operations:** fixed four-character lpad code generation risks truncation/collisions as sequence grows; substring queries/simple indexes and unpaged lists require measurements/provider-cap checks. Hosting, encryption, backups/restore, availability, monitoring and legal obligations are unverified. Existing tests and manual results are insufficient for completion claims.
- **Source/document quality:** no maintained automated suite/CI was found; database types are hand-written and UI classes repeated. Source comments and historical “all passed/complete” narratives overstate some properties. This pack preserves those comments and documents the qualifications externally.

These are existing-scope correctness/security/evidence concerns, not an instruction to expand to hospital software. Pharmacy, laboratory, billing/payments, insurance, inventory, inpatient/admission, emergency department, telemedicine, native mobile, SMS/email/national-health integrations, multi-clinic tenancy and offline operation remain intentionally excluded. Native PDF, clinician rosters, linked amendments, patient merge and new status-management/password-recovery features should be treated as explicit design/scope decisions with adviser agreement, not silently added requirements.

Priority for subsequent development is to establish a trusted/active data boundary and reliable audit, enforce valid clinic/clinical time and transaction/state integrity, then execute the original plan in a confirmed synthetic environment and correct the academic narrative. This extraction does not perform those fixes or tests.

## 22. Extraction completeness checklist

### Required source groups and deliverables

| Requested group | Included evidence | Availability |
|---|---|---|
| A Authentication/login/session | AUTH-01–05, SQL-02, APT-01 constants, UI-10, INF-04 | All requested source available |
| B Staff accounts | STAFF-01/02, INF-05, UI-12, SQL-01/03 | All four lifecycle actions and safeguards included |
| C Roles/capabilities/RLS | RBAC-01/02, AUTH-02, UI-06/07/18/19, SQL-01/03/05 | Catalogue/cache/can/toggle/guard/policy evidence included |
| D Patients/search/updates | PAT-01–07, UI-11, SQL-01 | Validation, matching, insert/update, list/API, identifier and notification timing included |
| E Clinical/history | MED-01–07, SQL-01, INF-07 | Add/validate/existence/author/date/history/order/permissions/immutability included |
| F Appointments | APT-01–09, UI-13/14/16/17/20, SQL-04 | Generator/schema/API/actions/conflicts/indexes/calendar/form binding included |
| G Reports | REP-01–04 | All three query branches, validation/cap/aggregates/CSV/print/export authority included |
| H Audit | AUD-01, full caller blocks/catalogue, SQL-01/03 | Insert/identity/error/order/policies and missing events/atomicity explained |
| I Dashboard/UI | UI-01–20 plus focused page/picker/history nodes | Role queries/stats/recent audit/navigation/form connections included; unrelated decorative pages excluded |
| J Database | SQL-01–05, INF-07 | All five migrations, seven tables, enums/indexes/FKs/trigger/functions/policies included |
| Algorithms | ALG-01–ALG-10 | Ten as-built algorithms with inputs/preconditions/decisions/errors/outputs/source/requirements |
| Flowcharts | FC-01–FC-05 | Five derived Mermaid workflows, explicitly separated from verbatim code |
| Internal documentation | Per-excerpt explanation plus Section16 | Function contracts, dependencies, key statements, authority/persistence/errors/audit/limits |
| Test specifications | Section17 | TC-01–TC-15 plan objectives/setups/expected cells and source/status/actual/remarks |
| Requirements | Section18 | All FR-01–FR-19, NFR-01–NFR-10 and UC-01–UC-12 mapped |
| Academic comparison/guidance | Sections19–21 | Baseline/draft/code discrepancies, actual Word excerpt/figure/table recommendations and limitations |

**No requested source group A–J was unavailable.** The required Senior Doc, named plan, requirements PDF, school guideline and prior handover were found. The separately named original submitted `PRAAMS_Software_Requirements_Specification.docx` remains unavailable; available PDF equivalence is not certified. The separately described Word report containing reconstructed TypeScript examples was not supplied as a distinct file. No source pack can establish edits/comparisons to that missing separate report.

Credential-bearing `.env` values and literal demo-account/seed output are intentionally excluded, not silently redacted as though copied. Selected source blocks required no credential redactions. Application source, SQL, configuration, existing handover and reference documents were not edited. No dependencies, tests, build, seed, migration, app startup or remote request/write were executed for this extraction. All added explanations remain outside verbatim blocks; pseudocode/flowcharts are labeled derived documentation.

### Document integrity verification

- All **69 verbatim excerpts**, from **60 distinct source files**, were compared against the exact current source bytes for their declared inclusive ranges and SHA-256 values. Only explicitly flagged Markdown boundary LFs are excluded from comparisons.
- All **158 narrative source path/line references** present before this final index were checked for existing paths and valid line bounds; every new index reference is generated from the same validated ranges.
- The 15 TC expected-result entries were extracted from the actual named plan; all actual-result/environment/log body cells were verified blank. No test outcomes were invented.
- The content check found all 19 FR, 10 NFR, 12 UC and 15 TC rows in their designated matrices, ten algorithm headings and five flowcharts. The final file has the requested 22 numbered main sections.
- Markdown fences and table columns were checked for balance/consistent structure; no application compiler/test runner was invoked by this verification.
- The output was checked in memory against known local environment values and seed demo credential literals; no matches were found and no values were printed. This does not assert a separate historical secret scan.
- Hash comparison of **104 pre-existing source/configuration/reference files** found no changes during extraction, including the previous handover and the required reference documents. Git revision remained the identified revision.

### Verbatim excerpt index

The SHA-256 column hashes the exact source-range bytes, not added Markdown metadata or narrative. Each block's metadata also records whether a final boundary LF was needed for its closing fence. The index is a reproducibility aid; it does not imply those snippets were executed successfully.

| Excerpt ID | Exact relative source and inclusive range | SHA-256 of source range |
|---|---|---|
| INF-01 | `package.json:1–32` | `71a69e0530de80af6da84bf0eae3699d037869ae5ae6e1dbba6ee2c3d4aa8bf5` |
| INF-02 | `tsconfig.json:1–34` | `be18523b23b78b6e1a876ddd107d330f0168bddf09d751b57e0b5edce69c66f3` |
| INF-03 | `next.config.ts:1–14` | `6dea65297a917238b4ba7131084105736fc2262f17592d09bb6f7cb8b1d7a996` |
| INF-04 | `lib/supabase/server.ts:1–36` | `9a99916cd5a98f87dbfc23e0bb0ebbcb70302aff6feb46d8f6087abefdf2e810` |
| INF-05 | `lib/supabase/admin.ts:1–23` | `8e16209d36621c56ec83e417f9e8acd7fccab857f48a082523f575613b50069a` |
| INF-06 | `lib/supabase/client.ts:1–12` | `a6e560b1a82615ea3712702c83ccc5256fe686930b9b23d5e0d5494c1c8524aa` |
| INF-07 | `types/database.ts:1–98` | `01a9fa216936c5f297b8b6c592ef960ca349747ec8ba7f97ff602bd9cd15b030` |
| AUTH-01 | `lib/actions/auth.ts:1–116` | `6442dad81a9eea54bf2c515fa99e778c797d3a285432501aabe642f4523d71dc` |
| AUTH-02 | `lib/auth/session.ts:1–61` | `d9fcf1a8f74e1efbc29434640f4cba8675d970c8eab5deac1d94086f2fde854e` |
| AUTH-03 | `lib/validation/auth.ts:1–36` | `e20e96dc584bf551b1150787e7fab4d7369e7135cda35df95544de9c6c06d9ff` |
| AUTH-04 | `proxy.ts:1–98` | `e248a790f49ec8a5ba9ac177ad38084164e2c995e134bbece2a2024230813c66` |
| AUTH-05 | `components/idle-cookie-watcher.tsx:1–42` | `2974607c490e66475e0e7a454304df3c6083ce3981b47d85a04103f1e4ad177e` |
| STAFF-01 | `lib/actions/staff.ts:1–313` | `57dce666f0073de8a68d0962163017cf40ff344f1fb3b5d35ca83a5bce7f82d5` |
| STAFF-02 | `lib/validation/staff.ts:1–52` | `5bf9ac328a166c9febea9f29dc471c68e21fbb0a79dd8101fa0e2957912aa7ff` |
| RBAC-01 | `lib/actions/permissions.ts:1–63` | `bab9f3e429de5363fe6846201614fa3cb859f00ef9a1f44dba9e87bc9118f1ef` |
| RBAC-02 | `lib/permissions/data.ts:1–70` | `41cd7d46847cd9a7893edf04234cb4d7a57c3cf81284419143b07fa3a48406dd` |
| PAT-01 | `lib/actions/patients.ts:1–188` | `58609cecb648d3c415be89eb157a911c7b98a3082455fe0a832cd99cd0b21338` |
| PAT-02 | `lib/validation/patient.ts:1–55` | `5a0f897de1adf40fdc257cece2f795c10adc8c84b0baa66192fec98aae7016da` |
| PAT-03 | `app/(app)/patients/page.tsx:33–84` | `0da2e1226a79d1027dc8ac8f61e58d3f49773790b25750e9ef18f330d29b5f97` |
| PAT-04 | `app/api/patients/search/route.ts:1–32` | `bca9683d0b35f332df3da53ddef4478e40455f524461191bb10ca7b5e108c594` |
| PAT-05 | `app/(app)/patients/new/page.tsx:1–36` | `561494c5a2118084e73c58d6a99149efa650cd20545fef48d505ac930e12f887` |
| PAT-06 | `app/(app)/patients/[id]/page.tsx:215–239` | `ac6b8db9a213bba6404c6351ef2e16a481a79397a7709610521ddb9009254d17` |
| PAT-07 | `app/(app)/patients/page.tsx:1–23` | `3aa2144b49b61976c0d753873b780c5411840a83fd7e6e235692b657ee76ad9f` |
| MED-01 | `lib/actions/patients.ts:190–252` | `d5b04fe40217a4119b27bb63e3120440e58f33aa972de9a65b11f250937aef09` |
| MED-02 | `lib/validation/patient.ts:57–77` | `c6290b59b94c0d33a11a78d94470ccd7a53445ca2310ca71d41594e680650319` |
| MED-03 | `app/(app)/patients/[id]/page.tsx:1–33` | `9c48b69eaed741a6b2ca45b1bfd8dc42bb1c7a20c2aa32842fe868be4766894a` |
| MED-04 | `app/(app)/patients/[id]/page.tsx:46–91` | `59e20bcc11ea47691625aa79ec3b618be6d782358f8040fcc0d47aef83c06c82` |
| MED-05 | `app/(app)/patients/[id]/page.tsx:241–306` | `439ea0bf7fc9cf6bb05f397587a8f39854a04f8e5f683f30ab63c07b22417454` |
| MED-06 | `app/(app)/patients/[id]/records/new/page.tsx:1–50` | `6c6c589ce08b4126c2a2936aad6cddfdc91da1196a5d5eda7c684795030658a1` |
| MED-07 | `components/record-form.tsx:1–106` | `a9eaa12e03bbeedc3557034863e238baac396ba9d0386a44df91fc41fab78080` |
| APT-01 | `lib/constants.ts:1–53` | `92dd093623b2ffb695ca1df3e78d1d253c63df882cade4ae31ffb521b0010e02` |
| APT-02 | `lib/time.ts:1–62` | `ceb02777bad1c607b34fff867b8ae3d56c9ad344be277d9d2df599269b76a944` |
| APT-03 | `lib/validation/appointments.ts:1–41` | `7779ff312aa5f1ea0d56464c5deb08b514e5285b39786cf796116a4fa06ba5eb` |
| APT-04 | `lib/actions/appointments.ts:1–239` | `d81ae3625e2cc4b5e474bf324d387d3a67284c033b9c73e5a2caff7b2128e05d` |
| APT-05 | `app/api/appointments/slots/route.ts:1–57` | `4e87973c70c2e82afe5c81bfe5bd18300ab3fc3c840ad725fd82341a2407b203` |
| APT-06 | `components/slot-picker.tsx:1–158` | `4c0c7b9a046cc2190ec51bbb5ff5d5a27485e56662ed296084ff0492e4a6298f` |
| APT-07 | `app/(app)/appointments/page.tsx:31–70` | `4f247d0629654b15abc119d268d1e703b16fe05dbb68f2be5f2c6f093d04a104` |
| APT-08 | `app/(app)/appointments/page.tsx:80–174` | `acc67a200d52cdac4345724ab903a00e01cd0f2842928de00f650dae488f1228` |
| APT-09 | `app/(app)/appointments/page.tsx:221–234` | `debdd3142ef1491ac815eb2f25f2888464c84ddf46cda823db838d9b5d76f21d` |
| REP-01 | `lib/reports/data.ts:1–181` | `d2672c34d4052b79db9c79a43d3a494b94fc3245812c6e890e47d461e8f10537` |
| REP-02 | `app/(app)/admin/reports/export/route.ts:1–38` | `97f690816c1e522fb2017aeb7cc6b831f07638b6582204ef22c87b2bac475d5e` |
| REP-03 | `app/(app)/admin/reports/page.tsx:1–186` | `76c2cd229ff021f473ea2610918b202488de601c52eae21441c2e30c50186bf8` |
| REP-04 | `components/print-button.tsx:1–14` | `0575146ccea4cd0989e711903a50a963c48de37c6e40340df829d28d11cd72ca` |
| AUD-01 | `lib/audit.ts:1–30` | `e928b82531c0f8bed3f8fc2fc4af15e49fa676c3a7ce687bd082a21c0f193a83` |
| UI-01 | `app/(app)/dashboard/page.tsx:1–362` | `211308f3c8a0109bc4daa93f921ea5b1b085573cc88e0d5a307669b649efe1b8` |
| UI-02 | `components/dashboard/admin-dashboard.tsx:50–55` | `f1be1df75cf3b7ed032d69ae948060381e280fde31ca6d7938052de26c72c891` |
| UI-03 | `components/dashboard/admin-dashboard.tsx:78–99` | `2f18e312b9b78ebdd8f82a95f80cb68a09e13709d55bb4f23752a1aa24231742` |
| UI-04 | `components/dashboard/hp-dashboard.tsx:51–56` | `adfa0d7968d26b30eadd2b5fb56f163d07b457addc00b978f2c2eede0e72e693` |
| UI-05 | `components/dashboard/receptionist-dashboard.tsx:51–56` | `0782e13943c237cb307c8a5927788612427bfe98adaab41e143ac2db125111aa` |
| UI-06 | `components/shell-nav.tsx:1–65` | `5bf98ab6657decb2f8ffdd3e72ddddfea83fd4a2e8974fca86049d9ed929e97d` |
| UI-07 | `components/app-shell.tsx:1–128` | `546028c4f0e1ea1835962f07186a8c40dbdac69632dd7602ccfde836bb48295b` |
| UI-08 | `app/(app)/layout.tsx:1–35` | `9ed8fe477e5ba4bd7cce3b0b5f43a9de9415152046cfd7cae0252f83d74e6f92` |
| UI-09 | `app/layout.tsx:1–38` | `fd93bbd86d486ce6b6a54e0050994be27e79118e5c0f3e5a1a899649c0ef80b5` |
| UI-10 | `app/login/login-form.tsx:1–92` | `60c74cc18fefaadb1f5e2d53d767dbf23ad6b7e5dbc4abc9b25d58e79621bce0` |
| UI-11 | `components/patient-form.tsx:1–197` | `34467040a2ef6ce9fcb3268178456a2415290c1d9477828c0093a8c489730578` |
| UI-12 | `components/staff-account-form.tsx:1–194` | `255e59d59d0981d8e833f9262affa64e8602a53239f42edbbb2083dfc274d702` |
| UI-13 | `components/appointment-booking-form.tsx:1–146` | `6b6073da8f2a623a3f46c106a7505b575f573f7651048ba3da1cfcf38584495f` |
| UI-14 | `components/appointment-reschedule-form.tsx:1–91` | `aea60c3fc68ef155a48a475b1bfe24da66614d9cb5ff1ffc6f5792d73aa50071` |
| UI-15 | `components/patient-search-combobox.tsx:1–160` | `ae01e5845f9ab42e942919961c4215081d12aa52e7ba4268533bf106245b4991` |
| UI-16 | `app/(app)/appointments/new/page.tsx:1–64` | `36d813d83f5add8f67905e71388f98bf2e8c03d6a24882ba0115545abd9c6ef5` |
| UI-17 | `app/(app)/appointments/[id]/page.tsx:1–189` | `15315fad70a6be4585192bd029b76b8158aa7815cfa760579fe6c9e40f2636be` |
| UI-18 | `components/permission-toggle.tsx:1–43` | `f54b313ae99e3f402424e5eeaac79babd4dec167d5cc79e2c06f7ddc23cf529b` |
| UI-19 | `app/(app)/admin/permissions/page.tsx:1–104` | `783103d6e34f34b3fccb81c3815e0af06c1ae63f6a82b7069aa16458aeb16465` |
| UI-20 | `components/confirm-submit-button.tsx:1–40` | `7353a5d9b1c888cbb3991b0753fc542b5ecf0d6be7e405ee5da5930cfa32229c` |
| SQL-01 | `supabase/migrations/20260827000000_init_praams.sql:1–167` | `702026e39d39e73fa57ac7261b5998e55caa41d2a92820ad077d32bf7e839fa4` |
| SQL-02 | `supabase/migrations/20260827000010_login_security.sql:1–79` | `a017392e80b59d233898070bacf21760cf393da0dd2e92c485058726ad2e058c` |
| SQL-03 | `supabase/migrations/20260827000020_role_permissions.sql:1–70` | `81187e34724b89094d77f6d74331815872a8e40cc36e852774d4a7404fe45f34` |
| SQL-04 | `supabase/migrations/20260827000030_appointment_slots.sql:1–20` | `d1602743f1c2f834958ae986eba155c7a124da339c0e9ba9470c5ae64a5cc14b` |
| SQL-05 | `supabase/migrations/20260827000040_profiles_directory_rls.sql:1–14` | `50a1eea4533e45a3b00e7c24a9ba0612ffecd820810cb21b42fcc2c3cf22669e` |

**Extraction total:** 69 excerpts; 60 distinct files; 5,442 source lines across the declared excerpts. This total counts each excerpt range, including any explicitly overlapping context; it is not a repository line count.

**Handover rule for the next writer:** copy actual blocks using their IDs/ranges, explain the code as built, retain all permission/validation/error/audit distinctions, and leave unexecuted results pending. Correct the Word narrative or plan an approved implementation change separately; never replace these source excerpts with plausible reconstructed TypeScript.
