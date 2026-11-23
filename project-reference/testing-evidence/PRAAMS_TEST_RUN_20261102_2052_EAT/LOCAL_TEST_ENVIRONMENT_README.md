# Isolated local environment and safe rerun

Runtime workspace: `C:\Users\imkin\Documents\ChatGPT\PRAAMS — Senior Project\testing-evidence\PRAAMS_TEST_RUN_20261102_2052_EAT`. Source repository: `C:\Users\imkin\Desktop\PRAAMS`. The report/evidence are copied into the repository's matching testing-evidence run folder; runtime files remain in this workspace. Keep secrets and local Docker snapshots private. No cloud environment file is used.

The installed portable CLI is `tools/supabase.exe`. Its official release URL/checksum are in LOG-009. All five migration hashes are in LOG-013 and the copied migrations are in local-supabase/supabase/migrations. No original migration was edited. The isolated application source is in isolated-app, with a physical copy of the already installed node_modules. Do not replace its environment with the repository `.env.local`.

Current endpoints: app http://127.0.0.1:3300; local Supabase http://127.0.0.1:55421; database 127.0.0.1:55422. Local project ID: praams-test-20261102-2052. The credential environment file is secrets/.env.testing and is gitignored. The existing cloud host is never an allowed fallback.

To stop only this local stack, run the portable CLI `stop --workdir` with the absolute local-supabase directory above; do not add `--all` or remove Docker volumes. To stop the test app, use only the PID recorded in LOG-015 after verifying its command line points to this isolated app. Database records are intentionally retained for review; no cleanup script deletes them.

Starting the CLI stack again can recreate ports on all host interfaces. Before creating new accounts or using it, reapply the testing-only loopback restriction and verify gateway/database health, port bindings and the local URL. The gate must include loopback_ports_verified=true. Regenerate status privately if restarting. Never print `supabase status` keys into reports. Do not rerun fixture/expanded-data scripts against an existing run without first accounting for their prior inserts. They are test infrastructure, not general idempotent seed commands.

Tests can be reproduced from the supplied scripts with the installed Node/Python paths in the command logs, after checking the local isolation gate. The source-module unit script defaults to this repository and accepts PRAAMS_SOURCE_ROOT. Original browser attempts, targeted wait/dialog corrections, and the quiet performance recheck are separate retained artifacts. No failing app behavior was fixed. Windows local HTTP/unencrypted development settings do not establish production TLS/encryption compliance.

The official [Supabase local development guide](https://supabase.com/docs/guides/local-development) and [CLI configuration reference](https://supabase.com/docs/guides/local-development/cli/config) describe the local stack/configuration. No cloud credentials or login are required for this local workflow.
