"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { LOCKOUT_DURATION_MINUTES, LOCKOUT_HINT_COOKIE } from "@/lib/constants";
import { writeAuthenticationAudit } from "@/lib/audit";
import { endSession, getSessionIdentity } from "@/lib/auth/activity";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { formatLockoutMessage, LoginActionState, LoginFormSchema } from "@/lib/validation/auth";

function fallbackUnexpected(): LoginActionState {
  return {
    status: "rejected",
    message: "Something went wrong signing you in. Please try again.",
  };
}

async function setLockoutHintCookie(email: string, lockedUntilIso: string): Promise<void> {
  const remainingSec = Math.ceil((Date.parse(lockedUntilIso) - Date.now()) / 1000);
  if (!Number.isFinite(remainingSec) || remainingSec <= 0) return;

  const cookieStore = await cookies();
  cookieStore.set(LOCKOUT_HINT_COOKIE, email, {
    httpOnly: true,
    sameSite: "lax",
    path: "/login",
    maxAge: Math.min(remainingSec, LOCKOUT_DURATION_MINUTES * 60),
  });
}

async function clearLockoutHintCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete({ name: LOCKOUT_HINT_COOKIE, path: "/login" });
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
  const existingLockMessage = lockedUntil
    ? formatLockoutMessage(lockedUntil, { isNewLock: false })
    : null;
  if (lockedUntil && existingLockMessage) {
    await writeAuthenticationAudit("LOGIN_LOCKED", null, attemptedAccount?.id ?? null);
    await setLockoutHintCookie(email, lockedUntil);
    return {
      status: "locked",
      values: { email },
      message: existingLockMessage,
      lockedUntil,
      lockoutIsNew: false,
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
      await setLockoutHintCookie(email, newLockUntil);
      return {
        status: "locked",
        values: { email },
        message:
          formatLockoutMessage(newLockUntil, { isNewLock: true }) ??
          "Your account has been temporarily locked for security reasons. Please try again shortly.",
        lockedUntil: newLockUntil,
        lockoutIsNew: true,
      };
    }

    await clearLockoutHintCookie();
    return {
      status: "rejected",
      values: { email },
      message: "Incorrect email or password. Please try again.",
    };
  }

  // 3. Success → reset the throttle counter and resolve the operator profile.
  const { error: resetErr } = await admin.rpc("reset_failed_logins", { p_email: email });
  if (resetErr) return fallbackUnexpected();
  await clearLockoutHintCookie();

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
