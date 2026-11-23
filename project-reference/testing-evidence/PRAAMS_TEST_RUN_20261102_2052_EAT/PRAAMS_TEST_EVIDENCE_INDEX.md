# PRAAMS test evidence index

LOG IDs identify actual captured events. LOG-001 and LOG-025 are unused; no artifact or test execution is invented for them. All paths below are relative to this run folder. Exact event timestamps are inside JSON/command logs. Screenshots contain synthetic test data only.

## LOG-002

Exact baseline / all 51 original rows.

- `evidence/plan_baseline.json`
- `evidence/plan_version_comparison.json`
- `evidence/plan-strategy-text.json`

## LOG-003

Node version / ENV-01.

- `evidence/LOG-003-tool_versions.json`
- `evidence/LOG-003-tool_versions.txt`

## LOG-004

npm version / ENV-01.

- `evidence/LOG-004-npm_version.json`
- `evidence/LOG-004-npm_version.txt`

## LOG-005

Actual lint check.

- `evidence/LOG-005-lint.json`
- `evidence/LOG-005-lint.txt`

## LOG-006

Actual no-emit TypeScript check.

- `evidence/LOG-006-typescript.json`
- `evidence/LOG-006-typescript.txt`

## LOG-007

UNIT-001–028 actual execution.

- `evidence/LOG-007-pure_tests.json`
- `evidence/LOG-007-pure_tests.txt`
- `evidence/unit-results.json`
- `evidence/pure-tests.cjs`

## LOG-008

Initial Docker/CLI readiness; no app case execution.

- `evidence/LOG-008-local-readiness.json`

## LOG-009

Approved official CLI download/checksum.

- `evidence/LOG-009-cli-download.json`

## LOG-010

Isolated app source copy / no cloud env.

- `evidence/LOG-010-isolated-copy.json`

## LOG-011

Browser package/binary inventory.

- `evidence/LOG-011-browser-readiness.json`

## LOG-012

Installed Edge launch/version.

- `evidence/LOG-012-browser-launch.json`

## LOG-013

New unlinked local project/migration preflight.

- `evidence/LOG-013-local-preflight.json`
- `evidence/isolation-verification.json`

## LOG-014

Synthetic roles and initial fixtures.

- `evidence/LOG-014-synthetic-fixtures.json`

## LOG-015

Test app process, production mode and URL.

- `evidence/LOG-015-app-start.json`

## LOG-016

Actual local stack startup.

- `evidence/LOG-016-stack-start.json`

## LOG-017

Commit/package/reference metadata.

- `evidence/LOG-017-run-metadata.json`

## LOG-018

Actual production build; initial layout error retained.

- `evidence/LOG-018-build.json`
- `evidence/LOG-018-build-attempt1.json`

## LOG-019

Actual PostgreSQL image pull metadata.

- `evidence/LOG-019-postgres-image-pull.txt`

## LOG-020

TC-01–14 original browser events; targeted corrections and visible evidence.

- `evidence/browser-initial-attempt-results.json`
- `evidence/browser-followup-results.json`
- `evidence/browser-step-results.json`
- `evidence/browser-initial-network.json`
- `evidence/browser-network.json`
- `evidence/browser-console.json`
- `evidence/browser-initial-supplemental.json`
- `evidence/LOG-020-runner.json`

## LOG-021

TC-15 actual elapsed inactivity; no clock simulation.

- `evidence/idle-results.json`

## LOG-022

Role-scoped RLS and exact/overlap concurrency probes.

- `evidence/LOG-022-rls-results.json`
- `evidence/LOG-022-runner.json`

## LOG-023

New test containers restricted to loopback.

- `evidence/LOG-023-loopback-ports.json`

## LOG-024

Test gateway regeneration; no app defect.

- `evidence/LOG-024-test-stack-restart.json`

## LOG-026

Initial expanded-data timing; recovery selector limitation.

- `evidence/LOG-026-performance-recovery.json`
- `evidence/LOG-026-runner.json`

## LOG-027

Sequential timing / bounded offline recovery recheck.

- `evidence/LOG-027-performance-recovery-recheck.json`

## LOG-028

Source/doc/env preservation; final synthetic counts; actual admin audit records.

- `evidence/LOG-028-final-verification.json`

## LOG-029

Downloaded CSV vs captured report / full row count.

- `evidence/LOG-029-report-download-verification.json`
- `evidence/TC-13-report.csv`

## LOG-030

Read-only aggregate confirms hash-structured stored passwords for five synthetic users; no values returned.

- `evidence/LOG-030-password-storage.json`

## LOG-031

Package counts, baseline text, artifact references, hashes and secret-value scan verification.

- `evidence/LOG-031-package-validation.json`

## LOG-032

Fifteen three-role direct server-route probes; one premature URL-only assertion resolved by LOG-033.

- `evidence/LOG-032-role-route-matrix.json`

## LOG-033

Receptionist staff-route full-render denial recheck; no privileged controls displayed.

- `evidence/LOG-033-staff-denial-recheck.json`
- `evidence/ROUTE-receptionist-staff.txt`
- `evidence/ROUTE-receptionist-staff.png`

## Original step screenshot/text mapping

| Case/step | Final status | Time EAT | Log | Actual artifacts |
| --- | --- | --- | --- | --- |
| TC-01/1 | PASS | 2026-11-02T21:45:44.045000+03:00 | LOG-020 | evidence/browser-followup-results.json; evidence/TC-01-step-1.txt; evidence/TC-01-step-1.png |
| TC-01/2 | PASS | 2026-11-02T21:45:44.590000+03:00 | LOG-020 | evidence/browser-followup-results.json; evidence/TC-01-step-2.txt; evidence/TC-01-step-2.png |
| TC-01/3 | PASS | 2026-11-02T21:45:46.650000+03:00 | LOG-020 | evidence/browser-followup-results.json; evidence/TC-01-step-3.txt; evidence/TC-01-step-3.png |
| TC-01/4 | PASS | 2026-11-02T21:45:46.951000+03:00 | LOG-020 | evidence/browser-followup-results.json; evidence/TC-01-step-4.txt; evidence/TC-01-step-4.png |
| TC-02/1 | PASS | 2026-11-02T21:38:55.332000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-02-step-1.txt; evidence/TC-02-step-1.png |
| TC-02/2 | PASS | 2026-11-02T21:39:07.986000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-02-step-2.txt; evidence/TC-02-step-2.png |
| TC-02/3 | PASS | 2026-11-02T21:39:09.919000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-02-step-3.txt; evidence/TC-02-step-3.png |
| TC-03/1 | PASS | 2026-11-02T21:46:13.194000+03:00 | LOG-020 | evidence/browser-followup-results.json; evidence/TC-03-step-1.txt; evidence/TC-03-step-1.png |
| TC-03/2 | PASS | 2026-11-02T21:39:21.066000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-03-step-2.txt; evidence/TC-03-step-2.png |
| TC-03/3 | PASS | 2026-11-02T21:39:23.079000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-03-step-3.txt; evidence/TC-03-step-3.png |
| TC-03/4 | PASS | 2026-11-02T21:39:28.188000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-03-step-4.txt; evidence/TC-03-step-4.png |
| TC-04/1 | PASS | 2026-11-02T21:39:34.204000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-04-step-1.txt; evidence/TC-04-step-1.png |
| TC-04/2 | PASS | 2026-11-02T21:39:35.844000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-04-step-2.txt; evidence/TC-04-step-2.png |
| TC-04/3 | FAIL | 2026-11-02T21:39:49.062000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-04-step-3.txt; evidence/TC-04-step-3.png; evidence/browser-initial-supplemental.json |
| TC-05/1 | PASS | 2026-11-02T21:39:58.758000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-05-step-1.txt; evidence/TC-05-step-1.png |
| TC-05/2 | PASS | 2026-11-02T21:40:00.748000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-05-step-2.txt; evidence/TC-05-step-2.png |
| TC-05/3 | FAIL | 2026-11-02T21:40:03.743000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-05-step-3.txt; evidence/TC-05-step-3.png |
| TC-05/4 | PASS | 2026-11-02T21:40:05.419000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-05-step-4.txt; evidence/TC-05-step-4.png |
| TC-06/1 | PASS | 2026-11-02T21:40:07.416000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-06-step-1.txt; evidence/TC-06-step-1.png |
| TC-06/2 | PASS | 2026-11-02T21:40:10.693000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-06-step-2.txt; evidence/TC-06-step-2.png |
| TC-06/3 | PASS | 2026-11-02T21:40:13.660000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-06-step-3.txt; evidence/TC-06-step-3.png |
| TC-07/1 | PASS | 2026-11-02T21:40:15.182000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-07-step-1.txt; evidence/TC-07-step-1.png |
| TC-07/2 | PASS | 2026-11-02T21:40:16.620000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-07-step-2.txt; evidence/TC-07-step-2.png |
| TC-07/3 | PASS | 2026-11-02T21:40:18.037000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-07-step-3.txt; evidence/TC-07-step-3.png |
| TC-07/4 | PASS | 2026-11-02T21:40:19.385000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-07-step-4.txt; evidence/TC-07-step-4.png |
| TC-07/5 | PASS | 2026-11-02T21:48:25.346000+03:00 | LOG-020 | evidence/browser-step-results.json; evidence/TC-07-step-5.txt; evidence/TC-07-step-5.png |
| TC-08/1 | PASS | 2026-11-02T21:48:32.406000+03:00 | LOG-020 | evidence/browser-step-results.json; evidence/TC-08-step-1.txt; evidence/TC-08-step-1.png |
| TC-08/2 | PASS | 2026-11-02T21:40:26.923000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-08-step-2.txt; evidence/TC-08-step-2.png |
| TC-08/3 | PASS | 2026-11-02T21:40:27.138000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-08-step-3.txt; evidence/TC-08-step-3.png |
| TC-08/4 | PASS | 2026-11-02T21:40:27.405000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-08-step-4.txt; evidence/TC-08-step-4.png |
| TC-09/1 | PASS | 2026-11-02T21:40:28.975000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-09-step-1.txt; evidence/TC-09-step-1.png |
| TC-09/2 | PASS | 2026-11-02T21:40:29.200000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-09-step-2.txt; evidence/TC-09-step-2.png |
| TC-10/1 | PASS | 2026-11-02T21:40:33.757000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-10-step-1.txt; evidence/TC-10-step-1.png |
| TC-10/2 | PASS | 2026-11-02T21:40:37.344000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-10-step-2.txt; evidence/TC-10-step-2.png |
| TC-10/3 | PASS | 2026-11-02T21:40:41.348000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-10-step-3.txt; evidence/TC-10-step-3.png |
| TC-10/4 | PASS | 2026-11-02T21:40:43.948000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-10-step-4.txt; evidence/TC-10-step-4.png |
| TC-11/1 | PASS | 2026-11-02T21:40:52.012000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-11-step-1.txt; evidence/TC-11-step-1.png |
| TC-11/2 | PASS | 2026-11-02T21:40:54.131000+03:00 | LOG-020 | evidence/browser-initial-attempt-results.json; evidence/TC-11-step-2.txt; evidence/TC-11-step-2.png |
| TC-11/3 | PASS | 2026-11-02T21:46:23.591000+03:00 | LOG-020 | evidence/browser-followup-results.json; evidence/TC-11-step-3.txt; evidence/TC-11-step-3.png |
| TC-11/4 | PASS | 2026-11-02T21:46:25.848000+03:00 | LOG-020 | evidence/browser-followup-results.json; evidence/TC-11-step-4.txt; evidence/TC-11-step-4.png |
| TC-12/1 | PASS | 2026-11-02T21:46:28.382000+03:00 | LOG-020 | evidence/browser-followup-results.json; evidence/TC-12-step-1.txt; evidence/TC-12-step-1.png |
| TC-12/2 | PASS | 2026-11-02T21:46:36.157000+03:00 | LOG-020 | evidence/browser-followup-results.json; evidence/TC-12-step-2.txt; evidence/TC-12-step-2.png |
| TC-12/3 | PASS | 2026-11-02T21:46:39.969000+03:00 | LOG-020 | evidence/browser-followup-results.json; evidence/TC-12-step-3.txt; evidence/TC-12-step-3.png |
| TC-13/1 | PASS | 2026-11-02T21:46:57.238000+03:00 | LOG-020 | evidence/browser-followup-results.json; evidence/TC-13-step-1.txt; evidence/TC-13-step-1.png |
| TC-13/2 | PASS | 2026-11-02T21:47:08.342000+03:00 | LOG-020 | evidence/browser-followup-results.json; evidence/TC-13-step-2.txt; evidence/TC-13-step-2.png |
| TC-13/3 | PASS | 2026-11-02T21:47:19.826000+03:00 | LOG-020 | evidence/browser-followup-results.json; evidence/TC-13-step-3.txt; evidence/TC-13-step-3.png |
| TC-14/1 | FAIL | 2026-11-02T21:47:28.215000+03:00 | LOG-020 | evidence/browser-followup-results.json; evidence/TC-14-step-1.txt; evidence/TC-14-step-1.png |
| TC-14/2 | PASS | 2026-11-02T21:47:28.792000+03:00 | LOG-020 | evidence/browser-followup-results.json; evidence/TC-14-step-2.txt; evidence/TC-14-step-2.png |
| TC-14/3 | FAIL | 2026-11-02T21:47:29.056000+03:00 | LOG-020 | evidence/browser-followup-results.json; evidence/TC-14-step-3.txt; evidence/TC-14-step-3.png |
| TC-15/1 | FAIL | 2026-11-02T22:09:26.585000+03:00 | LOG-021 | evidence/idle-results.json; evidence/TC-15-after-idle.png; evidence/TC-15-after-idle.txt |
| TC-15/2 | PASS | 2026-11-02T22:09:27.779000+03:00 | LOG-021 | evidence/idle-results.json; evidence/TC-15-after-request.png; evidence/TC-15-after-request.txt |

## Supplemental artifacts

All evidence scripts, original_file_hashes.json, run_start.json, command_results.json, browser-state.json and PERF-search/detail/calendar PNG/text files are included when present. A result file identifies its execution method. Scripts that were only prepared are not execution evidence. The manifest supplies file sizes and SHA-256 values; raw runtime logs and secrets are excluded. Initial event JSON files are retained; same-named screenshot/text files for rechecked steps were replaced by the final capture. Historical JSON references to those paths are not original-attempt snapshots.
