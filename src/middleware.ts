import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function middleware(request: NextRequest) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;

  const path = request.nextUrl.pathname;
  const isPortal = path.startsWith("/portal");
  const isLogin = path === "/portal/login";

  // Without configuration, let the portal render its setup message.
  if (!url || !key) return NextResponse.next();

  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (isPortal && !isLogin && !user) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/portal/login";
    redirectUrl.searchParams.set("next", path);
    return NextResponse.redirect(redirectUrl);
  }

  if (isLogin && user) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/portal";
    redirectUrl.search = "";
    return NextResponse.redirect(redirectUrl);
  }

  // Two-factor policy: Admins and Reviewers must enroll; anyone with a
  // verified factor must complete the challenge before using the portal.
  if (isPortal && user) {
    const exempt =
      isLogin || path === "/portal/mfa" || path.startsWith("/portal/security");

    if (!exempt) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role,status")
        .eq("id", user.id)
        .maybeSingle();

      if (profile && profile.status === "active") {
        const [{ data: factors }, { data: aal }] = await Promise.all([
          supabase.auth.mfa.listFactors(),
          supabase.auth.mfa.getAuthenticatorAssuranceLevel(),
        ]);

        const verified = (factors?.all ?? []).filter((f) => f.status === "verified");

        if (verified.length > 0 && aal?.nextLevel === "aal2" && aal.currentLevel !== "aal2") {
          const redirectUrl = request.nextUrl.clone();
          redirectUrl.pathname = "/portal/mfa";
          redirectUrl.search = "";
          redirectUrl.searchParams.set("next", path);
          return NextResponse.redirect(redirectUrl);
        }

        if (verified.length === 0 && (profile.role === "admin" || profile.role === "reviewer")) {
          const redirectUrl = request.nextUrl.clone();
          redirectUrl.pathname = "/portal/security";
          redirectUrl.search = "";
          redirectUrl.searchParams.set("required", "1");
          return NextResponse.redirect(redirectUrl);
        }
      }
    }
  }

  if (isPortal) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  matcher: ["/portal/:path*"],
};
