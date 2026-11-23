import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { endSession, getSessionIdentity, getSessionState } from "@/lib/auth/activity";

const PUBLIC_PATHS = new Set(["/", "/login"]);

/** Refresh Auth cookies, then check the server-held session deadline. Reads,
 * polling and a user-editable cookie cannot renew the database session. */
export async function proxy(request: NextRequest): Promise<NextResponse> {
  let response = NextResponse.next({ request });
  const client = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const path = request.nextUrl.pathname;
  // These handlers must be able to inspect/revoke an already-expired session.
  if (path === "/api/session" || path === "/api/session/logout") return response;

  let authenticated = false;
  let expired = false;
  try {
    const identity = await getSessionIdentity(client);
    if (identity) {
      authenticated = (await getSessionState(identity)).active;
      expired = !authenticated;
      if (expired) {
        await endSession(identity);
        await client.auth.signOut({ scope: "local" });
      }
    }
  } catch {
    // Fail closed when session verification is unavailable; never renew here.
    authenticated = false;
  }

  function carryCookies(result: NextResponse): NextResponse {
    response.cookies.getAll().forEach((cookie) => result.cookies.set(cookie));
    if (expired) {
      request.cookies.getAll().filter(c => c.name.startsWith("sb-")).forEach(c => result.cookies.delete(c.name));
    }
    return result;
  }
  if (!authenticated && !PUBLIC_PATHS.has(path)) {
    if (path.startsWith("/api/")) return carryCookies(NextResponse.json({ error: "Session expired or authentication required." }, { status: 401 }));
    return carryCookies(NextResponse.redirect(new URL(expired ? "/login?reason=idle" : "/login", request.url)));
  }
  if (authenticated && path === "/login") return carryCookies(NextResponse.redirect(new URL("/dashboard", request.url)));
  if (path === "/") return carryCookies(NextResponse.redirect(new URL(authenticated ? "/dashboard" : "/login", request.url)));
  return carryCookies(response);
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml|woff2?)$).*)"],
};
