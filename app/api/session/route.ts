import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSessionIdentity, getSessionState } from "@/lib/auth/activity";

async function state(activity: boolean): Promise<NextResponse> {
  const identity = await getSessionIdentity(await createSupabaseServerClient());
  if (!identity) return NextResponse.json({ active: false }, { status: 401 });
  try {
    const session = await getSessionState(identity, activity);
    return NextResponse.json(session, { status: session.active ? 200 : 401, headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Session status unavailable." }, { status: 503 });
  }
}

/** Reads/polling do not count as activity. */
export async function GET(): Promise<NextResponse> { return state(false); }
export async function POST(request: NextRequest): Promise<NextResponse> {
  if (request.headers.get("origin") !== request.nextUrl.origin || request.headers.get("x-praams-activity") !== "1") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return state(true);
}
