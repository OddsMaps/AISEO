import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { authEnabled, supabaseKey, supabaseUrl } from "@/lib/supabase/env";

/**
 * Client dashboard guard. On app.* hosts every page except the auth screens is the dashboard
 * (next.config rewrites it to /dashboard); elsewhere the dashboard lives under /dashboard.
 * Refreshes the Supabase session cookie and sends signed-out visitors to /login.
 * With no Supabase keys configured the dashboard stays open in sample mode.
 */
export async function proxy(request: NextRequest) {
  if (!authEnabled) return NextResponse.next();
  const { pathname } = request.nextUrl;
  const onAppHost = /^app\./i.test(request.headers.get("host") ?? "");
  // Marketing pages never touch auth.
  if (!onAppHost && pathname !== "/dashboard" && !pathname.startsWith("/dashboard/")) return NextResponse.next();

  let response = NextResponse.next({ request });
  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const { data } = await supabase.auth.getClaims();
  const signedIn = Boolean(data?.claims);

  const isAuthPage = pathname === "/login" || pathname.startsWith("/auth/");
  const isDashboard = onAppHost ? !isAuthPage && pathname !== "/signup" : pathname === "/dashboard" || pathname.startsWith("/dashboard/");

  if (isDashboard && !signedIn) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = pathname === "/" || pathname === "/dashboard" ? "" : `?next=${encodeURIComponent(pathname)}`;
    return NextResponse.redirect(url);
  }
  if (onAppHost && pathname === "/login" && signedIn) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    url.search = "";
    return NextResponse.redirect(url);
  }
  return response;
}

export const config = {
  // Everything except framework files, APIs and files with an extension.
  matcher: ["/((?!_next/|api/|.*\\.[a-zA-Z0-9]+$).*)"],
};
