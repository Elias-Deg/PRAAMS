"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { INACTIVITY_TIMEOUT_MS } from "@/lib/constants";

const CHANNEL = "praams-session-activity";

/** Keeps the existing root-layout component, but no longer trusts an activity
 * cookie. Only genuine input schedules activity writes; polling is read-only. */
export function IdleCookieWatcher(): null {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname === "/login" || pathname === "/") return;
    let disposed = false, leaving = false, sessionId = "", lastSent = 0;
    let expiresAt = Date.now() + INACTIVITY_TIMEOUT_MS;
    let deadlineTimer: ReturnType<typeof setTimeout> | undefined;
    let activityTimer: ReturnType<typeof setTimeout> | undefined;
    const controller = new AbortController();

    const publish = (value: object): void => {
      try { localStorage.setItem(CHANNEL, JSON.stringify(value)); } catch { /* Storage may be disabled. */ }
    };
    const expire = async (): Promise<void> => {
      if (disposed || leaving) return;
      leaving = true;
      publish({ sessionId, expired: true });
      try {
        await fetch("/api/session/logout", { method: "POST", credentials: "same-origin",
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(5_000)]) });
      } catch { /* Server-side expiry already blocks access, including offline. */ }
      if (!disposed) window.location.replace("/login?reason=idle");
    };
    const check = async (activity = false): Promise<void> => {
      if (disposed || leaving) return;
      try {
        const response = await fetch("/api/session", {
          method: activity ? "POST" : "GET", cache: "no-store", credentials: "same-origin",
          headers: activity ? { "x-praams-activity": "1" } : undefined,
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(5_000)]),
        });
        if (disposed) return;
        if (response.status === 401) { await expire(); return; }
        if (!response.ok) throw new Error("Session status unavailable");
        const state = await response.json() as { active: boolean; remainingMs: number; sessionId: string };
        if (disposed) return;
        if (!state.active || !Number.isFinite(state.remainingMs) || state.remainingMs <= 0) { await expire(); return; }
        sessionId = state.sessionId;
        expiresAt = Date.now() + state.remainingMs;
        clearTimeout(deadlineTimer);
        // Recheck the server at the deadline: another tab may have been active.
        deadlineTimer = setTimeout(() => { void check(); }, state.remainingMs);
        if (activity) publish({ sessionId, activity: true });
      } catch {
        if (!disposed) {
          clearTimeout(deadlineTimer);
          if (expiresAt > 0 && Date.now() >= expiresAt) { await expire(); return; }
          deadlineTimer = setTimeout(() => { void check(); }, 5_000);
        }
      }
    };
    const activity = (event: Event): void => {
      if (!event.isTrusted || leaving || disposed || activityTimer !== undefined) return;
      // A trailing write reports coalesced real input; no periodic heartbeat
      // writes activity or counts background polling as a user interaction.
      activityTimer = setTimeout(() => {
        activityTimer = undefined;
        lastSent = Date.now();
        void check(true);
      }, Math.max(0, 15_000 - (Date.now() - lastSent)));
    };
    const visible = (): void => { if (document.visibilityState === "visible") void check(); };
    const focus = (): void => { void check(); };
    const storage = (event: StorageEvent): void => { if (event.key === CHANNEL) void check(); };
    const events = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart"] as const;
    events.forEach(event => window.addEventListener(event, activity, { passive: true }));
    document.addEventListener("visibilitychange", visible);
    window.addEventListener("focus", focus);
    window.addEventListener("storage", storage);
    const statusPoll = setInterval(() => { if (document.visibilityState === "visible") void check(); }, 60_000);
    void check();
    return () => {
      disposed = true;
      controller.abort();
      clearTimeout(deadlineTimer);
      clearTimeout(activityTimer);
      clearInterval(statusPoll);
      events.forEach(event => window.removeEventListener(event, activity));
      document.removeEventListener("visibilitychange", visible);
      window.removeEventListener("focus", focus);
      window.removeEventListener("storage", storage);
    };
  }, [pathname]);
  return null;
}
