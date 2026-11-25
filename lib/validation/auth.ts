import { z } from "zod";

import { LOCKOUT_MAX_ATTEMPTS } from "@/lib/constants";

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
  /** ISO unlock timestamp for live client countdown while locked. */
  lockedUntil?: string;
  /** True only on the attempt that triggered the lockout. */
  lockoutIsNew?: boolean;
}

/**
 * Formats the remaining lockout duration until `iso` in friendly units
 * (minutes for short durations, hours and minutes for 60+ minutes).
 * Returns null if `iso` is invalid or already in the past.
 */
export function formatRemainingLockout(iso: string, nowMs: number = Date.now()): string | null {
  const unlockMs = Date.parse(iso);
  if (!Number.isFinite(unlockMs)) return null;

  const diffMs = unlockMs - nowMs;
  if (diffMs <= 0) return null;

  const totalMinutes = Math.max(1, Math.ceil(diffMs / 60_000));
  if (totalMinutes < 60) {
    return totalMinutes === 1 ? "1 minute" : `${totalMinutes} minutes`;
  }

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const hourText = hours === 1 ? "1 hour" : `${hours} hours`;
  if (minutes === 0) return hourText;

  const minuteText = minutes === 1 ? "1 minute" : `${minutes} minutes`;
  return `${hourText} and ${minuteText}`;
}

/**
 * Builds a user-friendly lockout message from a UTC ISO unlock timestamp.
 * Returns null when the lockout has already expired.
 */
export function formatLockoutMessage(
  iso: string,
  options?: { isNewLock?: boolean; nowMs?: number },
): string | null {
  const remaining = formatRemainingLockout(iso, options?.nowMs);
  if (!remaining) return null;

  if (options?.isNewLock) {
    return `Your account has been temporarily locked after ${LOCKOUT_MAX_ATTEMPTS} unsuccessful login attempts. Please try again in ${remaining}.`;
  }
  return `Your account is temporarily locked for security reasons. Please try again in ${remaining}.`;
}