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
