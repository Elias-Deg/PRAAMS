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
