import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Magic link landing: swaps the one-time code for a session, then opens the dashboard.
export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  const code = url.searchParams.get("code");
  const next = url.searchParams.get("next") ?? "/";
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/";
  const onAppHost = /^app\./i.test(request.headers.get("host") ?? "");
  const home = onAppHost ? safeNext : safeNext === "/" ? "/dashboard" : `/dashboard${safeNext}`;

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(home, url.origin));
  }
  return NextResponse.redirect(new URL("/login?error=link", url.origin));
}
