import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { NOINDEX_ROBOTS_HEADER } from "@/lib/seo-metadata";

const protectedPrefixes = ["/app", "/onboarding", "/admin"];

function withNoIndex(response: NextResponse) {
  response.headers.set(NOINDEX_ROBOTS_HEADER.key, NOINDEX_ROBOTS_HEADER.value);
  return response;
}

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    },
  );

  const { data: { user } } = await supabase.auth.getUser();
  const isProtected = protectedPrefixes.some((prefix) => request.nextUrl.pathname === prefix || request.nextUrl.pathname.startsWith(`${prefix}/`));

  if (isProtected && !user) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.search = "";
    loginUrl.searchParams.set("next", `${request.nextUrl.pathname}${request.nextUrl.search}`);
    return withNoIndex(NextResponse.redirect(loginUrl));
  }

  return withNoIndex(response);
}

export const config = {
  // Authentication is checked again in the protected layouts and API
  // handlers. Keep this session-refresh/redirect layer on protected UI only;
  // marketing pages, public APIs, webhooks, and static files need no Supabase
  // user lookup in the request prelude.
  matcher: ["/app/:path*", "/onboarding/:path*", "/admin/:path*"],
};
