# PRAAMS defect log

All defects below are OPEN. No application fixes were made. The plan defines Critical as unauthorized access or data loss and High as a core use case being unavailable. Medium/Low are assigned provisionally to lesser integrity, validation or presentation defects; supplemental unit expectations are identified explicitly and are not substituted for Word expected results.

## DEF-001 — Medium: Scheduling write validation accepts a closed-day, off-hours, unaligned instant

Status: OPEN. Environment: ENV-02 local browser / ENV-03 local DB; unit evidence where stated. Executed dates: 2026-11-02 EAT; exact per-event times are in the referenced artifacts.

Scope: TC-10 supplemental / FR-13–15. Source: `lib/validation/appointments.ts; supabase/migrations/20260827000030_appointment_slots.sql`.

Reproduce: Parse a synthetic booking at Sunday 2099-01-04 03:07 EAT with ScheduleSchema. For the DB check, use a local Receptionist session to insert 2026-11-08 03:07 EAT.

Expected: Reject an instant outside the slot generator domain.

Observed: Schema returned success=true; a separate role-scoped local REST insert returned HTTP 201 and a saved Sunday/off-hours row. UI slot selection itself was not bypassed in the original happy-path case.

Evidence: evidence/unit-results.json UNIT-010; evidence/LOG-022-rls-results.json RLS-SLOT-001.

## DEF-002 — Low: Future-only schema accepts a timestamp thirty seconds in the past

Status: OPEN. Environment: ENV-01 source-function sandbox. Executed dates: 2026-11-02 EAT; exact per-event times are in the referenced artifacts.

Scope: TC-10 supplemental / FR-13. Source: `lib/validation/appointments.ts`.

Reproduce: Call ScheduleSchema.safeParse with Date.now()-30000 as the booking instant.

Expected: Reject a past instant under a strict future-only interpretation.

Observed: Schema returned success=true because it allows a 60-second grace period. This test expectation is supplemental; confirm whether the grace period is an approved clock-skew policy. No past appointment was written by this unit test.

Evidence: evidence/unit-results.json UNIT-011.

## DEF-003 — Medium: Report range validator accepts impossible calendar dates

Status: OPEN. Environment: ENV-01 source-function sandbox. Executed dates: 2026-11-02 EAT; exact per-event times are in the referenced artifacts.

Scope: TC-13 supplemental / FR-18. Source: `lib/reports/data.ts`.

Reproduce: Call validRange with 2030-02-30 and 2030-02-31.

Expected: Reject nonexistent calendar dates.

Observed: The real validRange function returned true. Export behavior for this invalid range was not exercised.

Evidence: evidence/unit-results.json UNIT-014.

## DEF-004 — Medium: CSV serialization leaves a formula-leading cell unchanged

Status: OPEN. Environment: ENV-01 source-function sandbox. Executed dates: 2026-11-02 EAT; exact per-event times are in the referenced artifacts.

Scope: TC-13 supplemental / FR-19. Source: `lib/reports/data.ts`.

Reproduce: Call toCsv with a synthetic formula-leading cell; inspect the second output line.

Expected: Apply a safe text-serialization policy for formula-leading user-controlled cells (supplemental security expectation).

Observed: The formula-leading cell was emitted unchanged. No spreadsheet formula execution or external action was attempted.

Evidence: evidence/unit-results.json UNIT-018; evidence/pure-tests.cjs.

## DEF-005 — Low: CSV serializer fails to quote carriage-return-only cells

Status: OPEN. Environment: ENV-01 source-function sandbox. Executed dates: 2026-11-02 EAT; exact per-event times are in the referenced artifacts.

Scope: TC-13 supplemental / FR-19. Source: `lib/reports/data.ts`.

Reproduce: Call toCsv with one cell containing an embedded carriage return and no line feed.

Expected: Quote the cell so embedded record separators are preserved.

Observed: The cell was not quoted. Comma, quote, and line-feed cases passed.

Evidence: evidence/unit-results.json UNIT-019.

## DEF-006 — Low: Patient phone validator accepts punctuation without any digits

Status: OPEN. Environment: ENV-01 source-function sandbox. Executed dates: 2026-11-02 EAT; exact per-event times are in the referenced artifacts.

Scope: TC-05 supplemental / FR-06. Source: `lib/validation/patient.ts`.

Reproduce: Parse otherwise valid synthetic demographics with seven dash characters as phone.

Expected: Reject a punctuation-only telephone number (supplemental data-quality expectation).

Observed: PatientFieldsSchema returned success=true; persistence of this phone value was not tested.

Evidence: evidence/unit-results.json UNIT-023.

## DEF-007 — Low: Password trim occurs after length/pattern validation

Status: OPEN. Environment: ENV-01 source-function sandbox. Executed dates: 2026-11-02 EAT; exact per-event times are in the referenced artifacts.

Scope: TC-03 supplemental / NFR-03. Source: `lib/validation/staff.ts`.

Reproduce: Construct a three-character letter/number/symbol value padded with five spaces; parse with StaffCreateSchema. Do not use an actual account password.

Expected: The transformed password should still satisfy the stated minimum policy.

Observed: StaffCreateSchema accepted the padded input before returning a trimmed value shorter than the eight-character policy. Supabase Auth acceptance of that password was not tested.

Evidence: evidence/unit-results.json UNIT-026.

## DEF-008 — Medium: Duplicate patient is saved before receptionist review

Status: OPEN. Environment: ENV-02 local browser / ENV-03 local DB; unit evidence where stated. Executed dates: 2026-11-02 EAT; exact per-event times are in the referenced artifacts.

Scope: TC-05 step 3 / UC-04 / FR-07. Source: `lib/actions/patients.ts`.

Reproduce: Register a synthetic patient, then submit the same full name, phone, and date of birth again through /patients/new. Inspect saved rows before any review/confirmation.

Expected: Notify the receptionist for review before creating a new record, exactly as the Word plan states.

Observed: Two saved patient rows existed immediately after the second submission; the duplicate notice appeared on the already-created detail record. The isolated action unit test independently reached insert before review.

Evidence: evidence/browser-initial-attempt-results.json TC-05/3; evidence/TC-05-step-3.txt; evidence/TC-05-step-3.png; evidence/unit-results.json UNIT-027.

## DEF-009 — Medium: Unauthorized report route redirects without a clear denial message

Status: OPEN. Environment: ENV-02 local browser / ENV-03 local DB; unit evidence where stated. Executed dates: 2026-11-02 EAT; exact per-event times are in the referenced artifacts.

Scope: TC-14 step 1 / FR-03. Source: `lib/auth/session.ts; app/(app)/admin/reports/page.tsx`.

Reproduce: Log in as the synthetic Receptionist and navigate directly to /admin/reports.

Expected: Deny access with a clear message and hide report content.

Observed: The user was redirected to /dashboard and report content was hidden, but no explicit access-denied message was displayed. This finding does not claim the ordinary Receptionist could read the report.

Evidence: evidence/browser-followup-results.json TC-14/1; evidence/TC-14-step-1.txt.

## DEF-010 — Medium: Denied report/audit-read attempts create no audit entry

Status: OPEN. Environment: ENV-02 local browser / ENV-03 local DB; unit evidence where stated. Executed dates: 2026-11-02 EAT; exact per-event times are in the referenced artifacts.

Scope: TC-14 step 3 / NFR-10. Source: `lib/auth/session.ts; lib/audit.ts`.

Reproduce: Capture Administrator audit IDs, attempt the report URL and audit_logs SELECT with a Receptionist session, then compare Administrator audit IDs/actions.

Expected: A denied-access audit entry exists.

Observed: No new audit rows were present after the denied attempts. Successful data-change audits were present, so the administrator query was not simply empty.

Evidence: evidence/browser-followup-results.json TC-14/3; evidence/TC-14-step-3.txt; evidence/LOG-028-final-verification.json.

## DEF-011 — Medium: Untouched page does not automatically terminate at the inactivity threshold

Status: OPEN. Environment: ENV-02 local browser / ENV-03 local DB; unit evidence where stated. Executed dates: 2026-11-02 EAT; exact per-event times are in the referenced artifacts.

Scope: TC-15 step 1 / FR-05. Source: `components/idle-cookie-watcher.tsx; proxy.ts`.

Reproduce: Leave a real synthetic Healthcare Professional session untouched beyond 30 minutes; observe the URL and page without changing clocks/cookies. Then request a protected record.

Expected: Session expires automatically while idle; the following protected action returns to login.

Observed: A real untouched session remained on http://127.0.0.1:3300/dashboard after 1805007 ms (30 minutes 5 seconds). The subsequent protected patient request ended at /login?reason=idle. Request-triggered logout passed; automatic open-page termination failed.

Evidence: evidence/idle-results.json; evidence/TC-15-after-idle.txt; evidence/TC-15-after-request.txt.

## DEF-012 — Medium: Database permits arbitrary overlapping 30-minute appointments

Status: OPEN. Environment: ENV-02 local browser / ENV-03 local DB; unit evidence where stated. Executed dates: 2026-11-02 EAT; exact per-event times are in the referenced artifacts.

Scope: TC-10 supplemental / FR-15. Source: `supabase/migrations/20260827000030_appointment_slots.sql`.

Reproduce: Using separate authenticated Receptionist sessions, verify one exact-start winner at 09:00 EAT; then insert a different patient at 09:15 for the same professional.

Expected: Reject overlapping 30-minute intervals; distinguish this from exact-start uniqueness.

Observed: The exact-start concurrent test saved only one row, but the overlapping 09:15 insert returned HTTP 201 and persisted another row. The supplemental probe used direct role-scoped REST, not the UI slot picker.

Evidence: evidence/LOG-022-rls-results.json CONCURRENCY-001 / CONCURRENCY-002.

## DEF-013 — Critical: Untrusted signup can self-assign Administrator and read audit records

Status: OPEN. Environment: ENV-02 local browser / ENV-03 local DB; unit evidence where stated. Executed dates: 2026-11-02 EAT; exact per-event times are in the referenced artifacts.

Scope: FR-03 / NFR-09 / supplemental security. Source: `supabase/migrations/20260827000000_init_praams.sql`.

Reproduce: On the isolated local Auth API only, sign up a fresh synthetic email using the anon client and user metadata role=administrator. Use that resulting user session to SELECT audit_logs.

Expected: Untrusted account metadata must not grant administrator authority or access to administrator-only data.

Observed: The trigger created an administrator profile. The newly signed-up user session read administrator-only audit rows (HTTP 200). No service-role key was used for signup or that audit read. The local Auth profile allowed signup; cloud signup settings were never queried or tested.

Evidence: evidence/LOG-022-rls-results.json RLS-SIGNUP-001.

## DEF-014 — Critical: Revoked Receptionist capability is bypassed through role-scoped REST

Status: OPEN. Environment: ENV-02 local browser / ENV-03 local DB; unit evidence where stated. Executed dates: 2026-11-02 EAT; exact per-event times are in the referenced artifacts.

Scope: TC-04 step 3 / UC-03 / FR-03–04 / NFR-09. Source: `supabase/migrations/20260827000000_init_praams.sql; supabase/migrations/20260827000020_role_permissions.sql`.

Reproduce: As Administrator revoke Receptionist patients.create. Confirm a fresh Receptionist login cannot open /patients/new. Using that role user session, insert a synthetic patient through the local REST API. Restore the original grant afterward.

Expected: The configured denial must constrain the Receptionist at the database boundary as well as in the app.

Observed: The application denied the form, but the same role inserted a patient successfully through REST while its grant was absent. The initial permission grant was restored; the created synthetic probe row was retained as evidence.

Evidence: evidence/browser-initial-supplemental.json SUP-RLS-CAPABILITY; evidence/browser-initial-attempt-results.json TC-04/2–3.

## DEF-015 — Medium: Expanded-data patient search exceeds the three-second target in some trials

Status: OPEN. Environment: ENV-02 local browser / ENV-03 local DB; unit evidence where stated. Executed dates: 2026-11-02 EAT; exact per-event times are in the referenced artifacts.

Scope: NFR-01 / NFR-08 / Test Plan section 7.3 supplemental. Source: `app/(app)/patients/page.tsx`.

Reproduce: With 306 synthetic patient rows, authenticate as Receptionist and time five full browser navigations to the PERF-prefix patient search, including visible body retrieval. Retain every trial and workload context.

Expected: Patient search/retrieval remains under three seconds with the expanded single-clinic dataset.

Observed: Actual search trials exceeded 3000 ms in both the initial workload and the sequential recheck. Sequential maximum was approximately 7490 ms. All measured patient-detail trials were under 3000 ms; no general database latency/root cause was established.

Evidence: evidence/LOG-026-performance-recovery.json; evidence/LOG-027-performance-recovery-recheck.json; evidence/PERF-search.txt.

## Source-only observations and remaining verification

The original scripts/seed.ts contains fixed demo credentials and prints credentials; it was inspected but never executed, copied into the isolated app, or included in this package. Its actual credential values are omitted. Deployed TLS, encryption at rest, cloud Auth configuration, all audit coverage paths, in-flight crash recovery, and human usability/acceptance remain unverified. These are not invented executed defects.
