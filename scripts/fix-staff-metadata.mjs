// Run with: node --env-file=.env.local scripts/fix-staff-metadata.mjs
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment variables.");
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

const accounts = [
  { id: "414fbdd5-601b-431f-88ca-426ce0aa64d6", role: "receptionist" },
  { id: "c7eccb7a-2210-4cfa-9f7c-155ba82952c8", role: "receptionist" },
  { id: "174cb50f-58f3-48ac-bf7b-c9f80fce800e", role: "receptionist" },
  { id: "21c5329e-e9ac-4f0a-9307-06b68adb91d5", role: "healthcare_professional" },
  { id: "590625d9-6906-4e54-93a5-006aad0e2d4c", role: "administrator" },
  { id: "28191c6d-a5c9-4f51-967b-66e7d3626c71", role: "administrator" },
];

// 1. Precondition check: verify all six public.profiles rows and Auth users before any update.
const { data: profiles, error: profileErr } = await supabase
  .from("profiles")
  .select("id, role, status")
  .in("id", accounts.map((a) => a.id));

if (profileErr) {
  throw new Error(`Could not verify public.profiles: ${profileErr.message}`);
}

const profileById = new Map((profiles ?? []).map((p) => [p.id, p]));
const existingUsers = new Map();

for (const account of accounts) {
  const profile = profileById.get(account.id);
  if (!profile) {
    throw new Error(`Precondition failed: no public.profiles row found for ${account.id}.`);
  }
  if (profile.status !== "active") {
    throw new Error(`Precondition failed: ${account.id} status is "${profile.status}", expected "active".`);
  }
  if (profile.role !== account.role) {
    throw new Error(`Precondition failed: ${account.id} profile role is "${profile.role}", expected "${account.role}".`);
  }

  const { data: existing, error: fetchError } = await supabase.auth.admin.getUserById(account.id);
  if (fetchError || !existing?.user) {
    throw new Error(`Precondition failed: could not retrieve Auth user ${account.id}: ${fetchError?.message ?? "not found"}`);
  }
  existingUsers.set(account.id, existing.user);
  console.log(`[precheck] ${account.id}: profile role=${profile.role}, status=${profile.status}, auth user found`);
}

// 2. Update app_metadata for all six accounts, preserving all other fields and existing app_metadata.
const updatedIds = [];
for (const account of accounts) {
  const existingUser = existingUsers.get(account.id);
  const { data, error } = await supabase.auth.admin.updateUserById(account.id, {
    app_metadata: {
      ...(existingUser.app_metadata ?? {}),
      praams_staff: true,
      staff_role: account.role,
    },
  });

  if (error || !data?.user) {
    console.error(`Update aborted. Previously updated accounts (${updatedIds.length}): ${updatedIds.join(", ") || "none"}`);
    console.error(`Failed account: ${account.id} (${error?.message ?? "unknown error"})`);
    process.exit(1);
  }

  updatedIds.push(account.id);
  console.log(`[updated]  ${account.id}: praams_staff=${data.user.app_metadata?.praams_staff}, staff_role=${data.user.app_metadata?.staff_role}`);
}

// 3. Post-update verification: re-fetch all six Auth users and confirm app_metadata matches.
for (const account of accounts) {
  const { data: verified, error: verifyError } = await supabase.auth.admin.getUserById(account.id);
  if (verifyError || !verified?.user) {
    throw new Error(`Post-update verification failed retrieving ${account.id}: ${verifyError?.message ?? "not found"}`);
  }
  const meta = verified.user.app_metadata ?? {};
  if (meta.praams_staff !== true || meta.staff_role !== account.role) {
    throw new Error(
      `Post-update verification mismatch for ${account.id}: got praams_staff=${String(meta.praams_staff)}, staff_role=${String(meta.staff_role)}, expected true / ${account.role}`,
    );
  }
  console.log(`[verified] ${account.id}: praams_staff=${meta.praams_staff}, staff_role=${meta.staff_role}`);
}

console.log("All six staff accounts verified.");
