# PRAAMS test execution report

Run: PRAAMS_TEST_RUN_20261102_2052_EAT. Test start: 2026-11-02T20:52:58.123740+03:00. Package generated: 2026-11-02T22:10:26.531777+03:00. All user-facing execution times below use EAT, UTC+03:00. Repository: `C:\Users\imkin\Desktop\PRAAMS`; branch `main`; full commit `72ac881b8783d63c363e7b9d673fd8b2e25765f6`. It matches earlier audit commit 72ac881b8783d63c363e7b9d673fd8b2e25765f6. Tested app: http://127.0.0.1:3300 (successful production build); local Supabase: http://127.0.0.1:55421.

## Results and limits

Original Word plan: **{'PASS': 11, 'FAIL': 4}** over 15 cases; **{'PASS': 46, 'FAIL': 5}** over 51 original steps. Supplemental isolated source tests: {'PASS': 20, 'FAIL': 8} over 28 tests. Open observed defects: {'Medium': 9, 'Low': 4, 'Critical': 2}. No defects were fixed or marked resolved. Workflow passes coexist with Critical authorization defects, so the plan exit criteria are not satisfied.

The local Supabase environment was verified empty, unlinked and isolated, initialized from all five existing migrations, then restricted to loopback before synthetic account creation. There were no cloud database operations or existing seed-script executions. Three dedicated role accounts were created; extra staff/security accounts are identified in the inventory. Original source/documents unchanged: {'files_checked': 109, 'changed_or_missing': []}. Existing cloud environment file unchanged: True.

This report is self-contained: all original step descriptions and expected results appear below. The Word Test Plan is the expected-result authority. Files `project-reference/PRAAMS Test Plan.docx` and `(2).docx` differ in bytes but all 51 extracted original step descriptions/expected results match. The exact preferred file was selected, not silently substituted. Its SHA-256 is 986a2c3491e9f6939051403eab29b8a980242f7f718906e1e27369b46575a53c; plan identifier PRAAMS-TP-2026-01, Version 1.0, Sep 1, 2026. The evidence includes the exact extracted baseline, version comparison and strategy text. Text extraction preserves the Word table text; Word formatting is represented as plain text. Adviser approval and unchanged approved SRS status are UNVERIFIED; the available SRS PDF is not proof of approval. Senior Doc, both earlier source packs, requirements PDF, school guideline, source, migrations and seed side effects were inspected.

## Environment and execution

ENV-01: Windows local source-function/static sandbox. Repository `C:\Users\imkin\Desktop\PRAAMS`, branch `main`, commit `72ac881b8783d63c363e7b9d673fd8b2e25765f6`. The commit matches the earlier source audit. Node v24.22.1, npm 10.9.2. Installed package versions: {"next": "16.3.3", "react": "19.2.8", "react-dom": "19.2.8", "@supabase/ssr": "0.12.5", "@supabase/supabase-js": "2.112.4", "typescript": "5.9.3", "zod": "4.4.3", "eslint": "9.39.5", "tsx": "4.23.12"}. No network adapters were available to the isolated unit loader; database/auth/navigation/audit adapters were explicitly in memory.

ENV-02: Actual local production Next.js build, `http://127.0.0.1:3300`, same source copied without cloud `.env` files. Successful `npm run build` recorded in LOG-018. Browser: installed Microsoft Edge 156.0.4314.58, Playwright 1.62.1, headless, 1440×1000, Africa/Nairobi. Browser routes were restricted to localhost/127.0.0.1. Both original-case workflows and timing tests used this production build, despite an incorrect development label in a few initial runner descriptions.

ENV-03: Disposable local Supabase project `praams-test-20261102-2052`, API `http://127.0.0.1:55421`, Postgres `127.0.0.1:55422`, Docker Desktop local desktop-linux named-pipe context. Supabase CLI 3.0.0 (published archive checksum verified); PostgreSQL image 17.11.0.011; Auth v2.197.0; REST v16.5; Kong 2.8.1. Four core services only; storage, Studio, realtime, mail, analytics and edge functions were excluded. Five copied original migrations applied; seven RLS-enabled tables verified. All service ports were verified loopback-only before account creation. Two new test containers were recreated with their generated files preserved to restrict host bindings. The existing test database volume was retained.

The existing configured cloud host was classified as unverified and never used by this testing workflow. No Supabase login/link/db push/remote reset/cloud seed was run. Initial local database inventory: zero users, profiles, patients, medical entries or appointments. All generated identities and patient/medical/appointment data use the PRAAMS TEST / praams-test prefix and synthetic example.invalid emails. Final measured inventory: {"patients": 306, "medical_records": 3, "appointments": 305, "profiles": 5, "audit_logs": 10, "auth_users": 5}. Three dedicated role accounts were created first; one additional staff account was created in TC-03 and one untrusted synthetic signup in the security probe. Large-data fixtures added 300 patients and 300 completed synthetic appointments.

Testing credentials are held in `secrets/.env.testing`, excluded by the run's `.gitignore` and excluded from the upload ZIP. The directory ACL was restricted to the current Windows user and SYSTEM. Names include PRAAMS_TEST_SUPABASE_URL, PRAAMS_TEST_SUPABASE_ANON_KEY, PRAAMS_TEST_SUPABASE_SERVICE_ROLE_KEY, PRAAMS_TEST_ADMIN_EMAIL/PASSWORD, PRAAMS_TEST_RECEPTIONIST_EMAIL/PASSWORD, PRAAMS_TEST_HEALTHCARE_PROFESSIONAL_EMAIL/PASSWORD, PRAAMS_TEST_EXTRA_STAFF_PASSWORD, and PRAAMS_TEST_UNTRUSTED_SIGNUP_EMAIL/PASSWORD. No values are included here. The app received only the local URL/key mapping through its process environment; the original `.env.local` was unchanged.

Cleanup: reset only the synthetic Receptionist lockout after TC-02 and restored its original patients.create grant after TC-04. Test data/accounts and the local stack are retained for review. No production/remote cleanup or data operations were performed. Service-role/admin access was used for setup and persistence verification only; authorization findings use actual role-scoped sessions, explicitly identified in their logs.



Worktree at metadata capture: `?? Chapter_2_redrawn/
?? Chapter_3/
?? PRAAMS_CODEBASE_HANDOVER.md
?? PRAAMS_Figures.zip
?? PRAAMS_IMPLEMENTATION_SOURCE_PACK.md
?? project-reference/`. Pre-existing untracked project-reference/figures/audit packs were retained. Only new testing-evidence files were written in the repository. The running app was an isolated source copy; no application source, existing SQL, RLS policy, credentials, deployment settings, Test Plan or Senior Doc was edited.

Static/source-function checks used ENV-01. Browser workflows used ENV-02 backed by ENV-03. Database privilege probes used distinct authenticated role sessions; admin/service access used only for setup and persistence checks is identified. Two independent Receptionist sessions made concurrent exact-start requests: exactly one persisted; arbitrary 15-minute overlapping starts were tested separately and persisted, DEF-012.

The first isolated build failed because a dependency junction pointed outside Turbopack's root. A physical copy of existing dependencies resolved the test layout; the unchanged production build then passed. Original build failure is retained. Loading-state probes on TC-01/3–4, TC-03/1, TC-07/5 and TC-08/1 initially ran before navigation/authentication completed. Targeted rechecks waited for visible completion; initial artifacts remain, and these timing/selector limitations are not presented as app fixes. Cancellation automation initially mishandled a native dialog; targeted rechecks observed, dismissed, reopened and accepted it. Performance interruption initially hit an ambiguous selector; the separate recheck completed it. Earlier failures/inconclusive automation observations were not erased; use final per-row observations and the retained attempt files together.

## Static and supplemental unit execution

| Check | Actual exit / result | Evidence |
| --- | --- | --- |
| tool_versions | 0 | evidence/LOG-003-tool_versions.json |
| npm_version | 0 | evidence/LOG-004-npm_version.json |
| lint | 0 | evidence/LOG-005-lint.json |
| typescript | 0 | evidence/LOG-006-typescript.json |
| pure_tests | 1 | evidence/LOG-007-pure_tests.json |
| Isolated production build | 0 | evidence/LOG-018-build.json; initial infrastructure failure LOG-018-build-attempt1.json |

| Unit | Requirement trace | Executed observation | Expected | Actual | Status | Defect |
| --- | --- | --- | --- | --- | --- | --- |
| UNIT-001 | FR-14 | weekday produces sixteen slots | 16 | 16 | PASS | — |
| UNIT-002 | FR-14 | Sunday produces no slots | 0 | 0 | PASS | — |
| UNIT-003 | FR-14 | first start is 09:00 EAT | True | True | PASS | — |
| UNIT-004 | FR-14 | last start is 16:30 EAT | True | True | PASS | — |
| UNIT-005 | FR-14 | slot starts are thirty minutes apart | True | True | PASS | — |
| UNIT-006 | FR-17 | EAT date key crosses UTC midnight | True | True | PASS | — |
| UNIT-007 | FR-13 | valid generated booking passes schema | True | True | PASS | — |
| UNIT-008 | FR-13 | invalid UUID rejected | False | False | PASS | — |
| UNIT-009 | FR-13 | invalid timestamp rejected | False | False | PASS | — |
| UNIT-010 | FR-13/15 | write schema rejects Sunday off-hours unaligned start | False | True | FAIL | DEF-001 |
| UNIT-011 | FR-13 | write schema rejects timestamp thirty seconds in past | False | True | FAIL | DEF-002 |
| UNIT-012 | FR-18 | valid report range accepted | True | True | PASS | — |
| UNIT-013 | FR-18 | reversed report range rejected | False | False | PASS | — |
| UNIT-014 | FR-18 | impossible calendar range rejected | False | True | FAIL | DEF-003 |
| UNIT-015 | FR-19 | CSV quotes comma-containing cells | True | True | PASS | — |
| UNIT-016 | FR-19 | CSV doubles embedded quotes | True | True | PASS | — |
| UNIT-017 | FR-19 | CSV quotes line-feed cells | True | True | PASS | — |
| UNIT-018 | FR-19 | CSV protects formula-leading cell | True | False | FAIL | DEF-004 |
| UNIT-019 | FR-19 | CSV quotes carriage-return-only cells | True | False | FAIL | DEF-005 |
| UNIT-020 | FR-06 | valid required demographics accepted | True | True | PASS | — |
| UNIT-021 | FR-06 | future DOB rejected | False | False | PASS | — |
| UNIT-022 | FR-06 | invalid gender rejected | False | False | PASS | — |
| UNIT-023 | FR-06 | punctuation-only phone rejected | False | True | FAIL | DEF-006 |
| UNIT-024 | FR-10 | short diagnosis rejected | False | False | PASS | — |
| UNIT-025 | FR-10 | oversized notes rejected | False | False | PASS | — |
| UNIT-026 | NFR-03 | trimmed password still satisfies minimum | False | True | FAIL | DEF-007 |
| UNIT-027 | FR-07/TC-05 supplemental | duplicate decision pauses before insert for review | False | True | FAIL | DEF-008 |
| UNIT-028 | FR-07/NFR-10 supplemental | duplicate scan precedes insertion and audit follows insert | True | True | PASS | — |

Unit values are outputs of real loaded source functions. The duplicate action used an in-memory database adapter, not persistent integration data; its timing decision was additionally exercised in the browser. No installed repo test suite/script was present; Node built-in node:test was used with installed TypeScript/Zod. Patient search/browser behavior was tested through the actual app; exhaustive helper coverage, age calculation and all boundaries are not claimed. Initial JSON event records are retained. Screenshots/text for rows rechecked with the same filename show the final capture; the initial transient-loading snapshots for those rows were replaced and are not separately available. Do not treat a final screenshot as an initial-attempt screenshot.

## All original planned steps

### TC-01 — Login – Valid Credentials — PASS

Use-case/requirement trace: UC-01.

**Step 1 — PASS**

Original Step Description: Navigate to /login

Original Expected Result: Login page is displayed with email and password fields

Actual Result: Retested /login after startup; both credentials fields displayed.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:45:44.045000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-followup-results.json; evidence/TC-01-step-1.txt; evidence/TC-01-step-1.png. Remarks: Original Word wording preserved. UC-01. Initial automation inspected a pending login before completion; no app code changed.

**Step 2 — PASS**

Original Step Description: Enter a valid, email and password

Original Expected Result: Fields accept input

Actual Result: Entered dedicated synthetic Receptionist credentials; values omitted.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:45:44.590000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-followup-results.json; evidence/TC-01-step-2.txt; evidence/TC-01-step-2.png. Remarks: Original Word wording preserved. UC-01.

**Step 3 — PASS**

Original Step Description: Submit the login form

Original Expected Result: Credentials are validated against stored account records

Actual Result: Submitted valid credentials and waited for completed authentication; observed http://127.0.0.1:3300/dashboard

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:45:46.650000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-followup-results.json; evidence/TC-01-step-3.txt; evidence/TC-01-step-3.png. Remarks: Original Word wording preserved. UC-01. Initial 1.5-second probe ran while button said Signing in; no failed authentication was observed.

**Step 4 — PASS**

Original Step Description: Observe login redirect

Original Expected Result: User is redirected to /dashboard showing role-specific content

Actual Result: Completed redirect displayed /dashboard with synthetic Receptionist identity and role-specific navigation/content.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:45:46.951000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-followup-results.json; evidence/TC-01-step-4.txt; evidence/TC-01-step-4.png. Remarks: Original Word wording preserved. UC-01.

### TC-02 — Login – Invalid Credentials and Account Lockout — PASS

Use-case/requirement trace: UC-01.

**Step 1 — PASS**

Original Step Description: Enter a valid email with an incorrect password and submit

Original Expected Result: An error message is displayed and user remains on the login page

Actual Result: First invalid login response: Incorrect email or password. Please try again. | 

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:38:55.332000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-02-step-1.txt; evidence/TC-02-step-1.png. Remarks: Original Word wording preserved. UC-01.

**Step 2 — PASS**

Original Step Description: Repeat step 1 four more times

Original Expected Result: After the 5th failed attemp the account is temporarily locked

Actual Result: Submitted four additional incorrect passwords; visible response: This account is now locked after 5 consecutive failed attempts. You can try again after 22:09 East Africa Time. | 

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:39:07.986000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-02-step-2.txt; evidence/TC-02-step-2.png. Remarks: Original Word wording preserved. UC-01.

**Step 3 — PASS**

Original Step Description: Attempt to log in again with the correct password while locked

Original Expected Result: Login is rejected with a lockout message, not the normal invalid credentials message

Actual Result: Correct password while locked produced: This account is temporarily locked after too many failed attempts. You can try again after 22:09 East Africa Time. | 

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:39:09.919000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-02-step-3.txt; evidence/TC-02-step-3.png. Remarks: Original Word wording preserved. UC-01.

### TC-03 — Manage Staff Accounts , Create New Staff — PASS

Use-case/requirement trace: UC-02.

**Step 1 — PASS**

Original Step Description: Navigate to /admin/staff and select "Add New Staff"

Original Expected Result: New staff form is displayed

Actual Result: Selected + New account (plan Add New Staff equivalent); waited for route loading to finish; new staff form displayed.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:46:13.194000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-followup-results.json; evidence/TC-03-step-1.txt; evidence/TC-03-step-1.png. Remarks: Original Word wording preserved. UC-02. Initial probe captured Loading staff while navigation was in progress; preserved as an automation limitation.

**Step 2 — PASS**

Original Step Description: Enter name, a new email, phone, and select a role (e.g., Healthcare Professional)

Original Expected Result: Fields accept input

Actual Result: Entered synthetic staff name, unique email, phone, Healthcare Professional role and generated temporary password.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:39:21.066000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-03-step-2.txt; evidence/TC-03-step-2.png. Remarks: Original Word wording preserved. UC-02.

**Step 3 — PASS**

Original Step Description: Submit the form

Original Expected Result: New staff account is created and appears in the staff list with the correct role

Actual Result: After form submission, persisted profiles matching email: [{"id":"4fba8597-9efe-440f-98be-c2d5a4c6afa0","role":"healthcare_professional"}]; staff list text captured.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:39:23.079000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-03-step-3.txt; evidence/TC-03-step-3.png. Remarks: Original Word wording preserved. UC-02.

**Step 4 — PASS**

Original Step Description: Attempt to create a second account using the same email

Original Expected Result: System displays a duplicate-account error and does not create a second record

Actual Result: Second submission using same email left 1 profile row; response: An account with this email already exists. | 

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:39:28.188000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-03-step-4.txt; evidence/TC-03-step-4.png. Remarks: Original Word wording preserved. UC-02.

### TC-04 — Configure Role-Based Access Permissions — FAIL

Use-case/requirement trace: UC-03.

**Step 1 — PASS**

Original Step Description: Navigate to /admin/permissions and select the Receptionist role

Original Expected Result: Current permission set for Receptionist is displayed

Actual Result: Permission matrix displayed the Receptionist patients.create grant.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:39:34.204000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-04-step-1.txt; evidence/TC-04-step-1.png. Remarks: Original Word wording preserved. UC-03.

**Step 2 — PASS**

Original Step Description: Toggle a permission and save

Original Expected Result: Change is saved without error

Actual Result: Toggled Receptionist patients.create off; persisted grant count 0. Toggle saves immediately (no separate Save control).

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:39:35.844000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-04-step-2.txt; evidence/TC-04-step-2.png. Remarks: Original Word wording preserved. UC-03.

**Step 3 — FAIL**

Original Step Description: Log in as a Receptionist user

Original Expected Result: The updated permission set is reflected in what the Receptionist can access

Actual Result: New Receptionist login then direct /patients/new request ended at http://127.0.0.1:3300/dashboard; registration form absent The application denied the form, but an independently authenticated Receptionist REST insert succeeded while patients.create was revoked (SUP-RLS-CAPABILITY). The changed permission did not constrain direct database access.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:39:49.062000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: DEF-014. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-04-step-3.txt; evidence/TC-04-step-3.png; evidence/browser-initial-supplemental.json. Remarks: Original Word wording preserved. UC-03.

### TC-05 — Register New Patient which is including Duplicate Detection — FAIL

Use-case/requirement trace: UC-04.

**Step 1 — PASS**

Original Step Description: Navigate to /patients/new and submit the form with required fields left blank

Original Expected Result: form is not submitted and errors are shown

Actual Result: Submitted blank required patient fields; URL remained /patients/new; validation alerts: Enter the full name (at least 3 characters). | Enter the date of birth. | Choose a gender. | 

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:39:58.758000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-05-step-1.txt; evidence/TC-05-step-1.png. Remarks: Original Word wording preserved. UC-04.

**Step 2 — PASS**

Original Step Description: Fill in all required fields with valid, new patient data and submit

Original Expected Result: Patient record is created; a unique patient ID is generated and displayed

Actual Result: Saved patient; persisted row identifiers [{"id":"03bef45a-bfa1-48bb-9159-2753488a33c2","patient_code":"P-0236"}]; detail URL http://127.0.0.1:3300/patients/03bef45a-bfa1-48bb-9159-2753488a33c2?notice=created

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:00.748000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-05-step-2.txt; evidence/TC-05-step-2.png. Remarks: Original Word wording preserved. UC-04.

**Step 3 — FAIL**

Original Step Description: Attempt to register a second patient using the same name, phone number, and date of birth as an existing patient

Original Expected Result: System notifies the entry as a possible duplicate for receptionist review before creating a new record

Actual Result: Duplicate demographics submission left 2 saved patient rows before operator review; URL http://127.0.0.1:3300/patients/8e3c5789-ff93-4f4b-9287-533a27260a11?notice=created&dup=03bef45a-bfa1-48bb-9159-2753488a33c2; visible duplicate notification captured.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:03.743000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: DEF-008. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-05-step-3.txt; evidence/TC-05-step-3.png. Remarks: Original Word wording preserved. UC-04.

**Step 4 — PASS**

Original Step Description: Confirm the retrieval time for the newly created record

Original Expected Result: Record is retrievable in under 3 seconds (NFR-01)

Actual Result: Measured browser navigation to visible newly saved record: 1432.5 ms; development server, warm route, single trial; full page displayed=true.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:05.419000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-05-step-4.txt; evidence/TC-05-step-4.png. Remarks: Original Word wording preserved. UC-04. Runner text used an incorrect development label; LOG-015 confirms the tested app was a successful production build.

### TC-06 — Update Patient Information — PASS

Use-case/requirement trace: UC-05.

**Step 1 — PASS**

Original Step Description: Open an existing patient's record and select "Edit Information"

Original Expected Result: Editable form is pre-filled with the patient's current data

Actual Result: Selected edit information link; form name prefilled with saved synthetic patient.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:07.416000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-06-step-1.txt; evidence/TC-06-step-1.png. Remarks: Original Word wording preserved. UC-05.

**Step 2 — PASS**

Original Step Description: Change the phone number and address, then save

Original Expected Result: Record is updated and the new values are reflected on the patient's page

Actual Result: Saved changed phone/address; persisted values {"phone":"+251900002097","address":"Synthetic updated address"}; detail page captured.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:10.693000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-06-step-2.txt; evidence/TC-06-step-2.png. Remarks: Original Word wording preserved. UC-05.

**Step 3 — PASS**

Original Step Description: Attempt to save with an invalid value (e.g., an empty required field)

Original Expected Result: Validation error is shown; the invalid save is prevented

Actual Result: Empty required name submission produced validation alerts; persisted name remained PRAAMS TEST 2052 Registered

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:13.660000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-06-step-3.txt; evidence/TC-06-step-3.png. Remarks: Original Word wording preserved. UC-05.

### TC-07 — Search  Patient Record — PASS

Use-case/requirement trace: UC-06.

**Step 1 — PASS**

Original Step Description: Search by the patient's full name

Original Expected Result: Matching patient appears in results

Actual Result: Searched PRAAMS TEST 2052 Registered; visible result text saved. 

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:15.182000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-07-step-1.txt; evidence/TC-07-step-1.png. Remarks: Original Word wording preserved. UC-06.

**Step 2 — PASS**

Original Step Description: Search by the patient's ID

Original Expected Result: Same patient appears in results

Actual Result: Searched generated display ID P-0236; visible result text saved. Raw UUID was not substituted for the displayed patient ID.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:16.620000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-07-step-2.txt; evidence/TC-07-step-2.png. Remarks: Original Word wording preserved. UC-06.

**Step 3 — PASS**

Original Step Description: Search by the patient's phone number

Original Expected Result: Same patient appears in results

Actual Result: Searched +251900002097; visible result text saved. 

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:18.037000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-07-step-3.txt; evidence/TC-07-step-3.png. Remarks: Original Word wording preserved. UC-06.

**Step 4 — PASS**

Original Step Description: Search using a term that matches no patient

Original Expected Result: A "no results found" message is displayed, not an error or blank crash

Actual Result: Searched PRAAMSZZNOMATCH2052; visible result text saved. 

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:19.385000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-07-step-4.txt; evidence/TC-07-step-4.png. Remarks: Original Word wording preserved. UC-06.

**Step 5 — PASS**

Original Step Description: Select the patient from results

Original Expected Result: Full patient record is displayed within 3 seconds (NFR-01)

Actual Result: Selected displayed-ID search result; waited until patient ID and full record were visible. Measured 568.3 ms on the local production build; one original-case trial, separate five-trial expanded-data timings also retained.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:48:25.346000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-step-results.json; evidence/TC-07-step-5.txt; evidence/TC-07-step-5.png. Remarks: Original Word wording preserved. UC-06. Initial probe measured only click completion before detail rendering; its assertion failed while the page was loading. This recheck measures visible record completion.

### TC-08 — Add Medical Record Entry — PASS

Use-case/requirement trace: UC-07.

**Step 1 — PASS**

Original Step Description: Open a patient's record and select "Add Medical Entry"

Original Expected Result: Entry form is displayed

Actual Result: Selected Add medical entry link; after route loading, visit-date/diagnosis/notes form was visible. No additional entry was saved.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:48:32.406000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-step-results.json; evidence/TC-08-step-1.txt; evidence/TC-08-step-1.png. Remarks: Original Word wording preserved. UC-07. Initial presentation assertion ran before route loading finished; subsequent original steps had saved and verified the medical entry.

**Step 2 — PASS**

Original Step Description: Enter visit date, diagnosis, and clinical notes, then submit

Original Expected Result: Entry is saved and appears in the patient's medical history

Actual Result: Submitted synthetic visit/diagnosis/notes; saved entries=1; history displayed.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:26.923000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-08-step-2.txt; evidence/TC-08-step-2.png. Remarks: Original Word wording preserved. UC-07.

**Step 3 — PASS**

Original Step Description: Inspect the saved entry

Original Expected Result: Entry shows the correct timestamp and is attributed to the logged-in professional

Actual Result: Persisted author_id and visit_date: {"author_id":"3f47fe6a-5ca8-4175-ad91-2b3f131b99ab","visit_date":"2026-11-02T06:00:00+00:00"}; input interpreted in EAT (UTC+03:00); UI attribution captured.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:27.138000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-08-step-3.txt; evidence/TC-08-step-3.png. Remarks: Original Word wording preserved. UC-07.

**Step 4 — PASS**

Original Step Description: Check the audit log for this action

Original Expected Result: A audit log entry exists (NFR-10)

Actual Result: Administrator verification query for saved entry audit target returned [{"action":"INSERT_MEDICAL_RECORD","target_id":"e9397ab2-debe-4070-9d7c-b2f3d919326d","user_id":"3f47fe6a-5ca8-4175-ad91-2b3f131b99ab","timestamp":"2026-11-02T18:40:25.148497+00:00"}]; service role used only to inspect persistence, not as RLS proof.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:27.405000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-08-step-4.txt; evidence/TC-08-step-4.png. Remarks: Original Word wording preserved. UC-07.

### TC-09 — View Medical History — PASS

Use-case/requirement trace: UC-08.

**Step 1 — PASS**

Original Step Description: Open the patient's record and select "Medical History"

Original Expected Result: All past entries are displayed

Actual Result: Opened record medical history section; two baseline entries and newly created medical entry were visible.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:28.975000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-09-step-1.txt; evidence/TC-09-step-1.png. Remarks: Original Word wording preserved. UC-08.

**Step 2 — PASS**

Original Step Description: Check the ordering of entries

Original Expected Result: Entries are shown most-recent-first

Actual Result: Compared visible diagnosis positions for Nov 2, Oct 2, Oct 1; full order saved in page evidence.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:29.200000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-09-step-2.txt; evidence/TC-09-step-2.png. Remarks: Original Word wording preserved. UC-08.

### TC-10 — Schedule Appointment including Double-Booking Prevention — PASS

Use-case/requirement trace: UC-09.

**Step 1 — PASS**

Original Step Description: Search for and select the patient

Original Expected Result: Patient is selected for booking

Actual Result: Searched displayed patient code and selected matching patient in booking combobox.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:33.757000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-10-step-1.txt; evidence/TC-10-step-1.png. Remarks: Original Word wording preserved. UC-09.

**Step 2 — PASS**

Original Step Description: Select a healthcare professional and date

Original Expected Result: Available time slots are displayed

Actual Result: Selected active synthetic Healthcare Professional and 2026-11-03; available slots displayed. A second independent Receptionist session selected the same free slot before the first save.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:37.344000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-10-step-2.txt; evidence/TC-10-step-2.png. Remarks: Original Word wording preserved. UC-09.

**Step 3 — PASS**

Original Step Description: Select an open slot, enter a reason, and confirm

Original Expected Result: Appointment is created with status "Scheduled" and appears on the calendar

Actual Result: Confirmed open slot; persisted appointment {"id":"a3ea22f2-8089-41b1-b9f5-3c8ebd95f25d","date_time":"2026-11-03T06:00:00+00:00","status":"scheduled"}; matching calendar entry captured.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:41.348000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-10-step-3.txt; evidence/TC-10-step-3.png. Remarks: Original Word wording preserved. UC-09.

**Step 4 — PASS**

Original Step Description: Attempt to book a second appointment for the same healthcare professional at the exact same slot

Original Expected Result: System prevents the double-booking and notifies the receptionist the slot is no longer available

Actual Result: Submitted stale second-session form for same professional/exact start; saved scheduled rows=1; message: That slot was just taken. Please pick a different time (FR-15 conflict handling). | 

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:43.948000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-10-step-4.txt; evidence/TC-10-step-4.png. Remarks: Original Word wording preserved. UC-09.

### TC-11 — Reschedule or Cancel Appointment — PASS

Use-case/requirement trace: UC-10.

**Step 1 — PASS**

Original Step Description: Locate the appointment and select "Reschedule"

Original Expected Result: An available new slot can be selected

Actual Result: Located existing booking; inline Reschedule form displayed; selected free 2026-11-04 09:30 EAT slot.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:52.012000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-11-step-1.txt; evidence/TC-11-step-1.png. Remarks: Original Word wording preserved. UC-10.

**Step 2 — PASS**

Original Step Description: Confirm the new slot

Original Expected Result: Appointment is updated to the new date/time

Actual Result: Confirmed new time; persisted booking {"date_time":"2026-11-04T06:30:00+00:00","status":"scheduled"}

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:40:54.131000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-initial-attempt-results.json; evidence/TC-11-step-2.txt; evidence/TC-11-step-2.png. Remarks: Original Word wording preserved. UC-10.

**Step 3 — PASS**

Original Step Description: Locate a different existing appointment and select "Cancel"

Original Expected Result: Confirmation is shown

Actual Result: Native confirmation displayed: Cancel PRAAMS TEST 2052 Fixture 3's appointment on Wed, 4 Nov 2026, 10:00?. Dismissed after observation, then reopened for step 4; no cancellation performed during step 3.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:46:23.591000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-followup-results.json; evidence/TC-11-step-3.txt; evidence/TC-11-step-3.png. Remarks: Original Word wording preserved. UC-10. Corrected test automation to handle native confirmation before awaiting click completion; initial attempt did not establish a result.

**Step 4 — PASS**

Original Step Description: Confirm cancellation

Original Expected Result: Appointment status updates to "Cancelled"

Actual Result: Reopened and accepted native confirmation; persisted different appointment status=cancelled

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:46:25.848000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-followup-results.json; evidence/TC-11-step-4.txt; evidence/TC-11-step-4.png. Remarks: Original Word wording preserved. UC-10.

### TC-12 — View Appointment Calendar — PASS

Use-case/requirement trace: UC-11.

**Step 1 — PASS**

Original Step Description: Navigate to /appointments

Original Expected Result: Calendar/list view of appointments is displayed

Actual Result: Navigated to /appointments; calendar interface displayed.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:46:28.382000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-followup-results.json; evidence/TC-12-step-1.txt; evidence/TC-12-step-1.png. Remarks: Original Word wording preserved. UC-11.

**Step 2 — PASS**

Original Step Description: Switch between day/week/month view (if available) or filter by date range

Original Expected Result: Displayed appointments update to match the selected range

Actual Result: Changed day/week/month and date filter; observed [{"view":"day","url":"http://127.0.0.1:3300/appointments?date=2026-11-04&view=day","bookingLinks":1},{"view":"week","url":"http://127.0.0.1:3300/appointments?date=2026-11-04&view=week","bookingLinks":1},{"view":"month","url":"http://127.0.0.1:3300/appointments?date=2026-11-04&view=month","bookingLinks":1}]

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:46:36.157000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-followup-results.json; evidence/TC-12-step-2.txt; evidence/TC-12-step-2.png. Remarks: Original Word wording preserved. UC-11.

**Step 3 — PASS**

Original Step Description: Confirm appointment details shown (patient, time, status)

Original Expected Result: Details match the underlying appointment records

Actual Result: Compared appointment details with stored row {"patient_id":"03bef45a-bfa1-48bb-9159-2753488a33c2","date_time":"2026-11-04T06:30:00+00:00","status":"scheduled"}; UI patient/time/status captured in EAT.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:46:39.969000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-followup-results.json; evidence/TC-12-step-3.txt; evidence/TC-12-step-3.png. Remarks: Original Word wording preserved. UC-11.

### TC-13 — Generate Administrative Report — PASS

Use-case/requirement trace: UC-12.

**Step 1 — PASS**

Original Step Description: Navigate to /admin/reports, select a report type and a date range with data

Original Expected Result: Report is generated and displayed on screen

Actual Result: Selected registrations report and current test date; generated on-screen report included synthetic patient rows.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:46:57.238000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-followup-results.json; evidence/TC-13-step-1.txt; evidence/TC-13-step-1.png. Remarks: Original Word wording preserved. UC-12.

**Step 2 — PASS**

Original Step Description: Export the report (PDF or CSV)

Original Expected Result: File downloads successfully and contains data matching the real report

Actual Result: Downloaded praams-registrations-2026-11-02_to_2026-11-02.csv as CSV; contains registered synthetic patient; reference DB date-range patient count=306. Browser print was not used.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:47:08.342000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-followup-results.json; evidence/TC-13-step-2.txt; evidence/TC-13-step-2.png. Remarks: Original Word wording preserved. UC-12.

**Step 3 — PASS**

Original Step Description: Select a date range with no matching data

Original Expected Result: System displays a "no records found" message rather than an empty report

Actual Result: Selected empty 2001-01-01 range; visible message: No data for this range

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:47:19.826000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-followup-results.json; evidence/TC-13-step-3.txt; evidence/TC-13-step-3.png. Remarks: Original Word wording preserved. UC-12.

### TC-14 — Unauthorized Access Attempt — FAIL

Use-case/requirement trace: FR-03 / NFR-10 / Scenario 004 (no separate UC ID stated).

**Step 1 — FAIL**

Original Step Description: While logged in as Receptionist, attempt to navigate directly to /admin/reports by URL

Original Expected Result: Access is denied with a clear message; the reports page content is not shown

Actual Result: Direct Receptionist /admin/reports navigation ended at http://127.0.0.1:3300/dashboard; report content absent=true; explicit access-denied message=false

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:47:28.215000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: DEF-009. Evidence: evidence/browser-followup-results.json; evidence/TC-14-step-1.txt; evidence/TC-14-step-1.png. Remarks: Original Word wording preserved. FR-03 / NFR-10 / Scenario 004 (no separate UC ID stated).

**Step 2 — PASS**

Original Step Description: Using Supabase Studio (or an equivalent direct-query tool), attempt to query the audit_logs table using the Receptionist's session

Original Expected Result: Query is denied by Row Level Security, confirming the restriction is enforced at the database level and not only hidden in the UI

Actual Result: Receptionist-scoped REST SELECT audit_logs returned {"error":null,"rows":0}; Administrator could see 10 rows. Successful empty selection represents RLS row filtering, not a service-role probe.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:47:28.792000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: —. Evidence: evidence/browser-followup-results.json; evidence/TC-14-step-2.txt; evidence/TC-14-step-2.png. Remarks: Original Word wording preserved. FR-03 / NFR-10 / Scenario 004 (no separate UC ID stated).

**Step 3 — FAIL**

Original Step Description: Check the audit log as an Administrator

Original Expected Result: The denied access attempt is recorded

Actual Result: Administrator-scoped audit comparison after direct page/RLS attempts found new rows []; no denied-access audit entry observed.

Environment: ENV-02; log: LOG-020; execution time (EAT): 2026-11-02T21:47:29.056000+03:00. Method: Playwright / installed Edge; real isolated local Next.js and Supabase. Defect: DEF-010. Evidence: evidence/browser-followup-results.json; evidence/TC-14-step-3.txt; evidence/TC-14-step-3.png. Remarks: Original Word wording preserved. FR-03 / NFR-10 / Scenario 004 (no separate UC ID stated).

### TC-15 — Session Timeout After Inactivity — FAIL

Use-case/requirement trace: FR-05 (no separate UC ID stated).

**Step 1 — FAIL**

Original Step Description: Log in and leave the session idle for longer than the configured inactivity threshold

Original Expected Result: Session expires automatically

Actual Result: Left a real logged-in tab untouched for 1805007 ms (over 30 minutes); automatic URL afterward: http://127.0.0.1:3300/dashboard.

Environment: ENV-02; log: LOG-021; execution time (EAT): 2026-11-02T22:09:26.585000+03:00. Method: Real elapsed time; untouched browser tab; no clock/cookie simulation. Defect: DEF-011. Evidence: evidence/idle-results.json; evidence/TC-15-after-idle.png; evidence/TC-15-after-idle.txt. Remarks: Original Word wording preserved. FR-05 (no separate UC ID stated).

**Step 2 — PASS**

Original Step Description: Attempt to perform an action (e.g., open a patient record) after the timeout

Original Expected Result: User is redirected to the login page rather than able to continue the expired session

Actual Result: Requested protected patient record after real inactivity; final URL http://127.0.0.1:3300/login?reason=idle.

Environment: ENV-02; log: LOG-021; execution time (EAT): 2026-11-02T22:09:27.779000+03:00. Method: Real elapsed time; untouched browser tab; no clock/cookie simulation. Defect: —. Evidence: evidence/idle-results.json; evidence/TC-15-after-request.png; evidence/TC-15-after-request.txt. Remarks: Original Word wording preserved. FR-05 (no separate UC ID stated).

## Case summary

| TC ID | Description | Steps Planned | Steps Executed | Passed | Failed | Blocked/Not Executed | Overall Test Case Status | Defect IDs | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-01 | Login – Valid Credentials | 4 | 4 | 4 | 0 | 0 | PASS | — | UC-01. Supplemental security/validation evidence is recorded separately; case status includes the executed DB permission enforcement check for TC-04. |
| TC-02 | Login – Invalid Credentials and Account Lockout | 3 | 3 | 3 | 0 | 0 | PASS | — | UC-01. Supplemental security/validation evidence is recorded separately; case status includes the executed DB permission enforcement check for TC-04. |
| TC-03 | Manage Staff Accounts , Create New Staff | 4 | 4 | 4 | 0 | 0 | PASS | — | UC-02. Supplemental security/validation evidence is recorded separately; case status includes the executed DB permission enforcement check for TC-04. |
| TC-04 | Configure Role-Based Access Permissions | 3 | 3 | 2 | 1 | 0 | FAIL | DEF-014 | UC-03. Supplemental security/validation evidence is recorded separately; case status includes the executed DB permission enforcement check for TC-04. |
| TC-05 | Register New Patient which is including Duplicate Detection | 4 | 4 | 3 | 1 | 0 | FAIL | DEF-008 | UC-04. Supplemental security/validation evidence is recorded separately; case status includes the executed DB permission enforcement check for TC-04. |
| TC-06 | Update Patient Information | 3 | 3 | 3 | 0 | 0 | PASS | — | UC-05. Supplemental security/validation evidence is recorded separately; case status includes the executed DB permission enforcement check for TC-04. |
| TC-07 | Search  Patient Record | 5 | 5 | 5 | 0 | 0 | PASS | — | UC-06. Supplemental security/validation evidence is recorded separately; case status includes the executed DB permission enforcement check for TC-04. |
| TC-08 | Add Medical Record Entry | 4 | 4 | 4 | 0 | 0 | PASS | — | UC-07. Supplemental security/validation evidence is recorded separately; case status includes the executed DB permission enforcement check for TC-04. |
| TC-09 | View Medical History | 2 | 2 | 2 | 0 | 0 | PASS | — | UC-08. Supplemental security/validation evidence is recorded separately; case status includes the executed DB permission enforcement check for TC-04. |
| TC-10 | Schedule Appointment including Double-Booking Prevention | 4 | 4 | 4 | 0 | 0 | PASS | — | UC-09. Supplemental security/validation evidence is recorded separately; case status includes the executed DB permission enforcement check for TC-04. |
| TC-11 | Reschedule or Cancel Appointment | 4 | 4 | 4 | 0 | 0 | PASS | — | UC-10. Supplemental security/validation evidence is recorded separately; case status includes the executed DB permission enforcement check for TC-04. |
| TC-12 | View Appointment Calendar | 3 | 3 | 3 | 0 | 0 | PASS | — | UC-11. Supplemental security/validation evidence is recorded separately; case status includes the executed DB permission enforcement check for TC-04. |
| TC-13 | Generate Administrative Report | 3 | 3 | 3 | 0 | 0 | PASS | — | UC-12. Supplemental security/validation evidence is recorded separately; case status includes the executed DB permission enforcement check for TC-04. |
| TC-14 | Unauthorized Access Attempt | 3 | 3 | 1 | 2 | 0 | FAIL | DEF-009; DEF-010 | FR-03 / NFR-10 / Scenario 004 (no separate UC ID stated). Supplemental security/validation evidence is recorded separately; case status includes the executed DB permission enforcement check for TC-04. |
| TC-15 | Session Timeout After Inactivity | 2 | 2 | 1 | 1 | 0 | FAIL | DEF-011 | FR-05 (no separate UC ID stated). Supplemental security/validation evidence is recorded separately; case status includes the executed DB permission enforcement check for TC-04. |

## Performance, recovery and non-functional evidence

The expanded fixture inventory is {"patients": 306, "appointments": 305, "medical_records": 3, "profiles": 5, "audit_logs": 10}. Each timing workload used five warmed browser navigations per operation on the local production build. Durations include navigation, a 500-ms network-idle window and visible body retrieval, not database-only query time. All trials and timestamps are retained; there is no WAN/hosted or multi-clinic extrapolation. The initial workload overlapped report/calendar browser rendering; the separate sequential recheck reused the same dataset without reseeding. An untouched idle-observer browser also remained open. Timing samples below are milliseconds, with every trial retained in JSON.

Initial contended measurements (LOG-026):

| Operation | Trials | Min ms | Median ms | Max ms | Under 3000 ms |
| --- | --- | --- | --- | --- | --- |
| calendar | 5 | 2832.8 | 6801.2 | 13547.3 | 1 |
| detail | 5 | 1651.9 | 2031.9 | 2666.7 | 5 |
| search | 5 | 2286.6 | 2579.7 | 3751.9 | 3 |

Sequential recheck (LOG-027):

| Operation | Trials | Min ms | Median ms | Max ms | Under 3000 ms |
| --- | --- | --- | --- | --- | --- |
| calendar | 5 | 1708.9 | 1753.4 | 1880.4 | 5 |
| detail | 5 | 1283.8 | 1317.5 | 1401.6 | 5 |
| search | 5 | 1567.7 | 1615.2 | 7490.2 | 3 |

Recovery: [{"id": "RECOVERY-001", "status": "PASS", "method": "Disconnected browser immediately before submission; restored connection after two seconds; inspected database using local admin verifier", "before_rows": 0, "after_rows": 0, "scope": "Only the disconnected-before-delivery case; not an in-flight server crash or proof of all no-data-loss behavior"}]. This establishes only the disconnected-before-delivery case; crash/partial-write/retry guarantees remain unverified.

| NFR | Plan method | Assessment | Evidence / limitation |
| --- | --- | --- | --- |
| NFR-01 | TC-07 timed; section 7.3 | PARTIAL: original/detail retrieval PASS; expanded-data search timing FAIL | See TC-05/4, TC-07/5 and both five-trial distributions below. Detail trials were under 3000 ms; search exceeded the target in some trials (DEF-015). No general latency guarantee. |
| NFR-02 | Supabase TLS/at-rest configuration review | PARTIAL / deployed settings BLOCKED | Local API/app intentionally HTTP; hosted TLS enforcement and volume/disk encryption were not verified. This local profile does not demonstrate encrypted transport or at-rest compliance. |
| NFR-03 | Auth use / password columns / logging source review | PARTIAL | Supabase Auth was used; applied public schema has no custom password column. LOG-030 found five bcrypt-structured password hashes for five synthetic users, with no values returned. DEF-007 shows a validator policy issue. Original seed prints fixed demo credentials (source-only; never run). Private test environment storage was explicitly requested and is excluded from artifacts. Absence of plaintext from every logging path is not established. |
| NFR-04 | 99% availability | NOT EXECUTED — out of scope | No uptime/availability PASS claimed. |
| NFR-05 | TC-05/TC-10; representative task study | NOT EXECUTED — human participation pending | Automation is workflow evidence, not representative user usability evidence. |
| NFR-06 | Manual interruption / persisted-state inspection | PARTIAL | Offline-before-delivery synthetic registration check retained zero rows before/after. In-flight browser close, server crash, partial insert/audit failure and retry duplication were not demonstrated. |
| NFR-07 | Modularity / maintainability code review | PASS for limited static checks; review is partial | Actual lint, no-emit TypeScript, and isolated production build passed. Modular folders were inspected; 28 unit tests do not establish complete coverage. |
| NFR-08 | Section 7.3 hundreds of synthetic rows | PARTIAL | 306 patients / 305 appointments; five search/detail/calendar trials per workload; UI pagination observed. Initial contended timings and quiet recheck differ, so no unqualified scalability PASS. |
| NFR-09 | RLS/config review | FAIL for tested authorization controls; legal compliance unassessed | Critical self-assigned Administrator and revoked-capability bypass were actually observed locally. Legal compliance and hosted configuration were not assessed. |
| NFR-10 | TC-14 plus registration/medical/appointments | FAIL | Successful create/update/medical/booking/reschedule/cancel audits exist; denied attempts did not generate audit rows. Login attempts and patient viewing produced no corresponding audit action in the captured action list. This is scoped to executed paths. |

## Actual local RLS and concurrency observations

| Probe | Role / scope | Status | Observed result |
| --- | --- | --- | --- |
| RLS-001 | healthcare_professional | PASS | {"response": {"status": 403, "error": {"code": "42501", "message": "new row violates row-level security policy for table \"patients\""}, "data": null}} |
| RLS-002 | receptionist | PASS | {"response": {"status": 403, "error": {"code": "42501", "message": "new row violates row-level security policy for table \"medical_records\""}, "data": null}} |
| RLS-003 | healthcare_professional | PASS | {"response": {"status": 403, "error": {"code": "42501", "message": "new row violates row-level security policy for table \"appointments\""}, "data": null}} |
| RLS-004 | receptionist | PASS | {"response": {"status": 200, "error": null, "data": []}} |
| RLS-005 | healthcare_professional | PASS | {"response": {"status": 200, "error": null, "data": []}} |
| CONCURRENCY-001 | two independent authenticated receptionist sessions | PASS | {"responses": [{"status": 201, "error": null, "data": [{"id": "62dc416d-ea4f-4826-b7ba-eefec7ec8ad8"}]}, {"status": 409, "error": {"code": "23505", "message": "duplicate key value violates unique constraint \"appointments_one_active_per_slot\""}, "data": null}], "persisted_rows": [{"id": "62dc416d-ea4f-4826-b7ba-eefec7ec8ad8", "date_time": "2026-11-06T06:00:00+00:00"}]} |
| CONCURRENCY-002 | receptionist | FAIL | {"response": {"status": 201, "error": null, "data": [{"id": "b88274bb-fab0-423e-bc53-9bb7e4ee6167", "date_time": "2026-11-06T06:15:00+00:00"}]}} |
| RLS-SLOT-001 | receptionist | FAIL | {"response": {"status": 201, "error": null, "data": [{"id": "dc63dd1c-628d-486d-8169-61172a95d400", "date_time": "2026-11-08T00:07:00+00:00"}]}} |
| RLS-SIGNUP-001 | Synthetic local anon signup claiming metadata role; no service role used to make the signup or read audit rows | FAIL | {"profile": {"id": "d4649a44-4af8-4b8d-a32d-b1fca14b0dd0", "role": "administrator"}, "role_scoped_audit_status": 200, "role_scoped_audit_rows": [{"id": "bd4d45fa-5bb0-4145-8a4f-e15d2c3228d5", "action": "CREATE_STAFF"}, {"id": "121e3fb8-8488-4af7-9b89-81c388e22206", "action": "UPDATE_ROLE_PERMISSION role=receptionist permission=patients.create enabled=false"}, {"id": "1978f87b-e8df-4b41-a4ea-816709cd139f", "action": "UPDATE_ROLE_PERMISSION role=receptionist permission=patients.create enabled=true"}]} |

Full role-scoped probe responses are in evidence/LOG-022-rls-results.json. A successful HTTP 200 with zero Receptionist audit rows was interpreted as RLS row filtering; the Administrator saw nonempty rows. The report preserves this distinction from an explicit HTTP error. No Studio or service-role query was used as proof of role denial. The signup finding is conditional on the tested local signup-enabled Auth profile; no cloud setting was checked.

Additional three-role server-route probes (LOG-032) made 15 actual direct navigations to staff, reports, registration, medical-entry and appointment-booking routes. Initial URL-only results were {"PASS": 14, "FAIL": 1}. One immediate Receptionist /admin/staff URL probe was premature; the targeted completed-render check (LOG-033) returned PASS, showing /dashboard, no Manage staff accounts heading and no new-account control. Its early assertion is preserved and is not counted as demonstrated privileged access. This correction is independent of the two proven database authorization defects.

| Role | Requested route | Expected allowed | Initially observed URL | Initial probe status |
| --- | --- | --- | --- | --- |
| ADMIN | /admin/staff | True | http://127.0.0.1:3300/admin/staff | PASS |
| ADMIN | /admin/reports | True | http://127.0.0.1:3300/admin/reports | PASS |
| ADMIN | /patients/new | True | http://127.0.0.1:3300/patients/new | PASS |
| ADMIN | /patients/445f1cc2-db5f-435e-80d2-4a9575172e6c/records/new | False | http://127.0.0.1:3300/dashboard | PASS |
| ADMIN | /appointments/new | True | http://127.0.0.1:3300/appointments/new | PASS |
| RECEPTIONIST | /admin/staff | False | http://127.0.0.1:3300/admin/staff | FAIL |
| RECEPTIONIST | /admin/reports | False | http://127.0.0.1:3300/dashboard | PASS |
| RECEPTIONIST | /patients/new | True | http://127.0.0.1:3300/patients/new | PASS |
| RECEPTIONIST | /patients/445f1cc2-db5f-435e-80d2-4a9575172e6c/records/new | False | http://127.0.0.1:3300/dashboard | PASS |
| RECEPTIONIST | /appointments/new | True | http://127.0.0.1:3300/appointments/new | PASS |
| HEALTHCARE_PROFESSIONAL | /admin/staff | False | http://127.0.0.1:3300/dashboard | PASS |
| HEALTHCARE_PROFESSIONAL | /admin/reports | False | http://127.0.0.1:3300/dashboard | PASS |
| HEALTHCARE_PROFESSIONAL | /patients/new | False | http://127.0.0.1:3300/dashboard | PASS |
| HEALTHCARE_PROFESSIONAL | /patients/445f1cc2-db5f-435e-80d2-4a9575172e6c/records/new | True | http://127.0.0.1:3300/patients/445f1cc2-db5f-435e-80d2-4a9575172e6c/records/new | PASS |
| HEALTHCARE_PROFESSIONAL | /appointments/new | False | http://127.0.0.1:3300/dashboard | PASS |

## Open defects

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

## Entry, exit, completeness and human acceptance

Plan sections 7–10 and 12 require environment readiness, reviewed/approved baselines, completed cases and no unresolved Critical/High defects. Technical local prerequisites were established; adviser approval and unchanged approved requirements remain unverified. Case execution status does not grant academic or clinic acceptance. UAT is PENDING HUMAN PARTICIPATION; no representative users or adviser walkthrough took place. Availability is out of scope. Hosted encryption/legal compliance, in-flight reliability and broad security assurance remain unverified. Critical findings remain OPEN, so demonstration/exit readiness is not established.

## Table-filling guide

Use one PRAAMS_TC_STEP_RESULTS.csv record per original Word Part Two row, matching Test Case ID and UC Step Number. Preserve the existing Step Description and Expected Result cells. Copy Actual Result into Actual Result; Successful/Failed contains the exact status PASS/FAIL/PARTIAL/BLOCKED/NOT EXECUTED/INCONCLUSIVE; copy Environment Nbr and Log Number into those cells. Use the environment inventory and evidence index to resolve IDs. If a Word result cell accepts only Successful/Failed, retain the explicit status in text rather than forcing a blocked/inconclusive step into Failed. Copy Overall Test Case Status from PRAAMS_TC_SUMMARY.csv into each Test Case Status cell. Do not substitute supplemental unit passes for original workflow steps or override a failed required step with a successful supplemental probe. For TC-04/3, both the app denial and successful role-scoped database bypass are part of the executed enforcement observation. Original expected text, including original spelling/grammar, was retained without correction.

The ZIP excludes tools, isolated app/dependencies, local stack runtime, raw private logs, container snapshots and all secret files. It includes this root-level report, CSVs, defect/environment/index/manifest files, reproduction scripts and actual sanitized evidence. No original Word document was filled or modified.
