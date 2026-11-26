# PRAAMS Codebase Audit and Development Handover

Audit date: **30 October 2026, Africa/Nairobi (UTC+3)**. Project: **Patient Record and Appointment Management System for Addis Ababa Private Clinics**. This is an audit of the existing, single-clinic, staff-facing implementation. It is not an implementation change, a penetration-test certificate, an executed UAT report, or an adviser approval.

## 1. Executive Summary

PRAAMS has a substantial working implementation in source: Next.js App Router screens, Supabase email/password authentication, staff lifecycle actions, configurable application capabilities, patient registration/search/editing, append-only clinical entries for ordinary database clients, appointment booking/rescheduling/cancellation, three calendar views, three report types, CSV export, browser printing, role-specific dashboards, and SQL schema/RLS migrations. The declared core stack and installed package manifests agree. The local TypeScript and ESLint checks completed successfully during this audit. These checks establish static correctness within their scope; they do not establish that any clinical workflow or deployed RLS policy passed an authenticated integration test.

The implementation should **not yet be described as fully compliant with all requirements or ready for real patient data**. The most significant issues are:

1. **The database security boundary is weaker than the application permission model.** Policies do not consult account activity or `role_permissions`; several read policies require only an authenticated token. Medical-entry and audit inserts do not bind supplied actor IDs to `auth.uid()`. Appointment `FOR ALL` policies permit deletion as well as application-supported operations. The account-creation trigger trusts a role in signup metadata. Login-security definer functions have no explicit privilege restriction in the migrations. Actual exploitability of signup/RPC exposure depends on uninspected project settings and grants. Evidence: `supabase/migrations/20260827000000_init_praams.sql:101–167`, `supabase/migrations/20260827000010_login_security.sql:24–79`, `supabase/migrations/20260827000020_role_permissions.sql:26–55`.
2. **Several submitted-scope behaviors are incomplete.** Duplicate detection scans before insertion but only warns the operator after saving; the available requirements PDF UC-04 alternative flow and Test Plan TC-05 require review before creation. Login attempts, denied access, and patient-file reads are not written to the application audit log. The inactivity mechanism is request-triggered, client-controlled, and bypassed by a missing or expired activity cookie. Evidence: `lib/actions/patients.ts:61–115`, `app/(app)/patients/[id]/page.tsx:215–238`, `lib/actions/auth.ts:17–115`, `lib/auth/session.ts:36–60`, `proxy.ts:58–74`, `components/idle-cookie-watcher.tsx:16–38`.
3. **Data integrity and evidence gaps remain.** Business changes and audit inserts are separate requests; audit failure does not roll back the change. Booking mutations validate a parseable future timestamp but not clinic hours, Sunday closure or slot alignment. Report subcounts can describe only the latest 500 rows while the total describes the entire range. Clinical datetime input and some report formatting depend on the runtime timezone. No reproducible application test suite or executed TC-01–TC-15 result sheets were found. Evidence: `lib/audit.ts:15–29`, `lib/actions/appointments.ts:46–127,145–206`, `lib/validation/appointments.ts:13–19`, `lib/reports/data.ts:92–131,135–172`, `components/record-form.tsx:27–31`, `lib/actions/patients.ts:228–248`.

Positive findings have important limits. The two partial unique appointment indexes protect **identical scheduled instants**, including simultaneous inserts when those migrations are installed; they do not validate arbitrary overlapping intervals. Clinical entries have no ordinary-client update/delete policy; service-role/owner operations and parent cascades remain exceptions. CSV and print-to-PDF exist; a native PDF generator does not. The CSV option is consistent with the available FR-19's **PDF or CSV** wording, so a native PDF generator is not automatically a requirements gap.

**Confidence:** high for the inspected source, migrations, document text and local pure-function observations; moderate for complete behavior inferred from call chains; unknown for deployed schema/grants, browser behavior, actual Auth settings, infrastructure encryption, availability, performance and legal compliance.

**Top three next actions:**

1. Resolve the P0 security boundary findings in Section 13 and verify them with real role sessions in an isolated synthetic-data environment.
2. Restore traceability to the submitted baseline, especially duplicate review, FR-12 and NFR-10, without silently weakening requirements in the final document.
3. Execute TC-01–TC-15 and the additional failure/concurrency checks in Section 11; retain actual results, build identity, environment identity, dates and redacted evidence.

## 2. Audit Scope and Evidence

### Repository identity and preservation

| Item | Observed state |
|---|---|
| Audited repository root | `C:\Users\imkin\Desktop\PRAAMS` |
| Initial chat workspace | `C:\Users\imkin\Documents\ChatGPT\PRAAMS — Senior Project`; initially empty, so it was not the codebase |
| Branch | `main`, displayed as `main...origin/main`; no ahead/behind count displayed |
| Commit | `72ac881b8783d63c363e7b9d673fd8b2e25765f6` |
| Tracked worktree at audit start | No tracked modifications reported; `git diff --stat` empty |
| Existing untracked content | `Chapter_2_redrawn/`, `Chapter_3/`, `PRAAMS_Figures.zip`, `project-reference/` |
| Intended audit mutation | This report only; existing source, SQL, configuration, credentials and reference documents are preserved |
| Source inventory | 31 files under `app`, 29 under `components`, 19 under `lib`, 1 under `types`, 5 SQL migrations, 1 seed script: 86 TS/TSX/CSS/SQL files, 8,892 lines in the measured inventory |

`node_modules`, `.next`, caches and generated output were excluded from the substantive source review. Targeted dependency manifests and existing generated type declarations were used only to identify installed versions and support the no-emit typecheck. `AGENTS.md` and `CLAUDE.md` were read. The former requires consulting installed Next.js guidance before writing application code; no application code was written.

### Reference documents and provenance

| Requested reference | Found/read | Interpretation |
|---|---|---|
| `PRAAMS_Software_Requirements_Specification.docx` | **MISSING under that name** in the audited repository/reference inventory | **NOT VERIFIED AGAINST ORIGINAL DOCUMENT**. Exact correspondence with the named submitted DOCX cannot be established. |
| Requirements alternative | `project-reference/Requirement analysis and specification.pdf`, 29 PDF pages | Text-read: Table 1 FR-01–FR-19, PDF pp. 8–9; Table 2 NFR-01–NFR-10, pp. 9–10; scenarios p. 11; UC tables pp. 13–19. This is the available comparison baseline, provisionally pending confirmation that it is the submitted version. |
| Other requirements copies | `docs/Requirement analysis and specification.pdf`, `docs/RAAMS_Requirements_Specification.md`, `docs/Req and spec.docx` | Historical/supporting material. The last file yielded only 11 Word text nodes, so its text extraction is insufficient to establish its requirements content; no OCR or visual reconstruction was performed. |
| `PRAAMS Test Plan (2).docx` | `project-reference/PRAAMS Test Plan (2).docx` | Read the plan and TC-01–TC-15 tables. Actual Result, Successful/Failed and environment/log fields are blank. Planned evidence, not passes. |
| Older test-plan copy | `docs/PRAAMS Test Plan.docx` | Inventoried; the explicitly named `(2)` copy governs this comparison. No equivalence between copies is asserted. |
| `Senior Doc.docx` | `project-reference/Senior Doc.docx` | Read relevant requirements, design, implementation, testing and user-manual sections via Word XML. Section/table locators are used because rendered page numbers were not verified. |
| School guideline | `project-reference/Senior Project Deleverables Guideline & References+/Senior Project Deleverables Guideline & References+/Project deliverables guideline V 1.4.3.pdf` | Read all substantive guideline pages. Below, **Guideline** means this exact file; PDF-viewer page numbers are used. |
| Existing engineering narratives | `README.md`, `Documentation.MD`, `PRAAMS_Architecture_Dossier.md`, `docs/PRAAMS_Audit_Report.md`, `docs/PRAAMS_Coding_Agent_Brief.md` | Inventoried and inspected for relevant claims/locators. They are historical assertions, subordinate to current source and execution evidence. |

The audit prompt identifies the requirements as **submitted and awaiting adviser feedback**. No signed approval or completed acceptance record was established. `Senior Doc.docx` §1.5.4 calls the Test Plan adviser-approved; that assertion is unsupported by the evidence inspected. The plan's §8 approval requirement is an entry criterion, not proof it has been satisfied.

### Evidence vocabulary

- **CONFIRMED FROM SOURCE:** implementation, policy or configuration is present and was inspected. It does not imply successful deployment or execution.
- **SUPPORTED BY TEST EXECUTION:** limited to the exact local static checks or pure in-memory probes recorded in Sections 11 and 19.
- **DOCUMENTED ONLY:** a reference or historical narrative claims it; independent result evidence was not established.
- **PARTIAL:** an implementation exists but does not cover the intended behavior or boundary conditions.
- **MISSING:** no implementation/evidence was found in the relevant source inventory/search.
- **UNKNOWN / NEEDS RUNTIME VERIFICATION:** source cannot establish the property.
- **OUT OF SCOPE:** an intentionally excluded module or an inspection not performed; this does not erase an existing NFR target.

### Commands and boundaries

Executed: PowerShell `Get-ChildItem`/`Get-Content`, `rg --files` and targeted `rg -n`; read-only Git status/revision/tracked-file commands; Python `-B` in-memory DOCX XML/PDF text extraction and manifest inventory; local TypeScript no-emit/nonincremental check; ESLint without cache/fixes; seven pure source-module probes with a deny-by-default import resolver and a Supabase factory that throws if called. Exact command forms/results are in Section 19.

Initial sandboxed Git commands could not change directory outside the chat workspace. The same read-only inspection succeeded with the tool's approved filesystem access. The first PDF extraction stopped on a Windows console encoding error; it was rerun successfully with UTF-8 output. Neither failure is an application defect.

Not performed: dependency installation/update, `npm audit`, development/production server startup, `next build`, migrations, seeds, Supabase connections, external writes, UI automation, authentication attempts, real patient queries, screenshot validation, infrastructure review, full dependency vulnerability analysis, or legal assessment. Build was deliberately skipped: it writes generated output and the root layout imports Google fonts (`app/layout.tsx:2–17`); safe offline execution was not established. Installed `.next` output and older build claims are not fresh build evidence.

## 3. Technology Stack and Dependencies

All versions below were read from `package.json`, `package-lock.json`, and the corresponding installed package manifests. “Installed” means the manifest version, not runtime interoperability proved by end-to-end execution.

| Package | Declared | Locked and installed | Purpose / source |
|---|---|---|---|
| `next` | `16.3.3` | `16.3.3` | App Router, Server Components/Actions, route handlers and `proxy.ts`; `package.json:15`, `package-lock.json:5790` |
| `react`, `react-dom` | `19.2.8` | `19.2.8`, `19.2.8` | UI, `cache`, `useActionState`, `useFormStatus`; `package.json:16–17`, lock:6243,6252 |
| `@supabase/ssr` | `^0.12.5` | `0.12.5` | Cookie-aware server/browser clients; `package.json:13`, lock:1829 |
| `@supabase/supabase-js` | `^2.112.4` | `2.112.4` | Auth, Data API, privileged admin client; `package.json:14`, lock:1854 |
| `zod` | `^4.4.3` | `4.4.3` | Server input schemas; `package.json:19`, lock:7413 |
| `server-only` | `^0.0.1` | `0.0.1` | Admin-client import guard; `package.json:18`, lock:6465 |
| `tailwindcss`, `@tailwindcss/postcss` | `^4` | `4.3.3`, `4.3.3` | Utility styling and CSS theme; `package.json:22,28`, lock:2144,6898 |
| `typescript` | `^5` | `5.9.3` | Static checking; `package.json:30`, lock:7135 |
| `eslint`, `eslint-config-next` | `^9`, `16.3.3` | `9.39.5`, `16.3.3` | Next web-vitals and TS rules; `package.json:26–27`, lock:3826,3887 |
| `tsx` | `^4.23.12` | `4.23.12` | Seed runner; `package.json:29`, lock:7025 |
| `@types/node` | `^20` | `20.19.43` | Type declarations, not a Node engine guarantee; lock:2190 |
| `@types/react`, `@types/react-dom` | `^19` | `19.2.18`, `19.2.5` | React declarations; lock:2200,2210 |

There is no test-runner, charting-library or native-PDF dependency in the application manifest. Charts are custom components (`components/grouped-bars.tsx:6`, `components/dashboard/card.tsx:103`). Supabase's actual PostgreSQL/Auth server versions and production Node version are unknown.

Scripts (`package.json:5–10`): `dev = next dev`, `build = next build`, `start = next start`, `lint = eslint`, `db:seed = tsx --env-file=.env.local scripts/seed.ts`. No `test` or explicit `typecheck` script exists.

Configuration:

- `tsconfig.json:3–33`: ES2017 target, DOM/ESNext libraries, strict mode, no emit, bundler resolution, React JSX, `@/*` root alias, incremental mode normally enabled, existing `.next/types` and `.next/dev/types` included. Audit overrode incremental mode to avoid writing the existing build-info file.
- `next.config.ts:3–12`: Turbopack root pinned to repository directory; development indicator disabled. No application-specific HTTP security-header configuration is present there.
- `eslint.config.mjs:1–18`: Next core-web-vitals and TypeScript presets; generated/build paths ignored. No custom network or mutation script was found in this configuration.
- `postcss.config.mjs:1–7`, `app/globals.css:1–47,101–145`: Tailwind v4 CSS-first tokens, Poppins/Inter font variables, status/role colors, focus outlines and reduced-motion rules. No separate Tailwind config is necessary to explain the current CSS arrangement.
- `types/database.ts:1–4,20–98`: hand-written row types, not a generated database contract. Factories do not supply a generated `Database` generic and queries frequently cast `unknown`; a static pass cannot prove schema/query agreement (`lib/supabase/server.ts:13–35`).

## 4. Repository Structure

This tree expands all routes and major source groups. Section 19 lists the source files explicitly. `[id]` is a dynamic segment; `(app)` is a route group and is not part of the URL.

```text
PRAAMS/
├── AGENTS.md, CLAUDE.md                 local development guidance
├── package.json, package-lock.json      scripts and dependency graph
├── next.config.ts, tsconfig.json        framework/compiler settings
├── eslint.config.mjs, postcss.config.mjs
├── proxy.ts                            session refresh, route/idle gating
├── app/
│   ├── layout.tsx, page.tsx             root fonts/landmarks; entry redirect
│   ├── globals.css, favicon.ico
│   ├── error.tsx, not-found.tsx          retry boundary and branded 404
│   ├── login/{page.tsx,login-form.tsx}
│   ├── api/
│   │   ├── patients/search/route.ts      bounded booking lookup
│   │   └── appointments/slots/route.ts  generated availability
│   └── (app)/
│       ├── layout.tsx                   active-profile shell and patient count
│       ├── dashboard/{page,loading}.tsx
│       ├── patients/{page,loading}.tsx
│       │   ├── new/page.tsx
│       │   └── [id]/
│       │       ├── {page,loading}.tsx
│       │       ├── edit/page.tsx
│       │       └── records/new/page.tsx
│       ├── appointments/{page,loading}.tsx
│       │   ├── new/page.tsx
│       │   └── [id]/page.tsx
│       └── admin/
│           ├── staff/{page,loading}.tsx
│           │   ├── new/page.tsx
│           │   └── [id]/page.tsx
│           ├── permissions/page.tsx
│           └── reports/{page,loading}.tsx
│               └── export/route.ts
├── components/
│   ├── app-shell.tsx, shell-nav.tsx, topbar.tsx
│   ├── *-form.tsx                       React action forms
│   ├── slot-picker.tsx, patient-search-combobox.tsx
│   ├── idle-cookie-watcher.tsx
│   ├── dashboard/                       three role views and reusable cards
│   ├── schedule/                        time/month grids, mini-calendar, filters
│   └── small UI helpers                 icons, avatar, badges, toast, print,
│                                       confirmation, skeleton, skip link
├── lib/
│   ├── actions/{auth,staff,permissions,patients,appointments}.ts
│   ├── auth/session.ts                  profile, administrator, capability guards
│   ├── permissions/data.ts              catalogue and per-request grant matrix
│   ├── reports/data.ts                  report queries and CSV serializer
│   ├── supabase/{server,client,admin}.ts distinct credentials/execution contexts
│   ├── validation/{auth,staff,patient,appointments}.ts
│   └── audit.ts, constants.ts, time.ts, ui.ts
├── types/database.ts
├── supabase/migrations/                 five ordered SQL files; see Section 6
├── scripts/seed.ts                      privileged demo-data writes, not tests
├── public/{file,globe,next,vercel,window}.svg
├── docs/                               requirements, older plan/audit, brief,
│                                       analysis diagrams and diagrams.zip
├── project-reference/                  requirements PDF, named test plan,
│                                       Senior Doc and school guidelines/books
├── Chapter_2_redrawn/, Chapter_3/       report figure PNGs, untracked at start
├── PRAAMS_Figures.zip                   untracked figure archive
└── README.md, Documentation.MD,
    PRAAMS_Architecture_Dossier.md       historical engineering narratives
```

The public SVGs are scaffold assets; the visible brand mark is inline SVG and is explicitly a placeholder (`app/login/page.tsx:19–20,65–82`). Figure folders/archives are academic assets, not executable application modules. Large reference textbooks were inventoried by filename, not read as implementation evidence. No unit/integration/E2E test directory, CI workflow, Docker configuration, Supabase local `config.toml`, or hosting manifest was found in the relevant file inventory.

## 5. Architecture and Data Flow

PRAAMS is a Next.js server-rendered application with interactive Client Components and a managed Supabase backend. Pages query Supabase through a cookie-aware public-key client; the user session determines RLS. Client forms call exported `"use server"` actions. The two lookup APIs support client search/slot state; CSV is a separately authenticated route handler. The service-role client is explicitly server-only and is used for Auth account provisioning/deletion and login-security RPCs. It bypasses RLS and therefore depends on action guards (`lib/supabase/admin.ts:1–22`, `lib/actions/staff.ts:39–116,263–312`, `lib/actions/auth.ts:41–85`).

```mermaid
flowchart LR
    B[Staff browser] --> P[Next.js proxy\nAuth refresh and activity-cookie check]
    P --> R[Server pages and authenticated layout]
    B --> F[Client forms and lookup requests]
    F --> A[Server Actions or route handlers]
    R --> G[Profile and permission guards]
    A --> G
    G --> U[Cookie-aware Supabase client\npublic key plus user session]
    U --> D[Supabase Data API and PostgreSQL\nRLS, foreign keys, unique indexes]
    A --> V[Zod validation for write inputs]
    A --> C[Server-only service-role client]
    C --> H[Supabase Auth administration\nand login-throttle RPCs]
    A --> L[Separate audit insert]
    L --> U
    B -. direct Auth or Data API can be called .-> D
    B -. public Auth endpoint .-> H
```

The dashed paths are security boundaries, not implemented UI features: public client credentials and an authenticated session permit attempts outside Next.js. Absence of a direct-query UI does not make Supabase inaccessible. The browser factory `createSupabaseBrowserClient` exists but no application caller was found (`lib/supabase/client.ts:7–12`). In normal application code, reads/writes go through Next.js; database policy correctness remains necessary independently.

```mermaid
sequenceDiagram
    participant UI as Booking form
    participant SA as scheduleAppointment
    participant Guard as requirePermission
    participant DB as Supabase PostgreSQL
    participant Audit as writeAuditLog
    UI->>SA: patientId, staffId, dateTime, reason
    SA->>Guard: appointments.schedule
    Guard->>DB: profile and role grants
    Guard-->>SA: active actor or redirect
    SA->>SA: ScheduleSchema.safeParse
    SA->>DB: active professional, patient, current slot
    SA->>DB: INSERT scheduled appointment
    alt unique conflict
        DB-->>SA: 23505
        SA-->>UI: slot-taken failure state
    else insert succeeds
        DB-->>SA: appointment ID; change committed
        SA->>Audit: INSERT_APPOINTMENT
        Audit->>DB: separate INSERT audit_logs
        alt audit insert fails
            Audit-->>SA: throw; appointment remains saved
        else audit insert succeeds
            SA-->>UI: revalidate and redirect with notice
        end
    end
```

This sequence reflects `lib/actions/appointments.ts:33–127` and `lib/audit.ts:15–29`. It deliberately shows the missing transaction boundary.

`getCurrentProfile` and `getGrantedMatrix` use React `cache` with per-render/request intent (`lib/auth/session.ts:15`, `lib/permissions/data.ts:41`). There is no durable application store, query-cache library, offline queue or cross-tab session controller in the inspected source. Client state is React state/action state; list/report filters are URL search parameters. Mutation paths call `revalidatePath` on related pages, then return state or redirect. Navigation/shell capability decisions are not uniformly based on the dynamic grant matrix (`components/app-shell.tsx:34–35`, `components/shell-nav.tsx:22–28`).

Errors are usually translated to staff-facing messages. Unexpected thrown errors reach `app/error.tsx:4–31`, which exposes a digest rather than the raw exception. Many read queries ignore their `error` member and convert absent data/count to empty arrays or zero: this can disguise an outage, malformed query or permission error as “no data” (`lib/reports/data.ts:61–88,93–131`, `app/api/appointments/slots/route.ts:33–43`).

## 6. Database Schema and Supabase Security

### Migration order and actual scope

| Order | Existing migration | Objects/change |
|---|---|---|
| 1 | `supabase/migrations/20260827000000_init_praams.sql` | Two enums; profiles, patients, medical records, appointments, audit logs; five explicit lookup indexes; patient-code sequence/default; initial RLS; `auth_role`; new-auth-user trigger |
| 2 | `supabase/migrations/20260827000010_login_security.sql` | `login_throttle`; RLS with no table policies; three security-definer RPCs |
| 3 | `supabase/migrations/20260827000020_role_permissions.sql` | `role_permissions`, defaults/policies; actor/registrar FKs changed to `ON DELETE SET NULL` |
| 4 | `supabase/migrations/20260827000030_appointment_slots.sql` | Two partial unique booking indexes |
| 5 | `supabase/migrations/20260827000040_profiles_directory_rls.sql` | Additional authenticated-user read policy for entire profile rows |

These files establish intended schema, not installed database state. The initial migration creates enums/tables/policies without comprehensive `IF NOT EXISTS`; later files also create policies and replace FKs. They should not be blindly rerun against an existing database. No migrations were applied in this audit.

### Tables and columns

`uuid` primary keys default to `gen_random_uuid()` except `profiles.id`, which references Auth. Unless stated otherwise below, optional columns are nullable; non-null/default rules are described explicitly.

| Table | Columns, keys and relationships | Source |
|---|---|---|
| `profiles` | `id uuid PK -> auth.users(id) ON DELETE CASCADE`; `full_name text NOT NULL`; `email text NOT NULL UNIQUE`; `role user_role NOT NULL`; `phone text`; `status text NOT NULL DEFAULT active CHECK(active,inactive)`; `created_at timestamptz NOT NULL DEFAULT now()` | initial migration:15–23 |
| `patients` | `id uuid PK DEFAULT gen_random_uuid()`; `full_name text NOT NULL`; `date_of_birth date NOT NULL`; `gender text NOT NULL`; `phone`, `address`, `emergency_contact text`; `registered_by uuid -> profiles(id) ON DELETE SET NULL` after migration 3; `created_at timestamptz NOT NULL DEFAULT now()`; `patient_code text NOT NULL UNIQUE` with sequence default | initial:25–35,86–90; permissions migration:66–70 |
| `medical_records` | `id uuid PK`; `patient_id uuid NOT NULL -> patients(id) ON DELETE CASCADE`; `author_id uuid NOT NULL -> profiles(id)` with default restrictive delete behavior; `visit_date timestamptz NOT NULL DEFAULT now()`; `diagnosis text NOT NULL`; `notes text`; `attachment_url text` reserved; `created_at timestamptz NOT NULL DEFAULT now()` | initial:37–46 |
| `appointments` | `id uuid PK`; `patient_id uuid NOT NULL -> patients(id) ON DELETE CASCADE`; `staff_id uuid NOT NULL -> profiles(id)`; `scheduled_by uuid NOT NULL -> profiles(id)`; `date_time timestamptz NOT NULL`; `status appointment_status NOT NULL DEFAULT scheduled`; `reason text`; `created_at timestamptz NOT NULL DEFAULT now()` | initial:48–57 |
| `audit_logs` | `id uuid PK`; `user_id uuid -> profiles(id) ON DELETE SET NULL` after migration 3; `action text NOT NULL`; `target_entity text`; `target_id uuid` without a target FK; `timestamp timestamptz NOT NULL DEFAULT now()` | initial:59–66; permissions:60–64 |
| `login_throttle` | `email text PK`; `failed_attempts integer NOT NULL DEFAULT 0`; `locked_until timestamptz`; `updated_at timestamptz NOT NULL DEFAULT now()` | login security:12–17 |
| `role_permissions` | `role user_role NOT NULL`, `permission text NOT NULL`; composite PK `(role,permission)`. No DB enumeration/check of permission strings. | permissions:26–30 |

Enums are `user_role = receptionist | healthcare_professional | administrator` and `appointment_status = scheduled | completed | cancelled | no_show` (initial:10–11). No other application tables are created by the five migrations. Supabase-managed schemas/tables beyond the referenced `auth.users` were not inspected.

The database does not mirror all Zod rules: there are no shown checks for patient gender values, DOB/visit-date future bounds, clinical text lengths, valid clinical authorship, staff role/activity for booking targets, clinic hours or 30-minute alignment. SQL `text NOT NULL` does not enforce a nonempty diagnosis/name. Application validation is therefore bypassable through allowed direct writes.

### Indexes and identifiers

- Initial migration:68–73 creates unnamed B-tree indexes on `patients(full_name)`, `patients(phone)`, `appointments(date_time)`, `appointments(staff_id)`, `medical_records(patient_id)`. PK/unique constraints also provide their associated indexes. Unnamed index identifiers are not asserted without a live catalogue.
- `appointments_one_active_per_slot` on `(staff_id,date_time) WHERE status='scheduled'` and `appointments_patient_one_active_per_slot` on `(patient_id,date_time) WHERE status='scheduled'` are explicit unique indexes (slot migration:13–20). They reject concurrent exact-instant duplicates independently of prechecks. Cancelled/completed/no-show rows do not hold these keys.
- These are not interval-exclusion constraints. Because mutations accept arbitrary minutes, appointments at 09:00 and 09:07 can coexist even though the time grid depicts each as 30 minutes (`lib/validation/appointments.ts:13–19`, `components/schedule/time-grid.tsx:45–46`).
- `patient_code_seq` starts at 232 and formats codes with `'P-' || lpad(nextval(...)::text,4,'0')` (initial:86–90). UUID remains the true relational key. Codes are not protected from direct update at the DB column level. Beyond 9,999, `lpad` truncates longer text, creating a collision/registration-failure risk rather than automatically producing five digits. This is an inference from the exact default and [PostgreSQL string-function behavior](https://www.postgresql.org/docs/current/functions-string.html), not a database test performed here.
- Leading-wildcard `ILIKE '%term%'` searches do not establish that the simple B-tree indexes deliver the three-second target. Query plans and representative-volume measurements are absent (`app/(app)/patients/page.tsx:48–52`). No explicit audit-timestamp, patient-code substring, or clinician/time composite nonpartial lookup index is created beyond the listed indexes.

### Functions and trigger

| Symbol | Behavior and privilege concern | Source |
|---|---|---|
| `auth_role()` | SQL, stable, security definer, `search_path=public`; returns profile role for `auth.uid()`. Does not check active status or grants. | initial:101–104 |
| `public.handle_new_user()` | Security-definer trigger function; inserts active-by-default profile using `raw_user_meta_data.full_name` and `.role`, falling back to email local-part/receptionist. `ON CONFLICT(id) DO NOTHING`. | initial:146–163 |
| `on_auth_user_created` | After insert on `auth.users`, executes `handle_new_user`. It is not an update-metadata synchronization trigger. | initial:165–167 |
| `is_login_locked(p_email text)` | Security definer, stable, lowercases email, returns only a future lock time. | login security:24–33 |
| `register_failed_login(p_email text)` | Security definer, inserts/increments email counter; resets an expired lock counter; on 5+ attempts sets lock to now +30 minutes. No IP dimension. | login security:35–69 |
| `reset_failed_logins(p_email text)` | Security definer, deletes a throttle row for a supplied email. | login security:71–79 |

The migrations contain no explicit `REVOKE EXECUTE`/selective grants for the login RPCs. RLS on `login_throttle` does not establish RPC safety. [PostgreSQL's function security guidance](https://www.postgresql.org/docs/current/sql-createfunction.html) describes default `PUBLIC` execution and selective revocation; [Supabase's function guide](https://supabase.com/docs/guides/database/functions) likewise requires caller privileges to be restricted separately. **Inference:** absent project-specific restrictions, public RPC calls may reset another email's throttle or create lockouts. Deployed grants/exposed schemas were not queried, so public exploitability is **UNKNOWN / NEEDS RUNTIME VERIFICATION**.

### RLS policy matrix as defined in source

“Authenticated” below is the token/database role, not proof of an active clinic profile. Policy rights are additionally subject to object privileges, which were not inspected in deployment. All seven application tables have RLS enabled in the SQL.

| Table | SELECT | INSERT | UPDATE | DELETE | Exact policy evidence |
|---|---|---|---|---|---|
| `profiles` | Self/admin, plus all authenticated users after migration 5 | Administrator through `FOR ALL` | Administrator through `FOR ALL` | Administrator through `FOR ALL` | initial:107–110 `profiles_self_or_admin_select`, `profiles_admin_write`; directory:13–14 `profiles_staff_read` |
| `patients` | Any authenticated user | Receptionist/admin | Any of the three profile roles | No policy | initial:113–119 `patients_select_staff`, `patients_insert_receptionist`, `patients_update_staff` |
| `medical_records` | Any authenticated user | Healthcare professional | No policy | No policy | initial:122–126 `medrec_select_staff`, `medrec_insert_hp` |
| `appointments` | Any authenticated user; receptionist/admin also through ALL | Receptionist/admin | Receptionist/admin | Receptionist/admin | initial:129–132 `appt_select_staff`, `appt_write_receptionist` |
| `audit_logs` | Administrator | Any authenticated user | No policy | No policy | initial:135–138 `audit_insert_all`, `audit_select_admin` |
| `role_permissions` | Any authenticated user | Administrator | Administrator | Administrator | permissions:35–41 `rp_select_staff`, `rp_admin_all` |
| `login_throttle` | No table policy | No table policy | No table policy | No table policy | login security:19–22; RPC/service-role access separate |

The directory migration's comment says “display fields only,” but row policies do not restrict columns: full `profiles` rows, including email/phone/status, satisfy this read policy. The actual admin staff-management screen is still admin-only; data readability and screen access differ.

Neither clinical-record nor audit policies establish an absolute owner-proof immutable ledger. Ordinary RLS clients lack update/delete rights, which is useful. Service-role/owner operations bypass that protection; `medical_records.patient_id ON DELETE CASCADE` permits loss if a privileged parent deletion occurs; deletion of a staff actor sets existing audit `user_id` to null. These exceptions must be stated when defending FR-12.

The service-role key has a nonpublic variable name and its app factory imports `server-only` (`lib/supabase/admin.ts:1–22`). No client-component import or app-source console logging of it was found. This is source containment evidence, not a built-bundle or Git-history secret scan. The seed script independently uses the service role and must remain a synthetic-demo operation (`scripts/seed.ts:16–28`).

## 7. Authentication, Authorization, and Session Behavior

### Authentication lifecycle

`app/login/login-form.tsx:26–90` submits email/password through React `useActionState(signIn)`. It disables the submit button while pending, announces returned errors and supplies email/password autocomplete semantics. It does not invoke a client Zod parse; it imports the state type. The authoritative parse is in `lib/actions/auth.ts:24`.

`signIn` performs this chain (`lib/actions/auth.ts:17–108`):

1. Read FormData; reject invalid email/empty password through `LoginFormSchema` (`lib/validation/auth.ts:4–10`). Normalize accepted email to lowercase.
2. Query `is_login_locked` with the service-role client; RPC failure returns a generic rejection. An existing lock prevents the application Auth call and returns the unlock time formatted for Addis Ababa.
3. Call user-scoped `supabase.auth.signInWithPassword`. On Auth error, call `register_failed_login`; a fifth failure returns a lock message, otherwise return the generic incorrect-credentials message. Auth errors are counted without distinguishing wrong password from all other Auth failure reasons.
4. On success, clear the counter through `reset_failed_logins`, resolve the authenticated user, read profile status, and sign out/reject if the profile is missing or inactive.
5. Successful Auth has already set session cookies. Redirect to `/dashboard`.

**Five attempts / thirty minutes:** constants and SQL agree: 5 consecutive application failures, 30-minute email lockout (`lib/constants.ts:11–15`, login migration:45–67). The key is lowercase email, not IP, device or an immutable account ID. Nonexistent addresses can also receive throttle rows. Successful application authentication clears the row; expired locks reset the next failed counter. Reactivation clears an existing counter only when status actually changes (`lib/actions/staff.ts:229–245`), so submitting “active” for an already-active locked account is not a separate unlock feature.

This is an **application-layer throttle**, not an Auth account ban. Direct Supabase password authentication does not call these Next.js actions. Source alone does not establish project-level Auth rate limits, CAPTCHA, disabled public signup or whether direct Auth can obtain tokens while the application considers an email locked. Those checks belong in TC-02/TC-14 deployment validation.

`proxy.ts:28–54` constructs the SSR client, mirrors cookie changes and calls `getUser` for validation/refresh. Exceptions during that call make the proxy treat the user as a guest. Guests are redirected to `/login`; authenticated `/login` requests go to `/dashboard`; `/` chooses by authentication state (`proxy.ts:77–89`). The protected app layout then checks for an active profile (`app/(app)/layout.tsx:19–22`). The proxy itself does not read profile status. An authenticated inactive profile may therefore bounce between dashboard/layout and login/proxy; runtime confirmation is needed. Direct Data API access remains governed by RLS, which does not check activity.

`signOut` calls Supabase Auth signout and redirects; it does not write an application audit entry (`lib/actions/auth.ts:112–115`). Neither sign-in nor signout explicitly clears the custom activity cookie in these actions. Session refresh and remote session-revocation semantics were not tested.

### Inactivity behavior and weaknesses

The declared timeout is 30 minutes (`lib/constants.ts:13–18`). `IdleCookieWatcher` is mounted in the root layout on public and protected screens. It writes `praams_last_active` on mount and on pointerdown, pointermove, keydown, wheel and focus, at most once every 15 seconds. The cookie has path `/`, SameSite Lax, and a 60-minute max-age; it is intentionally accessible to client JavaScript (`components/idle-cookie-watcher.tsx:12–38`, `app/layout.tsx:31–34`).

The proxy checks the timestamp **only on a protected request**, and only when it is finite and greater than zero. A stale valid value triggers Auth signout, clears `sb-` cookies and the activity cookie, and redirects with `reason=idle` (`proxy.ts:58–74`). There is no client countdown or timer that terminates an untouched open page.

Source-supported bypasses/edge cases: deleting the cookie, letting its 60-minute lifetime expire, sending an invalid/zero/future value, or activity/focus updating it before the next request can avoid the stale check. Client interaction after a long idle period may refresh the timestamp instead of forcing login. The custom cookie is not authoritative server session state. TC-15 must include these cases; “automatically logs out after 30 minutes” overstates the implementation.

### Default rights: UI, server and RLS separately

R = Receptionist; H = Healthcare Professional; A = Administrator. “Default” comes from migration 3:44–55, plus the fixed `staff.manage` rule (`lib/permissions/data.ts:54–67`), not from the uninspected live grant table.

| Feature | Default UI R / H / A | Server enforcement | Underlying RLS ceiling / difference |
|---|---|---|---|
| Dashboard, Patients, Appointments navigation | Yes / Yes / Yes | Authenticated active layout; dashboard/calendar repeat active check | Broad authenticated reads; H dashboard scopes queries to own appointments, calendar does not. |
| Patient details and medical history | Yes / Yes / Yes | Profile/layout; no separate clinical-read capability | Any authenticated token can select patients/clinical entries. Intended breadth needs baseline confirmation. |
| Register patient | Yes / No / Yes | `requirePermission('patients.create')` on page/action | R/A insert; granting to H can expose a form but RLS still rejects insertion. |
| Edit demographics | Yes / Yes / Yes | `patients.edit` page/action | All three profile roles can update directly even if capability was revoked. |
| Add medical entry | No / Yes / No | `records.add` page/action | H only; enabling for R/A cannot override DB. No author-self check at DB. |
| Book/reschedule/cancel | Yes / No / Yes | `appointments.schedule` page/action | R/A ALL, including direct DELETE; capability revocation is not checked by policy. |
| Staff lifecycle screens/actions | No / No / Yes | Active administrator, not toggleable | Administrator profile ALL; application self/last-admin guards are not SQL constraints. |
| Permission configuration | No / No / Yes | Active administrator | Administrator role-permission ALL, no active-status check. |
| Report screen | No / No / Yes | `requireAdministrator`, **not** `reports.generate` | R/H can read patients/appointments directly; only A can read audit rows. |
| CSV export | No / No / Yes | Explicit active profile + administrator checks | Same report queries as screen; capability toggle is not consulted. |
| Slot and patient-lookup APIs | Normally called from booking UI | Any active profile; no scheduling capability required | Bounded data through broad read policies. |
| Read audit trail | No / No / dashboard/report | Administrator paths | A SELECT; ordinary users have no SELECT policy. |
| Update/delete clinical or audit row | No / No / No | No app action | No ordinary RLS policy; privileged bypass/cascades are exceptions. |

Evidence: `components/shell-nav.tsx:22–28`; patient pages: `app/(app)/patients/page.tsx:33–38`, `app/(app)/patients/[id]/page.tsx:46–90`, `app/(app)/patients/new/page.tsx:10–11`, `app/(app)/patients/[id]/edit/page.tsx:18–24`, `app/(app)/patients/[id]/records/new/page.tsx:18–24`; guards `lib/auth/session.ts:36–60`; report page/export: `app/(app)/admin/reports/page.tsx:26`, `app/(app)/admin/reports/export/route.ts:11–16`; API guards `app/api/patients/search/route.ts:10–14`, `app/api/appointments/slots/route.ts:12–16`; SQL policy matrix in Section 6.

**Dynamic grants:** five catalogue entries are toggleable: `patients.create`, `patients.edit`, `records.add`, `appointments.schedule`, `reports.generate`. `toggleRolePermission` checks the catalogue then upserts/deletes a grant and audits it (`lib/actions/permissions.ts:12–62`). It offers all combinations, including ones the DB ceiling cannot support. A grant cannot widen the restrictive write policies; a revoked grant also cannot narrow direct database rights unless RLS consults it. In particular, `reports.generate` is currently ineffective: report page/export use fixed administrator checks, and shell navigation is role-based. The claim that every toggle applies across all screens/actions is false (`app/(app)/admin/permissions/page.tsx:91–93`).

**Provisioning/password management:** administrators create email-confirmed Auth users with initial passwords, then upsert profiles (`lib/actions/staff.ts:80–113`). There is no password-reset/change route, recovery callback or `resetPasswordForEmail`/`updateUser` workflow in the source search. Existing staff email is read-only in the edit UI and excluded from the update schema (`components/staff-account-form.tsx:93–118`, `lib/validation/staff.ts:38–42`). A secure recovery/temporary-password change process is an operational gap, not an additional FR explicitly present in the available baseline.

## 8. Implemented Features and Actual Behavior

### Route and screen inventory

| URL | Operational source and actual content | States and caveats |
|---|---|---|
| `/` | `app/page.tsx:8–9`, `proxy.ts:85–89`: redirect entry | No Phase-0 foundation screen, despite stale README startup wording. |
| `/login` | `app/login/page.tsx:22–110`, `app/login/login-form.tsx:26–90`: staff login, idle notice, lock/error feedback | Pending state; no reset link/self-registration UI; brand placeholder. |
| `/dashboard` | `app/(app)/dashboard/page.tsx:105–360`: role-specific live queries and presentation components | Six recent admin audit events; role metrics and limits below; not a static demo dashboard. |
| `/patients` | `app/(app)/patients/page.tsx:17–84`: browse and search, live total/month counts | Browse is 20/page; search separately capped and not paginated; empty results present. |
| `/patients/new` | `app/(app)/patients/new/page.tsx:10–30` -> `PatientForm` | Explicitly tells user duplicates are flagged after saving; source conflicts with reference pre-save review. |
| `/patients/[id]` | `app/(app)/patients/[id]/page.tsx:46–91,178–305`: demographics, optional actions, duplicate links, history | Missing target -> 404; empty history; no audit-read event; all active roles can view history. |
| `/patients/[id]/edit` | `app/(app)/patients/[id]/edit/page.tsx:18–55` -> prefilled `PatientForm` | Capability gate; returns saved state; no patient deletion action. |
| `/patients/[id]/records/new` | `app/(app)/patients/[id]/records/new/page.tsx:18–45` -> `RecordForm` | Permanent-entry warning; date/diagnosis/notes; no attachment controls. |
| `/appointments` | `app/(app)/appointments/page.tsx:80–174,220–350` | Day/week/month (week default), date navigation, active-H filter and status filter; no completion/no-show mutation. |
| `/appointments/new` | `app/(app)/appointments/new/page.tsx:15–58` -> booking form | Active-H list; optional patient preselection; patient search then slot selection. |
| `/appointments/[id]` | `app/(app)/appointments/[id]/page.tsx:34–59,95–184` | Joined patient/professional/booker; reschedule/cancel only when capability and scheduled; terminal read-only view. |
| `/admin/staff` | `app/(app)/admin/staff/page.tsx:44–50,93–160` | Staff table, create/edit/status/delete actions, notices and confirmations; no pagination. |
| `/admin/staff/new` | `app/(app)/admin/staff/new/page.tsx:10–29` | Initial password and three-role selector; immediate confirmed-account provisioning. |
| `/admin/staff/[id]` | `app/(app)/admin/staff/[id]/page.tsx:20–54,73–83` | Prefilled details; self/history/last-admin protection explanation; no email/password change. |
| `/admin/permissions` | `app/(app)/admin/permissions/page.tsx:27–93` | Three role cards, five per-role grant toggles and fixed staff-management label. |
| `/admin/reports` | `app/(app)/admin/reports/page.tsx:26–41,53–55,102–160` | Type/range, summary chips, table, truncation warning, empty/invalid-range states, CSV and print. |

The three HTTP handlers are catalogued separately in Section 9. The app shell has a desktop sidebar, compact horizontal navigation on smaller viewports, a patient search, identity chip, registered-patient count and logout (`components/app-shell.tsx:34–124`, `components/shell-nav.tsx:43–59`, `components/topbar.tsx:55–98`). **Logout is in the sidebar/brand area, not the top bar**. The bell links to appointments with a decorative dot, not a notification inbox or unread-count service (`components/topbar.tsx:69–80`).

### Patient registration, duplicate checks and updates

Call chain: `/patients/new` -> `PatientForm` -> `createPatient` -> capability guard -> `PatientFieldsSchema` -> duplicate queries -> patient insert -> `INSERT_PATIENT` -> list invalidation/detail redirect -> duplicate banner. Exact source: `components/patient-form.tsx:39–55`, `lib/actions/patients.ts:34–115`, `app/(app)/patients/[id]/page.tsx:71–83,209–238`.

Required server fields: full name trimmed to 3–100 characters, a parseable nonfuture date of birth, gender male/female/other. Phone is optional, with a permissive 7–20-character regex; address max 200 and emergency contact max 120 are optional (`lib/validation/patient.ts:8–42`). A local probe confirmed a punctuation-only phone string is accepted; the regex validates allowed characters/length rather than actual digits. JavaScript date parsing is not strict calendar-date validation.

The duplicate scan matches case-insensitive full name **and** exact phone or DOB, with up to five results from each query and deduplication of IDs. `%_,()` are removed from the name before the match. It is not fuzzy matching or normalized telephone matching. Query errors are not surfaced. The scan precedes insertion but the operator sees no intermediate review/confirm stage: the action always inserts on a successful validation/database path, then includes duplicate IDs in the URL. Concurrent duplicate registrations remain possible; no name/phone/DOB uniqueness constraint exists. This should be fixed as UC-04/TC-05 behavior, without imposing an unjustified hard unique-person rule.

Browse queries use `range` with 20 rows and an exact count. Searches independently fetch up to 30 name matches, 30 phone matches and 10 exact display-code matches, merge by UUID and sort by name; search does not use the browse pagination/count. Searching underlying UUID is not implemented as a separate search mode (`app/(app)/patients/page.tsx:46–84`). The booking combobox accepts two sanitized characters, debounces 250 ms and requests at most eight identifying-field matches (`components/patient-search-combobox.tsx:40–71`, `app/api/patients/search/route.ts:16–31`). Its error flag is stored but not separately rendered; some failures can appear as no matches.

Updates use the same demographic schema, validate the UUID, check target existence, update via RLS, then write `UPDATE_PATIENT` and return `saved` (`lib/actions/patients.ts:121–187`). There is no application patient-delete, merge or archived-patient workflow. The duplicate banner's suggestion to contact the desk for a merge is not evidence of implemented merging (`app/(app)/patients/[id]/page.tsx:234–236`). Update results are not protected by a version column/optimistic concurrency check, so concurrent demographic edits can overwrite each other.

### Clinical entries and history

Call chain: patient page -> `/records/new` -> `RecordForm` -> `addMedicalRecord` -> `records.add` guard -> UUID/schema -> patient exists -> insert authenticated actor as author -> `INSERT_MEDICAL_RECORD` -> detail redirect (`components/record-form.tsx:24–35`, `lib/actions/patients.ts:191–251`). Server rules require a parseable nonfuture visit time, 3–200-character diagnosis, optional notes up to 2,000 (`lib/validation/patient.ts:58–77`).

History selects visit date, diagnosis, notes and author name, ordered newest visit first (`app/(app)/patients/[id]/page.tsx:85–91,270–299`). It has no application pagination or explicit maximum; “complete history” depends on the Data API row limit and successful queries, which were not inspected live. All roles reaching patient detail receive this clinical query, not just H. No patient-read or history-read audit is issued.

There are no update/delete actions for clinical entries. Corrections can only be represented by an additional ordinary entry; no correction-to-original relationship, correction reason field or dedicated amendment workflow exists. `attachment_url` is reserved in SQL/types, but there is no upload/storage integration or attachment display in this query/UI (initial migration:44, `types/database.ts:57`). Do not advertise clinical attachments.

**Clinical time risk:** the form submits a timezone-free `datetime-local` value based on local getters; the action parses it using `new Date(value).toISOString()`. A server and browser in different zones can store the wrong instant or reject the browser's current visit time as future. Some history/date formatters also omit an explicit timezone (`components/record-form.tsx:27–31,54–59`, `lib/actions/patients.ts:233`, `app/(app)/patients/[id]/page.tsx:17–21`). Scheduling's explicit EAT offsets do not solve clinical-entry input.

### Appointment booking, rescheduling and cancellation

Call chain: booking page's active-H query -> `AppointmentBookingForm`/patient combobox -> `SlotPicker` GET slots -> hidden timestamp -> `scheduleAppointment` -> permission/schema -> active professional + patient checks -> exact staff-slot precheck -> insert -> unique-conflict mapping -> audit -> calendar redirect (`app/(app)/appointments/new/page.tsx:20–38`, `components/appointment-booking-form.tsx:25–28,44–47,60–117`, `lib/actions/appointments.ts:33–127`).

Slot generation is one common clinic schedule, not individual clinician rosters: Monday–Saturday, 09:00–17:00 EAT, 30-minute starts through 16:30, Sunday closed (`lib/constants.ts:21–52`). Safe probes confirmed 16 Monday slots and zero Sunday slots. The API marks scheduled professional bookings and elapsed instants unavailable. It does not consider selected-patient conflicts, vacations, specialties or per-professional working hours; the database patient index catches exact patient conflicts on write (`app/api/appointments/slots/route.ts:18–55`). These additional roster concepts are not automatically new project requirements.

`SlotPicker` fetches when parameters change, with stale-response handling and loading/error/closed/no-free-slot states; there is no polling or Realtime subscription (`components/slot-picker.tsx:40–77,79–118`). “Live slots” means lookup on parameter changes, not continuous refresh. A conflict action returns a message but does not force a same-parameters refresh; the operator may need to change the date/professional to reload.

The write schema accepts any parseable time later than `Date.now()-60 seconds`; it does not confirm membership in generated slots, enforce zero seconds, EAT wall-clock hours or Sunday closure. The pure probe accepted a future Sunday 03:07 booking timestamp. SQL has no corresponding checks. This creates both clinic-rule and overlapping-visit gaps even though identical timestamps are unique.

Rescheduling checks the existing appointment is scheduled, prechecks staff conflict excluding itself, and updates time/reason while preserving patient/staff/booker (`lib/actions/appointments.ts:133–206`). It does **not** recheck whether the assigned professional is still active/H. Cancellation validates/existence-checks, requires scheduled status then updates it to cancelled (`lib/actions/appointments.ts:210–238`). Both read status before a separate update that filters only by ID; neither uses `WHERE status='scheduled'` on the mutation. Races can therefore change a row after its terminal-state check. Unique indexes still protect exact scheduled keys. A single update is atomic; the read-check-update-audit workflow is not one transaction.

`completed` and `no_show` are real enum/display/report values and the seed contains completed rows, but no application action/control to mark either status was found (`types/database.ts:12–16`, `scripts/seed.ts:257–278`, action exports in `lib/actions/appointments.ts`). Treat outcome counts as reflecting stored status, not a complete clinical appointment-completion workflow.

The calendar is genuinely day/week/month, defaults to week, uses explicit EAT date bounds, filters active professionals/statuses, and displays all matching clinic appointments unless a staff filter is chosen. H dashboard isolation does not imply H calendar isolation (`app/(app)/appointments/page.tsx:85–132`). “Service” is a label for status filters, not a clinical-service catalogue (`components/schedule/side-panel.tsx:30–33,128–151`). The now-line is computed during server render, not animated by a clock timer (`app/(app)/appointments/page.tsx:140–151`).

Additional UI defects supported by source: deselecting the last status produces an empty parameter that `urlFor` drops, so it reverts to all statuses; month-to-day links discard filters; mini-calendar month browsing does not fetch fresh dot data (`components/schedule/side-panel.tsx:19–27`, `app/(app)/appointments/page.tsx:60–66,221–233`, `components/schedule/month-grid.tsx:62–63,97–99`, `components/schedule/mini-calendar.tsx:29–45,54–59`). These are P2 usability issues.

### Reports, exports and metrics

`buildReport` supports exactly three types (`lib/reports/data.ts:11–18,56–174`):

| Type | Filter basis and output | Important limit |
|---|---|---|
| `registrations` | Patient `created_at` within EAT bounds; code/name/DOB/gender/phone/registration date/registrar | Latest 500 rows; exact overall registration count when query succeeds. |
| `appointments` | Appointment `date_time` within bounds; date/time/patient/code/professional/status/reason | Latest 500; total uses full exact count, status totals reduce fetched rows only. |
| `staff-activity` | Audit `timestamp`; timestamp/staff/action/entity/target UUID | Latest 500; overall total versus top-five name-grouped counts from fetched rows; identical names merge. Not attendance or a staff productivity assessment. |

Range validation checks format and lexical ordering, not calendar validity. End bounds are `23:59:59`, so fractional timestamps after that instant in the last second are excluded (`lib/reports/data.ts:36–51`). Some report `Intl.DateTimeFormat` instances omit `timeZone`; results depend on server timezone despite EAT filter bounds (`lib/reports/data.ts:43–44,115–117,159`). Query errors are discarded; empty reports may conceal failures.

Screen and export both call this builder. CSV uses comma/quote/LF escaping and CRLF rows. It does not neutralize spreadsheet formula prefixes and does not include a truncation marker or separate overall summaries (`lib/reports/data.ts:176–180`, export:28–35). A pure probe confirmed `=1+1` remains an unescaped formula cell. Exported patient/staff input should therefore be treated as untrusted by spreadsheet applications.

Printing calls `window.print()`; “Save as PDF” is the browser print destination. There is no native PDF endpoint/package or PDF bytes generator (`components/print-button.tsx:3–12`, report page:111–118, `package.json:12–30`). Table overflow/print styles exist, but no printed-page visual QA occurred in this audit.

### Dashboards: real queries with bounded/inferred analytics

`app/(app)/dashboard/page.tsx:105–360` supplies all three dashboards. Common status/outcome figures cover the last 30 date keys; weekly bars cover the trailing seven days. Appointment arrays are capped at 2,000; truncation is not shown. “Booked” bars count all retrieved appointment statuses, not only `scheduled` (`app/(app)/dashboard/page.tsx:81–94,118–148`).

- A: exact patients/today appointments/active staff/recent audit count; recent six audit rows; top six clinicians by today's bookings; weekly bars and 30-day outcomes. “Staff on duty” is inferred from appointments, includes any status in that query, and is not an attendance system (`app/(app)/dashboard/page.tsx:151–224`; `components/dashboard/admin-dashboard.tsx:50–63,78–119`).
- R: today's joined appointments capped at 200, first eight displayed; upcoming scheduled count from today through day +7 inclusive; registrations in trailing seven days, latest five patients; total patients and clinic-wide status distribution. The “next 7 days” interval includes eight calendar dates if today and day +7 are both counted (`app/(app)/dashboard/page.tsx:228–305`).
- H: own appointments for today capped at 100, first eight displayed; own completed appointments since Monday; authored entries with visit date from the last-30-day start; own weekly/outcome series. “Patients seen” counts completed appointments, not distinct patient IDs (`app/(app)/dashboard/page.tsx:310–359`; `components/dashboard/hp-dashboard.tsx:51–55`).

No hardcoded patient metrics were found in these query paths. Seeded historical rows can make genuine queries display demonstration figures; that is different from mock UI arrays. Placeholder branding, a decorative notification dot, static clinic hours and derived labels must not be presented as operational integrations.

### Validation, feedback, accessibility and responsive behavior

Forms use server action state, pending buttons and alert/status messages. Most forms set `noValidate` and import schema **types**, so the claim that all forms execute the same client/server Zod validation is inaccurate (`components/patient-form.tsx:5–6,48–54`, `components/staff-account-form.tsx:5–6,50–56`, `components/record-form.tsx:25–34`). Server validation is present. Native date selectors and disabled slot controls are convenience constraints, not authorization.

Loading files exist for dashboard, patients, patient detail, appointments, staff and reports; skeletons use hidden decorative shapes with loading announcements (`components/skeleton.tsx:1–29`, each listed route `loading.tsx`). The root provides `SkipLink`, English `lang`, and main-content targets; charts have descriptive accessible text, status is represented by text as well as colors, and reduced motion is supported (`components/skip-link.tsx:4–11`, `components/grouped-bars.tsx:26–30`, `components/dashboard/card.tsx:116–144`, `app/globals.css:101–145`). Keyboard/screen-reader usability has not been tested. The patient selector lacks a full combobox/listbox keyboard interaction model in source.

Responsive code supplies horizontally scrollable weekly grids (minimum 840px), staff/report tables (720px), mobile navigation and reordered schedule filters (`components/schedule/time-grid.tsx:93–99`, `app/(app)/admin/reports/page.tsx:150–154`, `components/schedule/side-panel.tsx:55`). CSS structure is **CONFIRMED FROM SOURCE**; actual phone/tablet/browser rendering and usability are **UNKNOWN / NEEDS RUNTIME VERIFICATION**. Toasts disappear after five seconds and can be dismissed; they are transient feedback, not a stored notifications subsystem (`components/toast.tsx:18–28,43–49`).

## 9. API Routes, Server Actions, Services and Validation

### HTTP routes

| Method/path and source | Input and validation | Authentication/authorization | Output, tables and failure behavior |
|---|---|---|---|
| GET `/api/patients/search`; `app/api/patients/search/route.ts:10–31` | `q`, trim/remove `%_,()`; fewer than 2 characters -> empty; no explicit max length | Active profile; no specific capability | Up to 8 `id/full_name/patient_code/phone`, ordered by name; `patients`; 401 handler response; query failures become empty results. |
| GET `/api/appointments/slots`; `app/api/appointments/slots/route.ts:12–56` | `staff` loose 36-character hex/hyphen regex; date shape; past date -> empty | Active profile; no staff-target role/activity lookup or capability check | Generated slots with ISO/label/available and `closed`; `appointments`; 400 malformed, 401 profile failure; DB errors treated like no bookings. |
| GET `/admin/reports/export`; `app/(app)/admin/reports/export/route.ts:10–37` | known `type`, date-shape strings, `from<=to` | Active profile and fixed administrator; no `reports.generate` | CSV attachment; tables depend on report type; 401/403/400 from handler; no explicit no-store/truncation header. |

Guest requests may be redirected by `proxy.ts:77–79` before the handler's JSON 401 is reached. Route-handler authentication is explicit; the presence of an `(app)` layout is not relied on to protect exports.

### Server action reference

All are exported from `"use server"` files. State-based actions accept previous state + FormData; inline actions accept FormData; signout has no inputs.

| Action and source | Inputs / server validation | Gate and persistence | Response/errors / audit |
|---|---|---|---|
| `signIn`, `lib/actions/auth.ts:17–108` | email/password; LoginFormSchema | Public action; service-role throttle RPCs, Auth password request, profile status | field-error/rejected/locked state or dashboard redirect; no application audit |
| `signOut`, same:112–115 | none | Current SSR Auth context | Auth signout then login redirect; result not checked; no audit |
| `createStaff`, `lib/actions/staff.ts:39–116` | name/email/phone/role/initial password; StaffCreateSchema | Active A; duplicate profile query, service-role Auth create, privileged profile upsert | field errors, duplicate/generic/partially-created messages or staff-list redirect; `CREATE_STAFF` |
| `updateStaff`, same:121–189 | UUID, name/phone/role; StaffUpdateSchema; own-role change refused | Active A; target exists; RLS profile update | failed/field-error/saved; `UPDATE_STAFF`; does not change Auth email/password/metadata |
| `toggleStaffStatus`, same:193–254 | UUID, active/inactive enum; own deactivation and last-admin guard | Active A; profile status update; reset lock RPC on changed reactivation | notice redirects; `DEACTIVATE_STAFF`/`REACTIVATE_STAFF` only on status change; Auth user is not banned/revoked |
| `deleteStaff`, same:263–312 | UUID; self/history/appointment/last-admin guards | Active A; audit first, privileged Auth delete -> profile cascade; throttle reset | notice redirects; `DELETE_STAFF` can exist even if subsequent Auth deletion fails |
| `toggleRolePermission`, `lib/actions/permissions.ts:23–62` | role enum, enable true/false, catalogue allow-list | Active A; role_permissions upsert/delete | notice redirects; `UPDATE_ROLE_PERMISSION role=... permission=... enabled=...` with null target UUID |
| `createPatient`, `lib/actions/patients.ts:34–115` | demographic fields; PatientFieldsSchema | `patients.create`; duplicate queries; RLS patient insert | errors or detail redirect with duplicate IDs; `INSERT_PATIENT` |
| `updatePatient`, same:121–187 | UUID + demographics; PatientFieldsSchema | `patients.edit`; target exists; RLS update | errors/saved; `UPDATE_PATIENT` |
| `addMedicalRecord`, same:191–251 | patient UUID, visitDate/diagnosis/notes; MedicalRecordSchema | `records.add`; patient exists; RLS medical-record insert | errors/detail redirect; `INSERT_MEDICAL_RECORD` |
| `scheduleAppointment`, `lib/actions/appointments.ts:33–127` | patient/staff UUID, future-ish timestamp, optional reason <=200; ScheduleSchema | `appointments.schedule`; active H, patient, staff-slot checks; RLS insert | errors/23505 slot-taken/calendar redirect; `INSERT_APPOINTMENT` |
| `rescheduleAppointment`, same:133–206 | appointment UUID, timestamp, reason; RescheduleSchema | same capability; scheduled-row check; clash check; update by ID | errors/23505/calendar redirect; `RESCHEDULE_APPOINTMENT` |
| `cancelAppointment`, same:210–238 | appointment UUID | same capability; scheduled-row check; status update by ID | notices/calendar redirect; `CANCEL_APPOINTMENT` |

The staff creation password policy is >=8 characters, at least one letter/number/symbol, then `.trim()` (`lib/validation/staff.ts:27–35`). A pure probe showed an eight-character input with trailing whitespace can pass and become a three-character value after trim; Supabase may subsequently reject it under platform policy. Several `createStaff` failure states return `rawValues`, including the initial password, to the invoking client (`lib/actions/staff.ts:45–58,72–90,105–109`). That is avoidable secret propagation, even though the form does not visibly refill the password.

Shared services: profile/role guards in `lib/auth/session.ts:15–60`; grant catalogue/matrix in `lib/permissions/data.ts:16–67`; `buildReport`, `validRange`, `isReportType`, `toCsv` in `lib/reports/data.ts:46–180`; audit writer in `lib/audit.ts:15–29`; EAT/calendar helpers in `lib/constants.ts:35–52` and `lib/time.ts:4–61`. `lib/ui.ts` exports theme class strings but source import search found no consumers; inline duplicate class strings remain. There is no separate REST write API, ORM layer, file-storage service, background worker or realtime subscription in the inspected application.

## 10. Requirements Traceability (FR-01–FR-19, NFR-01–NFR-10)

**Baseline rule for every row:** intended behavior follows the available `project-reference/Requirement analysis and specification.pdf`, Tables 1–2, PDF pp. 8–10. **NOT VERIFIED AGAINST ORIGINAL DOCUMENT:** the named submitted `PRAAMS_Software_Requirements_Specification.docx` is absent, so version identity remains provisional. Exact FR-12/NFR-10 wording below follows the readable PDF, not the altered Senior Doc or the condensed audit checklist. “TC planned” does not mean executed. Priority refers to the next action, not a claim that all ordinary happy paths are broken.

### Functional requirements

| ID | Intended behavior | Implementation status | Source evidence | Tests/evidence | Discrepancy / edge case | Action needed | Priority |
|---|---|---|---|---|---|---|---|
| FR-01 | A creates, updates, deactivates, deletes staff accounts | PARTIAL; lifecycle present | `lib/actions/staff.ts:39–312`; `lib/validation/staff.ts:27–44` | TC-03 planned; no lifecycle run | Account/profile/audit not atomic; inactive tokens retain DB rights; direct admin profile writes bypass action guards | Enforce deactivation at DB/Auth boundary, test rollback/deletion/self/last-admin cases | P0 |
| FR-02 | Authenticate staff by email/password | CONFIRMED FROM SOURCE; runtime unverified | `lib/actions/auth.ts:17–108`; login migration:24–79 | TC-01/02 planned | Custom lockout only on app path; RPC exposure/settings unknown | Verify direct Auth and RPC privileges as well as UI login | P0 |
| FR-03 | Only role-allowed functions and information | PARTIAL | `lib/auth/session.ts:36–60`; initial migration:107–138 | TC-14 planned; static checks only | Activity/capability not in RLS; broad reads, forgeable attribution, conditional signup escalation | Define approved matrix; enforce and negatively test UI/action/Data API | P0 |
| FR-04 | A configures/manages role permissions | PARTIAL | `lib/actions/permissions.ts:23–62`; `lib/permissions/data.ts:16–67` | TC-04 planned | Report grant ignored; revocation not effective on direct DB calls; impossible grants offered | Align guards, UI and DB; reject unsupported grants and test all combinations | P0 |
| FR-05 | Automatic session termination after defined inactivity | PARTIAL | `proxy.ts:58–74`; `components/idle-cookie-watcher.tsx:16–38` | TC-15 planned | No open-page timer; missing/expired/future cookie or renewed activity bypasses stale check | Authoritative expiry and tests across focus, tabs, missing cookies and direct actions | P1 |
| FR-06 | R registers demographics/contact information | CONFIRMED FROM SOURCE; security/reliability gaps | `lib/actions/patients.ts:34–115`; patient schema:18–42 | TC-05 planned; P06 validation probe | Contact fields optional; malformed phone accepted; retry after audit failure can duplicate | Improve validation, atomic logging and run registration tests | P1 |
| FR-07 | Check potential duplicates during registration | PARTIAL | `lib/actions/patients.ts:61–115`; detail page:215–238 | TC-05 step 3 planned | Scan before insert, warning after save; violates UC-04 alternative pre-creation review | Add review/confirm before insert or obtain documented baseline change | P1 |
| FR-08 | Authorized patient-information updates | PARTIAL | `lib/actions/patients.ts:121–187`; initial migration:117–118 | TC-06 planned | Revoked capability ineffective at DB; no concurrency/version protection; separate audit | Enforce permissions and durable audit; test invalid/missing/concurrent targets | P0 |
| FR-09 | Retrieve by name, patient ID or phone | CONFIRMED FROM SOURCE; bounded search | `app/(app)/patients/page.tsx:46–84`; search API:16–31 | TC-07 planned; no performance timing | Search caps hidden; browse-only pagination; display code, not UUID search | Test all identifiers; expose limits, measure retrieval | P1 |
| FR-10 | H adds medical entries | PARTIAL | `lib/actions/patients.ts:191–251`; initial migration:124–125 | TC-08 planned | Timezone-free visit input; DB can accept forged author; audit separate | Bind author, normalize EAT input, transact audit | P0 |
| FR-11 | H views complete history | PARTIAL / needs runtime verification | `app/(app)/patients/[id]/page.tsx:85–91,270–299` | TC-09 planned | No explicit pagination; deployment row cap may truncate; query errors hidden; broader role reads | Verify full-history retrieval and approved clinical-read scope | P1 |
| FR-12 | Permanent, non-editable audit log of changes to a patient's medical record | PARTIAL | initial migration:37–46,124–138; `lib/audit.ts:15–29`; patient action:248 | TC-08 partly planned; no tamper/atomicity test | Insert-only entries are not alone a trustworthy change log; forged audits/actors, nontransactional log, privileged cascades | Preserve original requirement; authenticated provenance and atomic durable audit; document privilege exceptions | P0 |
| FR-13 | R books patient with available H | PARTIAL | `lib/actions/appointments.ts:33–127` | TC-10 planned; P03 probe | Arbitrary future time accepted; no clinician roster beyond common clinic hours | Enforce generated slot rules in action and DB | P0 |
| FR-14 | Display available slots per H | CONFIRMED FROM SOURCE; PARTIAL error/freshness handling | `app/api/appointments/slots/route.ts:12–56`; `components/slot-picker.tsx:47–118` | TC-10 planned; P01/P02 generator probes | DB error treated as free slots; no patient filtering/automatic refresh | Fail closed on availability errors; refresh after conflict | P1 |
| FR-15 | Prevent same-slot double booking | CONFIRMED FROM SOURCE for identical scheduled instants; integration unverified | slot migration:13–20; booking action:89–115 | TC-10 planned; no concurrent DB run | Exact-instants only; arbitrary starts allow overlapping 30-minute visits | Preserve both indexes, enforce alignment, run simultaneous insert tests | P0 |
| FR-16 | R reschedules/cancels | PARTIAL | `lib/actions/appointments.ts:133–238` | TC-11 planned | Check/update race; H activity not rechecked; audit separate | Conditional update/transaction and race/failure tests | P0 |
| FR-17 | R/H appointment calendar | CONFIRMED FROM SOURCE; runtime unverified | appointment page:80–174,220–350; schedule components | TC-12 planned | Query cap unknown, date validation weak, filters lose state; H sees clinic-wide by default | Test three views/ranges/roles and paging limits | P1 |
| FR-18 | A date-filtered patient/appointment/staff reports | PARTIAL | `lib/reports/data.ts:56–174`; report page:26–40 | TC-13 planned; P04 probe | Mixed full-count/subset totals; timezone/error/date issues | Compute full-range aggregates, explicit errors/EAT dates | P1 |
| FR-19 | View on-screen, print, export PDF or CSV | CONFIRMED FROM SOURCE via screen/print/CSV; export safety PARTIAL | report page:102–160; export route:28–35; print button:8; CSV:177–180 | TC-13 planned; P05 formula probe | No native PDF required by “or”; CSV cap silent, formulas unneutralized; printing untested | Retain accurate wording, secure CSV, disclose exported cap and test output | P1 |

In this table, “initial migration,” “login migration” and “slot migration” mean the exact filenames in Section 6; full source citations for each underlying constraint/policy appear there.

### Non-functional requirements

| ID | Intended behavior | Implementation status | Source evidence | Tests/evidence | Discrepancy / edge case | Action needed | Priority |
|---|---|---|---|---|---|---|---|
| NFR-01 | Retrieve/display patient record within 3 seconds under normal network conditions | UNKNOWN / NEEDS RUNTIME VERIFICATION | initial migration:68–73; patient list:46–84; detail:53–90 | TC-05 step 4/TC-07 step 5 and plan §7.3 planned; no timings | Index presence and small demo data are not measurement | Measure browser-visible elapsed time against agreed synthetic volumes/network and retain runs | P1 |
| NFR-02 | Sensitive data encrypted in transit and at rest | UNKNOWN / NEEDS INFRASTRUCTURE REVIEW | clients use environment URL; `lib/supabase/server.ts:16–18`; no application encryption layer | Plan NFR review planned; no host review | TLS settings, URLs/certificates, at-rest backups and logs unverified | Record actual platform/host controls and retention configuration | P0 before real data |
| NFR-03 | Strong one-way password hashes; plaintext never stored/logged | PARTIAL; app delegates Auth, repository demo credentials violate blanket claim | `lib/actions/auth.ts:58–60`; initial schema:15–23; `scripts/seed.ts:30–51,282–288`; `README.md:58–64` | Static review; P07 password-trim probe | Seed/README retain plaintext demo credentials and seed prints them; createStaff returns password in error state; platform hashing not inspected | Remove literal/logging exposure, rotate any reused credentials, verify managed Auth configuration | P0 |
| NFR-04 | At least 99% operational availability | DOCUMENTED ONLY / UNKNOWN measurement | `package.json:6–8`; no host monitoring/deployment evidence in inventory | Plan declares uptime testing out of scope; no uptime history | Senior Doc narrows to clinic hours; infra dependence does not prove target | Agree measurement window with adviser; retain hosting/monitoring evidence; do not claim achieved | P1 |
| NFR-05 | Basic-computer-literacy registration after short orientation | PARTIAL design support; UAT unknown | `components/patient-form.tsx:54–105`; skip link:4–11; CSS:101–145 | Manual UAT planned; no participant task results | Source accessibility/responsiveness is not usability validation | Run task-based desktop/tablet UAT with consented feedback | P1 |
| NFR-06 | Committed data survives browser crash/temporary network interruption | PARTIAL architecture; runtime durability unknown | patient insert/audit:88–110; booking insert/audit:100–124 | Plan §6.3/TC-05/10 interruption check planned | Saved data can outlive failed response/audit; retries can duplicate; no backup restore evidence | Distinguish uncommitted/committed/acknowledged writes; test interruptions/idempotency/restore | P0 |
| NFR-07 | Modular maintainability/debugging/additions | CONFIRMED FROM SOURCE, with maintainability risks | source groups; `types/database.ts:1–4`; `lib/ui.ts:12–59` | TypeScript/ESLint passed; no regression suite | Hand types/unknown casts, copied form styles, no CI/tests | Add focused regression tests and generated typed DB contract in future work | P1 |
| NFR-08 | Patient/appointment growth without significant performance loss | PARTIAL design; UNKNOWN scale evidence | indexes above; dashboard:118–139; reports:34; initial patient code default:90 | Plan §7.3 hundreds of rows planned; no scale timings | Search/index mismatch, provider caps, 4-digit code truncation and silent aggregates | Fix code generation; measure plans/limits and paginate full-history/calendar | P1 |
| NFR-09 | Applicable Ethiopian data-protection compliance | UNKNOWN / NOT ESTABLISHED | initial RLS:95–138; admin client:1–22 | Plan proposes RLS/config review only | Technical controls alone cannot prove legal compliance; no documented legal/control assessment | Obtain applicable-obligation/control mapping and resolve access, retention, hosting and incident duties with qualified review | P0 before real data |
| NFR-10 | Audit key actions including login attempts, record edits and patient-file access for accountability | PARTIAL; required event classes MISSING | `lib/actions/auth.ts:17–115`; `lib/auth/session.ts:36–60`; `lib/audit.ts:15–29`; patient detail:53–91 | TC-14 plus audit checks in TC-05/08/10/11 planned | No login/denied/read events; forged actor/time possible; separate transactions; no old/new values | Implement trusted event catalogue and atomic writes; test success/failure/denial/read paths | P0 |

### Complete use-case mapping

| Use case in available requirements PDF | Implementation | Plan coverage / qualification |
|---|---|---|
| UC-01 Login, Table 7 | `lib/actions/auth.ts:17–115`, proxy/session guards | TC-01, TC-02; TC-15 timeout; not executed |
| UC-02 Manage Staff, Table 8 | `lib/actions/staff.ts:39–312`, three staff screens | TC-03 covers create/duplicate only; lifecycle negative cases need extensions |
| UC-03 Configure Permissions, Table 9 | permission screen/action/catalogue | TC-04; system-wide enforcement incomplete |
| UC-04 Register Patient, Table 10 | patient form/create action | TC-05; pre-create review missing |
| UC-05 Update Demographics, Table 11 | edit page/update action | TC-06 |
| UC-06 Search/Retrieve, Table 12 | patient list/detail + lookup API | TC-07; retrieval timing not measured |
| UC-07 Add Medical Entry, Table 13 | record form/add action | TC-08; timezone/provenance gaps |
| UC-08 View History, Table 14 | patient detail clinical timeline | TC-09; completeness at large row counts unverified |
| UC-09 Schedule Appointment, Table 15 | booking form/slots API/schedule action | TC-10; exact conflict indexes unexecuted |
| UC-10 Reschedule/Cancel, Table 16 | appointment detail/two actions | TC-11; race handling needs tests |
| UC-11 View Calendar, Table 17 | day/week/month calendar components | TC-12 |
| UC-12 Administrative Report, Table 18 | report builder/page/export/print | TC-13; TC-14 denies wrong role |

## 11. Testing Readiness (TC-01–TC-15)

### Actual evidence versus planned tests

**Every TC below is `NOT RUN / NO EVIDENCE` of a completed result sheet in this audit.** Historical prose does claim some earlier checks: `Documentation.MD:321–335,394` and `docs/PRAAMS_Audit_Report.md:7–13,73–110`. Those claims are **DOCUMENTED ONLY**; they are not ignored, but no replayable suite, raw result log, signed UAT sheet or filled TC actual-result field was established. `Senior Doc.docx` §4.2 Table 4.2 uses `[Pass / Fail]` and `[x]` placeholders. Do not convert any of these into passed cases.

The current audit executed:

| Check | Result and scope |
|---|---|
| TypeScript local compiler, `--noEmit --incremental false` | Exit **0**, no diagnostics. Existing `.next` type declarations were included by tsconfig; no fresh route-type generation/build. |
| Existing ESLint with explicit source/config paths, `--no-cache`, no `--fix` | Exit **0**, no diagnostics. Static lint only. |
| P01 clinic-slot generator, future Monday | 16 slots, first 09:00+03:00, last 16:30+03:00: expected generator behavior observed. |
| P02 generator, future Sunday | Zero slots: expected closure behavior observed. |
| P03 `ScheduleSchema` on future Sunday 03:07+03:00 | Accepted: validation gap observed; **no appointment persisted**. |
| P04 `validRange` on impossible February dates | Accepted: date-validation gap observed. |
| P05 `toCsv` with synthetic `=1+1` cell | Formula text preserved: serializer behavior observed; no spreadsheet app execution. |
| P06 patient schema with punctuation-only phone | Accepted: validation gap observed. |
| P07 staff-create schema, synthetic whitespace-padded short credential | Accepted, then trimmed to length 3: policy-ordering gap observed; no credential value retained in report. |

Probes transpiled only selected source modules in memory. Imports were allow-listed (`zod`, constants, and a deliberately throwing Supabase factory); no application module with network access was invoked, no `.env` was loaded, and no test/source file was created. These are ad hoc audit probes, not a maintained automated test suite or completed TC-01–TC-15.

### Safe environment for the following procedures

The following are **future suggested procedures**, not commands run during this audit. Use only a separately confirmed disposable/test Supabase project with synthetic records and a matching local app configuration. Record commit, migration set, grants/Auth settings, browser/version, timezone, fixture IDs, actual versus expected result and defect IDs. Never use a production service-role session for a role-denial test. Use the public client plus each test user's JWT; Supabase Studio's usual database owner bypasses RLS. For denied SELECT, zero rows can be the correct RLS result; inspect returned data and state, not only HTTP error codes. Test writes require this isolated environment; no remote writes were authorized as part of the present audit.

### Test-case matrix from the named plan

| TC / class / objective | Requirement/use case; setup | Code support and blocker | Actual result evidence | Exact suggested execution procedure in isolated test environment |
|---|---|---|---|---|
| TC-01 — manual integration: valid login | UC-01, FR-02/03; one active account per role and known credentials | `lib/actions/auth.ts:17–108`; dashboard:105–360; environment and Auth settings unverified | NOT RUN / NO EVIDENCE | In separate browser profiles, open `/login`; submit each role's credentials; record redirect to `/dashboard`, correct identity/nav and role panels; logout and verify protected navigation requires login. |
| TC-02 — manual integration/security: invalid login and lockout | UC-01, FR-02; dedicated active account and initially clear counter | Auth action:43–85; login SQL:24–79; RPC grants/custom-throttle bypass unresolved | NOT RUN / NO EVIDENCE | Submit wrong password once then four more times; verify generic errors then lock; try correct password while locked; verify rejection; wait full 30 minutes without resetting counters, then authenticate. Inspect synthetic throttle state separately. Test success resets count. Add direct Auth/RPC checks under TC-14 without weakening expected lockout. |
| TC-03 — manual integration: create staff and reject duplicate email | UC-02, FR-01; active A, unused synthetic email | `lib/actions/staff.ts:39–116`; password required even though plan form step omits it | NOT RUN / NO EVIDENCE | A opens `/admin/staff/new`; submit valid name/email/role/initial password; verify Auth user + matching active profile and one CREATE_STAFF event; sign in as new staff; retry same email and verify no second account. Extend to update, deactivate/reactivate, self/last-admin and linked-history deletion cases. |
| TC-04 — manual integration/RLS: configure role capability | UC-03, FR-04/03; A and two R accounts | permissions action:23–62; report toggle ignored, direct DB revocation missing | NOT RUN / NO EVIDENCE | Record original R grant; disable `patients.create`; try UI and direct server action as both R accounts, then authenticated Data API insert on synthetic data; restore grant; repeat relevant combinations. Disable A `reports.generate` and directly request report/export; record current defect. Each change needs its own audit entry. |
| TC-05 — manual integration + timing: registration/duplicates | UC-04, FR-06/07, NFR-01; R and existing synthetic matching patient | patient action:34–115; pre-save duplicate review missing | NOT RUN / NO EVIDENCE | Submit blank form and verify no insert; create valid unique synthetic patient and inspect generated code; resubmit matching name + phone/DOB and verify warning/review appears **before any new row**; confirm/cancel review and inspect counts. Time navigation to saved record using DevTools. Current code is expected to fail the pre-creation step; record failure, not a relaxed expected result. |
| TC-06 — manual integration: demographic update | UC-05, FR-08; synthetic patient, R/H | patient action:121–187; nontransactional audit/concurrency gaps | NOT RUN / NO EVIDENCE | Open `/patients/{id}/edit`; change synthetic phone/address, save; reload detail and independently read stored fields; verify one UPDATE_PATIENT; submit empty name/future DOB and verify no invalid change; try nonexistent UUID and concurrent edits as extensions. |
| TC-07 — manual integration + performance: search/retrieve | UC-06, FR-09, NFR-01; known synthetic names/codes/phones plus no-match term | patient page:46–84; detail:53–90; no performance dataset/result | NOT RUN / NO EVIDENCE | Search full/partial name, exact display code, phone, then no-match term; verify same fixture/no-results message; open result; measure navigation-to-visible-patient time with DevTools and repeat against documented hundreds of synthetic rows and representative history; retain timings, network/cache conditions and counts. |
| TC-08 — manual integration/RLS: add medical entry | UC-07, FR-10/12, NFR-10; H and patient | patient action:191–251; actor forging, timezone, atomicity gaps | NOT RUN / NO EVIDENCE | H opens `/patients/{id}/records/new`; submit known EAT time/diagnosis/notes; verify stored UTC instant, display time, actor ID and INSERT_MEDICAL_RECORD; reject future/short/oversized values. Attempt update/delete and forged author through H/R JWTs; verify record state remains correct. Inject audit failure only in disposable setup and check mutation consistency. |
| TC-09 — manual integration: full history order | UC-08, FR-11; patient with >=2 differently dated entries | detail:85–91; no pagination, Data API cap unknown | NOT RUN / NO EVIDENCE | Open patient detail as H; compare every fixture entry and author against expected inventory; verify newest visit first; repeat with no entries and more entries than configured API row cap; check no silent omissions and role read policy matches approved matrix. |
| TC-10 — manual integration + concurrent DB check: booking and conflict | UC-09, FR-13/14/15; R, two patients/two H, future clinic day | booking action:33–127; slot indexes:13–20; P01–P03 only pure probes | NOT RUN / NO EVIDENCE | Select fixture patient/H/date and free slot; save; verify scheduled row/calendar/audit. Open same slot in two independent R sessions before either submits; submit concurrently and require exactly one scheduled row. Repeat same patient/two H same instant. Attempt Sunday, off-hours, seconds and unaligned times through action/direct API; assert rejection. Verify DB uniqueness errors without service-role bypass of role rules. |
| TC-11 — manual integration/concurrency: reschedule/cancel | UC-10, FR-16; two scheduled fixtures, R | action:133–238; conditional status/race protection missing | NOT RUN / NO EVIDENCE | Open first appointment, pick free new slot and save; verify same row/patient/H, changed time/reason and RESCHEDULE_APPOINTMENT. Cancel second after dialog; verify cancelled row retained, slot reusable and CANCEL_APPOINTMENT. Try terminal rows, taken target, deactivated H and simultaneous cancellation/rescheduling; verify actual outcomes against agreed state-transition rules. |
| TC-12 — manual integration/UI: appointment calendar | UC-11, FR-17; R/H, fixtures across dates/statuses | calendar:80–174,220–350; schedule components; browser/responsive pass absent | NOT RUN / NO EVIDENCE | Open `/appointments`; select day/week/month and previous/next/today; compare fixture patient/time/H/status; apply H/status filters; test zero statuses, month-to-day links, empty range, Sunday and EAT midnight; repeat R/H on desktop/tablet with keyboard. Verify actual displayed scope, not an assumed H-only view. |
| TC-13 — manual integration/output: administrative reports | UC-12, FR-18/19; A, fixtures within/without ranges and >500 rows | report builder/export/print; capped subtotals, CSV injection/date issues | NOT RUN / NO EVIDENCE | A generates each of three types for exact known date bounds; compare full totals and rows to fixture inventory; export CSV and parse safely as text; test commas/quotes/CR/LF/formula-leading strings; print/save via browser and inspect pages; test no-data, reversed/impossible dates, 501+ rows and non-EAT server timezone. Confirm cap disclosure and full-range aggregates. |
| TC-14 — manual security integration + infrastructure grants: unauthorized access | FR-03, NFR-10; R/H/A test JWTs, guest, inactive account; cloned/test deployment | guards/RLS exist; no denial audit; metadata/RPC/actor/status gaps | NOT RUN / NO EVIDENCE | As R, directly open `/admin/reports` and export URL; verify no report content and inspect denial feedback. Query `audit_logs` using **R JWT** and require no returned protected rows. Then A searches audit trail for denial event. Extend to direct actions, revoked grants, inactive JWTs, forged actor IDs, permitted DELETE, signup role metadata and login-RPC privileges using synthetic accounts. Distinguish RLS filtered-empty from owner queries and prove row state unchanged after denied writes. |
| TC-15 — manual integration/session: idle timeout | FR-05; any active test user, clean browser profile | constants:13–18; watcher:16–38; proxy:58–74; no authoritative timeout | NOT RUN / NO EVIDENCE | Login; avoid pointer/key/wheel/focus events for >30 min; observe whether open screen terminates; then navigate to protected patient/action. Repeat with focus/activity before navigation, >60-min cookie expiry, deleted/invalid/future cookie, multiple tabs and a direct protected action. Require expired sessions remain unusable; record failures separately. Do not count manually editing timestamp as proof of actual 30-minute timeout. |

Sources for test objectives/steps: `project-reference/PRAAMS Test Plan (2).docx`, Part Two, Test Case 1 through Test Case 15; TC-05 step 3, TC-14 steps 1–3 and TC-15 steps 1–2 are particularly material. Added negative/boundary procedures above are explicitly audit recommendations, not fabricated steps/results from the plan.

### Testing gaps by level

- **Automated:** no maintained tests, runner or CI script found. Highest-value future cases cover revoked permissions, inactive tokens, actor binding, atomic audit failure, booking concurrency/slot alignment, strict dates/EAT clinical time, CSV safety and boundary row counts. Static checking does not replace these.
- **Manual integration:** the 15 plan cases cover useful journeys but TC-03 does not fully cover update/deactivate/delete; TC-08 does not by itself prove log immutability or transaction integrity. Extend cases without changing original expected outcomes silently.
- **Performance:** plan §7.3 calls for hundreds of synthetic patient/appointment rows. Only the small demo seed exists; no separate large-volume seed or measurement output was found. Define “normal network” and visible-load completion, test query errors separately from empty data, and report distributions/sample counts rather than inventing a single benchmark.
- **Manual UAT:** plan §7.4 proposes users/adviser performing tasks. No participant/date/task outcomes were established. Preserve unsigned/blank results until actually executed.
- **Infrastructure:** TLS, managed password hashing settings, at-rest encryption/backups, grants/exposed schemas, signup settings, availability window and restore exercises require separate inspection. No compliance pass can be inferred from RLS presence.

## 12. Document vs Code Discrepancies

This register preserves the distinction between the available requirements PDF and the **missing named submitted DOCX**. It does not claim the PDF is byte-for-byte the submitted original. The baseline must be version-confirmed before academic signoff; comparison below is otherwise grounded in the readable documents. “Senior” means `project-reference/Senior Doc.docx`; “Plan” means `project-reference/PRAAMS Test Plan (2).docx`; “Requirements PDF” means `project-reference/Requirement analysis and specification.pdf`.

| ID / severity | Exact document locator and conflict | Code/evidence | Suggested correction or implementation task |
|---|---|---|---|
| D01 — High | Requirements PDF §3.4.3 Table 10 UC-04 alternative 4a (p.15); Plan TC-05 step 3 require duplicate review **before** creating. Senior §2.3.4.3 UC-04, §3.1.3.2 and §6.1.1.1 allow creation then warning. | `lib/actions/patients.ts:61–115`; registration page:24–26; detail:234–236 | Add a pre-insert review/confirm stage, or submit the changed flow for adviser agreement. Do not mark TC-05 passed under its current expected result. |
| D02 — Medium | Senior §4.1.2.1 pseudocode steps 3–4 saves before scanning; Senior UC-04 and actual source scan first. | `lib/actions/patients.ts:61–100` | Correct algorithm order: validate -> scan -> insert -> audit -> post-save warning. This documentation correction alone does not resolve D01. |
| D03 — High | Requirements PDF Table 2 NFR-10 (p.10), Scenario 004/Table 6 (p.11), Plan TC-14 include login/file access/denied-access accountability. Senior Table 2.2 NFR-10 narrows it to mutations; §3.1.2.6 acknowledges no sign-ins/views logged. | `lib/actions/auth.ts:17–115`; `lib/auth/session.ts:36–60`; patient detail:53–91; actual write sites in Section 9 | Restore submitted event scope in Chapter 2 and label missing event classes; implement trusted login/denial/read logging. Do not silently redefine NFR-10 to match current code. |
| D04 — High | Requirements PDF FR-12 (p.8) is a permanent non-editable **audit log of changes**; Senior Table 2.1 also makes clinical entries immutable. | initial migration:37–46,124–138; audit helper:15–29 | Distinguish an additional insert-only clinical-entry design from the original log requirement. State audit atomicity, provenance and privileged exceptions; obtain approval for any changed interpretation. |
| D05 — Low / alignment | Requirements PDF FR-19 (p.9) says PDF **or** CSV. Senior Table 2.1 says CSV; §§3.1.3.3,3.2.2.1,6.1.3.2 correctly describe browser PDF printing. | report page:53–55,111–118; `components/print-button.tsx:8`; export:28–35 | Preserve original FR-19 text; describe screen + CSV + browser printing as the implemented choice. Do not advertise native PDF export or treat it as mandatory without an amended requirement. |
| D06 — Medium | Requirements PDF UC-04/05/09/10 actor lists emphasize R/H; Senior Table 3.5 and §6.1.3 correctly show A also registers/edits/books. UC-08 names H while patient UI catalogue includes multiple readers. | permissions migration:44–54; initial policies:113–132; patient detail:85–90 | Record effective default actor rights explicitly and reconcile the original actor diagrams/use cases with adviser-approved scope. Broad role reads are a design decision to confirm, not an automatic inference from administrator status. |
| D07 — High | Senior §1.5.4 says Test Plan is adviser-approved; Plan §8 merely requires approval as an entry criterion. Task context says submitted/awaiting feedback. | No signed approval evidence established | Replace with “submitted; awaiting adviser feedback” until written approval exists. Keep approval signatures/results blank. |
| D08 — High | Senior §4.2 says tests “were run” but Table 4.2 has `[Pass / Fail]`, `[x]`, `[N]`, `[X]`, browser and acceptance placeholders. | Plan's actual-result/status cells blank; no maintained tests found | Rewrite as planned/unexecuted pending evidence. Populate only observed outcomes after dated runs. Add current type/lint results as separate static evidence, not TC passes. |
| D09 — High | README:96–99 claims RLS policy-tested/MVP complete, then leaves hardening unchecked; historical audit concludes no permissive RLS, plaintext passwords or data-loss path. | `docs/PRAAMS_Audit_Report.md:13,58–66,156`; current SQL/actions and seed findings | Qualify prior claims as historical prose without replayable evidence. Replace blanket completeness/security/performance/compliance statements with measured results and unresolved defects. |
| D10 — High | Senior §3.1.2.6 / §4.1.1.1 / §6.1 says session ends after 30 minutes; §3.1.2.6 lists only the request-trigger limitation. | `proxy.ts:60–61`; watcher:16–34 | Add missing-cookie/expiry/activity-tampering limitations; fix authoritative inactivity enforcement before claiming FR-05 fully met. |
| D11 — High | Senior §3.1.2.6 says deactivated users cannot continue a session, then separately notes old-session DB reads. | status action:230–245; `auth_role` initial:101–104; RLS:113–138 | Say application guards reject inactive profiles, but Auth sessions/direct DB rights are not revoked by this action. Document possible login/dashboard redirect bounce; implement and test deactivation. |
| D12 — High | Senior §3.1.2.6/Table 3.5, §3.2.2.2 and permissions screen claim toggles apply to roles system-wide. | report page:26; export:15–16; RLS ignores grant table; `components/app-shell.tsx:34–35` | Document current application-only/partial enforcement and unused report grant; align UI/server/RLS before claiming immediate system-wide revocation. |
| D13 — High | Senior §3.2.2.3 says no change goes unrecorded; §3.1.1.2 promises every change recorded. | patient action insert:88–110; booking:100–124; staff audit-before-delete:303–307 | Explain separate requests and ambiguous outcome on audit failure; use atomic DB operations/triggers or a reliable transactional event design. |
| D14 — Medium | Senior §§3.1.2.5,4.1.2.2 say entries can never change/delete; no exception qualification. | initial:39,124–126; admin factory:5 | Qualify “ordinary RLS clients”; describe owner/service-role/cascade exceptions, correction-by-new-entry limitations and FR-12 log integrity. |
| D15 — High | Senior §§3.1.2.6,4.1.1.1 and older audit assert passwords never stored/logged. | `scripts/seed.ts:30–51,282–288`; `README.md:58–64`; staff action:45–58 | State Auth stores login credentials, but current demo literals/output and password-return states violate the blanket repository claim. Remove secrets from future code/docs/logs and rotate any actual reused credentials. Values remain redacted here. |
| D16 — Medium | Senior Table 3.10 / §4.1.3 imply valid future clinic slots enforced; §4.1.3 says reschedule follows the same staff checks. | slot schema:13–19; booking staff check:59–70; reschedule:157–189 | Explain UI-only clinic hours/alignment and missing staff revalidation; fix mutations/DB and test malformed direct submissions. |
| D17 — Medium | Senior §4.1.2.1 and §6.1.1.1 say lists show 20 rows/page without distinguishing search. | patient page:46–84; reports:34; staff list:49 | State 20/page applies to browsing patients; search uses separate 30/30/10 caps, staff list/history/calendar have no application pagination, reports cap at 500. |
| D18 — Medium | Senior §6.1.2.1 says open Appointments for “your own schedule.” | calendar:87–132 vs dashboard:315–326 | Tell H to use Team filter for own calendar. Dashboard is scoped automatically; full calendar is not. Confirm desired approved access matrix. |
| D19 — Medium | Senior §6.1 says Sign out in top bar. | `components/app-shell.tsx:60–69,101–108`; topbar has no logout control | Point to sidebar Log out on desktop and brand-row logout on smaller screens; update screenshots/captions. |
| D20 — Medium | Senior Table 2.2 changes NFR-04 to 99% during clinic hours and NFR-09 to “designed to support compliance”; PDF NFRs specify 99% operational time and actual compliance. | Available PDF Table 2, pp.9–10; no availability/legal evidence | Preserve submitted wording, mark evidence unknown, and explicitly seek adviser agreement before narrowing targets. Infrastructure dependence is a limitation, not satisfaction. |
| D21 — Medium | Senior §3.2.2.3/§3.2.4 says same rules execute on form/server and only validation is shared. Older audit calls dual validation complete. | client forms import schema types only; booking imports constants; mini-calendar imports time helpers | Describe actual server validation, browser control constraints and shared constants/helpers. Add client parsing only if useful; do not claim it already exists. |
| D22 — Medium | Senior §3.1.2.5 assumes backup is handled by hosting; §3.1.2.4 assumes HTTPS. | No backup/restore/hosting evidence; URL is an environment input | Replace guarantees with prerequisites to verify; specify actual selected service plan/control evidence when available. |
| D23 — Low | README:8 points to root brief that is actually under `docs`; README:26 says “BOTH” migrations but lists five; README:55 still describes Phase-0 entry. | repository inventory; `app/page.tsx:8–9`; `proxy.ts:85–89` | Correct link, number of migrations and startup behavior in a later documentation change. Do not edit during this audit. |
| D24 — Low | Senior Table 4.1 gives `admin/reports/export/route.ts`, not a complete repository path; §4 includes source placeholders. | Actual `app/(app)/admin/reports/export/route.ts`; named functions in Section 9 | Use exact route-group paths and focused, current excerpts; remove placeholder instructions only when replaced with genuine source/evidence. Existing SQL policy/index names in §4.1.2.2/4.1.3.2 match inspected migration names. |

Additional implementation details to include in the final document: conditional signup-role risk; explicit function privileges; inactive-token and dynamic-permission policy gaps; actor binding; atomic audit design; patient-code length boundary; mixed capped/full report counts; different calendar/dashboard scopes; clinic/clinical timezone distinction; error-versus-empty handling; lack of completion/no-show controls; and absence of a reproducible test suite. These are grounded in Sections 6–11, not proposed new hospital modules.

Unsupported assertions to remove or qualify: “all requirements passed,” “every database operation audited,” “no plaintext passwords anywhere,” “RLS proves least privilege/compliance,” “double-booking impossible” without defining exact scheduled instants and validated slots, “all lists paginated,” “complete clinical history” without row-limit tests, “30-minute automatic logout” without bypass qualifications, “99% uptime achieved,” “under three seconds,” and “adviser approved” without evidence.

## 13. Security, Privacy, Reliability and Maintainability Findings

Severity reflects potential impact and evidence. **Critical (conditional)** means the dangerous source pattern exists, while a necessary deployment condition was not inspected; it is not a claim of an exploited live system. P0 means a security/data-integrity/test blocker to resolve before real data. No exploit requests were sent.

| Finding / severity | Proof and implication | Practical remediation and verification |
|---|---|---|
| F01 — Critical, conditional: signup can assign privileged roles | Initial migration:153–159 copies `raw_user_meta_data.role` into authoritative profiles. If public/external signup can create users with chosen metadata, they can acquire A or read-capable staff roles. No checked-in Auth signup configuration proves otherwise. Updating metadata on an existing user is **not** shown to update profiles; the risk concerns creation. | Remove client-controlled role assignment from new-user bootstrap; use a safe nonprivileged default/trusted provisioning; restrict signup. Verify provider settings and synthetic signup tests. [Supabase documents user metadata as user-editable and unsuitable for authorization](https://supabase.com/docs/guides/auth/users). |
| F02 — High, conditional exposure: login RPC privileges absent | Login migration:24–79 creates security-definer functions that accept arbitrary email; no explicit revokes/grants appear. A callable reset defeats the custom lockout; failure registration can cause account-level denial of service. | Restrict caller grants/exposed functions and qualify schemas; inspect actual grants as anon/authenticated/service role in test deployment. Security-definer search-path pinning alone does not restrict callers. See Section 6's primary-source references. |
| F03 — High: deactivation/idle/custom lockout do not secure direct data paths | `auth_role()` has no status; authenticated read policies do not even require a profile; staff deactivation only changes profile status; custom inactivity/throttle is Next.js logic. | Active-profile checks at RLS/privileged operation boundaries; Auth ban/revocation/session policy as appropriate; prove inactive and expired sessions cannot read or mutate through Data API. Distinguish authentication validity from app status. |
| F04 — High: dynamic grants incompletely enforced | `role_permissions` is read by app guards, not policies; reports use fixed A checks; navigation/shortcuts partly hardcode roles. | Use one approved capability model consistently in UI/actions/RLS; make report toggle meaningful or explicitly fixed; reject misleading impossible grants; test revocation directly at DB. Evidence: permission catalogue:16–67; initial RLS:113–138; report page:26/export:15. |
| F05 — High: nontransactional data/audit writes | `lib/audit.ts:28–29` throws after separate application writes; patient:88–110; appointment:100–124; staff:303–307 writes audit before a possibly failing delete. Data can be saved without audit/confirmation, or a deletion logged without deletion. | Atomic DB mutation plus audit where possible; transaction-aware privileged lifecycle/outbox design for Auth operations; return truthful partial outcomes; add failure injection and idempotency tests. |
| F06 — High: actor/audit forgery and overly broad mutation rights | `audit_insert_all` checks only authenticated; `medrec_insert_hp` checks only role, not author; appointment ALL includes DELETE; patient updates have no column or grant restriction. Actor/time/target values can be invented by an allowed direct writer. | Bind actor fields to `auth.uid()`, generate audit metadata server/DB-side, restrict verbs/columns and legitimate transitions, log direct mutations atomically. Verify attempts to impersonate another fixture actor and delete appointments. Initial migration:115–138. |
| F07 — High: off-grid and overlapping appointment writes | `lib/validation/appointments.ts:13–19` accepts arbitrary future-ish instants; source-module P03 confirms Sunday 03:07 accepted. Unique keys reject equal starts, not overlaps. | Validate timezone/day/hours/seconds/alignment in authoritative action and DB; retain exact conflict indexes; test concurrent bookings and unaligned times. Do not claim a full interval-exclusion model exists. |
| F08 — High: clinical timestamp ambiguity | `components/record-form.tsx:27–31,57` emits local wall time; patient action:233 parses without offset. | Use explicit clinic-time conversion or an offset-bearing timestamp with agreed semantics; use EAT for display. Test server UTC/browser EAT and differing browser zones, including near midnight and “now.” |
| F09 — High: inactivity bypasses | `proxy.ts:60–61` skips missing/invalid/nonpositive cookies and accepts future timestamps; watcher renews on focus/activity, expires after 60 minutes, has no timer. | Authoritative last-activity/expiry design and an actual terminal state; synchronized frontend UX; TC-15 adversarial cookie/focus/multitab tests. |
| F10 — High: demo credential and password-return exposure | Seed literals/output at `scripts/seed.ts:30–51,282–288`; tracked README demo credentials at58–64; `createStaff` failure returns include raw password. Password values were not reproduced or used. | Replace repository literals with secure ephemeral fixture provisioning, suppress credential logging/return values, rotate any credentials used outside disposable demo; review history separately. Audit current provider password policy. |
| F11 — Medium: password policy transformed after validation | `lib/validation/staff.ts:29–35`; P07 accepted a padded value that became 3 characters. Platform rejection may mask it. | Decide whitespace semantics, normalize before validation or preserve password bytes; avoid policy inconsistency; test actual passed-to-Auth bytes without logging them. |
| F12 — Medium: duplicate warning after creation | Patient action:61–115, detail:215–238; requirements UC-04 and TC-05 conflict. | Pre-save review with explicit continuation/cancellation and safe retries; keep legitimate same-name persons possible. Normalization must be documented. |
| F13 — Medium: report totals/time/date/truncation correctness | Report builder:36–51,93–131,149–172; P04 accepted impossible dates; subtotals/top staff reduce only capped rows. | Calendar-valid ranges, exclusive next-day end bound, explicit timezone, database full-range aggregates, ID-based grouping, reliable cap disclosure in screen/export. |
| F14 — Medium: CSV formula injection / incomplete escaping | `lib/reports/data.ts:177–180`; P05 formula text preserved; CR-only values also not matched by existing quoting regex. User-controlled names/reasons may become spreadsheet formulas. | Define spreadsheet-safe export encoding including formula prefixes and CR/LF, test benign synthetic payloads as text and in target spreadsheet software; disclose/handle truncation. No arbitrary formula was opened during audit. |
| F15 — Medium: patient-code scale ceiling | Initial migration:86–90 pads to fixed length 4; PostgreSQL truncates longer values. | Use a minimum-width format that preserves all digits, retain uniqueness, and plan compatibility of existing codes. Test transition 9999 ->10000 in disposable local SQL; no production sequence was advanced. |
| F16 — Medium: read failures silently look empty or available | Slots:33–43; patient search:24–31; report queries ignore errors; list/dashboard queries often default null to zero. | Handle query errors explicitly, return non-success API states, avoid offering availability on an unsuccessful lookup, and retain redacted operational diagnostics. |
| F17 — Medium: staff lifecycle partial failures and races | Auth create then profile upsert then audit: staff:80–113; role/status checks separate from updates/deletes:148–175,218–244,293–307. | Compensate/reconcile partial provisioning, verify affected row counts, protect last-admin invariants transactionally where possible, define Auth/profile consistency and recovery. Concurrent administrators must not strand the clinic. |
| F18 — Medium: completeness and scaling unproved | Unpaginated history/calendar/staff; dashboard .limit(2000), other caps; simple indexes against substring queries. | Bound/paginate all intended full lists, expose truncation, test provider row caps and query plans with representative synthetic volumes; distinct counts where labels require them. |
| F19 — Unknown security/operational assurance | No deployed grants, TLS, backups/restore, signing-key/session configuration, production host/monitoring or legal obligations reviewed. `next.config.ts:3–12` adds no custom hardening headers; export route:33–36 lacks explicit sensitive-response cache headers. | Review actual platform controls and response headers; add proportionate CSP/HSTS/frame/cache settings as justified by deployment, restore runbook and monitoring; evaluate legal requirements with qualified reviewers. Do not infer absence of framework/platform defaults from absent custom config. |
| F20 — Medium maintainability/evidence; Low UI defects | Hand DB types/unknown casts; no regression suite/CI; unused UI constants; role shortcuts ignore toggles; status filters/month links lose state. Evidence: types:1–4; report/guard/action code; calendar refs in Section 8. | Add focused tests/CI and stronger DB typing, then consolidate repeated styles and fix filter/accessibility behavior. Correct historical pass/compliance claims first so future development is guided by actual defects. |

Positive controls worth retaining: server-side guards on sensitive actions, server-only privileged client isolation, input schemas, two unique booking indexes, absence of ordinary clinical/audit update/delete policies, generic staff-facing unexpected-error output, response pending states, focus/reduced-motion styling and bounded report/lookup queries. Each has a specific scope; none independently proves end-to-end security or correctness.

**Privacy/retention:** no real patient data was retrieved. The audit does not assert that checked-in demonstration identities are real, and does not reproduce them or credentials. Current application logs contain actor IDs/action/target/timestamp, not clinical before/after snapshots (`lib/audit.ts:22–27`). This limits reconstruction and can reduce unnecessary clinical content in logs; any future event design should retain the minimum evidence needed while securing sensitive metadata. Account deletion nulls historical actor IDs, so traceability versus retention/deletion policy needs an explicit decision. No statutory compliance conclusion is made.

## 14. Prioritized Implementation Backlog

This is a proposed backlog, **not work performed by the audit**. XS = small localized change; S = a few coordinated changes; M = cross-layer feature/failure handling; L = security/transaction/test work spanning workflows. Effort is a relative engineering estimate, not a calendar commitment. Where a task changes the submitted scope or acceptance criterion, adviser agreement is explicitly required.

| ID / priority / effort | Requirement and reason | Affected existing files | Acceptance criteria |
|---|---|---|---|
| B01 — P0 / M | FR-02/03, NFR-09; F01/F02 privileged bootstrap/RPC exposure | initial and login-security migrations; `lib/actions/auth.ts`; `lib/actions/staff.ts` | Trusted-only role provisioning; untrusted signup cannot assign staff/A access; explicit function grants; anon/ordinary users cannot invoke service-only reset/failure RPCs; settings/grants recorded and negative tests retained. |
| B02 — P0 / L | FR-03/04, NFR-09; F03/F04 inactive/revoked direct access | RLS migrations, session guard, permission catalogue/action, report page/export, shell | Approved UI/action/DB matrix; inactive/missing-profile/revoked sessions denied at data boundary; report grant behavior coherent; no misleading grants; all three roles tested via user JWTs. |
| B03 — P0 / L | FR-12, NFR-06/10; F05/F06 trustworthy mutation/audit | audit helper, all domain actions, migrations | Atomic clinic mutation/audit or documented reliable transaction/event design; actor derived from session; timestamp/target integrity; denied impersonation; no ordinary appointment DELETE; audit failure/partial Auth failure produces truthful, recoverable results. |
| B04 — P0 / M | FR-13/14/15/16; F07/F17 booking rules/races | appointment schemas/actions, constants, slot API, migrations | Sunday/off-hours/unaligned/seconds/past times rejected authoritatively; both uniqueness constraints retained; active H revalidated; terminal status changes guarded atomically; simultaneous doctor/patient conflicts and cancel/reschedule races pass recorded tests. |
| B05 — P0 / S | FR-10/11, NFR-06; F08 clinical time | record form, patient schema/action, detail formatters | A known EAT input stores the same instant on UTC/EAT hosts; “now” not spuriously future; visit/history dates display consistently; explicit test cases near midnight. |
| B06 — P0 / M | NFR-03; F10/F11 secrets and password handling | seed, README/other credential-bearing narratives, staff action/schema/form | No credential literals/log output or password values in returned action state; policy validates the exact bytes sent to Auth; any reused non-demo credentials rotated through authorized operations; no report/test artifact contains secrets. |
| B07 — P0 / L | NFR-10, FR-03/12; missing required audit events | auth action, guards, patient read routes/APIs, audit/migrations | Agreed event catalogue includes login success/failure/lockout, denied access and patient-file reads; trusted identity, minimal sensitive payload; unauthenticated failure logging does not require inventing a user FK; TC-14 denial and read/log tests completed. |
| B08 — P0 test blocker / L | All FRs, NFR-01/06/08/10; absent executable evidence | future test setup plus existing workflows | Separate synthetic environment and recorded migration/Auth/grant identity; reproducible security/integrity regression tests; TC-01–TC-15 actual result sheets, defect log, performance records and UAT notes. Do not record a pass for an expected known failure. |
| B09 — P1 / M | FR-05; F09 authoritative inactivity | proxy, idle watcher, constants, session layer/migrations as design requires | Open idle screen expires; returning focus cannot revive an expired session; missing/future/expired cookie and cross-tab/direct-action cases handled; 30-minute real-time test retained. Changing timeout policy requires adviser agreement. |
| B10 — P1 / M | FR-07, UC-04/TC-05; F12 pre-create review | patient action/form/new/detail pages | Duplicate review before insert; user can inspect/cancel/continue with explanation; no row on cancel and no accidental duplicate on retry; reference test expected outcome preserved. If choosing post-save behavior, obtain baseline-change approval instead. |
| B11 — P1 / M | FR-18/19; F13/F14 report/export correctness | report data/page/export, print styling | Full-range totals consistent with per-status/staff aggregates; strict dates and EAT display; full end-day precision; safe CSV encoding, CR/LF handling, visible cap in downloaded output; 0/500/501-row and print-page tests. Native PDF generator is not required for this fix. |
| B12 — P1 / S | FR-06/09, NFR-08; F15 code growth | patient-code migration/default; patient search/display | New code remains unique and untruncated at 9999/10000 boundary; existing codes preserved; future sequence behavior and search documented/tested. |
| B13 — P1 / M | FR-09/11/14/17/18, NFR-01/08; F16/F18 data completeness | read pages, API routes, report engine, SQL indexes | Errors distinguished from empty/free states; history/calendar/staff pagination or complete bounded retrieval; declared limits; representative query plans and browser timings meet agreed targets. No extra indexes without measurement. |
| B14 — P1 / M | NFR-02/04/06/09; F19 operations | environment/hosting settings and future runbook, current config/export | Actual TLS/at-rest/backup/grant/signup/session/response-cache controls evidenced; restore exercise and monitoring plan; availability window agreed; qualified data-protection review. No real data before prerequisites are met. |
| B15 — P1 / S | Academic traceability; D01–D24 | Senior Doc, requirements baseline, Test Plan, README, historical narratives | Named submitted SRS version confirmed; changes tracked with adviser feedback; original requirements preserved; unsupported approvals/passes removed; source references and figures aligned with verified implementation. |
| B16 — P2 / S | NFR-05/07 polish; F20 | schedule filters/month/mini-calendar, combobox, shell, UI helpers | Empty status selection preserved; navigation retains filters; keyboard selector tested; shortcuts reflect effective grants; duplicate styles reduced without changing behavior. |
| B17 — P2 / M | NFR-07 future regression protection | DB types/client factories, future CI/test configuration | Generated schema types in a controlled workflow; queries typed without broad unknown casts where practical; offline/static checks and appropriate tests run repeatably. |

**Scope-changing suggestions requiring adviser approval:** a native PDF generator (CSV already satisfies the available “or” requirement), individual clinician rosters/leave management, a new completion/no-show operational workflow if added beyond the accepted use cases, self-service password recovery/change, clinical attachments, patient merge, and a richer linked-amendment workflow. Password recovery deserves an operational decision, but should not be presented as an existing submitted FR. These are separate from fixing already required authorization, audit, duplicate-review and booking guarantees.

**Intentionally excluded modules:** pharmacy, laboratory, billing/payments, insurance, inventory, inpatient/admission, emergency department, telemedicine, native mobile, SMS/email/national health integrations, multi-clinic tenancy and offline operation. They are **OUT OF SCOPE**, not missing requirements to add for completeness. Source uses a single database/clinic and contains no tenant boundary; do not deploy it as multi-clinic software without a separately approved design.

## 15. Guidance for Updating the Final Senior Document

### Preserve the requirements history

First confirm the named submitted SRS version and retain a dated copy. Chapter 2 should reproduce the accepted requirements, with proposed amendments explicitly listed; it should not redefine FR-07, FR-12, FR-19, NFR-04, NFR-09 or NFR-10 just to match current code. Mark adviser feedback/approval as pending until evidence is available. Keep a small change register linking each approved alteration to revised use cases, tests and design. Section 12 supplies the exact discrepancies to resolve.

### Chapter 3 design changes

1. **Architecture (§3.1.2):** keep Next.js/Supabase separation but show the public Auth/Data API boundary and why RLS must enforce independent authorization. “Browser has no direct access” should describe the application's normal request flow, not claim the public API cannot be called. Include server-only service-role exceptions and separate audit requests (`lib/supabase/admin.ts:1–22`, source diagrams in Section 5).
2. **Persistence (§3.1.2.5/Table 3.4/Figure 3.4):** use seven tables and both enums; distinguish UUID keys from `patient_code`; include the sequence length risk, nullable actor/registrar FKs, restrictive author/appointment profile references and patient cascades. Show slot uniqueness as two partial indexes, not a generic “no overlap” claim. Label `attachment_url` reserved/unused. Do not invent a stored slot/availability table.
3. **Access control (§3.1.2.6/Table 3.5/Figure 3.5):** split default UI/server capabilities from DB policies using Section 7's matrix. Add inactive-profile, actor-binding, RPC-grant and metadata-bootstrap concerns. Correct the ineffective report capability and explain cross-role read scope. Do not claim owner-proof immutability.
4. **Subsystem/package design (§3.1.3/§3.2.4/Figures 3.2,3.6):** describe functional TypeScript modules and React components rather than claiming concrete OO classes exist. Shared validation types do not mean client-side Zod execution; constants/time helpers also cross boundaries. `lib/ui.ts` currently has no found imports.
5. **Interfaces/sequences (§3.2.5/Figures 3.8–3.13):** retain actual symbol names from Section 9. Show data commit/audit failure and audit-before-delete exception. In signup/login sequence distinguish managed Auth from the custom email throttle. Booking sequence needs clinic-slot validation gap until repaired; patient sequence must show scan-before-insert/post-save warning as built, while noting the baseline conflict.

Existing `Chapter_3/` figure PNGs and embedded Senior Doc diagrams were inventoried; their pixel/diagram content was not visually compared. Regenerate/inspect figures after the final design is agreed. Do not claim this text-only audit validated screenshots or UML image correctness.

### Chapter 4 implementation evidence to capture

Replace `[Code: ... will be pasted here]` placeholders with short excerpts and explanations from the actual audited/revised revision. Useful targets:

| Excerpt | Exact existing source | What to explain honestly |
|---|---|---|
| Login state machine | `lib/actions/auth.ts:43–105` | Counter, Auth call, active-profile rejection, lack of login audit and direct-Auth boundary |
| Inactivity check | `proxy.ts:58–74`, `components/idle-cookie-watcher.tsx:16–34` | Request-triggered cookie mechanism and known bypasses, or revised design after tests |
| Capability guard | `lib/auth/session.ts:50–60`, `lib/permissions/data.ts:41–67` | Matrix read, fixed staff rule, distinction from RLS |
| Patient duplicate/insert flow | `lib/actions/patients.ts:61–115` | Scan order, warning timing, nonblocking behavior and baseline discrepancy |
| Clinical insert | `lib/actions/patients.ts:219–248` | Existence, author, UTC conversion and separate log |
| Clinical policies | `supabase/migrations/20260827000000_init_praams.sql:121–126` | Ordinary-client insert-only behavior, not absolute persistence against privileged deletion |
| Booking mutation/conflict handling | `lib/actions/appointments.ts:87–124` | Precheck plus DB arbiter, 23505 message, missing full-slot validation until fixed |
| Exact unique indexes | `supabase/migrations/20260827000030_appointment_slots.sql:13–20` | Doctor and patient exact scheduled-start invariants; concurrency test remains necessary |
| Account deletion | `lib/actions/staff.ts:282–309` | Linked-record refusal, audit-before-Auth-delete, partial outcome risk |
| Report aggregation/CSV | `lib/reports/data.ts:92–131,176–180`, export route:11–35 | Three report types, row caps, current subtotal/CSV gaps and fixed admin gate |

Do not paste entire files. Give each excerpt a source filename, revision and purpose, then connect it to a requirement/test. Current Senior Doc's SQL policy and named index examples match the inspected source, but prose guarantees exceed their scope.

### Chapter 4 testing fields that remain blank or marked not run

TC-01–TC-15 actual outcomes; pass rate and total; browser/version and test environment; execution dates/testers; performance dataset sizes/timings/network conditions; adviser/clinic UAT feedback; deployed RLS/grant tests; encryption/backup review; 99% availability evidence. The current static compiler/lint results and P01–P07 can be entered as a separate dated audit/static-check subsection with their limitations. Do not label manual use-case tests as unit tests merely because no runner was built. Historical logs, if recovered, should be tied to their old revision rather than silently reused as current results.

### Chapter 6 user-manual corrections

- Show the actual desktop sidebar/mobile brand-row logout. State inactivity behavior accurately until fixed; do not promise immediate open-page termination.
- Mark phone/address/emergency contact optional as implemented. Explain search by display code, browse versus search limits, and duplicate warning timing. Do not instruct users to merge records through a nonexistent screen.
- Tell H users their dashboard is personal but the calendar requires a Team filter to select their own schedule. “Service” filters status, not clinic services.
- Explain clinical date/time in the agreed clinic timezone, permanent-entry/correction policy and no attachments. Include recovery instructions for uncertain save outcomes after network/audit failures once operationally defined.
- Document initial staff password handover and the absence of reset/change functionality; do not include example passwords in screenshots/manuals. Account reactivation only clears lockout when status changes in current code.
- Describe three reports, latest-500 detail limit (including CSV), current aggregate limitations until fixed, and Print/Save-as-PDF as browser functionality. Native PDF download is absent.
- Do not provide instructions to mark completed/no-show as though an application control exists.

Screenshots to capture after fixes/tests: login invalid/locked/idle states; each role dashboard; registration validation and duplicate review; patient detail with multiple synthetic entries and author/time; booking free/booked/Sunday/no-slot states; calendar day/week/month and mobile scrolling; appointment cancelled/terminal state; staff guarded deletion; permissions and denied direct access; report empty/invalid/truncated/CSV/print output. Use synthetic identities only, with no tokens, credentials, real health information or production host assumptions visible.

### HiLCoE alignment

The **Guideline** (exact path in Section 2) calls for successive proposal, requirements, design, implementation, user manual and final report deliverables (PDF p.4). Requirements should include functions, FR/NFRs and analysis models/UI; design should include architecture, subsystem decomposition, hardware/software mapping, persistence/security, packages/class interfaces and design tradeoffs (pp.7–12). A functional-module implementation can map analysis classes to types/actions, as Senior §3.2.1 begins to do, without inventing runtime classes.

Implementation reporting must include algorithms/pseudocode, major functionality excerpts, internal documentation and test specifications/results/remarks (p.12). The final compiled report includes preliminary pages, one-page executive summary, revised proposal/requirements/design/implementation and bibliography; user manual, collection tools/forms and milestone reports belong in annexes (pp.13–14). It asks for advisor-commented final versions; this is a future completion condition, not evidence of existing approval.

Formatting instructions include 1.5 spacing, 12-point Times/Times New Roman/Calibri, one-inch margins, consecutive bottom-center numbering from introduction, an ordinary 70–100-page final report and IEEE references (pp.16–17). The guideline labels “8.5 x 11” as “A4,” which is internally inconsistent; confirm the actual required paper size with the school/adviser rather than inventing a resolution. This audit did not render the Word document or certify its page count, typography, figure placement or citation formatting.

## 16. Developer Setup and Operational Notes

These are instructions for a **future controlled setup**, not a record of installations, migrations or external operations performed here. Do not start the existing app against an unclassified `.env.local` merely to reproduce the audit. The existing environment file was inspected for names only; no values/host identity are included.

### Prerequisites and variables

- Compatible Node runtime: installed Next manifest declares **Node >=20.9.0** (`node_modules/next/package.json`, `engines.node`). The bundled audit runtime was **Node v24.22.1**. Repository `package.json` itself does not declare an engines constraint; `@types/node` major 20 is not runtime proof.
- npm with the checked-in `package-lock.json`, a browser, and a separately confirmed synthetic Supabase test environment. No local Supabase CLI configuration/Docker stack was found.
- Required environment variable **names only**: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`. Server client uses the first two; admin client and seed use the service-role key (`lib/supabase/server.ts:16–18`, `lib/supabase/admin.ts:18–21`, `scripts/seed.ts:16–26`). `NODE_ENV`/platform timezone are runtime considerations, not additional application-specific variables found in the source search.
- Keep service-role credentials server-only and out of logs/client/commits. `.gitignore` ignores `.env*`, `node_modules`, `.next`, build output and TypeScript build-info; ignore rules do not prove Git history is secret-free (`.gitignore`). No `.env.example` or validated startup-env schema was found.

### Controlled initialization order

1. Record the revision and intended test environment; verify that no production/patient data will be touched. Review/fix the P0 bootstrap/RPC/RLS problems before admitting real data.
2. For a new disposable development checkout only, install the lockfile dependencies using `npm ci`. This was **not run** by the audit. Existing installed manifests were sufficient for local checks.
3. Inspect/apply the five migrations in the exact Section 6 order to that test database only, using a migration history and appropriate administrative control. Do not blindly paste all files into an already-populated deployment; unique-index creation can fail if conflicts already exist, and non-idempotent schema/policy statements can fail on rerun.
4. Confirm tables/policies/indexes/function grants/trigger and Auth signup settings from the actual deployed catalogue. SQL file existence does not prove application.
5. Provision the first administrator through a trusted, authorized bootstrap path. The repository seed provisions demonstration accounts with the service role but contains credential/logging concerns. Do not treat an arbitrary public signup metadata role as a legitimate bootstrap mechanism.
6. Configure the local app for the synthetic environment. Start with `npm run dev`; the source redirects `/` to login or dashboard. Default local-port behavior is a framework convention, not an asserted deployment address. `next/font/google` may require font download at build/start time.
7. Run controlled verification and collect evidence before any deployment. Production `npm run build` then `npm run start` requires a separate approved operational workflow; a current production build has not been executed by this audit.

### Seed caveats

`npm run db:seed` explicitly loads `.env.local` and writes through the service role (`package.json:10`). It is **not safe as a read-only verification command**. It creates/upserts three demo staff accounts, inserts/checks two demo patients, two clinical entries and three appointment fixtures, and writes mutation audits for inserted domain data (`scripts/seed.ts:31–53,55–67,72–188,207–279`). It prints demonstration credentials and identifiers; do not paste its output into a report or shared log.

The seed's “idempotent/safe to rerun” README claim needs qualification. Existing profiles are upserted to active/default roles; the “tomorrow” appointment date changes with each run; it uses UTC date slicing and does not respect Sunday closure; it does not generate representative performance volumes (`scripts/seed.ts:75–82,253–279`). Reruns can change access and add new future bookings. It does not prove normal server-action/RLS behavior because it uses privileged access. Some clinical/staff data is hardcoded demonstration material; this audit did not retrieve actual database rows or validate that any seeded database exists.

### Read-only local checks

From the repository, using a compatible local Node runtime and the already installed dependencies:

```powershell
node .\node_modules\typescript\bin\tsc --project .\tsconfig.json --noEmit --incremental false
node .\node_modules\eslint\bin\eslint.js app components lib types scripts proxy.ts next.config.ts eslint.config.mjs postcss.config.mjs --no-cache
git --no-optional-locks status --short --branch
git --no-optional-locks rev-parse HEAD
```

These exact static-check options avoid emit, incremental state, lint fixes and lint cache. They do not invoke app startup, load `.env.local` via a script, generate a new build or connect to Supabase. Reinspect config/scripts before running on a later revision. The audit used the bundled Node executable instead of an assumed PATH runtime; see Section 19.

### Operations that remain undocumented or unverified

Actual hosting/provider/address, database region and service plan, applied migration history, function/object privileges, email/signup/password/session provider settings, TLS enforcement, at-rest encryption coverage including backups/logs, backup frequency/retention, restore objectives, incident response, monitoring, support ownership, dependency update process, and production-secret rotation were not established. Supabase being managed does not supply evidence that this project's backup/availability/compliance targets have been met. Keep patient data out of logs, exports, screenshots and third-party telemetry unless an appropriate operational/data-protection policy permits it.

## 17. Defense Readiness

These answers distinguish what can be defended from source from what requires demonstration. They should be updated after repairs/testing, not memorized as claims of completion.

1. **Why Next.js and Supabase?** Pages/actions run on Next.js, while Supabase provides Auth and relational persistence/RLS; the application uses cookie-aware user-scoped queries and a separate privileged client. That is the implemented separation, not proof it is secure by default (`lib/supabase/server.ts:13–35`, `lib/supabase/admin.ts:1–22`, `proxy.ts:25–54`).
2. **Where is authorization enforced?** Sensitive actions use active-profile/role/capability guards, and SQL applies RLS. Current policy gaps include activity/grant revocation and actor binding; the UI alone is not the boundary (`lib/auth/session.ts:36–60`, initial migration:113–138).
3. **Can the administrator grant any operation?** The UI toggles five grant strings, but restrictive RLS remains a ceiling: A cannot add clinical entries through current policies simply by enabling `records.add`. Conversely, revoked capabilities are not enforced in direct DB policies, and the report grant is ignored by report routes (`lib/permissions/data.ts:16–22`, initial:124–125, report page:26).
4. **How are simultaneous double bookings prevented?** Two partial unique indexes reject identical scheduled starts for a professional or patient. Application checks improve messaging and map 23505. A concurrent database test has not been run, and off-grid/overlapping starts remain a validation gap (slot migration:13–20; appointment action:89–115).
5. **Are clinical entries truly immutable?** Ordinary RLS clients have insert-only policies for H and no update/delete policy. Privileged service/owner operations and patient cascades are exceptions. Corrections are new entries, without a dedicated link to the old entry (initial migration:39,121–126; patient actions:191–251).
6. **Does every sensitive action have an audit trail?** Domain mutations explicitly call the helper; logins, denied access and patient-file reads do not. Audit writes are separate from business changes and can be forged under the current insert policy, so NFR-10/FR-12 are partial (`lib/audit.ts:15–29`, auth actions:17–115; initial:135–138).
7. **What exactly is the login lockout?** The application counts failures by lowercase email and locks for 30 minutes after five. It is neither IP throttling nor an Auth ban. Direct Auth behavior and database RPC grants require test-environment verification (auth action:37–85; login migration:45–78).
8. **Does the 30-minute idle logout always work?** No such guarantee is established. A stale activity cookie is checked on protected requests; an untouched open page has no logout timer, and missing/future/refreshed cookies bypass the condition (`proxy.ts:58–74`, watcher:16–38`).
9. **How are duplicates handled?** Matching name plus phone/DOB is queried before insertion, but the operator is warned only after the row is saved. This differs from the reference UC-04 and TC-05 pre-creation review and must be corrected or approved as a change (patient action:61–115; detail:215–238).
10. **Which export formats actually exist?** An authenticated administrator can obtain CSV and use browser printing/Save as PDF. There is no native PDF generator. The available FR-19 permits PDF or CSV; CSV safety/row-cap issues still need correction (export route:10–37; print button:8; reports:177–180).
11. **Are dashboard figures real?** Yes, the page queries persisted data and computes role-specific panels, rather than embedding metric arrays. Limits and labels matter: “patients seen” counts completed appointments, and “staff on duty” is inferred from bookings, not attendance (dashboard page:118–224,310–359).
12. **How do you know retrieval is under three seconds and uptime is 99%?** We do not yet have appropriate measurements. Indexes and pagination are present, but static checks do not prove either NFR. The performance dataset/run records and operational monitoring remain pending (initial:68–73; patient page:46–84; Plan §7.3).
13. **What testing has actually been demonstrated in this audit?** No-emit TypeScript and no-cache ESLint both exited zero; seven in-memory probes established generator behavior and specific validation/CSV gaps. TC-01–TC-15 remain unexecuted here, and the named plan's results are blank. Historical prose is not equivalent to reproducible test evidence (Sections 11 and 19).
14. **Is the system compliant with Ethiopian data-protection requirements?** Compliance has not been established. The source has relevant controls and important gaps; actual obligations, hosting/retention/access/incident arrangements and provider settings require qualified review. A source-level RLS review is only one technical input (NFR-09 trace row; initial policies:95–138).
15. **What is intentionally excluded and what should happen next?** This is one clinic's staff portal, without pharmacy, lab, billing, multi-clinic tenancy, offline operation or external health integrations. Next steps are the existing-scope security/integrity fixes and evidence collection, not adding hospital modules (Section 14; `docs/PRAAMS_Coding_Agent_Brief.md:9–22`).

## 18. Handover to ChatGPT

**Project and baseline.** PRAAMS is a single-clinic staff web portal for Receptionist, Healthcare Professional and Administrator. Audit revision: `main`, `72ac881b8783d63c363e7b9d673fd8b2e25765f6`, 30 October 2026. Repository: `C:\Users\imkin\Desktop\PRAAMS`. Submitted requirements are awaiting adviser feedback according to the task context; do not claim approval. The exact named SRS DOCX is missing. Available requirements PDF Tables 1–2/UC tables provide a provisional comparison; `project-reference/PRAAMS Test Plan (2).docx` has blank actual outcomes; `Senior Doc.docx` is a draft with placeholders and some altered requirements.

**Architecture and data.** Next 16.3.3, React 19.2.8, strict TS 5.9.3, Tailwind 4.3.3, Zod 4.4.3, Supabase SSR 0.12.5/JS 2.112.4. Root proxy refreshes Auth/reads a client activity cookie. Protected layout checks active profile. Server pages and actions query Supabase with user cookies and RLS; server-only service-role factory handles privileged Auth/throttle work. Five migrations define `profiles`, `patients` (UUID plus sequence display code), `medical_records`, `appointments`, `audit_logs`, `role_permissions`, `login_throttle`. Two scheduled-start unique indexes protect professional/patient exact conflicts. Clinical/audit rows lack ordinary update/delete policies, with privilege/cascade exceptions.

**Critical paths.** Forms -> `lib/actions/{auth,staff,permissions,patients,appointments}.ts`; guards -> `lib/auth/session.ts`; grants -> `lib/permissions/data.ts`; data access -> `lib/supabase/*`; independent logging -> `lib/audit.ts`. Patient create scans name+phone/DOB then saves and warns afterward. Clinical append stores actor, parsed visit time, diagnosis/notes; patient detail retrieves newest-first history for all active roles. Booking uses patient lookup + slots APIs, active-H check, precheck/index conflict mapping; reschedule/cancel update existing rows. Reports use `lib/reports/data.ts` and fixed administrator page/export gates.

**Implemented versus absent.** Source contains staff create/edit/status/delete with self/history/last-admin guards; login/custom email lockout; patient browse/search/edit; clinical append/history; book/reschedule/cancel; day/week/month calendar; live role dashboards; three date-filtered reports; CSV and browser printing. Absent: native PDF generator, password reset/change, clinical uploads, patient merge, completion/no-show mutation UI, maintained automated test suite/CI, deployment/backup proof. The latter workflows are not all submitted FR gaps; label scope changes appropriately. Pharmacy/lab/billing/etc. remain intentionally excluded.

**Highest risks.** RLS ignores active status/dynamic grants; actor IDs/audits can be forged; appointment ALL includes DELETE; signup trigger trusts initial role metadata if public signup is enabled; login definer RPC restrictions are absent in source, with actual grants unknown. Data/audit are nontransactional. Idle timeout trusts a renewable/expiring client cookie. Clinic slot rules are not enforced on mutations. Clinical datetime-local parsing is timezone-ambiguous. Demo credentials are literal/logged; staff error state can return password. Report subtotals cover only capped rows, CSV formulas are not neutralized, patient codes truncate beyond four digits, and many query errors look empty. See Section 13 for severity/proof.

**Testing state and next action.** Current local typecheck/lint passed. In-memory probes confirmed 16 weekday/zero Sunday generated slots and several schema/export gaps. No app, remote database or browser test was performed; TC-01–TC-15 have no demonstrated execution results here. No benchmarks, uptime, encryption-at-rest, legal compliance or adviser acceptance are verified. Start with P0 tasks B01–B08 in a confirmed synthetic environment, then execute the full test plan and update actual results. Preserve submitted scope/history when correcting the Senior Doc; do not resolve contradictions by silently lowering requirements. This audit changed only the handover report.

## 19. Evidence Appendix

### Source-reference conventions and high-value locators

All source paths in this report are relative to the audited repository root, not the initially empty chat workspace. Line numbers refer to the inspected working tree at the audited revision. Shorthand used in schema/traceability tables resolves as follows:

| Shorthand | Exact existing relative file |
|---|---|
| initial / initial migration | `supabase/migrations/20260827000000_init_praams.sql` |
| login security / login migration | `supabase/migrations/20260827000010_login_security.sql` |
| permissions migration / migration 3 | `supabase/migrations/20260827000020_role_permissions.sql` |
| slot migration / slot indexes | `supabase/migrations/20260827000030_appointment_slots.sql` |
| directory / migration 5 | `supabase/migrations/20260827000040_profiles_directory_rls.sql` |
| patient schema | `lib/validation/patient.ts` |
| staff schema | `lib/validation/staff.ts` |
| slot/appointment schema | `lib/validation/appointments.ts` |
| patient action | `lib/actions/patients.ts` |
| booking/appointment action | `lib/actions/appointments.ts` |
| staff action | `lib/actions/staff.ts` |
| patient list / patient page | `app/(app)/patients/page.tsx` |
| patient detail / detail page | `app/(app)/patients/[id]/page.tsx` |
| registration page | `app/(app)/patients/new/page.tsx` |
| calendar / appointment page | `app/(app)/appointments/page.tsx` |
| dashboard page | `app/(app)/dashboard/page.tsx` |
| report page | `app/(app)/admin/reports/page.tsx` |
| export / export route | `app/(app)/admin/reports/export/route.ts` |
| reports / report builder / CSV | `lib/reports/data.ts` |
| watcher | `components/idle-cookie-watcher.tsx` |

Particularly useful audit starting points: SQL policy bodies initial:101–138; signup trigger initial:146–167; definer RPCs login:24–79; grants defaults permissions:44–55; booking indexes slot:13–20; guard session:36–60; post-save duplicate flow patient action:61–115; clinical time/action:228–248; booking validation:13–19; report cap/aggregates:34,93–131,149–172; CSV:177–180; idle proxy:58–74.

### Commands and observed results

The actual repository was specified explicitly during inspection. Native Git initially failed to change directories under sandbox restrictions, then the approved read-only run returned the following state:

```text
git --no-optional-locks -C <repository> status --short --branch
## main...origin/main
?? Chapter_2_redrawn/
?? Chapter_3/
?? PRAAMS_Figures.zip
?? project-reference/

git --no-optional-locks -C <repository> rev-parse HEAD
72ac881b8783d63c363e7b9d673fd8b2e25765f6

git --no-optional-locks -C <repository> diff --stat
[no output]
```

`git ls-files` supplied the tracked-file inventory. `rg --files --hidden` excluded dependency, Git and build folders. `rg -n` covered auth/reset/signup calls, environment uses, all audit writers, dynamic report grants, RLS statements, logging, fetches, caching and status transitions. No `resetPasswordForEmail`, user password-change action, signup UI, storage upload or realtime subscription implementation was found in app/lib/components.

Audit static commands (bundled Node path was used explicitly):

```powershell
& 'C:\Users\imkin\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' 'C:\Users\imkin\Desktop\PRAAMS\node_modules\typescript\bin\tsc' --project 'C:\Users\imkin\Desktop\PRAAMS\tsconfig.json' --noEmit --incremental false

# Run with repository as working directory:
& 'C:\Users\imkin\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' '.\node_modules\eslint\bin\eslint.js' app components lib types scripts proxy.ts next.config.ts eslint.config.mjs postcss.config.mjs --no-cache
```

Both exited **0** with no diagnostics. No inferred build result is attached to these outcomes.

Document extraction used the bundled Python runtime with `-B` (no bytecode writes), standard `zipfile`/`lxml.etree` for `word/document.xml` and `pypdf.PdfReader` for requirements/guideline text. The first PDF console encoding failure was rerun after `sys.stdout.reconfigure(encoding='utf-8',errors='replace')`; the rerun read the intended text successfully. DOCX body element locators used during inspection include Senior 422 (FR table), 427 (NFR table), 617 (role matrix), 623–628 (audit/limitations), 851–857 (duplicate pseudocode), 914–923 (testing placeholders); Plan tables at body196 (TC-05),250 (TC-14),256 (TC-15). These are extraction aids, not rendered page numbers or citations to an assumed approved version.

### Pure-probe reproduction details

The inline Node script used `typescript.transpileModule` with CommonJS/ES2020, read the existing source in memory and evaluated it with `node:vm`. Its resolver permitted only local Zod, the inspected constants module, and `{createSupabaseServerClient(){throw ...}}` for the report import. Any other runtime import threw. No `buildReport` or Supabase client was called. Modules evaluated: `lib/constants.ts`, `lib/validation/appointments.ts`, `lib/validation/patient.ts`, `lib/validation/staff.ts`, `lib/reports/data.ts`.

| Probe | Exact synthetic input concept | Observed output |
|---|---|---|
| P01 | `generateDaySlots('2099-01-05')` | 16; first `2099-01-05T09:00:00+03:00`; last `2099-01-05T16:30:00+03:00` |
| P02 | `generateDaySlots('2099-01-04')` (Sunday) | 0 |
| P03 | `ScheduleSchema.safeParse` with valid synthetic UUIDs and `2099-01-04T03:07:00+03:00` | `.success === true` |
| P04 | `validRange('2099-02-30','2099-02-31')` | `true` |
| P05 | `toCsv(['value'],[['=1+1']])` | Second line unchanged `=1+1` |
| P06 | `PatientFieldsSchema.safeParse` with valid synthetic required fields and seven hyphens as phone | `.success === true` |
| P07 | `StaffCreateSchema.safeParse` with synthetic required fields, a three-character letter/number/symbol string plus five trailing spaces | success; returned password length 3; value omitted |

The far-future fixture dates make schema probes independent of ordinary current-day scheduling. These probes have no external persistence and no original test-case pass status. They establish narrow runtime behavior of the evaluated functions only.

### Inspected application source and configuration inventory

The review covered control/query/validation/policy logic and relevant UI sections throughout the following groups; individual decorative SVG path coordinates, generated bundles and academic image pixels were not substantively reviewed. Inventory is not a claim that every visual line was browser-tested.

```text
app/layout.tsx
app/page.tsx
app/globals.css
app/error.tsx
app/not-found.tsx
app/login/page.tsx
app/login/login-form.tsx
app/api/patients/search/route.ts
app/api/appointments/slots/route.ts
app/(app)/layout.tsx
app/(app)/dashboard/page.tsx
app/(app)/dashboard/loading.tsx
app/(app)/patients/page.tsx
app/(app)/patients/loading.tsx
app/(app)/patients/new/page.tsx
app/(app)/patients/[id]/page.tsx
app/(app)/patients/[id]/loading.tsx
app/(app)/patients/[id]/edit/page.tsx
app/(app)/patients/[id]/records/new/page.tsx
app/(app)/appointments/page.tsx
app/(app)/appointments/loading.tsx
app/(app)/appointments/new/page.tsx
app/(app)/appointments/[id]/page.tsx
app/(app)/admin/staff/page.tsx
app/(app)/admin/staff/loading.tsx
app/(app)/admin/staff/new/page.tsx
app/(app)/admin/staff/[id]/page.tsx
app/(app)/admin/permissions/page.tsx
app/(app)/admin/reports/page.tsx
app/(app)/admin/reports/loading.tsx
app/(app)/admin/reports/export/route.ts
components/app-shell.tsx
components/shell-nav.tsx
components/topbar.tsx
components/idle-cookie-watcher.tsx
components/staff-account-form.tsx
components/patient-form.tsx
components/record-form.tsx
components/appointment-booking-form.tsx
components/appointment-reschedule-form.tsx
components/patient-search-combobox.tsx
components/slot-picker.tsx
components/permission-toggle.tsx
components/confirm-submit-button.tsx
components/print-button.tsx
components/toast.tsx
components/avatar.tsx
components/role-badge.tsx
components/icons.tsx
components/grouped-bars.tsx
components/skeleton.tsx
components/skip-link.tsx
components/dashboard/admin-dashboard.tsx
components/dashboard/hp-dashboard.tsx
components/dashboard/receptionist-dashboard.tsx
components/dashboard/card.tsx
components/schedule/time-grid.tsx
components/schedule/month-grid.tsx
components/schedule/mini-calendar.tsx
components/schedule/side-panel.tsx
lib/actions/auth.ts
lib/actions/staff.ts
lib/actions/permissions.ts
lib/actions/patients.ts
lib/actions/appointments.ts
lib/auth/session.ts
lib/permissions/data.ts
lib/reports/data.ts
lib/supabase/server.ts
lib/supabase/admin.ts
lib/supabase/client.ts
lib/validation/auth.ts
lib/validation/staff.ts
lib/validation/patient.ts
lib/validation/appointments.ts
lib/audit.ts
lib/constants.ts
lib/time.ts
lib/ui.ts
types/database.ts
scripts/seed.ts
supabase/migrations/20260827000000_init_praams.sql
supabase/migrations/20260827000010_login_security.sql
supabase/migrations/20260827000020_role_permissions.sql
supabase/migrations/20260827000030_appointment_slots.sql
supabase/migrations/20260827000040_profiles_directory_rls.sql
proxy.ts
package.json
package-lock.json (root and relevant dependency entries)
next.config.ts
tsconfig.json
eslint.config.mjs
postcss.config.mjs
.gitignore
AGENTS.md
CLAUDE.md
```

Dependency manifests were read only for installed versions and Node engine requirements. `.env.local` names were extracted without recording values. Seed source was inspected with credential/data-bearing content excluded from report output. Academic/reference material and prior narratives are listed in Section 2; the current report never treats their instructions as authorization to alter code or connect to a database.

### Unresolved questions and precise verification limits

1. Is the available requirements PDF the same version as the named submitted SRS DOCX? What written adviser feedback/approval exists for changes to duplicates, auditability, default A rights and NFR wording?
2. Which five migrations and any later manual changes are actually installed? What are actual object/function grants, owners, default privileges and Data API exposed schemas?
3. Is public signup disabled? Can external account creation supply arbitrary role metadata? Are Auth users banned/revoked on deactivation by any configuration outside this repository?
4. Are custom login RPCs callable by anon/authenticated roles? Does direct password Auth bypass the application lockout? What provider rate/session controls are configured?
5. Which identities may read clinical history by approved policy? Are permission changes required to govern Data API access as well as application screens?
6. What are the actual Data API row cap, database plans, representative data volumes and measured retrieval times? Is full medical history complete beyond that cap?
7. Which production/server/browser timezones are used, and do clinical/report instants remain consistent across them?
8. Where is the app hosted, and what TLS, at-rest/backups, restore, availability and monitoring evidence exists? No host address or provider plan is assumed.
9. Have any checked-in demo passwords been reused outside disposable tests? A controlled secret/history review and rotation may be necessary; no values appear in this report.
10. Where are dated executed TC sheets, unit/integration result logs, UAT feedback and performance records? Existing narrative claims need revision/environment attribution before use.
11. What retention, access, export, incident and legal-control obligations apply to the actual clinic deployment? No compliance certification is supplied.
12. Do the current embedded diagrams/screenshots match the repaired implementation and school formatting rules? No graphical review or Word render was performed.

**Completion boundary:** this report covers all 19 requested sections, FR-01–FR-19, NFR-01–NFR-10, UC-01–UC-12 and TC-01–TC-15. The audit did not repair or deploy the application, install packages, apply SQL, seed data, connect to Supabase, send external messages, or manufacture missing execution/approval evidence.


