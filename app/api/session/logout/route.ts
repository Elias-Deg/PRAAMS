import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { endSession, getSessionIdentity } from "@/lib/auth/activity";

export async function POST(request: NextRequest): Promise<NextResponse> {
  if (request.headers.get("origin") !== request.nextUrl.origin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const client = await createSupabaseServerClient();
  const identity = await getSessionIdentity(client);
  if (identity) await endSession(identity);
  await client.auth.signOut({ scope: "local" });
  return NextResponse.json({ active: false }, { headers: { "Cache-Control": "no-store" } });
}
